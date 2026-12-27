import { SOCIAL_LINKS } from "@/config/constants";
export function Footer() {
	return (
		<footer className="portal-footer">
			<div className="portal-shell portal-footer-grid">
				<div>
					<a href="/" className="portal-brand">
						<img
							src="/assets/editorial/bda-avatar.png"
							alt=""
							width="42"
							height="42"
						/>
						<span>
							bar dos{" "}
							<strong>
								amigos<span className="portal-dot">.</span>
							</strong>
						</span>
					</a>
					<p>
						Notícias, histórias e jogos. Um lugar para quem vive cultura pop.
					</p>
				</div>
				<div>
					<h3>Explore</h3>
					<a href="/noticias">Notícias</a>
					<a href="/originais">Originais</a>
					<a href="/redacao">Redação e contato</a>
					<a href="/#projects">Studio</a>
					<a href="/#eventos">Eventos</a>
					<a href="/#sponsors">Parceiros</a>
				</div>
				<div>
					<h3>Nas redes</h3>
					{Object.values(SOCIAL_LINKS).map((s) => (
						<a
							key={s.name}
							href={s.href}
							target="_blank"
							rel="noopener noreferrer"
						>
							<s.icon size={16} /> {s.name}
						</a>
					))}
				</div>
			</div>
			<div className="portal-shell portal-footer-bottom">
				<span>© 2026 Bar dos Amigos. Todos os direitos reservados.</span>
				<a href="/privacidade">Política de privacidade</a>
				<a
					href="https://jrdan.dev?utm_source=bardosamigos&utm_medium=footer&utm_campaign=credits"
					target="_blank"
					rel="noopener noreferrer"
				>
					Créditos: jrdan.dev
				</a>
			</div>
		</footer>
	);
}
