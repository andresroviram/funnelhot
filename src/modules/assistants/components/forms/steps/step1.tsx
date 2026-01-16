import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ChevronRight } from "lucide-react";
import { useForm } from "react-hook-form";
import {
	type AssistantBasicFormData,
	assistantBasicSchema,
} from "@/src/modules/assistants/validations/assistant-schema";

interface Step1Props {
	onNext: (data: AssistantBasicFormData) => void;
	initialData?: Partial<AssistantBasicFormData>;
}

export function Step1({ onNext, initialData }: Step1Props) {
	const {
		register,
		handleSubmit,
		formState: { errors, isValid },
		watch,
	} = useForm<AssistantBasicFormData>({
		resolver: zodResolver(assistantBasicSchema),
		defaultValues: {
			name: initialData?.name || "",
			language: initialData?.language || undefined,
			tone: initialData?.tone || undefined,
		},
		mode: "onChange",
	});

	const watchedFields = watch();
	const canProceed =
		isValid &&
		watchedFields.name &&
		watchedFields.language &&
		watchedFields.tone;

	return (
		<form onSubmit={handleSubmit(onNext)} className="space-y-6">
			<div>
				<label
					htmlFor="name"
					className="block text-sm font-medium text-card-foreground mb-2"
				>
					Nombre del asistente *
				</label>
				<input
					{...register("name")}
					type="text"
					id="name"
					placeholder="Ej: Asistente de Ventas"
					className={`w-full px-3 py-2 border border-border bg-background text-card-foreground rounded-md shadow-sm placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
						errors.name
							? "border-red-300 focus:border-red-500 focus:ring-red-500"
							: ""
					}`}
				/>
				{errors.name && (
					<p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
						<AlertCircle className="w-4 h-4 mr-1" />
						{errors.name.message}
					</p>
				)}
			</div>

			<div>
				<label
					htmlFor="language"
					className="block text-sm font-medium text-card-foreground mb-2"
				>
					Idioma *
				</label>
				<select
					{...register("language")}
					id="language"
					className={`w-full px-3 py-2 border border-border bg-background text-card-foreground rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
						errors.language
							? "border-red-300 focus:border-red-500 focus:ring-red-500"
							: ""
					}`}
				>
					<option value="">Selecciona un idioma</option>
					<option value="Español">🇪🇸 Español</option>
					<option value="Inglés">🇺🇸 Inglés</option>
					<option value="Portugués">🇵🇹 Portugués</option>
				</select>
				{errors.language && (
					<p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
						<AlertCircle className="w-4 h-4 mr-1" />
						{errors.language.message}
					</p>
				)}
			</div>

			<div>
				<label
					htmlFor="tone"
					className="block text-sm font-medium text-card-foreground mb-2"
				>
					Tono/Personalidad *
				</label>
				<select
					{...register("tone")}
					id="tone"
					className={`w-full px-3 py-2 border border-border bg-background text-card-foreground rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
						errors.tone
							? "border-red-300 focus:border-red-500 focus:ring-red-500"
							: ""
					}`}
				>
					<option value="">Selecciona un tono</option>
					<option value="Formal">Formal</option>
					<option value="Casual">Casual</option>
					<option value="Profesional">Profesional</option>
					<option value="Amigable">Amigable</option>
				</select>
				{errors.tone && (
					<p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
						<AlertCircle className="w-4 h-4 mr-1" />
						{errors.tone.message}
					</p>
				)}
			</div>

			<div className="flex justify-end">
				<button
					type="submit"
					disabled={!canProceed}
					className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
				>
					Siguiente
					<ChevronRight className="w-4 h-4 ml-2" />
				</button>
			</div>
		</form>
	);
}
