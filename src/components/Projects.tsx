import React, { useState } from 'react';
import { 
  Search, Plus, ChevronDown, MapPin, User as UserIcon, Calendar, 
  Filter, MoreHorizontal, Eye, Clock, CheckCircle2, AlertCircle, 
  Hammer, DollarSign, Triangle, ShieldCheck, HardHat, Package, Paperclip,
  LayoutGrid, List as ListIcon, TrendingUp, XCircle, Zap, Download, Edit3, Trash2, FileText
} from 'lucide-react';
import { Project, ProjectStatus } from '../types';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';
import { Modal } from './ui/Misc';

interface ProjectsProps {
  onNavigate: (view: string, projectId?: string) => void;
  projects: Project[];
}

export default function Projects({ onNavigate, projects }: ProjectsProps) {
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('list');

  const metrics = [
    { label: 'PROJETOS ATIVOS', value: projects.filter(p => p.status !== 'Concluído' && p.status !== 'Cancelado').length, icon: <TrendingUp size={20} />, color: 'blue' },
    { label: 'POTÊNCIA EM EXECUÇÃO', value: '81,7 kWp', icon: <Zap size={20} />, color: 'orange' },
    { label: 'VALOR EM EXECUÇÃO', value: 'R$ 304k', icon: <DollarSign size={20} />, color: 'green' },
    { label: 'PROJETOS ATRASADOS', value: '2', icon: <AlertCircle size={20} />, color: 'red' },
  ];

  const COLUMNS: ProjectStatus[] = [
    'Em engenharia',
    'Em homologação',
    'Em compras',
    'Em obra',
    'Concluído',
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700 flex flex-col h-full">
      <PageHeader 
        title="Gestão de Projetos" 
        subtitle="Controle centralizado de cronogramas, execução técnica e status de homologação."
        actions={
          <div className="flex gap-3">
            <div className="flex bg-gray-100 p-1 rounded-[10px] border border-[var(--color-brand-border)]">
              <button 
                onClick={() => setViewMode('list')}
                className={`px-4 py-1.5 rounded-[6px] flex items-center gap-2 text-[12px] font-bold transition-all ${viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <ListIcon size={14} /> Lista
              </button>
              <button 
                onClick={() => setViewMode('kanban')}
                className={`px-4 py-1.5 rounded-[6px] flex items-center gap-2 text-[12px] font-bold transition-all ${viewMode === 'kanban' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <LayoutGrid size={14} /> Kanban
              </button>
            </div>
            <Button variant="outline" leftIcon={<Download size={16} />}>Relatório</Button>
            <Button leftIcon={<Plus size={16} />}>Novo Projeto</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {metrics.map((kpi, i) => (
          <Card key={i} className={`p-6 ${kpi.label.includes('ATRASADOS') && Number(kpi.value) > 0 ? 'bg-red-50/50 border-red-100' : ''}`}>
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-[12px] bg-${kpi.color}-50 text-${kpi.color}-600 flex items-center justify-center`}>
                {kpi.icon}
              </div>
              <div>
                <p className="label-caps opacity-60">{kpi.label}</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-0.5 tabular-nums">{kpi.value}</h3>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex-1 min-h-0">
        {viewMode === 'list' ? (
          <Card className="overflow-hidden">
            <div className="p-6 border-b border-[var(--color-brand-border)] flex items-center justify-between">
              <h3 className="text-[15px] font-bold text-gray-900">Carteira de Projetos</h3>
              <div className="flex gap-2">
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="text" placeholder="Buscar por código ou cliente..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
                </div>
                <Button variant="ghost" size="sm" leftIcon={<Filter size={16} />}>Filtros</Button>
              </div>
            </div>
            <Table 
              columns={[
                { header: 'CÓDIGO / CLIENTE', accessor: 'customer', render: (val, row: any) => (
                  <div>
                    <p className="text-[13px] font-bold text-gray-900">{val}</p>
                    <p className="text-[11px] font-bold text-[var(--color-brand-primary)] tabular-nums uppercase">{row.id}</p>
                  </div>
                )},
                { header: 'STATUS', accessor: 'status', render: (val) => (
                  <Badge variant={
                    val === 'Concluído' ? 'green' : 
                    val === 'Em obra' ? 'amber' : 
                    val === 'Em compras' ? 'purple' : 'blue'
                  }>{val}</Badge>
                )},
                { header: 'DADOS TÉCNICOS', accessor: 'power', render: (val, row: any) => (
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-bold text-gray-700">{val}</span>
                    <span className="text-[11px] font-medium text-gray-400">|</span>
                    <span className="text-[13px] font-bold text-gray-900 tabular-nums">{row.value}</span>
                  </div>
                )},
                { header: 'RESPONSÁVEL', accessor: 'manager', render: (val) => (
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-black text-gray-400">
                      {val.charAt(0)}
                    </div>
                    <span className="text-[13px] font-medium text-gray-600">{val}</span>
                  </div>
                )},
                { header: 'PREVISÃO', accessor: 'id', render: () => <span className="text-[12px] font-bold text-gray-500 tabular-nums">30/06/2026</span> },
                { header: '', accessor: 'actions', render: (_, row: any) => (
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" onClick={() => onNavigate('project-detail', row.id)}><Eye size={16} /></Button>
                    <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
                  </div>
                )}
              ]}
              data={projects}
            />
          </Card>
        ) : (
          <div className="flex gap-6 overflow-x-auto pb-8 custom-scrollbar h-full min-h-[500px]">
             {COLUMNS.map(col => (
               <div key={col} className="w-80 flex-none flex flex-col gap-4">
                  <div className="flex items-center justify-between bg-white p-3 rounded-[12px] border border-[var(--color-brand-border)] shadow-sm">
                    <div className="flex items-center gap-2">
                       <div className={`w-3 h-3 rounded-full ${
                         col === 'Concluído' ? 'bg-green-500' : 
                         col === 'Em obra' ? 'bg-amber-500' : 
                         col === 'Em compras' ? 'bg-purple-500' : 'bg-blue-500'
                       }`} />
                       <span className="text-[13px] font-bold text-gray-900">{col}</span>
                    </div>
                    <span className="text-[11px] font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-md">
                      {projects.filter(p => p.status === col).length}
                    </span>
                  </div>
                  <div className="flex-1 space-y-3 overflow-y-auto pr-1">
                     {projects.filter(p => p.status === col).map(project => (
                        <div 
                          key={project.id}
                          onClick={() => onNavigate('project-detail', project.id)}
                          className="bg-white p-4 rounded-[16px] border border-[var(--color-brand-border)] shadow-sm hover:border-[var(--color-brand-primary)] cursor-pointer transition-all group"
                        >
                           <div className="flex justify-between items-start mb-2">
                              <span className="text-[10px] font-bold text-gray-400 tabular-nums uppercase">{project.id}</span>
                              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button variant="ghost" size="icon" className="h-6 w-6"><Eye size={12} /></Button>
                              </div>
                           </div>
                           <p className="text-[14px] font-bold text-gray-900 mb-4 leading-tight">{project.customer}</p>
                           <div className="flex justify-between items-end">
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-gray-50 flex items-center justify-center text-[10px] font-black text-gray-400 border border-gray-100">
                                  {project.manager.charAt(0)}
                                </div>
                                <span className="text-[11px] font-bold text-gray-400">{project.power}</span>
                              </div>
                              <span className="text-[13px] font-bold text-gray-900 tabular-nums">{project.value}</span>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
             ))}
          </div>
        )}
      </div>
    </div>
  );
}
