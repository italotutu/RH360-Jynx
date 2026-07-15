import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AppConfig, Company, User, Sector, CostCenter, RHProcess, ProcessDefinition, RHRequest, Task, Job, HistoryEntry, Announcement } from '../types';
import { 
  INITIAL_RH_PROCESSES, 
  INITIAL_RH_REQUESTS, 
  INITIAL_EMPLOYEES,
  INITIAL_JOBS,
  INITIAL_APPLICATIONS,
  INITIAL_TASKS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_BENEFITS,
  INITIAL_GROUPS,
  menuModules 
} from '../data';
import { PROCESS_DEFINITIONS } from '../processDefinitions';

interface AppConfigContextType {
  config: AppConfig;
  updateConfig: (updates: Partial<AppConfig>) => void;
  resetConfig: () => void;
  // Actions
  createRequest: (processId: string, data: any) => void;
  updateRequest: (requestId: string, updates: Partial<RHRequest>) => void;
  approveRequest: (requestId: string, comment?: string) => void;
  rejectRequest: (requestId: string, reason: string) => void;
  returnRequest: (requestId: string, reason: string) => void;
  completeTask: (taskId: string) => void;
  createAnnouncement: (announcement: Partial<Announcement>) => void;
  resetDemo: () => void;
}

const defaultCompany: Company = {
  id: '1',
  name: 'RH360 Corporate',
  document: '12.345.678/0001-90'
};

const defaultUser: User = {
  id: 'COLAB-001',
  name: 'Ricardo Silva',
  role: 'Diretor de RH',
  groups: ['Diretoria', 'RH', 'Aprovadores'],
  avatar: 'https://i.pravatar.cc/150?u=ricardo'
};

const INITIAL_STATE: AppConfig = {
  empresaAtual: defaultCompany,
  usuarioAtual: defaultUser,
  empresas: [defaultCompany],
  filiais: ['Matriz SP', 'Filial PR', 'Filial Goiânia'],
  centrosDeCusto: [
    { id: '1', name: 'Tecnologia', code: 'TI-001' },
    { id: '2', name: 'Administrativo', code: 'ADM-0053' },
    { id: '3', name: 'Comercial', code: 'COM-0100' },
  ],
  setores: [
    { id: '1', name: 'Desenvolvimento', manager: 'Ricardo Silva', branch: 'Matriz SP' },
    { id: '2', name: 'Departamento Pessoal', manager: 'Ana Souza', branch: 'Matriz SP' },
    { id: '3', name: 'Vendas Internas', manager: 'Carlos Oliveira', branch: 'Filial PR' },
  ],
  grupos: INITIAL_GROUPS,
  cargos: ['Analista', 'Coordenador', 'Gerente', 'Diretor'],
  modulos: menuModules.map(m => ({ id: m.id, label: m.label, ativo: m.active })),
  processos: INITIAL_RH_PROCESSES.map(p => ({
    ...p,
    trail: [
      { id: '1', name: 'Solicitação', actorType: 'Pessoa', actorId: 'Solicitante', sla: 24, slaUnit: 'h' },
      { id: '2', name: 'Aprovação Gestor', actorType: 'Papel', actorId: 'Gestor Direto', sla: 48, slaUnit: 'h' },
      { id: '3', name: 'Execução RH', actorType: 'Grupo', actorId: 'RH Operacional', sla: 72, slaUnit: 'h' }
    ],
    aiConfig: {
      enabled: false,
      points: [
        { id: 'p1', label: p.id === '2' ? 'Triagem de Currículo' : p.id === '8' ? 'Leitura de Comprovante' : 'Análise de Sentimento/Risco', active: false },
        { id: 'p2', label: 'Validação de Documentos', active: false }
      ]
    }
  })),
  processDefinitions: PROCESS_DEFINITIONS,
  solicitacoes: INITIAL_RH_REQUESTS,
  colaboradores: INITIAL_EMPLOYEES,
  vagas: INITIAL_JOBS,
  candidaturas: INITIAL_APPLICATIONS,
  tarefas: INITIAL_TASKS,
  comunicados: INITIAL_ANNOUNCEMENTS,
  beneficios: INITIAL_BENEFITS,
  integracoes: [
    { id: 'erp-1', name: 'SAP SuccessFactors', status: 'Conectado', type: 'ERP', lastSync: new Date().toISOString() },
    { id: 'bank-1', name: 'Itaú Empresas', status: 'Erro', type: 'Banco', lastSync: new Date().toISOString() },
  ],
  integracaoLogs: [],
  isNewRequestModalOpen: false,
  currentRequestId: null,
  selectedEmployeeId: null,
  appName: 'RH360',
  primaryColor: '#F26522',
  activeView: 'intranet',
  aiGlobalEnabled: false,
};

const AppConfigContext = createContext<AppConfigContextType | undefined>(undefined);

export function AppConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<AppConfig>(INITIAL_STATE);

  const updateConfig = (updates: Partial<AppConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  const resetConfig = () => {
    setConfig(INITIAL_STATE);
  };

  const createRequest = (processId: string, data: any) => {
    const process = config.processos.find(p => p.id === processId);
    if (!process) return;

    let trail = [...process.etapas];
    if (processId === '1') {
      // Regras de demonstração de alçada condicional
      trail = ['Solicitação', 'Análise RH', 'Gestor'];
      const temCustoAdicional = data.ajudaCusto || data.celular || data.veiculo || data.motivoAdmissao === 'Aumento de Quadro';
      const salarioAcimaDaFaixa = data.salarioSugerido > 10000; // Simulação de faixa
      
      if (temCustoAdicional || salarioAcimaDaFaixa) {
        trail.push('Diretoria');
      }
      trail.push('Conclusão');
    }

    const newRequest: RHRequest = {
      id: `req-${Date.now()}`,
      numero: `RH-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
      tipoProcesso: processId,
      origem: 'manual',
      solicitante: config.usuarioAtual.name,
      requesterId: config.usuarioAtual.id,
      alvo: data.alvo || data.cargo || data.colaborador || 'Nova Solicitação',
      empresa: data.empresa || config.empresaAtual.name,
      filial: data.filial || config.filiais[0],
      centroCusto: data.centroCusto || config.centrosDeCusto[0].name,
      status: 'Enviada',
      etapaAtual: trail[1] || 'Análise',
      responsavelAtual: trail[1] === 'Análise RH' ? 'RH' : 'Gestor Direto',
      slaVencimento: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      slaStatus: 'normal',
      trail: trail,
      historico: [
        { 
          id: `h-${Date.now()}`, 
          autor: config.usuarioAtual.name, 
          etapa: 'Abertura', 
          de: 'Rascunho', 
          para: 'Enviada', 
          dataHora: new Date().toISOString() 
        }
      ],
      data: data,
      attachments: [],
      createdAt: new Date().toISOString()
    };

    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: `Aprovar ${process.name}`,
      description: `Revisar solicitação de ${newRequest.solicitante}`,
      assignedTo: 'u1', // Simplified for demo
      dueDate: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      status: 'Pendente',
      priority: 'Média',
      relatedRequestId: newRequest.id,
      createdAt: new Date().toISOString()
    };

    setConfig(prev => ({
      ...prev,
      solicitacoes: [newRequest, ...prev.solicitacoes],
      tarefas: [newTask, ...prev.tarefas],
      processos: prev.processos.map(p => 
        p.id === processId ? { ...p, pendingCount: (p.pendingCount || 0) + 1 } : p
      )
    }));
  };

  const updateRequest = (requestId: string, updates: Partial<RHRequest>) => {
    setConfig(prev => {
      const req = prev.solicitacoes.find(r => r.id === requestId);
      let updatedProcessos = prev.processos;
      if (updates.status === 'Cancelada' && req && req.status !== 'Cancelada' && req.status !== 'Concluída' && req.status !== 'Reprovada') {
        updatedProcessos = prev.processos.map(p => 
          p.id === req.tipoProcesso ? { ...p, pendingCount: Math.max(0, p.pendingCount - 1) } : p
        );
      }
      return {
        ...prev,
        processos: updatedProcessos,
        solicitacoes: prev.solicitacoes.map(r => r.id === requestId ? { ...r, ...updates } : r)
      };
    });
  };

  const approveRequest = (requestId: string, comment?: string) => {
    const req = config.solicitacoes.find(r => r.id === requestId);
    const process = config.processos.find(p => p.id === req?.tipoProcesso);
    if (!req || !process) return;

    const trail = req.trail || process.etapas;
    const currentEtapaIdx = trail.indexOf(req.etapaAtual);
    const nextEtapa = trail[currentEtapaIdx + 1];
    const isFinal = currentEtapaIdx === trail.length - 1 || nextEtapa === 'Conclusão' || !nextEtapa;

    const historyEntry: HistoryEntry = {
      id: `h-${Date.now()}`,
      autor: config.usuarioAtual.name,
      etapa: req.etapaAtual,
      de: req.status,
      para: isFinal ? 'Concluída' : 'Em Análise',
      comentario: comment,
      dataHora: new Date().toISOString()
    };

    updateRequest(requestId, {
      status: isFinal ? 'Concluída' : 'Em Análise',
      etapaAtual: isFinal ? 'Concluída' : nextEtapa,
      historico: [...req.historico, historyEntry],
      responsavelAtual: isFinal ? '' : nextEtapa === 'Análise RH' ? 'RH' : nextEtapa === 'Gestor' ? 'Gestor Direto' : nextEtapa === 'Diretoria' ? 'Diretoria' : 'Sistema'
    });

    // Complete current task
    const currentTask = config.tarefas.find(t => t.relatedRequestId === requestId && t.status !== 'Concluída');
    if (currentTask) {
      completeTask(currentTask.id);
    }

    // Update pendingCount if final
    if (isFinal) {
      setConfig(prev => ({
        ...prev,
        processos: prev.processos.map(p => 
          p.id === req.tipoProcesso ? { ...p, pendingCount: Math.max(0, p.pendingCount - 1) } : p
        )
      }));
    }

    // Side effects on completion
    if (isFinal) {
      if (req.tipoProcesso === '1') { // Requisição de Vaga
        const jobId = `vaga-${Date.now()}`;
        const newJob: Job = {
          id: jobId,
          title: req.data.cargo || 'Nova Vaga',
          department: req.centroCusto,
          location: req.filial,
          status: 'Aberta',
          type: req.data.tipoAdmissao || 'CLT',
          requestId: req.id,
          createdAt: new Date().toISOString()
        };
        const newTask: Task = {
          id: `task-${Date.now()}`,
          title: `Triagem de Candidatos: ${newJob.title}`,
          description: `Avaliar novos currículos recebidos para a vaga de ${newJob.title}.`,
          assignedTo: config.usuarioAtual.id,
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'Pendente',
          priority: 'Alta',
          relatedRequestId: requestId,
          createdAt: new Date().toISOString()
        };
        setConfig(prev => ({ 
          ...prev, 
          vagas: [newJob, ...prev.vagas],
          tarefas: [newTask, ...prev.tarefas]
        }));
      }

      if (req.tipoProcesso === '7') { // Alteração de Cargos
        setConfig(prev => ({
          ...prev,
          colaboradores: prev.colaboradores.map(c => 
            c.name === req.alvo ? { ...c, role: req.data.cargoNovo || c.role, salary: req.data.salarioNovo || c.salary } : c
          )
        }));
      }

      if (req.tipoProcesso === '9') { // Solicitação de Férias
        const employeeId = req.data.employeeId;
        const targetEmployee = config.colaboradores.find(c => c.id === employeeId);
        
        if (targetEmployee && targetEmployee.vacationRecords && targetEmployee.vacationRecords.length > 0) {
          const dias = Number(req.data.diasSolicitados) || 0;
          
          // Criar pendência de ciência para o colaborador assinar
          const newTask: Task = {
            id: `task-${Date.now()}`,
            title: `Assinar Aviso de Férias`,
            description: `Por favor, assine eletronicamente o seu Aviso de Férias programado para ${new Date(req.data.dataInicio).toLocaleDateString('pt-BR')}.`,
            assignedTo: targetEmployee.id,
            dueDate: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
            status: 'Pendente',
            priority: 'Alta',
            relatedRequestId: requestId,
            createdAt: new Date().toISOString()
          };
          
          setConfig(prev => ({
            ...prev,
            tarefas: [newTask, ...prev.tarefas],
            colaboradores: prev.colaboradores.map(c => {
              if (c.id === employeeId) {
                const vr = [...(c.vacationRecords || [])];
                if (vr.length > 0) {
                  const updatedVr = { ...vr[0] };
                  updatedVr.daysTaken = (updatedVr.daysTaken || 0) + dias;
                  updatedVr.balance = (updatedVr.balance || 0) - dias;
                  updatedVr.scheduledVacation = `${new Date(req.data.dataInicio).toLocaleDateString('pt-BR')} a ${new Date(req.data.dataFim).toLocaleDateString('pt-BR')}`;
                  
                  // Add to history
                  updatedVr.history = [
                    {
                      period: `${new Date(req.data.dataInicio).toLocaleDateString('pt-BR')} a ${new Date(req.data.dataFim).toLocaleDateString('pt-BR')}`,
                      days: dias,
                      status: 'Programada'
                    },
                    ...(updatedVr.history || [])
                  ];

                  vr[0] = updatedVr;
                }
                return { ...c, vacationRecords: vr };
              }
              return c;
            })
          }));
        }
      }
    } else {
      // Create next task
      const newTask: Task = {
        id: `task-${Date.now()}`,
        title: `Processar ${process.name}`,
        description: `Execução da etapa ${nextEtapa} para ${req.numero}`,
        assignedTo: 'u2', // HR
        dueDate: new Date(Date.now() + 72 * 60 * 60 * 1000).toISOString(),
        status: 'Pendente',
        priority: 'Média',
        relatedRequestId: requestId,
        createdAt: new Date().toISOString()
      };
      setConfig(prev => ({ ...prev, tarefas: [newTask, ...prev.tarefas] }));
    }
  };

  const rejectRequest = (requestId: string, reason: string) => {
    const req = config.solicitacoes.find(r => r.id === requestId);
    if (!req) return;

    const historyEntry: HistoryEntry = {
      id: `h-${Date.now()}`,
      autor: config.usuarioAtual.name,
      etapa: req.etapaAtual,
      de: req.status,
      para: 'Reprovada',
      comentario: reason,
      dataHora: new Date().toISOString()
    };

    updateRequest(requestId, {
      status: 'Reprovada',
      historico: [...req.historico, historyEntry]
    });

    const currentTask = config.tarefas.find(t => t.relatedRequestId === requestId && t.status !== 'Concluída');
    if (currentTask) {
      completeTask(currentTask.id);
    }

    // Decrement pendingCount on rejection
    setConfig(prev => ({
      ...prev,
      processos: prev.processos.map(p => 
        p.id === req.tipoProcesso ? { ...p, pendingCount: Math.max(0, p.pendingCount - 1) } : p
      )
    }));
  };

  const returnRequest = (requestId: string, reason: string) => {
    const req = config.solicitacoes.find(r => r.id === requestId);
    const process = config.processos.find(p => p.id === req?.tipoProcesso);
    if (!req || !process) return;

    const historyEntry: HistoryEntry = {
      id: `h-${Date.now()}`,
      autor: config.usuarioAtual.name,
      etapa: req.etapaAtual,
      de: req.status,
      para: 'Devolvida',
      comentario: reason,
      dataHora: new Date().toISOString()
    };

    const trail = req.trail || process.etapas;

    updateRequest(requestId, {
      status: 'Devolvida',
      etapaAtual: trail[0] || 'Solicitado',
      historico: [...req.historico, historyEntry]
    });

    const currentTask = config.tarefas.find(t => t.relatedRequestId === requestId && t.status !== 'Concluída');
    if (currentTask) {
      completeTask(currentTask.id);
    }
  };

  const completeTask = (taskId: string) => {
    setConfig(prev => ({
      ...prev,
      tarefas: prev.tarefas.map(t => t.id === taskId ? { ...t, status: 'Concluída' } : t)
    }));
  };

  const createAnnouncement = (announcement: Partial<Announcement>) => {
    const newAnnouncement: Announcement = {
      id: `ann-${Date.now()}`,
      title: announcement.title || 'Novo Comunicado',
      content: announcement.content || '',
      author: config.usuarioAtual.name,
      date: new Date().toLocaleDateString('pt-BR'),
      category: announcement.category || 'RH',
      priority: announcement.priority || 'Normal',
      ...announcement
    };

    setConfig(prev => ({
      ...prev,
      comunicados: [newAnnouncement, ...prev.comunicados]
    }));
  };

   const resetDemo = () => {
    setConfig(INITIAL_STATE);
  };

  return (
    <AppConfigContext.Provider value={{ 
      config, 
      updateConfig, 
      resetConfig, 
      createRequest, 
      updateRequest, 
      approveRequest, 
      rejectRequest, 
      returnRequest, 
      completeTask,
      createAnnouncement,
      resetDemo 
    }}>
      {children}
    </AppConfigContext.Provider>
  );
}

export function useAppConfig() {
  const context = useContext(AppConfigContext);
  if (context === undefined) {
    throw new Error('useAppConfig must be used within an AppConfigProvider');
  }
  return context;
}
