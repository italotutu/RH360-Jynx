import { Project, Employee, PurchaseOrder, RHProcess, RHRequest, RolePermissionMatrix, Group, Job, Application, Task, Announcement, BenefitConfig } from './types';

export const INITIAL_PROJECTS: Project[] = [
  { 
    id: 'PROC-2025-0432', 
    customer: 'Felipe Albuquerque', 
    power: 'Admissão', 
    value: 'R$ 8.500,00', 
    status: 'Em engenharia', 
    step: 'Engenharia', 
    manager: 'Ricardo Silva', 
    pending: 'Assinatura contrato',
    revenue: 'R$ 8.500,00',
    margin: 'R$ 0,00',
    marginPct: '0%',
    financialStatus: 'Aguardando onboarding',
    dateCreated: '11/05/2025',
    kit: 'Analista de Sistemas Pleno',
    seller: 'Ana Paula Lima'
  }
];

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'COLAB-001',
    name: 'Ricardo Silva',
    email: 'ricardo.silva@rh360.com.br',
    phone: '(11) 99888-7766',
    address: 'Av. Paulista, 1000',
    city: 'São Paulo',
    state: 'SP',
    department: 'Diretoria',
    role: 'Diretor de RH',
    branch: 'Matriz SP',
    company: 'RH360 Corporate',
    status: 'Ativo',
    admissionDate: '2015-05-10',
    birthDate: '1980-07-20',
    salary: 25000,
    manager: 'Conselho Admin',
    costCenter: 'ADM-0053',
    registration: '000001',
    cpf: '123.456.789-00',
    avatar: 'https://i.pravatar.cc/150?u=ricardo',
    dependents: [
      { id: 'dep1', name: 'Ana Silva', relationship: 'Cônjuge', birthDate: '1982-03-15', cpf: '***.***.***-11', status: 'Ativo', benefits: ['Plano de Saúde'] },
      { id: 'dep2', name: 'Pedro Silva', relationship: 'Filho(a)', birthDate: '2010-10-10', cpf: '***.***.***-22', status: 'Ativo', benefits: ['Plano de Saúde', 'Seguro de Vida'] }
    ],
    benefits: [
      { id: 'ben1', name: 'Vale Refeição', status: 'Ativo', enrollmentDate: '2015-05-10' },
      { id: 'ben2', name: 'Plano de Saúde', status: 'Ativo', enrollmentDate: '2015-05-10', linkedDependents: ['dep1', 'dep2'] }
    ],
    documents: [
      { id: 'doc1', type: 'RG', number: '12.345.678-9', issueDate: '2000-01-01', status: 'Válido', origin: 'Sistema' },
      { id: 'doc2', type: 'CPF', number: '123.456.789-00', status: 'Válido', origin: 'Sistema' },
      { id: 'doc3', type: 'CNH', number: '987654321', expiryDate: '2028-10-10', status: 'Válido', origin: 'Upload' }
    ],
    occupationalExams: [
      { id: 'ex1', type: 'Admissional', date: '2015-05-01', expiryDate: '2016-05-01', clinic: 'MedWork', status: 'Válido' },
      { id: 'ex2', type: 'Periódico', date: '2024-05-10', expiryDate: '2025-05-10', clinic: 'MedWork', status: 'Válido' }
    ],
    vacationRecords: [
      { 
        id: 'vac1', 
        acquisitivePeriod: '2023/2024', 
        daysEntitled: 30, 
        daysTaken: 15, 
        balance: 15, 
        scheduledVacation: '2024-12-20',
        history: [{ period: '2022/2023', days: 30, status: 'Gozado' }] 
      }
    ],
    movements: [
      { id: 'mov1', date: '2018-01-01', type: 'Promoção', from: 'Gerente RH', to: 'Diretor RH', previousRole: 'Gerente RH', newRole: 'Diretor RH', previousSalary: 18000, newSalary: 25000 }
    ],
    trainings: [
      { id: 'trn1', course: 'Liderança Estratégica', hours: '40h', date: '2023-06-15', status: 'Concluído' }
    ],
    auditLogs: [
      { id: 'log1', timestamp: '2024-07-10T10:00:00', user: 'Ana Souza', action: 'Alteração cadastral', field: 'Endereço', oldValue: 'Rua A', newValue: 'Av. Paulista, 1000' }
    ]
  },
  {
    id: 'COLAB-002',
    name: 'Ana Souza',
    email: 'ana.souza@rh360.com.br',
    phone: '(11) 98877-6655',
    address: 'Rua da Consolação, 500',
    city: 'São Paulo',
    state: 'SP',
    department: 'Recursos Humanos',
    role: 'Gerente de RH',
    branch: 'Matriz SP',
    company: 'RH360 Corporate',
    status: 'Ativo',
    admissionDate: '2018-01-15',
    birthDate: '1985-04-12',
    salary: 15000,
    manager: 'Ricardo Silva',
    costCenter: 'ADM-0053',
    registration: '100002',
    cpf: '234.567.890-11',
    avatar: 'https://i.pravatar.cc/150?u=ana',
    documents: [
      { id: 'doc4', type: 'PIS/PASEP', number: '123.45678.90-1', status: 'Válido', origin: 'Sistema' },
      { id: 'doc5', type: 'Comprovante de Endereço', number: '-', status: 'Próximo do vencimento', origin: 'Upload' }
    ],
    occupationalExams: [
      { id: 'ex3', type: 'Periódico', date: '2023-02-15', expiryDate: '2024-02-15', clinic: 'MedWork', status: 'Vencido' }
    ]
  },
  {
    id: 'COLAB-003',
    name: 'Carlos Oliveira',
    email: 'carlos.oli@rh360.com.br',
    phone: '(41) 97766-5544',
    address: 'Rua XV de Novembro, 100',
    city: 'Curitiba',
    state: 'PR',
    department: 'Vendas',
    role: 'Coordenador Comercial',
    branch: 'Filial PR',
    company: 'RH360 Corporate',
    status: 'Ativo',
    admissionDate: '2020-03-10',
    birthDate: '1988-09-25',
    salary: 9500,
    manager: 'Ricardo Silva',
    costCenter: 'COM-0100',
    registration: '100003',
    cpf: '345.678.901-22',
    avatar: 'https://i.pravatar.cc/150?u=carlos',
    trainings: [
      { id: 'trn2', course: 'Técnicas de Negociação', hours: '20h', date: '2024-01-20', status: 'Concluído' }
    ]
  },
  {
    id: 'COLAB-004',
    name: 'Mariana Santos',
    email: 'mariana.santos@rh360.com.br',
    phone: '(62) 96655-4433',
    address: 'Av. T-63, 1500',
    city: 'Goiânia',
    state: 'GO',
    department: 'Tecnologia',
    role: 'Analista de Sistemas',
    branch: 'Filial Goiânia',
    company: 'RH360 Corporate',
    status: 'Ativo',
    admissionDate: '2022-07-01',
    birthDate: '1995-12-05',
    salary: 7800,
    manager: 'Ricardo Silva',
    costCenter: 'TI-001',
    registration: '100004',
    cpf: '456.789.012-33',
    avatar: 'https://i.pravatar.cc/150?u=mariana'
  },
  {
    id: 'COLAB-005',
    name: 'Paulo Mendes',
    email: 'paulo.mendes@rh360.com.br',
    phone: '(11) 95544-3322',
    address: 'Rua Augusta, 2000',
    city: 'São Paulo',
    state: 'SP',
    department: 'Financeiro',
    role: 'Analista Financeiro',
    branch: 'Matriz SP',
    company: 'RH360 Corporate',
    status: 'Afastado',
    admissionDate: '2021-11-10',
    birthDate: '1990-03-30',
    salary: 8200,
    manager: 'Carlos Oliveira',
    costCenter: 'FIN-002',
    registration: '100005',
    cpf: '567.890.123-44',
    avatar: 'https://i.pravatar.cc/150?u=paulo'
  },
  {
    id: 'COLAB-006',
    name: 'Ana Paula',
    email: 'ana.paula@rh360.com.br',
    phone: '(11) 97766-1122',
    address: 'Rua das Flores, 123',
    city: 'São Paulo',
    state: 'SP',
    department: 'Vendas',
    role: 'Executiva de Vendas',
    branch: 'Matriz SP',
    company: 'RH360 Corporate',
    status: 'Ativo',
    admissionDate: '2023-01-10',
    birthDate: '1992-08-15',
    salary: 6500,
    manager: 'Carlos Oliveira',
    costCenter: 'COM-0100',
    registration: '100006',
    cpf: '678.901.234-55',
    avatar: 'https://i.pravatar.cc/150?u=anapaula',
    vacationRecords: [
      { 
        id: 'vac-ap', 
        acquisitivePeriod: '2023/2024', 
        daysEntitled: 30, 
        daysTaken: 0, 
        balance: 30, 
        history: [] 
      }
    ]
  }
];

export const INITIAL_PURCHASES: PurchaseOrder[] = [
  {
    id: 'PUR-2025-001',
    projectId: 'PRJ-1861',
    customerName: 'Condomínio Vila Verde',
    power: '15,12 kWp',
    supplier: 'Sinosolar',
    items: 'Painéis Jinko 550W, Inversor Growatt 15kW, Estrutura Romagnole',
    value: 'R$ 38.500,00',
    status: 'Recebido',
    date: '05/05/2025',
    deadline: '15/05/2025',
    responsible: 'Juliana Costa'
  },
  {
    id: 'PUR-2025-002',
    projectId: 'PRJ-1872',
    customerName: 'Mercado Bom Preço',
    power: '30,24 kWp',
    supplier: 'Suprimentos Tech',
    items: '48x Painéis Canadian 650W, 2x Inversores Fronius 15kW',
    value: 'R$ 74.200,00',
    status: 'Cotação aprovada',
    date: '10/05/2025',
    deadline: '25/05/2025',
    responsible: 'Juliana Costa'
  },
  {
    id: 'PUR-2025-003',
    projectId: 'PRJ-2025-0432',
    customerName: 'Felipe Albuquerque',
    power: '8,00 kWp',
    supplier: '-',
    items: '15 módulos 550W Canadian, 1 inversor 8kW GoodWe, Estrutura para telhado cerâmico',
    value: 'R$ 21.400,00',
    status: 'Em cotação',
    date: '19/05/2025',
    deadline: '-',
    responsible: 'Juliana Costa'
  }
];

export const initialPermissionMatrix: RolePermissionMatrix = {
  'Administrador': {
    'Painel de Controle': { view: true, create: true, edit: true, delete: true, approve: true },
    'CRM / Funil': { view: true, create: true, edit: true, delete: true, approve: true },
    'Clientes': { view: true, create: true, edit: true, delete: true, approve: true },
    'Orçamentos': { view: true, create: true, edit: true, delete: true, approve: true },
    'Projetos': { view: true, create: true, edit: true, delete: true, approve: true },
    'Engenharia': { view: true, create: true, edit: true, delete: true, approve: true },
    'Homologação': { view: true, create: true, edit: true, delete: true, approve: true },
    'Compras & Kit': { view: true, create: true, edit: true, delete: true, approve: true },
    'Obra & Campo': { view: true, create: true, edit: true, delete: true, approve: true },
    'Financeiro': { view: true, create: true, edit: true, delete: true, approve: true },
    'Manutenção': { view: true, create: true, edit: true, delete: true, approve: true },
    'Portal do Cliente': { view: true, create: true, edit: true, delete: true, approve: true },
    'IA & Documentos': { view: true, create: true, edit: true, delete: true, approve: true },
    'Integrações': { view: true, create: true, edit: true, delete: true, approve: true },
    'Parâmetros': { view: true, create: true, edit: true, delete: true, approve: true },
  },
  'Gestor Comercial': {
    'Painel de Controle': { view: true, create: false, edit: false, delete: false, approve: true },
    'CRM / Funil': { view: true, create: true, edit: true, delete: true, approve: true },
    'Clientes': { view: true, create: true, edit: true, delete: true, approve: true },
    'Orçamentos': { view: true, create: true, edit: true, delete: true, approve: true },
    'Projetos': { view: true, create: false, edit: false, delete: false, approve: false },
    'Engenharia': { view: false, create: false, edit: false, delete: false, approve: false },
    'Homologação': { view: false, create: false, edit: false, delete: false, approve: false },
    'Compras & Kit': { view: false, create: false, edit: false, delete: false, approve: false },
    'Obra & Campo': { view: false, create: false, edit: false, delete: false, approve: false },
    'Financeiro': { view: true, create: false, edit: false, delete: false, approve: false },
    'Manutenção': { view: false, create: false, edit: false, delete: false, approve: false },
    'Portal do Cliente': { view: false, create: false, edit: false, delete: false, approve: false },
    'IA & Documentos': { view: true, create: true, edit: true, delete: true, approve: true },
    'Integrações': { view: false, create: false, edit: false, delete: false, approve: false },
    'Parâmetros': { view: false, create: false, edit: false, delete: false, approve: false },
  },
  'Vendedor': {
    'Painel de Controle': { view: true, create: false, edit: false, delete: false, approve: false },
    'CRM / Funil': { view: true, create: true, edit: true, delete: false, approve: false },
    'Clientes': { view: true, create: true, edit: true, delete: false, approve: false },
    'Orçamentos': { view: true, create: true, edit: true, delete: false, approve: false },
    'Projetos': { view: true, create: false, edit: false, delete: false, approve: false },
    'Engenharia': { view: false, create: false, edit: false, delete: false, approve: false },
    'Homologação': { view: false, create: false, edit: false, delete: false, approve: false },
    'Compras & Kit': { view: false, create: false, edit: false, delete: false, approve: false },
    'Obra & Campo': { view: false, create: false, edit: false, delete: false, approve: false },
    'Financeiro': { view: false, create: false, edit: false, delete: false, approve: false },
    'Manutenção': { view: false, create: false, edit: false, delete: false, approve: false },
    'Portal do Cliente': { view: false, create: false, edit: false, delete: false, approve: false },
    'IA & Documentos': { view: true, create: true, edit: true, delete: false, approve: false },
    'Integrações': { view: false, create: false, edit: false, delete: false, approve: false },
    'Parâmetros': { view: false, create: false, edit: false, delete: false, approve: false },
  },
  'Engenharia': {
    'Painel de Controle': { view: true, create: false, edit: false, delete: false, approve: false },
    'CRM / Funil': { view: false, create: false, edit: false, delete: false, approve: false },
    'Clientes': { view: true, create: false, edit: false, delete: false, approve: false },
    'Orçamentos': { view: true, create: false, edit: false, delete: false, approve: false },
    'Projetos': { view: true, create: true, edit: true, delete: false, approve: true },
    'Engenharia': { view: true, create: true, edit: true, delete: true, approve: true },
    'Homologação': { view: true, create: true, edit: true, delete: true, approve: true },
    'Compras & Kit': { view: true, create: false, edit: false, delete: false, approve: false },
    'Obra & Campo': { view: true, create: false, edit: false, delete: false, approve: false },
    'Financeiro': { view: false, create: false, edit: false, delete: false, approve: false },
    'Manutenção': { view: true, create: false, edit: false, delete: false, approve: false },
    'Portal do Cliente': { view: false, create: false, edit: false, delete: false, approve: false },
    'IA & Documentos': { view: true, create: true, edit: true, delete: false, approve: false },
    'Integrações': { view: false, create: false, edit: false, delete: false, approve: false },
    'Parâmetros': { view: false, create: false, edit: false, delete: false, approve: false },
  },
  'Financeiro': {
    'Painel de Controle': { view: true, create: false, edit: false, delete: false, approve: false },
    'CRM / Funil': { view: false, create: false, edit: false, delete: false, approve: false },
    'Clientes': { view: true, create: false, edit: false, delete: false, approve: false },
    'Orçamentos': { view: true, create: false, edit: false, delete: false, approve: false },
    'Projetos': { view: true, create: false, edit: false, delete: false, approve: false },
    'Engenharia': { view: false, create: false, edit: false, delete: false, approve: false },
    'Homologação': { view: false, create: false, edit: false, delete: false, approve: false },
    'Compras & Kit': { view: true, create: true, edit: true, delete: true, approve: true },
    'Obra & Campo': { view: true, create: false, edit: false, delete: false, approve: false },
    'Financeiro': { view: true, create: true, edit: true, delete: true, approve: true },
    'Manutenção': { view: true, create: false, edit: false, delete: false, approve: false },
    'Portal do Cliente': { view: false, create: false, edit: false, delete: false, approve: false },
    'IA & Documentos': { view: true, create: true, edit: true, delete: false, approve: false },
    'Integrações': { view: false, create: false, edit: false, delete: false, approve: false },
    'Parâmetros': { view: false, create: false, edit: false, delete: false, approve: false },
  }
};

export const initialApprovalFlows = [
  { id: '1', process: 'Desconto comercial (Vendedor)', criterion: 'Até 3%', limitPercent: 3, approver: 'Automático', level: 0, active: true },
  { id: '2', process: 'Desconto comercial (Coordenador)', criterion: 'Até 7%', limitPercent: 7, approver: 'Coordenador Comercial', level: 1, active: true },
  { id: '3', process: 'Desconto comercial (Gestor)', criterion: 'Até 15%', limitPercent: 15, approver: 'Gestor Comercial', level: 2, active: true },
  { id: '4', process: 'Desconto comercial (Diretoria)', criterion: 'Acima de 15%', limitPercent: 100, approver: 'Diretoria', level: 3, active: true },
  { id: '5', process: 'Compra de kit', criterion: 'Qualquer valor', approver: 'Financeiro', level: 1, active: true },
];

export const INITIAL_GROUPS: Group[] = [
  {
    id: 'g1',
    nome: 'RH Recrutamento',
    setor: 'Recursos Humanos',
    escopo: 'Global',
    membros: ['u1', 'u2'],
    permissoes: {
      '1': { solicitar: true, executar: true, aprovar: true, ver: true, verSigiloso: true },
      '2': { solicitar: true, executar: true, aprovar: true, ver: true, verSigiloso: true }
    }
  },
  {
    id: 'g2',
    nome: 'Diretoria Financeira',
    setor: 'Financeiro',
    escopo: 'Empresa',
    membros: ['u3'],
    permissoes: {
      '7': { solicitar: true, executar: true, aprovar: true, ver: true, verSigiloso: true }
    }
  }
];

export const INITIAL_RH_PROCESSES: RHProcess[] = [
  { id: '1', name: 'Requisição de Vaga', description: 'Abertura de novas vagas ou substituições', icon: 'UserPlus', pendingCount: 4, ativo: true, category: 'Recrutamento', viewType: 'request', roles: { employee: false, manager: true, hr: true, director: true }, etapas: ['Abertura', 'Aprovação Gestor', 'Aprovação Diretor', 'Validado'], aiConfig: { enabled: false, points: [{ id: '1-1', label: 'Triagem Automática', active: false }] } },
  { id: '2', name: 'Recrutamento e Seleção', description: 'Gestão de candidatos e funil de seleção', icon: 'Search', pendingCount: 12, ativo: true, category: 'Recrutamento', viewType: 'kanban', roles: { employee: false, manager: true, hr: true, director: false }, etapas: ['Triagem', 'Entrevista RH', 'Entrevista Técnica', 'Proposta'], aiConfig: { enabled: false, points: [{ id: '2-1', label: 'Matching de Perfil', active: false }] } },
  { id: '3', name: 'Admissão', description: 'Formalização da proposta e admissão', icon: 'CheckCircle2', pendingCount: 2, ativo: true, category: 'Recrutamento', viewType: 'request', roles: { employee: false, manager: true, hr: true, director: false }, etapas: ['Documentação', 'Exame Médico', 'Contrato', 'Finalizado'], aiConfig: { enabled: false, points: [{ id: '3-1', label: 'OCR de Documentos', active: false }] } },
  { id: '4', name: 'Onboarding', description: 'Checklist de integração de novos colaboradores', icon: 'Flag', pendingCount: 5, ativo: true, category: 'Recrutamento', viewType: 'checklist', roles: { employee: true, manager: true, hr: true, director: false }, etapas: ['Pré-admissão', 'Primeiro Dia', 'Primeira Semana', 'Primeiro Mês'], aiConfig: { enabled: false, points: [{ id: '4-1', label: 'Chatbot de Apoio', active: false }] } },
  { id: '5', name: 'Recebimento de VR/VA', description: 'Confirmação mensal de recebimento de benefícios', icon: 'CreditCard', pendingCount: 0, ativo: true, category: 'Benefícios', viewType: 'receipt', roles: { employee: true, manager: false, hr: true, director: false }, etapas: ['Solicitado', 'Processado', 'Entregue'], aiConfig: { enabled: false, points: [{ id: '5-1', label: 'Conciliação Automática', active: false }] } },
  { id: '6', name: 'Gestão de Dependentes', description: 'Inclusão ou alteração de dependentes', icon: 'Users', pendingCount: 1, ativo: true, category: 'Benefícios', viewType: 'request', roles: { employee: true, manager: false, hr: true, director: false }, etapas: ['Solicitado', 'Validação RH', 'Concluído'], aiConfig: { enabled: false, points: [{ id: '6-1', label: 'Validar Parentesco', active: false }] } },
  { id: '7', name: 'Alteração de Cargos e Salários', description: 'Promoções e ajustes salariais', icon: 'TrendingUp', pendingCount: 3, ativo: true, category: 'Carreira', viewType: 'request', roles: { employee: false, manager: true, hr: true, director: true }, etapas: ['Solicitado', 'Análise RH', 'Aprovação Financeira', 'Aprovação Diretor', 'Concluído'], aiConfig: { enabled: false, points: [{ id: '7-1', label: 'Análise de Mercado', active: false }] } },
  { id: '8', name: 'Prestação de Contas', description: 'Reembolso de despesas e viagens', icon: 'DollarSign', pendingCount: 8, ativo: true, category: 'Operacional', viewType: 'request', roles: { employee: true, manager: true, hr: true, director: false }, etapas: ['Enviado', 'Validação Gestor', 'Audit RH', 'Pagamento'], aiConfig: { enabled: false, points: [{ id: '8-1', label: 'Leitura de Recibos', active: false }] } },
  { id: '9', name: 'Solicitação de Férias', description: 'Agendamento de descanso anual', icon: 'Palmtree', pendingCount: 15, ativo: true, category: 'Benefícios', viewType: 'request', roles: { employee: true, manager: true, hr: true, director: false }, etapas: ['Solicitado', 'Aprovação Gestor', 'Agendado'], aiConfig: { enabled: false, points: [{ id: '9-1', label: 'Verificar Escala', active: false }] } },
  { id: '10', name: 'Medida Disciplinar', description: 'Advertências, suspensões e registros disciplinares', icon: 'AlertCircle', pendingCount: 1, ativo: true, category: 'Operacional', viewType: 'request', roles: { employee: false, manager: true, hr: true, director: false }, etapas: ['Registro', 'Ciência Colaborador', 'Arquivado'], aiConfig: { enabled: false, points: [{ id: '10-1', label: 'Sugestão de Texto', active: false }] } },
  { id: '11', name: 'Movimentação de Pessoal', description: 'Transferências entre unidades ou departamentos', icon: 'Move', pendingCount: 2, ativo: true, category: 'Operacional', viewType: 'request', roles: { employee: false, manager: true, hr: true, director: false }, etapas: ['Solicitado', 'Aprovação Origem', 'Aprovação Destino', 'Efetivado'], aiConfig: { enabled: false, points: [{ id: '11-1', label: 'Impacto Logístico', active: false }] } },
  { id: '12', name: 'Gestão de Horas Extra', description: 'Autorização e controle de jornada extra', icon: 'Clock', pendingCount: 6, ativo: true, category: 'Operacional', viewType: 'request', roles: { employee: true, manager: true, hr: true, director: false }, etapas: ['Solicitado', 'Aprovação Gestor', 'Processado'], aiConfig: { enabled: false, points: [{ id: '12-1', label: 'Previsão de Custo', active: false }] } },
  { id: '13', name: 'Gestão de Hierarquia', description: 'Estrutura organizacional e departamentos', icon: 'Shield', pendingCount: 0, ativo: true, category: 'Operacional', viewType: 'hierarchy', roles: { employee: false, manager: false, hr: true, director: true }, etapas: ['Alteração', 'Aprovação Board', 'Publicado'], aiConfig: { enabled: false, points: [{ id: '13-1', label: 'Validar Estrutura', active: false }] } },
  { id: '14', name: 'Treinamento', description: 'Inscrição e registro de capacitações', icon: 'GraduationCap', pendingCount: 0, ativo: true, category: 'Carreira', viewType: 'request', roles: { employee: true, manager: true, hr: true, director: false }, etapas: ['Inscrição', 'Realização', 'Certificação'], aiConfig: { enabled: false, points: [{ id: '14-1', label: 'Sugestão de Trilhas', active: false }] } },
  { id: '15', name: 'Solicitação de Desligamento', description: 'Rescisão de contrato de trabalho', icon: 'UserMinus', pendingCount: 1, ativo: true, category: 'Desligamento', viewType: 'request', roles: { employee: false, manager: true, hr: true, director: true }, etapas: ['Solicitado', 'Aprovação Diretor', 'Entrevista Desligamento', 'Rescisão'], aiConfig: { enabled: false, points: [{ id: '15-1', label: 'Análise de Turnover', active: false }] } },
];

export const INITIAL_RH_REQUESTS: RHRequest[] = [
  {
    id: 'req1',
    numero: 'RH-2026-0001',
    tipoProcesso: '1',
    origem: 'manual',
    solicitante: 'Marcos Vinicius',
    alvo: 'Vaga Reposição',
    empresa: 'Matriz',
    filial: 'São Paulo',
    centroCusto: 'Tecnologia',
    status: 'Em Análise',
    etapaAtual: 'Aprovação Gestor',
    responsavelAtual: 'Gestor Direto',
    slaVencimento: '2026-07-15T10:00:00',
    slaStatus: 'normal',
    historico: [
      { id: 'h1', autor: 'Marcos Vinicius', etapa: 'Abertura', de: 'Rascunho', para: 'Enviada', dataHora: '2026-07-10T14:30:00' },
      { id: 'h2', autor: 'Sistema', etapa: 'Aprovação Gestor', de: 'Enviada', para: 'Em Análise', dataHora: '2026-07-10T14:35:00' }
    ],
    data: { cargo: 'Analista', motivoAdmissao: 'Aumento de Quadro', localTrabalho: 'São Paulo', nºVagas: 1, salarioSugerido: 8500, tipoAdmissao: 'CLT' },
    attachments: [],
    createdAt: '2026-07-10T14:30:00'
  },
  {
    id: 'req2',
    numero: 'RH-2026-0002',
    tipoProcesso: '9',
    origem: 'manual',
    solicitante: 'Ana Paula',
    alvo: 'Ana Paula',
    empresa: 'Matriz',
    filial: 'Curitiba',
    centroCusto: 'RH',
    status: 'Aprovada',
    etapaAtual: 'Agendado',
    responsavelAtual: 'RH',
    slaVencimento: '2026-07-12T18:00:00',
    slaStatus: 'critical',
    historico: [
      { id: 'h3', autor: 'Ana Paula', etapa: 'Solicitado', de: 'Rascunho', para: 'Enviada', dataHora: '2026-07-08T09:00:00' },
      { id: 'h4', autor: 'Carlos Magno', etapa: 'Aprovação Gestor', de: 'Em Análise', para: 'Aprovada', comentario: 'Férias autorizadas conforme planejado.', dataHora: '2026-07-11T16:00:00' }
    ],
    data: { dataInicio: '2026-08-01', dataFim: '2026-08-15', tipoFerias: 'Integral', abonoPecuniario: false },
    attachments: [],
    createdAt: '2026-07-08T09:00:00'
  }
];

export const INITIAL_JOBS: Job[] = [
  { id: 'v1', title: 'Desenvolvedor Full Stack Sênior', department: 'Tecnologia', location: 'São Paulo (Híbrido)', status: 'Aberta', type: 'CLT', salaryRange: 'R$ 15.000 - R$ 20.000', createdAt: '2026-06-01' },
  { id: 'v2', title: 'Analista de Marketing Pleno', department: 'Marketing', location: 'Remoto', status: 'Aberta', type: 'CLT', salaryRange: 'R$ 6.000 - R$ 8.000', createdAt: '2026-06-15' },
  { id: 'v3', title: 'Gerente de Projetos', department: 'Operações', location: 'Curitiba', status: 'Pausada', type: 'PJ', salaryRange: 'R$ 12.000 - R$ 15.000', createdAt: '2026-05-20' },
];

export const INITIAL_APPLICATIONS: Application[] = [
  { id: 'c1', jobId: 'v1', candidateName: 'Alice Souza', email: 'alice.souza@email.com', status: 'Entrevista', source: 'LinkedIn', appliedAt: '2026-06-10' },
  { id: 'c2', jobId: 'v1', candidateName: 'Bruno Lima', email: 'bruno.lima@email.com', status: 'Triagem', source: 'Indicação', appliedAt: '2026-06-12' },
  { id: 'c3', jobId: 'v2', candidateName: 'Carla Dias', email: 'carla.dias@email.com', status: 'Teste Técnico', source: 'Gupy', appliedAt: '2026-06-18' },
];

export const INITIAL_TASKS: Task[] = [
  { id: 't1', title: 'Aprovar Solicitação de Férias', description: 'Revisar pedido de Ana Paula', assignedTo: 'u1', dueDate: '2026-07-20', status: 'Pendente', priority: 'Média', relatedRequestId: 'req2', createdAt: '2026-07-14' },
  { id: 't2', title: 'Triagem de Candidatos', description: 'Avaliar novos currículos para a vaga de Dev', assignedTo: 'u1', dueDate: '2026-07-16', status: 'Em Andamento', priority: 'Alta', createdAt: '2026-07-13' },
  { id: 't3', title: 'Confirmar recebimento VR', description: 'Check mensal de benefícios', assignedTo: 'u2', dueDate: '2026-07-30', status: 'Pendente', priority: 'Baixa', createdAt: '2026-07-01' },
  { id: 't4', title: 'Aprovar Mudança de Cargo', description: 'Aprovação pendente na fila do grupo de RH', assignedTo: 'Grupo', dueDate: '2026-07-25', status: 'Pendente', priority: 'Média', createdAt: '2026-07-14' },
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  { id: 'a1', title: 'Novo Plano de Saúde', content: 'A partir do mês que vem teremos novos benefícios...', author: 'RH', date: '2026-07-10', category: 'RH', priority: 'Importante' },
  { id: 'a2', title: 'Happy Hour Mensal', content: 'Nesta sexta-feira teremos nosso encontro...', author: 'Marketing', date: '2026-07-12', category: 'Evento', priority: 'Normal' },
];

export const INITIAL_BENEFITS: BenefitConfig[] = [
  { id: 'b1', name: 'Vale Refeição', provider: 'Sodexo', type: 'Refeição', active: true },
  { id: 'b2', name: 'Plano de Saúde', provider: 'Unimed', type: 'Saúde', active: true },
  { id: 'b3', name: 'Seguro de Vida', provider: 'Prudential', type: 'Seguro', active: false },
];
export const menuModules = [
  { id: 'dashboard', label: 'Dashboard RH', icon: 'LayoutDashboard', active: true, essential: true },
  { id: 'requests', label: 'Minhas Solicitações', icon: 'FileText', active: true },
  { id: 'approvals', label: 'Aprovações', icon: 'CheckCircle2', active: true },
  { id: 'tasks', label: 'Central de Tarefas', icon: 'ListTodo', active: true },
  { id: 'employees', label: 'Colaboradores', icon: 'Users', active: true },
  { id: 'profile-360', label: 'Perfil 360', icon: 'UserCircle', active: true },
  { id: 'hr-processes', label: 'Hub de Processos', icon: 'ClipboardList', active: true },
  { id: 'intranet', label: 'Intranet', icon: 'Globe', active: true },
  { id: 'integrations', label: 'Integrações', icon: 'Zap', active: true },
  { id: 'admin', label: 'Configurações', icon: 'Settings', active: true, essential: true },
  { id: 'reports', label: 'Relatórios', icon: 'BarChart3', active: true },
];
