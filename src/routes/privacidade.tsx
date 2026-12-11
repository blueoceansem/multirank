import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/privacidade')({
  head: () => ({ meta: [
    { title: 'Privacidade e cookies — MultiRank' },
    { name: 'description', content: 'Como a página MultiRank utiliza análise de visitas e publicidade, e como alterar suas preferências.' },
    { property: 'og:title', content: 'Privacidade e cookies — MultiRank' },
    { property: 'og:description', content: 'Dados compartilhados, finalidades e controle das suas preferências de medição.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ] }),
  component: Privacy,
});

function Privacy() {
  return <main className="mx-auto min-h-screen max-w-3xl px-5 py-16">
    <Link to="/" className="text-primary underline">Voltar à MultiRank</Link>
    <h1 className="mt-8 text-3xl font-bold">Privacidade e cookies</h1>
    <p className="mt-4 text-muted-foreground">Atualizado em 11 de dezembro de 2026. Este aviso descreve a medição nesta página de apresentação da MultiRank. O cadastro e o aplicativo externo possuem suas próprias condições.</p>
    <section className="mt-10 space-y-4 leading-relaxed">
      <h2 className="text-xl font-semibold">Visitas e publicidade</h2>
      <p>A hospedagem utiliza um cookie estritamente necessário. A Lovable registra visitas sem identificar você; a medição adicional de cliques segue suas preferências de análise.</p>
      <p>Quando a publicidade é permitida, o Google Tag Manager carrega o contêiner GTM-W954BMTF e o Meta Pixel 2585788435167106 registra a visualização da página (PageView). Esses serviços podem receber endereço da página e referência, horário, endereço IP, informações do navegador e dispositivo e identificadores de cookies. Os dados podem ser usados para medição, atribuição, otimização de anúncios e públicos de remarketing.</p>
      <p>Não configuramos nesta página envio de e-mail, telefone, correspondência avançada de clientes ou eventos de compra e cadastro. Tags adicionais publicadas pelo responsável no contêiner Google precisam respeitar suas escolhas e ser refletidas neste aviso.</p>
      <h2 className="pt-5 text-xl font-semibold">Suas escolhas</h2>
      <p>Sem uma escolha, os pixels de publicidade ficam bloqueados nas regiões que exigem consentimento e quando não conseguimos confirmar a localização. Nas outras regiões, a medição comum pode funcionar, salvo recusa ou sinal de privacidade do navegador. Cliques e impressões dos anúncios nas plataformas continuam sendo registrados independentemente dos pixels desta página.</p>
      <p>Use “Configurações de cookies”, ao final de qualquer página, para aceitar ou recusar separadamente análise e publicidade. Uma recusa interrompe a medição publicitária; a página pode recarregar para retirar tags já carregadas. Uma aceitação posterior permite novas visualizações, sem reenviar ações bloqueadas.</p>
      <p>As escolhas ficam neste navegador, com data, finalidade e versão deste aviso. A aceitação vale por 365 dias; recusas permanecem bloqueadas e podem ser revistas após 183 dias. O histórico local preserva aceites e retiradas. Limpar o armazenamento do navegador remove esse histórico. Dados já recebidos pelas plataformas seguem suas políticas e não são apagados automaticamente pela retirada.</p>
      <h2 className="pt-5 text-xl font-semibold">Plataformas e informações adicionais</h2>
      <p>Consulte a <a className="text-primary underline" href="https://business.safety.google/privacy/">privacidade do Google</a>, a <a className="text-primary underline" href="https://www.facebook.com/privacy/policy/">privacidade da Meta</a> e os <a className="text-primary underline" href="https://www.facebook.com/legal/technology_terms">Termos das Ferramentas da Meta</a>. Para solicitações sobre seus dados e outros serviços, utilize os canais oficiais no <a className="text-primary underline" href="https://multirank.com.br/">site MultiRank</a>.</p>
    </section>
  </main>;
}
