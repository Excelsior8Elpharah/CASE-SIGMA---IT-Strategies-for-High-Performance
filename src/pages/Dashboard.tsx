import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import { 
  Sidebar,
  Diagnosis, 
  Challenge, 
  DashboardBSC, 
  GovernanceCOBIT, 
  ServiceITIL, 
  Timeline90Days, 
  PDCACycle, 
  GanttRoadmap, 
  RootCauseAnalysis, 
  ComplianceRisk, 
  AgileOps, 
  RoadmapGanttPDCA,
  NextStepButton,
  PrintView,
  AIAdvisor,
  EisenhowerMatrix,
  RicePrioritization,
  Note
} from '../components';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Loader2 } from 'lucide-react';
import { InfoTooltip } from '../components/InfoTooltip';
import { MENU_ITEMS, TRANSITIONS } from '../constants';
import jsPDF from 'jspdf';
import { domToJpeg } from 'modern-screenshot';
import { io } from 'socket.io-client';

import { useCrudStore } from '../hooks/useCrudStore';
import { CrudModal } from '../components/CrudModal';

export default function Dashboard() {
  const { items } = useCrudStore();
  const [activeTab, setActiveTab] = useState('challenge');
  const [dashboardItems, setDashboardItems] = useState<any[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [socket, setSocket] = useState<any>(null);
  const [isCrudModalOpen, setIsCrudModalOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<any>(null);
  const navigate = useNavigate();
  const { fetchItems } = useCrudStore();

  const fetchDashboardItems = async () => {
    try {
      const response = await fetch('/api/dashboard-items', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
        return;
      }
      if (response.ok) {
        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
          throw new Error('Server returned non-JSON response');
        }
        const data = await response.json();
        setDashboardItems(data);
        // If activeTab is not in data, set to first item
        if (data.length > 0 && !data.find((item: any) => item.type === activeTab)) {
          setActiveTab(data[0].type);
        }
      }
    } catch (error) {
      console.error('Error fetching dashboard items:', error);
    }
  };

  useEffect(() => {
    if (activeTab) {
      fetchItems(activeTab);
    }
  }, [activeTab, fetchItems]);

  const addDashboardItem = async (type: string, label: string) => {
    try {
      await fetch('/api/dashboard-items', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}` 
        },
        body: JSON.stringify({ type, label, order: dashboardItems.length })
      });
      fetchDashboardItems();
    } catch (error) {
      console.error('Error adding item:', error);
    }
  };

  const deleteDashboardItem = async (id: string) => {
    try {
      await fetch(`/api/dashboard-items/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      fetchDashboardItems();
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const updateDashboardItem = async (id: string, label: string) => {
    try {
      await fetch(`/api/dashboard-items/${id}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}` 
        },
        body: JSON.stringify({ label })
      });
      fetchDashboardItems();
    } catch (error) {
      console.error('Error updating item:', error);
    }
  };

  const moveDashboardItem = async (id: string, direction: 'up' | 'down') => {
    const index = dashboardItems.findIndex(item => item.id === id);
    if (index === -1) return;
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === dashboardItems.length - 1) return;

    const newIndex = direction === 'up' ? index - 1 : index + 1;
    const item1 = dashboardItems[index];
    const item2 = dashboardItems[newIndex];

    try {
      await Promise.all([
        fetch(`/api/dashboard-items/${item1.id}`, {
          method: 'PATCH',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}` 
          },
          body: JSON.stringify({ order: newIndex })
        }),
        fetch(`/api/dashboard-items/${item2.id}`, {
          method: 'PATCH',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}` 
          },
          body: JSON.stringify({ order: index })
        })
      ]);
      fetchDashboardItems();
    } catch (error) {
      console.error('Error moving item:', error);
    }
  };

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('sigma-theme');
    return saved ? JSON.parse(saved) : {
      primary: '#2563eb',
      sidebar: '#141414',
      bg: '#fcfcfc',
      text: '#141414',
    };
  });
  const mainRef = useRef<HTMLElement>(null);
  const printRef = useRef<HTMLDivElement>(null);

  // Auth check
  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (!token || !savedUser) {
      navigate('/login');
    } else {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      fetchDashboardItems();
      
      // Socket setup
      const newSocket = io(window.location.origin);
      newSocket.emit('join', parsedUser.companyId);
      
      newSocket.on('dashboardUpdate', () => {
        fetchDashboardItems();
      });

      setSocket(newSocket);

      return () => {
        newSocket.disconnect();
      };
    }
  }, [navigate]);

  // Update CSS variables and localStorage whenever theme changes
  useEffect(() => {
    Object.entries(theme).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--theme-${key}`, value as string);
    });
    localStorage.setItem('sigma-theme', JSON.stringify(theme));
  }, [theme]);

  // Scroll to top whenever activeTab changes
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeTab]);

  const updateDashboardItemContent = async (id: string, content: any) => {
    try {
      await fetch(`/api/dashboard-items/${id}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}` 
        },
        body: JSON.stringify({ content: JSON.stringify(content) })
      });
      fetchDashboardItems();
    } catch (error) {
      console.error('Error updating content:', error);
    }
  };

  const renderContent = () => {
    const activeItem = dashboardItems.find(item => item.type === activeTab);
    const content = activeItem?.content ? JSON.parse(activeItem.content) : null;
    const props = { 
      onNext: setActiveTab, 
      socket, 
      content, 
      onUpdateContent: (newContent: any) => activeItem && updateDashboardItemContent(activeItem.id, newContent),
      onEditItem: (item: any) => {
        setItemToEdit(item);
        setIsCrudModalOpen(true);
      },
      onOpenCrudModal: () => {
        setItemToEdit(null);
        setIsCrudModalOpen(true);
      }
    };
    switch (activeTab) {
      case 'challenge': return <Challenge {...props} />;
      case 'diagnosis': return <Diagnosis {...props} />;
      case 'bsc': return <DashboardBSC {...props} />;
      case 'pdca': return <PDCACycle {...props} />;
      case 'cobit': return <GovernanceCOBIT {...props} />;
      case 'compliance': return <ComplianceRisk {...props} />;
      case 'itil': return <ServiceITIL {...props} />;
      case 'rca': return <RootCauseAnalysis {...props} />;
      case 'eisenhower': return <EisenhowerMatrix {...props} />;
      case 'rice': return <RicePrioritization {...props} />;
      case 'agile': return <AgileOps {...props} />;
      case 'gantt': return <GanttRoadmap {...props} />;
      case 'gantt-pdca': return <RoadmapGanttPDCA {...props} />;
      case 'note': return <Note {...props} />;
      default: return <Challenge {...props} />;
    }
  };

  const exportAllToPdf = async () => {
    if (isExporting) return;
    setIsExporting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      const element = printRef.current;
      if (element) {
        const imgData = await domToJpeg(element, {
          quality: 0.95,
          scale: 2, 
          backgroundColor: theme.bg,
          width: 1200,
          height: element.scrollHeight,
        });

        if (!imgData) throw new Error('Falha ao gerar imagem');

        const pdfWidth = 210;
        const canvasWidth = 1200;
        const canvasHeight = element.scrollHeight;
        const pdfHeight = (canvasHeight * pdfWidth) / canvasWidth;

        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: [pdfWidth, pdfHeight]
        });

        pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
        pdf.save(`Plano_Estrategico_${user?.companyName || 'SIGMA'}.pdf`);
      }
    } catch (error) {
      console.error('Erro ao exportar PDF:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div 
      className="flex h-screen overflow-hidden font-sans"
      style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-text)' }}
    >
      <div className="fixed -left-[9999px] top-0 w-[1200px] bg-white z-[-1]">
        <PrintView ref={printRef} />
      </div>

      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen}
        onExportPdf={exportAllToPdf}
        isExporting={isExporting}
        theme={theme}
        setTheme={setTheme}
        user={user}
        onLogout={handleLogout}
        dashboardItems={dashboardItems}
        onAddItem={addDashboardItem}
        onUpdateItem={updateDashboardItem}
        onDeleteItem={deleteDashboardItem}
        onMoveItem={moveDashboardItem}
        onOpenCrudModal={() => {
          setItemToEdit(null);
          setIsCrudModalOpen(true);
        }}
        onEditItem={(item) => {
          setItemToEdit(item);
          setIsCrudModalOpen(true);
        }}
      />

      <CrudModal 
        isOpen={isCrudModalOpen}
        onClose={() => setIsCrudModalOpen(false)}
        sidebarId={activeTab}
        itemToEdit={itemToEdit}
      />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header 
          className="lg:hidden h-16 text-white flex items-center px-6 shrink-0 z-30"
          style={{ backgroundColor: 'var(--theme-sidebar)' }}
        >
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 hover:bg-white/10 rounded-lg"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="ml-4">
            <h1 className="text-sm font-bold tracking-tighter italic serif">SIGMA - {user.companyName}</h1>
          </div>
        </header>

        <main ref={mainRef} className="flex-1 overflow-y-auto p-6 md:p-12 lg:p-16 relative">
          {isExporting && (
            <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-[100] flex flex-col items-center justify-center text-center p-8">
              <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
              <h3 className="text-xl font-bold italic serif">Gerando Slides do Plano...</h3>
            </div>
          )}
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {renderContent()}
                <NextStepButton currentTab={activeTab} onNext={setActiveTab} />
              </motion.div>
            </AnimatePresence>
          </div>
          
          <footer className="mt-24 pt-8 border-t border-black/5 text-[10px] uppercase tracking-widest opacity-30 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <span>Plano Estratégico de Governança de TI - {user.companyName}</span>
            </div>
            <div>© 2026 SIGMA Framework</div>
          </footer>
        </main>
      </div>

      <AIAdvisor dashboardData={{ activeTab, items }} />
    </div>
  );
}
