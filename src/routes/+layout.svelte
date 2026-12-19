<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png">
	<link rel="icon" type="image/png" sizes="32x32" href="/favicon/favicon-32x32.png">
	<link rel="icon" type="image/png" sizes="16x16" href="/favicon/favicon-16x16.png">
	<link rel="manifest" href="/favicon/site.webmanifest">
	<title>Which Elden Ring boss are you?</title>
</svelte:head>

{@render children()}

<style>
	:global(:root) {
		--spacing-xs: 4px;
		--spacing-sm: 8px;
		--spacing-md: 16px;
		--spacing-lg: 32px;
		--spacing-xl: 48px;

		--text-base: 1.125rem;
		--text-lg: 1.5rem;
		--text-xl: 2rem;

		--radius: 4px;
	}
	:global(body) {
		margin: 0;
		padding: 0 var(--spacing-md);
		font-size: var(--text-base);
		background: white;
		color: black;
		overflow-x: hidden;
	}
	:global(button) {
		padding: var(--spacing-xs) var(--spacing-md);
		font-size: var(--text-base);
		color: black;
		background: transparent;
		border: 1px solid black;
		border-radius: var(--radius);
		cursor: pointer;
	}
	:global(button:hover) {
		background: rgba(0, 0, 0, 0.1);
	}
	@media (prefers-color-scheme: dark) {
		:global(body) {
			background: black;
			color: white;
		}
		:global(button) {
			border-color: white;
			color: white;
		}
		:global(button:hover) {
			background: rgba(255, 255, 255, 0.2);
		}
	}
</style>
