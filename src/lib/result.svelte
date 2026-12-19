<script lang="ts">
	import MessmerImg from './assets/messmer.webp';
	import RellanaImg from './assets/rellana.webp';
	import RykardImg from './assets/rykard.webp';
	import PutrescentImg from './assets/putrescent.webp';
	import MalikethImg from './assets/maliketh.webp';
	import PlacidusaxImg from './assets/placidusax.webp';
	import BayleImg from './assets/bayle.webp';
	import NiallImg from './assets/niall.webp';

	import type { Result } from '#lib/questions';

	let { boss }: { boss: Result } = $props();

	const detailsByBoss: Record<Result, {
		name: string;
		desc: string;
		image: string;
	}> = {
		messmer: {
			name: 'Messmer the Impaler',
			desc: 'The big man upstairs. Are you tired, bored, or ticked the heck off? Doesn\'t matter, you know someone\'s getting impaled on that thing. You have the unusual distinction of being named as a triple entendre - a historical reference to Vlad the Impaler, an acknowledgement of your literal impalement fixation, and a nod to the impaled (combined, through marriage) family crests seen throughout the Shadow Keep, implying you are secretly a wife guy. Extremely smashable.',
			image: MessmerImg,
		},
		rellana: {
			name: 'Rellana, Twin Moon Knight',
			desc: 'One Carian daughter was not enough! One enchanted sword was not enough! At least one icy moon was enough... for Renalla, who seems to be out of commission. And we had nothing to do with that! She left you, her confusingly-named sister, the very normal gift of a giant lock of her hair and sent you on your way to the Shadow Realm, where you tanked our framerates and failed the Bechdel test. Extremely smashable.',
			image: RellanaImg,
		},
		rykard: {
			name: 'Rykard, Lord of Blasphemy',
			desc: 'Not just a hero, but a union man! Although not a very good one - Volcano Manor is chock-full of OSHA violations and an exploited workforce of albinaurics, presumably maimed on the job. Strange how such a supposedly brilliant student of sorcery immediately fell prey to what was basically an outer god\'s pyramid scheme, but I am sure there are no lessons to be learned from that in irl life. You\'re also hungry as hell! Very questionable smashability.',
			image: RykardImg,
		},
		putrescent: {
			name: 'Putrescent Knight',
			desc: 'We love sentient goo! I will not lie, you are a little gross. Your body is formed from the liquified corpses seeping out of the ancient coffin ships stranded beneath the Cerulean Coast. I am glad the game did not release with Smell-o-Vision™ you nasty rascal. Nevertheless, these goopy corpses have coalesced into one form to protect their friend St. Trina, and whomst among us can say they would not do the same. Not smashable.',
			image: PutrescentImg,
		},
		maliketh : {
			name: 'Maliketh, the Black Blade',
			desc: 'Marika sowing: "Haha fuck yeah!!! Yes!!" Marika reaping: "Well this fucking sucks. What the fuck." And who has to pay for it? You, the family dog! Add animal abuse to her ever-growing list of crimes. You are smart, you are loyal, you are grateful, but you did eat part of the cursemark of Death. Bad dog! Don\'t you know that Death\'s essence now seeps from the not-corpse of Godwyn, permeating the very roots of the Erdtree, forever seeking to rejoin the whole? Surprisingly smashable.',
			image: MalikethImg,
		},
		placidusax: {
			name: 'Dragonlord Placidusax',
			desc: 'The ancient man-dragon, the true first Elden Lord, You have retreated to a space beyond time to take a big nap and maybe ask the gods who abandoned you "what the fuck". It could not possibly be more inconvenient for someone to find and kill you, so we can only assume that anyone doing that must have a really good reason! You\'re literally older than dirt and probably a little confused, so don\'t think too hard about how the multiple heads work. Smashable to some.',
			image: PlacidusaxImg,
		},
		bayle: {
			name: 'Bayle the Dread',
			desc: 'Repeat after me: I am Bayle the Calm! I do not antagonize others for no reason at all! Everyone I\'ve ever met is very normal about me! I am not the source of anyone\'s life-altering physical or emotional trauma! My actions have not inspired an obsessive death march that will inevitably lead to anyone\'s mutual demise! I am not the problem! And Melon and Rabbit definitely practiced fighting me! Smashable to some.',
			image: BayleImg,
		},
		niall: {
			name: 'Commander Niall',
			desc: 'Your lore is shrouded in secrecy. How fun! For Japanese speakers: you sacrificed your real leg, possibly to Godrick, in exchange for some of your imprisoned soldiers - you really earned that "world\'s best boss" mug! For English speakers: you just traded your prosthetic leg for them boys - kind of a cop out since you clearly just found another one. Classic middle manager move. Smashable, and will bring friends.',
			image: NiallImg,
		},
	};

	const { name, desc, image } = $derived(detailsByBoss[boss]);
</script>

<div>
	<h2>{name}</h2>
	<img src={image} alt="" />
	{desc}
</div>

<style>
	h2 {
		text-align: center;
		margin: 0 0 var(--spacing-md);
		font-size: var(--text-lg);
	}
	img {
		width: 100%;
		margin: 0 0 var(--spacing-md);
		border-radius: var(--radius);
	}
</style>
