"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import {
	AssistantCard,
	EmptyState,
	ErrorState,
	HeaderPage,
	LoadingGrid,
	ThemeToggle,
} from "@/src/components";
import { useAssistants } from "@/src/modules/assistants/hooks/use-assistant-queries";

export default function HomePage() {
	const { data: assistants, isLoading, error } = useAssistants();

	if (error) {
		return <ErrorState error={error} />;
	}

	return (
		<div className="min-h-screen page-background">
			<div className="fixed top-4 right-4 z-50">
				<ThemeToggle />
			</div>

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
