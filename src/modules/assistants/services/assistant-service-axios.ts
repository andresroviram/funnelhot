import { apiClient } from "@/src/core/api";
import type {
    Assistant,
    CreateAssistantDto,
    UpdateAssistantDto,
} from "../types/assistant.types";

export const getAssistants = async (): Promise<Assistant[]> => {
    const response = await apiClient.get<Assistant[]>("/assistants", {
        params: {
            page: 0,
            page_size: 50,
        },
    });
    return response.data;
};

export const getAssistant = async (id: string): Promise<Assistant> => {
    const { data } = await apiClient.get<Assistant>(`/assistants/${id}`);
    return data;
};

export const createAssistant = async (dto: CreateAssistantDto): Promise<Assistant> => {
    const { data } = await apiClient.post<Assistant>("/assistants", dto);
    return data;
};

export const updateAssistant = async (dto: UpdateAssistantDto): Promise<Assistant> => {
    const { id, ...updateData } = dto;
    const { data } = await apiClient.put<Assistant>(
        `/assistants/${id}`,
        updateData,
    );
    return data;
};

export const deleteAssistant = async (id: string): Promise<void> => {
    await apiClient.delete(`/assistants/${id}`);
};

export const getAssistantResponse = async (params: {
    message: string;
    assistantId: string;
}): Promise<string> => {
    const { data } = await apiClient.post<{ response: string }>(
        `/assistants/${params.assistantId}/chat`,
        { message: params.message },
    );
    return data.response;
};
