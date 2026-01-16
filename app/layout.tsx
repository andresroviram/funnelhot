import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/src/core/styles/globals.css";
import { Toaster } from "react-hot-toast";
import { QueryProvider } from "@/src/core/providers/query-provider";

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
		<html lang="es">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}
			>
				<QueryProvider>
					{children}
					{modal}
					<Toaster
						position="top-right"
						toastOptions={{
							duration: 4000,
							style: {
								background: "#363636",
								color: "#fff",
							},
						}}
					/>
					{/* <div id="modal-root" /> */}
				</QueryProvider>
			</body>
		</html>
	);
}
