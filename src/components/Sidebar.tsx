import React from 'react';
import { 
  ChevronRight,
  X,
  CheckCircle2,
  Download,
  Loader2,
  Palette,
  LogOut,
  PlusCircle,
  TrendingUp,
  User,
  ArrowUp,
  ArrowDown,
  Trash2,
  Plus,
  Edit3,
  LayoutGrid,
  FileSpreadsheet,
  Settings2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { InfoTooltip } from './InfoTooltip';
import { MENU_ITEMS } from '../constants';
import { ThemeCustomizer } from './ThemeCustomizer';
import { useCrudStore } from '../hooks/useCrudStore';
import { Logo } from './Logo';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onExportPdf?: () => void;
  isExporting?: boolean;
  theme: any;
  setTheme: (theme: any) => void;
  user?: any;
  onLogout?: () => void;
  dashboardItems: any[];
  onAddItem: (type: string, label: string) => void;
  onUpdateItem: (id: string, label: string) => void;
  onDeleteItem: (id: string) => void;
  onMoveItem: (id: string, direction: 'up' | 'down') => void;
  onOpenCrudModal: () => void;
  onEditItem: (item: any) => void;
}

const checklistItems = [
  { label: "Diagnóstico Inicial", completed: true, info: "Levantamento completo da infraestrutura e processos." },
  { label: "Comitê de TI Formado", completed: true, info: "Grupo de decisão estratégica estabelecido." },
  { label: "Dashboard BSC Ativo", completed: true, info: "Monitoramento em tempo real dos indicadores." },
  { label: "Políticas ISO 27001", completed: true, info: "Documentação de segurança da informação." },
];

export function Sidebar({ 
  activeTab, 
  setActiveTab, 
  isOpen, 
  setIsOpen, 
  onExportPdf, 
  isExporting,
  theme,
  setTheme,
  user,
  onLogout,
  dashboardItems,
  onAddItem,
  onUpdateItem,
  onDeleteItem,
  onMoveItem,
  onOpenCrudModal,
  onEditItem
}: SidebarProps) {
  const [showTheme, setShowTheme] = React.useState(false);
  const [showCrud, setShowCrud] = React.useState(false);
  const navigate = useNavigate();
  const { exportCsv, items, deleteItem } = useCrudStore();
  
  const sidebarChecklist = items['sidebar']?.filter(i => i.type === 'checklist') || [];

  const handleAddItem = () => {
    const type = prompt('Tipo do Framework (ex: bsc, cobit, agile):');
    const label = prompt('Nome do Framework:');
    if (type && label) {
      onAddItem(type, label);
    }
  };

  const handleExportCsv = () => {
    exportCsv(activeTab);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div 
        style={{ backgroundColor: 'var(--theme-sidebar)' }}
        className={cn(
        "fixed inset-y-0 left-0 w-64 text-white z-50 flex flex-col border-r border-white/10 transition-transform duration-300 lg:relative lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size="sm" color="white" className="opacity-80" />
            <div>
              <h1 className="text-xl font-bold tracking-tighter italic serif leading-none">SIGMA</h1>
              <p className="text-[8px] uppercase tracking-widest opacity-40 mt-1">Estratégia & Operação</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowTheme(!showTheme)}
              className={cn(
                "p-2 hover:bg-white/10 rounded-full transition-colors",
                showTheme && "bg-white/10"
              )}
              title="Personalizar Cores"
            >
              <Palette className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-2 hover:bg-white/10 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <nav className="flex-1 py-6 overflow-y-auto">
          {showTheme ? (
            <div className="px-6 py-2">
              <ThemeCustomizer theme={theme} setTheme={setTheme} />
              <button 
                onClick={() => setShowTheme(false)}
                className="mt-6 w-full py-2 text-[10px] uppercase tracking-widest border border-white/10 rounded hover:bg-white/5 transition-colors"
              >
                Voltar ao Menu
              </button>
            </div>
          ) : showCrud ? (
            <div className="px-6 py-2 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Gerenciar Dashboard</p>
                <button 
                  onClick={handleAddItem}
                  className="p-1 hover:bg-white/10 rounded text-green-400"
                  title="Adicionar Novo"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2">
                {dashboardItems.map((item, index) => (
                  <div key={item.id} className="flex items-center gap-2 p-2 rounded bg-white/5 border border-white/5 group">
                    <span className="text-xs flex-1 truncate">{item.label}</span>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onMoveItem(item.id, 'up')}
                        disabled={index === 0}
                        className="p-1 hover:bg-white/10 rounded disabled:opacity-20"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button 
                        onClick={() => onMoveItem(item.id, 'down')}
                        disabled={index === dashboardItems.length - 1}
                        className="p-1 hover:bg-white/10 rounded disabled:opacity-20"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                      <button 
                        onClick={() => {
                          const newLabel = prompt('Novo nome:', item.label);
                          if (newLabel) onUpdateItem(item.id, newLabel);
                        }}
                        className="p-1 hover:bg-white/10 rounded text-blue-400"
                      >
                        <Edit3 className="w-3 h-3" />
                      </button>
                      <button 
                        onClick={() => onDeleteItem(item.id)}
                        className="p-1 hover:bg-white/10 rounded text-red-400"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setShowCrud(false)}
                className="mt-6 w-full py-2 text-[10px] uppercase tracking-widest border border-white/10 rounded hover:bg-white/5 transition-colors"
              >
                Voltar ao Menu
              </button>
            </div>
          ) : (
            <>
              <div className="px-6 mb-4 flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Ações Rápidas</p>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={handleExportCsv}
                    className="p-1 hover:bg-white/10 rounded text-green-400"
                    title="Exportar CSV (Power BI)"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={onOpenCrudModal}
                    className="p-1 hover:bg-white/10 rounded text-amber-400"
                    title="Adicionar Novo Item"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={() => setShowCrud(true)}
                    className="p-1 hover:bg-white/10 rounded text-blue-400"
                    title="Gerenciar Dashboard"
                  >
                    <Settings2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="px-4 space-y-1 mb-6">
                <button
                  onClick={() => navigate('/new-incident')}
                  className="w-full flex items-center px-4 py-2 text-xs text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                >
                  <PlusCircle className="w-3.5 h-3.5 mr-2 text-red-400" />
                  Registrar Incidente
                </button>
                <button
                  onClick={() => navigate('/new-kpi')}
                  className="w-full flex items-center px-4 py-2 text-xs text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                >
                  <TrendingUp className="w-3.5 h-3.5 mr-2 text-green-400" />
                  Atualizar KPIs
                </button>
              </div>

              <div className="px-6 mb-4">
                <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Navegação</p>
              </div>
              {dashboardItems.map((item) => {
                const menuItem = MENU_ITEMS.find(m => m.id === item.type);
                const Icon = menuItem?.icon || LayoutGrid;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.type);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center px-6 py-3 text-sm transition-all duration-200 group",
                      activeTab === item.type 
                        ? "bg-white text-black font-medium" 
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    )}
                    style={activeTab === item.type ? { backgroundColor: 'white', color: 'black' } : {}}
                  >
                    <Icon className={cn("w-4 h-4 mr-3", activeTab === item.type ? "text-black" : "text-white/40 group-hover:text-white")} />
                    {item.label}
                    <div className="ml-auto flex items-center gap-2">
                      <InfoTooltip content={menuItem?.info || "Framework personalizado."} className="invert opacity-0 group-hover:opacity-100 transition-opacity" />
                      {activeTab === item.type && <ChevronRight className="w-4 h-4" />}
                    </div>
                  </button>
                );
              })}

              <div className="mt-8 px-6">
                <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-4">Checklist Crítico</p>
                <div className="space-y-3">
                  {sidebarChecklist.map((item, i) => (
                    <div key={item.id} className="flex items-center gap-3 group">
                      <div className={cn(
                        "w-4 h-4 rounded border flex items-center justify-center transition-colors",
                        item.content.completed ? "bg-green-500 border-green-500" : "border-white/20"
                      )}
                      style={item.content.completed ? { backgroundColor: 'var(--theme-primary)', borderColor: 'var(--theme-primary)' } : {}}
                      >
                        {item.content.completed && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                      <span className={cn(
                        "text-[11px] transition-colors flex-1",
                        item.content.completed ? "text-white/80" : "text-white/40"
                      )}>
                        {item.content.label}
                      </span>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <InfoTooltip content={item.content.info} className="invert" />
                        <button 
                          onClick={() => onEditItem(item)}
                          className="p-1 hover:bg-white/10 rounded text-white/40 hover:text-white"
                        >
                          <Edit3 className="w-3 h-3" />
                        </button>
                        <button 
                          onClick={() => deleteItem(item.id)}
                          className="p-1 hover:bg-white/10 rounded text-white/40 hover:text-red-400"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </nav>

        <div className="p-6 border-t border-white/10 space-y-4">
          {user && (
            <div className="flex items-center gap-3 mb-4 p-2 rounded-xl bg-white/5 border border-white/5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-xs font-bold">
                {user.email[0].toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-bold truncate">{user.email}</p>
                <p className="text-[8px] uppercase tracking-widest opacity-40">{user.companyName}</p>
              </div>
              <button 
                onClick={onLogout}
                className="p-1.5 hover:bg-white/10 rounded-lg text-white/40 hover:text-red-400 transition-colors"
                title="Sair"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
          <button 
            onClick={onExportPdf}
            disabled={isExporting}
            style={{ backgroundColor: 'white', color: 'black' }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-bold hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isExporting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            {isExporting ? 'Exportando...' : 'Exportar PDF'}
          </button>

          <div className="bg-white/5 rounded-lg p-4">
            <p className="text-[10px] uppercase tracking-widest opacity-40 mb-2">Status do Plano</p>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs">Progresso</span>
              <span className="text-xs font-mono">96%</span>
            </div>
            <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
              <div 
                className="h-full w-[96%]" 
                style={{ backgroundColor: 'white' }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
