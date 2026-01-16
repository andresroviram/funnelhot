"use client";

import { Loader2, Save } from "lucide-react";
import { useState } from "react";
import { toast } from "react-hot-toast";
import {
	useAssistant,
	useUpdateAssistant,
} from "@/src/modules/assistants/hooks/use-assistant-queries";

interface TrainingSectionProps {
	assistantId: string;
}

export function TrainingSection({ assistantId }: TrainingSectionProps) {
	const [rules, setRules] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	const updateAssistant = useUpdateAssistant();
	const { data: assistant } = useAssistant(assistantId);

	useState(() => {
		if (assistant?.rules) {
			setRules(assistant.rules);
		}
	});

	const handleSave = async () => {
		if (!assistant) return;

		setIsLoading(true);

		try {
			await updateAssistant.mutateAsync({
				id: assistant.id,
				rules,
			});
			toast.success("Entrenamiento guardado exitosamente");
		} catch {
			// El error ya se maneja en el hook
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="card-container p-6 flex-1 flex flex-col">
			<h2 className="text-xl font-semibold text-card-foreground mb-4">
				Entrenamiento
			</h2>

			<div className="flex-1 flex flex-col space-y-4">
				<div className="flex-1 flex flex-col">
					<label
						htmlFor="rules"
						className="block text-sm font-medium text-card-foreground mb-2"
					>
						Instrucciones y Reglas del Asistente
					</label>
					<p className="text-sm text-muted-foreground mb-3">
						Define cómo debe comportarse tu asistente, qué tipo de respuestas
						debe dar, y cualquier regla específica que debe seguir.
					</p>
					<textarea
						id="rules"
						value={rules}
						onChange={(e) => setRules(e.target.value)}
						placeholder="Ej: Eres un asistente especializado en ventas. Siempre sé cordial y enfócate en identificar necesidades del cliente antes de ofrecer productos..."
						className="flex-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
					/>
				</div>

				<div className="flex justify-end">
					<button
						type="button"
						onClick={handleSave}
						disabled={isLoading || !rules.trim()}
						className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
					>
						{isLoading ? (
							<>
								<Loader2 className="w-4 h-4 mr-2 animate-spin" />
								Guardando...
							</>
						) : (
							<>
								<Save className="w-4 h-4 mr-2" />
								Guardar
							</>
						)}
					</button>
				</div>
			</div>
		</div>
	);
}
