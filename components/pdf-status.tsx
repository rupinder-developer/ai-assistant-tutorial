'use client';

import { FileText, Download, Loader2 } from 'lucide-react';

interface PdfDownloadProps {
  url: string;
  filename: string;
}

export function PdfGenerating() {
  return (
    <div className="inline-flex items-center gap-3 px-4 py-3 bg-linear-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl shadow-sm my-2">
      <div className="relative">
        <div className="w-10 h-10 rounded-lg bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
          <FileText className="w-5 h-5 text-white" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm">
          <Loader2 className="w-3.5 h-3.5 text-blue-600 animate-spin" />
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-semibold text-slate-800">
          Generating PDF
        </span>
        <span className="text-xs text-slate-500">
          Please wait while I create your document...
        </span>
      </div>
      <div className="ml-2 flex gap-1">
        <span
          className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"
          style={{ animationDelay: '0ms' }}
        />
        <span
          className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"
          style={{ animationDelay: '150ms' }}
        />
        <span
          className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"
          style={{ animationDelay: '300ms' }}
        />
      </div>
    </div>
  );
}

export function PdfDownload({ url, filename }: PdfDownloadProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-3 px-4 py-3 bg-linear-to-r from-emerald-50 to-green-50 hover:from-emerald-100 hover:to-green-100 border border-emerald-200 hover:border-emerald-300 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 my-2"
    >
      <div className="relative">
        <div className="w-10 h-10 rounded-lg bg-linear-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
          <FileText className="w-5 h-5 text-white" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
          <Download className="w-3 h-3 text-emerald-600" />
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-semibold text-slate-800 group-hover:text-emerald-800 transition-colors">
          Download PDF
        </span>
        <span className="text-xs text-slate-500 group-hover:text-emerald-600 transition-colors truncate max-w-[200px]">
          {filename}
        </span>
      </div>
      <div className="ml-2 p-2 rounded-lg bg-emerald-100 group-hover:bg-emerald-200 transition-colors">
        <Download className="w-4 h-4 text-emerald-600 group-hover:text-emerald-700 transition-colors" />
      </div>
    </a>
  );
}
