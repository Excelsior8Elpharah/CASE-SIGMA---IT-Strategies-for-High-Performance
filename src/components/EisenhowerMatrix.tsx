import React from 'react';
import { motion } from 'motion/react';
import { 
  AlertCircle, 
  Calendar, 
  Users, 
  Trash2, 
  Info,
  ArrowRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { InfoTooltip } from './InfoTooltip';
import { Modal } from './Modal';

interface EisenhowerMatrixProps {
  onNext?: (tab: string) => void;
}

export function EisenhowerMatrix({ onNext }: EisenhowerMatrixProps) {
  const [selectedQuadrant, setSelectedQuadrant] = React.useState<any>(null);

  const quadrants = [
    {
      id: 'q1',
      title: 'Urgente & Importante',
      subtitle: 'Fazer Imediatamente',
      icon: AlertCircle,
      color: 'bg-red-500',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-100',
      textColor: 'text-red-700',
      tasks: [
        'Crise de Segurança (Vazamento)',
        'Queda do PABX Principal',
        'Prazo Final Auditoria BACEN'
      ],
      description: 'Problemas críticos que exigem atenção imediata para evitar danos graves ao negócio.'
    },
    {
      id: 'q2',
      title: 'Não Urgente & Importante',
      subtitle: 'Agendar / Planejar',
      icon: Calendar,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-100',
      textColor: 'text-blue-700',
      tasks: [
        'Planejamento Estratégico 2027',
        'Treinamento da Equipe em ITIL',
        'Otimização de Infraestrutura Cloud'
      ],
      description: 'Atividades que geram valor a longo prazo e previnem crises futuras. É onde a governança deve focar.'
    },
    {
      id: 'q3',
      title: 'Urgente & Não Importante',
      subtitle: 'Delegar',
      icon: Users,
      color: 'bg-amber-500',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-100',
      textColor: 'text-amber-700',
      tasks: [
        'Algumas Reuniões de Rotina',
        'Relatórios de Baixo Impacto',
        'Interrupções de Suporte Nível 1'
      ],
      description: 'Tarefas que parecem urgentes mas não contribuem para os objetivos estratégicos. Devem ser delegadas ou automatizadas.'
    },
    {
      id: 'q4',
      title: 'Não Urgente & Não Importante',
      subtitle: 'Eliminar',
      icon: Trash2,
      color: 'bg-zinc-500',
      bgColor: 'bg-zinc-50',
      borderColor: 'border-zinc-100',
      textColor: 'text-zinc-700',
      tasks: [
        'Navegação Irrelevante',
        'Processos Burocráticos Obsoletos',
        'Excesso de E-mails Informativos'
      ],
      description: 'Distrações e desperdícios que consomem tempo sem gerar qualquer valor. Devem ser removidos do fluxo de trabalho.'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="border-b border-black/10 pb-6">
        <div className="flex items-center gap-2">
          <h2 className="text-3xl font-light tracking-tight italic serif">Matriz Eisenhower</h2>
          <InfoTooltip content="Ferramenta de priorização que organiza tarefas por importância e urgência, ajudando a focar no que realmente move o negócio." />
        </div>
        <p className="text-muted-foreground mt-2">Protegendo o que é importante para evitar a gestão por crise.</p>
      </div>

      {/* Justificativa Conceitual */}
      <div className="bg-zinc-100 border border-black/5 p-8 rounded-3xl shadow-sm">
        <h3 className="text-lg font-bold italic serif text-black/80 mb-4">Justificativa Conceitual: Por que Matriz Eisenhower?</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          A <strong>Matriz Eisenhower</strong> é essencial para a saúde operacional de uma TI bancária. O setor é naturalmente reativo devido à criticidade dos sistemas, o que frequentemente empurra a equipe para o "Quadrante 1" (Urgente e Importante). A justificativa para esta ferramenta é forçar a liderança a proteger o <strong>Quadrante 2 (Não Urgente, mas Importante)</strong>, onde reside o planejamento, a prevenção de riscos e a inovação. Sem essa distinção clara, a governança se torna meramente reativa, impedindo a evolução tecnológica e aumentando a dívida técnica.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        {/* Axis Labels */}
        <div className="absolute -left-12 top-1/2 -translate-y-1/2 hidden xl:block">
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-20 -rotate-90 origin-center whitespace-nowrap">Importância</p>
        </div>
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 hidden xl:block">
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-20 whitespace-nowrap">Urgência</p>
        </div>

        {quadrants.map((q, i) => (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "p-8 rounded-[2rem] border-2 flex flex-col h-full transition-all duration-300 hover:shadow-xl",
              q.bgColor,
              q.borderColor
            )}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg", q.color)}>
                  <q.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className={cn("text-lg font-bold italic serif leading-tight", q.textColor)}>{q.title}</h3>
                  <p className="text-[10px] uppercase tracking-widest opacity-60 font-bold">{q.subtitle}</p>
                </div>
              </div>
              <InfoTooltip content={q.description} />
            </div>

            <div className="flex-1 space-y-3">
              {q.tasks.map((task, j) => (
                <div key={j} className="flex items-center gap-3 bg-white/50 p-3 rounded-xl border border-black/5">
                  <div className={cn("w-1.5 h-1.5 rounded-full", q.color)} />
                  <span className="text-sm font-medium opacity-80">{task}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-black/5 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-2">Valor Estratégico</p>
                <p className="text-xs leading-relaxed opacity-60 italic">
                  {q.id === 'q1' && "Gestão de Crise: Atuar para estabilizar."}
                  {q.id === 'q2' && "Gestão de Valor: Onde a evolução acontece."}
                  {q.id === 'q3' && "Gestão de Eficiência: Reduzir interrupções."}
                  {q.id === 'q4' && "Gestão de Desperdício: Limpar o backlog."}
                </p>
              </div>
              <button
                onClick={() => setSelectedQuadrant(q)}
                className="p-2 hover:bg-black/5 rounded-full transition-colors group/btn"
              >
                <ArrowRight className="w-4 h-4 opacity-40 group-hover/btn:opacity-100 group-hover/btn:translate-x-1 transition-all" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <Modal
        isOpen={!!selectedQuadrant}
        onClose={() => setSelectedQuadrant(null)}
        title={selectedQuadrant?.title || ''}
      >
        {selectedQuadrant && (
          <div className="space-y-8">
            <div className="flex items-center gap-4 p-6 rounded-3xl bg-black/5">
              <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-xl", selectedQuadrant.color)}>
                <selectedQuadrant.icon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest opacity-40 font-bold mb-1">{selectedQuadrant.subtitle}</p>
                <h4 className="text-2xl font-bold italic serif">Ação Recomendada</h4>
              </div>
            </div>

            <div className="space-y-4">
              <h5 className="text-sm font-bold uppercase tracking-widest opacity-40">Descrição Detalhada</h5>
              <p className="text-muted-foreground leading-relaxed">
                {selectedQuadrant.description}
              </p>
            </div>

            <div className="space-y-4">
              <h5 className="text-sm font-bold uppercase tracking-widest opacity-40">Exemplos de Tarefas</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedQuadrant.tasks.map((task: string, i: number) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-2xl border border-black/5 bg-white shadow-sm">
                    <div className={cn("w-2 h-2 rounded-full", selectedQuadrant.color)} />
                    <span className="text-sm font-medium">{task}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-blue-50 border border-blue-100">
              <h5 className="text-sm font-bold text-blue-900 mb-2">Impacto na Governança</h5>
              <p className="text-sm text-blue-800/70 leading-relaxed italic">
                {selectedQuadrant.id === 'q1' && "O foco aqui deve ser a resolução rápida e a análise posterior para evitar que o problema se torne recorrente."}
                {selectedQuadrant.id === 'q2' && "Este é o quadrante da governança proativa. Quanto mais tempo investimos aqui, menos tempo perdemos no Quadrante 1."}
                {selectedQuadrant.id === 'q3' && "Delegar estas tarefas libera a liderança de TI para focar em decisões que realmente impactam o ROI do banco."}
                {selectedQuadrant.id === 'q4' && "Eliminar o Quadrante 4 é essencial para reduzir o ruído operacional e focar na excelência da entrega."}
              </p>
            </div>
          </div>
        )}
      </Modal>

      <div 
        style={{ backgroundColor: 'var(--theme-sidebar)' }}
        className="text-white p-8 rounded-3xl mt-12"
      >
        <div className="flex items-center gap-3 mb-4">
          <Info className="w-5 h-5 text-white/60" />
          <h3 className="text-xl font-medium italic serif">Por que usar a Matriz?</h3>
        </div>
        <p className="text-white/60 text-sm leading-relaxed max-w-3xl">
          A Matriz Eisenhower força a equipe a proteger o que é importante, mesmo que ainda não seja urgente. Isso evita que a organização trabalhe muito e evolua pouco, garantindo que o tempo da TI seja investido em iniciativas que realmente transformam o negócio.
        </p>
      </div>
    </div>
  );
}
