'use client';

import React, { useState, useRef, useEffect } from 'react';
import Message from '@/components/message';
import MessageLoader from '@/components/message-loader';
import EmptyState from '@/components/empty-state';
import Header from '@/components/header';
import { Send } from 'lucide-react';
import clsx from 'clsx';

export default function Home() {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);


  const handleSend = () => {
    if (input.trim()) {
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const newHeight = Math.min(textareaRef.current.scrollHeight, 200);
      textareaRef.current.style.height = newHeight + 'px';
    }
  }, [input]);

  return (
    <div className="flex flex-col h-screen bg-linear-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
      {/* Header */}
      <Header />

      {/* Messages Area / Empty State */}
      <div className="flex-1 overflow-y-auto">
        <EmptyState />
      </div>

      {/* Input Area */}
      <div className="border-t border-slate-200/80 bg-white/70 backdrop-blur-xl shadow-lg p-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative flex items-end bg-white rounded-2xl shadow-xl border border-slate-200 ring-1 ring-slate-900/5 transition-all focus-within:ring-2 focus-within:ring-blue-500/50 focus-within:border-blue-400">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message here..."
              rows={1}
              className="flex-1 bg-transparent px-6 py-4 resize-none focus:outline-none text-slate-800 placeholder-slate-400 pr-16 text-sm leading-relaxed"
              style={{ minHeight: '66px', maxHeight: '200px', height: '66px' }}
            />
            <button
              onClick={handleSend}
              disabled={
                !input.trim() || ['submitted', 'streaming'].includes(status)
              }
              className={clsx(
                'absolute right-3 bottom-3 p-3 text-white rounded-xl transition-all duration-200 shadow-lg disabled:shadow-none',
                'bg-linear-to-br from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl hover:shadow-blue-500/40 hover:scale-105 active:scale-95',
                'disabled:from-slate-300 disabled:to-slate-300 disabled:cursor-not-allowed disabled:opacity-60'
              )}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <div className="flex items-center justify-between mt-4 px-1">
            <p className="text-xs text-slate-500">
              Press{' '}
              <kbd className="px-2 py-0.5 text-xs bg-slate-100 border border-slate-300 rounded-md font-mono">
                Enter
              </kbd>{' '}
              to send,{' '}
              <kbd className="px-2 py-0.5 text-xs bg-slate-100 border border-slate-300 rounded-md font-mono">
                Shift + Enter
              </kbd>{' '}
              for new line
            </p>
            <p className="text-xs text-slate-400">AI may make mistakes</p>
          </div>
        </div>
      </div>
    </div>
  );
}
