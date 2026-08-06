import { createFileRoute } from "@tanstack/react-router";
import type React from "react";

export const Route = createFileRoute("/privacidade")({
	component: PrivacyPage,
});

function PrivacyPage(): React.JSX.Element {
	return (
		<section className="mx-auto flex w-full max-w-[900px] flex-col gap-8 py-8">
			<header className="flex flex-col gap-3">
				<p className="text-sm uppercase tracking-normal text-secondary">
					Bar dos Amigos
				</p>
				<h1 className="text-3xl font-bold text-foreground">
					Politica de privacidade
				</h1>
				<p className="text-sm text-muted-foreground">
					Ultima atualizacao: 6 de agosto de 2026
				</p>
			</header>

			<div className="flex flex-col gap-6 text-base leading-7 text-foreground/85">
				<section className="flex flex-col gap-2">
					<h2 className="text-xl font-semibold text-foreground">
						Informacoes coletadas
					</h2>
					<p>
						O Bar dos Amigos pode coletar informacoes tecnicas basicas de
						navegacao, como endereco IP, tipo de navegador, paginas acessadas,
						data e horario de acesso. Essas informacoes ajudam na seguranca, no
						funcionamento do site e na medicao de desempenho.
					</p>
				</section>

				<section className="flex flex-col gap-2">
					<h2 className="text-xl font-semibold text-foreground">
						Cookies e publicidade
					</h2>
					<p>
						Este site pode usar produtos e servicos do Google, incluindo Google
						AdSense. Terceiros, incluindo o Google, podem usar cookies, web
						beacons, enderecos IP e identificadores semelhantes para veicular
						anuncios, medir desempenho, prevenir fraudes e personalizar anuncios
						com base em visitas anteriores a este e a outros sites.
					</p>
					<p>
						O uso de cookies de publicidade pelo Google permite que o Google e
						seus parceiros exibam anuncios aos visitantes com base na navegacao
						neste site e em outros sites da internet.
					</p>
				</section>

				<section className="flex flex-col gap-2">
					<h2 className="text-xl font-semibold text-foreground">
						Controle de anuncios personalizados
					</h2>
					<p>
						Visitantes podem desativar a personalizacao de anuncios nas
						configuracoes de anuncios do Google. Tambem e possivel gerenciar ou
						bloquear cookies diretamente nas configuracoes do navegador.
					</p>
					<a
						className="w-fit text-primary underline underline-offset-4 transition-colors hover:text-secondary"
						href="https://www.google.com/settings/ads"
						target="_blank"
						rel="noopener noreferrer"
					>
						Abrir configuracoes de anuncios do Google
					</a>
				</section>

				<section className="flex flex-col gap-2">
					<h2 className="text-xl font-semibold text-foreground">
						Como o Google usa dados
					</h2>
					<p>
						Para entender como o Google usa dados em sites e aplicativos de
						parceiros, consulte a pagina oficial do Google.
					</p>
					<a
						className="w-fit text-primary underline underline-offset-4 transition-colors hover:text-secondary"
						href="https://policies.google.com/technologies/partner-sites?hl=pt-BR"
						target="_blank"
						rel="noopener noreferrer"
					>
						Como o Google usa dados em sites de parceiros
					</a>
				</section>

				<section className="flex flex-col gap-2">
					<h2 className="text-xl font-semibold text-foreground">
						Links externos
					</h2>
					<p>
						O site pode conter links para comunidades, redes sociais, parceiros e
						servicos externos. O Bar dos Amigos nao controla as praticas de
						privacidade desses terceiros. Ao acessar esses links, verifique as
						politicas de cada servico.
					</p>
				</section>

				<section className="flex flex-col gap-2">
					<h2 className="text-xl font-semibold text-foreground">Contato</h2>
					<p>
						Para duvidas sobre esta politica, entre em contato pelos canais
						oficiais da comunidade Bar dos Amigos.
					</p>
				</section>
			</div>
		</section>
	);
}
