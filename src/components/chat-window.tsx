"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Paperclip, Loader2, Copy, RotateCcw, Edit2 } from "lucide-react";
import { useChatStore } from "@/store/use-chat-store";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function ChatWindow() {
  const { chats, currentChatId, addMessage, isLoading, setLoading } = useChatStore();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const currentChat = chats.find((c) => c.id === currentChatId);
  const messages = currentChat?.messages || [];

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async () => {
    if (!input.trim() || !currentChatId || isLoading) return;

    const userMessage = input;
    setInput("");
    addMessage(currentChatId, { role: "user", content: userMessage });
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          messages: [...messages, { role: "user", content: userMessage }] 
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      addMessage(currentChatId, { role: "assistant", content: data.content });
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const handleRegenerate = async (index: number) => {
    if (!currentChatId || isLoading) return;
    
    // Find the last user message before this assistant message
    const history = messages.slice(0, index);
    const lastUserMsg = history.reverse().find(m => m.role === "user");
    
    if (!lastUserMsg) return;
    
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          messages: messages.slice(0, index).filter(m => m.role !== "assistant" || messages.indexOf(m) < index) 
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      // Replace or add the new message? Usually ChatGPT replaces the last one.
      // For simplicity, we'll just add a new one or update the store to allow updating.
      addMessage(currentChatId, { role: "assistant", content: data.content });
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (!currentChatId) {

    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md"
        >
          <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Sparkles size={40} className="text-primary animate-pulse" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Welcome to NAI</h2>
          <p className="text-muted-foreground mb-8">
            The next generation of AI assistance. Start a new conversation to experience the future of productivity.
          </p>
          <div className="grid grid-cols-2 gap-4">
             {["Write an essay", "Explain quantum physics", "Code a website", "Draft an email"].map((hint) => (
               <button 
                key={hint}
                className="p-4 rounded-2xl bg-secondary hover:bg-accent border transition-all text-sm font-medium"
                onClick={() => {
                  // This is a bit hacky but works for the demo
                  // addChat logic would go here if we wanted to auto-start
                }}
               >
                 {hint}
               </button>
             ))}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background/50">
      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, index) => (
            <motion.div
              key={msg.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className={cn(
                "flex flex-col max-w-[85%] md:max-w-[75%]",
                msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
              )}
            >
              <div className={cn(
                "group relative p-4 md:p-6 rounded-3xl text-sm md:text-base leading-relaxed shadow-sm",
                msg.role === "user" 
                  ? "bg-primary text-primary-foreground rounded-tr-none" 
                  : "bg-card border glass rounded-tl-none"
              )}>
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    code({ node, inline, className, children, ...props }: any) {
                      const match = /language-(\w+)/.exec(className || "");
                      return !inline && match ? (
                        <div className="relative mt-4 mb-4 rounded-lg overflow-hidden border border-white/10">
                          <div className="bg-black/50 px-4 py-2 text-xs flex justify-between items-center text-white/70">
                            <span>{match[1]}</span>
                            <button onClick={() => copyToClipboard(String(children))}>
                              <Copy size={12} />
                            </button>
                          </div>
                          <SyntaxHighlighter
                            style={vscDarkPlus}
                            language={match[1]}
                            PreTag="div"
                            {...props}
                          >
                            {String(children).replace(/\n$/, "")}
                          </SyntaxHighlighter>
                        </div>
                      ) : (
                        <code className={cn("bg-black/10 dark:bg-white/10 px-1 rounded", className)} {...props}>
                          {children}
                        </code>
                      );
                    },
                    p: ({children}) => <p className="mb-4 last:mb-0">{children}</p>,
                    ul: ({children}) => <ul className="list-disc pl-4 mb-4 space-y-2">{children}</ul>,
                    ol: ({children}) => <ol className="list-decimal pl-4 mb-4 space-y-2">{children}</ol>,
                  }}
                >
                  {msg.content}
                </ReactMarkdown>
                
                {/* Actions */}
                <div className={cn(
                  "absolute -bottom-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity",
                  msg.role === "user" ? "right-0" : "left-0"
                )}>
                  <button onClick={() => copyToClipboard(msg.content)} className="p-1 hover:text-primary transition-colors">
                    <Copy size={14} />
                  </button>
                  {msg.role === "assistant" && (
                    <button 
                      onClick={() => handleRegenerate(index)}
                      className="p-1 hover:text-primary transition-colors"
                    >
                      <RotateCcw size={14} />
                    </button>
                  )}
                  {msg.role === "user" && (
                    <button className="p-1 hover:text-primary transition-colors">
                      <Edit2 size={14} />
                    </button>
                  )}
                </div>

              </div>
              <span className="text-[10px] text-muted-foreground mt-2 px-2">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-start gap-4"
          >
            <div className="p-4 rounded-3xl bg-card border glass rounded-tl-none flex items-center gap-3">
              <Loader2 className="animate-spin text-primary" size={20} />
              <span className="text-sm font-medium animate-pulse">NAI is thinking...</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 md:p-8 bg-gradient-to-t from-background via-background/80 to-transparent">
        <div className="max-w-4xl mx-auto relative">
          <div className="relative group">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Ask NAI anything..."
              className="w-full bg-card border focus:border-primary/50 focus:ring-4 focus:ring-primary/5 rounded-2xl md:rounded-3xl p-4 md:p-6 pr-24 md:pr-32 resize-none h-16 md:h-20 max-h-48 transition-all glass shadow-2xl"
            />
            <div className="absolute right-2 md:right-4 bottom-2 md:bottom-4 flex items-center gap-2">
              <button className="p-2 md:p-3 text-muted-foreground hover:text-primary transition-colors">
                <Paperclip size={20} />
              </button>
              <button
                onClick={handleSendMessage}
                disabled={!input.trim() || isLoading}
                className="p-2 md:p-3 bg-primary text-primary-foreground rounded-xl md:rounded-2xl hover:opacity-90 disabled:opacity-50 transition-all shadow-lg shadow-primary/20"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
          <p className="text-[10px] md:text-xs text-center text-muted-foreground mt-3">
            NAI can make mistakes. Check important info.
          </p>
        </div>
      </div>
    </div>
  );
}
