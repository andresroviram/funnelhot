"use client";

import { useRouter } from "next/navigation";
import { use } from "react";
import { HeaderModal, Modal } from "@/src/components";
import { AssistantForm } from "@/src/modules/assistants/components";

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
