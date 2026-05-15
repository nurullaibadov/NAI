"use client";

import React from "react";
import { X, User, Moon, Sun, Monitor, Globe, Bell, Shield, Trash2 } from "lucide-react";
import { useChatStore } from "@/store/use-chat-store";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function SettingsModal() {
  const { isSettingsOpen, toggleSettings, clearChats } = useChatStore();
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = React.useState("general");

  if (!isSettingsOpen) return null;

  const tabs = [
    { id: "general", label: "General", icon: Monitor },
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={toggleSettings}
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative w-full max-w-2xl bg-card border shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row h-[600px]"
      >
        {/* Sidebar */}
        <div className="w-full md:w-64 bg-secondary/30 border-r p-6 flex flex-col">
          <h2 className="text-xl font-bold mb-6">Settings</h2>
          <nav className="flex-1 space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl transition-all text-sm font-medium",
                  activeTab === tab.id 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </nav>
          
          <button
            onClick={() => {
              if (confirm("Are you sure you want to clear all chats?")) {
                clearChats();
                toggleSettings();
              }
            }}
            className="flex items-center gap-3 p-3 rounded-xl text-destructive hover:bg-destructive/10 transition-all text-sm font-medium mt-auto"
          >
            <Trash2 size={18} />
            Clear All Data
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-bold capitalize">{activeTab} Settings</h3>
            <button onClick={toggleSettings} className="p-2 rounded-full hover:bg-secondary transition-all">
              <X size={20} />
            </button>
          </div>

          <div className="space-y-8">
            {activeTab === "general" && (
              <>
                <div className="space-y-4">
                  <label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Appearance</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: "light", label: "Light", icon: Sun },
                      { id: "dark", label: "Dark", icon: Moon },
                      { id: "system", label: "System", icon: Monitor },
                    ].map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setTheme(t.id)}
                        className={cn(
                          "flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all",
                          theme === t.id ? "border-primary bg-primary/5 text-primary" : "hover:border-primary/50"
                        )}
                      >
                        <t.icon size={24} />
                        <span className="text-xs font-medium">{t.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  <label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Language</label>
                  <select className="w-full bg-secondary/50 border rounded-xl p-3 outline-none focus:ring-2 ring-primary/20">
                    <option>English (US)</option>
                    <option>Turkish</option>
                    <option>Spanish</option>
                    <option>French</option>
                  </select>
                </div>
              </>
            )}

            {activeTab === "profile" && (
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary border-2 border-primary/20">
                    <User size={40} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold">User Name</h4>
                    <p className="text-sm text-muted-foreground">user@example.com</p>
                    <button className="text-xs font-bold text-primary mt-2 hover:underline">Change Avatar</button>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Display Name</label>
                    <input type="text" defaultValue="User" className="w-full bg-secondary/50 border rounded-xl p-3 outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Bio</label>
                    <textarea className="w-full bg-secondary/50 border rounded-xl p-3 outline-none h-24 resize-none" placeholder="Tell us about yourself..." />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="space-y-4">
                {[
                  { label: "Email Notifications", desc: "Receive updates about new features" },
                  { label: "Desktop Notifications", desc: "Get notified when AI finishes long tasks" },
                  { label: "Sound Effects", desc: "Play sounds on message sent/received" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-4 rounded-2xl bg-secondary/30 border">
                    <div>
                      <p className="font-medium">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                    <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
