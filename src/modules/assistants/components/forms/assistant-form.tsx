"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AssistantFormSkeleton, StepIndicator } from "@/src/components";
import {
	useAssistant,
	useCreateAssistant,
	useUpdateAssistant,
} from "@/src/modules/assistants/hooks/use-assistant-queries";
import type {
	CreateAssistantDto,
	UpdateAssistantDto,
} from "@/src/modules/assistants/types/assistant.types";
import type {
	AssistantBasicFormData,
	AssistantResponseFormData,
} from "@/src/modules/assistants/validations/assistant-schema";
import { Step1 } from "./steps/step1";
import { Step2 } from "./steps/step2";

interface AssistantFormProps {
	assistantId?: string;
	onClose?: () => void;
}

export function AssistantForm({ assistantId, onClose }: AssistantFormProps) {
	const router = useRouter();
	const [currentStep, setCurrentStep] = useState(1);
	const [formData, setFormData] = useState<
		Partial<AssistantBasicFormData & AssistantResponseFormData>
	>({});

	const { data: assistant, isLoading, error } = useAssistant(assistantId || "");

	const createMutation = useCreateAssistant();
	const updateMutation = useUpdateAssistant();

	const steps = ["Información Básica", "Configuración de Respuestas"];

	if (assistantId && isLoading) {
		return <AssistantFormSkeleton />;
	}

	if (assistantId && (error || !assistant)) {
		return (
			<div className="p-6 text-center text-red-600 dark:text-red-400">
				Error al cargar el asistente
			</div>
		);
	}

	const handleStep1Submit = (data: AssistantBasicFormData) => {
		setFormData((prev) => ({ ...prev, ...data }));
		setCurrentStep(2);
	};

	const handleStep2Submit = (data: AssistantResponseFormData) => {
		const finalData = { ...formData, ...data };

		if (assistantId) {
			const updateData: UpdateAssistantDto = {
				id: assistantId,
				name: finalData.name ?? "",
				language: finalData.language ?? "Español",
				tone: finalData.tone ?? "Formal",
				responseLength: {
					short: finalData.short ?? 30,
					medium: finalData.medium ?? 50,
					long: finalData.long ?? 20,
				},
				audioEnabled: finalData.audioEnabled || false,
			};

			updateMutation.mutate(updateData, {
				onSuccess: () => {
					router.push("/");
					onClose?.();
				},
			});
		} else {
			const createData: CreateAssistantDto = {
				name: finalData.name ?? "",
				language: finalData.language ?? "Español",
				tone: finalData.tone ?? "Formal",
				responseLength: {
					short: finalData.short ?? 30,
					medium: finalData.medium ?? 50,
					long: finalData.long ?? 20,
				},
				audioEnabled: finalData.audioEnabled || false,
			};

			createMutation.mutate(createData, {
				onSuccess: () => {
					router.push("/");
					onClose?.();
				},
			});
		}
	};

	const handleCancel = () => {
		router.push("/");
		onClose?.();
	};

	const getInitialStep1Data = (): Partial<AssistantBasicFormData> => {
		if (assistant) {
			return {
				name: assistant.name,
				language: assistant.language,
				tone: assistant.tone,
			};
		}
		return formData;
	};

	const getInitialStep2Data = (): Partial<AssistantResponseFormData> => {
		if (assistant) {
			return {
				short: assistant.responseLength.short,
				medium: assistant.responseLength.medium,
				long: assistant.responseLength.long,
				audioEnabled: assistant.audioEnabled,
			};
		}
		return formData;
	};

	if (currentStep === 1) {
		return (
			<div>
				<StepIndicator currentStep={currentStep} totalSteps={2} steps={steps} />
				<Step1
					key={`step1-${assistantId || "new"}-${assistant?.updatedAt || "empty"}`}
					onNext={handleStep1Submit}
					initialData={getInitialStep1Data()}
				/>
			</div>
		);
	}

	return (
		<div>
			<StepIndicator currentStep={currentStep} totalSteps={2} steps={steps} />
			<Step2
				key={`step2-${assistantId || "new"}-${assistant?.updatedAt || "empty"}`}
				onPrevious={() => setCurrentStep(1)}
				onSubmit={handleStep2Submit}
				onCancel={handleCancel}
				isLoading={createMutation.isPending || updateMutation.isPending}
				initialData={getInitialStep2Data()}
			/>
		</div>
	);
}
