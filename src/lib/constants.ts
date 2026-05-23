// =================================================================
// CONFIGURAÇÃO GLOBAL — VINICIUS PINHEIRO LANDING
// =================================================================

export const FLAGS = {
  ENABLE_SCRUB: false,
  ENABLE_COMMAND_DEMO: true,
  ENABLE_VIDEOS: false,
  ENABLE_TESTIMONIALS: false,
  ENABLE_OFFER: false,
} as const;

export const BRAND = {
  PRODUCT_NAME: "VINICIUS PINHEIRO",
  COMPANY_NAME: "Vinicius Pinheiro",
  TAGLINE: "Especialista em Google Ads",
  DOMAIN: "viniciuspinheiro.com.br",
  LOGO_PATH: "/logo.png",
  FOUNDER_PHOTO: "/founder.png",
  WHATSAPP: "5511962060410",
  WHATSAPP_URL: "https://wa.me/5511962060410",
  CITY: "Osasco · SP",
  WHATSAPP_DISPLAY: "(11) 96206-0410",
} as const;

export const METHOD_LAYERS = [
  {
    icon: "Layers",
    title: "Estrutura da conta",
    items: [
      "Campanhas organizadas por tipo de busca",
      "Cada anúncio com palavra-chave certa",
      "Foco no que traz contato qualificado",
    ],
  },
  {
    icon: "Activity",
    title: "Medição correta",
    items: [
      "Cada clique rastreado até o WhatsApp",
      "Conversões configuradas no formulário",
      "Você sabe de onde veio cada lead",
    ],
  },
  {
    icon: "PenTool",
    title: "Anúncios e criativos",
    items: [
      "Textos escritos com método, não copiados",
      "Variações testadas toda semana",
      "Página de destino sempre auditada",
    ],
  },
  {
    icon: "Settings",
    title: "Operação semanal",
    items: [
      "Ajustes contínuos de lances e públicos",
      "Buscas irrelevantes excluídas",
      "Relatório direto no seu WhatsApp",
    ],
  },
] as const;

export const NAV_ITEMS = [
  { label: "Método", href: "#metodo" },
  { label: "Serviços", href: "#servicos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Sobre", href: "#sobre" },
  { label: "FAQ", href: "#faq" },
] as const;

// HERO
export const HERO = {
  OVERTITLE: "GOOGLE ADS · ESPECIALISTA CERTIFICADO",
  HEADLINE_L1: "Mais clientes",
  HEADLINE_L2: "chegando ao seu negócio.",
  SUB: "Operação de Google Ads pensada para negócios locais que vivem de agendamento, orçamento e contato. Você acompanha o que entra. Eu cuido para que entre mais.",
  CTA_PRIMARY: "Fale comigo",
  CTA_SECONDARY: "Conheça o trabalho",
  PROOFS: ["Atendimento direto", "Resposta em 24h", "Relatório semanal"],
  NAVBAR_CTA: "Fale comigo",
} as const;

// PARTNERS (marquee)
export const PARTNERS = [
  { name: "Google Ads", logoPath: "/brands/googleads.svg" },
  { name: "Analytics", logoPath: "/brands/ga4.svg" },
  { name: "Tag Manager", logoPath: "/brands/gtm.svg" },
  { name: "Looker Studio", logoPath: "/brands/looker.svg" },
] as const;

// FUNNEL DEMO
export const FUNNEL_DEMO = {
  HEADLINE: "É assim que mais clientes começam.",
  BODY: "Cada lead é uma busca que virou contato. Anúncios bem feitos fazem isso ao longo do dia, todo dia.",
  BULLETS: [
    "Sem formulário longo, sem fricção",
    "Conversa direta com você, não com SDR",
    "Lead qualificado já no primeiro contato",
  ],
  LEADS: [
    { name: "Mariana C.", initial: "M", preview: "Vi o anúncio. Gostaria de agendar consulta.", time: "agora", unread: 2, color: "#06CF9C" },
    { name: "Ricardo S.", initial: "R", preview: "Esse é o número para agendamento?", time: "10:42", unread: 1, color: "#FFA726" },
    { name: "Juliana A.", initial: "J", preview: "Vocês têm horário ainda hoje?", time: "10:35", unread: 3, color: "#9C27B0" },
    { name: "Pedro M.", initial: "P", preview: "Vi vocês no Google, posso passar aí?", time: "10:21", unread: 1, color: "#42A5F5" },
    { name: "Larissa T.", initial: "L", preview: "Preciso de orçamento. Quanto custa?", time: "09:48", unread: 1, color: "#EF5350" },
  ],
} as const;

// PAINS
export const PAINS = [
  {
    icon: "Phone",
    pain: "O anúncio roda, mas o telefone não toca.",
    promise: "Tudo medido, do clique ao contato",
    body: "Configuração de rastreamento que mostra qual anúncio gerou cada lead. Você para de adivinhar o que funciona.",
  },
  {
    icon: "FileText",
    pain: "Relatório bonito que não diz o que fazer.",
    promise: "Acompanhamento semanal direto",
    body: "Toda semana você recebe o que importa. Quantos leads chegaram, quanto custou cada um e o que estamos ajustando.",
  },
  {
    icon: "Users",
    pain: "Quem mexe na sua conta nunca atende.",
    promise: "Você fala comigo, não com SDR",
    body: "Atendimento direto. Quem opera sua conta é quem responde sua mensagem no WhatsApp.",
  },
  {
    icon: "Unlock",
    pain: "Contrato longo para descobrir que não rende.",
    promise: "Mensal, sem fidelidade",
    body: "Se o trabalho não entregar, você sai sem multa. O resultado segura a relação, não o contrato.",
  },
] as const;

// SERVICES (bento)
export const SERVICES = [
  {
    icon: "Search",
    tone: "violet",
    title: "Conta montada do zero",
    bullet: "ESTRUTURA SOB MEDIDA",
    body: "Construo sua conta do Google Ads pensando no seu negócio. Campanhas separadas, palavras certas e foco no que traz contato qualificado.",
  },
  {
    icon: "Activity",
    tone: "violet",
    title: "Rastreamento implementado",
    bullet: "DO CLIQUE AO WHATSAPP",
    body: "Cada interação é medida. Você vê de onde veio cada lead, quanto custou, e qual campanha está realmente performando.",
  },
  {
    icon: "PenTool",
    tone: "gold",
    title: "Anúncios escritos com método",
    bullet: "CRIATIVOS QUE CHAMAM",
    body: "Textos e imagens pensados para quem está pesquisando seu serviço naquele momento. Sem template genérico, sem IA crua.",
  },
  {
    icon: "BarChart3",
    tone: "violet",
    title: "Painel personalizado",
    bullet: "ACOMPANHE NO CELULAR",
    body: "Dashboard limpo conectado à sua conta. Acompanha leads, custo por lead e investimento em tempo real, sem precisar abrir o Google Ads.",
  },
  {
    icon: "Settings",
    tone: "violet",
    title: "Otimização toda semana",
    bullet: "CONTA VIVA",
    body: "Ajustes contínuos de lances, exclusão de buscas irrelevantes, troca de criativos. Sua conta não fica no automático.",
  },
  {
    icon: "MessageSquare",
    tone: "gold",
    title: "Suporte direto no WhatsApp",
    bullet: "SEM INTERMEDIÁRIO",
    body: "Dúvida sobre conta, anúncio, página de destino? Me chama. Respondo eu mesmo em até 24h úteis.",
  },
] as const;

// STATS (3 columns)
export const STATS = [
  { value: "R$ 500k+", label: "em mídia gerenciada" },
  { value: "+10k", label: "leads e agendamentos gerados" },
  { value: "+10", label: "clientes ativos hoje" },
] as const;

// PROCESS
export const PROCESS_STEPS = [
  {
    n: "01",
    icon: "MessageCircle",
    title: "Conversa inicial",
    deadline: "15 min",
    body: "Conversa rápida no WhatsApp para entender seu negócio, o que já foi tentado em anúncios e qual seu objetivo de contato.",
    tone: "violet",
  },
  {
    n: "02",
    icon: "Search",
    title: "Análise da conta",
    deadline: "48h",
    body: "Olho sua conta atual (se houver), concorrência local e estrutura de rastreamento. Você recebe um diagnóstico por escrito.",
    tone: "violet",
  },
  {
    n: "03",
    icon: "Settings2",
    title: "Construção",
    deadline: "Semana 1",
    body: "Monto ou reorganizo a conta inteira: campanhas, anúncios, rastreamento e painel de acompanhamento. Tudo no seu nome.",
    tone: "violet",
  },
  {
    n: "04",
    icon: "TrendingUp",
    title: "Operação semanal",
    deadline: "Toda semana",
    body: "Ajustes contínuos, relatório direto no WhatsApp e reunião quinzenal de 30 minutos para revisar resultado.",
    tone: "gold",
  },
] as const;

// FOUNDER
export const FOUNDER = {
  NAME: "Vinicius Pinheiro",
  ROLE: "Especialista em Google Ads",
  PHOTO: "/founder.png",
  QUOTE:
    "Cada conta que opero é tratada como se a verba fosse minha. Penso em CPL, em qualidade do lead que chega no seu WhatsApp e no que isso significa pro caixa do seu negócio no fim do mês.",
  CREDENTIALS: [
    { value: "R$ 500k+", label: "em mídia gerenciada" },
    { value: "+10k", label: "leads gerados" },
    { value: "Google Ads", label: "especialista certificado" },
  ],
  CERTIFICATE: {
    label: "Certificado Google Ads",
    sublabel: "Rede de Pesquisa",
    url: "https://www.credential.net/d45a2842-26b6-4454-84fe-c7aa164a4776",
    image: "/brands/googleads-certified.png",
  },
} as const;

// FAQ
export const FAQ_ITEMS = [
  {
    q: "Quanto custa?",
    a: "Não trabalho com pacote fechado. O valor é definido após o diagnóstico, com base no volume de campanhas, complexidade da operação e verba de mídia. O fee mínimo para serviços locais começa em R$ 500/mês.",
  },
  {
    q: "Vocês têm fidelidade?",
    a: "Não. O contrato é mensal, sem multa de cancelamento. A ideia é que o resultado segure a relação, não o contrato.",
  },
  {
    q: "Em quanto tempo vejo resultado?",
    a: "Depende do estado atual da conta. Reestruturação completa começa a dar leads consistentes entre 2 e 4 semanas. Conta nova zerada tende a estabilizar entre 30 e 60 dias.",
  },
  {
    q: "Você cria o site / landing page também?",
    a: "Meu foco principal é Google Ads, rastreamento e medição. Faço também páginas de conversão simples quando o cliente já tem o anúncio comigo e a página de destino é o gargalo. Site institucional completo não é meu serviço, mas posso indicar parceiros.",
  },
  {
    q: "Quem é dono da conta de Google Ads?",
    a: "Você. Sempre. Eu opero a conta no seu nome, com acesso de gestor. Se a parceria terminar, você fica com tudo: histórico, criativos, públicos e estrutura.",
  },
  {
    q: "Eu já tenho conta rodando. Você assume?",
    a: "Sim. Primeiro faço auditoria técnica gratuita pra entender o que está em pé e o que precisa ser refeito. Você decide se quer reestruturar ou só otimizar.",
  },
  {
    q: "Atende clientes fora de São Paulo?",
    a: "Sim. Atendimento é 100% remoto, via WhatsApp e reunião online. Geolocalização do anúncio é configurada conforme a área de atuação do seu negócio.",
  },
  {
    q: "Atende quais segmentos?",
    a: "Negócios locais que vendem por agendamento, orçamento ou contato. Exemplos comuns: clínicas, escritórios, imobiliárias, academias e prestadores de serviço autônomo. Se o seu funil termina em uma conversa, vamos conversar.",
  },
] as const;

// CTA FINAL
export const CTA_FINAL = {
  BADGE: "Atendimento 1 a 1",
  HEADLINE_L1: "Anúncios no Google não precisam",
  HEADLINE_L2: "ser uma caixa-preta.",
  SUB: "Vamos olhar sua conta juntos. Te mostro o que está vazando e como reverter.",
  INCLUSIONS: [
    "Diagnóstico técnico gratuito",
    "Sem proposta automática",
    "Sem fidelidade contratual",
    "Resposta em até 24h úteis",
  ],
  GUARANTEE: "Auditoria sem compromisso",
} as const;

// FOOTER
export const FOOTER = {
  LINKS: [
    { label: "Método", href: "#metodo" },
    { label: "Sobre", href: "#sobre" },
    { label: "FAQ", href: "#faq" },
    { label: "WhatsApp", href: "https://wa.me/5511962060410" },
  ],
  COPYRIGHT: "© 2026 Vinicius Pinheiro · Especialista em Google Ads · Todos os direitos reservados",
} as const;
