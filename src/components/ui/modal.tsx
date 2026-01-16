"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { createPortal } from "react-dom";

export function Modal({
	children,
	onDismiss,
}: {
	children: React.ReactNode;
	onDismiss?: () => void;
}) {
	const router = useRouter();

	useEffect(() => {
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = "unset";
		};
	}, []);

	function handleDismiss() {
		if (onDismiss) {
			onDismiss();
		} else {
			router.back();
		}
	}

	return createPortal(
		<div className="fixed inset-0 z-50 overflow-y-auto">
			<div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
				<button
					type="button"
					className="fixed inset-0 bg-black/30 transition-opacity cursor-default"
					onClick={handleDismiss}
					aria-label="Close modal"
				/>

				<div className="relative card-container rounded-lg px-6 pt-5 pb-6 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:max-w-lg sm:w-full">
					{children}
				</div>
			</div>
		</div>,
		document.getElementById("modal-root") || document.body,
	);
}
