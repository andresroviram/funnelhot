export function LoadingGrid() {
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{Array.from({ length: 6 }, (_, i) => (
				<div
					key={`loading-skeleton-${Date.now()}-${i}`}
					className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 animate-pulse"
				>
					<div className="flex items-start justify-between mb-4">
						<div className="flex items-center space-x-3">
							<div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-full" />
							<div>
								<div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-32 mb-2" />
								<div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-20" />
							</div>
						</div>
						<div className="flex space-x-2">
							<div className="w-8 h-8 bg-gray-300 rounded-lg" />
							<div className="w-8 h-8 bg-gray-300 rounded-lg" />
							<div className="w-8 h-8 bg-gray-300 rounded-lg" />
						</div>
					</div>
					<div className="space-y-3">
						<div className="h-3 bg-gray-300 rounded" />
						<div className="h-3 bg-gray-300 rounded" />
						<div className="h-3 bg-gray-300 rounded w-3/4" />
					</div>
				</div>
			))}
		</div>
	);
}
