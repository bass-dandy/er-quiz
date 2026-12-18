import RellanaPlacidusax from './assets/rellana+placidusax.jpg';
import NiallMessmer from './assets/niall+messmer.jpg';
import RykardBayle from './assets/rykard+bayle.jpg';
import MalikethPutrescent from './assets/maliketh+putrescent.jpg';

export type Result = "messmer"
	| "rellana"
	| "rykard"
	| "putrescent"
	| "maliketh"
	| "placidusax"
	| "bayle"
	| "niall";

export interface Question {
	text: string;
	answers: {
		text?: string;
		image?: string;
		result: Result[];
	}[];
};

export const questions: Question[] = [
	{
		text: "It's karaoke night! Which song are you choosing?",
		answers: [
			{
				text: "Evanescence - Bring Me To Life",
				result: ["rellana", "maliketh"]
			},
			{
				text: "Talking Heads - Burning Down the House",
				result: ["bayle", "messmer"]
			},
			{
				text: "Sister Sledge - We Are Family",
				result: ["niall", "rykard"]
			},
			{
				text: "Kero Kero Bonito - Waking Up",
				result: ["placidusax", "putrescent"]
			},
		]
	},
	{
		text: "Oh great, someone messed up at work again. How do you handle this crap?",
		answers: [
			{
				text: "Cause a huge scene",
				result: ["rykard", "bayle"]
			},
			{
				text: "Quit, I'm tired of this",
				result: ["putrescent", "messmer"]
			},
			{
				text: "Fix it, mistakes happen",
				result: ["placidusax", "rellana"]
			},
			{
				text: "Let my boss know, it's their responsiblity",
				result: ["niall", "maliketh"]
			}
		]
	},
	{
		text: "What's for dinner?",
		answers: [
			{
				text: "Cookies and milk",
				result: ["putrescent", "placidusax"],
			},
			{
				text: "Steak",
				result: ["bayle", "maliketh"],
			},
			{
				text: "Ice cream",
				result: ["rellana", "niall"],
			},
			{
				text: "Rotisserie chicken",
				result: ["rykard", "messmer"],
			}
		],
	},
	{
		text: "Who is most smashable?",
		answers: [
			{
				text: "Rellana",
				result: ["messmer"]
			},
			{
				text: "Miquella",
				result: ["niall", "putrescent"]
			},
			{
				text: "Florissax",
				result: ["bayle", "placidusax"]
			},
			{
				text: "Tanith",
				result: ["rykard"]
			},
			{
				text: "Marika",
				result: ["maliketh"]
			},
			{
				text: "Messmer",
				result: ["rellana"]
			}
		]
	},
	{
		text: "Uh oh! Time to fart in public. Where are you doing it?",
		answers: [
			{
				text: "Before I get into the elevator - I'll be gone before anyone even realizes I was there",
				result: ["maliketh"]
			},
			{
				text: "After I get into the elevator - I'm not trapped in here with you, you're trapped in here with me",
				result: ["bayle"]
			},
			{
				text: "In the bathroom - there's strength in numbers",
				result: ["niall", "putrescent"]
			},
			{
				text: "Outside - I'm embarrassed",
				result: ["messmer", "rellana"]
			},
			{
				text: "Wherever it comes out",
				result: ["placidusax", "rykard"]
			}
		]
	},
	{
		text: "Which bed are you sleeping in the hardest?",
		answers: [
			{
				image: RellanaPlacidusax,
				result: ["rellana", "placidusax"]
			},
			{
				image: NiallMessmer,
				result: ["niall", "messmer"]
			},
			{
				image: RykardBayle,
				result: ["rykard", "bayle"]
			},
			{
				image: MalikethPutrescent,
				result: ["putrescent", "maliketh"]
			},
		]
	}
];
