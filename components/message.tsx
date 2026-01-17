import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import clsx from 'clsx';
import { User, Monitor, Zap } from 'lucide-react';
import { UIMessage } from 'ai';

interface MessageProps {
  message: UIMessage;
}

export default function Message({ message }: MessageProps) {
  const isUser = message.role === 'user';

  return (
    <div
      className={clsx(
        'py-8 relative group hover:bg-slate-50/40 transition-colors duration-150 after:absolute after:bottom-0 after:left-8 after:right-8 after:h-px after:bg-linear-to-r after:from-slate-200 after:to-transparent last:after:hidden'
      )}
    >
      <div className="max-w-4xl mx-auto px-6 flex gap-5">
        <div className="shrink-0 relative">
          <div
            className={clsx(
              'w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg ring-4 ring-white transition-all duration-200 group-hover:scale-105',
              isUser
                ? 'bg-linear-to-br from-slate-600 via-slate-700 to-slate-800 shadow-slate-500/30'
                : 'bg-linear-to-br from-blue-600 via-indigo-600 to-purple-600 shadow-blue-500/40'
            )}
          >
            {isUser ? (
              <User className="w-6 h-6 text-white" />
            ) : (
              <Monitor className="w-6 h-6 text-white" />
            )}
          </div>
        </div>
        <div className="flex-1 min-w-0 pt-0.5">
          <div className="flex items-center gap-2 mb-2.5">
            <span
              className={clsx(
                'text-sm font-bold tracking-tight',
                isUser ? 'text-slate-900' : 'text-blue-700'
              )}
            >
              {isUser ? 'You' : 'AI Assistant'}
            </span>
            {!isUser && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-100 text-blue-700 text-xs font-medium">
                <Zap className="w-3 h-3" fill="currentColor" />
                AI
              </span>
            )}
          </div>
          <div className="chat-content">
            {message.parts.map((part, index) => {
              switch (part.type) {
                case 'text':
                  return isUser ? (
                    <span key={index}>{part.text}</span>
                  ) : (
                    <Markdown key={index} remarkPlugins={[remarkGfm]}>
                      {part.text}
                    </Markdown>
                  );
                default:
                  return null;
              }
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
