import React, { useState } from 'react';
import { 
  ClipboardList, FileText, CheckCircle2, Search, Filter, 
  Plus, Eye, Clock, AlertCircle, ArrowRight, User, Users,
  Briefcase, TrendingUp, UserMinus, Move, Scale, UserPlus,
  Palmtree, FileCheck, DollarSign, Shield, GraduationCap,
  CreditCard, Laptop, Watch, ChevronRight, X, Download,
  Paperclip, MessageSquare, History, Check, CornerUpLeft,
  MoreHorizontal, Flag, Activity, Target
} from 'lucide-react';
import { RHProcess, RHRequest, RequestStatus, SlaStatus, ProcessPermission, HistoryEntry, Job, Task } from '../types';
import { INITIAL_RH_PROCESSES, INITIAL_RH_REQUESTS } from '../data';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';
import { Avatar, SLABar, EmptyState } from './ui/Misc';
import RHRequestForm from './RHRequestForm';
import { Modal } from './ui/Misc';
import { useAppConfig } from '../contexts/AppConfigContext';
import { useToast } from './ToastContext';
import { FormRenderer } from './FormRenderer';

const statusVariants: Record<string, 'blue' | 'amber' | 'green' | 'red' | 'purple' | 'gray'> = {
  'Rascunho': 'gray',
  'Enviada': 'blue',
  'Em Análise': 'amber',
  'Devolvida': 'purple',
  'Aprovada': 'green',
  'Reprovada': 'red',
  'Concluída': 'green',
  'Cancelada': 'red',
};

const iconMap: Record<string, any> = {
  'UserPlus': <UserPlus />,
  'Search': <Search />,
  'CheckCircle2': <CheckCircle2 />,
  'Flag': <Flag />,
  'Palmtree': <Palmtree />,
  'TrendingUp': <TrendingUp />,
  'Move': <Move />,
  'Activity': <Activity />,
  'UserMinus': <UserMinus />,
  'GraduationCap': <GraduationCap />,
  'Target': <Target />,
  'DollarSign': <DollarSign />,
  'CreditCard': <CreditCard />,
  'Users': <Users />,
  'Clock': <Clock />,
};

export default function RHRequests({ 
  initialTab = 'hub',
  initialProcessId
}: { 
  initialTab?: 'hub' | 'mine' | 'approvals',
  initialProcessId?: string
}) {
  const { config, updateConfig, createRequest } = useAppConfig();
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState<'hub' | 'mine' | 'approvals' | 'consultation'>(initialTab);

  // Helper to check permissions
  const hasPermission = (processId: string, permission: keyof ProcessPermission) => {
    const userGroups = config.grupos.filter(g => g.membros.includes(config.usuarioAtual.id));
    return userGroups.some(g => g.permissoes[processId]?.[permission]);
  };

  const [selectedProcess, setSelectedProcess] = useState<RHProcess | null>(
    initialProcessId ? config.processos.find(p => p.id === initialProcessId) || null : null
  );
  const isNewRequestOpen = config.isNewRequestModalOpen || false;
  const setIsNewRequestOpen = (open: boolean) => updateConfig({ isNewRequestModalOpen: open });
  const [isRequestFormOpen, setIsRequestFormOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'default' | 'kanban' | 'checklist' | 'receipt' | 'hierarchy'>('default');

  React.useEffect(() => {
    if (initialProcessId && config.processos.find(p => p.id === initialProcessId)) {
      const process = config.processos.find(p => p.id === initialProcessId)!;
      setSelectedProcess(process);
      setIsRequestFormOpen(true);
    }
  }, [initialProcessId]);

  const openDetail = (request: RHRequest) => {
    updateConfig({ currentRequestId: request.id });
  };

  const openProcess = (process: RHProcess) => {
    if (process.viewType === 'kanban') {
      setCurrentView('kanban');
    } else if (process.viewType === 'checklist') {
      setCurrentView('checklist');
    } else if (process.viewType === 'receipt') {
      setCurrentView('receipt');
    } else {
      setSelectedProcess(process);
      setIsRequestFormOpen(true);
    }
  };

  if (currentView !== 'default') {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <Button variant="ghost" leftIcon={<CornerUpLeft className="w-4 h-4" />} onClick={() => setCurrentView('default')}>
          Voltar para Hub
        </Button>
        {currentView === 'kanban' && <RecruitmentKanban />}
        {currentView === 'checklist' && <OnboardingChecklist />}
        {currentView === 'receipt' && <BenefitReceipt />}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader 
        title="Hub de Processos RH" 
        subtitle="Gerencie solicitações, admissões e movimentações de pessoal"
        actions={
          <Button leftIcon={<Plus size={18} />} onClick={() => setIsNewRequestOpen(true)}>Nova Solicitação</Button>
        }
      />

      <div className="flex gap-2 p-1 bg-gray-100/50 rounded-[12px] w-fit border border-[var(--color-brand-border)]">
        {[
          { id: 'hub', label: 'Hub de Processos', icon: <ClipboardList size={16} /> },
          { id: 'mine', label: 'Minhas Solicitações', icon: <FileText size={16} /> },
          { id: 'approvals', label: 'Minhas Aprovações', icon: <CheckCircle2 size={16} /> },
          { id: 'consultation', label: 'Consulta Global', icon: <Search size={16} /> },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-[8px] text-[13px] font-bold transition-all ${
              activeTab === tab.id 
                ? 'bg-white text-[var(--color-brand-primary)] shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        {activeTab === 'hub' && <ProcessHub onOpen={openProcess} />}
        {activeTab === 'mine' && <ConsultationPanel type="mine" onOpenDetail={openDetail} />}
        {activeTab === 'approvals' && <ConsultationPanel type="approvals" onOpenDetail={openDetail} />}
        {activeTab === 'consultation' && <ConsultationPanel type="global" onOpenDetail={openDetail} initialProcessId={selectedProcess?.id} />}
      </div>

      {/* New Request Modal */}
      <Modal isOpen={isNewRequestOpen} onClose={() => setIsNewRequestOpen(false)} title="Nova Solicitação">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-2">
          {config.processos.filter(p => p.ativo && hasPermission(p.id, 'solicitar')).map(process => (
            <button
              key={process.id}
              className="flex items-start gap-4 p-4 bg-gray-50 rounded-[12px] border border-[var(--color-brand-border)] hover:bg-white hover:border-[var(--color-brand-primary)] hover:shadow-md transition-all text-left group"
              onClick={() => {
                setIsNewRequestOpen(false);
                setSelectedProcess(process);
                setIsRequestFormOpen(true);
              }}
            >
              <div className="p-3 bg-white rounded-[8px] shadow-sm text-gray-400 group-hover:text-[var(--color-brand-primary)] transition-colors">
                {React.cloneElement(iconMap[process.icon] || <ClipboardList />, { className: 'w-6 h-6' })}
              </div>
              <div>
                <p className="font-bold text-gray-900 leading-tight">{process.name}</p>
                <p className="text-[12px] text-gray-500 mt-1">{process.description}</p>
              </div>
            </button>
          ))}
        </div>
      </Modal>

      {isRequestFormOpen && selectedProcess && (
        <RHRequestForm 
          process={selectedProcess} 
          onClose={() => setIsRequestFormOpen(false)}
          onSubmit={(data) => {
            createRequest(selectedProcess.id, data);
            setIsRequestFormOpen(false);
            addToast(`Solicitação criada com sucesso!`, 'success');
          }}
        />
      )}
    </div>
  );
}

function ProcessHub({ onOpen }: { onOpen: (p: RHProcess) => void }) {
  const { config } = useAppConfig();

  // Helper to check permissions (duplicated here or extracted to utils)
  const hasPermission = (processId: string, permission: keyof ProcessPermission) => {
    const userGroups = config.grupos.filter(g => g.membros.includes(config.usuarioAtual.id));
    return userGroups.some(g => g.permissoes[processId]?.[permission]);
  };

  const filteredProcesses = config.processos.filter(p => p.ativo && hasPermission(p.id, 'ver'));

  if (filteredProcesses.length === 0) {
    return (
      <EmptyState 
        icon={<ClipboardList size={48} />}
        title="Nenhum processo disponível"
        description="Você não tem permissão para visualizar nenhum processo ou não há processos ativos no momento."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredProcesses.map(process => {
        const pendingCount = config.solicitacoes.filter(s => s.tipoProcesso === process.id && (s.status === 'Em Análise' || s.status === 'Enviada')).length;
        return (
          <Card key={process.id} className="p-6 group hover:border-[var(--color-brand-primary)] transition-all">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-gray-50 rounded-[8px] group-hover:bg-orange-50 group-hover:text-[var(--color-brand-primary)] transition-colors text-gray-400">
                {React.cloneElement(iconMap[process.icon] || <ClipboardList />, { className: 'w-6 h-6' })}
              </div>
              {pendingCount > 0 ? (
                <Badge variant="amber">{pendingCount} PENDÊNCIAS</Badge>
              ) : (
                <Badge variant="gray">{process.viewType === 'request' ? 'SOLICITAÇÃO' : 'GERENCIAL'}</Badge>
              )}
            </div>
            <h3 className="text-lg font-bold text-[var(--color-brand-text-primary)] mb-2">{process.name}</h3>
            <p className="text-[13px] text-[var(--color-brand-text-secondary)] mb-6 h-10 line-clamp-2">{process.description}</p>
            <Button 
              variant="outline"
              className="w-full"
              rightIcon={<ChevronRight className="w-4 h-4" />}
              onClick={() => onOpen(process)}
            >
              Acessar
            </Button>
          </Card>
        );
      })}
    </div>
  );
}

function ConsultationPanel({ type, onOpenDetail, initialProcessId }: { type: 'mine' | 'approvals' | 'global', onOpenDetail: (req: RHRequest) => void, initialProcessId?: string }) {
  const { config } = useAppConfig();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProcessId, setSelectedProcessId] = useState(initialProcessId || 'all');
  
  const requests = config.solicitacoes.filter(req => {
    // Search filter
    const matchesSearch = 
      req.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.alvo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.solicitante.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!matchesSearch) return false;

    // Process filter
    if (selectedProcessId !== 'all' && req.tipoProcesso !== selectedProcessId) return false;

    // Type filter
    if (type === 'mine') {
      return req.requesterId === config.usuarioAtual.id || req.solicitante === config.usuarioAtual.name;
    }
    if (type === 'approvals') {
      // Logic for approvals: where I am the responsible one or it's pending for approval
      const isResponsible = req.responsavelAtual === config.usuarioAtual.role || 
                            config.usuarioAtual.groups.includes(req.responsavelAtual) ||
                            (req.responsavelAtual === 'Gestor Direto' && config.usuarioAtual.groups.includes('Gestores'));
      
      return (req.status === 'Em Análise' || req.status === 'Enviada' || req.status === 'Devolvida') && isResponsible;
    }
    return true; // global
  });

  const stats = {
    total: requests.length,
    slaEstourado: requests.filter(r => r.slaStatus === 'critical').length,
    emAnalise: requests.filter(r => r.status === 'Em Análise').length,
  };

  return (
    <div className="space-y-6">
      {/* Indicadores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 bg-white border-l-4 border-l-blue-500">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Total de Processos</p>
          <p className="text-2xl font-black text-gray-900">{stats.total}</p>
        </Card>
        <Card className="p-4 bg-white border-l-4 border-l-red-500">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">SLA Estourado</p>
          <p className="text-2xl font-black text-red-600">{stats.slaEstourado}</p>
        </Card>
        <Card className="p-4 bg-white border-l-4 border-l-amber-500">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Em Análise</p>
          <p className="text-2xl font-black text-amber-600">{stats.emAnalise}</p>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="p-6 border-b border-[var(--color-brand-border)] flex flex-wrap gap-4 items-center justify-between bg-gray-50/30">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Buscar por Nº ou Alvo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none transition-all focus:border-[var(--color-brand-primary)]"
            />
          </div>
          <div className="flex items-center gap-2">
            <select 
              className="bg-white border border-[var(--color-brand-border)] rounded-[8px] px-3 py-2 text-[12px] font-bold outline-none"
              value={selectedProcessId}
              onChange={(e) => setSelectedProcessId(e.target.value)}
            >
              <option value="all">Todos Processos</option>
              {config.processos.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            <select className="bg-white border border-[var(--color-brand-border)] rounded-[8px] px-3 py-2 text-[12px] font-bold outline-none">
              <option>Todos Status</option>
            </select>
            <Button variant="ghost" size="sm" leftIcon={<Filter className="w-4 h-4" />}>Filtros</Button>
          </div>
        </div>
        {requests.length > 0 ? (
          <Table 
            columns={[
              { header: 'Nº SOLICITAÇÃO', accessor: 'numero', render: (val) => <span className="font-mono text-[12px] font-bold text-gray-500">{val}</span> },
              { header: 'ALVO / PROCESSO', accessor: 'alvo', render: (val, row) => {
                const process = config.processos.find(p => p.id === row.tipoProcesso);
                const targetDisplay = (row.tipoProcesso === '1' && row.data?.cargo) ? `Vaga: ${row.data.cargo}` : val;
                return (
                  <div>
                    <p className="font-bold text-[13px] text-gray-900">{targetDisplay}</p>
                    <p className="text-[11px] text-gray-500">{process?.name}</p>
                  </div>
                );
              }},
              { header: 'CENTRO DE CUSTO', accessor: 'centroCusto', render: (val) => (
                <span className="text-[12px] font-bold text-gray-600">{val}</span>
              )},
              { header: 'ETAPA / RESPONSÁVEL', accessor: 'etapaAtual', render: (val, row) => (
                <div>
                  <p className="font-bold text-[13px] text-gray-700">{val}</p>
                  <p className="text-[11px] font-bold text-blue-600 uppercase">{row.responsavelAtual}</p>
                </div>
              )},
              { header: 'STATUS', accessor: 'status', render: (val) => <Badge variant={statusVariants[val] || 'gray'}>{val}</Badge> },
              { header: 'ORIGEM', accessor: 'origem', render: (val) => (
                <span className="text-[11px] font-bold text-gray-400 uppercase">{val}</span>
              )},
              { header: 'SLA', accessor: 'slaStatus', render: (val, row) => (
                <div className="flex flex-col items-center gap-1">
                  <SLABar progress={val === 'critical' ? 95 : val === 'warning' ? 70 : 40} />
                  <span className="text-[10px] font-bold text-gray-400">Aging: 2d</span>
                </div>
              )},
              { header: '', accessor: 'id', render: (_, row) => (
                <Button variant="ghost" size="icon" onClick={() => onOpenDetail(row)}>
                  <Eye className="w-5 h-5 text-gray-400" />
                </Button>
              )}
            ]}
            data={requests}
          />
        ) : (
          <EmptyState 
            icon={<Search size={40} />}
            title="Nada encontrado aqui ainda"
            description={searchTerm ? `Nenhuma solicitação corresponde aos termos "${searchTerm}".` : "Parece que não há solicitações registradas nesta visualização."}
            className="border-none bg-white rounded-none"
          />
        )}
      </Card>
    </div>
  );
}


function RecruitmentKanban() {
  const columns = ['Triagem', 'Prova', 'Entrevista', 'Aprovado', 'Reprovado'];
  const candidates = [
    { id: 'C1', name: 'Alvaro Mendes', column: 'Triagem', role: 'Vaga: Analista BI' },
    { id: 'C2', name: 'Carla Dias', column: 'Entrevista', role: 'Vaga: Analista BI' },
    { id: 'C3', name: 'Diego Ramos', column: 'Prova', role: 'Vaga: Analista BI' },
    { id: 'C4', name: 'Eliana Costa', column: 'Aprovado', role: 'Vaga: Analista BI' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Recrutamento e Seleção"
        subtitle="Gerencie o pipeline de candidatos ativos."
        actions={
          <select className="bg-white border border-[var(--color-brand-border)] rounded-[8px] px-4 py-2 text-[13px] font-bold outline-none focus:ring-2 focus:ring-orange-500/20">
            <option>Filtrar por Vaga: Analista BI</option>
          </select>
        }
      />
      <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
        {columns.map(col => (
          <div key={col} className="min-w-[280px] flex-1">
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="label-caps opacity-60">{col}</h3>
              <Badge variant="gray">{candidates.filter(c => c.column === col).length}</Badge>
            </div>
            <div className="space-y-3 p-2 bg-gray-50 rounded-[12px] min-h-[500px] border border-[var(--color-brand-border)]">
              {candidates.filter(c => c.column === col).map(cand => (
                <Card key={cand.id} className="p-4 cursor-pointer hover:border-[var(--color-brand-primary)] transition-all group">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-bold text-[13px] text-gray-900 group-hover:text-[var(--color-brand-primary)] transition-colors">{cand.name}</p>
                    <MoreHorizontal className="w-4 h-4 text-gray-300" />
                  </div>
                  <p className="text-[11px] font-bold text-gray-400 uppercase mb-4">{cand.role}</p>
                  <Button variant="ghost" size="sm" className="w-full text-blue-600" leftIcon={<Paperclip size={14} />}>
                    Ver Currículo
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OnboardingChecklist() {
  const items = [
    { id: 1, task: 'Liberar acessos aos sistemas', owner: 'TI', done: true, date: '11/07/2026' },
    { id: 2, task: 'Entregar notebook e periféricos', owner: 'TI', done: true, date: '11/07/2026' },
    { id: 3, task: 'Treinamento inicial de cultura', owner: 'RH', done: false, date: '-' },
    { id: 4, task: 'Treinamento de segurança da info', owner: 'TI', done: false, date: '-' },
    { id: 5, task: 'Integração com a equipe', owner: 'Gestor', done: false, date: '-' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Onboarding: Felipe Albuquerque</h2>
        <p className="text-[var(--color-brand-text-secondary)] font-medium mt-2">Acompanhe as etapas de integração do novo colaborador.</p>
      </div>
      <Card className="overflow-hidden">
        <Table 
          columns={[
            { header: 'ITEM', accessor: 'task', render: (val) => <span className="font-bold text-[13px] text-gray-900">{val}</span> },
            { header: 'RESPONSÁVEL', accessor: 'owner', render: (val) => <span className="text-[13px] font-bold text-gray-600">{val}</span> },
            { header: 'STATUS', accessor: 'done', render: (val) => (
              <div className="flex justify-center">
                <input 
                  type="checkbox" 
                  checked={val} 
                  className="w-5 h-5 rounded border-gray-300 text-green-600 focus:ring-green-500" 
                  readOnly 
                />
              </div>
            )},
            { header: 'DATA CONCLUSÃO', accessor: 'date', render: (val) => <span className="text-[12px] font-bold text-gray-400">{val}</span> },
          ]}
          data={items}
        />
      </Card>
    </div>
  );
}

function BenefitReceipt() {
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="max-w-md mx-auto pt-20">
      <Card className="p-10 text-center space-y-8 !rounded-[32px] shadow-xl border-none">
        <div className="w-20 h-20 bg-orange-50 rounded-[20px] flex items-center justify-center text-[var(--color-brand-primary)] mx-auto">
          <CreditCard className="w-10 h-10" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Recebimento de VR/VA</h2>
          <p className="label-caps opacity-60 mt-2">Mês de Referência: Julho/2026</p>
        </div>
        <p className="text-[14px] text-gray-600 leading-relaxed font-medium">
          Confirmo que recebi os créditos referentes aos benefícios de Vale Refeição e Vale Alimentação para o mês vigente.
        </p>
        {!confirmed ? (
          <Button 
            className="w-full h-12"
            onClick={() => setConfirmed(true)}
          >
            Confirmar Recebimento
          </Button>
        ) : (
          <div className="flex items-center justify-center gap-3 py-4 bg-green-50 text-green-600 rounded-[12px] font-bold text-[14px]">
            <CheckCircle2 className="w-5 h-5" /> Confirmado com Sucesso
          </div>
        )}
      </Card>
    </div>
  );
}
