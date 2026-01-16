import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ChevronLeft } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import {
	type AssistantResponseFormData,
	assistantResponseSchema,
} from "@/src/modules/assistants/validations/assistant-schema";

interface Step2Props {
	onPrevious: () => void;
	onSubmit: (data: AssistantResponseFormData) => void;
	onCancel?: () => void;
	isLoading: boolean;
	initialData?: Partial<AssistantResponseFormData>;
}

export function Step2({
	onPrevious,
	onSubmit,
	onCancel,
	isLoading,
	initialData,
}: Step2Props) {
	const {
		control,
		handleSubmit,
		formState: { errors, isValid },
		watch,
		setValue,
		trigger,
	} = useForm<AssistantResponseFormData>({
		resolver: zodResolver(assistantResponseSchema),
		defaultValues: {
			short: initialData?.short ?? 30,
			medium: initialData?.medium ?? 50,
			long: initialData?.long ?? 20,
			audioEnabled: initialData?.audioEnabled ?? false,
		},
		mode: "onChange",
	});

	const [short, medium, long] = watch(["short", "medium", "long"]);
	const total = (short || 0) + (medium || 0) + (long || 0);

	const handlePercentageChange = (
		field: "short" | "medium" | "long",
		value: number,
	) => {
		setValue(field, value);

		if (field === "short") {
			const remaining = 100 - value;
			const mediumRatio = medium / (medium + long) || 0.5;
			setValue("medium", Math.round(remaining * mediumRatio));
			setValue("long", Math.round(remaining * (1 - mediumRatio)));
		} else if (field === "medium") {
			const remaining = 100 - value;
			const shortRatio = short / (short + long) || 0.5;
			setValue("short", Math.round(remaining * shortRatio));
			setValue("long", Math.round(remaining * (1 - shortRatio)));
		} else if (field === "long") {
			const remaining = 100 - value;
			const shortRatio = short / (short + medium) || 0.5;
			setValue("short", Math.round(remaining * shortRatio));
			setValue("medium", Math.round(remaining * (1 - shortRatio)));
		}

		trigger(["short", "medium", "long"]);
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
			<div>
				<h3 className="text-lg font-medium text-card-foreground mb-4">
					Configuración de Respuestas
				</h3>
				<p className="text-sm text-muted-foreground mb-4">
					Define qué porcentaje de respuestas serán cortas, medianas o largas.
					La suma debe ser 100%.
				</p>

				<div className="space-y-4">
					<div>
						<div className="flex items-center justify-between mb-2">
							<label
								htmlFor="short"
								className="text-sm font-medium text-card-foreground"
							>
								Respuestas Cortas
							</label>
							<span className="text-sm text-muted-foreground">{short}%</span>
						</div>
						<Controller
							name="short"
							control={control}
							render={({ field }) => (
								<input
									{...field}
									type="range"
									min="0"
									max="100"
									step="5"
									id="short"
									className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
									onChange={(e) =>
										handlePercentageChange(
											"short",
											parseInt(e.target.value, 10),
										)
									}
								/>
							)}
						/>
					</div>

					<div>
						<div className="flex items-center justify-between mb-2">
							<label
								htmlFor="medium"
								className="text-sm font-medium text-card-foreground"
							>
								Respuestas Medianas
							</label>
							<span className="text-sm text-muted-foreground">{medium}%</span>
						</div>
						<Controller
							name="medium"
							control={control}
							render={({ field }) => (
								<input
									{...field}
									type="range"
									min="0"
									max="100"
									step="5"
									id="medium"
									className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
									onChange={(e) =>
										handlePercentageChange(
											"medium",
											parseInt(e.target.value, 10),
										)
									}
								/>
							)}
						/>
					</div>

					<div>
						<div className="flex items-center justify-between mb-2">
							<label
								htmlFor="long"
								className="text-sm font-medium text-card-foreground"
							>
								Respuestas Largas
							</label>
							<span className="text-sm text-muted-foreground">{long}%</span>
						</div>
						<Controller
							name="long"
							control={control}
							render={({ field }) => (
								<input
									{...field}
									type="range"
									min="0"
									max="100"
									step="5"
									id="long"
									className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
									onChange={(e) =>
										handlePercentageChange("long", parseInt(e.target.value, 10))
									}
								/>
							)}
						/>
					</div>

					<div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
						<span className="text-sm font-medium text-gray-900 dark:text-gray-100">
							Total:
						</span>
						<span
							className={`text-sm font-bold ${
								total === 100
									? "text-green-600 dark:text-green-400"
									: "text-red-600 dark:text-red-400"
							}`}
						>
							{total}%
						</span>
					</div>

					{errors.short && (
						<p className="text-sm text-red-600 dark:text-red-400 flex items-center">
							<AlertCircle className="w-4 h-4 mr-1" />
							{errors.short.message}
						</p>
					)}
				</div>
			</div>

			<div>
				<div className="flex items-center">
					<Controller
						name="audioEnabled"
						control={control}
						render={({ field }) => (
							<input
								type="checkbox"
								id="audioEnabled"
								checked={field.value}
								onChange={field.onChange}
								onBlur={field.onBlur}
								name={field.name}
								ref={field.ref}
								className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-border bg-background rounded"
							/>
						)}
					/>
					<label
						htmlFor="audioEnabled"
						className="ml-2 block text-sm text-card-foreground"
					>
						Habilitar respuestas de audio
					</label>
				</div>
				<p className="mt-1 text-sm text-muted-foreground">
					El asistente podrá generar respuestas en formato de audio además de
					texto.
				</p>
			</div>

			<div className="flex items-center justify-between">
				<button
					type="button"
					onClick={onPrevious}
					disabled={isLoading}
					className="inline-flex items-center px-4 py-2 bg-muted border border-border rounded-md font-medium text-card-foreground hover:bg-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
				>
					<ChevronLeft className="w-4 h-4 mr-2" />
					Atrás
				</button>

				<div className="flex space-x-2">
					{onCancel && (
						<button
							type="button"
							onClick={onCancel}
							disabled={isLoading}
							className="inline-flex items-center px-4 py-2 bg-background border border-border rounded-md font-medium text-card-foreground hover:bg-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
						>
							Cancelar
						</button>
					)}
					<button
						type="submit"
						disabled={!isValid || total !== 100 || isLoading}
						className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
					>
						{isLoading ? "Guardando..." : "Guardar"}
					</button>
				</div>
			</div>
		</form>
	);
}
