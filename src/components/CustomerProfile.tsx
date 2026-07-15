import React, { useState } from 'react';
import { 
  ArrowLeft, Phone, Mail, MapPin, User, Users,
  ShieldCheck, FileText, Plus, Calendar, Paperclip,
  CheckCircle2, Clock, Download, Eye, Zap, Search, Filter,
  MoreVertical, Edit3, Trash2, Target, Briefcase, Hash, Building, Landmark, History, Gift, GraduationCap, ClipboardCheck, ChevronRight
} from 'lucide-react';
import { Employee, Project, Dependent, EmployeeMovement, Benefit, EmployeeTraining, AuditLog, RHRequest, EmployeeDocument } from '../types';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';
import { Avatar, SLABar } from './ui/Misc';

import { useAppConfig } from '../contexts/AppConfigContext';

interface EmployeeProfileProps {
  onNavigate: (view: string, id?: string) => void;
  employees: Employee[];
  employeeId?: string;
}

export default function EmployeeProfile({ onNavigate, employees, employeeId }: EmployeeProfileProps) {
  const { config } = useAppConfig();
  const [activeTab, setActiveTab] = useState('resumo');
  
  // Find the selected employee or default to the first one
  const employee = employees.find(e => e.id === employeeId) || employees[0];
  
  const dependents: Dependent[] = [
    { id: 'd1', name: 'Maria Albuquerque', relationship: 'Cônjuge', birthDate: '1992-08-15', cpf: '***.***.***-00', status: 'Ativo' },
    { id: 'd2', name: 'Lucas Albuquerque', relationship: 'Filho', birthDate: '2020-03-10', cpf: '***.***.***-11', status: 'Ativo' }
  ];

  const documents: EmployeeDocument[] = [
    { id: '1', type: 'RG', number: '12.345.678-9', status: 'Válido', origin: 'Sistema' },
    { id: '2', type: 'CPF', number: '123.456.789-00', status: 'Válido', origin: 'Sistema' },
    { id: '3', type: 'Comprovante de Endereço', number: '-', status: 'Válido', origin: 'Upload' },
    { id: '4', type: 'Contrato de Trabalho', number: 'PROC-2025-0432', status: 'Válido', origin: 'Sistema' }
  ];

  const requests: RHRequest[] = config.solicitacoes.slice(0, 2);

  const movements: EmployeeMovement[] = [
    { id: 'm1', date: '2025-05-11', type: 'Admissão', from: '-', to: 'Analista Júnior', previousRole: '-', newRole: 'Analista Júnior', previousSalary: 0, newSalary: 5000 },
    { id: 'm2', date: '2026-01-01', type: 'Promoção', from: 'Analista Júnior', to: 'Analista Pleno', previousRole: 'Analista Júnior', newRole: 'Analista Pleno', previousSalary: 5000, newSalary: 7500 }
  ];

  const employeeBenefits: Benefit[] = [
    { id: 'b1', name: 'Plano de Saúde Bradesco', status: 'Ativo', enrollmentDate: '2025-05-11' },
    { id: 'b2', name: 'Vale Refeição', status: 'Ativo', enrollmentDate: '2025-05-11' },
    { id: 'b3', name: 'Gympass', status: 'Ativo', enrollmentDate: '2025-06-01' }
  ];

  const trainings: EmployeeTraining[] = [
    { id: 't1', course: 'Onboarding RH360', hours: '8h', date: '2025-05-11', status: 'Concluído' },
    { id: 't2', course: 'Segurança da Informação', hours: '4h', date: '2025-05-15', status: 'Concluído' },
    { id: 't3', course: 'Metodologias Ágeis', hours: '16h', date: '2025-07-20', status: 'Concluído' }
  ];

  const auditLogs: AuditLog[] = [
    { id: 'a1', timestamp: '2026-07-13T09:00:00', user: 'Ana Silva (RH)', action: 'Alteração de cargo (Pleno)' },
    { id: 'a2', timestamp: '2026-06-10T14:30:00', user: 'Ricardo Silva', action: 'Solicitação de promoção iniciada' }
  ];

  const tabs = [
    { id: 'resumo', label: 'Resumo', icon: <Eye size={16} /> },
    { id: 'dados pessoais', label: 'Dados Pessoais', icon: <User size={16} /> },
    { id: 'documentos', label: 'Documentos', icon: <FileText size={16} /> },
    { id: 'solicitações', label: 'Solicitações', icon: <ClipboardCheck size={16} /> },
    { id: 'movimentações', label: 'Movimentações', icon: <History size={16} /> },
    { id: 'benefícios', label: 'Benefícios', icon: <Gift size={16} /> },
    { id: 'treinamentos', label: 'Treinamentos', icon: <GraduationCap size={16} /> },
    { id: 'avaliações', label: 'Avaliações', icon: <Target size={16} /> },
    { id: 'auditoria', label: 'Auditoria', icon: <ShieldCheck size={16} /> }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div className="flex items-center gap-6">
          <div className="relative">
            <Avatar name={employee.name} size="xl" />
            <div className="absolute -bottom-1 -right-1 p-1 bg-green-500 rounded-full border-4 border-white">
              <CheckCircle2 size={16} className="text-white" />
            </div>
          </div>
          <div>
            <Button 
              variant="ghost" 
              size="sm" 
              leftIcon={<ArrowLeft className="w-3 h-3" />}
              onClick={() => onNavigate('employees')}
              className="-ml-3 mb-1"
            >
              Voltar para Colaboradores
            </Button>
            <h1 className="text-3xl font-bold text-[var(--color-brand-text-primary)] tracking-tight">{employee.name}</h1>
            <div className="flex items-center gap-2 mt-1 text-[var(--color-brand-text-secondary)] font-medium">
              <Briefcase size={16} className="text-[var(--color-brand-primary)]" /> 
              <span>{employee.role}</span>
              <span className="opacity-40">•</span>
              <span>{employee.department}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" leftIcon={<Edit3 className="w-4 h-4" />}>
             Editar Perfil
           </Button>
           <Button variant="danger" leftIcon={<Trash2 className="w-4 h-4" />}>
             Desativar
           </Button>
        </div>
      </div>

      {/* Quick Info Grid */}
      <Card className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          <InfoItem icon={<Hash size={14} />} label="Matrícula" value={employee.registration} />
          <InfoItem icon={<Building size={14} />} label="Filial" value={employee.branch} />
          <InfoItem icon={<Landmark size={14} />} label="Centro de Custo" value={employee.costCenter} />
          <InfoItem icon={<User size={14} />} label="Gestor" value={employee.manager} />
          <InfoItem icon={<Calendar size={14} />} label="Data Admissão" value={employee.admissionDate} />
          <InfoItem icon={<ShieldCheck size={14} />} label="Status" value={
            <Badge variant={employee.status === 'Ativo' ? 'green' : 'amber'}>{employee.status}</Badge>
          } />
        </div>
      </Card>

      {/* Tabs Navigation */}
      <div className="flex overflow-x-auto gap-8 border-b border-[var(--color-brand-border)] px-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-4 text-[13px] font-bold uppercase tracking-widest transition-all relative whitespace-nowrap flex items-center gap-2 ${
              activeTab === tab.id ? 'text-[var(--color-brand-primary)]' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[var(--color-brand-primary)] rounded-t-full shadow-[0_-2px_10px_rgba(242,101,34,0.4)]"></div>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        {activeTab === 'resumo' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Card title="Dados Profissionais" icon={<Briefcase size={18} className="text-gray-400" />}>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                  <DataItem label="Departamento" value={employee.department} />
                  <DataItem label="Cargo" value={employee.role} />
                  <DataItem label="Gestor Direto" value={employee.manager} />
                  <DataItem label="Filial" value={employee.branch} />
                  <DataItem label="Centro de Custo" value={employee.costCenter} />
                  <DataItem label="Data Admissão" value={employee.admissionDate} />
                </div>
              </Card>

              <Card title="Solicitações Recentes" 
                actions={<Button variant="ghost" size="sm" onClick={() => setActiveTab('solicitações')}>Ver tudo <ChevronRight size={14} /></Button>}
              >
                <div className="space-y-3">
                  {requests.map(req => (
                    <div key={req.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-[12px] border border-[var(--color-brand-border)]">
                      <div className="w-10 h-10 rounded-[8px] bg-white shadow-sm flex items-center justify-center text-[var(--color-brand-primary)]">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-[13px] font-bold text-gray-900">{config.processos.find((p: any) => p.id === req.tipoProcesso)?.name || 'Processo'}</p>
                        <p className="text-[11px] font-bold text-gray-400 uppercase">{req.numero} • {new Date(req.createdAt).toLocaleDateString('pt-BR')}</p>
                      </div>
                      <Badge variant={req.status === 'Concluída' ? 'green' : 'blue'}>
                        {req.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="space-y-8">
              <Card title="Atividades Recentes">
                <div className="space-y-6">
                  <ActivityItem status="done" title="Documento enviado" subtitle="RG_Felipe.pdf" date="Hoje, 09:15" />
                  <ActivityItem status="done" title="Onboarding realizado" subtitle="Fase 1: Cultura & RH" date="11/05/2025" />
                  <ActivityItem status="pending" title="Pendência documental" subtitle="PIS/PASEP ausente" date="19/05, 10:00" />
                </div>
                <Button variant="ghost" className="w-full mt-6" size="sm" onClick={() => setActiveTab('auditoria')}>
                  Ver log completo
                </Button>
              </Card>

              <Card title="Contatos de Emergência">
                <div className="space-y-4">
                  <div className="p-3 bg-gray-50 rounded-[8px] border border-[var(--color-brand-border)]">
                    <p className="text-[13px] font-bold text-gray-900">Ana Albuquerque</p>
                    <p className="text-[11px] font-bold text-gray-400 uppercase">Cônjuge</p>
                    <div className="flex items-center gap-2 mt-2 text-[12px] font-medium text-[var(--color-brand-primary)]">
                      <Phone size={12} /> (11) 98765-4321
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'dados pessoais' && (
          <Card className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <h3 className="label-caps opacity-60 flex items-center gap-2 border-b border-gray-100 pb-2">
                  <User size={16} /> Informações Gerais
                </h3>
                <div className="grid grid-cols-2 gap-8">
                  <DataItem label="CPF" value="123.456.789-00" />
                  <DataItem label="RG" value="12.345.678-9" />
                  <DataItem label="E-mail Pessoal" value="felipe.alb@gmail.com" />
                  <DataItem label="Telefone" value={employee.phone} />
                  <DataItem label="Data Nasc." value="15/08/1992" />
                  <DataItem label="Gênero" value="Masculino" />
                </div>
              </div>
              <div className="space-y-8">
                <h3 className="label-caps opacity-60 flex items-center gap-2 border-b border-gray-100 pb-2">
                  <Users size={16} /> Dependentes
                </h3>
                <div className="space-y-3">
                  {dependents.map((dep, i) => (
                    <div key={i} className="p-4 bg-gray-50 rounded-[12px] border border-[var(--color-brand-border)] flex justify-between items-center">
                      <div>
                        <p className="text-[13px] font-bold text-gray-900">{dep.name}</p>
                        <p className="text-[11px] font-bold text-gray-400 uppercase">{dep.relationship} • {dep.birthDate}</p>
                      </div>
                    </div>
                  ))}
                  <Button variant="ghost" size="sm" className="w-full border-dashed border-2" leftIcon={<Plus size={14} />}>
                    Adicionar Dependente
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        )}

        {activeTab === 'documentos' && (
          <Card className="overflow-hidden">
            <Table 
              columns={[
                { header: 'NOME DO ARQUIVO', accessor: 'name', render: (val) => (
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-gray-400" />
                    <span className="text-[13px] font-bold text-gray-900">{val}</span>
                  </div>
                )},
                { header: 'VÍNCULO', accessor: 'link', render: (val) => <span className="text-[12px] font-bold text-gray-500 uppercase">{val}</span> },
                { header: 'DATA', accessor: 'date', render: (val) => <span className="text-[12px] font-medium text-gray-500">{val}</span> },
                { header: '', accessor: 'actions', render: () => (
                  <Button variant="ghost" size="icon">
                    <Download className="w-4 h-4" />
                  </Button>
                )}
              ]}
              data={documents}
            />
          </Card>
        )}

        {activeTab === 'solicitações' && (
          <div className="space-y-4">
            {requests.map(req => (
              <Card key={req.id} className="p-6 hover:border-[var(--color-brand-primary)] transition-all group">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-[12px] bg-gray-50 flex items-center justify-center text-gray-400 group-hover:text-[var(--color-brand-primary)] transition-colors">
                    <ClipboardCheck className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-bold text-gray-900">{config.processos.find((p: any) => p.id === req.tipoProcesso)?.name || 'Processo'}</p>
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1">{req.numero} • {new Date(req.createdAt).toLocaleDateString('pt-BR')}</p>
                  </div>
                  <Badge variant={req.status === 'Concluída' ? 'green' : 'blue'}>
                    {req.status}
                  </Badge>
                  <Button variant="ghost" size="icon">
                    <Eye size={18} />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* ... Other tabs follow same pattern ... */}
        {['movimentações', 'benefícios', 'treinamentos', 'avaliações', 'auditoria'].includes(activeTab) && (
          <Card className="p-20 text-center flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
              <Zap className="w-8 h-8 text-gray-200" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-gray-900">Módulo em Integração</h4>
              <p className="text-[var(--color-brand-text-secondary)] font-medium">Os dados de {activeTab} estão sendo migrados para o novo padrão corporativo.</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

function InfoItem({ icon, label, value, color = 'text-gray-900' }: any) {
  return (
    <div>
      <div className="label-caps opacity-60 mb-1.5 flex items-center gap-1.5">
        <span className="text-gray-300">{icon}</span>
        {label}
      </div>
      <div className={`font-bold text-[13px] truncate ${color}`}>{value}</div>
    </div>
  );
}

function DataItem({ label, value }: any) {
  return (
    <div>
      <p className="label-caps opacity-60 mb-1.5">{label}</p>
      <div className="text-[13px] font-bold text-gray-900">{value}</div>
    </div>
  );
}

function ActivityItem({ status, title, subtitle, date }: any) {
  return (
    <div className="flex gap-4">
      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${status === 'done' ? 'bg-green-500' : 'bg-orange-500'}`}></div>
      <div>
        <p className="text-[13px] font-bold text-gray-900 leading-tight">{title}</p>
        {subtitle && <p className="text-[12px] text-gray-500 mt-0.5">{subtitle}</p>}
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mt-1">{date}</p>
      </div>
    </div>
  );
}
