"use client";

import { useRouter } from "next/navigation";
import { use } from "react";
import { AssistantForm } from "../../../../../components/forms/assistant-form";
import { HeaderModal } from "../../../../../components/ui/header-modal";
import { Modal } from "../../../../../components/ui/modal";

interface EditAssistantModalProps {
	params: Promise<{ id: string }>;
}

export default function EditAssistantModal({
	params,
}: EditAssistantModalProps) {
	const router = useRouter();
	const resolvedParams = use(params);

	const handleClose = () => {
		router.back();
	};

	return (
		<Modal onDismiss={handleClose}>
			<HeaderModal title="Editar Asistente" onClose={handleClose} />
			<AssistantForm assistantId={resolvedParams.id} onClose={handleClose} />
		</Modal>
	);
}
