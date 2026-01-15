"use client";

import { useRouter } from "next/navigation";
import { AssistantForm } from "../../../../components/forms/assistant-form";
import { HeaderModal } from "../../../../components/ui/header-modal";
import { Modal } from "../../../../components/ui/modal";

export default function CreateAssistantModal() {
	const router = useRouter();

	const handleClose = () => {
		router.back();
	};

	return (
		<Modal onDismiss={handleClose}>
			<HeaderModal title="Crear Asistente" onClose={handleClose} />
			<AssistantForm onClose={handleClose} />
		</Modal>
	);
}
