import type { Audience } from "./audiences"

export type FaqPage = Audience | "home"
export type FaqItem = { q: string; a: string; pages: FaqPage[] }

// Fonte única de verdade do FAQ — usada tanto pela seção interativa
// quanto pelo JSON-LD (FAQPage) para rich results no Google. `pages` diz em quais páginas a pergunta aparece.
export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "O app é gratuito para o aluno?",
    a: "Sim. O aluno baixa o app Canal CNH, cria a conta e usa sem pagar nada pela plataforma. Você paga apenas as aulas, combinadas com o seu CFC ou instrutor.",
    pages: ["home", "aluno"],
  },
  {
    q: "Minha autoescola precisa usar o CanalCNH?",
    a: "Para agendar pelo app, sim: você se conecta a um CFC ou instrutor cadastrado na plataforma. Se a sua autoescola ainda não usa, indique o CanalCNH para ela.",
    pages: ["aluno"],
  },
  {
    q: "Posso cancelar uma aula agendada?",
    a: "Pode. Cancelando com pelo menos 24h de antecedência, o crédito da aula é preservado para você remarcar quando quiser.",
    pages: ["aluno"],
  },
  {
    q: "Preciso de cartão de crédito para testar?",
    a: "Não. O teste de 14 dias é liberado na hora, sem cartão e sem compromisso. Você só escolhe um plano se decidir continuar.",
    pages: ["home", "cfc", "autonomo"],
  },
  {
    q: "Funciona para instrutor autônomo, não só para autoescola?",
    a: "Sim. O instrutor autônomo se cadastra como seu próprio ambiente e usa o mesmo conjunto de ferramentas de um CFC — agenda, alunos, cobranças e contratos no seu nome.",
    pages: ["home", "autonomo"],
  },
  {
    q: "O aluno paga as aulas pelo app?",
    a: "O aluno agenda aulas e solicita pacotes pelo app, e enxerga os valores. A cobrança em si é controlada pelo CFC ou instrutor dentro do painel — o pagamento é combinado entre vocês.",
    pages: ["aluno", "cfc", "autonomo"],
  },
  {
    q: "Como o aluno encontra a minha escola?",
    a: "Pelo app Canal CNH, o aluno busca por localização (com GPS ou por cidade/região) e se conecta ao CFC ou instrutor mais próximo. Quanto mais completo o seu cadastro, mais fácil ele te acha.",
    pages: ["cfc", "autonomo"],
  },
  {
    q: "Os dados da minha escola ficam separados de outras?",
    a: "Sim. Cada CFC ou instrutor tem seu ambiente isolado (um banco de dados por escola), então seus alunos, agenda e financeiro nunca se misturam com os de outra escola.",
    pages: ["home", "cfc", "autonomo"],
  },
  {
    q: "Tem aplicativo para os instrutores?",
    a: "Tem. O app do instrutor mostra a agenda do dia e permite marcar presença, falta ou atraso com justificativa, além de dar feedback sobre o aluno.",
    pages: ["home", "cfc", "autonomo"],
  },
]

export const faqFor = (page: FaqPage) => FAQ_ITEMS.filter((f) => f.pages.includes(page))
