export interface Assistant {
    id: string;
    name: string;
    language: 'Español' | 'Inglés' | 'Portugués';
    tone: 'Formal' | 'Casual' | 'Profesional' | 'Amigable';
    responseLength: {
        short: number;
        medium: number;
        long: number;
    };
    audioEnabled: boolean;
    rules?: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface ChatMessage {
    id: string;
    content: string;
    type: 'user' | 'assistant';
    timestamp: Date;
}

export interface CreateAssistantDto {
    name: string;
    language: Assistant['language'];
    tone: Assistant['tone'];
    responseLength: Assistant['responseLength'];
    audioEnabled: boolean;
}

export interface UpdateAssistantDto extends Partial<CreateAssistantDto> {
    id: string;
    rules?: string;
}

export type ModalMode = 'create' | 'edit';
export type ModalStep = 1 | 2;
