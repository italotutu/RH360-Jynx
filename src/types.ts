export type OpportunityStatus = 
  | 'Novo lead' 
  | 'Em contato'
  | 'Conta de energia recebida'
  | 'Orçamento em elaboração' 
  | 'Proposta enviada' 
  | 'Em negociação' 
  | 'Fechado ganho' 
  | 'Fechado perdido';

export type BudgetStatus = 
  | 'Rascunho'
  | 'Em cálculo'
  | 'Aguardando aprovação'
  | 'Aprovado'
  | 'Proposta gerada'
  | 'Cancelado';

export type ProposalStatus = 
  | 'Rascunho' 
  | 'Enviada' 
  | 'Visualizada' 
  | 'Em assinatura'
  | 'Aceita' 
  | 'Recusada' 
  | 'Expirada';

export type ProjectStatus = 
  | 'Em engenharia' 
  | 'Em homologação' 
  | 'Em compras' 
  | 'Em obra' 
  | 'Concluído' 
  | 'Cancelado';

export type EngineeringStatus =
  | 'Pendente'
  | 'Em análise'
  | 'Aprovado'
  | 'Devolvido para revisão';

export type HomologationStatus = 
  | 'Documentação' 
  | 'Enviado' 
  | 'Em análise' 
  | 'Aprovado' 
  | 'Vistoria' 
  | 'Conectado' 
  | 'Reprovado';

export type PurchaseOrderStatus = 
  | 'Em cotação'
  | 'Cotação aprovada'
  | 'Pedido gerado'
  | 'Em trânsito'
  | 'Recebido parcial' 
  | 'Recebido' 
  | 'Cancelado';

export type WorkStatus = 
  | 'Agendada' 
  | 'Em execução' 
  | 'Concluída' 
  | 'Reagendada' 
  | 'Cancelada';

export type StockReserveStatus =
  | 'Reservado'
  | 'Baixado para obra'
  | 'Liberado'
  | 'Cancelado';

export type FinancialTransactionStatus =
  | 'Previsto'
  | 'Pago'
  | 'Recebido'
  | 'Atrasado'
  | 'Cancelado';

export type CommissionStatus =
  | 'Aguardando 1º recebimento'
  | 'A pagar'
  | 'Paga'
  | 'Cancelada';

export type TicketStatus =
  | 'Aberto'
  | 'Em atendimento'
  | 'Aguardando cliente'
  | 'Resolvido'
  | 'Encerrado';

export type AiDocStatus =
  | 'Recebido'
  | 'Em leitura'
  | 'Baixa confiança'
  | 'Confirmado'
  | 'Erro';

export type OmContractStatus =
  | 'Ativo'
  | 'A vencer'
  | 'Renovado'
  | 'Cancelado';

export interface Project {
  id: string;
  customer: string;
  power: string;
  value: string;
  status: ProjectStatus;
  step: 'Engenharia' | 'Homologação' | 'Compras' | 'Obra' | 'O&M' | 'Onboarding';
  manager: string;
  pending: string;
  revenue: string;
  margin: string;
  marginPct: string;
  financialStatus: string;
  dateCreated: string;
  kit?: string;
  seller?: string;
}

export interface Opportunity {
  id: string;
  customer: string;
  value: string;
  status: OpportunityStatus;
  seller: string;
  date: string;
  lossReason?: string;
}

export type EmployeeStatus = 
  | 'Ativo' 
  | 'Afastado' 
  | 'Pré-admissão' 
  | 'Desligado';

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  department: string;
  role: string;
  branch: string;
  company: string;
  status: EmployeeStatus;
  admissionDate: string;
  birthDate: string;
  salary: number;
  manager: string;
  costCenter: string;
  registration: string;
  cpf: string;
  avatar?: string;
  dependents?: Dependent[];
  benefits?: Benefit[];
  documents?: EmployeeDocument[];
  occupationalExams?: OccupationalExam[];
  vacationRecords?: VacationRecord[];
  movements?: EmployeeMovement[];
  trainings?: EmployeeTraining[];
  auditLogs?: AuditLog[];
}

export interface Dependent {
  id: string;
  name: string;
  relationship: string;
  birthDate: string;
  cpf: string; // masked
  benefits?: string[];
  status: 'Ativo' | 'Inativo';
}

export interface EmployeeMovement {
  id: string;
  date: string;
  type: string;
  from: string;
  to: string;
  previousRole: string;
  newRole: string;
  previousSalary: number;
  newSalary: number;
  requestId?: string;
}

export interface Benefit {
  id: string;
  name: string;
  status: 'Ativo' | 'Inativo';
  enrollmentDate: string;
  linkedDependents?: string[]; // IDs
}

export interface EmployeeTraining {
  id: string;
  course: string;
  hours: string;
  date: string;
  certificateUrl?: string;
  status: 'Concluído' | 'Em Andamento' | 'Expirado';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  field?: string;
  oldValue?: any;
  newValue?: any;
  origin?: string;
  requestId?: string;
}

export interface EmployeeDocument {
  id: string;
  type: string;
  number: string;
  issueDate?: string;
  expiryDate?: string;
  status: 'Válido' | 'Próximo do vencimento' | 'Vencido' | 'Pendente' | 'Em validação';
  attachmentUrl?: string;
  origin: 'Upload' | 'Sistema';
}

export interface OccupationalExam {
  id: string;
  type: 'Admissional' | 'Periódico' | 'Demissional';
  date: string;
  expiryDate: string;
  clinic: string;
  status: 'Válido' | 'A vencer' | 'Vencido' | 'Pendente';
  attachmentUrl?: string;
}

export interface VacationRecord {
  id: string;
  acquisitivePeriod: string;
  daysEntitled: number;
  daysTaken: number;
  balance: number;
  scheduledVacation?: string;
  history: { period: string; days: number; status: string }[];
}

export interface HrRequest {
  id: string;
  process: string;
  status: string;
  date: string;
}

export interface ProcessTrailStep {
  id: string;
  name: string;
  actorType: 'Papel' | 'Grupo' | 'Pessoa';
  actorId: string; // Role name, Group ID, or User ID
  sla: number;
  slaUnit: 'h' | 'd';
  condition?: string;
  requireApproval?: boolean;
  isFixed?: boolean;
}

export interface AIPoint {
  id: string;
  label: string;
  active: boolean;
}

export interface AIConfig {
  enabled: boolean;
  points: AIPoint[];
}

export interface RHProcess {
  id: string;
  name: string;
  description: string;
  icon: string;
  pendingCount: number;
  ativo: boolean;
  category: 'Recrutamento' | 'Benefícios' | 'Carreira' | 'Operacional' | 'Desligamento';
  viewType?: 'request' | 'kanban' | 'checklist' | 'receipt' | 'hierarchy';
  roles: {
    employee: boolean;
    manager: boolean;
    hr: boolean;
    director: boolean;
  };
  etapas: string[];
  trail?: ProcessTrailStep[];
  aiConfig?: AIConfig;
}

export type RequestStatus = 'Rascunho' | 'Enviada' | 'Em Análise' | 'Devolvida' | 'Aprovada' | 'Reprovada' | 'Concluída' | 'Cancelada';
export type RequestOrigin = 'manual' | 'esteira-sugestao' | 'esteira-automatico';
export type SlaStatus = 'normal' | 'warning' | 'critical';

export type FieldOrigin = 'F' | 'C' | 'K';
export type FieldType = 'text' | 'number' | 'date' | 'select' | 'boolean' | 'file' | 'currency' | 'percent' | 'textarea' | 'checklist' | 'dependent-list' | 'radio' | 'zoom';

export interface FormField {
  name: string;
  label: string;
  type: FieldType;
  origin: FieldOrigin;
  placeholder?: string;
  options?: string[] | { label: string; value: any }[];
  required?: boolean;
  gridCols?: 1 | 2 | 3;
  section?: string;
  condition?: (data: any) => boolean;
  calculate?: (data: any) => any;
  validation?: (value: any, data: any) => string | null;
  defaultValue?: any;
}

export interface ProcessDefinition {
  processId: string;
  steps: {
    name: string;
    fields: FormField[];
  }[];
}

export interface HistoryEntry {
  id: string;
  autor: string;
  etapa: string;
  de: string;
  para: string;
  comentario?: string;
  dataHora: string;
}

export interface RHRequest {
  id: string;
  numero: string;
  tipoProcesso: string; // RHProcess.id
  origem: RequestOrigin;
  solicitante: string;
  requesterId?: string;
  alvo: string;
  empresa: string;
  filial: string;
  centroCusto: string;
  status: RequestStatus;
  etapaAtual: string;
  responsavelAtual: string; // Role name or Group name
  slaVencimento: string;
  slaStatus: SlaStatus;
  historico: HistoryEntry[];
  data: Record<string, any>;
  trail?: string[];
  attachments: { name: string; url: string; date: string }[];
  createdAt: string;
}

export type TriggerType = 'Sempre' | 'Valor' | 'Cargo' | 'Área' | 'Centro de Custo' | 'Filial' | 'Tipo' | 'Perfil';
export type ApproverType = 'Gestor Direto' | 'RH' | 'Diretor' | 'Presidente' | 'Grupo' | 'Pessoa';

export interface ApprovalLevel {
  id: string;
  processId: string;
  level: number;
  trigger: TriggerType;
  condition?: string;
  approver: ApproverType;
  approverId?: string; // Specific ID for Group or Person
  sla: number;
  slaUnit: 'h' | 'd';
}

export interface ProcessPermission {
  solicitar: boolean;
  executar: boolean;
  aprovar: boolean;
  ver: boolean;
  verSigiloso: boolean;
}

export interface Group {
  id: string;
  nome: string;
  setor: string;
  escopo: 'Empresa' | 'Filial' | 'Centro de Custo' | 'Global';
  membros: string[]; // User IDs
  permissoes: Record<string, ProcessPermission>; // Process ID -> Matrix
}

export interface Sector {
  id: string;
  name: string;
  manager: string;
  branch: string;
}

export interface Company {
  id: string;
  name: string;
  document: string;
  logo?: string;
}

export interface CostCenter {
  id: string;
  name: string;
  code: string;
}

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  status: 'Aberta' | 'Pausada' | 'Preenchida' | 'Cancelada';
  type: 'CLT' | 'PJ' | 'Estágio';
  salaryRange?: string;
  description?: string;
  requirements?: string[];
  requestId?: string;
  createdAt: string;
}

export interface Application {
  id: string;
  jobId: string;
  candidateName: string;
  email: string;
  status: 'Triagem' | 'Entrevista' | 'Teste Técnico' | 'Proposta' | 'Contratado' | 'Recusado';
  source: string;
  resumeUrl?: string;
  appliedAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string; // User ID
  dueDate: string;
  status: 'Pendente' | 'Em Andamento' | 'Concluída' | 'Atrasada';
  priority: 'Baixa' | 'Média' | 'Alta' | 'Crítica';
  relatedRequestId?: string;
  createdAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  category: 'Geral' | 'RH' | 'Evento' | 'TI';
  priority: 'Normal' | 'Importante' | 'Urgente';
}

export interface BenefitConfig {
  id: string;
  name: string;
  provider: string;
  type: 'Saúde' | 'Refeição' | 'Seguro' | 'Outros';
  active: boolean;
}

export interface User {
  id: string;
  name: string;
  role: string;
  groups: string[];
  avatar?: string;
}

export interface Integration {
  id: string;
  name: string;
  status: 'Conectado' | 'Desconectado' | 'Erro';
  lastSync?: string;
  type: 'ERP' | 'Banco' | 'Ponto' | 'Benefícios' | 'Outros';
}

export interface IntegrationLog {
  id: string;
  integrationId: string;
  timestamp: string;
  action: string;
  status: 'Sucesso' | 'Erro';
  message: string;
}

export interface AppConfig {
  empresaAtual: Company;
  usuarioAtual: User;
  empresas: Company[];
  filiais: string[];
  centrosDeCusto: CostCenter[];
  setores: Sector[];
  grupos: Group[];
  cargos: string[];
  colaboradores: Employee[];
  vagas: Job[];
  candidaturas: Application[];
  solicitacoes: RHRequest[];
  tarefas: Task[];
  comunicados: Announcement[];
  beneficios: BenefitConfig[];
  integracoes: Integration[];
  integracaoLogs: IntegrationLog[];
  modulos: { id: string; label: string; ativo: boolean }[];
  processos: RHProcess[];
  processDefinitions: Record<string, ProcessDefinition>;
  isNewRequestModalOpen?: boolean;
  currentRequestId?: string | null;
  selectedEmployeeId?: string | null;
  appName?: string;
  primaryColor?: string;
  activeView: string;
  aiGlobalEnabled: boolean;
}

export interface RolePermissionMatrix {
  [profile: string]: {
    [module: string]: {
      view: boolean;
      create: boolean;
      edit: boolean;
      delete: boolean;
      approve: boolean;
    };
  };
}

export interface ApprovalFlow {
  id: string;
  process: string;
  criterion: string;
  limitValue?: number;
  limitPercent?: number;
  approver: string;
  level: number;
  active: boolean;
}

export interface PortalUser {
  id: string;
  customerId: string;
  customerName: string;
  projectName: string;
  authorizedPerson: string;
  email: string;
  phone: string;
  status: 'Ativo' | 'Inativo' | 'Pendente';
  lastLogin: string;
  permissions: {
    viewProgress: boolean;
    viewDocs: boolean;
    sendDocs: boolean;
    openTickets: boolean;
    viewInvoices: boolean;
    viewPlantData: boolean;
    viewWarranty: boolean;
  };
}

export interface PurchaseOrder {
  id: string;
  projectId: string;
  customerName: string;
  power: string;
  supplier: string;
  items: string;
  value: string;
  status: PurchaseOrderStatus;
  date: string;
  deadline?: string;
  responsible: string;
}

export interface FinancialSummary {
  monthlyRevenue: string;
  averageMargin: string;
  commissionsToPay: string;
  pendingReceivables: string;
}
