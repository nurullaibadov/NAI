"use client";

import { Sidebar } from "@/components/sidebar";
import { ChatWindow } from "@/components/chat-window";
import { SettingsModal } from "@/components/settings-modal";
import { Toaster } from "sonner";

export default function Home() {
  return (
    <main className="flex h-screen w-full bg-background overflow-hidden selection:bg-primary/30">
      <Sidebar />
      <ChatWindow />
      <SettingsModal />
      <Toaster position="top-center" richColors />
    </main>
  );
}

