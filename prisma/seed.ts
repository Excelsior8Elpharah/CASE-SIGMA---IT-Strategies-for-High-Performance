import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding default sidebar items...');

  // Default items for "challenge"
  const challengeItems = [
    {
      sidebarId: 'challenge',
      type: 'title',
      content: JSON.stringify({ text: 'O Desafio: Terceirização de TI em Crise' }),
      position: 0,
    },
    {
      sidebarId: 'challenge',
      type: 'text',
      content: JSON.stringify({ 
        text: 'Uma grande instituição bancária terceirizou sua operação de teleatendimento (SAC, Retenção e Ouvidoria). A empresa contratada está falhando em entregar os SLAs acordados, gerando multas pesadas e insatisfação dos clientes finais.',
        subtitle: 'Cenário Crítico'
      }),
      position: 1,
    },
    {
      sidebarId: 'challenge',
      type: 'task',
      content: JSON.stringify({ title: '01', action: 'A TI mede muito esforço e pouca entrega de valor.' }),
      position: 2,
    },
    {
      sidebarId: 'challenge',
      type: 'task',
      content: JSON.stringify({ title: '02', action: 'As prioridades mudam a todo momento, sem critério transparente.' }),
      position: 3,
    },
    {
      sidebarId: 'challenge',
      type: 'task',
      content: JSON.stringify({ title: '03', action: 'A equipe de suporte apaga incêndios todos os dias e quase não tem tempo para melhorar o serviço.' }),
      position: 4,
    },
    {
      sidebarId: 'challenge',
      type: 'task',
      content: JSON.stringify({ title: '04', action: 'Não existe um modelo claro de governança. Cada gestor pede uma coisa e a TI tenta atender todos.' }),
      position: 5,
    },
  ];

  // Default items for "diagnosis"
  const diagnosisItems = [
    {
      sidebarId: 'diagnosis',
      type: 'kpi',
      content: JSON.stringify({ label: 'Disponibilidade Canais', current: '94%', target: '99.9%', status: 'warning' }),
      position: 0,
    },
    {
      sidebarId: 'diagnosis',
      type: 'kpi',
      content: JSON.stringify({ label: 'SLA de Atendimento', current: '72%', target: '95%', status: 'critical' }),
      position: 1,
    },
    {
      sidebarId: 'diagnosis',
      type: 'kpi',
      content: JSON.stringify({ label: 'TMA (Média)', current: '8.5min', target: '5.5m', status: 'warning' }),
      position: 2,
    },
    {
      sidebarId: 'diagnosis',
      type: 'kpi',
      content: JSON.stringify({ label: 'Taxa de Abandono', current: '12%', target: '< 3%', status: 'critical' }),
      position: 3,
    },
    {
      sidebarId: 'diagnosis',
      type: 'kpi',
      content: JSON.stringify({ label: 'NPS (Satisfação)', current: '58pts', target: '85', status: 'warning' }),
      position: 4,
    },
    {
      sidebarId: 'diagnosis',
      type: 'kpi',
      content: JSON.stringify({ label: 'Incidentes de Integração', current: '15/mês', target: '< 2/mês', status: 'critical' }),
      position: 5,
    },
    {
      sidebarId: 'diagnosis',
      type: 'text',
      content: JSON.stringify({ title: 'Latência em Sistemas Bancários', text: 'Instabilidade nas APIs de consulta de saldo FGTS e margem consignável impactam o tempo de atendimento.' }),
      position: 6,
    },
    {
      sidebarId: 'diagnosis',
      type: 'text',
      content: JSON.stringify({ title: 'Risco de Desconformidade', text: 'Processos de gravação e auditoria de voz com falhas intermitentes, gerando risco regulatório (BACEN).' }),
      position: 7,
    },
    {
      sidebarId: 'diagnosis',
      type: 'text',
      content: JSON.stringify({ title: 'Silos de Atendimento', text: 'Áreas de SAC, Retenção e Ouvidoria usam bases de conhecimento distintas, gerando informações conflitantes.' }),
      position: 8,
    },
    {
      sidebarId: 'diagnosis',
      type: 'text',
      content: JSON.stringify({ title: 'Shadow IT em Operações', text: 'Setores criam planilhas paralelas para controle de metas por falta de confiança nos dashboards oficiais.' }),
      position: 9,
    },
    {
      sidebarId: 'diagnosis',
      type: 'text',
      content: JSON.stringify({ title: 'Custo de Ineficiência', text: 'A TI é vista como suporte de hardware, ignorando o papel estratégico na conversão de retenção e vendas.' }),
      position: 10,
    },
  ];

  // Default items for "itil"
  const itilItems = [
    {
      sidebarId: 'itil',
      type: 'task',
      content: JSON.stringify({ title: 'Gestão de Incidentes (Voz/Chat)', action: 'Restaurar canais de atendimento em menos de 5 minutos.', focus: 'Disponibilidade e Continuidade' }),
      position: 0,
    },
    {
      sidebarId: 'itil',
      type: 'task',
      content: JSON.stringify({ title: 'Gestão de Problemas (Sistemas)', action: 'Eliminar bugs recorrentes em consultas de FGTS e Consignado.', focus: 'Estabilidade de Integração' }),
      position: 1,
    },
    {
      sidebarId: 'itil',
      type: 'task',
      content: JSON.stringify({ title: 'Gestão de Mudanças (Bancário)', action: 'Garantir que atualizações de segurança não parem a operação.', focus: 'Segurança e Compliance' }),
      position: 2,
    },
  ];

  // Default items for "rca"
  const rcaItems = [
    {
      sidebarId: 'rca',
      type: 'why',
      content: JSON.stringify({ question: 'Por que o sistema ficou indisponível?', answer: 'O servidor de banco de dados parou de responder.' }),
      position: 0,
    },
    {
      sidebarId: 'rca',
      type: 'why',
      content: JSON.stringify({ question: 'Por que o servidor parou?', answer: 'O disco ficou cheio devido a logs excessivos.' }),
      position: 1,
    },
    {
      sidebarId: 'rca',
      type: 'why',
      content: JSON.stringify({ question: 'Por que os logs ficaram cheios?', answer: 'Uma nova aplicação foi implantada com debug ativado.' }),
      position: 2,
    },
    {
      sidebarId: 'rca',
      type: 'why',
      content: JSON.stringify({ question: 'Por que o debug estava ativado?', answer: 'Não houve revisão de configuração antes do deploy.' }),
      position: 3,
    },
    {
      sidebarId: 'rca',
      type: 'why',
      content: JSON.stringify({ question: 'Por que não houve revisão?', answer: 'Falta de um processo formal de Gestão de Mudanças (ITIL).' }),
      position: 4,
    },
  ];

  // Default items for "timeline"
  const timelineItems = [
    {
      sidebarId: 'timeline',
      type: 'phase',
      content: JSON.stringify({ 
        period: "Mês 1 (Sprints 01-02)", 
        title: "Organizar o Caos", 
        color: "bg-red-500",
        tasks: ["Levantamento de indicadores atuais (Baseline)", "Criação do Catálogo de Serviços e SLA básico"]
      }),
      position: 0,
    },
  ];

  // Default items for "sidebar" (checklist)
  const sidebarItems = [
    {
      sidebarId: 'sidebar',
      type: 'checklist',
      content: JSON.stringify({ label: "Diagnóstico Inicial", completed: true, info: "Levantamento completo da infraestrutura e processos." }),
      position: 0,
    },
    {
      sidebarId: 'sidebar',
      type: 'checklist',
      content: JSON.stringify({ label: "Comitê de TI Formado", completed: true, info: "Grupo de decisão estratégica estabelecido." }),
      position: 1,
    },
    {
      sidebarId: 'sidebar',
      type: 'checklist',
      content: JSON.stringify({ label: "Dashboard BSC Ativo", completed: true, info: "Monitoramento em tempo real dos indicadores." }),
      position: 2,
    },
    {
      sidebarId: 'sidebar',
      type: 'checklist',
      content: JSON.stringify({ label: "Políticas ISO 27001", completed: true, info: "Documentação de segurança da informação." }),
      position: 3,
    },
  ];

  const allItems = [
    ...challengeItems,
    ...diagnosisItems,
    ...itilItems,
    ...rcaItems,
    ...timelineItems,
    ...sidebarItems,
  ];

  for (const item of allItems) {
    await prisma.sidebarItem.create({
      data: item,
    });
  }

  // 5. Incidents
  let company = await prisma.company.findFirst({
    where: { name: 'SIGMA' },
  });

  if (!company) {
    company = await prisma.company.create({
      data: {
        name: 'SIGMA',
        city: 'São Paulo',
      },
    });
  }

  await prisma.incident.create({
    data: {
      title: 'Pontos Identificados sumiu, restore',
      description: 'Ocorreu uma perda de dados nos pontos identificados durante a última auditoria. Necessário restauração imediata.',
      status: 'aberto',
      companyId: company.id
    }
  });

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
