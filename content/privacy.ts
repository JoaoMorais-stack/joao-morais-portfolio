import type { Locale } from "@/content/site";
import { LINKS } from "@/content/site";

// Política de privacidade da MoraisSec (exigida pela Meta e pelo Google para os apps
// que leem Instagram, WhatsApp e Agenda). Cada frase descreve o que o código faz hoje:
// ao mudar a retenção ou um conector, atualize este texto e a data.

export type PrivacySection = { id: string; title: string; paragraphs?: string[]; items?: string[] };

type Privacy = {
  title: string;
  kind: string;
  updated: string;
  lead: string;
  back: string;
  sections: PrivacySection[];
};

const UPDATED = { pt: "9 de dezembro de 2026", en: "December 9, 2026" };

export const PRIVACY: Record<Locale, Privacy> = {
  pt: {
    title: "Política de privacidade",
    kind: "MoraisSec",
    updated: `Última atualização: ${UPDATED.pt}`,
    lead:
      "Esta página explica quais dados pessoais a MoraisSec trata quando você fala comigo pelo WhatsApp ou pelo Instagram, e o que acontece com eles. Vale também para os aplicativos da MoraisSec ligados às plataformas da Meta e do Google.",
    back: "Voltar ao início",
    sections: [
      {
        id: "quem",
        title: "Quem é o responsável",
        paragraphs: [
          `MoraisSec, de João Morais, que é o responsável pelos dados. Contato: ${LINKS.email} ou WhatsApp ${LINKS.whatsappDisplay}.`,
        ],
      },
      {
        id: "whatsapp",
        title: "Conversas pelo WhatsApp",
        items: [
          "Quando você manda mensagem para o WhatsApp Business da MoraisSec, recebo pela Plataforma do WhatsApp Business (Meta): seu número, o nome do seu perfil, o horário e o texto da mensagem. De fotos, áudios e documentos, guardo só o tipo do arquivo, não o conteúdo.",
          "Uso esses dados só para responder você e acompanhar os atendimentos no meu painel de trabalho.",
          "As mensagens ficam em equipamento próprio da MoraisSec e são apagadas automaticamente depois de 30 dias.",
        ],
      },
      {
        id: "instagram",
        title: "Contatos pelo Instagram",
        items: [
          "Na prospecção, uso dados públicos de perfis comerciais: nome de usuário, nome exibido, biografia, categoria, link da bio, número de seguidores e de publicações.",
          "Nas mensagens diretas, guardo o conteúdo das mensagens trocadas comigo e o identificador da conversa fornecido pela Meta.",
          "Não coleto fotos, listas de seguidores, dados de pagamento nem dados de terceiros que apareçam nos perfis.",
          "Contatos encerrados ou sem resposta são anonimizados em até 90 dias. Fica guardado só um código irreversível do nome de usuário, para que quem pediu para não ser contatado não receba novas mensagens.",
        ],
      },
      {
        id: "google",
        title: "Contas do Google da MoraisSec",
        paragraphs: [
          "O painel da MoraisSec lê, só para leitura, o Gmail, a Agenda e as Tarefas das contas Google da própria MoraisSec. Esses dados aparecem na tela na hora e não são gravados em banco de dados, compartilhados nem usados para anúncios ou para treinar modelos de IA. O uso segue a Política de Dados do Usuário dos Serviços de API do Google, incluindo os requisitos de Uso Limitado.",
        ],
      },
      {
        id: "base",
        title: "Por que trato esses dados",
        paragraphs: [
          "Para apresentar meus serviços (sites, sistemas, automação e segurança digital), responder perguntas e dar continuidade a conversas que você começou. A base legal é o legítimo interesse e os procedimentos que antecedem um contrato pedidos por você (LGPD, art. 7º, incisos IX e V).",
        ],
      },
      {
        id: "compartilhamento",
        title: "Com quem os dados são compartilhados",
        paragraphs: [
          "Só com as plataformas que operam o canal: a Meta, no WhatsApp e no Instagram, e o Google, nas contas Google. Não vendo, não alugo e não cedo dados a ninguém.",
        ],
      },
      {
        id: "seguranca",
        title: "Como protejo os dados",
        items: [
          "As mensagens da Meta só são aceitas com a assinatura digital do aplicativo, e tudo trafega criptografado.",
          "O painel não é público: só abre em rede privada e criptografada, nos meus aparelhos.",
          "Senhas e chaves de acesso ficam fora do código e nunca aparecem em registros.",
        ],
      },
      {
        id: "direitos",
        title: "Seus direitos",
        paragraphs: [
          "Você pode pedir acesso, correção ou exclusão dos seus dados, saber com quem foram compartilhados, ou só pedir para não ser contatado (LGPD, art. 18). Basta responder \"pare\" na conversa ou escrever para o contato acima. Pedidos para parar são atendidos na hora.",
        ],
      },
      {
        id: "exclusao",
        title: "Como pedir a exclusão dos dados",
        paragraphs: [
          `Mande "excluir" no WhatsApp ${LINKS.whatsappDisplay}, numa mensagem direta para @joaomorais.sec no Instagram, ou escreva para ${LINKS.email}. Apago seus dados pessoais e as mensagens e confirmo em até 15 dias.`,
        ],
      },
      {
        id: "mudancas",
        title: "Mudanças nesta política",
        paragraphs: [
          "Quando algo mudar, atualizo esta página e a data no topo. Se a mudança afetar como seus dados são usados, aviso na conversa antes.",
        ],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    kind: "MoraisSec",
    updated: `Last updated: ${UPDATED.en}`,
    lead:
      "This page explains which personal data MoraisSec handles when you talk to me on WhatsApp or Instagram, and what happens to it. It also covers the MoraisSec apps connected to the Meta and Google platforms.",
    back: "Back to the homepage",
    sections: [
      {
        id: "quem",
        title: "Who is responsible",
        paragraphs: [
          `MoraisSec, run by João Morais, who is the data controller. Contact: ${LINKS.email} or WhatsApp ${LINKS.whatsappDisplay}.`,
        ],
      },
      {
        id: "whatsapp",
        title: "WhatsApp conversations",
        items: [
          "When you message the MoraisSec WhatsApp Business number, I receive through the WhatsApp Business Platform (Meta): your number, your profile name, the time and the text of the message. For photos, audio and documents I keep only the file type, not the content.",
          "I use this data only to reply to you and to keep track of conversations in my work dashboard.",
          "Messages are stored on MoraisSec's own equipment and deleted automatically after 30 days.",
        ],
      },
      {
        id: "instagram",
        title: "Instagram contacts",
        items: [
          "For outreach I use public data from business profiles: username, display name, bio, category, bio link, follower and post counts.",
          "In direct messages I keep the content of the messages exchanged with me and the conversation ID provided by Meta.",
          "I do not collect photos, follower lists, payment data or data about third parties that appear on profiles.",
          "Closed or unanswered contacts are anonymized within 90 days. Only an irreversible code of the username is kept, so that people who asked not to be contacted are not messaged again.",
        ],
      },
      {
        id: "google",
        title: "MoraisSec Google accounts",
        paragraphs: [
          "The MoraisSec dashboard reads, read-only, the Gmail, Calendar and Tasks of MoraisSec's own Google accounts. This data is shown on screen when requested and is not written to a database, shared, or used for advertising or to train AI models. Use of this data complies with the Google API Services User Data Policy, including the Limited Use requirements.",
        ],
      },
      {
        id: "base",
        title: "Why I process this data",
        paragraphs: [
          "To present my services (websites, software, automation and digital security), answer questions and continue conversations you started. The legal bases are legitimate interest and steps taken at your request before a contract (Brazil's LGPD, art. 7, items IX and V).",
        ],
      },
      {
        id: "compartilhamento",
        title: "Who the data is shared with",
        paragraphs: [
          "Only with the platforms that run each channel: Meta, for WhatsApp and Instagram, and Google, for the Google accounts. I do not sell, rent or hand over data to anyone.",
        ],
      },
      {
        id: "seguranca",
        title: "How the data is protected",
        items: [
          "Messages from Meta are accepted only with the app's digital signature, and everything travels encrypted.",
          "The dashboard is not public: it opens only on a private, encrypted network, on my own devices.",
          "Passwords and access keys are kept out of the code and never appear in logs.",
        ],
      },
      {
        id: "direitos",
        title: "Your rights",
        paragraphs: [
          "You can ask to access, correct or delete your data, learn who it was shared with, or simply ask not to be contacted (LGPD, art. 18). Reply \"stop\" in the conversation or write to the contact above. Requests to stop are handled immediately.",
        ],
      },
      {
        id: "exclusao",
        title: "How to request data deletion",
        paragraphs: [
          `Send "delete" on WhatsApp ${LINKS.whatsappDisplay}, in a direct message to @joaomorais.sec on Instagram, or write to ${LINKS.email}. I delete your personal data and the messages and confirm within 15 days.`,
        ],
      },
      {
        id: "mudancas",
        title: "Changes to this policy",
        paragraphs: [
          "When something changes, I update this page and the date at the top. If a change affects how your data is used, I will tell you in the conversation first.",
        ],
      },
    ],
  },
};
