import { Globe, Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { SOCIAL_LINKS } from "@/config/constants";
import { Link } from "@tanstack/react-router";
const links = [
	{ label: "Início", href: "/" },
	{ label: "Games", href: "/noticias?categoria=Games" },
	{ label: "Anime", href: "/noticias?categoria=Anime" },
	{ label: "Originais", href: "/originais" },
	{ label: "Studio", href: "/#projects" },
	{ label: "Eventos", href: "/#eventos" },
];
export function Header() {
	const [open, setOpen] = useState(false);
	return (
		<header className="portal-header">
			<div className="portal-topline">
				<div className="portal-shell portal-topline-inner">
					<span>
						<Globe size={13} /> Seu universo geek em um só lugar.
					</span>
					<div className="portal-socials">
						{Object.values(SOCIAL_LINKS).map((s) => (
							<a
								key={s.name}
								href={s.href}
								aria-label={s.name}
								target="_blank"
								rel="noopener noreferrer"
							>
								<s.icon size={17} />
							</a>
						))}
					</div>
				</div>
			</div>
			<div className="portal-shell portal-nav">
				<Link to="/" className="portal-brand">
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
						<small>GAMES • ANIME • CULTURA POP</small>
					</span>
				</Link>
				<nav
					aria-label="Navegação principal"
					className={open ? "portal-navlinks is-open" : "portal-navlinks"}
				>
					{links.map((item) => (
						<a key={item.label} href={item.href} onClick={() => setOpen(false)}>
							{item.label}
						</a>
					))}
				</nav>
				<a
					href="/noticias"
					className="portal-search-link"
					aria-label="Pesquisar notícias"
				>
					<Search size={20} />
					<span>Buscar</span>
				</a>
				<button
					className="portal-menu"
					type="button"
					aria-label={open ? "Fechar menu" : "Abrir menu"}
					aria-expanded={open}
					onClick={() => setOpen(!open)}
				>
					{open ? <X /> : <Menu />}
				</button>
			</div>
		</header>
	);
}
