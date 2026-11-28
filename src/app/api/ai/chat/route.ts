import { NextRequest, NextResponse } from 'next/server';
import { chatMessageSchema } from '@/lib/validation';
import { generateAIResponse, AIResponsePayload } from '@/lib/gemini';

// In-memory rate limiting map (IP -> timestamps)
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 20;

// Query response cache: Avoid repeatedly requesting the same AI response (Prompt Requirement #15)
const aiQueryCache = new Map<string, { response: AIResponsePayload; expiresAt: number }>();
const AI_CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'local-client';
    const now = Date.now();
    const timestamps = rateLimitMap.get(ip) || [];
    const validTimestamps = timestamps.filter(t => now - t < RATE_LIMIT_WINDOW_MS);

    if (validTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute before sending another query.' },
        { status: 429 }
      );
    }
    validTimestamps.push(now);
    rateLimitMap.set(ip, validTimestamps);

    const body = await request.json();
    const parseResult = chatMessageSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: parseResult.error.flatten() },
        { status: 400 }
      );
    }

    const { message, context } = parseResult.data;
    const normalizedKey = `${message.trim().toLowerCase()}_${context?.city?.toLowerCase() || ''}_${context?.aqiCategory || ''}`;

    // Return cached response if identical query recently asked
    const cachedResponse = aiQueryCache.get(normalizedKey);
    if (cachedResponse && cachedResponse.expiresAt > now) {
      return NextResponse.json(cachedResponse.response, {
        headers: { 'X-Cache-Status': 'HIT' }
      });
    }

    const aiResult = await generateAIResponse(message, context);
    aiQueryCache.set(normalizedKey, { response: aiResult, expiresAt: now + AI_CACHE_TTL_MS });

    return NextResponse.json(aiResult, {
      headers: { 'X-Cache-Status': 'MISS' }
    });
  } catch (error: unknown) {
    if (process.env.NODE_ENV === 'development') {
      console.error('AI chat route error:', error);
    }
    return NextResponse.json(
      {
        error: 'AirAware AI is temporarily unavailable. Your saved daily recommendations are still active.',
        details: 'Graceful degradation active',
      },
      { status: 500 }
    );
  }
}
