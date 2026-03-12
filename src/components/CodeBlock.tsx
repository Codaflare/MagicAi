import React from 'react';
import ReactMarkdown from 'react-markdown';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-java';
import { Copy, Check } from 'lucide-react';

export const CodeBlock = ({ code }: { code: string }) => {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    Prism.highlightAll();
  }, [code]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-2xl overflow-hidden border border-white/10 bg-zinc-900/50 my-4">
      <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">ITsMagic Component</span>
        <button
          onClick={handleCopy}
          className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
        >
          {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto">
        <code className="language-java">{code}</code>
      </pre>
    </div>
  );
};

export const MarkdownContent = ({ content }: { content: string }) => {
  // Pre-process content to ensure fenced code blocks have newlines before them
  // This helps the markdown parser treat them as blocks rather than inline elements
  const processedContent = content.replace(/([^\n])\n?```/g, '$1\n\n```');

  return (
    <div className="markdown-body prose prose-invert max-w-none">
      <ReactMarkdown
        components={{
          // Use div instead of p to avoid hydration issues with nested block elements
          p: ({ children }) => <div className="mb-4 last:mb-0">{children}</div>,
          // Remove the default pre wrapper so our CodeBlock can provide its own
          pre: ({ children }) => <>{children}</>,
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '');
            return !inline ? (
              <CodeBlock code={String(children).replace(/\n$/, '')} />
            ) : (
              <code className="bg-white/10 px-1.5 py-0.5 rounded text-brand-400" {...props}>
                {children}
              </code>
            );
          },
        }}
      >
        {processedContent}
      </ReactMarkdown>
    </div>
  );
};
