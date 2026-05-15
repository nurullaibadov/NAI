import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
}

interface ChatState {
  chats: Chat[];
  currentChatId: string | null;
  isLoading: boolean;
  isSettingsOpen: boolean;
  
  // Actions
  addChat: () => void;
  deleteChat: (id: string) => void;
  selectChat: (id: string) => void;
  addMessage: (chatId: string, message: Omit<Message, "id" | "timestamp">) => void;
  updateMessage: (chatId: string, messageId: string, content: string) => void;
  setLoading: (loading: boolean) => void;
  toggleSettings: () => void;
  clearChats: () => void;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      chats: [],
      currentChatId: null,
      isLoading: false,
      isSettingsOpen: false,

      addChat: () => {

        const newChat: Chat = {
          id: Math.random().toString(36).substring(7),
          title: "New Chat",
          messages: [],
          createdAt: Date.now(),
        };
        set((state) => ({
          chats: [newChat, ...state.chats],
          currentChatId: newChat.id,
        }));
      },

      deleteChat: (id) => {
        set((state) => ({
          chats: state.chats.filter((chat) => chat.id !== id),
          currentChatId: state.currentChatId === id ? null : state.currentChatId,
        }));
      },

      selectChat: (id) => set({ currentChatId: id }),

      addMessage: (chatId, message) => {
        const newMessage: Message = {
          ...message,
          id: Math.random().toString(36).substring(7),
          timestamp: Date.now(),
        };

        set((state) => ({
          chats: state.chats.map((chat) => {
            if (chat.id === chatId) {
              const updatedMessages = [...chat.messages, newMessage];
              // Update title if it's the first user message
              const newTitle = chat.title === "New Chat" && message.role === "user" 
                ? message.content.slice(0, 30) + (message.content.length > 30 ? "..." : "")
                : chat.title;
              
              return { ...chat, messages: updatedMessages, title: newTitle };
            }
            return chat;
          }),
        }));
      },

      updateMessage: (chatId, messageId, content) => {
        set((state) => ({
          chats: state.chats.map((chat) => {
            if (chat.id === chatId) {
              return {
                ...chat,
                messages: chat.messages.map((msg) =>
                  msg.id === messageId ? { ...msg, content } : msg
                ),
              };
            }
            return chat;
          }),
        }));
      },

      setLoading: (loading) => set({ isLoading: loading }),
      
      toggleSettings: () => set((state) => ({ isSettingsOpen: !state.isSettingsOpen })),
      
      clearChats: () => set({ chats: [], currentChatId: null }),

    }),
    {
      name: "nai-chat-storage",
    }
  )
);
