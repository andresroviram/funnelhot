import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { use } from "react";
import { AssistantForm } from "../../../../components/forms/assistant-form";

interface EditAssistantPageProps {
	params: Promise<{ id: string }>;
}

export default function EditAssistantPage({ params }: EditAssistantPageProps) {
	const resolvedParams = use(params);

	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-2xl mx-auto py-8 px-4">
				<div className="mb-6">
					<Link
						href="/"
						className="inline-flex items-center text-blue-600 hover:text-blue-500 transition-colors"
					>
						<ArrowLeft className="w-4 h-4 mr-2" />
						Volver a Asistentes
					</Link>
				</div>

				<div className="bg-white rounded-lg shadow px-6 py-8">
					<h1 className="text-2xl font-bold text-gray-900 mb-8">
						Editar Asistente
					</h1>
					<AssistantForm assistantId={resolvedParams.id} />
				</div>
			</div>
		</div>
	);
}
