import type { Metadata } from "next"

import { getCompany } from "../../_components/company"
import { LegalShell, MailLink } from "../../_components/legal"
import { LEGAL } from "../../_components/legal-data"

export const metadata: Metadata = {
  title: "Termos de Uso",
  description:
    "Condições de uso da plataforma CanalCNH para alunos, autoescolas (CFC) e instrutores autônomos.",
  alternates: { canonical: "/termos" },
}

// ISR: dados da empresa vêm da API (revalida na hora via webhook, fallback 5 min).
export const revalidate = 300

export default async function TermosPage() {
  const company = await getCompany()

  return (
    <LegalShell
      title="Termos de Uso"
      intro="Estas condições regem o uso da plataforma CanalCNH. Ao criar uma conta ou utilizar nossos serviços, você concorda com elas."
    >
      <h2>1. Aceitação dos termos</h2>
      <p>
        Estes Termos de Uso (&ldquo;Termos&rdquo;) constituem um contrato entre você e {company.controllerName}
        {company.document && <>, inscrita no {company.documentType} sob o nº {company.document}</>}{" "}
        (&ldquo;{LEGAL.siteName}&rdquo;, &ldquo;nós&rdquo;),
        responsável pela plataforma {LEGAL.siteName}. Ao acessar ou utilizar a plataforma, o aplicativo ou o
        painel, você declara ter lido, compreendido e aceitado estes Termos e a nossa{" "}
        <a href="/privacidade">Política de Privacidade</a>. Se não concordar, não utilize os serviços.
      </p>

      <h2>2. Definições</h2>
      <ul>
        <li>
          <strong>Plataforma:</strong> o conjunto de sistemas {LEGAL.siteName}, incluindo o site, o aplicativo
          do aluno (&ldquo;Canal CNH&rdquo;) e o painel de gestão.
        </li>
        <li>
          <strong>Aluno:</strong> pessoa que busca, agenda e acompanha aulas de direção pela plataforma.
        </li>
        <li>
          <strong>CFC:</strong> Centro de Formação de Condutores (autoescola) que utiliza o painel para gerir
          sua operação.
        </li>
        <li>
          <strong>Instrutor autônomo:</strong> profissional que utiliza a plataforma em seu próprio ambiente,
          com os mesmos recursos de um CFC.
        </li>
        <li>
          <strong>Usuário:</strong> qualquer pessoa que utilize a plataforma, em qualquer perfil.
        </li>
      </ul>

      <h2>3. Descrição do serviço</h2>
      <p>
        A {LEGAL.siteName} é uma plataforma de software como serviço (SaaS) que conecta alunos, CFCs e
        instrutores autônomos, oferecendo agendamento de aulas, gestão de alunos e instrutores, geração de
        contratos e controle financeiro. Cada CFC ou instrutor opera em um ambiente isolado. A {LEGAL.siteName}
        disponibiliza a ferramenta; a prestação do serviço de formação de condutores e o cumprimento das
        exigências dos órgãos de trânsito são de responsabilidade exclusiva do CFC ou instrutor.
      </p>

      <h2>4. Cadastro e conta</h2>
      <ul>
        <li>Você deve fornecer informações verdadeiras, completas e atualizadas.</li>
        <li>
          A conta é pessoal e intransferível. Você é responsável por manter a confidencialidade da sua senha e
          por todas as atividades realizadas na sua conta.
        </li>
        <li>
          Os serviços destinam-se a maiores de 18 anos ou a menores devidamente representados/assistidos, nos
          termos da legislação aplicável.
        </li>
        <li>Notifique-nos imediatamente em caso de uso não autorizado da sua conta.</li>
      </ul>

      <h2>5. Planos, período de teste e pagamento</h2>
      <ul>
        <li>
          Os recursos disponíveis dependem do plano contratado pelo CFC ou instrutor. Novos assinantes podem
          contar com um período de teste gratuito de 14 dias, sem necessidade de cartão.
        </li>
        <li>
          Findo o período de teste, a continuidade do uso depende da contratação de um plano, conforme os
          valores e condições vigentes no momento da contratação.
        </li>
        <li>
          O não pagamento pode acarretar a suspensão ou o cancelamento do acesso ao painel, preservados os
          dados nos termos da Política de Privacidade e da legislação.
        </li>
        <li>Você pode cancelar a assinatura a qualquer momento, sem multa, observado o ciclo já contratado.</li>
      </ul>

      <h2>6. Uso aceitável</h2>
      <p>Ao usar a plataforma, você concorda em não:</p>
      <ul>
        <li>violar leis, regulamentos ou direitos de terceiros;</li>
        <li>inserir dados falsos, enganosos ou de terceiros sem autorização;</li>
        <li>
          tentar acessar ambientes, contas ou dados de outros usuários, ou comprometer a segurança e a
          integridade da plataforma;
        </li>
        <li>
          utilizar a plataforma para fins ilícitos, fraudulentos ou que prejudiquem alunos, CFCs, instrutores
          ou a {LEGAL.siteName};
        </li>
        <li>copiar, modificar, distribuir ou realizar engenharia reversa do software.</li>
      </ul>

      <h2>7. Conteúdo e propriedade intelectual</h2>
      <p>
        O software, a marca, o layout e os demais elementos da plataforma são de titularidade da{" "}
        {LEGAL.siteName} ou de seus licenciadores. Os dados e conteúdos inseridos por CFCs, instrutores e
        alunos permanecem de titularidade de quem os inseriu, que concede à {LEGAL.siteName} licença de uso
        limitada à operação e melhoria do serviço.
      </p>

      <h2>8. Responsabilidades</h2>
      <p>
        Cada CFC e instrutor é responsável pela veracidade dos dados que cadastra, pela relação com seus
        alunos, pelos contratos que gera e pelo cumprimento das normas de trânsito e trabalhistas aplicáveis.
        Em relação aos dados pessoais de seus alunos, o CFC ou instrutor atua como controlador e a{" "}
        {LEGAL.siteName} como operadora — veja a <a href="/privacidade">Política de Privacidade</a>.
      </p>

      <h2>9. Isenções e limitação de responsabilidade</h2>
      <p>
        A plataforma é fornecida &ldquo;no estado em que se encontra&rdquo;. Envidamos os melhores esforços
        para mantê-la disponível e segura, mas não garantimos operação ininterrupta ou livre de erros. Na
        máxima extensão permitida pela lei, a {LEGAL.siteName} não se responsabiliza por danos indiretos,
        lucros cessantes ou por atos praticados por CFCs, instrutores ou alunos entre si.
      </p>

      <h2>10. Suspensão e encerramento</h2>
      <p>
        Podemos suspender ou encerrar o acesso em caso de descumprimento destes Termos, uso indevido ou
        exigência legal. Você pode encerrar sua conta a qualquer momento. Após o encerramento, os dados são
        tratados conforme a Política de Privacidade e a legislação aplicável.
      </p>

      <h2>11. Alterações destes Termos</h2>
      <p>
        Podemos atualizar estes Termos para refletir mudanças legais ou no serviço. Alterações relevantes serão
        comunicadas pelos canais da plataforma. O uso continuado após a vigência implica concordância.
      </p>

      <h2>12. Lei aplicável e foro</h2>
      <p>
        Estes Termos são regidos pelas leis do Brasil. Fica eleito o foro do domicílio do consumidor, quando
        aplicável, ou o foro da comarca da sede da {LEGAL.siteName} para dirimir eventuais controvérsias.
      </p>

      <h2>13. Contato</h2>
      <p>
        Dúvidas sobre estes Termos podem ser enviadas para{" "}
        <MailLink email={company.privacyEmail} />.
      </p>
    </LegalShell>
  )
}
