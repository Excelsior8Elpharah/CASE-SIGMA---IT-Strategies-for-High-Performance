import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Edit3, Save, Trash2 } from 'lucide-react';

interface NoteProps {
  content?: { text: string };
  onUpdateContent?: (content: { text: string }) => void;
}

export function Note({ content, onUpdateContent }: NoteProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(content?.text || 'Escreva sua análise aqui...');

  const handleSave = () => {
    onUpdateContent?.({ text });
    setIsEditing(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-light italic serif">Anotação Livre</h2>
        <button 
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-black text-white text-xs font-bold hover:bg-black/80 transition-colors"
        >
          {isEditing ? <Save className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
          {isEditing ? 'Salvar' : 'Editar'}
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-black/5 p-8 rounded-3xl shadow-sm min-h-[400px]"
      >
        {isEditing ? (
          <textarea 
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-full min-h-[350px] p-4 bg-zinc-50 border border-black/10 rounded-xl font-sans text-lg leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Comece a escrever..."
          />
        ) : (
          <div className="prose prose-zinc max-w-none">
            <p className="text-xl text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {text}
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
