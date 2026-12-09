import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DICT, LOCALES, isLocale } from "@/content/site";
import { PRIVACY } from "@/content/privacy";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const p = PRIVACY[lang];
  return {
    title: `${p.title} | MoraisSec`,
    description: p.lead,
    alternates: {
      canonical: `/${lang}/privacidade/`,
      languages: { "pt-BR": "/pt/privacidade/", en: "/en/privacidade/" },
    },
  };
}

// Página leve (sem cena 3D), com as classes das páginas de case.
export default async function Page({ params }: Params) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = DICT[lang];
  const p = PRIVACY[lang];
  const other = lang === "pt" ? "en" : "pt";

  return (
    <>
      <a className="skip" href="#conteudo">
        {t.skip}
      </a>
      <SiteHeader t={t} lang={lang} base={`/${lang}/`} switchHref={`/${other}/privacidade/`} />
      <main id="conteudo" className="case">
        <a className="case-back" href={`/${lang}/`}>
          {p.back}
        </a>

        <header className="case-hero">
          <p className="case-kind">{p.kind}</p>
          <h1 className="case-title">{p.title}</h1>
          <p className="case-summary">{p.lead}</p>
          <p className="case-note">{p.updated}</p>
        </header>

        <div className="case-body">
          {p.sections.map((s) => (
            <section key={s.id} id={s.id} className="case-section" aria-labelledby={`p-${s.id}`}>
              <h2 id={`p-${s.id}`}>{s.title}</h2>
              <div>
                {s.paragraphs?.map((text) => (
                  <p key={text} className="privacy-text">
                    {text}
                  </p>
                ))}
                {s.items && (
                  <ul className="case-list">
                    {s.items.map((text) => (
                      <li key={text}>{text}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter t={t} lang={lang} />
    </>
  );
}
