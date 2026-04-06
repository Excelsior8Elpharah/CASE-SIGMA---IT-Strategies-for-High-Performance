import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Lock, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2,
  FileText,
  ShieldAlert,
  CheckSquare,
  Square
} from 'lucide-react';
import { cn } from '../lib/utils';
import { InfoTooltip } from './InfoTooltip';
import { AIAdvisor } from './AIAdvisor';
import { BeforeAfterComparison } from './BeforeAfterComparison';
import { Sparkles } from 'lucide-react';

interface ComplianceRiskProps {
  onNext?: (tab: string) => void;
}

export function ComplianceRisk({ onNext }: ComplianceRiskProps) {
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [norms, setNorms] = useState([
    { id: 1, norm: "ISO 27001:2022 - A.5.1 Políticas de Segurança", applied: true },
    { id: 2, norm: "ISO 27001:2022 - A.5.15 Controle de Acesso", applied: true },
    { id: 3, norm: "ISO 27001:2022 - A.8.10 Criptografia", applied: false },
    { id: 4, norm: "ISO 31000:2018 - 5.4.1 Identificação de Riscos", applied: true },
    { id: 5, norm: "ISO 31000:2018 - 5.4.2 Análise de Riscos", applied: true },
    { id: 6, norm: "ISO 31000:2018 - 5.5 Tratamento de Riscos", applied: false },
    { id: 7, norm: "BACEN 4.893 - Política de Segurança Cibernética", applied: true },
    { id: 8, norm: "LGPD - Art. 46 Medidas de Segurança", applied: true }
  ]);

  const toggleNorm = (id: number) => {
    setNorms(prev => prev.map(n => n.id === id ? { ...n, applied: !n.applied } : n));
  };

  const iso27001 = [
    { control: "Sigilo Bancário", status: "ok", desc: "Criptografia de ponta a ponta em dados de crédito." },
    { control: "Gravação de Voz (BACEN)", status: "warning", desc: "Redundância de storage em implantação." },
    { control: "LGPD (Dados Sensíveis)", status: "ok", desc: "Anonimização de CPFs em logs de sistema." },
    { control: "Gestão de Identidade", status: "danger", desc: "Acessos de ex-funcionários não revogados." }
  ];

  const iso31000 = [
    { risk: "Queda de Link (Voz/IP)", level: "Alto", impact: "Crítico", mitigation: "SD-WAN com 3 operadoras distintas" },
    { risk: "Vazamento de Dados Bancários", level: "Baixo", impact: "Crítico", mitigation: "DLP & Auditoria de Acessos" },
    { risk: "Indisponibilidade API Banco", level: "Médio", impact: "Alto", mitigation: "Cache local & Contingência Manual" }
  ];

  return (
    <div className="space-y-8">
      <div className="border-b border-black/10 pb-6">
        <div className="flex items-center gap-2">
          <h2 className="text-3xl font-light tracking-tight italic serif">Compliance Bancário & Riscos</h2>
          <InfoTooltip content="Gestão de riscos e conformidade focada nas normas do BACEN, LGPD e exigências contratuais do banco parceiro." />
        </div>
        <p className="text-muted-foreground mt-2">Segurança da Informação e Gestão de Riscos em Operações de Crédito.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* ISO 27001 */}
        <div className="bg-white border border-black/5 p-8 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-blue-600" />
              <h3 className="text-xl font-medium italic serif">ISO 27001 (Segurança)</h3>
            </div>
            <InfoTooltip content="Padrão internacional para Sistemas de Gestão de Segurança da Informação (SGSI), focando na Confidencialidade, Integridade e Disponibilidade dos dados." />
          </div>
          <div className="space-y-4">
            {iso27001.map((c, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-[#f9f9f9] rounded-2xl border border-black/5">
                <div>
                  <p className="text-sm font-bold">{c.control}</p>
                  <p className="text-[10px] text-muted-foreground">{c.desc}</p>
                </div>
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  c.status === 'ok' ? "bg-green-500" : c.status === 'warning' ? "bg-amber-500" : "bg-red-500"
                )} />
              </div>
            ))}
          </div>
        </div>

        {/* Risk Matrix */}
        <div className="bg-white border border-black/5 p-8 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-red-600" />
              <h3 className="text-xl font-medium italic serif">Matriz de Riscos (Heatmap)</h3>
            </div>
            <InfoTooltip content="Visualização gráfica da probabilidade e do impacto de eventos adversos, permitindo a priorização das ações de mitigação." />
          </div>
          <div className="grid grid-cols-4 gap-2 aspect-square max-w-[300px] mx-auto">
            {[...Array(16)].map((_, i) => {
              const row = Math.floor(i / 4);
              const col = i % 4;
              const isHigh = row < 2 && col > 1;
              const isMed = (row < 2 && col <= 1) || (row >= 2 && col > 1);
              return (
                <div 
                  key={i} 
                  className={cn(
                    "rounded-md flex items-center justify-center text-[8px] font-bold text-white/40",
                    isHigh ? "bg-red-500/80" : isMed ? "bg-amber-500/80" : "bg-green-500/80"
                  )}
                >
                  {i === 2 && <div className="w-2 h-2 bg-white rounded-full animate-pulse" />}
                  {i === 7 && <div className="w-2 h-2 bg-white rounded-full" />}
                </div>
              );
            })}
          </div>
          <div className="mt-6 flex justify-between text-[10px] uppercase tracking-widest opacity-40 font-bold">
            <span>Probabilidade →</span>
            <span className="rotate-90 origin-right translate-x-full">Impacto →</span>
          </div>
        </div>
      </div>

      {/* Norms Checklist */}
      <div className="bg-white border border-black/5 p-8 rounded-3xl shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <CheckSquare className="w-5 h-5 text-green-600" />
            <h3 className="text-xl font-medium italic serif">Checklist de Normas Aplicadas</h3>
          </div>
          <InfoTooltip content="Acompanhamento das normas e controles específicos que já foram implementados ou estão em processo de auditoria." />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {norms.map((n) => (
            <button
              key={n.id}
              onClick={() => toggleNorm(n.id)}
              className={cn(
                "flex items-center gap-3 p-4 rounded-2xl border transition-all text-left",
                n.applied 
                  ? "bg-green-50 border-green-200 text-green-900" 
                  : "bg-white border-black/5 text-black/60 hover:border-black/20"
              )}
            >
              {n.applied ? (
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
              ) : (
                <Square className="w-5 h-5 opacity-20 shrink-0" />
              )}
              <span className="text-sm font-medium">{n.norm}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ISO 31000 */}
        <div className="bg-[#141414] text-white p-8 rounded-3xl">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-white/60" />
              <h3 className="text-xl font-medium italic serif">ISO 31000 (Gestão de Riscos)</h3>
            </div>
            <InfoTooltip content="Diretrizes para a gestão de riscos corporativos, integrando a tomada de decisão com a incerteza para criar e proteger valor." />
          </div>
          <div className="space-y-6">
            {iso31000.map((r, i) => (
              <div key={i} className="border-b border-white/10 pb-4 last:border-0">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-sm font-bold">{r.risk}</h4>
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-tighter",
                    r.level === 'Alto' ? "bg-red-500/20 text-red-400" : "bg-white/10 text-white/60"
                  )}>
                    {r.level}
                  </span>
                </div>
                <p className="text-[10px] text-white/40 mb-2">Impacto: {r.impact}</p>
                <div className="flex items-center gap-2 text-[10px] text-green-400">
                  <ShieldAlert className="w-3 h-3" />
                  Mitigação: {r.mitigation}
                </div>
              </div>
            ))}
            <button 
              onClick={() => setIsComparisonOpen(true)}
              className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-white text-black rounded-2xl text-sm font-bold hover:bg-zinc-200 transition-all shadow-xl shadow-black/20 group"
            >
              <Sparkles className="w-4 h-4 text-amber-500 group-hover:scale-125 transition-transform" />
              Ver Antes e Depois
            </button>
          </div>
        </div>
      {/* Consequences of Untreated Risks */}
      <div className="bg-red-50 border border-red-200 p-8 rounded-3xl shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-red-600" />
          <h3 className="text-xl font-medium italic serif text-red-900">Consequências do Não Tratamento de Riscos</h3>
          <InfoTooltip content="Análise dos impactos organizacionais caso os riscos identificados não sejam mitigados adequadamente, fortalecendo a relação entre governança e tomada de decisão." />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-red-800 uppercase tracking-wider">Operacional</h4>
            <p className="text-xs text-red-700 leading-relaxed">Paralisação total dos canais de atendimento (SAC/Ouvidoria), impossibilitando a operação de crédito e gerando gargalos críticos no fluxo de trabalho.</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-red-800 uppercase tracking-wider">Legal / Regulatório</h4>
            <p className="text-xs text-red-700 leading-relaxed">Multas pesadas do BACEN por descumprimento de SLAs e sanções da ANPD por falhas na LGPD, podendo levar à suspensão da licença de operação.</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-red-800 uppercase tracking-wider">Financeiro</h4>
            <p className="text-xs text-red-700 leading-relaxed">Perda direta de receita por ineficiência na retenção de clientes e custos elevados com remediação de incidentes e processos judiciais.</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-red-800 uppercase tracking-wider">Reputacional</h4>
            <p className="text-xs text-red-700 leading-relaxed">Degradação da imagem da marca perante o mercado e clientes, resultando em perda de confiança e migração de usuários para a concorrência.</p>
          </div>
        </div>
      </div>

      <AIAdvisor dashboardData={{ compliance: iso27001, risks: iso31000, norms }} />
      <BeforeAfterComparison 
        section="compliance" 
        isOpen={isComparisonOpen} 
        onClose={() => setIsComparisonOpen(false)} 
      />
    </div>
  );
}
