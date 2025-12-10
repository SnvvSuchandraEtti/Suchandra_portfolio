import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, Loader2, User, ChevronRight } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hi! I'm SuchandraAI 🤖. I can analyze Suchandra's projects or tell you about his skills. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Suggestions to display when chat is empty or idle
  const suggestions = [
    "What are Suchandra's key skills?",
    "Tell me about the HOOT 2.0 project.",
    "How do I contact Suchandra?",
    "Summarize his experience."
  ];

  // Listen for custom event to open chat with specific query
  useEffect(() => {
    const handleOpenChat = (e: CustomEvent<{ query: string }>) => {
      setIsOpen(true);
      if (e.detail?.query) {
        handleSend(e.detail.query);
      }
    };

    window.addEventListener('open-chat' as any, handleOpenChat as any);
    return () => window.removeEventListener('open-chat' as any, handleOpenChat as any);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, loading]);

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const responseText = await sendMessageToGemini(text);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative group"
        >
           <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
           <div className="relative w-16 h-16 bg-surface rounded-full flex items-center justify-center border border-white/10 shadow-xl group-hover:scale-110 transition-transform duration-300">
             <Bot className="w-8 h-8 text-primary animate-bounce-subtle" />
             <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
           </div>
           <div className="absolute bottom-20 right-0 bg-white text-surface px-4 py-2 rounded-xl text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
             Chat with AI
           </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-[#0f172a]/95 backdrop-blur-xl border border-white/10 rounded-3xl w-[90vw] md:w-[400px] h-[600px] shadow-2xl flex flex-col overflow-hidden animate-fade-in-up origin-bottom-right">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-4 flex justify-between items-center border-b border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(to_bottom,white,transparent)] pointer-events-none"></div>
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20 ring-2 ring-white/10">
                <Sparkles className="w-5 h-5 text-white fill-white" />
              </div>
              <div>
                <h3 className="font-bold text-white flex items-center gap-2">
                  SuchandraAI <span className="px-1.5 py-0.5 rounded-full bg-primary/20 text-[10px] text-primary border border-primary/20 font-mono">BETA</span>
                </h3>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Online
                </span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors relative z-10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  {/* Avatar */}
                  <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                    msg.role === 'user' 
                      ? 'bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10' 
                      : 'bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20'
                  }`}>
                    {msg.role === 'user' ? <User className="w-4 h-4 text-gray-300" /> : <Bot className="w-4 h-4 text-white" />}
                  </div>

                  {/* Bubble */}
                  <div
                    className={`p-4 rounded-2xl text-sm leading-relaxed shadow-md ${
                      msg.role === 'user'
                        ? 'bg-[#1e293b] text-gray-100 border border-white/5 rounded-tr-none'
                        : 'bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 text-gray-100 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start animate-fade-in">
                <div className="flex items-center gap-3 max-w-[85%]">
                   <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                     <Loader2 className="w-4 h-4 text-white animate-spin" />
                   </div>
                   <div className="px-4 py-3 bg-[#1e293b] rounded-2xl rounded-tl-none border border-white/5">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="w-2 h-2 bg-primary rounded-full animate-bounce"></span>
                      </div>
                   </div>
                </div>
              </div>
            )}

            {/* Suggestions */}
            {messages.length < 3 && !loading && (
              <div className="grid grid-cols-1 gap-2 mt-4">
                <p className="text-xs text-gray-500 font-medium mb-1 ml-1">Suggested Questions:</p>
                {suggestions.map((s) => (
                  <button 
                    key={s}
                    onClick={() => handleSend(s)}
                    className="text-left px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-sm text-gray-300 transition-colors flex items-center justify-between group"
                  >
                    {s} <ChevronRight className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 bg-[#0f172a] border-t border-white/5">
            <div className="relative group">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask anything about Suchandra..."
                className="w-full bg-[#1e293b] border border-white/10 rounded-xl pl-4 pr-12 py-4 text-sm text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-inner group-hover:border-white/20"
              />
              <button
                onClick={() => handleSend()}
                disabled={loading || !input.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-gradient-to-r from-primary to-secondary rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-primary/25 transition-all transform hover:scale-105 active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="text-center mt-2">
              <span className="text-[10px] text-gray-500">AI can make mistakes. Please verify important info.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};