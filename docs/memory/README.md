# Memória do projeto — portfólio de João Morais

- **Dono:** João Morais. Pedido inicial: ORDEM 001, 2026-11-20.
- **Objetivo:** portfólio 3D bilíngue que mostre o trabalho dele em desenvolvimento, automação e segurança ofensiva, e que também sirva como ferramenta comercial.
- **Executor principal:** Claude Code. Codex só com autorização explícita do usuário.
- **Repositório:** `JoaoMorais-stack/joao-morais-portfolio`. `main` = produção; cada recurso numa branch `feat/*` com prévia na Vercel.
  O portfólio antigo (`moraissec-portfolio`) foi ignorado no design por pedido.
- **Stack:** Next.js 16 (exportação estática) + React 19 + TypeScript + Three.js (cena do hero) + GSAP ScrollTrigger + CSS escrito à mão.
- **Hospedagem:** Vercel (plano Hobby), deploy automático a cada push na `main`. Custo R$ 0.
- **Produção:** https://moraissec.com.br (Cloudflare Workers, arquivos estáticos; deploy automático a cada push na `main`). Endereço antigo na Vercel continua ativo.

Arquivos: [PROGRESS](PROGRESS.md) · [DECISIONS](DECISIONS.md) · [VISUAL-IDENTITY](VISUAL-IDENTITY.md) ·
[../REFERENCES](../REFERENCES.md) · [../AUDIT](../AUDIT.md)
