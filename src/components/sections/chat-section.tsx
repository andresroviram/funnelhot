"use client";

import { Bot, RotateCcw, Send } from "lucide-react";
import { useState } from "react";
import { useAssistantResponse } from "@/src/modules/assistants/hooks/use-assistant-queries";
import { useAssistantStore } from "@/src/modules/assistants/store/assistant-store";
import type { ChatMessage } from "@/src/modules/assistants/types/assistant.types";

interface ChatSectionProps {
	assistantId: string;
}

export function ChatSection({ assistantId }: ChatSectionProps) {
	const [message, setMessage] = useState("");
	const [messages, setMessages] = useState<ChatMessage[]>([]);

	const assistantResponseMutation = useAssistantResponse();
	const { isAssistantTyping, setAssistantTyping } = useAssistantStore();

	const handleSendMessage = async () => {
		if (!message.trim()) return;

		const userMessage: ChatMessage = {
			id: Date.now().toString(),
			content: message.trim(),
			type: "user",
			timestamp: new Date(),
		};

		setMessages((prev) => [...prev, userMessage]);
		setMessage("");
		setAssistantTyping(true);

		try {
			const response = await assistantResponseMutation.mutateAsync({
				message: userMessage.content,
				assistantId,
			});

			const assistantMessage: ChatMessage = {
				id: (Date.now() + 1).toString(),
				content: response,
				type: "assistant",
				timestamp: new Date(),
			};

			setMessages((prev) => [...prev, assistantMessage]);
		} catch (error) {
			// El error ya se maneja en el hook
			console.error("Error al obtener respuesta del asistente:", error);
		} finally {
			setAssistantTyping(false);
		}
	};

	const handleKeyPress = (e: React.KeyboardEvent) => {
		if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
			handleSendMessage();
		}
	};

	const handleResetChat = () => {
		setMessages([]);
		setMessage("");
	};

	return (
		<div className="card-container p-6 flex-1 flex flex-col">
			<div className="flex items-center justify-between mb-4">
				<h2 className="text-xl font-semibold text-card-foreground">
					Chat Simulado
				</h2>
				<button
					type="button"
					onClick={handleResetChat}
					className="inline-flex items-center px-3 py-1 text-sm text-muted-foreground hover:text-card-foreground hover:bg-accent rounded-md transition-colors"
				>
					<RotateCcw className="w-4 h-4 mr-1" />
					Reiniciar
				</button>
			</div>

			<div className="flex-1 border border-border rounded-lg flex flex-col">
				<div className="flex-1 p-4 overflow-y-auto space-y-4">
					{messages.length === 0 ? (
						<div className="text-center text-muted-foreground mt-16">
							<Bot className="w-12 h-12 mx-auto mb-3 text-muted-foreground opacity-50" />
							<p>Inicia una conversación para probar tu asistente</p>
						</div>
					) : (
						messages.map((msg) => (
							<div
								key={msg.id}
								className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
							>
								<div
									className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
										msg.type === "user"
											? "bg-blue-600 text-white"
											: "bg-gray-100 text-gray-900"
									}`}
								>
									<p className="text-sm">{msg.content}</p>
									<p
										className={`text-xs mt-1 ${
											msg.type === "user" ? "text-blue-200" : "opacity-70"
										}`}
									>
										{msg.timestamp.toLocaleTimeString("es-ES", {
											hour: "2-digit",
											minute: "2-digit",
										})}
									</p>
								</div>
							</div>
						))
					)}

					{isAssistantTyping && (
						<div className="flex justify-start">
							<div className="bg-muted text-muted-foreground px-4 py-2 rounded-lg">
								<div className="flex items-center space-x-1">
									<div className="flex space-x-1">
										<div className="w-2 h-2 bg-muted-foreground opacity-60 rounded-full animate-bounce" />
										<div
											className="w-2 h-2 bg-muted-foreground opacity-60 rounded-full animate-bounce"
											style={{ animationDelay: "0.1s" }}
										/>
										<div
											className="w-2 h-2 bg-muted-foreground opacity-60 rounded-full animate-bounce"
											style={{ animationDelay: "0.2s" }}
										/>
									</div>
									<span className="text-xs text-muted-foreground opacity-70 ml-2">
										Escribiendo...
									</span>
								</div>
							</div>
						</div>
					)}
				</div>

				<div className="border-t border-gray-200 p-4">
					<div className="flex space-x-2">
						<input
							type="text"
							value={message}
							onChange={(e) => setMessage(e.target.value)}
							onKeyUpCapture={handleKeyPress}
							placeholder="Escribe un mensaje..."
							disabled={isAssistantTyping}
							className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
						/>
						<button
							type="button"
							onClick={handleSendMessage}
							disabled={!message.trim() || isAssistantTyping}
							className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
						>
							<Send className="w-4 h-4" />
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
