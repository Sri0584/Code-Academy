export default function Footer({
	copyright = `© ${new Date().getFullYear()} CodeTode. All rights reserved.`,
}) {
	return (
		<footer className='bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6'>
				<p>{copyright}</p>
			</div>
		</footer>
	);
}
