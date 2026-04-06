import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, AlertCircle, CheckCircle2, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../lib/utils';

interface ComparisonItem {
  label: string;
  before: string;
  after: string;
  status: 'improvement' | 'neutral' | 'critical';
}

interface SectionComparison {
  title: string;
  description: string;
  items: ComparisonItem[];
}

const comparisons: Record<string, SectionComparison> = {
  diagnosis: {
    title: "Diagnóstico: Evolução da Maturidade",
    description: "Transformação do caos técnico em uma operação governada e estável.",
    items: [
      { label: "Latência de Sistemas", before: "Alta (Sistemas Legados)", after: "Otimizada (APIs Modernas)", status: 'improvement' },
      { label: "Cultura de TI", before: "Silos e Shadow IT", after: "Integrada e Colaborativa", status: 'improvement' },
      { label: "Gestão de Riscos", before: "Reativa e Inexistente", after: "Proativa (ISO 31000)", status: 'improvement' },
      { label: "Visibilidade", before: "Opaca (Sem Métricas)", after: "Total (Dashboards Real-time)", status: 'improvement' }
    ]
  },
  rca: {
    title: "RCA: De Apagar Incêndios à Prevenção",
    description: "Mudança de paradigma na resolução de problemas críticos.",
    items: [
      { label: "Recorrência de Erros", before: "Alta (Mesmas falhas)", after: "Zero (Causa Raiz Eliminada)", status: 'improvement' },
      { label: "Análise de Problemas", before: "Superficial / Ad-hoc", after: "Sistemática (5 Porquês)", status: 'improvement' },
      { label: "Gestão de Mudanças", before: "Sem Governança", after: "Processo ITIL Consolidado", status: 'improvement' },
      { label: "Tempo de Resolução", before: "Indeterminado", after: "Previsível e Reduzido", status: 'improvement' }
    ]
  },
  bsc: {
    title: "BSC: Impacto nos Resultados de Negócio",
    description: "Evolução dos indicadores estratégicos após 90 dias.",
    items: [
      { label: "SLA de Atendimento", before: "72% (Crítico)", after: "98% (Meta Atingida)", status: 'improvement' },
      { label: "Taxa de Abandono", before: "12%", after: "< 3%", status: 'improvement' },
      { label: "Uptime Infraestrutura", before: "94%", after: "99.9%", status: 'improvement' },
      { label: "ROI Automação", before: "Negativo (Manual)", after: "R$ 285k/mês economizados", status: 'improvement' }
    ]
  },
  agile: {
    title: "Agile Ops: Eficiência e Velocidade",
    description: "Aumento da capacidade de entrega e previsibilidade.",
    items: [
      { label: "Velocidade (Sprint)", before: "15 Story Points", after: "45 Story Points", status: 'improvement' },
      { label: "Cycle Time", before: "10 Dias", after: "3.2 Dias", status: 'improvement' },
      { label: "Carga do Time", before: "Sobrecarga Constante", after: "Balanceada e Sustentável", status: 'improvement' },
      { label: "Dívida Técnica", before: "Crescente (45%)", after: "Controlada (12%)", status: 'improvement' }
    ]
  },
  compliance: {
    title: "Compliance: Segurança e Conformidade",
    description: "Mitigação de riscos jurídicos e regulatórios.",
    items: [
      { label: "ISO 27001", before: "Não Aplicado", after: "100% Implementado", status: 'improvement' },
      { label: "LGPD / BACEN", before: "Vulnerável (PII Exposta)", after: "Conforme (Criptografia)", status: 'improvement' },
      { label: "Acessos IAM", before: "Descontrolados", after: "Privilégio Mínimo", status: 'improvement' },
      { label: "Auditoria", before: "Falha / Inexistente", after: "Contínua e Automatizada", status: 'improvement' }
    ]
  },
  pdca: {
    title: "PDCA: Melhoria Contínua como Motor",
    description: "Institucionalização da cultura de excelência operacional.",
    items: [
      { label: "Processos", before: "Ad-hoc / Informais", after: "Padronizados e Medidos", status: 'improvement' },
      { label: "Melhoria", before: "Eventual", after: "Contínua (Ciclos Trimestrais)", status: 'improvement' },
      { label: "Standardização", before: "Inexistente", after: "Base de Conhecimento Ativa", status: 'improvement' },
      { label: "Feedback Loop", before: "Quebrado", after: "Integrado ao Board", status: 'improvement' }
    ]
  },
  rice: {
    title: "RICE: Inteligência na Priorização",
    description: "Alocação de recursos onde o valor é máximo.",
    items: [
      { label: "Decisões", before: "Baseadas em Opinião", after: "Baseadas em Dados (Score)", status: 'improvement' },
      { label: "Desperdício", before: "Alto (Projetos Irrelevantes)", after: "Mínimo (Foco em Impacto)", status: 'improvement' },
      { label: "Alinhamento", before: "Técnico vs Negócio", after: "Totalmente Sincronizado", status: 'improvement' },
      { label: "Transparência", before: "Baixa (Black Box)", after: "Total (Ranking Público)", status: 'improvement' }
    ]
  },
  challenge: {
    title: "Cenário Geral: Transformação Digital",
    description: "O antes e depois da operação de teleatendimento bancário.",
    items: [
      { label: "Estabilidade Operacional", before: "Caótica (Quedas diárias)", after: "Resiliente (Alta Disp.)", status: 'improvement' },
      { label: "Custo Operacional", before: "Elevado e Ineficiente", after: "Otimizado (-20%)", status: 'improvement' },
      { label: "Satisfação Cliente", before: "Baixa (Reclamações)", after: "Alta (NPS 85+)", status: 'improvement' },
      { label: "Valor de Mercado", before: "Risco de Descredenciamento", after: "Referência em Eficiência", status: 'improvement' }
    ]
  }
};

interface BeforeAfterComparisonProps {
  section: string;
  isOpen: boolean;
  onClose: () => void;
}

export function BeforeAfterComparison({ section, isOpen, onClose }: BeforeAfterComparisonProps) {
  const data = comparisons[section] || comparisons.challenge;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl overflow-hidden border border-black/5"
          >
            <div className="p-8 border-b border-black/5 flex items-center justify-between bg-zinc-50">
              <div>
                <h3 className="text-2xl font-bold italic serif text-black">{data.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{data.description}</p>
              </div>
              <button 
                onClick={onClose}
                className="p-3 hover:bg-black/5 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 bg-white">
              {/* Before Column */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                    <AlertCircle className="w-6 h-6 text-red-500" />
                  </div>
                  <h4 className="text-lg font-bold uppercase tracking-widest text-red-600">Cenário Inicial (Antes)</h4>
                </div>
                <div className="space-y-4">
                  {data.items.map((item, i) => (
                    <div key={i} className="p-5 rounded-2xl bg-red-50/30 border border-red-100/50">
                      <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-1">{item.label}</p>
                      <p className="text-sm font-medium text-red-900">{item.before}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* After Column */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  </div>
                  <h4 className="text-lg font-bold uppercase tracking-widest text-green-600">Cenário Atual (Depois)</h4>
                </div>
                <div className="space-y-4">
                  {data.items.map((item, i) => (
                    <div key={i} className="p-5 rounded-2xl bg-green-50/30 border border-green-100/50 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                        <TrendingUp className="w-8 h-8 text-green-600" />
                      </div>
                      <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-1">{item.label}</p>
                      <p className="text-sm font-bold text-green-900">{item.after}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-8 bg-zinc-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/20">
                  <TrendingUp className="w-6 h-6 text-black" />
                </div>
                <div>
                  <p className="text-sm font-bold italic serif">Resultado Consolidado</p>
                  <p className="text-xs text-white/50">Melhoria média de 65% nos indicadores de performance.</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="px-8 py-3 bg-white text-black rounded-full text-sm font-bold hover:bg-zinc-200 transition-colors"
              >
                Entendido
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
