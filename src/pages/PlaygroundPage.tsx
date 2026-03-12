import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, RefreshCcw, Wand2, Terminal, MessageSquare, Lightbulb, Clock, ShieldAlert, History, Settings, Info } from 'lucide-react';
import { geminiService } from '../services/gemini';
import { MarkdownContent } from '../components/CodeBlock';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTIONS = [
  "Player movement with jumping and gravity",
  "Third person camera following player",
  "Enemy AI that chases the player",
  "Shooting system with projectiles",
  "Health system with UI updates",
  "Inventory system with item pickup"
];

const DAILY_LIMIT = 5;
const COOLDOWN_MS = 24 * 60 * 60 * 1000;

export const PlaygroundPage = () => {
  const [input, setInput] = React.useState('');
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [generationsCount, setGenerationsCount] = React.useState(0);
  const [lastGenerationTime, setLastGenerationTime] = React.useState<number | null>(null);
  const [timeLeft, setTimeLeft] = React.useState<string | null>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  // Load limits from localStorage
  React.useEffect(() => {
    const storedData = localStorage.getItem('magic_ai_usage');
    if (storedData) {
      const { count, timestamp } = JSON.parse(storedData);
      const now = Date.now();
      
      if (now - timestamp > COOLDOWN_MS) {
        // Reset if cooldown passed
        setGenerationsCount(0);
        setLastGenerationTime(null);
        localStorage.removeItem('magic_ai_usage');
      } else {
        setGenerationsCount(count);
        setLastGenerationTime(timestamp);
      }
    }
  }, []);

  // Cooldown timer logic
  React.useEffect(() => {
    if (generationsCount >= DAILY_LIMIT && lastGenerationTime) {
      const interval = setInterval(() => {
        const now = Date.now();
        const diff = COOLDOWN_MS - (now - lastGenerationTime);
        
        if (diff <= 0) {
          setGenerationsCount(0);
          setLastGenerationTime(null);
          setTimeLeft(null);
          localStorage.removeItem('magic_ai_usage');
          clearInterval(interval);
        } else {
          const hours = Math.floor(diff / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);
          setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [generationsCount, lastGenerationTime]);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || isLoading) return;
    if (generationsCount >= DAILY_LIMIT) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const assistantMessageId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, { id: assistantMessageId, role: 'assistant', content: '' }]);

    try {
      let fullContent = '';
      await geminiService.generateCodeStream(text, (chunk) => {
        fullContent += chunk;
        setMessages(prev => 
          prev.map(msg => 
            msg.id === assistantMessageId ? { ...msg, content: fullContent } : msg
          )
        );
      });

      // Update generation count
      const newCount = generationsCount + 1;
      const now = Date.now();
      setGenerationsCount(newCount);
      if (!lastGenerationTime) setLastGenerationTime(now);
      
      localStorage.setItem('magic_ai_usage', JSON.stringify({
        count: newCount,
        timestamp: lastGenerationTime || now
      }));

    } catch (error) {
      setMessages(prev => 
        prev.map(msg => 
          msg.id === assistantMessageId 
            ? { ...msg, content: "Sorry, I encountered an error while generating the code. Please try again." } 
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const isLimitReached = generationsCount >= DAILY_LIMIT;

  return (
    <div className="pt-16 h-screen flex bg-zinc-950 overflow-hidden">
      {/* Left Sidebar */}
      <div className="hidden lg:flex w-64 flex-col border-r border-white/10 bg-zinc-900/30">
        <div className="p-6 border-b border-white/10">
          <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
            <History className="w-3 h-3" /> History
          </h3>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {messages.filter(m => m.role === 'user').map((msg, idx) => (
            <button 
              key={idx}
              className="w-full text-left p-3 rounded-xl text-xs text-zinc-400 hover:bg-white/5 hover:text-white transition-all truncate"
            >
              {msg.content}
            </button>
          ))}
          {messages.length === 0 && (
            <p className="text-xs text-zinc-600 text-center mt-10 italic">No recent activity</p>
          )}
        </div>
        <div className="p-4 border-t border-white/10 space-y-2">
          <div className="p-3 rounded-xl bg-brand-500/5 border border-brand-500/10">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold text-zinc-500 uppercase">Daily Usage</span>
              <span className="text-[10px] font-bold text-brand-400">{generationsCount}/{DAILY_LIMIT}</span>
            </div>
            <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(generationsCount / DAILY_LIMIT) * 100}%` }}
                className="h-full bg-brand-500"
              />
            </div>
          </div>
          <button className="w-full flex items-center gap-3 p-3 rounded-xl text-xs text-zinc-400 hover:bg-white/5 transition-all">
            <Settings className="w-4 h-4" /> Settings
          </button>
          <button className="w-full flex items-center gap-3 p-3 rounded-xl text-xs text-zinc-400 hover:bg-white/5 transition-all">
            <Info className="w-4 h-4" /> Help & Docs
          </button>
        </div>
      </div>

      {/* Main Chat Section */}
      <div className="flex-1 flex flex-col relative bg-gradient-mesh">
        {/* Header */}
        <div className="border-b border-white/10 px-6 py-3 flex items-center justify-between bg-zinc-950/50 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-500/20 rounded-lg flex items-center justify-center">
              <Terminal className="w-4 h-4 text-brand-400" />
            </div>
            <div>
              <h2 className="text-sm font-bold font-display">ITsMagic AI Agent</h2>
              <p className="text-[10px] text-zinc-500 uppercase tracking-tighter">Gemini 3 Flash • Documentation Aware</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setMessages([])}
              className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              title="Clear Chat"
            >
              <RefreshCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Chat Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth"
        >
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center max-w-2xl mx-auto text-center space-y-8">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-20 h-20 bg-brand-500/10 rounded-3xl flex items-center justify-center shadow-2xl shadow-brand-500/10"
              >
                <Wand2 className="w-10 h-10 text-brand-400" />
              </motion.div>
              <div>
                <h3 className="text-3xl font-display font-bold mb-3 text-gradient">Magic Code Generator</h3>
                <p className="text-zinc-400 text-sm max-w-md mx-auto">
                  Describe your game mechanic and I'll generate native ITsMagic component code following the engine's architecture.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    disabled={isLimitReached}
                    className="text-left p-4 glass-card glass-hover rounded-2xl text-xs text-zinc-300 flex items-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Lightbulb className="w-4 h-4 text-brand-400 group-hover:text-brand-300 flex-shrink-0" />
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center shadow-lg ${
                    msg.role === 'user' ? 'bg-zinc-800' : 'bg-brand-500'
                  }`}>
                    {msg.role === 'user' ? <MessageSquare className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-white" />}
                  </div>
                  <div className={`p-5 rounded-2xl shadow-xl ${
                    msg.role === 'user' 
                      ? 'bg-brand-500/10 border border-brand-500/20 text-zinc-100' 
                      : 'bg-zinc-900/80 backdrop-blur-sm border border-white/5'
                  }`}>
                    {msg.role === 'assistant' ? (
                      <MarkdownContent content={msg.content || (isLoading && msg.content === '' ? '...' : '')} />
                    ) : (
                      <p className="text-sm leading-relaxed">{msg.content}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Input Area */}
        <div className="p-6 bg-zinc-950/80 backdrop-blur-2xl border-t border-white/10">
          <div className="max-w-4xl mx-auto relative">
            {isLimitReached && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -top-16 left-0 right-0 p-3 glass-card rounded-xl border-brand-500/30 flex items-center justify-between"
              >
                <div className="flex items-center gap-3 text-xs text-brand-400 font-bold">
                  <ShieldAlert className="w-4 h-4" />
                  Daily generation limit reached
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <Clock className="w-3 h-3" />
                  Reset in: <span className="text-white font-mono">{timeLeft}</span>
                </div>
              </motion.div>
            )}

            <div className="relative group">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                disabled={isLimitReached || isLoading}
                placeholder={isLimitReached ? "Limit reached. Please wait for cooldown..." : "Describe your game mechanic..."}
                className={`w-full bg-zinc-900/50 border border-white/10 rounded-2xl p-4 pr-16 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 min-h-[64px] max-h-[200px] resize-none transition-all ${
                  isLimitReached ? 'opacity-50 cursor-not-allowed grayscale' : 'hover:border-white/20'
                }`}
                rows={1}
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading || isLimitReached}
                className="absolute right-3 bottom-3 p-2.5 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 disabled:hover:bg-brand-500 text-white rounded-xl transition-all shadow-lg shadow-brand-500/20 active:scale-95"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 mt-4">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">
              MagicAI can make mistakes. Verify code before using.
            </p>
            <div className="h-1 w-1 rounded-full bg-zinc-700" />
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">
              Usage: {generationsCount}/{DAILY_LIMIT}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

