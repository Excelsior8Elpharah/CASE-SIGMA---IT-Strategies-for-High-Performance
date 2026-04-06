import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, Save, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCrudStore } from '../hooks/useCrudStore';

const schema = z.object({
  type: z.enum(['title', 'text', 'kpi', 'task', 'phase', 'why', 'checklist']),
  content: z.record(z.string(), z.any()),
});

type FormData = z.infer<typeof schema>;

interface CrudModalProps {
  isOpen: boolean;
  onClose: () => void;
  sidebarId: string;
  itemToEdit?: any;
}

export function CrudModal({ isOpen, onClose, sidebarId, itemToEdit }: CrudModalProps) {
  const { addItem, updateItem } = useCrudStore();
  const { register, handleSubmit, watch, setValue, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      type: 'text',
      content: {}
    }
  });

  const selectedType = watch('type');

  useEffect(() => {
    if (itemToEdit) {
      reset({
        type: itemToEdit.type as any,
        content: itemToEdit.content
      });
    } else {
      reset({ type: 'text', content: {} });
    }
  }, [itemToEdit, reset, isOpen]);

  const onSubmit = async (data: FormData) => {
    if (itemToEdit) {
      await updateItem(itemToEdit.id, data.content);
    } else {
      await addItem(sidebarId, data.type, data.content);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-black/5"
        >
          <div className="p-6 border-b border-black/5 flex items-center justify-between bg-zinc-50">
            <h3 className="text-xl font-medium italic serif">
              {itemToEdit ? 'Editar Item' : 'Adicionar Novo Item'}
            </h3>
            <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Tipo de Conteúdo</label>
              <select
                {...register('type')}
                disabled={!!itemToEdit}
                className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5"
              >
                <option value="title">Título</option>
                <option value="text">Texto/Descrição</option>
                <option value="kpi">KPI (Valor/Meta)</option>
                <option value="task">Tarefa (ITIL)</option>
                <option value="phase">Fase (Roadmap)</option>
                <option value="why">Porquê (RCA)</option>
                <option value="checklist">Checklist (Sidebar)</option>
              </select>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Conteúdo</label>
              
              {selectedType === 'checklist' && (
                <div className="space-y-4">
                  <input
                    placeholder="Nome do Item"
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                    onChange={(e) => setValue('content.label', e.target.value)}
                    defaultValue={itemToEdit?.content?.label}
                  />
                  <input
                    placeholder="Informação (Tooltip)"
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                    onChange={(e) => setValue('content.info', e.target.value)}
                    defaultValue={itemToEdit?.content?.info}
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="completed"
                      className="w-4 h-4"
                      onChange={(e) => setValue('content.completed', e.target.checked)}
                      defaultChecked={itemToEdit?.content?.completed}
                    />
                    <label htmlFor="completed" className="text-sm">Concluído</label>
                  </div>
                </div>
              )}
              
              {selectedType === 'title' && (
                <input
                  placeholder="Texto do Título"
                  className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                  onChange={(e) => setValue('content.text', e.target.value)}
                  defaultValue={itemToEdit?.content?.text}
                />
              )}

              {selectedType === 'text' && (
                <div className="space-y-4">
                  <input
                    placeholder="Título (Opcional)"
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                    onChange={(e) => setValue('content.title', e.target.value)}
                    defaultValue={itemToEdit?.content?.title}
                  />
                  <textarea
                    placeholder="Descrição/Texto"
                    rows={4}
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                    onChange={(e) => setValue('content.text', e.target.value)}
                    defaultValue={itemToEdit?.content?.text}
                  />
                </div>
              )}

              {selectedType === 'kpi' && (
                <div className="grid grid-cols-2 gap-4">
                  <input
                    placeholder="Nome do KPI"
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl col-span-2"
                    onChange={(e) => setValue('content.label', e.target.value)}
                    defaultValue={itemToEdit?.content?.label}
                  />
                  <input
                    placeholder="Valor Atual"
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                    onChange={(e) => setValue('content.current', e.target.value)}
                    defaultValue={itemToEdit?.content?.current}
                  />
                  <input
                    placeholder="Meta"
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                    onChange={(e) => setValue('content.target', e.target.value)}
                    defaultValue={itemToEdit?.content?.target}
                  />
                </div>
              )}

              {selectedType === 'task' && (
                <div className="space-y-4">
                  <input
                    placeholder="Título da Tarefa"
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                    onChange={(e) => setValue('content.title', e.target.value)}
                    defaultValue={itemToEdit?.content?.title}
                  />
                  <input
                    placeholder="Ação"
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                    onChange={(e) => setValue('content.action', e.target.value)}
                    defaultValue={itemToEdit?.content?.action}
                  />
                  <input
                    placeholder="Foco Principal"
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                    onChange={(e) => setValue('content.focus', e.target.value)}
                    defaultValue={itemToEdit?.content?.focus}
                  />
                </div>
              )}

              {selectedType === 'phase' && (
                <div className="space-y-4">
                  <input
                    placeholder="Período (ex: Mês 1)"
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                    onChange={(e) => setValue('content.period', e.target.value)}
                    defaultValue={itemToEdit?.content?.period}
                  />
                  <input
                    placeholder="Título da Fase"
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                    onChange={(e) => setValue('content.title', e.target.value)}
                    defaultValue={itemToEdit?.content?.title}
                  />
                  <select
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                    onChange={(e) => setValue('content.color', e.target.value)}
                    defaultValue={itemToEdit?.content?.color || 'bg-red-500'}
                  >
                    <option value="bg-red-500">Vermelho (Crítico)</option>
                    <option value="bg-amber-500">Amarelo (Atenção)</option>
                    <option value="bg-green-500">Verde (Sucesso)</option>
                    <option value="bg-blue-500">Azul (Planejado)</option>
                  </select>
                </div>
              )}

              {selectedType === 'why' && (
                <div className="space-y-4">
                  <input
                    placeholder="Pergunta (Por que...?)"
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                    onChange={(e) => setValue('content.q', e.target.value)}
                    defaultValue={itemToEdit?.content?.q}
                  />
                  <input
                    placeholder="Resposta"
                    className="w-full p-3 bg-zinc-50 border border-black/5 rounded-xl"
                    onChange={(e) => setValue('content.a', e.target.value)}
                    defaultValue={itemToEdit?.content?.a}
                  />
                </div>
              )}
            </div>

            <div className="pt-6 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 p-4 rounded-2xl border border-black/5 hover:bg-zinc-50 transition-colors font-bold text-xs uppercase tracking-widest"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 p-4 rounded-2xl bg-black text-white hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest"
              >
                {itemToEdit ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                {itemToEdit ? 'Salvar Alterações' : 'Criar Item'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
