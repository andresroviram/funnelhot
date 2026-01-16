"use client";

import { ArrowLeft, Bot } from "lucide-react";
import { useRouter } from "next/navigation";

interface AssistantNotFoundProps {
	assistantId: string;
	error?: Error | null;
}

export function AssistantNotFound({
	assistantId,
	error,
}: AssistantNotFoundProps) {
	const router = useRouter();

	return (
		<div className="min-h-screen bg-gray-50 flex items-center justify-center">
			<div className="text-center">
				<Bot className="w-16 h-16 mx-auto mb-4 text-gray-400" />
				<h2 className="text-xl font-semibold text-gray-900 mb-2">
					Asistente no encontrado
				</h2>
				<p className="text-gray-600 mb-4">
					El asistente con ID "{assistantId}" no existe o no se pudo cargar.
					{error &&
						` Error: ${error instanceof Error ? error.message : "Error desconocido"}`}
				</p>
				<p className="text-sm text-gray-500 mb-4">
					Asistentes disponibles: "1" (Asistente de Ventas), "2" (Soporte
					Técnico)
				</p>
				<button
					type="button"
					onClick={() => router.push("/")}
					className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
				>
					<ArrowLeft className="w-4 h-4 mr-2" />
					Volver al inicio
				</button>
			</div>
		</div>
	);
}
