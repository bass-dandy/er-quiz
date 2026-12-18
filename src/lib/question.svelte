<script lang="ts">
	import { fly } from 'svelte/transition';
	import type { Question as QuestionType, Result } from '#lib/questions';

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
						{answer.text}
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
	}
	h2 {
		text-align: center;
	}
	ul {
		display: flex;
		flex-direction: column;
		gap: 5px;
		list-style-type: none;
		padding: 0;
		margin: 0;
	}
	button {
		display: flex;
		flex-direction: column;
		gap: 5px;
		width: 100%;
		padding: 10px 15px;
		text-align: left;
		cursor: pointer;
	}
</style>
