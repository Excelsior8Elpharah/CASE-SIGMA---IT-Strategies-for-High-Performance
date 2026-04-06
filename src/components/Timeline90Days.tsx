import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, Edit2, Trash2, Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import { InfoTooltip } from './InfoTooltip';
import { useCrudStore } from '../hooks/useCrudStore';

interface Timeline90DaysProps {
  onNext?: (tab: string) => void;
  onEditItem?: (item: any) => void;
  onOpenCrudModal?: () => void;
}

export function Timeline90Days({ onNext, onEditItem, onOpenCrudModal }: Timeline90DaysProps) {
  const { items, deleteItem } = useCrudStore();
  const timelineItems = items['timeline'] || [];

  const phases = timelineItems.filter(i => i.type === 'phase');

  return (
    <div className="space-y-8">
      <div className="border-b border-black/10 pb-6 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl md:text-3xl font-light tracking-tight italic serif">Roadmap Estratégico & Sprints</h2>
            <InfoTooltip content="O Roadmap Estratégico de 90 dias define os marcos críticos e a sequência de ações para transformar a TI de um centro de custo em um parceiro estratégico." />
          </div>
          <p className="text-sm md:text-base text-muted-foreground mt-2">Cronograma de 90 dias com visão de Sprints e marcos de governança.</p>
        </div>
        <button 
          onClick={onOpenCrudModal}
          className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-xl text-sm font-bold hover:bg-zinc-800 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Adicionar Item
        </button>
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-black/10" />

        <div className="space-y-8 md:space-y-12">
          {phases.map((phase, i) => (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              key={phase.id} 
              className="relative pl-10 md:pl-20 group"
            >
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <button onClick={() => onEditItem?.(phase)} className="p-1 bg-white border border-black/10 hover:bg-black/5 rounded text-blue-500 shadow-sm"><Edit2 className="w-3 h-3" /></button>
                <button onClick={() => deleteItem(phase.id)} className="p-1 bg-white border border-black/10 hover:bg-black/5 rounded text-red-500 shadow-sm"><Trash2 className="w-3 h-3" /></button>
              </div>

              {/* Dot */}
              <div className={cn(
                "absolute left-2 md:left-6 top-0 w-4 h-4 rounded-full border-4 border-white shadow-sm",
                phase.content.color || "bg-blue-500"
              )} />

              <div className="bg-white border border-black/5 rounded-2xl p-6 md:p-8 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div>
                      <span className={cn("text-[10px] font-bold text-white px-2 py-1 rounded uppercase tracking-widest", phase.content.color || "bg-blue-500")}>
                        {phase.content.period}
                      </span>
                      <h3 className="text-2xl font-medium italic serif mt-2">{phase.content.title}</h3>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 flex gap-2">
                    {phase.content.sprints?.map((s: string, idx: number) => (
                      <div key={idx} className="px-3 py-1 bg-black/5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-black/5">
                        {s}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {phase.content.tasks?.map((task: string, j: number) => (
                    <div key={j} className="flex items-start p-3 bg-[#f9f9f9] rounded-xl border border-black/5">
                      <CheckCircle2 className="w-4 h-4 mr-3 text-black/20 mt-0.5" />
                      <span className="text-sm">{task}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 border border-black/5 rounded-2xl bg-white text-center relative">
          <div className="absolute top-2 right-2">
            <InfoTooltip content="Mecanismos de controle e comunicação para garantir o alinhamento constante entre a execução técnica e as expectativas da diretoria." />
          </div>
          <p className="text-[10px] uppercase tracking-widest opacity-40 mb-2">Checkpoints</p>
          <p className="text-sm font-bold">Reunião Semanal</p>
        </div>
        <div className="p-6 border border-black/5 rounded-2xl bg-white text-center">
          <p className="text-[10px] uppercase tracking-widest opacity-40 mb-2">Entregáveis</p>
          <p className="text-sm font-bold">Relatório Mensal</p>
        </div>
        <div className="p-6 border border-black/5 rounded-2xl bg-white text-center">
          <p className="text-[10px] uppercase tracking-widest opacity-40 mb-2">Visibilidade</p>
          <p className="text-sm font-bold">Dashboard Real-time</p>
        </div>
      </div>
    </div>
  );
}
