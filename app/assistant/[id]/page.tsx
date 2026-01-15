"use client";

import { use } from "react";
import { AssistantHeader } from "../../../components/sections/assistant-header";
import { AssistantLoading } from "../../../components/sections/assistant-loading";
import { AssistantNotFound } from "../../../components/sections/assistant-not-found";
import { ChatSection } from "../../../components/sections/chat-section";
import { TrainingSection } from "../../../components/sections/training-section";
import { useAssistant } from "../../../lib/hooks/use-assistant-queries";

export default function AssistantTrainingPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const resolvedParams = use(params);

	const { data: assistant, isLoading, error } = useAssistant(resolvedParams.id);

	if (isLoading) {
		return <AssistantLoading />;
	}

	if (error || !assistant) {
		return <AssistantNotFound assistantId={resolvedParams.id} error={error} />;
	}

	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<AssistantHeader assistant={assistant} />

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
					<div className="space-y-8">
						<TrainingSection assistantId={resolvedParams.id} />
					</div>

					<div className="space-y-8">
						<ChatSection assistantId={resolvedParams.id} />
					</div>
				</div>
			</div>
		</div>
	);
}
