<script lang="ts">
	import Question from '#lib/question.svelte';
	import Result from '#lib/result.svelte';
	import { questions } from '#lib/consts';

	let currentQuestion: number | null = $state(null);
	let scores = $state({});

	const getWinner = () => {
		const winner = Object.entries(scores).reduce((acc, [name, score]) => {
			if (score > acc.score) {
				acc.name = name;
				acc.score = score;
			}
			return acc;
		}, {name: '', score: 0});

		return winner.name;
	};
</script>

<main>
	<h1>Which Elden Ring boss are you??? (official)</h1>
	<div class="content">
		{#if currentQuestion === null}
			<button onclick={() => { currentQuestion = 0 }}>
				Take the quiz!
			</button>
		{:else if currentQuestion < questions.length}
			{#key currentQuestion}
				<Question
					question={questions[currentQuestion]}
					onSubmit={(results) => {
						results.forEach((result) => {
							if (!scores[result]) {
								scores[result] = 0;
							}
							scores[result]++;
						});
						currentQuestion++;
					}}
				/>
			{/key}
		{:else}
			<div class="results">
				<Result boss={getWinner()} />
				<button
					onclick={() => {
						currentQuestion = 0;
						scores = {};
					}}
				>
					Retake quiz
				</button>
			</div>
		{/if}
	</div>
</main>

<style>
	main {
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	h1 {
		text-align: center;
		padding: 0;
		margin: var(--spacing-xl) 0 var(--spacing-lg);
		font-size: var(--text-xl);
	}
	.content {
		position: relative;
		display: flex;
		justify-content: center;
		width: 500px;
		max-width: 100%;
	}
	.results {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--spacing-md);
		padding-bottom: var(--spacing-xl);
	}
</style>
