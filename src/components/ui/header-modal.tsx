"use client";

import { X } from "lucide-react";

interface HeaderModalProps {
	title: string;
	onClose: () => void;
}

export function HeaderModal({ title, onClose }: HeaderModalProps) {
	return (
		<div className="flex items-center justify-between mb-6">
			<h3 className="text-lg leading-6 font-medium text-card-foreground">
				{title}
			</h3>
			<button
				type="button"
				onClick={onClose}
				className="text-muted-foreground hover:text-card-foreground transition-colors"
			>
				<X className="w-5 h-5" />
			</button>
		</div>
	);
}
