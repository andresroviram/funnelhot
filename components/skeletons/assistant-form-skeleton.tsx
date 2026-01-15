export function AssistantFormSkeleton() {
	return (
		<div className="space-y-8">
			<div className="w-full mb-8">
				<div className="flex items-center justify-center space-x-4">
					<div className="flex items-center">
						<div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" />
						<div className="ml-3">
							<div className="h-4 bg-gray-200 rounded w-24 animate-pulse" />
						</div>
						<div className="w-8 h-0.5 mx-4 bg-gray-200 animate-pulse" />
					</div>
					<div className="flex items-center">
						<div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" />
						<div className="ml-3">
							<div className="h-4 bg-gray-200 rounded w-32 animate-pulse" />
						</div>
					</div>
				</div>
			</div>

			<div className="space-y-6">
				<div>
					<div className="h-4 bg-gray-200 rounded w-16 mb-2 animate-pulse" />
					<div className="h-10 bg-gray-200 rounded animate-pulse" />
				</div>

				<div>
					<div className="h-4 bg-gray-200 rounded w-20 mb-2 animate-pulse" />
					<div className="h-10 bg-gray-200 rounded animate-pulse" />
				</div>

				<div>
					<div className="h-4 bg-gray-200 rounded w-12 mb-2 animate-pulse" />
					<div className="h-10 bg-gray-200 rounded animate-pulse" />
				</div>
			</div>

			<div className="flex justify-between pt-4">
				<div className="h-10 bg-gray-200 rounded w-20 animate-pulse" />
				<div className="h-10 bg-gray-200 rounded w-24 animate-pulse" />
			</div>
		</div>
	);
}
