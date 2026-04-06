import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Target, 
  Play, 
  CheckCircle2, 
  RotateCcw,
  ArrowRight,
  ClipboardList,
  User,
  Calendar,
  Plus,
  Pencil,
  Trash2,
  X,
  Save
} from 'lucide-react';
import { cn } from '../lib/utils';
import { InfoTooltip } from './InfoTooltip';
import { AIAdvisor } from './AIAdvisor';
import { BeforeAfterComparison } from './BeforeAfterComparison';
import { Sparkles } from 'lucide-react';

interface PDCACycleProps {
  onNext?: (tab: string) => void;
}

export function PDCACycle({ onNext }: PDCACycleProps) {
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [steps, setSteps] = useState([
    {
      id: 'P',
      title: 'Plan (Planejar)',
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
      desc: 'Definir objetivos, indicadores e processos necessários para entregar resultados.',
      items: ['Definição de KPIs Estratégicos', 'Mapeamento de Processos ITIL', 'Análise de Riscos ISO 31000'],
      info: "Fase de planejamento estratégico e definição de metas claras."
    },
    {
      id: 'D',
      title: 'Do (Executar)',
      color: 'bg-amber-500',
      textColor: 'text-amber-600',
      desc: 'Implementar os processos e executar o plano de ação conforme definido.',
      items: ['Treinamento em Governança', 'Execução de Sprints Ágeis', 'Implantação de Controles ISO 27001'],
      info: "Execução prática das ações planejadas e treinamento da equipe."
    },
    {
      id: 'C',
      title: 'Check (Verificar)',
      color: 'bg-green-500',
      textColor: 'text-green-600',
      desc: 'Monitorar e medir processos e produtos em relação às políticas e objetivos.',
      items: ['Análise de Dashboard Executivo', 'Reuniões de Checkpoint Semanais', 'Auditorias de Conformidade'],
      info: "Monitoramento contínuo dos resultados e validação das metas."
    },
    {
      id: 'A',
      title: 'Act (Agir)',
      color: 'bg-red-500',
      textColor: 'text-red-600',
      desc: 'Tomar ações para melhorar continuamente o desempenho dos processos.',
      items: ['Ações Corretivas (RCA)', 'Padronização de Mudanças', 'Otimização de Fluxos de Trabalho'],
      info: "Ajustes e melhorias baseadas nas verificações da fase anterior."
    }
  ]);

  const [consolidatedActions, setConsolidatedActions] = useState([
    { id: 1, action: "Checklist de Deploy (RCA)", owner: "DevOps", deadline: "Imediato", source: "RCA", priority: "Crítica", info: "Padronização do processo de deploy para evitar erros humanos recorrentes." },
    { id: 2, action: "Monitoramento de Disco (RCA)", owner: "Infra", deadline: "7 dias", source: "RCA", priority: "Alta", info: "Implementação de alertas preventivos de capacidade de armazenamento." },
    { id: 3, action: "Implementar Gestão de Problemas", owner: "Gestor TI", deadline: "30 dias", source: "ITIL", priority: "Alta", info: "Processo formal para identificar e eliminar causas raiz de incidentes." },
    { id: 4, action: "Revisão de Contratos Cloud", owner: "Diretoria", deadline: "15 dias", source: "FinOps", priority: "Média", info: "Análise de faturamento e otimização de recursos em nuvem (FinOps)." },
    { id: 5, action: "Automação de Reset de Senhas", owner: "Equipe Ops", deadline: "45 dias", source: "Agile", priority: "Alta", info: "Redução de volume de chamados básicos através de autoatendimento." },
    { id: 6, action: "Revisão de Acessos IAM", owner: "Security", deadline: "20 dias", source: "ISO 27001", priority: "Alta", info: "Garantia do princípio de privilégio mínimo em sistemas críticos." },
    { id: 7, action: "Plano de Continuidade (DRP)", owner: "Gestor TI", deadline: "60 dias", source: "ISO 22301", priority: "Alta", info: "Estratégia de recuperação de desastres para garantir resiliência do negócio." },
    { id: 8, action: "Auditoria de Conformidade LGPD", owner: "DPO/Legal", deadline: "90 dias", source: "Compliance", priority: "Crítica", info: "Verificação da proteção de dados pessoais conforme a legislação vigente." },
    { id: 9, action: "Otimização de Custos SaaS", owner: "FinOps", deadline: "30 dias", source: "FinOps", priority: "Média", info: "Identificação e cancelamento de licenças de software subutilizadas." }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'step' | 'action'>('action');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [editingStepId, setEditingStepId] = useState<string | null>(null);

  const handleAddAction = () => {
    setModalType('action');
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEditAction = (action: any) => {
    setModalType('action');
    setEditingItem(action);
    setIsModalOpen(true);
  };

  const handleDeleteAction = (id: number) => {
    if (window.confirm('Deseja excluir esta ação?')) {
      setConsolidatedActions(prev => prev.filter(a => a.id !== id));
    }
  };

  const handleAddStepItem = (stepId: string) => {
    setModalType('step');
    setEditingStepId(stepId);
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEditStepItem = (stepId: string, itemIndex: number) => {
    setModalType('step');
    setEditingStepId(stepId);
    setEditingItem({ index: itemIndex, text: steps.find(s => s.id === stepId)?.items[itemIndex] });
    setIsModalOpen(true);
  };

  const handleDeleteStepItem = (stepId: string, itemIndex: number) => {
    if (window.confirm('Deseja excluir este item?')) {
      setSteps(prev => prev.map(s => {
        if (s.id === stepId) {
          const newItems = [...s.items];
          newItems.splice(itemIndex, 1);
          return { ...s, items: newItems };
        }
        return s;
      }));
    }
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    if (modalType === 'action') {
      const newAction = {
        id: editingItem ? editingItem.id : Date.now(),
        action: formData.get('action') as string,
        owner: formData.get('owner') as string,
        deadline: formData.get('deadline') as string,
        source: formData.get('source') as string,
        priority: formData.get('priority') as string,
        info: formData.get('info') as string,
      };

      if (editingItem) {
        setConsolidatedActions(prev => prev.map(a => a.id === editingItem.id ? newAction : a));
      } else {
        setConsolidatedActions(prev => [...prev, newAction]);
      }
    } else if (modalType === 'step' && editingStepId) {
      const itemText = formData.get('itemText') as string;
      setSteps(prev => prev.map(s => {
        if (s.id === editingStepId) {
          const newItems = [...s.items];
          if (editingItem) {
            newItems[editingItem.index] = itemText;
          } else {
            newItems.push(itemText);
          }
          return { ...s, items: newItems };
        }
        return s;
      }));
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-12">
      <div className="border-b border-black/10 pb-6">
        <h2 className="text-3xl font-light tracking-tight italic serif flex items-center">
          Ciclo PDCA
          <InfoTooltip content="Metodologia iterativa de gestão para controle e melhoria contínua de processos e produtos." />
        </h2>
        <p className="text-muted-foreground mt-2">Metodologia de melhoria contínua aplicada à Governança de TI.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
        {/* Center Icon */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:flex w-20 h-20 bg-white border border-black/5 rounded-full items-center justify-center z-10 shadow-xl">
          <RotateCcw className="w-8 h-8 text-black/20 animate-spin-slow" />
        </div>

        {steps.map((step, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={step.id} 
            className="bg-white border border-black/5 p-8 rounded-3xl shadow-sm relative group"
          >
            <div className={cn("absolute top-0 left-0 w-2 h-full", step.color)} />
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black text-xl", step.color)}>
                  {step.id}
                </div>
                <h3 className="text-xl font-bold italic serif">{step.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => handleAddStepItem(step.id)}
                  className="p-1.5 hover:bg-black/5 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <InfoTooltip content={step.info} />
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{step.desc}</p>
            <div className="space-y-3">
              {step.items.map((item, j) => (
                <div key={j} className="flex items-center justify-between group/item">
                  <div className="flex items-center text-xs font-medium">
                    <ArrowRight className={cn("w-3 h-3 mr-2", step.textColor)} />
                    {item}
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover/item:opacity-100 transition-opacity">
                    <button 
                      onClick={() => handleEditStepItem(step.id, j)}
                      className="p-1 hover:bg-black/5 rounded"
                    >
                      <Pencil className="w-3 h-3 opacity-40" />
                    </button>
                    <button 
                      onClick={() => handleDeleteStepItem(step.id, j)}
                      className="p-1 hover:bg-red-50 text-red-500 rounded"
                    >
                      <Trash2 className="w-3 h-3 opacity-40" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Plano de Ação Consolidado */}
      <div className="bg-white border border-black/5 p-8 rounded-3xl shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <ClipboardList className="w-6 h-6 opacity-40" />
            <h3 className="text-xl font-medium italic serif">Plano de Ação Consolidado</h3>
            <InfoTooltip content="Lista unificada de todas as ações corretivas e preventivas identificadas no ciclo." />
          </div>
          <button 
            onClick={handleAddAction}
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-xl text-xs font-bold hover:bg-zinc-800 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nova Ação
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-black/5">
                <th className="pb-4 text-[10px] uppercase tracking-widest opacity-40 font-bold">
                  <div className="flex items-center gap-1">
                    Ação
                    <InfoTooltip content="Descrição da atividade a ser executada." />
                  </div>
                </th>
                <th className="pb-4 text-[10px] uppercase tracking-widest opacity-40 font-bold">
                  <div className="flex items-center gap-1">
                    Origem
                    <InfoTooltip content="Framework ou processo que originou esta ação." />
                  </div>
                </th>
                <th className="pb-4 text-[10px] uppercase tracking-widest opacity-40 font-bold">
                  <div className="flex items-center gap-1">
                    Responsável
                    <InfoTooltip content="Pessoa ou equipe encarregada da execução." />
                  </div>
                </th>
                <th className="pb-4 text-[10px] uppercase tracking-widest opacity-40 font-bold">
                  <div className="flex items-center gap-1">
                    Prazo
                    <InfoTooltip content="Data limite para a conclusão da ação." />
                  </div>
                </th>
                <th className="pb-4 text-[10px] uppercase tracking-widest opacity-40 font-bold text-right">
                  <div className="flex items-center justify-end gap-1">
                    Prioridade
                    <InfoTooltip content="Nível de urgência e impacto da ação no negócio." />
                  </div>
                </th>
                <th className="pb-4 w-20"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {consolidatedActions.map((a, i) => (
                <tr key={i} className="group hover:bg-black/[0.01] transition-colors">
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        a.priority === 'Crítica' ? "bg-red-600" : a.priority === 'Alta' ? "bg-red-500" : "bg-amber-500"
                      )} />
                      <span className="text-sm font-medium">{a.action}</span>
                      <InfoTooltip content={a.info} />
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-black/5 rounded uppercase tracking-tighter">
                      {a.source}
                    </span>
                  </td>
                  <td className="py-4 text-sm text-muted-foreground">{a.owner}</td>
                  <td className="py-4 text-sm text-muted-foreground">{a.deadline}</td>
                  <td className="py-4 text-right">
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-widest",
                      a.priority === 'Crítica' ? "text-red-600" : a.priority === 'Alta' ? "text-red-500" : "text-amber-500"
                    )}>
                      {a.priority}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleEditAction(a)}
                        className="p-1.5 hover:bg-black/5 rounded-lg transition-colors"
                      >
                        <Pencil className="w-4 h-4 opacity-40" />
                      </button>
                      <button 
                        onClick={() => handleDeleteAction(a.id)}
                        className="p-1.5 hover:bg-red-50 text-red-500 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4 opacity-40" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal CRUD */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-black/5"
            >
              <div className="p-6 border-b border-black/5 flex items-center justify-between bg-zinc-50">
                <h3 className="text-xl font-medium italic serif">
                  {editingItem ? 'Editar Item' : 'Adicionar Novo Item'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-black/5 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="p-6 space-y-6">
                {modalType === 'action' ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Ação</label>
                      <input name="action" defaultValue={editingItem?.action} required className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Responsável</label>
                        <input name="owner" defaultValue={editingItem?.owner} required className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Prazo</label>
                        <input name="deadline" defaultValue={editingItem?.deadline} required className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Origem</label>
                        <input name="source" defaultValue={editingItem?.source} required className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Prioridade</label>
                        <select name="priority" defaultValue={editingItem?.priority || 'Média'} className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl">
                          <option>Crítica</option>
                          <option>Alta</option>
                          <option>Média</option>
                          <option>Baixa</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Informação Adicional</label>
                      <textarea name="info" defaultValue={editingItem?.info} rows={3} className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl" />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Item do Passo</label>
                      <input name="itemText" defaultValue={editingItem?.text} required className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl" />
                    </div>
                  </div>
                )}

                <div className="pt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 p-4 rounded-2xl border border-black/5 hover:bg-zinc-50 transition-colors font-bold text-xs uppercase tracking-widest"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 p-4 rounded-2xl bg-black text-white hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest"
                  >
                    {editingItem ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    {editingItem ? 'Salvar Alterações' : 'Criar Item'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div 
        style={{ backgroundColor: 'var(--theme-sidebar)' }}
        className="text-white p-8 rounded-3xl"
      >
        <h4 className="text-lg font-medium italic serif mb-4">Aplicação no Plano de 90 Dias</h4>
        <p className="text-sm text-white/50 leading-relaxed max-w-2xl">
          O PDCA não é um evento único, mas um motor. No primeiro mês focamos no **Plan**, no segundo no **Do** e **Check**, e no terceiro consolidamos o **Act** para garantir que a governança se torne parte da cultura da empresa.
        </p>
        <button 
          onClick={() => setIsComparisonOpen(true)}
          className="mt-6 w-full max-w-xs flex items-center justify-center gap-2 px-6 py-3 bg-white text-black rounded-2xl text-sm font-bold hover:bg-zinc-200 transition-all shadow-xl shadow-black/20 group"
        >
          <Sparkles className="w-4 h-4 text-amber-500 group-hover:scale-125 transition-transform" />
          Ver Antes e Depois
        </button>
      </div>
      <AIAdvisor dashboardData={{ pdca: steps, actions: consolidatedActions }} />
      <BeforeAfterComparison 
        section="pdca" 
        isOpen={isComparisonOpen} 
        onClose={() => setIsComparisonOpen(false)} 
      />
    </div>
  );
}
