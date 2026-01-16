export function LoadingGrid() {
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{Array.from({ length: 6 }, (_, i) => (
				<div
					key={`loading-skeleton-${Date.now()}-${i}`}
					className="skeleton-container rounded-lg p-6 animate-pulse"
				>
					<div className="flex items-start justify-between mb-4">
						<div className="flex items-center space-x-3">
							<div className="w-12 h-12 skeleton-circle rounded-full" />
							<div>
								<div className="h-4 skeleton-text rounded w-32 mb-2" />
								<div className="h-3 skeleton-text rounded w-20" />
							</div>
						</div>
						<div className="flex space-x-2">
							<div className="w-8 h-8 skeleton-element rounded-lg" />
							<div className="w-8 h-8 skeleton-element rounded-lg" />
							<div className="w-8 h-8 skeleton-element rounded-lg" />
						</div>
					</div>
					<div className="space-y-3">
						<div className="h-3 skeleton-text rounded" />
						<div className="h-3 skeleton-text rounded" />
						<div className="h-3 skeleton-text rounded w-3/4" />
					</div>
				</div>
			))}
		</div>
	);
}
