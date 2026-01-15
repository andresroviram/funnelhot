"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { AssistantCard } from "../components/cards/assistant-card";
import { LoadingGrid } from "../components/skeletons/loading-grid";
import { EmptyState } from "../components/ui/empty-state";
import { ErrorState } from "../components/ui/error-state";
import { HeaderPage } from "../components/ui/header-page";
import { useAssistants } from "../lib/hooks/use-assistant-queries";

export default function HomePage() {
	const { data: assistants, isLoading, error } = useAssistants();

	if (error) {
		return <ErrorState error={error} />;
	}

	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				<HeaderPage
					title="Asistentes de IA"
					description="Gestiona y entrena tus asistentes para automatizar interacciones con leads"
				>
					{assistants && assistants.length > 0 && (
						<Link
							href="/assistant/new"
							className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
						>
							<Plus className="w-5 h-5 mr-2" />
							Crear Asistente
						</Link>
					)}
				</HeaderPage>
				{isLoading ? (
					<LoadingGrid />
				) : !assistants || assistants.length === 0 ? (
					<EmptyState />
				) : (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{assistants.map((assistant) => (
							<AssistantCard key={assistant.id} assistant={assistant} />
						))}
					</div>
				)}
			</div>
		</div>
	);
}
