import React, { useState } from 'react';
import { 
  FileText, GraduationCap, ShieldCheck, ShoppingCart, Hammer, Wallet, 
  Heart, ExternalLink, Paperclip, History, ChevronLeft, ChevronRight, 
  MoreHorizontal, CheckCircle2, User as UserIcon, Zap, DollarSign, 
  TrendingUp, Clock, Info, Plus, Calendar, Settings, Activity, ArrowUpRight, ArrowDownRight, CreditCard, PieChart, Eye, Camera, Users, ClipboardList, Smartphone
} from 'lucide-react';

import { Project } from '../types';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';

interface ProjectDetailProps {
  onBack: () => void;
  onNavigate: (view: string) => void;
  project?: Project;
}

export default function ProjectDetail({ onBack, onNavigate, project }: ProjectDetailProps) {
  const [activeTab, setActiveTab] = useState('Resumo');

  const mainTabs = [
    { name: 'Resumo', icon: <FileText size={14} /> },
    { name: 'Engenharia', icon: <Wrench size={14} /> },
    { name: 'Homologação', icon: <ShieldCheck size={14} /> },
    { name: 'Kit & Compras', icon: <ShoppingCart size={14} /> },
    { name: 'Obra & Campo', icon: <Hammer size={14} /> },
    { name: 'Financeiro', icon: <Wallet size={14} /> }
  ];

  const pipeline = [
    { id: 1, name: 'Engenharia', status: 'completed' },
    { id: 2, name: 'Homologação', status: 'active' },
    { id: 3, name: 'Compras', status: 'pending' },
    { id: 4, name: 'Obra', status: 'pending' },
    { id: 5, name: 'Monitoramento', status: 'pending' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-center gap-2 text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">
        <button onClick={onBack} className="hover:text-[var(--color-brand-primary)] transition-colors">Projetos</button>
        <ChevronRight size={12} />
        <span className="text-gray-900">Detalhes do Projeto</span>
      </div>

      <PageHeader 
        title={`Projeto ${project?.id || 'PRJ-2025-0432'}`} 
        subtitle={`${project?.customer || 'Felipe Albuquerque'} — Sistema Fotovoltaico 8kWp`}
        actions={
          <div className="flex gap-3">
            <Button variant="outline" leftIcon={<MoreHorizontal size={16} />} />
            <Button leftIcon={<CheckCircle2 size={16} />}>Ações do Projeto</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-[10px] bg-gray-50 flex items-center justify-center text-gray-400">
            <UserIcon size={18} />
          </div>
          <div>
             <p className="label-caps opacity-60">CLIENTE</p>
             <p className="text-[14px] font-bold text-gray-900">{project?.customer || 'Felipe Albuquerque'}</p>
          </div>
        </Card>
        <Card className="p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-[10px] bg-orange-50 flex items-center justify-center text-orange-500">
            <Zap size={18} />
          </div>
          <div>
             <p className="label-caps opacity-60">POTÊNCIA</p>
             <p className="text-[14px] font-bold text-gray-900 tabular-nums">{project?.power || '8,00 kWp'}</p>
          </div>
        </Card>
        <Card className="p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-[10px] bg-green-50 flex items-center justify-center text-green-600">
            <DollarSign size={18} />
          </div>
          <div>
             <p className="label-caps opacity-60">VALOR</p>
             <p className="text-[14px] font-bold text-gray-900 tabular-nums">{project?.value || 'R$ 31.250'}</p>
          </div>
        </Card>
        <Card className="p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-[10px] bg-blue-50 flex items-center justify-center text-blue-600">
            <TrendingUp size={18} />
          </div>
          <div>
             <p className="label-caps opacity-60">MARGEM PREVISTA</p>
             <p className="text-[14px] font-bold text-gray-900 tabular-nums">17.5%</p>
          </div>
        </Card>
      </div>

      <Card className="p-8">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-[15px] font-bold text-gray-900 flex items-center gap-2">
            <Clock size={16} className="text-[var(--color-brand-primary)]" />
            Fluxo de Execução
          </h3>
          <Badge variant="blue" size="sm">Próxima Etapa: Engenharia</Badge>
        </div>
        <div className="relative pt-4 pb-2">
          <div className="absolute top-[34px] left-0 right-0 h-0.5 bg-gray-100 -translate-y-1/2" />
          <div className="absolute top-[34px] left-0 h-0.5 bg-[var(--color-brand-primary)] -translate-y-1/2 transition-all duration-700" style={{ width: '35%' }} />
          
          <div className="relative flex justify-between">
            {pipeline.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 ${
                  step.status === 'completed' 
                    ? 'bg-[var(--color-brand-primary)] border-[var(--color-brand-primary)] text-white shadow-lg shadow-orange-100' 
                    : step.status === 'active'
                      ? 'bg-white border-[var(--color-brand-primary)] text-[var(--color-brand-primary)] shadow-sm'
                      : 'bg-white border-gray-100 text-gray-300'
                } transition-all duration-300 z-10`}>
                  {step.status === 'completed' ? <CheckCircle2 size={16} /> : <span className="text-[12px] font-black">{step.id}</span>}
                </div>
                <span className={`mt-3 text-[10px] font-black uppercase tracking-widest ${
                  step.status === 'completed' || step.status === 'active' ? 'text-gray-900' : 'text-gray-400'
                }`}>
                  {step.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="flex items-center gap-1 border-b border-[var(--color-brand-border)]">
        {mainTabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`flex items-center gap-2 px-6 py-3 text-[13px] font-bold transition-all border-b-2 -mb-px ${
              activeTab === tab.name 
                ? 'border-[var(--color-brand-primary)] text-[var(--color-brand-primary)]' 
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            {tab.icon}
            {tab.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
           <Card title="Dados Gerais do Projeto">
              <div className="grid grid-cols-2 gap-x-12 gap-y-8 p-2">
                 <div className="space-y-1">
                    <p className="label-caps opacity-60">Vendedor Responsável</p>
                    <p className="text-[14px] font-bold text-gray-900">Ana Paula Lima</p>
                 </div>
                 <div className="space-y-1">
                    <p className="label-caps opacity-60">Oportunidade CRM</p>
                    <p className="text-[14px] font-bold text-[var(--color-brand-primary)] tabular-nums uppercase">OPT-2025-1022</p>
                 </div>
                 <div className="space-y-1">
                    <p className="label-caps opacity-60">Localização</p>
                    <p className="text-[14px] font-bold text-gray-900">Brasília, Distrito Federal</p>
                 </div>
                 <div className="space-y-1">
                    <p className="label-caps opacity-60">Geração Média Estimada</p>
                    <p className="text-[14px] font-bold text-green-600 tabular-nums">680 kWh/mês</p>
                 </div>
              </div>
           </Card>

           <Card title="Atividades Pendentes">
              <Table 
                columns={[
                  { header: 'TAREFA', accessor: 'title', render: (val) => <span className="text-[13px] font-bold text-gray-900">{val}</span> },
                  { header: 'PRAZO', accessor: 'date', render: (val) => <span className="text-[12px] font-medium text-gray-500 tabular-nums">{val}</span> },
                  { header: 'PRIORIDADE', accessor: 'priority', render: (val) => <Badge variant={val === 'Alta' ? 'red' : 'amber'}>{val}</Badge> },
                  { header: '', accessor: 'actions', render: () => <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button> }
                ]}
                data={[
                  { title: 'Validar documentos para engenharia', date: 'Hoje, 14:00', priority: 'Alta' },
                  { title: 'Solicitar parecer de acesso', date: 'Amanhã', priority: 'Média' },
                ]}
              />
           </Card>
        </div>

        <div className="space-y-8">
           <Card title="Documentos Recentes">
              <div className="space-y-4">
                 {[
                   { name: 'Proposta_Aceita.pdf', type: 'PDF', size: '1.2 MB' },
                   { name: 'Conta_Energia_Abril.pdf', type: 'PDF', size: '450 KB' },
                 ].map((file, i) => (
                   <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-[12px] border border-gray-100 hover:border-[var(--color-brand-primary)] transition-all cursor-pointer group">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-[8px] bg-white flex items-center justify-center text-gray-400 group-hover:text-[var(--color-brand-primary)]">
                           <FileText size={18} />
                         </div>
                         <div>
                            <p className="text-[12px] font-bold text-gray-900 truncate max-w-[150px]">{file.name}</p>
                            <p className="text-[10px] font-bold text-gray-400 tabular-nums">{file.size}</p>
                         </div>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8"><Eye size={14} /></Button>
                   </div>
                 ))}
                 <Button variant="outline" className="w-full text-center py-6 border-dashed" leftIcon={<Plus size={16} />}>Anexar Documento</Button>
              </div>
           </Card>

           <Card className="bg-gray-900 text-white border-gray-800">
              <div className="space-y-4">
                 <div className="flex items-center gap-3 text-orange-400">
                    <Zap size={18} fill="currentColor" />
                    <span className="text-[12px] font-black uppercase tracking-widest">Resumo IA</span>
                 </div>
                 <p className="text-[13px] text-gray-300 leading-relaxed italic">
                   "A engenharia identificou uma sombra parcial no período da tarde. Recomendamos o uso de otimizadores nas strings 1 e 2 para manter a performance estimada de 680 kWh."
                 </p>
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
}

function Wrench({ size, className }: { size?: number, className?: string }) {
  return <Hammer size={size} className={className} />;
}
