import { createFileRoute } from "@tanstack/react-router";
import newsroom from "@/content/newsroom.json";
import { SOCIAL_LINKS } from "@/config/constants";

export const Route = createFileRoute("/redacao")({ component: NewsroomPage });

function NewsroomPage() {
 return (
  <div className="portal-shell portal-page">
   <article className="portal-prose">
    <h1>{newsroom.title}</h1>
    <p>{newsroom.summary}</p>
    {newsroom.sections.map((section) => (
     <section key={section.title}>
      <h2>{section.title}</h2>
      <p>{section.body}</p>
     </section>
    ))}
    <h2>Contato</h2>
    <a href={SOCIAL_LINKS.instagram.href} target="_blank" rel="noopener noreferrer">Instagram oficial do Bar dos Amigos</a>
   </article>
  </div>
 );
}
