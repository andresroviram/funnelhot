"use client";

import { X } from "lucide-react";
import { useEffect } from "react";

interface DeleteConfirmModalProps {
	isOpen: boolean;
	onClose: () => void;
	onConfirm: () => void;
	title: string;
	description: string;
	isLoading?: boolean;
}

export function DeleteConfirmModal({
	isOpen,
	onClose,
	onConfirm,
	title,
	description,
	isLoading = false,
}: DeleteConfirmModalProps) {
	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "unset";
		}

		return () => {
			document.body.style.overflow = "unset";
		};
	}, [isOpen]);

	useEffect(() => {
		const handleEscape = (e: KeyboardEvent) => {
			if (e.key === "Escape" && !isLoading) {
				onClose();
			}
		};

		if (isOpen) {
			document.addEventListener("keydown", handleEscape);
		}

		return () => {
			document.removeEventListener("keydown", handleEscape);
		};
	}, [isOpen, isLoading, onClose]);

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-50 overflow-y-auto">
			<div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
				<button
					type="button"
					className="fixed inset-0 bg-black/30 transition-opacity cursor-default"
					onClick={!isLoading ? onClose : undefined}
					disabled={isLoading}
					aria-label="Close modal"
				/>

				<div className="relative card-container rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:max-w-lg sm:w-full sm:p-6">
					{!isLoading && (
						<button
							type="button"
							onClick={onClose}
							className="absolute top-4 right-4 text-muted-foreground hover:text-card-foreground transition-colors"
						>
							<X className="w-5 h-5" />
						</button>
					)}

					<div className="sm:flex sm:items-start">
						<div className="mx-auto shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
							<svg
								className="h-6 w-6 text-red-600"
								fill="none"
								viewBox="0 0 24 24"
								strokeWidth="1.5"
								stroke="currentColor"
							>
								<title>Warning icon</title>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
								/>
							</svg>
						</div>
						<div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left flex-1">
							<h3 className="text-lg leading-6 font-medium text-card-foreground pr-8">
								{title}
							</h3>
							<div className="mt-2">
								<p className="text-sm text-muted-foreground">{description}</p>
							</div>
						</div>
					</div>

					<div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse sm:gap-3">
						<button
							type="button"
							onClick={onConfirm}
							disabled={isLoading}
							className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
						>
							{isLoading ? "Eliminando..." : "Eliminar"}
						</button>
						<button
							type="button"
							onClick={onClose}
							disabled={isLoading}
							className="mt-3 w-full inline-flex justify-center rounded-md border border-border shadow-sm px-4 py-2 bg-background text-base font-medium text-card-foreground hover:bg-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:w-auto sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
						>
							Cancelar
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
