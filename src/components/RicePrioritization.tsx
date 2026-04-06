import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Zap, 
  ShieldCheck, 
  Clock, 
  Calculator,
  Info,
  ArrowRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { InfoTooltip } from './InfoTooltip';
import { Modal } from './Modal';
import { AIAdvisor } from './AIAdvisor';
import { BeforeAfterComparison } from './BeforeAfterComparison';
import { Sparkles } from 'lucide-react';

interface RicePrioritizationProps {
  onNext?: (tab: string) => void;
}

export function RicePrioritization({ onNext }: RicePrioritizationProps) {
  const [selectedInitiative, setSelectedInitiative] = React.useState<any>(null);
  const [isComparisonOpen, setIsComparisonOpen] = React.useState(false);

  const initiatives = [
    {
      name: "Automação de Reset de Senhas (RPA)",
      reach: 1000,
      impact: 3,
      confidence: 1,
      effort: 1,
      score: 3000,
      description: "Redução drástica no volume de chamados básicos e aumento da produtividade do Service Desk."
    },
    {
      name: "Otimização PABX/IP & SD-WAN",
      reach: 1000,
      impact: 3,
      confidence: 0.9,
      effort: 4,
      score: 675,
      description: "Garantia de uptime e qualidade de voz para 100% das operações de teleatendimento."
    },
    {
      name: "Bot FGTS & Fluxo de Saque",
      reach: 800,
      impact: 3,
      confidence: 0.8,
      effort: 3,
      score: 640,
      description: "Melhoria no NPS e redução do TMA através de autoatendimento inteligente para clientes."
    },
    {
      name: "Gestão de Problemas (ITIL)",
      reach: 500,
      impact: 2,
      confidence: 0.9,
      effort: 2,
      score: 450,
      description: "Identificação e eliminação definitiva das causas raiz dos incidentes recorrentes de integração."
    },
    {
      name: "Auditoria de Acessos & IAM (ISO 27001)",
      reach: 100,
      impact: 3,
      confidence: 1,
      effort: 2,
      score: 150,
      description: "Conformidade crítica com normas de segurança e revogação imediata de acessos indevidos."
    },
    {
      name: "Criptografia de Dados (LGPD)",
      reach: 100,
      impact: 3,
      confidence: 0.9,
      effort: 3,
      score: 90,
      description: "Proteção de dados sensíveis e mitigação de riscos jurídicos e multas do BACEN/LGPD."
    }
  ];

  const metrics = [
    { id: 'R', label: 'Reach (Alcance)', icon: Users, color: 'text-blue-600', desc: 'Quantas pessoas serão impactadas?' },
    { id: 'I', label: 'Impact (Impacto)', icon: Zap, color: 'text-amber-600', desc: 'Qual o valor gerado para o negócio?' },
    { id: 'C', label: 'Confidence (Confiança)', icon: ShieldCheck, color: 'text-green-600', desc: 'Qual a certeza sobre as estimativas?' },
    { id: 'E', label: 'Effort (Esforço)', icon: Clock, color: 'text-red-600', desc: 'Quanto tempo/recurso será necessário?' }
  ];

  return (
    <div className="space-y-12">
      <div className="border-b border-black/10 pb-6">
        <div className="flex items-center gap-2">
          <h2 className="text-3xl font-light tracking-tight italic serif">Priorização RICE</h2>
          <InfoTooltip content="Modelo de pontuação que traz objetividade matemática para a priorização de iniciativas de TI, focando no valor esperado." />
        </div>
        <p className="text-muted-foreground mt-2">Decisões baseadas em valor, não em opiniões.</p>
      </div>

      {/* Justificativa Conceitual */}
      <div className="bg-zinc-100 border border-black/5 p-8 rounded-3xl shadow-sm">
        <h3 className="text-lg font-bold italic serif text-black/80 mb-4">Justificativa Conceitual: Por que RICE?</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          O framework <strong>RICE (Reach, Impact, Confidence, Effort)</strong> é utilizado para eliminar o viés cognitivo e a "política do grito" na priorização de projetos. Em ambientes com recursos escassos e alta demanda, como a TI bancária, é vital que a escolha de <em>onde</em> investir o tempo da equipe seja baseada em dados. O RICE permite comparar iniciativas heterogêneas (ex: uma automação técnica vs. uma melhoria de UX) sob a mesma régua de valor, garantindo que o <strong>ROI (Retorno sobre Investimento)</strong> seja maximizado.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border border-black/5 p-6 rounded-2xl shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center bg-black/5", m.color)}>
                <m.icon className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest opacity-40">{m.label}</span>
            </div>
            <p className="text-xs leading-relaxed opacity-60">{m.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="bg-white border border-black/5 rounded-3xl shadow-sm overflow-hidden">
        <div className="p-8 border-b border-black/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calculator className="w-6 h-6 opacity-40" />
            <h3 className="text-xl font-medium italic serif">Ranking de Iniciativas</h3>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest opacity-40">
            Fórmula: (R × I × C) / E = Score
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-black/[0.02] border-b border-black/5">
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest opacity-40 font-bold">Iniciativa</th>
                <th className="px-4 py-4 text-[10px] uppercase tracking-widest opacity-40 font-bold text-center">R</th>
                <th className="px-4 py-4 text-[10px] uppercase tracking-widest opacity-40 font-bold text-center">I</th>
                <th className="px-4 py-4 text-[10px] uppercase tracking-widest opacity-40 font-bold text-center">C</th>
                <th className="px-4 py-4 text-[10px] uppercase tracking-widest opacity-40 font-bold text-center">E</th>
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest opacity-40 font-bold text-right">RICE Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {initiatives.map((item, i) => (
                <tr 
                  key={i} 
                  onClick={() => setSelectedInitiative(item)}
                  className="group hover:bg-black/[0.01] transition-colors cursor-pointer"
                >
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold mb-1">{item.name}</span>
                      <span className="text-[10px] opacity-40 max-w-xs">{item.description}</span>
                    </div>
                  </td>
                  <td className="px-4 py-6 text-xs font-mono text-center opacity-60">{item.reach}</td>
                  <td className="px-4 py-6 text-xs font-mono text-center opacity-60">{item.impact}x</td>
                  <td className="px-4 py-6 text-xs font-mono text-center opacity-60">{item.confidence * 100}%</td>
                  <td className="px-4 py-6 text-xs font-mono text-center opacity-60">{item.effort}m</td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <span 
                        style={{ color: 'var(--theme-primary)' }}
                        className="text-lg font-mono font-black"
                      >
                        {item.score}
                      </span>
                      <div 
                        style={{ backgroundColor: 'var(--theme-primary)' }}
                        className="w-1.5 h-1.5 rounded-full animate-pulse" 
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={!!selectedInitiative}
        onClose={() => setSelectedInitiative(null)}
        title="Detalhes da Priorização RICE"
      >
        {selectedInitiative && (
          <div className="space-y-8">
            <div className="p-6 rounded-3xl bg-black/5">
              <h4 className="text-2xl font-bold italic serif mb-2">{selectedInitiative.name}</h4>
              <p className="text-muted-foreground text-sm">{selectedInitiative.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl border border-black/5">
                <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-1">Reach (Alcance)</p>
                <p className="text-xl font-mono font-bold text-blue-600">{selectedInitiative.reach}</p>
                <p className="text-[10px] opacity-60 mt-1">Pessoas impactadas</p>
              </div>
              <div className="p-4 rounded-2xl border border-black/5">
                <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-1">Impact (Impacto)</p>
                <p className="text-xl font-mono font-bold text-amber-600">{selectedInitiative.impact}x</p>
                <p className="text-[10px] opacity-60 mt-1">Valor para o negócio</p>
              </div>
              <div className="p-4 rounded-2xl border border-black/5">
                <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-1">Confidence (Confiança)</p>
                <p className="text-xl font-mono font-bold text-green-600">{selectedInitiative.confidence * 100}%</p>
                <p className="text-[10px] opacity-60 mt-1">Certeza da estimativa</p>
              </div>
              <div className="p-4 rounded-2xl border border-black/5">
                <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-1">Effort (Esforço)</p>
                <p className="text-xl font-mono font-bold text-red-600">{selectedInitiative.effort}m</p>
                <p className="text-[10px] opacity-60 mt-1">Meses de trabalho</p>
              </div>
            </div>

            <div 
              style={{ backgroundColor: 'var(--theme-primary)' }}
              className="p-8 rounded-[2.5rem] text-white flex items-center justify-between"
            >
              <div>
                <p className="text-[10px] uppercase tracking-widest opacity-60 font-bold mb-1">Score Final RICE</p>
                <h5 className="text-4xl font-mono font-black">{selectedInitiative.score}</h5>
              </div>
              <Calculator className="w-12 h-12 opacity-20" />
            </div>

            <div className="p-6 rounded-3xl bg-blue-50 border border-blue-100">
              <h5 className="text-sm font-bold text-blue-900 mb-2">Justificativa Estratégica</h5>
              <p className="text-sm text-blue-800/70 leading-relaxed italic">
                {selectedInitiative.score > 500 
                  ? "Esta iniciativa possui um score altíssimo devido ao seu grande alcance e impacto, com esforço moderado. Deve ser tratada como prioridade máxima no próximo ciclo."
                  : "Iniciativa com score moderado. Embora importante, deve ser agendada após a conclusão das tarefas de maior impacto ou quando houver disponibilidade de recursos."}
              </p>
            </div>
          </div>
        )}
      </Modal>

      <div 
        style={{ backgroundColor: 'var(--theme-sidebar)' }}
        className="text-white p-8 rounded-3xl"
      >
        <div className="flex items-center gap-3 mb-4">
          <Info className="w-5 h-5 text-white/60" />
          <h3 className="text-xl font-medium italic serif">O Valor do RICE</h3>
        </div>
        <p className="text-white/60 text-sm leading-relaxed max-w-3xl">
          O modelo RICE reduz decisões baseadas em "opinião" e aumenta decisões baseadas em "valor esperado". Uma iniciativa que impacta muito, alcança muita gente e exige pouco esforço tende a vir antes, garantindo que os recursos limitados da TI sejam alocados onde geram o maior retorno estratégico.
        </p>
        <button 
          onClick={() => setIsComparisonOpen(true)}
          className="mt-6 w-full max-w-xs flex items-center justify-center gap-2 px-6 py-3 bg-white text-black rounded-2xl text-sm font-bold hover:bg-zinc-200 transition-all shadow-xl shadow-black/20 group"
        >
          <Sparkles className="w-4 h-4 text-amber-500 group-hover:scale-125 transition-transform" />
          Ver Antes e Depois
        </button>
      </div>
      <AIAdvisor dashboardData={{ initiatives }} />
      <BeforeAfterComparison 
        section="rice" 
        isOpen={isComparisonOpen} 
        onClose={() => setIsComparisonOpen(false)} 
      />
    </div>
  );
}
