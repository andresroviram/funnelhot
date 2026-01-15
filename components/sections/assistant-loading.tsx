"use client";

import { Loader2 } from "lucide-react";

interface AssistantLoadingProps {
	message?: string;
}

export function AssistantLoading({
	message = "Cargando asistente...",
}: AssistantLoadingProps) {
	return (
		<div className="min-h-screen bg-gray-50 flex items-center justify-center">
			<div className="text-center">
				<Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
				<p className="text-gray-600">{message}</p>
			</div>
		</div>
	);
}
