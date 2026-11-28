'use client';

import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, AirQualityData, ChatMessage } from '@/types';
import { MessageSquare, Send, Sparkles, Bot, User, RefreshCw, AlertCircle } from 'lucide-react';

interface AiAssistantProps {
  profile: UserProfile;
  airQuality: AirQualityData | null;
}

const DEFAULT_QUESTIONS = [
  'Can I go for a run today?',
  'When should I open my windows?',
  'How can my family reduce pollution exposure?',
  'What is a greener way to commute?',
  'What should I do if pollution gets worse tonight?',
];

export const AiAssistant: React.FC<AiAssistantProps> = ({ profile, airQuality }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Hello! I am your **AirAware AI Assistant** for **${profile.location.city}**. I have your current context (${profile.lifestyle.replace(/_/g, ' ')}, AQI: ${airQuality?.aqi ?? 'Elevated'} - ${airQuality?.category ?? 'Advisory'}). How can I assist you with your day?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isGrounded: true,
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    setErrorMsg(null);
    setInputMessage('');

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          context: {
            city: profile.location.city,
            lifestyle: profile.lifestyle,
            aqi: airQuality?.aqi,
            aqiCategory: airQuality?.category,
          },
        }),
      });

      if (!response.ok) {
        throw new Error('AirAware AI response unavailable');
      }

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedFollowUps: data.suggestedFollowUps,
        isGrounded: data.isGrounded,
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'AirAware AI is temporarily unavailable. Your saved daily recommendations are still active.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section 
      aria-label="Ask AirAware AI Assistant"
      className="rounded-3xl border border-teal-200/80 bg-gradient-to-b from-teal-50/40 via-white to-slate-50/50 p-6 sm:p-8 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-teal-100 pb-5 mb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800 uppercase tracking-wider mb-1">
            <Sparkles className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
            <span>GenAI Air Quality Assistant</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Ask AirAware AI
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Context-aware answers tailored to your location, lifestyle, and air conditions
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800 border border-teal-200">
            Grounding: {profile.location.city} • {airQuality?.category || 'Active'}
          </span>
        </div>
      </div>

      {/* Quick Prompts Pills */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        <span className="text-[11px] font-semibold text-slate-400 self-center mr-1">
          Suggested:
        </span>
        {DEFAULT_QUESTIONS.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            disabled={isLoading}
            className="rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-medium text-teal-900 transition hover:bg-teal-50 hover:border-teal-300 disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Messages Box */}
      <div 
        ref={chatContainerRef}
        className="h-80 overflow-y-auto rounded-2xl border border-slate-200/80 bg-white p-4 space-y-3.5 shadow-inner"
        role="log"
        aria-live="polite"
      >
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                  isUser
                    ? 'bg-slate-800 text-white'
                    : 'bg-teal-600 text-white'
                }`}
                aria-hidden="true"
              >
                {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>

              <div
                className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                  isUser
                    ? 'bg-slate-900 text-white rounded-tr-xs'
                    : 'bg-slate-50 text-slate-800 border border-slate-200/70 rounded-tl-xs'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>
                <div
                  className={`mt-1.5 text-[10px] font-medium ${
                    isUser ? 'text-slate-400 text-right' : 'text-slate-400'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-slate-500 italic p-2">
            <RefreshCw className="h-3.5 w-3.5 animate-spin text-teal-600" />
            <span>AirAware AI is analyzing your environmental context...</span>
          </div>
        )}

        {errorMsg && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Input Field */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="mt-3 flex items-center gap-2"
      >
        <label htmlFor="ai-chat-input" className="sr-only">
          Ask AirAware AI a question
        </label>
        <input
          id="ai-chat-input"
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Ask a question (e.g. When can I safely open my windows today?)..."
          disabled={isLoading}
          maxLength={500}
          className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isLoading || !inputMessage.trim()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-600 disabled:opacity-50"
        >
          <span>Send</span>
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>
    </section>
  );
};
