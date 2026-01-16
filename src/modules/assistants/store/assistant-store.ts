import { create } from "zustand";
import type { Assistant, ChatMessage } from "../types/assistant.types";

interface AssistantStore {
    assistants: Assistant[];
    selectedAssistant: Assistant | null;
    chatMessages: Record<string, ChatMessage[]>;
    isAssistantTyping: boolean;

    setAssistants: (assistants: Assistant[]) => void;
    addAssistant: (assistant: Assistant) => void;
    updateAssistant: (assistant: Assistant) => void;
    removeAssistant: (id: string) => void;
    setSelectedAssistant: (assistant: Assistant | null) => void;

    addChatMessage: (assistantId: string, message: ChatMessage) => void;
    clearChatHistory: (assistantId: string) => void;
    setAssistantTyping: (isTyping: boolean) => void;
}

export const useAssistantStore = create<AssistantStore>((set) => ({
    assistants: [],
    selectedAssistant: null,
    chatMessages: {},
    isAssistantTyping: false,

    setAssistants: (assistants) => set({ assistants }),

    addAssistant: (assistant) =>
        set((state) => ({
            assistants: [...state.assistants, assistant],
        })),

    updateAssistant: (assistant) =>
        set((state) => ({
            assistants: state.assistants.map((a) =>
                a.id === assistant.id ? assistant : a,
            ),
            selectedAssistant:
                state.selectedAssistant?.id === assistant.id
                    ? assistant
                    : state.selectedAssistant,
        })),

    removeAssistant: (id) =>
        set((state) => ({
            assistants: state.assistants.filter((a) => a.id !== id),
            selectedAssistant:
                state.selectedAssistant?.id === id ? null : state.selectedAssistant,
            chatMessages: Object.fromEntries(
                Object.entries(state.chatMessages).filter(([key]) => key !== id),
            ),
        })),

    setSelectedAssistant: (assistant) => set({ selectedAssistant: assistant }),








    addChatMessage: (assistantId, message) =>
        set((state) => ({
            chatMessages: {
                ...state.chatMessages,
                [assistantId]: [...(state.chatMessages[assistantId] || []), message],
            },
        })),

    clearChatHistory: (assistantId) =>
        set((state) => ({
            chatMessages: {
                ...state.chatMessages,
                [assistantId]: [],
            },
        })),

    setAssistantTyping: (isTyping) => set({ isAssistantTyping: isTyping }),
}));
