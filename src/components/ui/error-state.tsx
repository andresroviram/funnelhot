import { Globe } from "lucide-react";

interface ErrorStateProps {
	error: Error | unknown;
}

export function ErrorState({ error }: ErrorStateProps) {
	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				<div className="text-center py-16">
					<div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
						<Globe className="w-12 h-12 text-red-500" />
					</div>
					<h3 className="text-xl font-semibold text-gray-900 mb-2">
						Error al cargar los asistentes
					</h3>
					<p className="text-gray-500 mb-4">
						{error instanceof Error
							? error.message
							: "Ha ocurrido un error inesperado"}
					</p>
					<button
						type="button"
						onClick={() => window.location.reload()}
						className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
					>
						Reintentar
					</button>
				</div>
			</div>
		</div>
	);
}
