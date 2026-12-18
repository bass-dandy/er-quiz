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
	in:fly={{x: 200}}
	out:fly={{x: -200}}
>
	<h2>{question.text}</h2>
	<ul>
		{#each question.answers as answer}
			<li>
				<button onclick={() => onSubmit(answer.result)}>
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
		padding-bottom: 48px;
	}
	h2 {
		text-align: center;
		margin: 0 0 16px;
		font-size: 1.5rem;
	}
	ul {
		display: flex;
		flex-direction: column;
		gap: 8px;
		list-style-type: none;
		padding: 0;
		margin: 0;
	}
	button {
		display: flex;
		flex-direction: column;
		gap: 4px;
		width: 100%;
		padding: 0;
		text-align: left;
		cursor: pointer;
		background: transparent;
		border: 1px solid black;
		border-radius: 4px;
		color: black;
		transition: transform 0.1s ease-out;
	}
	button:hover {
		transform: scale(1.025);
	}
	.button-text {
		padding: 10px 15px;
	}
	@media (prefers-color-scheme: dark) {
		button {
			border-color: white;
			color: white;
		}
	}
</style>
