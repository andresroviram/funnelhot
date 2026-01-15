import { z } from 'zod';

export const assistantBasicSchema = z.object({
    name: z
        .string()
        .min(3, 'El nombre debe tener al menos 3 caracteres')
        .max(50, 'El nombre no puede tener más de 50 caracteres'),
    language: z.enum(['Español', 'Inglés', 'Portugués'], {
        message: 'Debes seleccionar un idioma'
    }),
    tone: z.enum(['Formal', 'Casual', 'Profesional', 'Amigable'], {
        message: 'Debes seleccionar un tono'
    })
});

export const assistantResponseSchema = z
    .object({
        short: z
            .number()
            .min(0, 'El valor no puede ser negativo')
            .max(100, 'El valor no puede ser mayor a 100'),
        medium: z
            .number()
            .min(0, 'El valor no puede ser negativo')
            .max(100, 'El valor no puede ser mayor a 100'),
        long: z
            .number()
            .min(0, 'El valor no puede ser negativo')
            .max(100, 'El valor no puede ser mayor a 100'),
        audioEnabled: z.boolean()
    })
    .refine(
        (data) => data.short + data.medium + data.long === 100,
        {
            message: 'Los porcentajes deben sumar exactamente 100%',
            path: ['short'] // Se puede mostrar el error en cualquier campo
        }
    );

export const assistantCompleteSchema = z.object({
    ...assistantBasicSchema.shape,
    responseLength: z.object({
        short: assistantResponseSchema.shape.short,
        medium: assistantResponseSchema.shape.medium,
        long: assistantResponseSchema.shape.long
    }),
    audioEnabled: assistantResponseSchema.shape.audioEnabled
});

export type AssistantBasicFormData = z.infer<typeof assistantBasicSchema>;
export type AssistantResponseFormData = z.infer<typeof assistantResponseSchema>;
export type AssistantCompleteFormData = z.infer<typeof assistantCompleteSchema>;