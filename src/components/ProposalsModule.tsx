import React, { useState } from 'react';
import { 
  Send, Plus, Search, Filter, MoreHorizontal, Eye, Clock, CheckCircle2, 
  FileText, Download, Zap, Share2, BarChart2, Edit3, Trash2
} from 'lucide-react';

import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';

interface Proposal {
  id: string;
  customer: string;
  value: string;
  power: string;
  status: 'Rascunho' | 'Enviada' | 'Visualizada' | 'Aprovada' | 'Recusada' | 'Expirada';
  date: string;
  validUntil: string;
  seller: string;
}

interface ProposalsModuleProps {
  onNavigate: (view: string, projectId?: string) => void;
}

export default function ProposalsModule({ onNavigate }: ProposalsModuleProps) {
  const [proposals] = useState<Proposal[]>([
    { id: 'PROP-2025-0432', customer: 'Felipe Albuquerque', value: 'R$ 31.250,00', power: '8,00 kWp', status: 'Enviada', date: '06/07/2025', validUntil: '20/07/2025', seller: 'Ana Paula Lima' },
    { id: 'PROP-2025-0410', customer: 'Mercado Bom Preço', value: 'R$ 132.450,00', power: '30,24 kWp', status: 'Visualizada', date: '10/05/2025', validUntil: '24/05/2025', seller: 'Ana Paula Lima' },
    { id: 'PROP-2025-0398', customer: 'Condomínio Vila Verde', value: 'R$ 67.900,00', power: '15,12 kWp', seller: 'Ana Paula Lima', date: '05/05/2025', validUntil: '19/05/2025', status: 'Aprovada' },
  ]);

  const kpis = [
    { label: 'TOTAL ENVIADAS', value: 'R$ 485.2k', subValue: '12 propostas', icon: <FileText size={20} />, color: 'blue' },
    { label: 'TAXA CONVERSÃO', value: '48%', subValue: '+5% vs mês ant.', icon: <BarChart2 size={20} />, color: 'purple' },
    { label: 'POTÊNCIA NEGOCIADA', value: '245 kWp', subValue: '8 processos', icon: <Zap size={20} />, color: 'orange' },
    { label: 'ACEITAS (MÊS)', value: 'R$ 212k', subValue: '6 propostas', icon: <CheckCircle2 size={20} />, color: 'green' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title="Propostas Comerciais" 
        subtitle="Controle e acompanhamento de propostas técnicas e orçamentos comerciais."
        actions={
          <div className="flex gap-3">
            <Button variant="outline" leftIcon={<FileText size={16} />}>Modelos</Button>
            <Button leftIcon={<Plus size={16} />} onClick={() => onNavigate('budget')}>Nova Proposta</Button>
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
              <div className="flex-1 min-w-0">
                <p className="label-caps opacity-60 truncate">{kpi.label}</p>
                <div className="flex items-baseline gap-2">
                   <h3 className="text-2xl font-bold text-gray-900 mt-0.5 tabular-nums">{kpi.value}</h3>
                   <span className="text-[10px] font-bold text-gray-400">{kpi.subValue}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="p-6 border-b border-[var(--color-brand-border)] flex items-center justify-between">
          <h3 className="text-[15px] font-bold text-gray-900">Propostas Recentes</h3>
          <div className="flex gap-2">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Buscar por cliente ou ID..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
            </div>
            <Button variant="ghost" size="sm" leftIcon={<Filter size={16} />}>Filtros</Button>
          </div>
        </div>
        <Table 
          columns={[
            { header: 'ID', accessor: 'id', render: (val) => <span className="text-[12px] font-bold text-[var(--color-brand-primary)] tabular-nums uppercase">{val}</span> },
            { header: 'CLIENTE', accessor: 'customer', render: (val) => <span className="text-[13px] font-bold text-gray-900">{val}</span> },
            { header: 'POTÊNCIA', accessor: 'power', render: (val) => (
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-gray-700 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-100">
                <Zap size={10} className="text-orange-500" />
                {val}
              </div>
            )},
            { header: 'VALOR', accessor: 'value', render: (val) => <span className="text-[13px] font-bold text-gray-900 tabular-nums">{val}</span> },
            { header: 'STATUS', accessor: 'status', render: (val) => (
              <Badge variant={
                val === 'Aprovada' ? 'green' : 
                val === 'Enviada' ? 'blue' : 
                val === 'Visualizada' ? 'purple' : 'gray'
              }>{val}</Badge>
            )},
            { header: 'VENDEDOR', accessor: 'seller', render: (val) => <span className="text-[12px] font-medium text-gray-500">{val}</span> },
            { header: '', accessor: 'actions', render: () => (
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon"><Eye size={16} /></Button>
                <Button variant="ghost" size="icon"><Share2 size={16} /></Button>
                <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
              </div>
            )}
          ]}
          data={proposals}
        />
      </Card>
    </div>
  );
}
