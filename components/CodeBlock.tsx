
import React from 'react';

interface CodeBlockProps {
  code: string;
  language: 'python' | 'sql' | 'json' | 'markdown';
  title?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, language, title }) => {
  return (
    <div className="my-6 rounded-xl overflow-hidden border border-gray-700 bg-slate-900 shadow-xl">
      {title && (
        <div className="px-4 py-2 bg-slate-800 border-b border-gray-700 flex justify-between items-center">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</span>
          <div className="flex space-x-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
        </div>
      )}
      <pre className="p-4 overflow-x-auto text-sm text-blue-100 mono leading-relaxed">
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
};
