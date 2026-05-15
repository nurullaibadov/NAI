"use client";

import React from "react";
import { Plus, MessageSquare, Trash2, Settings, User, LogOut, Menu, X } from "lucide-react";
import { useChatStore } from "@/store/use-chat-store";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { motion, AnimatePresence } from "framer-motion";

export function Sidebar() {
  const { chats, currentChatId, addChat, deleteChat, selectChat, toggleSettings } = useChatStore();
  const [isOpen, setIsOpen] = React.useState(true);
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredChats = chats.filter((chat) =>
    chat.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        className="fixed top-4 left-4 z-50 md:hidden p-2 bg-background border rounded-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className={cn(
              "fixed inset-y-0 left-0 z-40 w-72 bg-card border-r flex flex-col transition-all duration-300 md:relative",
              !isOpen && "-translate-x-full md:translate-x-0 md:w-0"
            )}
          >
            <div className="p-4 flex flex-col h-full">
              {/* Brand */}
              <div className="flex items-center gap-3 mb-6 px-2">
                <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl">
                  N
                </div>
                <h1 className="text-xl font-bold tracking-tight">NAI</h1>
              </div>

              {/* New Chat Button */}
              <button
                onClick={addChat}
                className="flex items-center gap-2 w-full p-3 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-all mb-4 shadow-lg shadow-primary/20"
              >
                <Plus size={18} />
                <span className="font-medium">New Chat</span>
              </button>

              {/* Search */}
              <div className="relative mb-4">
                <input
                  type="text"
                  placeholder="Search chats..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-secondary/50 border border-transparent focus:border-primary/20 rounded-xl py-2 px-4 text-sm outline-none transition-all"
                />
              </div>

              {/* Chat History */}
              <div className="flex-1 overflow-y-auto space-y-1 pr-2">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-2">Recent Chats</p>
                {filteredChats.map((chat) => (

                  <div
                    key={chat.id}
                    className={cn(
                      "group flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all hover:bg-secondary/80",
                      currentChatId === chat.id ? "bg-secondary ring-1 ring-primary/20" : "transparent"
                    )}
                    onClick={() => selectChat(chat.id)}
                  >
                    <MessageSquare size={16} className={cn(currentChatId === chat.id ? "text-primary" : "text-muted-foreground")} />
                    <span className="flex-1 text-sm truncate font-medium">{chat.title}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteChat(chat.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:text-destructive transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="pt-4 border-t space-y-2">
                <div className="flex items-center justify-between px-2 mb-2">
                   <ThemeToggle />
                   <button 
                    onClick={toggleSettings}
                    className="p-2 rounded-xl hover:bg-secondary transition-colors"
                   >
                     <Settings size={20} className="text-muted-foreground" />
                   </button>
                </div>

                
                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-all cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                    <User size={16} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">User</p>
                    <p className="text-xs text-muted-foreground">Pro Plan</p>
                  </div>
                  <LogOut size={16} className="text-muted-foreground" />
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
