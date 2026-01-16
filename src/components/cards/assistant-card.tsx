"use client";

import { Bot, Globe, MessageSquare, Settings, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDeleteAssistant } from "@/src/modules/assistants/hooks/use-assistant-queries";
import type { Assistant } from "@/src/modules/assistants/types/assistant.types";
import { DeleteConfirmModal } from "../modals/delete-confirm-modal";

interface AssistantCardProps {
	assistant: Assistant;
}

export function AssistantCard({ assistant }: AssistantCardProps) {
	const router = useRouter();
	const [showDeleteModal, setShowDeleteModal] = useState(false);
	const deleteAssistantMutation = useDeleteAssistant();

	const handleTrain = () => {
		router.push(`/assistant/${assistant.id}`);
	};

	const handleDelete = () => {
		setShowDeleteModal(true);
	};

	const confirmDelete = () => {
		deleteAssistantMutation.mutate(assistant.id, {
			onSuccess: () => {
				setShowDeleteModal(false);
			},
		});
	};

	const getToneColor = (tone: string) => {
		switch (tone) {
			case "Formal":
				return "bg-blue-100 text-blue-800";
			case "Casual":
				return "bg-green-100 text-green-800";
			case "Profesional":
				return "bg-purple-100 text-purple-800";
			case "Amigable":
				return "bg-orange-100 text-orange-800";
			default:
				return "bg-gray-100 text-gray-800";
		}
	};

	return (
		<div className="card-container p-6 hover:shadow-md transition-shadow rounded-lg">
			<div className="flex items-start justify-between mb-4">
				<div className="flex items-center space-x-3">
					<div className="w-12 h-12 bg-blue-500 dark:bg-blue-600 rounded-full flex items-center justify-center">
						<Bot className="w-6 h-6 text-white" />
					</div>
					<div>
						<h3 className="font-semibold text-card-foreground">
							{assistant.name}
						</h3>
						<p className="text-sm text-muted-foreground flex items-center">
							<Globe className="w-4 h-4 mr-1" />
							{assistant.language}
						</p>
					</div>
				</div>

				<div className="flex items-center space-x-2">
					<Link
						href={`/assistant/edit/${assistant.id}`}
						className="p-2 text-muted-foreground hover:text-green-600 dark:hover:text-green-600 hover:bg-gray-50 dark:hover:bg-gray-900/20 rounded-lg transition-colors"
						title="Editar"
					>
						<Settings className="w-4 h-4" />
					</Link>
					<button
						type="button"
						onClick={handleTrain}
						className="p-2 text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
						title="Entrenar"
					>
						<MessageSquare className="w-4 h-4" />
					</button>
					<button
						type="button"
						onClick={handleDelete}
						className="p-2 text-muted-foreground hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
						title="Eliminar"
					>
						<Trash2 className="w-4 h-4" />
					</button>
				</div>
			</div>

			<div className="space-y-3">
				<div className="flex items-center justify-between">
					<span className="text-sm text-muted-foreground">Tono:</span>
					<span
						className={`px-2 py-1 rounded-full text-xs font-medium ${getToneColor(assistant.tone)}`}
					>
						{assistant.tone}
					</span>
				</div>

				<div className="flex items-center justify-between">
					<span className="text-sm text-muted-foreground">Respuestas:</span>
					<div className="flex space-x-1 text-xs">
						<span className="card-background text-muted-foreground px-2 py-1 rounded">
							C: {assistant.responseLength.short}%
						</span>
						<span className="card-background text-muted-foreground px-2 py-1 rounded">
							M: {assistant.responseLength.medium}%
						</span>
						<span className="card-background text-muted-foreground px-2 py-1 rounded">
							L: {assistant.responseLength.long}%
						</span>
					</div>
				</div>

				<div className="flex items-center justify-between">
					<span className="text-sm text-muted-foreground">Audio:</span>
					<span className="text-sm text-card-foreground">
						{assistant.audioEnabled ? "✓ Habilitado" : "✗ Deshabilitado"}
					</span>
				</div>

				<div className="pt-3 border-t border-border">
					<div className="flex items-center justify-between text-xs text-muted-foreground">
						<span>
							Creado: {assistant.createdAt.toLocaleDateString("es-ES")}
						</span>
						<span>
							Editado: {assistant.updatedAt.toLocaleDateString("es-ES")}
						</span>
					</div>
				</div>
			</div>

			<DeleteConfirmModal
				isOpen={showDeleteModal}
				onClose={() => setShowDeleteModal(false)}
				onConfirm={confirmDelete}
				isLoading={deleteAssistantMutation.isPending}
				title="Eliminar Asistente"
				description={`¿Estás seguro que deseas eliminar "${assistant.name}"? Esta acción no se puede deshacer.`}
			/>
		</div>
	);
}
