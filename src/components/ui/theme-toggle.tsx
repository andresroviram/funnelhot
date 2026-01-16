"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
	const [mounted, setMounted] = useState(false);
	const { theme, setTheme } = useTheme();

	useEffect(() => {
		setMounted(true);
	}, []);

	if (!mounted) return null;

	const toggleTheme = () => {
		const newTheme = theme === "dark" ? "light" : "dark";
		setTheme(newTheme);
	};

	return (
		<button
			type="button"
			onClick={toggleTheme}
			className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-border bg-background hover:bg-accent text-foreground h-10 w-10 shadow-sm"
			title={`Cambiar a modo ${theme === "dark" ? "claro" : "oscuro"}`}
		>
			{theme === "dark" ? (
				<Sun className="h-5 w-5 transition-transform rotate-0 scale-100" />
			) : (
				<Moon className="h-5 w-5 transition-transform rotate-0 scale-100" />
			)}
			<span className="sr-only">Toggle theme</span>
		</button>
	);
}
