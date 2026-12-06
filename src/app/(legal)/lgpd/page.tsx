import type { Metadata } from "next"

import { getCompany } from "../../_components/company"
import { ContactCard, LegalShell, MailLink } from "../../_components/legal"
import { LEGAL } from "../../_components/legal-data"

export const metadata: Metadata = {
  title: "LGPD e seus direitos",
  description:
    "Como a CanalCNH cumpre a Lei Geral de Proteção de Dados (Lei nº 13.709/2018) e como você exerce seus direitos como titular.",
  alternates: { canonical: "/lgpd" },
}

// ISR: dados da empresa vêm da API (revalida na hora via webhook, fallback 5 min).
export const revalidate = 300

export default async function LgpdPage() {
  const company = await getCompany()

  return (
    <LegalShell
      title="LGPD e seus direitos"
      intro="Nosso compromisso com a Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018) e um guia prático dos seus direitos como titular."
    >
      <h2>O que é a LGPD</h2>
      <p>
        A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) regula o tratamento de dados pessoais no Brasil,
        garantindo transparência, segurança e controle às pessoas sobre seus próprios dados. A {LEGAL.siteName}
        trata dados pessoais em conformidade com a LGPD, conforme detalhado na nossa{" "}
        <a href="/privacidade">Política de Privacidade</a>.
      </p>

      <h2>Nosso compromisso</h2>
      <ul>
        <li>tratar dados apenas para finalidades legítimas, informadas e com base legal adequada;</li>
        <li>coletar o mínimo de dados necessário a cada finalidade;</li>
        <li>manter medidas de segurança para proteger os dados;</li>
        <li>respeitar e facilitar o exercício dos direitos dos titulares;</li>
        <li>manter um Encarregado (DPO) disponível para contato.</li>
      </ul>

      <h2>Bases legais que utilizamos</h2>
      <p>
        Todo tratamento se apoia em uma base legal da LGPD — como execução de contrato, cumprimento de
        obrigação legal, legítimo interesse ou consentimento. A correspondência entre finalidades e bases
        legais está detalhada na <a href="/privacidade">Política de Privacidade</a>.
      </p>

      <h2>Seus direitos como titular</h2>
      <p>Nos termos do art. 18 da LGPD, você pode solicitar a qualquer momento:</p>
      <ul>
        <li>
          <strong>Confirmação e acesso:</strong> saber se tratamos seus dados e obter acesso a eles;
        </li>
        <li>
          <strong>Correção:</strong> atualizar dados incompletos, inexatos ou desatualizados;
        </li>
        <li>
          <strong>Anonimização, bloqueio ou eliminação:</strong> de dados desnecessários, excessivos ou
          tratados em desconformidade com a lei;
        </li>
        <li>
          <strong>Portabilidade:</strong> a outro fornecedor de serviço, observados os limites da lei;
        </li>
        <li>
          <strong>Eliminação:</strong> dos dados tratados com base no seu consentimento, salvo hipóteses de
          guarda previstas em lei;
        </li>
        <li>
          <strong>Informação sobre compartilhamento:</strong> com quem compartilhamos seus dados;
        </li>
        <li>
          <strong>Informação sobre o não consentimento:</strong> as consequências de negar o consentimento;
        </li>
        <li>
          <strong>Revogação do consentimento</strong> a qualquer momento.
        </li>
      </ul>

      <h2>Como exercer seus direitos</h2>
      <p>
        Envie sua solicitação para <MailLink email={company.dpoEmail} />, identificando-se e
        descrevendo o pedido. Poderemos solicitar informações adicionais para confirmar sua identidade e
        proteger seus dados. Responderemos no menor prazo possível, observados os prazos e limites legais.
      </p>
      <p>
        Se você é aluno de um CFC ou instrutor, alguns pedidos relativos aos dados inseridos por eles podem
        precisar ser tratados diretamente com essa autoescola/instrutor, que atua como controlador desses
        dados — nesse caso, encaminharemos ou orientaremos você.
      </p>

      <h2>Encarregado pelo Tratamento de Dados (DPO)</h2>
      <p>
        Você pode falar com o nosso Encarregado sobre qualquer assunto relacionado à proteção dos seus dados
        pelos canais indicados abaixo.
      </p>

      <h2>Reclamação à ANPD</h2>
      <p>
        Caso entenda que seus direitos não foram atendidos, você pode apresentar reclamação à Autoridade
        Nacional de Proteção de Dados (ANPD) por meio do site{" "}
        <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">
          gov.br/anpd
        </a>
        .
      </p>

      <ContactCard company={company} />
    </LegalShell>
  )
}
