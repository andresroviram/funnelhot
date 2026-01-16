"use client";

import { useRouter } from "next/navigation";
import { HeaderModal, Modal } from "@/src/components";
import { AssistantForm } from "@/src/modules/assistants/components";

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
