import React, { useState } from 'react';
import { 
  FileText, Search, Plus, Shield, ShieldCheck, Headphones, Wrench, FileDown, Eye, MoreHorizontal, Calendar, Zap, AlertCircle, Hammer, Filter, Settings, Activity, ArrowUpRight
} from 'lucide-react';

import { Project } from '../types';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';

interface MaintenanceModuleProps {
  onNavigate: (view: string) => void;
  projects: Project[];
  view?: string;
}

export default function MaintenanceModule({ onNavigate, projects, view = 'maintenance' }: MaintenanceModuleProps) {
  const getTitle = () => {
    switch (view) {
      case 'maintenance-contracts': return 'Contratos O&M';
      case 'maintenance-tickets': return 'Chamados Técnicos';
      case 'maintenance-warranties': return 'Garantias de Hardware';
      case 'maintenance-preventive': return 'Manutenções Preventivas';
      default: return 'Monitoramento & O&M';
    }
  };

  const renderContent = () => {
    switch (view) {
      case 'maintenance-contracts': return <ContractsView />;
      case 'maintenance-tickets': return <TicketsView />;
      case 'maintenance-warranties': return <WarrantiesView />;
      case 'maintenance-preventive': return <PreventivesView />;
      default: return <MonitoringView />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title={getTitle()} 
        subtitle="Gestão de pós-venda, manutenção preventiva e monitoramento de usinas."
        actions={
          <div className="flex gap-3">
            <Button variant="outline" leftIcon={<Settings size={16} />}>Configurar O&M</Button>
            <Button leftIcon={<Plus size={16} />}>Nova Ocorrência</Button>
          </div>
        }
      />

      {renderContent()}
    </div>
  );
}

function MonitoringView() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'USINAS ATIVAS', value: '42', icon: <Zap size={20} />, color: 'green' },
          { label: 'CHAMADOS ABERTOS', value: '3', icon: <AlertCircle size={20} />, color: 'red' },
          { label: 'GERAÇÃO HOJE (MWH)', value: '1.2', icon: <Activity size={20} />, color: 'blue' },
          { label: 'PREVENTIVAS (MÊS)', value: '12', icon: <Calendar size={20} />, color: 'purple' },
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
          <h3 className="text-[15px] font-bold text-gray-900">Usinas em Operação</h3>
          <div className="flex gap-2">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Buscar usina..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
            </div>
            <Button variant="ghost" size="sm" leftIcon={<Filter size={16} />}>Filtros</Button>
          </div>
        </div>
        <Table 
          columns={[
            { header: 'PROJETO / CLIENTE', accessor: 'customer', render: (val, row: any) => (
              <div>
                <p className="text-[13px] font-bold text-gray-900">{val}</p>
                <p className="text-[11px] font-bold text-[var(--color-brand-primary)] tabular-nums uppercase">{row.id}</p>
              </div>
            )},
            { header: 'STATUS USINA', accessor: 'status', render: (val) => (
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${val === 'Online' ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
                <span className="text-[13px] font-bold text-gray-900">{val}</span>
              </div>
            )},
            { header: 'GERAÇÃO ATUAL', accessor: 'generation', render: (val) => (
              <div className="flex items-center gap-1.5 text-green-600">
                <ArrowUpRight size={14} />
                <span className="text-[14px] font-bold tabular-nums">{val} kWh</span>
              </div>
            )},
            { header: 'PRÓX. PREVENTIVA', accessor: 'nextPreventive', render: (val) => <span className="text-[13px] font-bold text-gray-500 tabular-nums">{val}</span> },
            { header: 'CHAMADOS', accessor: 'tickets', render: (val) => <Badge variant={val > 0 ? 'red' : 'gray'}>{val} abertos</Badge> },
            { header: '', accessor: 'actions', render: () => (
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon" title="Ver Geração"><Activity size={16} /></Button>
                <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
              </div>
            )}
          ]}
          data={[
            { id: 'PRJ-0432', customer: 'Mercado Bom Preço', status: 'Online', generation: '320', nextPreventive: '12/12/2026', tickets: 0 },
            { id: 'PRJ-0512', customer: 'Posto Alvorada', status: 'Online', generation: '185', nextPreventive: '15/01/2027', tickets: 1 },
          ]}
        />
      </Card>
    </div>
  );
}

function ContractsView() {
  return (
    <Card className="overflow-hidden">
      <Table 
        columns={[
          { header: 'CLIENTE', accessor: 'customer', render: (val) => <span className="text-[13px] font-bold text-gray-900">{val}</span> },
          { header: 'PLANO', accessor: 'plan', render: (val) => <Badge variant="purple">{val}</Badge> },
          { header: 'VALOR MENSAL', accessor: 'value', render: (val) => <span className="text-[13px] font-bold text-gray-900 tabular-nums">{val}</span> },
          { header: 'VENCIMENTO', accessor: 'expiry', render: (val) => <span className="text-[12px] font-bold text-gray-500 tabular-nums">{val}</span> },
          { header: 'STATUS', accessor: 'status', render: (val) => <Badge variant="green">{val}</Badge> },
          { header: '', accessor: 'actions', render: () => (
            <div className="flex justify-end gap-1">
              <Button variant="ghost" size="icon"><Eye size={16} /></Button>
              <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
            </div>
          )}
        ]}
        data={[
          { customer: 'Mercado Bom Preço', plan: 'Premium', value: 'R$ 450,00', expiry: '10/12/2027', status: 'Ativo' },
        ]}
      />
    </Card>
  );
}

function TicketsView() {
  return (
    <Card className="overflow-hidden">
      <Table 
        columns={[
          { header: 'CHAMADO', accessor: 'code', render: (val) => <span className="text-[12px] font-bold text-[var(--color-brand-primary)] tabular-nums">{val}</span> },
          { header: 'CLIENTE / PROJETO', accessor: 'customer', render: (val, row: any) => (
            <div>
              <p className="text-[13px] font-bold text-gray-900">{val}</p>
              <p className="text-[11px] font-bold text-gray-400 tabular-nums">{row.proj}</p>
            </div>
          )},
          { header: 'ASSUNTO', accessor: 'subject', render: (val) => <span className="text-[13px] font-bold text-gray-700">{val}</span> },
          { header: 'PRIORIDADE', accessor: 'priority', render: (val) => <Badge variant={val === 'Alta' ? 'red' : 'amber'}>{val}</Badge> },
          { header: 'STATUS', accessor: 'status', render: (val) => <Badge variant="blue">{val}</Badge> },
          { header: '', accessor: 'actions', render: () => (
            <div className="flex justify-end gap-1">
              <Button variant="ghost" size="icon"><Eye size={16} /></Button>
              <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
            </div>
          )}
        ]}
        data={[
          { code: 'TKT-104', customer: 'Mercado Bom Preço', proj: 'PRJ-0432', subject: 'Inversor desligando', priority: 'Alta', status: 'Em Atendimento' },
        ]}
      />
    </Card>
  );
}

function WarrantiesView() {
  return (
    <Card className="overflow-hidden">
      <Table 
        columns={[
          { header: 'ITEM / FABRICANTE', accessor: 'item', render: (val, row: any) => (
            <div>
              <p className="text-[13px] font-bold text-gray-900">{val}</p>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{row.brand}</p>
            </div>
          )},
          { header: 'SÉRIE', accessor: 'sn', render: (val) => <span className="text-[12px] font-bold text-gray-500 tabular-nums uppercase">{val}</span> },
          { header: 'EXPIRAÇÃO', accessor: 'expiry', render: (val) => <span className="text-[13px] font-bold text-gray-900 tabular-nums">{val}</span> },
          { header: 'STATUS', accessor: 'status', render: (val) => <Badge variant="green">{val}</Badge> },
          { header: '', accessor: 'actions', render: () => (
            <div className="flex justify-end gap-1">
              <Button variant="ghost" size="icon"><Eye size={16} /></Button>
              <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
            </div>
          )}
        ]}
        data={[
          { item: 'Inversor 50kW', brand: 'Growatt', sn: 'GRW-938127391', expiry: '20/05/2035', status: 'Ativa' },
        ]}
      />
    </Card>
  );
}

function PreventivesView() {
  return (
    <Card className="overflow-hidden">
      <Table 
        columns={[
          { header: 'PROJETO', accessor: 'proj', render: (val) => <span className="text-[12px] font-bold text-[var(--color-brand-primary)] tabular-nums uppercase">{val}</span> },
          { header: 'SERVIÇO', accessor: 'service', render: (val) => <span className="text-[13px] font-bold text-gray-900">{val}</span> },
          { header: 'DATA PREVISTA', accessor: 'date', render: (val) => <span className="text-[13px] font-bold text-gray-900 tabular-nums">{val}</span> },
          { header: 'EQUIPE', accessor: 'team', render: (val) => <span className="text-[12px] font-medium text-gray-600">{val}</span> },
          { header: 'STATUS', accessor: 'status', render: (val) => <Badge variant="blue">{val}</Badge> },
          { header: '', accessor: 'actions', render: () => (
            <div className="flex justify-end gap-1">
              <Button variant="ghost" size="icon"><Eye size={16} /></Button>
              <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
            </div>
          )}
        ]}
        data={[
          { proj: 'PRJ-0432', service: 'Limpeza de Módulos', date: '12/12/2026', team: 'Eq. Limpeza A', status: 'Agendada' },
        ]}
      />
    </Card>
  );
}
