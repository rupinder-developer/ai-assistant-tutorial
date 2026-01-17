import { Zap } from 'lucide-react';

export default function Header() {
  return (
    <div className="relative border-b border-slate-200/60 bg-linear-to-r from-white via-blue-50/30 to-indigo-50/40 backdrop-blur-xl">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 via-transparent to-indigo-500/5"></div>

      <div className="relative max-w-4xl mx-auto px-2 py-5">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center gap-4">
            {/* Animated gradient orb */}
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-br from-blue-400 to-indigo-600 rounded-2xl blur-md opacity-40 animate-pulse"></div>
              <div className="relative w-12 h-12 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
            </div>

            {/* Brand text */}
            <div>
              <h1 className="text-xl font-bold bg-linear-to-r from-slate-800 via-blue-900 to-indigo-900 bg-clip-text text-transparent tracking-tight">
                Jarvis
              </h1>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Your Intelligent Assistant
              </p>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-linear-to-r from-emerald-50 to-teal-50 border border-emerald-200/60 shadow-sm">
            <div className="relative">
              <span className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-75"></span>
              <span className="relative block w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
            <span className="text-xs font-semibold text-emerald-700">
              Online
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
