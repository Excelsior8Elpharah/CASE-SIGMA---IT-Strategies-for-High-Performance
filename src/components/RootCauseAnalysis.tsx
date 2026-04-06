import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  HelpCircle, 
  AlertTriangle, 
  CheckCircle2,
  ArrowDown,
  History,
  Edit2,
  Trash2,
  Plus
} from 'lucide-react';
import { cn } from '../lib/utils';
import { InfoTooltip } from './InfoTooltip';
import { AIAdvisor } from './AIAdvisor';
import { BeforeAfterComparison } from './BeforeAfterComparison';
import { useCrudStore } from '../hooks/useCrudStore';
import { geminiService } from '../services/geminiService';
import { Sparkles, Loader2 } from 'lucide-react';

interface RootCauseAnalysisProps {
  socket?: any;
  onNext?: (tab: string) => void;
  onEditItem?: (item: any) => void;
  onOpenCrudModal?: () => void;
}

export function RootCauseAnalysis({ socket, onNext, onEditItem, onOpenCrudModal }: RootCauseAnalysisProps) {
  const { items, deleteItem, addItem, bulkAddItems } = useCrudStore();
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const rcaItems = items['rca'] || [];
  const [incidents, setIncidents] = useState<any[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);

  const whys = rcaItems.filter(i => i.type === 'why');
  const rootCause = rcaItems.find(i => i.type === 'root-cause');
  const actionPlan = rcaItems.find(i => i.type === 'action-plan');

  const handleSuggestWhys = async (problemDescription?: string) => {
    const problem = problemDescription || window.prompt('Descreva o problema para análise (ex: Lentidão no SAC):');
    if (!problem) return;

    setIsSuggesting(true);
    try {
      const result = await geminiService.suggestWhys(problem);
      const newItems = [
        ...result.whys.map((s, i) => ({
          type: 'why',
          content: {
            question: i === 0 ? `Por que ${problem}?` : `Por que o passo anterior ocorreu?`,
            answer: s
          }
        })),
        {
          type: 'root-cause',
          content: {
            title: 'Causa Raiz Identificada',
            description: result.rootCause
          }
        },
        {
          type: 'action-plan',
          content: {
            title: 'Plano de Ação Sugerido',
            description: result.actionPlan
          }
        }
      ];
      
      // Clear old RCA items before adding new ones
      for (const item of rcaItems) {
        await deleteItem(item.id);
      }
      
      await bulkAddItems('rca', newItems);
    } catch (error) {
      console.error('Error suggesting whys:', error);
    } finally {
      setIsSuggesting(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('/api/incidents', { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.json())
      .then(setIncidents)
      .catch(console.error);

    if (socket) {
      socket.on('newIncident', (incident: any) => {
        setIncidents(prev => [incident, ...prev]);
      });
    }

    return () => {
      if (socket) socket.off('newIncident');
    };
  }, [socket]);

  return (
    <div className="space-y-8">
      <div className="border-b border-black/10 pb-6 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-light tracking-tight italic serif">RCA - Análise de Causa Raiz</h2>
            <InfoTooltip content="A Análise de Causa Raiz (RCA) é um processo sistemático para identificar a origem de um problema e implementar soluções permanentes." />
          </div>
          <p className="text-muted-foreground mt-2">Técnica dos 5 Porquês para evitar a recorrência de problemas.</p>
        </div>
        <button 
          onClick={onOpenCrudModal}
          className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-xl text-sm font-bold hover:bg-zinc-800 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Adicionar Item
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs uppercase tracking-widest opacity-50 font-bold">Método dos 5 Porquês</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSuggestWhys()}
                disabled={isSuggesting}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-bold hover:bg-blue-100 transition-colors disabled:opacity-50"
              >
                {isSuggesting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                Sugerir com IA
              </button>
              <InfoTooltip content="Técnica iterativa interrogativa usada para explorar as relações de causa e efeito subjacentes a um problema específico." />
            </div>
          </div>
          {whys.map((w, i) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              key={w.id} 
              className="relative group"
            >
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <button onClick={() => onEditItem?.(w)} className="p-1 bg-white border border-black/10 hover:bg-black/5 rounded text-blue-500 shadow-sm"><Edit2 className="w-3 h-3" /></button>
                <button onClick={() => deleteItem(w.id)} className="p-1 bg-white border border-black/10 hover:bg-black/5 rounded text-red-500 shadow-sm"><Trash2 className="w-3 h-3" /></button>
              </div>
              <div className="bg-white border border-black/5 p-6 rounded-2xl shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-6 h-6 rounded-full bg-black text-white text-[10px] flex items-center justify-center font-bold">
                    {i + 1}
                  </div>
                  <p className="text-sm font-bold italic serif">{w.content.question}</p>
                </div>
                <p className="text-sm text-muted-foreground pl-9">{w.content.answer}</p>
              </div>
              {i < whys.length - 1 && (
                <div className="flex justify-center py-2">
                  <ArrowDown className="w-4 h-4 text-black/10" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="space-y-8">
          <div className="bg-[#141414] text-white p-8 rounded-3xl relative group">
            {rootCause && (
              <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <button onClick={() => onEditItem?.(rootCause)} className="p-1 bg-white/10 hover:bg-white/20 rounded text-white shadow-sm"><Edit2 className="w-3 h-3" /></button>
                <button onClick={() => deleteItem(rootCause.id)} className="p-1 bg-white/10 hover:bg-white/20 rounded text-red-400 shadow-sm"><Trash2 className="w-3 h-3" /></button>
              </div>
            )}
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-medium italic serif">{rootCause?.content.title || 'Causa Raiz Identificada'}</h4>
              <InfoTooltip content="Identificação do fator fundamental que, se removido, impediria a recorrência do problema indesejado." />
            </div>
            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl mb-6">
              <p className="text-sm text-red-400 font-bold">{rootCause?.content.description || 'Aguardando análise...'}</p>
            </div>
            {actionPlan && (
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-white/40">{actionPlan.content.title}</h4>
                  <div className="flex gap-1">
                    <button onClick={() => onEditItem?.(actionPlan)} className="p-1 hover:bg-white/5 rounded text-white/40"><Edit2 className="w-3 h-3" /></button>
                    <button onClick={() => deleteItem(actionPlan.id)} className="p-1 hover:bg-white/5 rounded text-red-400/40"><Trash2 className="w-3 h-3" /></button>
                  </div>
                </div>
                <p className="text-xs text-white/70 leading-relaxed italic">
                  {actionPlan.content.description}
                </p>
              </div>
            )}
            {!rootCause && !actionPlan && (
              <p className="text-xs text-white/50 leading-relaxed">
                Utilize a técnica dos 5 Porquês para identificar a causa raiz e gerar um plano de ação estratégico.
              </p>
            )}
            <button 
              onClick={() => setIsComparisonOpen(true)}
              className="mt-8 w-full flex items-center justify-center gap-2 px-6 py-3 bg-white text-black rounded-2xl text-sm font-bold hover:bg-zinc-200 transition-all shadow-xl shadow-black/20 group"
            >
              <Sparkles className="w-4 h-4 text-amber-500 group-hover:scale-125 transition-transform" />
              Ver Antes e Depois
            </button>
          </div>

          <div className="bg-white border border-black/5 p-8 rounded-3xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 opacity-40" />
                <h4 className="text-lg font-medium italic serif">Incidentes para Análise</h4>
              </div>
              <InfoTooltip content="Lista de incidentes recentes que necessitam de uma análise de causa raiz (RCA)." />
            </div>
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {incidents.map((incident) => (
                <div 
                  key={incident.id} 
                  onClick={() => handleSuggestWhys(incident.title)}
                  className="p-3 rounded-xl bg-zinc-50 border border-zinc-100 hover:border-blue-200 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-bold truncate pr-4">{incident.title}</p>
                    <span className="text-[8px] opacity-40 uppercase">{new Date(incident.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-[10px] text-zinc-500 line-clamp-1">{incident.description}</p>
                </div>
              ))}
              {incidents.length === 0 && (
                <p className="text-center py-8 text-xs text-zinc-400 italic">Nenhum incidente para analisar.</p>
              )}
            </div>
          </div>
        </div>
      </div>
      <AIAdvisor dashboardData={{ rca: rcaItems, incidents }} />
      <BeforeAfterComparison 
        section="rca" 
        isOpen={isComparisonOpen} 
        onClose={() => setIsComparisonOpen(false)} 
      />
    </div>
  );
}
