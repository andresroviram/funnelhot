import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import {
    createAssistant,
    deleteAssistant,
    getAssistant,
    getAssistantResponse,
    getAssistants,
    updateAssistant as updateAssistantService,
} from "../services/assistant-service";
import { useAssistantStore } from "../stores/assistant-store";
import type {
    Assistant,
    CreateAssistantDto,
    UpdateAssistantDto,
} from "../types";

export const QUERY_KEYS = {
    assistants: ["assistants"] as const,
    assistant: (id: string) => ["assistant", id] as const,
    assistantResponse: (assistantId: string, message: string) =>
        ["assistantResponse", assistantId, message] as const,
};

export function useAssistants() {
    const setAssistants = useAssistantStore((state) => state.setAssistants);

    return useQuery({
        queryKey: QUERY_KEYS.assistants,
        queryFn: async () => {
            const assistants = await getAssistants();
            setAssistants(assistants);
            return assistants;
        },
        staleTime: 5 * 60 * 1000,
    });
}

export function useAssistant(id: string) {
    const queryClient = useQueryClient();

    const setSelectedAssistant = useAssistantStore(
        (state) => state.setSelectedAssistant,
    );

    return useQuery({
        queryKey: QUERY_KEYS.assistant(id),
        queryFn: async () => {
            if (!id || id.trim() === '') {
                setSelectedAssistant(null);
                return null;
            }
            const previousAssistant = queryClient.getQueryData<Assistant>(
                QUERY_KEYS.assistant(id),
            );

            const assistant = await getAssistant(id);
            setSelectedAssistant(assistant || previousAssistant || null);
            return assistant || previousAssistant;
        },
        enabled: !!id && id.trim() !== '',
        staleTime: 5 * 60 * 1000,
        retry: 2,
    });
}

export function useCreateAssistant() {
    const queryClient = useQueryClient();
    const addAssistant = useAssistantStore((state) => state.addAssistant);

    return useMutation({
        mutationFn: createAssistant,
        onMutate: async (newAssistant: CreateAssistantDto) => {
            await queryClient.cancelQueries({ queryKey: QUERY_KEYS.assistants });

            const previousAssistants = queryClient.getQueryData<Assistant[]>(
                QUERY_KEYS.assistants,
            );

            if (previousAssistants) {
                const optimisticAssistant: Assistant = {
                    ...newAssistant,
                    id: `temp-${Date.now()}`,
                    rules: "",
                    createdAt: new Date(),
                    updatedAt: new Date(),
                };

                queryClient.setQueryData<Assistant[]>(QUERY_KEYS.assistants, [
                    ...previousAssistants,
                    optimisticAssistant,
                ]);
                queryClient.setQueryData<Assistant>(
                    QUERY_KEYS.assistant(optimisticAssistant.id),
                    optimisticAssistant,
                );
            }

            return { previousAssistants };
        },
        onSuccess: (data: Assistant) => {
            addAssistant(data);

            // queryClient.invalidateQueries({ queryKey: QUERY_KEYS.assistants });

            toast.success("Asistente creado exitosamente");
        },
        onError: (error, _variables, context) => {
            if (context?.previousAssistants) {
                queryClient.setQueryData(
                    QUERY_KEYS.assistants,
                    context.previousAssistants,
                );
            }

            const errorMessage =
                error instanceof Error ? error.message : "Error al crear el asistente";
            toast.error(errorMessage);
        },
    });
}

export function useUpdateAssistant() {
    const queryClient = useQueryClient();
    const updateAssistant = useAssistantStore((state) => state.updateAssistant);

    return useMutation({
        mutationFn: updateAssistantService,
        onMutate: async (updatedAssistant: UpdateAssistantDto) => {
            await queryClient.cancelQueries({ queryKey: QUERY_KEYS.assistants });
            await queryClient.cancelQueries({
                queryKey: QUERY_KEYS.assistant(updatedAssistant.id),
            });

            const previousAssistants = queryClient.getQueryData<Assistant[]>(
                QUERY_KEYS.assistants,
            );

            if (previousAssistants) {
                const optimisticList = previousAssistants.map((assistant) =>
                    assistant.id === updatedAssistant.id
                        ? { ...assistant, ...updatedAssistant, updatedAt: new Date() }
                        : assistant,
                );
                queryClient.setQueryData<Assistant[]>(
                    QUERY_KEYS.assistants,
                    optimisticList,
                );
            }

            const previousAssistant = queryClient.getQueryData<Assistant>(
                QUERY_KEYS.assistant(updatedAssistant.id),
            );

            if (previousAssistant) {
                const optimisticAssistant = {
                    ...previousAssistant,
                    ...updatedAssistant,
                    updatedAt: new Date(),
                };
                queryClient.setQueryData(
                    QUERY_KEYS.assistant(updatedAssistant.id),
                    optimisticAssistant,
                );
            }

            return { previousAssistants, previousAssistant };
        },
        onSuccess: (data: Assistant) => {
            updateAssistant(data);

            // queryClient.invalidateQueries({ queryKey: QUERY_KEYS.assistants });
            // queryClient.invalidateQueries({
            //     queryKey: QUERY_KEYS.assistant(data.id),
            // });


            toast.success("Asistente actualizado exitosamente");
        },
        onError: (error, _variables, context) => {
            if (context?.previousAssistants) {
                queryClient.setQueryData(
                    QUERY_KEYS.assistants,
                    context.previousAssistants,
                );
            }

            if (context?.previousAssistant) {
                queryClient.setQueryData(
                    QUERY_KEYS.assistant(_variables.id),
                    context.previousAssistant,
                );
            }

            const errorMessage =
                error instanceof Error
                    ? error.message
                    : "Error al actualizar el asistente";
            toast.error(errorMessage);
        },
    });
}

export function useDeleteAssistant() {
    const queryClient = useQueryClient();
    const removeAssistant = useAssistantStore((state) => state.removeAssistant);

    return useMutation({
        mutationFn: deleteAssistant,
        onMutate: async (id: string) => {
            await queryClient.cancelQueries({ queryKey: QUERY_KEYS.assistants });

            const previousAssistants = queryClient.getQueryData<Assistant[]>(
                QUERY_KEYS.assistants,
            );

            if (previousAssistants) {
                const optimisticList = previousAssistants.filter(
                    (assistant) => assistant.id !== id,
                );
                queryClient.setQueryData<Assistant[]>(
                    QUERY_KEYS.assistants,
                    optimisticList,
                );
            }

            return { previousAssistants };
        },
        onSuccess: (_, id) => {
            removeAssistant(id);
            // queryClient.invalidateQueries({ queryKey: QUERY_KEYS.assistants });
            queryClient.removeQueries({ queryKey: QUERY_KEYS.assistant(id) });

            toast.success("Asistente eliminado exitosamente");
        },
        onError: (error, _variables, context) => {
            if (context?.previousAssistants) {
                queryClient.setQueryData(
                    QUERY_KEYS.assistants,
                    context.previousAssistants,
                );
            }

            const errorMessage =
                error instanceof Error
                    ? error.message
                    : "Error al eliminar el asistente";
            toast.error(errorMessage);
        },
    });
}

export function useAssistantResponse() {
    return useMutation({
        mutationFn: ({
            message,
            assistantId,
        }: {
            message: string;
            assistantId: string;
        }) => getAssistantResponse(message, assistantId),
        onError: (error) => {
            const errorMessage =
                error instanceof Error ? error.message : "Error al obtener respuesta";
            toast.error(errorMessage);
        },
    });
}
