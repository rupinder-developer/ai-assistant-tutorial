import React from 'react';
import clsx from 'clsx';
import { Lightbulb, Code, Languages, Book } from 'lucide-react';

interface SuggestionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  avatarColor: string;
  hoverStyles: string;
  iconColor: string;
}

function SuggestionCard({
  icon,
  title,
  description,
  avatarColor,
  hoverStyles,
  iconColor,
}: SuggestionCardProps) {
  return (
    <div
      className={clsx(
        'relative bg-white/80 backdrop-blur-sm p-5 rounded-2xl border border-slate-200/60 hover:shadow-2xl hover:shadow-slate-200/40 transition-all duration-300 cursor-pointer group hover:-translate-y-1 hover:border-transparent overflow-hidden',
        hoverStyles
      )}
    >
      {/* Subtle background gradient on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute inset-0 bg-linear-to-br from-white via-transparent to-transparent"></div>
      </div>

      <div className="relative flex items-start gap-4">
        <div
          className={clsx(
            'shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-md ring-1 ring-black/5',
            avatarColor
          )}
        >
          <span
            className={clsx(
              'transition-transform duration-300 group-hover:scale-110',
              iconColor
            )}
          >
            {icon}
          </span>
        </div>
        <div className="flex-1 min-w-0 pt-0.5">
          <p className="font-bold text-slate-900 mb-1.5 text-base group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r transition-all duration-300 leading-tight">
            {title}
          </p>
          <p className="text-sm text-slate-600 group-hover:text-slate-700 transition-colors duration-300 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function EmptyState() {
  const suggestions = [
    {
      icon: <Lightbulb className="w-5 h-5" />,
      title: 'Brainstorm ideas',
      description: 'Get creative suggestions for your next project',
      avatarColor:
        'bg-linear-to-br from-blue-100 to-blue-200 group-hover:from-blue-200 group-hover:to-blue-300',
      hoverStyles:
        'hover:bg-linear-to-br hover:from-blue-50/80 hover:to-blue-100/40 hover:shadow-blue-200/60 [&_p:first-of-type]:group-hover:from-blue-600 [&_p:first-of-type]:group-hover:to-indigo-600',
      iconColor: 'text-blue-600 group-hover:text-blue-700',
    },
    {
      icon: <Code className="w-5 h-5" />,
      title: 'Write code',
      description: 'Build features for your application',
      avatarColor:
        'bg-linear-to-br from-purple-100 to-purple-200 group-hover:from-purple-200 group-hover:to-purple-300',
      hoverStyles:
        'hover:bg-linear-to-br hover:from-purple-50/80 hover:to-purple-100/40 hover:shadow-purple-200/60 [&_p:first-of-type]:group-hover:from-purple-600 [&_p:first-of-type]:group-hover:to-pink-600',
      iconColor: 'text-purple-600 group-hover:text-purple-700',
    },
    {
      icon: <Languages className="w-5 h-5" />,
      title: 'Translate text',
      description: 'Convert content to any language instantly',
      avatarColor:
        'bg-linear-to-br from-green-100 to-green-200 group-hover:from-green-200 group-hover:to-green-300',
      hoverStyles:
        'hover:bg-linear-to-br hover:from-green-50/80 hover:to-green-100/40 hover:shadow-green-200/60 [&_p:first-of-type]:group-hover:from-green-600 [&_p:first-of-type]:group-hover:to-emerald-600',
      iconColor: 'text-green-600 group-hover:text-green-700',
    },
    {
      icon: <Book className="w-5 h-5" />,
      title: 'Learn something',
      description: 'Discover new and interesting topics',
      avatarColor:
        'bg-linear-to-br from-orange-100 to-orange-200 group-hover:from-orange-200 group-hover:to-orange-300',
      hoverStyles:
        'hover:bg-linear-to-br hover:from-orange-50/80 hover:to-orange-100/40 hover:shadow-orange-200/60 [&_p:first-of-type]:group-hover:from-orange-600 [&_p:first-of-type]:group-hover:to-amber-600',
      iconColor: 'text-orange-600 group-hover:text-orange-700',
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full px-6">
      <div className="max-w-4xl mx-auto w-full">
        {/* Icon and Title Section */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">
            How can I help you today?
          </h1>

          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Start a conversation with your AI assistant. Ask questions,
            brainstorm ideas, or explore new possibilities together.
          </p>
        </div>

        {/* Suggestion Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          {suggestions.map((suggestion, index) => (
            <SuggestionCard key={index} {...suggestion} />
          ))}
        </div>
      </div>
    </div>
  );
}
