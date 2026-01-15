"use client";

import { ArrowLeft, Bot } from "lucide-react";
import { useRouter } from "next/navigation";

interface AssistantHeaderProps {
	assistant: {
		name: string;
		language: string;
		tone: string;
		audioEnabled: boolean;
	};
}

export function AssistantHeader({ assistant }: AssistantHeaderProps) {
	const router = useRouter();

	return (
		<div className="mb-8">
			<button
				type="button"
				onClick={() => router.push("/")}
				className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4 transition-colors border border-gray-300 rounded-full px-3 py-2 hover:bg-gray-50"
			>
				<ArrowLeft className="w-4 h-4 mr-2" />
				Volver a asistentes
			</button>

			<div className="flex items-center space-x-4">
				<div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
					<Bot className="w-8 h-8 text-white" />
				</div>
				<div>
					<h1 className="text-3xl font-bold text-gray-900">{assistant.name}</h1>
					<div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
						<span>🌐 {assistant.language}</span>
						<span>💬 {assistant.tone}</span>
						<span>
							🎵 {assistant.audioEnabled ? "Audio habilitado" : "Solo texto"}
						</span>
					</div>
				</div>
			</div>
		</div>
	);
}
