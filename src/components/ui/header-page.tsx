import { Plus } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

interface HeaderPageProps {
	title: string;
	description: string;
	showCreateButton?: boolean;
	createButtonText?: string;
	createButtonHref?: string;
	children?: ReactNode;
}

export function HeaderPage({
	title,
	description,
	showCreateButton = false,
	createButtonText = "Crear",
	createButtonHref = "#",
	children,
}: HeaderPageProps) {
	return (
		<div className="flex items-center justify-between mb-8">
			<div>
				<h1 className="text-3xl font-bold text-foreground">{title}</h1>
				<p className="text-muted-foreground mt-2">{description}</p>
			</div>

			{children ||
				(showCreateButton && (
					<Link
						href={createButtonHref}
						className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
					>
						<Plus className="w-5 h-5 mr-2" />
						{createButtonText}
					</Link>
				))}
		</div>
	);
}
