<script lang="ts">
	import { fly } from 'svelte/transition';
	import type { Question as QuestionType, Result } from '#lib/consts';

	let { question, onSubmit }: {
		question: QuestionType;
		onSubmit: (results: Result[]) => void;
	} = $props();
</script>

<div
	class="question"
	in:fly={{x: 500}}
	out:fly={{x: -500}}
>
	<h2>{question.text}</h2>
	<ul>
		{#each question.answers as answer}
			<li>
				<button
					class={{ 'image-button': answer.image }}
					onclick={() => onSubmit(answer.result)}
				>
					{#if answer.text}
						<div class="button-text">
							{answer.text}
						</div>
					{/if}
					{#if answer.image}
						<img src={answer.image} alt="" />
					{/if}
				</button>
			</li>
		{/each}
	</ul>
</div>

<style>
	.question {
		position: absolute;
		width: 100%;
		display: flex;
		flex-direction: column;
		padding-bottom: var(--spacing-xl);
	}
	h2 {
		text-align: center;
		margin: 0 0 var(--spacing-md);
		font-size: var(--text-lg);
	}
	ul {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-sm);
		list-style-type: none;
		padding: 0;
		margin: 0;
	}
	button {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-xs);
		width: 100%;
		transition: transform 0.1s ease-out;
	}
	button:hover {
		transform: scale(1.025);
		background: transparent;
	}
	.button-text {
		text-align: left;
	}
	.image-button {
		padding: 0;
	}
</style>
