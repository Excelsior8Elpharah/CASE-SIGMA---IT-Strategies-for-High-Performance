import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Search, 
  RefreshCw, 
  CheckCircle,
  Clock,
  Activity,
  Smile,
  AlertCircle,
  Edit2,
  Trash2,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { InfoTooltip } from './InfoTooltip';
import { useCrudStore } from '../hooks/useCrudStore';

interface ServiceITILProps {
  socket?: any;
  onNext?: (tab: string) => void;
  onEditItem?: (item: any) => void;
  onOpenCrudModal?: () => void;
}

export function ServiceITIL({ socket, onNext, onEditItem, onOpenCrudModal }: ServiceITILProps) {
  const { items, deleteItem } = useCrudStore();
  const itilItems = items['itil'] || [];
  const [incidents, setIncidents] = useState<any[]>([]);
  const [kpis, setKpis] = useState<any[]>([]);

  const tasks = itilItems.filter(i => i.type === 'task');

  const getIcon = (title: string) => {
    if (title.includes('Incidentes')) return Zap;
    if (title.includes('Problemas')) return Search;
    return RefreshCw;
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    
    // Initial fetch
    fetch('/api/incidents', { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.json())
      .then(setIncidents)
      .catch(console.error);

    fetch('/api/kpis', { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.json())
      .then(setKpis)
      .catch(console.error);

    // Socket listeners
    if (socket) {
      socket.on('newIncident', (incident: any) => {
        setIncidents(prev => [incident, ...prev]);
      });
      socket.on('kpiUpdate', (updatedKpi: any) => {
        setKpis(prev => prev.map(k => k.id === updatedKpi.id ? updatedKpi : k));
      });
    }

    return () => {
      if (socket) {
        socket.off('newIncident');
        socket.off('kpiUpdate');
      }
    };
  }, [socket]);

  return (
    <div className="space-y-8">
      <div className="border-b border-black/10 pb-6 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl md:text-3xl font-light tracking-tight italic serif">Gestão de Serviços: Operação Bancária</h2>
            <InfoTooltip content="Aplicação do ITIL 4 para garantir que a terceirizada entregue valor constante ao banco através de serviços estáveis e seguros." />
          </div>
          <p className="text-sm md:text-base text-muted-foreground mt-2">Foco em alta disponibilidade para SAC, Retenção e Ouvidoria.</p>
        </div>
        <button 
          onClick={onOpenCrudModal}
          className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-xl text-sm font-bold hover:bg-zinc-800 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Adicionar Item
        </button>
      </div>

      {/* Justificativa Conceitual */}
      <div className="bg-zinc-100 border border-black/5 p-8 rounded-3xl shadow-sm">
        <h3 className="text-lg font-bold italic serif text-black/80 mb-4">Justificativa Conceitual: Por que ITIL 4?</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          A adoção do <strong>ITIL 4</strong> é fundamental para transformar a TI de um "centro de custo" em um "provedor de serviços de valor". Em uma operação bancária crítica, a estabilidade é o requisito número um. O ITIL fornece as práticas necessárias para gerenciar o ciclo de vida dos serviços, desde o desenho até a operação, garantindo que incidentes sejam resolvidos rapidamente e que a causa raiz dos problemas seja eliminada, reduzindo o impacto no cliente final e os riscos regulatórios.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {tasks.map((p, i) => {
          const Icon = getIcon(p.content.title || '');
          return (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              key={p.id} 
              className="bg-white border border-black/5 p-6 rounded-2xl group relative"
            >
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => onEditItem?.(p)} className="p-1 hover:bg-black/5 rounded text-blue-500"><Edit2 className="w-3 h-3" /></button>
                <button onClick={() => deleteItem(p.id)} className="p-1 hover:bg-black/5 rounded text-red-500"><Trash2 className="w-3 h-3" /></button>
              </div>
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <h4 className="font-bold text-lg mb-2">{p.content.title}</h4>
              <p className="text-sm text-muted-foreground mb-4">{p.content.action}</p>
              <div className="pt-4 border-t border-black/5">
                <p className="text-[10px] uppercase tracking-widest opacity-40 mb-1">Foco Principal</p>
                <p className="text-xs font-bold">{p.content.focus}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12">
        <div className="flex items-center gap-2 mb-6">
          <h3 className="text-xl font-medium italic serif">Indicadores de Performance (KPIs)</h3>
          <InfoTooltip content="Indicadores chave de desempenho para medir a eficácia e eficiência dos serviços de TI entregues ao negócio." />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {kpis.length > 0 ? kpis.map((k, i) => (
            <motion.div 
              key={k.id} 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white border border-black/5 p-6 rounded-2xl text-center relative overflow-hidden group"
            >
              <div className={cn(
                "absolute top-0 left-0 h-1 transition-all duration-500",
                k.value >= k.target ? "bg-green-500" : "bg-red-500"
              )} style={{ width: `${Math.min(k.value, 100)}%` }} />
              
              <div className="absolute top-2 right-2">
                <InfoTooltip content={`Indicador: ${k.name}. Valor atual: ${k.value}%. Meta: ${k.target}%.`} />
              </div>

              <Activity className={cn("w-6 h-6 mx-auto mb-3", k.value >= k.target ? "text-green-500" : "text-red-500")} />
              <p className="text-2xl font-mono font-bold">{k.value}%</p>
              <p className="text-[10px] uppercase tracking-widest opacity-50 mt-1">{k.name}</p>
              <p className="text-[8px] opacity-30 mt-1">Meta: {k.target}%</p>
            </motion.div>
          )) : (
            <div className="col-span-full p-12 text-center bg-zinc-50 rounded-2xl border border-dashed border-zinc-200">
              <p className="text-zinc-400 text-sm">Nenhum KPI registrado para esta empresa.</p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-12">
        <div className="flex items-center gap-2 mb-6">
          <h3 className="text-xl font-medium italic serif">Incidentes Recentes (Real-time)</h3>
          <InfoTooltip content="Lista de incidentes reportados em tempo real pela equipe de operação." />
        </div>
        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {incidents.map((incident) => (
              <motion.div
                key={incident.id}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="bg-white border border-black/5 p-4 rounded-xl flex items-start gap-4"
              >
                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center shrink-0">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h5 className="font-bold text-sm truncate">{incident.title}</h5>
                    <span className="text-[10px] opacity-40">{new Date(incident.createdAt).toLocaleTimeString()}</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{incident.description}</p>
                </div>
                <div className="px-2 py-1 bg-zinc-100 rounded text-[8px] uppercase font-bold tracking-widest">
                  {incident.status}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {incidents.length === 0 && (
            <div className="p-12 text-center bg-zinc-50 rounded-2xl border border-dashed border-zinc-200">
              <p className="text-zinc-400 text-sm">Nenhum incidente registrado.</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-100 p-8 rounded-2xl">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-amber-800 font-bold italic serif">Melhoria Contínua (CSI)</h4>
          <InfoTooltip content="A Melhoria Contínua de Serviço garante que os serviços de TI evoluam constantemente para atender às novas demandas do negócio." />
        </div>
        <p className="text-amber-700 text-sm leading-relaxed">
          O ciclo ITIL não termina na resolução. Cada incidente é uma oportunidade de aprendizado. 
          Implementaremos revisões pós-incidente (Post-Mortems) para alimentar a Gestão de Problemas e evitar que o mesmo erro ocorra duas vezes.
        </p>
      </div>
    </div>
  );
}
