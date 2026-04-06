import React from 'react';
import { 
  Diagnosis, 
  Challenge, 
  DashboardBSC, 
  GovernanceCOBIT, 
  ServiceITIL, 
  Timeline90Days, 
  PDCACycle, 
  GanttRoadmap, 
  RootCauseAnalysis, 
  ComplianceRisk, 
  AgileOps, 
  RoadmapGanttPDCA,
  EisenhowerMatrix,
  RicePrioritization
} from './index';

export const PrintView = React.forwardRef<HTMLDivElement>((_, ref) => {
  const noop = () => {};

  return (
    <div 
      ref={ref} 
      className="w-[1200px] p-0 m-0 space-y-0"
      style={{ 
        fontFamily: 'Inter, sans-serif',
        backgroundColor: 'var(--theme-bg)',
        color: 'var(--theme-text)'
      }}
    >
      {/* Cabeçalho Fixo (Visível em cada seção no PDF) */}
      <div 
        style={{ backgroundColor: 'var(--theme-sidebar)' }}
        className="sticky top-0 text-white px-12 py-4 flex justify-between items-center z-50 shadow-lg"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
            <span 
              style={{ color: 'var(--theme-sidebar)' }}
              className="font-black text-xs"
            >
              GT
            </span>
          </div>
          <h1 className="text-sm font-bold tracking-widest uppercase">Plano Estratégico de Governança de TI 2026</h1>
        </div>
        <div className="text-[10px] uppercase tracking-[0.2em] opacity-60">
          Confidencial • Estratégia Corporativa
        </div>
      </div>

      {/* Capa Profissional */}
      <div className="h-[1000px] flex flex-col items-center justify-center text-center relative overflow-hidden">
        <div 
          style={{ background: 'linear-gradient(to right, var(--theme-primary), #10b981, #1e3a8a)' }}
          className="absolute top-0 left-0 w-full h-2" 
        />
        <div 
          style={{ backgroundColor: 'var(--theme-primary)' }}
          className="w-24 h-1 mb-12" 
        />
        <h1 className="text-7xl font-black tracking-tighter italic serif mb-6 leading-[0.9]">
          PLANO ESTRATÉGICO DE<br />
          <span style={{ color: 'var(--theme-primary)' }}>GOVERNANÇA DE TI</span><br />
          PARA 2026
        </h1>
        <p className="text-2xl uppercase tracking-[0.4em] font-light mb-24 opacity-60">
          Transformação Digital & Excelência Operacional
        </p>
        
        <div className="grid grid-cols-3 gap-12 w-full max-w-4xl px-12 text-left border-t border-black/5 pt-12">
          <div>
            <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-2">Preparado para</p>
            <p className="text-sm font-bold italic serif">Conselho de Administração</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-2">Data de Emissão</p>
            <p className="text-sm font-bold italic serif">20 de Março de 2026</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-2">Versão do Plano</p>
            <p className="text-sm font-bold italic serif">v1.0 Final Release</p>
          </div>
        </div>

        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 opacity-10">
          <div className="w-64 h-64 border-8 border-blue-900 rounded-full flex items-center justify-center">
            <div className="w-48 h-48 border-4 border-blue-900 rounded-full" />
          </div>
        </div>
      </div>

      {/* Seções Sequenciais - Full Width */}
      <div className="px-12 py-24 space-y-32">
        <section className="print-section-container">
          <header 
            style={{ borderLeftColor: 'var(--theme-primary)' }}
            className="mb-16 border-l-8 pl-8"
          >
            <span 
              style={{ color: 'var(--theme-primary)' }}
              className="text-sm font-bold uppercase tracking-[0.3em]"
            >
              Seção 01
            </span>
            <h2 className="text-5xl font-bold italic serif tracking-tight mt-2">O Desafio Estratégico</h2>
            <p className="text-xl opacity-60 mt-4 max-w-3xl leading-relaxed">
              Análise dos problemas críticos identificados na operação de teleatendimento e os objetivos fundamentais para a recuperação da eficiência.
            </p>
          </header>
          <Challenge onNext={noop} />
        </section>

        <section className="print-section-container">
          <header className="mb-16 border-l-8 border-emerald-600 pl-8">
            <span className="text-sm font-bold text-emerald-600 uppercase tracking-[0.3em]">Seção 02</span>
            <h2 className="text-5xl font-bold italic serif tracking-tight mt-2">Diagnóstico de Maturidade</h2>
            <p className="text-xl text-zinc-500 mt-4 max-w-3xl leading-relaxed">
              Mapeamento detalhado dos gaps tecnológicos, operacionais e de processos que impedem o crescimento sustentável.
            </p>
          </header>
          <Diagnosis onNext={noop} />
        </section>

        <section className="print-section-container">
          <header className="mb-16 border-l-8 border-blue-900 pl-8">
            <span className="text-sm font-bold text-blue-900 uppercase tracking-[0.3em]">Seção 03</span>
            <h2 className="text-5xl font-bold italic serif tracking-tight mt-2">Dashboard Executivo (BSC)</h2>
            <p className="text-xl text-zinc-500 mt-4 max-w-3xl leading-relaxed">
              Balanced Scorecard: Métricas de SLA (98%), Uptime (99.99%) e CSAT (4.95) alinhadas ao ROI do negócio.
            </p>
          </header>
          <DashboardBSC onNext={noop} />
        </section>

        <section className="print-section-container">
          <header className="mb-16 border-l-8 border-blue-600 pl-8">
            <span className="text-sm font-bold text-blue-600 uppercase tracking-[0.3em]">Seção 04</span>
            <h2 className="text-5xl font-bold italic serif tracking-tight mt-2">Metodologia PDCA</h2>
            <p className="text-xl text-zinc-500 mt-4 max-w-3xl leading-relaxed">
              Ciclo de melhoria contínua para garantir que as correções sejam sustentadas e evoluam ao longo do tempo.
            </p>
          </header>
          <PDCACycle onNext={noop} />
        </section>

        <section className="print-section-container">
          <header className="mb-16 border-l-8 border-emerald-500 pl-8">
            <span className="text-sm font-bold text-emerald-500 uppercase tracking-[0.3em]">Seção 05</span>
            <h2 className="text-5xl font-bold italic serif tracking-tight mt-2">Roadmap de Execução (90 Dias)</h2>
            <p className="text-xl text-zinc-500 mt-4 max-w-3xl leading-relaxed">
              Cronograma tático detalhado para as fases de Planejamento, Execução, Verificação e Ajuste.
            </p>
          </header>
          <RoadmapGanttPDCA onNext={noop} />
        </section>

        <section className="print-section-container">
          <header className="mb-16 border-l-8 border-blue-900 pl-8">
            <span className="text-sm font-bold text-blue-900 uppercase tracking-[0.3em]">Seção 06</span>
            <h2 className="text-5xl font-bold italic serif tracking-tight mt-2">Governança COBIT & RACI</h2>
            <p className="text-xl text-zinc-500 mt-4 max-w-3xl leading-relaxed">
              Definição de papéis e responsabilidades através da Matriz RACI e estruturação do Comitê de TI.
            </p>
          </header>
          <GovernanceCOBIT onNext={noop} />
        </section>

        <section className="print-section-container">
          <header className="mb-16 border-l-8 border-red-600 pl-8">
            <span className="text-sm font-bold text-red-600 uppercase tracking-[0.3em]">Seção 07</span>
            <h2 className="text-5xl font-bold italic serif tracking-tight mt-2">Compliance & Riscos ISO 31000</h2>
            <p className="text-xl text-zinc-500 mt-4 max-w-3xl leading-relaxed">
              Gestão de riscos bancários e conformidade com ISO 27001 para proteção de dados sensíveis.
            </p>
          </header>
          <ComplianceRisk onNext={noop} />
        </section>

        <section className="print-section-container">
          <header className="mb-16 border-l-8 border-blue-600 pl-8">
            <span className="text-sm font-bold text-blue-600 uppercase tracking-[0.3em]">Seção 08</span>
            <h2 className="text-5xl font-bold italic serif tracking-tight mt-2">Gestão de Serviços ITIL</h2>
            <p className="text-xl text-zinc-500 mt-4 max-w-3xl leading-relaxed">
              Padronização da entrega de serviços de TI para garantir estabilidade e previsibilidade operacional.
            </p>
          </header>
          <ServiceITIL onNext={noop} />
        </section>

        <section className="print-section-container">
          <header className="mb-16 border-l-8 border-emerald-600 pl-8">
            <span className="text-sm font-bold text-emerald-600 uppercase tracking-[0.3em]">Seção 09</span>
            <h2 className="text-5xl font-bold italic serif tracking-tight mt-2">Análise de Causa Raiz (RCA)</h2>
            <p className="text-xl text-zinc-500 mt-4 max-w-3xl leading-relaxed">
              Eliminação definitiva de incidentes recorrentes através de análise profunda e planos de ação corretivos.
            </p>
          </header>
          <RootCauseAnalysis onNext={noop} />
        </section>

        <section className="print-section-container">
          <header className="mb-16 border-l-8 border-blue-500 pl-8">
            <span className="text-sm font-bold text-blue-500 uppercase tracking-[0.3em]">Seção 10</span>
            <h2 className="text-5xl font-bold italic serif tracking-tight mt-2">Matriz Eisenhower</h2>
            <p className="text-xl text-zinc-500 mt-4 max-w-3xl leading-relaxed">
              Priorização estratégica de tarefas por importância e urgência para proteger o tempo da equipe.
            </p>
          </header>
          <EisenhowerMatrix />
        </section>

        <section className="print-section-container">
          <header className="mb-16 border-l-8 border-amber-600 pl-8">
            <span className="text-sm font-bold text-amber-600 uppercase tracking-[0.3em]">Seção 11</span>
            <h2 className="text-5xl font-bold italic serif tracking-tight mt-2">Priorização RICE</h2>
            <p className="text-xl text-zinc-500 mt-4 max-w-3xl leading-relaxed">
              Modelo matemático de pontuação para iniciativas de TI, focando no valor esperado e esforço.
            </p>
          </header>
          <RicePrioritization />
        </section>

        <section className="print-section-container">
          <header className="mb-16 border-l-8 border-blue-900 pl-8">
            <span className="text-sm font-bold text-blue-900 uppercase tracking-[0.3em]">Seção 12</span>
            <h2 className="text-5xl font-bold italic serif tracking-tight mt-2">Operação Ágil & Sprints</h2>
            <p className="text-xl text-zinc-500 mt-4 max-w-3xl leading-relaxed">
              Metodologia ágil aplicada à infraestrutura e governança para acelerar entregas de valor ao negócio.
            </p>
          </header>
          <AgileOps onNext={noop} />
        </section>

        <section className="print-section-container">
          <header className="mb-16 border-l-8 border-blue-600 pl-8">
            <span className="text-sm font-bold text-blue-600 uppercase tracking-[0.3em]">Seção 13</span>
            <h2 className="text-5xl font-bold italic serif tracking-tight mt-2">Roadmap Estratégico Final</h2>
            <p className="text-xl text-zinc-500 mt-4 max-w-3xl leading-relaxed">
              Visão consolidada de todos os marcos e entregáveis do projeto para o ano de 2026.
            </p>
          </header>
          <GanttRoadmap onNext={noop} />
        </section>

        {/* Conclusão */}
        <div className="pt-32 border-t-4 border-blue-900 text-center pb-32">
          <h3 className="text-4xl font-bold italic serif mb-8">Conclusão e Próximos Passos</h3>
          <p className="text-xl text-zinc-500 max-w-3xl mx-auto leading-relaxed mb-16">
            A implementação deste plano estratégico é o primeiro passo para elevar a TI de um centro de custo a um parceiro estratégico do negócio. Com foco em governança, segurança e agilidade, garantiremos a resiliência operacional necessária para os desafios futuros.
          </p>
          
          <div className="grid grid-cols-2 gap-24 max-w-4xl mx-auto mt-24">
            <div className="flex flex-col items-center">
              <div className="w-full h-px bg-black/20 mb-4" />
              <span className="text-xs font-bold uppercase tracking-widest opacity-60">Diretoria de Tecnologia (CTO)</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-full h-px bg-black/20 mb-4" />
              <span className="text-xs font-bold uppercase tracking-widest opacity-60">Governança & Compliance</span>
            </div>
          </div>

          <div className="mt-32 opacity-20">
            <p className="text-[10px] uppercase tracking-[0.5em]">Gerado automaticamente pelo Sistema de Governança SIGMA</p>
          </div>
        </div>
      </div>
    </div>
  );
});

PrintView.displayName = 'PrintView';
