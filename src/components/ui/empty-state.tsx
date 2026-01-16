import { Bot, Plus } from "lucide-react";
import Link from "next/link";

export function EmptyState() {
	return (
		<div className="text-center py-16">
			<div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
				<Bot className="w-12 h-12 text-gray-400" />
			</div>
			<h3 className="text-xl font-semibold text-gray-900 mb-2">
				No tienes asistentes aún
			</h3>
			<p className="text-gray-500 mb-6">
				Crea tu primer asistente de IA para empezar a automatizar interacciones
				con tus leads
			</p>
			<Link
				href="/assistant/new"
				className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
			>
				<Plus className="w-5 h-5 mr-2" />
				Crear mi primer asistente
			</Link>
		</div>
	);
}
