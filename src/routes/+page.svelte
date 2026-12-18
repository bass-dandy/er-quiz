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
			<button class="cta" onclick={() => { currentQuestion = 0 }}>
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
					class="cta"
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
	:global(body) {
		margin: 0;
		padding: 0;
		background: white;
		color: black;
		font-size: 1.125rem;
	}
	:global(button) {
		font-size: 1.125rem;
	}
	main {
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	h1 {
		text-align: center;
		padding: 0;
		margin: 48px 0 32px;
		font-size: 2rem;
	}
	.content {
		position: relative;
		width: 500px;
		max-width: 100%;
		display: flex;
		justify-content: center;
	}
	.cta {
		background: transparent;
		border: 1px solid black;
		color: black;
		border-radius: 4px;
		padding: 4px 16px;
		cursor: pointer;
	}
	.cta:hover {
		background: rgba(0, 0, 0, 0.1);
	}
	.results {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 16px;
	}
	@media (prefers-color-scheme: dark) {
		:global(body) {
			background: black;
			color: white;
		}
		.cta {
			border-color: white;
			color: white;
		}
		.cta:hover {
			background: rgba(255, 255, 255, 0.2);
		}
	}
</style>
