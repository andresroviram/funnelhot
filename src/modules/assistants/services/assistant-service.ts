import type { Assistant, CreateAssistantDto, UpdateAssistantDto } from '@/src/modules/assistants/types/assistant.types';

const INITIAL_ASSISTANTS: Assistant[] = [
    {
        id: "1",
        name: "Asistente de Ventas",
        language: "Español",
        tone: "Profesional",
        responseLength: {
            short: 30,
            medium: 50,
            long: 20
        },
        audioEnabled: true,
        rules: "Eres un asistente especializado en ventas. Siempre sé cordial y enfócate en identificar necesidades del cliente antes de ofrecer productos.",
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-10')
    },
    {
        id: "2",
        name: "Soporte Técnico",
        language: "Inglés",
        tone: "Amigable",
        responseLength: {
            short: 20,
            medium: 30,
            long: 50
        },
        audioEnabled: false,
        rules: "Ayudas a resolver problemas técnicos de manera clara y paso a paso. Siempre confirma que el usuario haya entendido antes de continuar.",
        createdAt: new Date('2024-01-08'),
        updatedAt: new Date('2024-01-08')
    },
    {
        id: "3",
        name: "Marketing Digital",
        language: "Español",
        tone: "Casual",
        responseLength: {
            short: 25,
            medium: 45,
            long: 30
        },
        audioEnabled: true,
        rules: "Eres experto en marketing digital y redes sociales. Ayudas a crear estrategias de contenido atractivas y aumentar el engagement con la audiencia.",
        createdAt: new Date('2024-01-12'),
        updatedAt: new Date('2024-01-12')
    },
    {
        id: "4",
        name: "Servicio al Cliente",
        language: "Español",
        tone: "Amigable",
        responseLength: {
            short: 40,
            medium: 40,
            long: 20
        },
        audioEnabled: true,
        rules: "Tu objetivo es brindar un excelente servicio al cliente. Siempre mantén la calma, escucha activamente y busca soluciones satisfactorias para todos.",
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15')
    },
    {
        id: "5",
        name: "Recursos Humanos",
        language: "Portugués",
        tone: "Formal",
        responseLength: {
            short: 15,
            medium: 35,
            long: 50
        },
        audioEnabled: false,
        rules: "Especialista en gestión de talento humano. Ayudas con procesos de reclutamiento, desarrollo profesional y resolución de conflictos laborales con un enfoque empático.",
        createdAt: new Date('2024-01-18'),
        updatedAt: new Date('2024-01-18')
    },
    {
        id: "6",
        name: "Consultor Financiero",
        language: "Inglés",
        tone: "Profesional",
        responseLength: {
            short: 20,
            medium: 50,
            long: 30
        },
        audioEnabled: true,
        rules: "Eres un consultor financiero experto. Proporcionas consejos claros sobre inversiones, presupuestos y planificación financiera personal y empresarial.",
        createdAt: new Date('2024-01-20'),
        updatedAt: new Date('2024-01-20')
    }
];

const MOCK_RESPONSES = [
    "Entendido, ¿en qué más puedo ayudarte?",
    "Esa es una excelente pregunta. Déjame explicarte...",
    "Claro, con gusto te ayudo con eso.",
    "¿Podrías darme más detalles sobre tu consulta?",
    "Perfecto, he registrado esa información.",
    "Me parece una buena idea. ¿Quieres que profundice en algún aspecto?",
    "Entiendo tu punto de vista. Permíteme agregar algo...",
    "Eso es correcto. ¿Hay algo más que te gustaría saber?"
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const shouldSimulateError = () => Math.random() < 0.1;

const generateId = () => Date.now().toString() + Math.random().toString(36).slice(2, 9);

export const getAssistants = async (): Promise<Assistant[]> => {
    await delay(300);

    if (shouldSimulateError()) {
        throw new Error('Error al cargar los asistentes');
    }

    return [...INITIAL_ASSISTANTS];
};

export const getAssistant = async (id: string): Promise<Assistant | null> => {
    await delay(200);

    if (shouldSimulateError()) {
        throw new Error('Error al cargar el asistente');
    }

    const assistant = INITIAL_ASSISTANTS.find(a => a.id === id);
    return assistant || null;
};

export const createAssistant = async (data: CreateAssistantDto): Promise<Assistant> => {
    await delay(400);

    if (shouldSimulateError()) {
        throw new Error('Error al crear el asistente');
    }

    const newAssistant: Assistant = {
        ...data,
        id: generateId(),
        rules: '',
        createdAt: new Date(),
        updatedAt: new Date()
    };

    return newAssistant;
};

export const updateAssistant = async (data: UpdateAssistantDto): Promise<Assistant> => {
    await delay(350);

    if (shouldSimulateError()) {
        throw new Error('Error al actualizar el asistente');
    }

    const existing = INITIAL_ASSISTANTS.find(a => a.id === data.id);
    if (!existing) {
        throw new Error('Asistente no encontrado');
    }

    const updatedAssistant: Assistant = {
        ...existing,
        ...data,
        updatedAt: new Date()
    };

    return updatedAssistant;
};

export const deleteAssistant = async (id: string): Promise<void> => {
    await delay(250);

    if (shouldSimulateError()) {
        throw new Error('Error al eliminar el asistente');
    }

    const assistantIndex = INITIAL_ASSISTANTS.findIndex(a => a.id === id);

    if (assistantIndex === -1) {
        throw new Error('Asistente no encontrado');
    }

    INITIAL_ASSISTANTS.splice(assistantIndex, 1);

    console.log(`Asistente ${id} eliminado exitosamente`);
    return;
};

export const getAssistantResponse = async ({ message, assistantId }: { message: string, assistantId: string }): Promise<string> => {
    await delay(1000 + Math.random() * 1000); // 1-2 segundos

    if (shouldSimulateError()) {
        throw new Error('Error al obtener respuesta del asistente');
    }

    console.log(`Respuesta para asistente ${assistantId} al mensaje: ${message}`);

    const randomResponse = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];
    return randomResponse;
};