import { 
  LayoutDashboard, 
  ShieldCheck, 
  Settings, 
  Calendar, 
  Activity,
  Lock,
  RefreshCw,
  Zap,
  Search,
  Target,
  Mic,
  LayoutGrid,
  BarChartHorizontal
} from 'lucide-react';

export const MENU_ITEMS = [
  { id: 'challenge', label: 'O Desafio', icon: Target, info: "Contexto e objetivos estratégicos do projeto." },
  { id: 'diagnosis', label: 'Diagnóstico', icon: Activity, info: "Análise do estado atual da TI e identificação de gaps." },
  { id: 'rca', label: 'RCA (Causa Raiz)', icon: Search, info: "Análise de problemas e definição de planos de ação." },
  { id: 'bsc', label: 'Dashboard Executivo', icon: LayoutDashboard, info: "Visão estratégica baseada no Balanced Scorecard." },
  { id: 'cobit', label: 'COBIT & Governança', icon: ShieldCheck, info: "Framework de governança e gestão de TI." },
  { id: 'compliance', label: 'ISO 27001 / 31000', icon: Lock, info: "Gestão de segurança e riscos (Compliance)." },
  { id: 'itil', label: 'Gestão ITIL', icon: Settings, info: "Melhores práticas para gestão de serviços de TI." },
  { id: 'eisenhower', label: 'Matriz Eisenhower', icon: LayoutGrid, info: "Priorização de tarefas por importância e urgência." },
  { id: 'rice', label: 'Priorização RICE', icon: BarChartHorizontal, info: "Modelo de pontuação para priorização de iniciativas." },
  { id: 'agile', label: 'Operação Ágil', icon: Zap, info: "Gestão tática de entregas e sprints." },
  { id: 'pdca', label: 'Ciclo PDCA', icon: RefreshCw, info: "Metodologia de melhoria contínua de processos." },
  { id: 'gantt-pdca', label: 'Roadmap PDCA', icon: RefreshCw, info: "Cronograma detalhado das fases do PDCA." },
  { id: 'gantt', label: 'Roadmap & Sprints', icon: Calendar, info: "Cronograma de projetos e marcos estratégicos." },
];

export const TRANSITIONS: Record<string, { nextId: string; reason: string; importance: string }> = {
  'challenge': { 
    nextId: 'diagnosis', 
    reason: 'O diagnóstico revela os gaps reais por trás dos desafios estratégicos.',
    importance: 'Sem diagnóstico, as ações são baseadas em suposições, não em fatos.'
  },
  'diagnosis': { 
    nextId: 'rca', 
    reason: 'Com os gaps mapeados, precisamos entender a causa raiz dos problemas recorrentes.',
    importance: 'O RCA evita que fiquemos apenas "apagando incêndios" e ataca a origem do caos.'
  },
  'rca': { 
    nextId: 'bsc', 
    reason: 'Entendendo a causa, definimos os indicadores de sucesso para medir a recuperação.',
    importance: 'O BSC traduz a estratégia em números acompanháveis pela diretoria.'
  },
  'bsc': { 
    nextId: 'cobit', 
    reason: 'Para atingir as metas do BSC, precisamos de um modelo de governança sólido.',
    importance: 'O COBIT garante que a TI esteja entregando o que o negócio realmente precisa.'
  },
  'cobit': { 
    nextId: 'compliance', 
    reason: 'Governança sem segurança é vulnerabilidade; vamos ao compliance ISO 27001.',
    importance: 'Protege os ativos de informação e garante a continuidade do negócio bancário.'
  },
  'compliance': { 
    nextId: 'itil', 
    reason: 'Com riscos mitigados, focamos na excelência da entrega de serviços no dia a dia.',
    importance: 'ITIL garante estabilidade e previsibilidade na operação de teleatendimento.'
  },
  'itil': { 
    nextId: 'eisenhower', 
    reason: 'Com os serviços padronizados, precisamos priorizar o que resolver primeiro.',
    importance: 'A Matriz Eisenhower separa o que é urgente do que é realmente importante.'
  },
  'eisenhower': { 
    nextId: 'rice', 
    reason: 'Com as prioridades macro definidas, usamos o RICE para pontuar iniciativas específicas.',
    importance: 'O RICE traz objetividade matemática para a escolha de projetos de TI.'
  },
  'rice': { 
    nextId: 'agile', 
    reason: 'Com as iniciativas priorizadas, entramos no ciclo de execução ágil.',
    importance: 'Transforma a estratégia priorizada em entregas quinzenais de valor.'
  },
  'agile': { 
    nextId: 'pdca', 
    reason: 'A agilidade operacional deve ser alimentada por um ciclo de melhoria contínua.',
    importance: 'Garante que a operação não estagne e aprenda com cada ciclo de entrega.'
  },
  'pdca': { 
    nextId: 'gantt-pdca', 
    reason: 'O ciclo de melhoria precisa de um cronograma claro para execução das fases.',
    importance: 'Dá visibilidade temporal às ações de planejamento, execução e checagem.'
  },
  'gantt-pdca': { 
    nextId: 'gantt', 
    reason: 'A melhoria contínua se materializa no roadmap de longo prazo da TI.',
    importance: 'Dá previsibilidade de longo prazo para os investimentos em tecnologia.'
  },
  'gantt': { 
    nextId: 'challenge', 
    reason: 'Com todo o plano estruturado, revisitamos o desafio para garantir o alinhamento contínuo.',
    importance: 'A governança é um ciclo vivo; o que era desafio ontem pode ser base para o amanhã.'
  },
};
