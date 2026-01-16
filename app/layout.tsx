import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/src/core/styles/globals.css";
import { Toaster } from "react-hot-toast";
import { QueryProvider } from "@/src/core/providers/query-provider";
import { ThemeProvider } from "@/src/core/providers/theme-provider";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Funnelhot - Gestión de Asistentes IA",
	description:
		"Plataforma para gestionar asistentes de inteligencia artificial",
};

export default function RootLayout({
	children,
	modal,
}: Readonly<{
	children: React.ReactNode;
	modal: React.ReactNode;
}>) {
	return (
		<html lang="es" suppressHydrationWarning>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground transition-colors`}
			>
				<ThemeProvider>
					<QueryProvider>
						{children}
						{modal}
						<Toaster
							position="top-right"
							toastOptions={{
								duration: 4000,
								className: "",
								style: {},
								// Dark mode styles
								success: {
									style: {
										background: "hsl(var(--background))",
										color: "hsl(var(--foreground))",
										border: "1px solid hsl(var(--border))",
									},
								},
								error: {
									style: {
										background: "hsl(var(--destructive))",
										color: "hsl(var(--destructive-foreground))",
									},
								},
							}}
						/>
						{/* <div id="modal-root" /> */}
					</QueryProvider>
				</ThemeProvider>
			</body>
		</html>
	);
}
