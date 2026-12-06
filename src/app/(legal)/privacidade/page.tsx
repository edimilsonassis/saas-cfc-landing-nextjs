import type { Metadata } from "next"

import { getCompany } from "../../_components/company"
import { ContactCard, ControllerIdentity, LegalShell } from "../../_components/legal"
import { LEGAL } from "../../_components/legal-data"

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como a CanalCNH coleta, usa, compartilha e protege dados pessoais, em conformidade com a LGPD (Lei nº 13.709/2018).",
  alternates: { canonical: "/privacidade" },
}

// ISR: dados da empresa vêm da API (revalida na hora via webhook, fallback 5 min).
export const revalidate = 300

export default async function PrivacidadePage() {
  const company = await getCompany()

  return (
    <LegalShell
      title="Política de Privacidade"
      intro="Esta Política explica como tratamos dados pessoais na plataforma CanalCNH, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018)."
    >
      <h2>1. Quem é o controlador</h2>
      <p>
        O tratamento de dados descrito nesta Política é realizado por <ControllerIdentity company={company} />{" "}
        (&ldquo;{LEGAL.siteName}&rdquo;). Nosso Encarregado pelo
        Tratamento de Dados (DPO) está indicado ao final desta página.
      </p>

      <h2>2. Nossos papéis no tratamento</h2>
      <p>Dependendo do dado, atuamos de formas diferentes:</p>
      <ul>
        <li>
          <strong>Como controladora:</strong> em relação aos dados de cadastro e cobrança dos CFCs, instrutores
          e dos alunos que se cadastram diretamente no aplicativo, além de dados de navegação e uso da
          plataforma.
        </li>
        <li>
          <strong>Como operadora:</strong> em relação aos dados de alunos inseridos por um CFC ou instrutor no
          painel. Nesse caso, o CFC/instrutor é o controlador e define as finalidades; nós tratamos os dados em
          seu nome, conforme suas instruções e esta Política.
        </li>
      </ul>

      <h2>3. Dados que coletamos</h2>
      <ul>
        <li>
          <strong>Dados de cadastro:</strong> nome, e-mail, telefone, documento, dados da autoescola/instrutor
          e informações necessárias à prestação do serviço.
        </li>
        <li>
          <strong>Dados de alunos:</strong> dados pessoais e de contato, aulas agendadas, presença, contratos e
          informações de pagamento registradas pelo CFC/instrutor.
        </li>
        <li>
          <strong>Dados de uso e dispositivo:</strong> registros de acesso (logs), endereço IP, tipo de
          dispositivo e navegador, e dados de interação com a plataforma.
        </li>
        <li>
          <strong>Localização:</strong> no aplicativo, quando você autoriza, para mostrar CFCs e instrutores
          próximos. Você pode desativar a qualquer momento nas configurações do dispositivo.
        </li>
        <li>
          <strong>Cookies:</strong> conforme a seção específica abaixo.
        </li>
      </ul>

      <h2>4. Para que usamos e com qual base legal</h2>
      <p>Tratamos dados pessoais para as finalidades abaixo, com fundamento na LGPD (art. 7º e art. 11):</p>
      <table>
        <thead>
          <tr>
            <th>Finalidade</th>
            <th>Base legal</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Criar e manter contas, prestar e operar os serviços contratados</td>
            <td>Execução de contrato</td>
          </tr>
          <tr>
            <td>Processar cobranças, mensalidades e emitir documentos</td>
            <td>Execução de contrato / obrigação legal</td>
          </tr>
          <tr>
            <td>Cumprir obrigações legais, fiscais e regulatórias</td>
            <td>Obrigação legal ou regulatória</td>
          </tr>
          <tr>
            <td>Prevenir fraudes e garantir a segurança da plataforma</td>
            <td>Legítimo interesse</td>
          </tr>
          <tr>
            <td>Melhorar a plataforma e medir uso (analytics)</td>
            <td>Legítimo interesse / consentimento (cookies)</td>
          </tr>
          <tr>
            <td>Enviar comunicações de marketing</td>
            <td>Consentimento</td>
          </tr>
        </tbody>
      </table>

      <h2>5. Compartilhamento de dados</h2>
      <p>Podemos compartilhar dados pessoais, no limite do necessário, com:</p>
      <ul>
        <li>
          <strong>CFCs e instrutores:</strong> quando você, como aluno, se relaciona com eles pela plataforma;
        </li>
        <li>
          <strong>Operadores (subprocessadores):</strong> provedores de hospedagem, e-mail, comunicação e
          infraestrutura que tratam dados em nosso nome, sob obrigações de segurança e confidencialidade;
        </li>
        <li>
          <strong>Autoridades:</strong> quando exigido por lei, ordem judicial ou requisição de autoridade
          competente.
        </li>
      </ul>
      <p>Não vendemos dados pessoais.</p>

      <h2>6. Cookies</h2>
      <p>
        Utilizamos cookies e tecnologias semelhantes para manter você conectado, lembrar preferências e
        entender como a plataforma é usada. Cookies essenciais são necessários ao funcionamento; os demais
        dependem do seu consentimento, que você pode conceder ou recusar no aviso exibido ao acessar o site e
        ajustar nas configurações do seu navegador.
      </p>

      <h2>7. Armazenamento e segurança</h2>
      <p>
        Adotamos medidas técnicas e organizacionais para proteger os dados contra acesso não autorizado, perda
        ou alteração — incluindo isolamento de dados por ambiente, controle de acesso e criptografia em
        trânsito. Nenhum sistema é totalmente imune a riscos; em caso de incidente de segurança relevante,
        comunicaremos os titulares e a ANPD nos termos da lei.
      </p>

      <h2>8. Por quanto tempo guardamos</h2>
      <p>
        Mantemos os dados pelo tempo necessário às finalidades desta Política e ao cumprimento de obrigações
        legais (por exemplo, prazos fiscais e de guarda de contratos). Encerrada a necessidade, os dados são
        eliminados ou anonimizados.
      </p>

      <h2>9. Transferência internacional</h2>
      <p>
        Caso provedores utilizados tratem dados fora do Brasil, adotamos as salvaguardas exigidas pela LGPD
        para garantir nível de proteção adequado. {/* TODO(jurídico): detalhar provedores e países. */}
      </p>

      <h2>10. Seus direitos</h2>
      <p>
        Você tem direitos garantidos pela LGPD, como acesso, correção, portabilidade e eliminação dos seus
        dados. Explicamos cada um deles e como exercê-los na página{" "}
        <a href="/lgpd">LGPD e seus direitos</a>.
      </p>

      <h2>11. Alterações desta Política</h2>
      <p>
        Podemos atualizar esta Política a qualquer momento. Alterações relevantes serão comunicadas pelos
        canais da plataforma, e a data de última atualização será revista no topo desta página.
      </p>

      <ContactCard company={company} />
    </LegalShell>
  )
}
