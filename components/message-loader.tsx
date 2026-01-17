import clsx from 'clsx';
import { Bot, Zap } from 'lucide-react';

export default function MessageLoader() {
  return (
    <div className="py-8 relative group hover:bg-slate-50/40 transition-colors duration-150">
      <div className="max-w-4xl mx-auto px-6 flex gap-5">
        <div className="shrink-0 relative">
          <div
            className={clsx(
              'w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg ring-4 ring-white transition-all duration-200 group-hover:scale-105',
              'bg-linear-to-br from-blue-600 via-indigo-600 to-purple-600 shadow-blue-500/40'
            )}
          >
            <Bot className="w-6 h-6 text-white" />
          </div>
        </div>
        <div className="flex-1 min-w-0 pt-0.5">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="text-sm font-bold tracking-tight text-blue-700">
              AI Assistant
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-100 text-blue-700 text-xs font-medium">
              <Zap className="w-3 h-3" />
              AI
            </span>
          </div>
          <div className="chat-content flex items-center gap-2">
            <div className="flex gap-1.5">
              <div
                className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"
                style={{ animationDelay: '0ms' }}
              ></div>
              <div
                className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"
                style={{ animationDelay: '150ms' }}
              ></div>
              <div
                className="w-2 h-2 bg-purple-600 rounded-full animate-pulse"
                style={{ animationDelay: '300ms' }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
