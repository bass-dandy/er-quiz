<script lang="ts">
	import Question from '#lib/question.svelte';
	import Result from '#lib/result.svelte';
	import { questions } from '#lib/questions';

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
				Begin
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
			<Result boss={getWinner()} />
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
	}
	.content {
		position: relative;
		width: 500px;
		max-width: 100%;
		display: flex;
		justify-content: center;
	}
</style>
