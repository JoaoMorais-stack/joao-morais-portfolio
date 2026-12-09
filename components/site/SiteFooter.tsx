import type { Dictionary, Locale } from "@/content/site";

// Rodapé comum: o link da política de privacidade precisa estar em toda página
// (exigência da Meta e do Google para os apps da MoraisSec).
export default function SiteFooter({ t, lang }: { t: Dictionary; lang: Locale }) {
  return (
    <footer className="site-footer">
      <p>
        © {new Date().getFullYear()} {t.footer}
        <a className="footer-link" href={`/${lang}/privacidade/`}>
          {lang === "pt" ? "Política de privacidade" : "Privacy policy"}
        </a>
      </p>
    </footer>
  );
}
