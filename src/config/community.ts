import type { Project } from "@/views/home/projects/project.type";
import type { Sponsor } from "@/views/home/sponsors/sponsor.type";
export const projects: Project[] = [
	{
		id: 1,
		title: "Guardian of Bravantus",
		image: "/assets/projects/guardian-of-bravantus.avif",
		topic: "Unity Engine",
		description:
			"MMORPG Plataforma, o jogo que vai revolucionar suas experiências de RPG! Estamos 15% avançados, e embora estejamos em pausa, a empolgação só aumenta! Este projeto incrível promete trazer uma imersão multiplayer única, com progressão dinâmica e diversas estratégias você explorar e se divertir. Prepare-se para uma aventura épica!",
	},
	{
		id: 2,
		title: "MythiCards",
		image: "/assets/projects/mythic-cards.avif",
		topic: "Roblox Studios",
		description:
			"Confira este emocionante jogo no Roblox, onde você pode mergulhar em um universo de cartas inspirado nas mitologias do mundo! Estamos a apenas 80% da entrega do nosso MVP, e a fase de desenvolvimento a todo vapor! Junte-se a nós e faça parte dessa aventura incrível como colaborador da comunidade!",
	},
	{
		id: 3,
		title: "Festival da Comunidade Bar dos Amigos",
		image: "/assets/projects/festival-da-comunidade.avif",
		topic: "Evento Comunidade",
		description:
			"Prepare-se para um evento incrível que vai mergulhar você no universo tecnologia, design e games! Vamos explorar uma variedade de conteúdos emocionantes, com torneios eletrizantes e ótimas conversas ao vivo com pessoas vibrantes e cheias de energia! Não perca essa oportunidade única!",
	},
	{
		id: 4,
		title: "Paldex Brasil",
		image: "/assets/projects/paldex-br.svg",
		imageAlt: "Capa do projeto Paldex Brasil",
		topic: "Ferramenta Web",
		description:
			"Uma ferramenta em português para consultar Pals, elementos, fraquezas, vantagens de combate e informações de acasalamento em Palworld.",
		url: "https://paldexbr.bardosamigos.com.br",
		external: true,
		linkLabel: "Conhecer o Paldex Brasil",
	},
];
export const sponsors: Sponsor[] = [
	{
		id: 1,
		title: "Wolfoxy",
		image: "/assets/sponsors/wolfoxy.avif",
		description:
			"Wolfoxy é uma organização brasileira de e-sports dedicada a torneios da comunidade, com foco em jogos da Riot Games (LoL, VALORANT, TFT e LoR). Ativa há mais de 5 anos, conecta milhares de jogadores em competições recorrentes e acessíveis, fortalecendo a base competitiva no Brasil.",
	},
	{
		id: 2,
		title: "Star Seeds",
		image: "/assets/sponsors/star-seeds.avif",
		description:
			"Além de guilda em jogos mmorpg (atualmente no BPSR) somos uma comunidade de amigos que curtem games, animes e cultura geek. Contudo, em nosso discord, você encontrará nossas Subcomunidades: GACHAZONE - tudo sobre jogos gacha. E a ANIMEVERSE - tudo sobre animes, mangas e afins.",
	},
];

// Projetos pausados na interface por solicitação do responsável em 19/10/2026.
// O cadastro histórico permanece disponível para uma futura revisão editorial.
export const activeProjects: Project[] = [];
