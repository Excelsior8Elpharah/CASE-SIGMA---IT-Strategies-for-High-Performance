import React, { useState, useEffect } from 'react';
import { Sparkles, X, Loader2, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { geminiService, AIInsight } from '../services/geminiService';
import { cn } from '../lib/utils';

interface AIAdvisorProps {
  dashboardData: any;
}

export function AIAdvisor({ dashboardData }: AIAdvisorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchInsights = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await geminiService.getDashboardInsights(dashboardData);
      setInsights(data);
    } catch (err) {
      setError('Não foi possível carregar os insights. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && insights.length === 0) {
      fetchInsights();
    }
  }, [isOpen]);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-black text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50 group"
      >
        <Sparkles className="w-6 h-6 group-hover:animate-pulse" />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white animate-bounce" />
      </button>

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-[-20px_0_50px_rgba(0,0,0,0.1)] z-[60] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-black/5 flex items-center justify-between bg-zinc-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold italic serif text-lg">AI Advisor</h3>
                  <p className="text-[10px] uppercase tracking-widest opacity-40">Governança Assistida</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-black/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              {loading ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <Loader2 className="w-8 h-8 animate-spin opacity-20" />
                  <p className="text-sm text-muted-foreground italic serif">Analisando dados da governança...</p>
                </div>
              ) : error ? (
                <div className="p-6 bg-red-50 border border-red-100 rounded-2xl text-center">
                  <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-3" />
                  <p className="text-sm text-red-800 font-medium">{error}</p>
                  <button 
                    onClick={fetchInsights}
                    className="mt-4 text-xs font-bold underline text-red-600"
                  >
                    Tentar Novamente
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    <p className="text-xs font-bold uppercase tracking-widest opacity-30">Insights Estratégicos</p>
                    {insights.map((insight, i) => (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i}
                        className="p-5 rounded-2xl border border-black/5 bg-zinc-50 hover:bg-white hover:shadow-xl transition-all group"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-bold text-sm leading-tight pr-4">{insight.title}</h4>
                          <span className={cn(
                            "text-[8px] uppercase font-bold px-2 py-0.5 rounded-full border",
                            insight.priority === 'high' ? "bg-red-50 text-red-600 border-red-100" :
                            insight.priority === 'medium' ? "bg-amber-50 text-amber-600 border-amber-100" :
                            "bg-blue-50 text-blue-600 border-blue-100"
                          )}>
                            {insight.priority}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                          {insight.description}
                        </p>
                        <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-3 h-3 text-green-500" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-green-600">Ação Recomendada</span>
                          </div>
                          <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                        </div>
                        <p className="text-[11px] font-medium mt-2 text-zinc-800 italic">
                          {insight.action}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="p-6 bg-black text-white rounded-3xl space-y-4">
                    <h4 className="font-bold italic serif">Próximo Passo Sugerido</h4>
                    <p className="text-xs text-white/60 leading-relaxed">
                      Com base na maturidade atual, recomendo focar na **ISO 27001** para garantir que a segurança da informação acompanhe a agilidade da operação.
                    </p>
                    <button className="w-full py-3 bg-white text-black rounded-xl text-xs font-bold hover:bg-zinc-200 transition-colors">
                      Ver Plano de Ação
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-black/5 text-center">
              <p className="text-[10px] text-muted-foreground italic">
                Powered by Gemini 3.1 Flash Preview
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
