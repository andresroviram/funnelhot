"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";
import type * as React from "react";

type ThemeProviderProps = React.ComponentProps<typeof NextThemeProvider>;

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
	return (
		<NextThemeProvider
			attribute="class"
			defaultTheme="light"
			enableSystem={false}
			disableTransitionOnChange={false}
			storageKey="funnelhot-theme"
			{...props}
		>
			{children}
		</NextThemeProvider>
	);
}
