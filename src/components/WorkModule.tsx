import React, { useState } from 'react';
import { 
  Hammer, Calendar, CheckCircle2, Clock, MapPin, Package, Download, 
  Plus, Filter, Search, MoreHorizontal, Eye, Smartphone, Edit3, Trash2
} from 'lucide-react';

import { Project, PurchaseOrder } from '../types';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';

interface WorkModuleProps {
  onNavigate: (view: string, id?: string) => void;
  projects: Project[];
  purchases: PurchaseOrder[];
}

export default function WorkModule({ onNavigate, projects, purchases }: WorkModuleProps) {
  const workProjects = projects.filter(p => (p.status as string) === 'Em obra' || (p.status as string) === 'Agendada');

  const getKitStatus = (projectId: string) => {
    const purchase = purchases.find(p => p.projectId === projectId);
    if (!purchase) return 'Não vinculado';
    if (purchase.status === 'Recebido') return 'OK';
    return 'Pendente';
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title="Implantação & Onboarding" 
        subtitle="Gestão de equipes de campo, cronograma de obras e ordens de serviço."
        actions={
          <div className="flex gap-3">
            <Button variant="outline" leftIcon={<Download size={16} />}>Exportar OS</Button>
            <Button leftIcon={<Plus size={16} />}>Nova OS</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'AGENDADAS (SEMANA)', value: '18', icon: <Calendar size={20} />, color: 'blue' },
          { label: 'EM EXECUÇÃO', value: '4', icon: <Hammer size={20} />, color: 'orange' },
          { label: 'REAGENDADAS', value: '2', icon: <Clock size={20} />, color: 'purple' },
          { label: 'CONCLUÍDAS (MÊS)', value: '42', icon: <CheckCircle2 size={20} />, color: 'green' },
        ].map((kpi, i) => (
          <Card key={i} className="p-6">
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

      <Card className="overflow-hidden">
        <div className="p-6 border-b border-[var(--color-brand-border)] flex items-center justify-between">
          <h3 className="text-[15px] font-bold text-gray-900">Cronograma de Obras</h3>
          <div className="flex gap-2">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Buscar por OS ou cliente..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
            </div>
            <Button variant="ghost" size="sm" leftIcon={<Filter size={16} />}>Filtros</Button>
          </div>
        </div>
        <Table 
          columns={[
            { header: 'OS / PROJETO', accessor: 'id', render: (val) => (
              <div>
                <p className="text-[11px] font-black text-gray-400 uppercase tracking-tighter">OS-2025-0{val.slice(-3)}</p>
                <p className="text-[12px] font-bold text-[var(--color-brand-primary)] tabular-nums uppercase">{val}</p>
              </div>
            )},
            { header: 'CLIENTE / UNIDADE', accessor: 'customer', render: (val) => (
              <div>
                <p className="text-[13px] font-bold text-gray-900">{val}</p>
                <div className="flex items-center gap-1 text-[10px] text-gray-400 font-bold uppercase">
                  <MapPin size={10} /> Brasília/DF
                </div>
              </div>
            )},
            { header: 'EQUIPE', accessor: 'team', render: () => <span className="text-[13px] font-bold text-gray-700">Equipe Alpha</span> },
            { header: 'SUPRIMENTOS', accessor: 'id', render: (val) => {
              const status = getKitStatus(val);
              return <Badge variant={status === 'OK' ? 'green' : 'amber'}>{status}</Badge>;
            }},
            { header: 'STATUS OBRA', accessor: 'status', render: (val) => (
              <Badge variant={val === 'Concluída' ? 'green' : 'blue'}>{val}</Badge>
            )},
            { header: '', accessor: 'actions', render: (_, row: any) => (
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon" onClick={() => onNavigate('project-detail', row.id)}><Eye size={16} /></Button>
                <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
              </div>
            )}
          ]}
          data={workProjects}
        />
      </Card>
    </div>
  );
}
