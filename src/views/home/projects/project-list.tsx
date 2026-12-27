import { AnimatedDiv } from "@/components/section";
import type { Project } from "./project.type";
import { ProjectItem } from "./project-item";

export const projects: Project[] = [
	{
		id: 1,
		title: "Guardian of Bravantus",
		image: "/assets/projects/guardian-of-bravantus.avif",
		topic: "RPG em desenvolvimento",
		description:
			"Um RPG original do Bar dos Amigos, com exploração, evolução de personagem e desafios em um mundo de fantasia.",
	},
	{
		id: 2,
		title: "MythiCards",
		image: "/assets/projects/mythic-cards.avif",
		topic: "Roblox Studio",
		description:
			"Projeto de jogo de cartas inspirado em mitologias e criaturas fantásticas. Em desenvolvimento.",
	},
	{
		id: 3,
		title: "Festival da Comunidade Bar dos Amigos",
		image: "/assets/projects/festival-da-comunidade.avif",
		topic: "Evento Comunidade",
		description:
			"Projeto de encontro voltado a games, tecnologia, design e cultura pop.",
	},
	{
		id: 4,
		title: "Paldex Brasil",
		image: "/assets/projects/paldex-br.svg",
		imageAlt: "Capa do projeto Paldex Brasil",
		topic: "Ferramenta Web",
		description:
			"Uma ferramenta em português para consultar Pals, elementos, fraquezas e informações de Palworld.",
		url: "https://paldexbr.bardosamigos.com.br",
		external: true,
		linkLabel: "Conhecer o Paldex Brasil",
	},
];

export function ProjectList(): React.JSX.Element {
	return (
		<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
			{projects.map((item, index) => (
				<AnimatedDiv
					key={item.id}
					transition={{
						duration: 0.5 + index * 0.2,
						delay: index * 0.1,
					}}
				>
					<ProjectItem key={item.id} data={item} />
				</AnimatedDiv>
			))}
		</div>
	);
}
