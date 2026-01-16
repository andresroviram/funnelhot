"use client";

interface StepIndicatorProps {
	currentStep: number;
	totalSteps: number;
	steps: string[];
}

export function StepIndicator({
	currentStep,
	totalSteps,
	steps,
}: StepIndicatorProps) {
	return (
		<div className="w-full mb-8">
			<div className="flex items-center justify-center space-x-4">
				{steps.map((step, index) => {
					const stepNumber = index + 1;
					const isActive = stepNumber === currentStep;
					const isCompleted = stepNumber < currentStep;

					return (
						<div key={stepNumber} className="flex items-center">
							<div
								className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
									isActive
										? "bg-blue-600 border-blue-600 text-white"
										: isCompleted
											? "bg-green-600 border-green-600 text-white"
											: "bg-white border-gray-300 text-gray-500"
								} transition-colors duration-200`}
							>
								{isCompleted ? (
									<svg
										className="w-5 h-5"
										fill="currentColor"
										viewBox="0 0 20 20"
									>
										<title>Step completed</title>
										<path
											fillRule="evenodd"
											d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
											clipRule="evenodd"
										/>
									</svg>
								) : (
									<span className="text-sm font-semibold">{stepNumber}</span>
								)}
							</div>

							<div className="ml-3 text-sm">
								<div
									className={`font-medium ${
										isActive
											? "text-blue-600"
											: isCompleted
												? "text-green-600"
												: "text-gray-500"
									}`}
								>
									{step}
								</div>
							</div>

							{stepNumber < totalSteps && (
								<div
									className={`w-8 h-0.5 mx-4 ${
										stepNumber < currentStep ? "bg-green-600" : "bg-gray-300"
									} transition-colors duration-200`}
								/>
							)}
						</div>
					);
				})}
			</div>
		</div>
	);
}
