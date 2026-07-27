import Link from "next/link";
import {
  ArrowRight,
  Flag,
  HeartHandshake,
  Landmark,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CandidateMedia } from "@/components/candidate-media";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { placeMedia, resolveCandidateMedia } from "@/config/candidate-media";
import { content } from "@/config/site";
import { buildBreadcrumbJsonLd, buildPersonJsonLd } from "@/lib/json-ld";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Biografia",
  description:
    content.candidate.bio[0] ||
    `Conheça a trajetória de ${content.candidate.ballotName}.`,
  path: "/sobre",
  image:
    resolveCandidateMedia("biography") ||
    resolveCandidateMedia("about") ||
    placeMedia.heroBackground,
});

const pillars: Array<{
  title: string;
  Icon: LucideIcon;
  tone: "yellow" | "blue" | "green";
}> = [
  { title: "Escuta", Icon: MessageCircle, tone: "yellow" },
  { title: "Presença", Icon: MapPin, tone: "blue" },
  { title: "Compromisso", Icon: HeartHandshake, tone: "green" },
];

const trajectory: Array<{ text: string; Icon: LucideIcon }> = [
  {
    text: "Substitua este trecho pela trajetória real: participação na vida pública, escuta de famílias e defesa de melhorias para as comunidades.",
    Icon: Users,
  },
  {
    text: "Destaque a proximidade com as pessoas, a defesa da dignidade social e o compromisso com soluções concretas para o cotidiano da população.",
    Icon: HeartHandshake,
  },
  {
    text: "Inclua experiência em assistência social, acolhimento, diálogo com lideranças locais e busca por melhorias em serviços e direitos básicos.",
    Icon: ShieldCheck,
  },
  {
    text: "Relate campanhas ou atuações anteriores que ampliaram a rede de diálogo com lideranças, mulheres, jovens e comunidades.",
    Icon: Landmark,
  },
  {
    text: "Feche com o propósito da pré-candidatura: transformar escuta em prioridade, presença em trabalho e compromisso em resultado.",
    Icon: Flag,
  },
];

const experience: Array<{ title: string; text: string; Icon: LucideIcon }> = [
  {
    title: "Liderança comunitária",
    text: "Atuação próxima das comunidades, com escuta ativa e defesa das necessidades reais da população.",
    Icon: Users,
  },
  {
    title: "Gestão social",
    text: "Experiência ligada à área social, com foco em acolhimento, atenção às famílias e compromisso com políticas públicas mais humanas.",
    Icon: HeartHandshake,
  },
  {
    title: "Defesa das comunidades",
    text: "Participação em pautas voltadas à melhoria de serviços, infraestrutura, dignidade e garantia de direitos.",
    Icon: ShieldCheck,
  },
  {
    title: "Diálogo e representação",
    text: "Construção de pontes com lideranças, mulheres, jovens e comunidades da região.",
    Icon: MessageCircle,
  },
];

export default function AboutPage() {
  return (
    <div className="bio-page">
      <JsonLd data={[buildPersonJsonLd(), buildBreadcrumbJsonLd([{ name: "Biografia", path: "/sobre" }])]} />
      <section className="bio-open" aria-labelledby="bio-hero-title">
        <Container className="bio-open-shell">
          <div className="bio-open-compose">
            <div className="bio-open-grid">
              <div className="bio-visual">
                <div className="bio-visual-deco" aria-hidden="true">
                  <span className="bio-deco-blob" />
                  <span className="bio-deco-arc bio-deco-arc--yellow" />
                  <span className="bio-deco-arc bio-deco-arc--green" />
                  <span className="bio-deco-glow" />
                </div>
                <CandidateMedia
                  slot="biography"
                  alt=""
                  priority
                  aspectRatio="4 / 5"
                  fallbackVariant="portrait"
                  fallbackCaption={`${content.candidate.city} · ${content.candidate.state}`}
                  className="bio-photo-media"
                  sizes="(max-width: 899px) 86vw, 42vw"
                />
              </div>

              <div className="bio-copy">
                <p className="bio-eyebrow">Quem é {content.candidate.ballotName}</p>
                <h1 id="bio-hero-title" className="bio-title">
                  <span className="bio-title-line">Uma trajetória construída</span>
                  <span className="bio-title-line">
                    ouvindo as pessoas{"\u00A0"}e
                  </span>
                  <span className="bio-title-line bio-title-line--accent">
                    agindo pela{"\u00A0"}comunidade.
                  </span>
                </h1>
                <p className="bio-lead">
                  {content.candidate.bio[0]}{" "}
                  {content.candidate.bio[1]}
                </p>
              </div>
            </div>

            <div className="bio-rail">
              <p className="bio-rail-place">
                <span className="bio-rail-place-group">
                  <span className="bio-rail-place-item">{content.candidate.city}</span>
                </span>
                <span className="bio-rail-place-group">
                  <span className="bio-rail-sep bio-rail-sep--yellow" aria-hidden>
                    •
                  </span>
                  <span className="bio-rail-place-item">{content.candidate.region}</span>
                </span>
                <span className="bio-rail-place-group">
                  <span className="bio-rail-sep bio-rail-sep--green" aria-hidden>
                    •
                  </span>
                  <span className="bio-rail-place-item">{content.candidate.state}</span>
                </span>
              </p>
              <ul className="bio-rail-pillars" aria-label="Pilares">
                {pillars.map(({ title, Icon, tone }) => (
                  <li key={title} className={`bio-rail-pillar bio-rail-pillar--${tone}`}>
                    <span className="bio-rail-pillar-icon" aria-hidden="true">
                      <Icon size={15} strokeWidth={2.2} />
                    </span>
                    <span>{title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="bio-body" aria-label="Trajetória e experiência">
        <Container className="bio-body-grid">
          <div className="bio-timeline-col">
            <p className="bio-eyebrow">Trajetória</p>
            <ol className="bio-timeline">
              {trajectory.map(({ text, Icon }, index) => (
                <li key={text}>
                  <span className="bio-timeline-mark" aria-hidden="true">
                    <Icon size={16} strokeWidth={2.1} />
                  </span>
                  <p>
                    <span className="bio-timeline-num">{String(index + 1).padStart(2, "0")}</span>
                    {text}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="bio-cards-col">
            <p className="bio-eyebrow">Experiência e atuação</p>
            <ul className="bio-cards">
              {experience.map(({ title, text, Icon }) => (
                <li key={title} className="bio-card">
                  <span className="bio-card-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <h2>{title}</h2>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bio-cta" aria-labelledby="bio-cta-title">
        <Container className="bio-cta-panel">
          <div className="bio-cta-deco" aria-hidden="true">
            <span className="bio-cta-arc" />
            <span className="bio-cta-word">{content.candidate.state}</span>
          </div>
          <div className="bio-cta-grid">
            <h2 id="bio-cta-title" className="bio-cta-title">
              <span className="bio-cta-line">Uma trajetória feita{"\u00A0"}com</span>
              <span className="bio-cta-line">presença, diálogo{"\u00A0"}e</span>
              <span className="bio-cta-line">compromisso.</span>
            </h2>
            <div className="bio-cta-side">
              <p className="bio-cta-lead">
                Conheça as propostas, acompanhe a caminhada e participe da construção de um projeto
                conectado à realidade de {content.candidate.city}, da {content.candidate.region} e do{" "}
                {content.candidate.state}.
              </p>
              <div className="bio-cta-actions">
                <Link href="/propostas" className="bio-cta-btn bio-cta-btn--primary">
                  Ver propostas
                  <ArrowRight size={18} strokeWidth={2.2} aria-hidden />
                </Link>
                <Link href="/participe" className="bio-cta-btn bio-cta-btn--secondary">
                  Participar
                  <ArrowRight size={18} strokeWidth={2.2} aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
