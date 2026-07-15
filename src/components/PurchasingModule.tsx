import React, { useState } from 'react';
import { 
  Package, Plus, Search, Filter, MoreHorizontal, Eye, Clock, CheckCircle2, 
  ShoppingCart, DollarSign, Truck, FileText, Download, Send, Calendar, Edit3, Trash2
} from 'lucide-react';
import { Project, PurchaseOrder } from '../types';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';

interface PurchasingModuleProps {
  onNavigate: (view: string) => void;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  purchases: PurchaseOrder[];
  setPurchases: React.Dispatch<React.SetStateAction<PurchaseOrder[]>>;
}

export default function PurchasingModule({ onNavigate, projects, setProjects, purchases, setPurchases }: PurchasingModuleProps) {
  const kpis = [
    { label: 'COTAÇÕES ABERTAS', value: purchases.filter(p => p.status === 'Em cotação').length, icon: <FileText size={20} />, color: 'blue' },
    { label: 'PEDIDOS EM ANDAMENTO', value: purchases.filter(p => p.status === 'Pedido gerado').length, icon: <Clock size={20} />, color: 'orange' },
    { label: 'KITS EM TRÂNSITO', value: purchases.filter(p => p.status === 'Em trânsito').length, icon: <Truck size={20} />, color: 'purple' },
    { label: 'KITS RECEBIDOS (MÊS)', value: purchases.filter(p => p.status === 'Recebido').length, icon: <CheckCircle2 size={20} />, color: 'green' },
  ];

  const getStatusVariant = (status: string): any => {
    switch (status) {
      case 'Recebido': return 'green';
      case 'Em trânsito': return 'purple';
      case 'Pedido gerado': return 'orange';
      case 'Em cotação': return 'blue';
      case 'Cancelado': return 'red';
      default: return 'gray';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title="Compras & Suprimentos" 
        subtitle="Gestão de cotações de kits fotográficos, logística e recebimento de equipamentos."
        actions={
          <div className="flex gap-3">
            <Button variant="outline" leftIcon={<Download size={16} />}>Exportar Compras</Button>
            <Button leftIcon={<ShoppingCart size={16} />}>Nova Cotação</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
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
          <h3 className="text-[15px] font-bold text-gray-900">Fila de Suprimentos</h3>
          <div className="flex gap-2">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Buscar por projeto ou fornecedor..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
            </div>
            <Button variant="ghost" size="sm" leftIcon={<Filter size={16} />}>Filtros</Button>
          </div>
        </div>
        <Table 
          columns={[
            { header: 'PROJETO', accessor: 'projectId', render: (val) => <span className="text-[12px] font-bold text-[var(--color-brand-primary)] tabular-nums uppercase">{val}</span> },
            { header: 'CLIENTE', accessor: 'customerName', render: (val, row: any) => (
              <div>
                <p className="text-[13px] font-bold text-gray-900">{val}</p>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{row.power}</p>
              </div>
            )},
            { header: 'FORNECEDOR', accessor: 'supplier', render: (val) => <span className="text-[13px] font-bold text-gray-700">{val}</span> },
            { header: 'VALOR KIT', accessor: 'value', render: (val) => <span className="text-[13px] font-bold text-gray-900 tabular-nums">{val}</span> },
            { header: 'STATUS', accessor: 'status', render: (val) => <Badge variant={getStatusVariant(val)}>{val}</Badge> },
            { header: 'PREVISÃO', accessor: 'deadline', render: (val) => <span className="text-[12px] font-bold text-gray-500 tabular-nums">{val || '-'}</span> },
            { header: '', accessor: 'actions', render: () => (
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon"><Eye size={16} /></Button>
                <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
              </div>
            )}
          ]}
          data={purchases}
        />
      </Card>
    </div>
  );
}
