import React, { useState } from 'react';
import { 
  Plus, Search, Filter, MoreVertical, Calendar, Clock, 
  DollarSign, Target, Activity, Phone, Mail, MessageSquare, 
  MapPin, User, ChevronRight, Eye, Trash2, Edit3, 
  AlertCircle, CheckCircle2, FileText, Send, Paperclip, Zap, X, ArrowUpRight,
  Download, ChevronDown, List, LayoutGrid, MoreHorizontal
} from 'lucide-react';
import { Project } from '../types';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';
import { Modal } from './ui/Misc';

interface CrmProps {
  onBack: () => void;
  onNavigate: (view: string, projectId?: string) => void;
  projects: Project[];
}

const COLUMNS = [
  { id: 'Novo lead', title: 'Novo lead', color: 'bg-blue-500' },
  { id: 'Em contato', title: 'Em contato', color: 'bg-indigo-500' },
  { id: 'Conta de energia recebida', title: 'Conta de energia', color: 'bg-purple-500' },
  { id: 'Orçamento em elaboração', title: 'Orçamento', color: 'bg-yellow-500' },
  { id: 'Proposta enviada', title: 'Proposta enviada', color: 'bg-orange-500' },
  { id: 'Fechado ganho', title: 'Fechado ganho', color: 'bg-green-500' },
];

export default function Crm({ onBack, onNavigate, projects }: CrmProps) {
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 h-full flex flex-col">
      <PageHeader 
        title="CRM & Pipeline" 
        subtitle="Gestão do funil de vendas, prospecção e conversão de leads."
        actions={
          <div className="flex gap-3">
             <div className="flex bg-gray-100 p-1 rounded-[10px] border border-[var(--color-brand-border)]">
              <button 
                onClick={() => setViewMode('list')}
                className={`px-4 py-1.5 rounded-[6px] flex items-center gap-2 text-[12px] font-bold transition-all ${viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <List size={14} /> Lista
              </button>
              <button 
                onClick={() => setViewMode('kanban')}
                className={`px-4 py-1.5 rounded-[6px] flex items-center gap-2 text-[12px] font-bold transition-all ${viewMode === 'kanban' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <LayoutGrid size={14} /> Kanban
              </button>
            </div>
            <Button leftIcon={<Plus size={16} />} onClick={() => setIsModalOpen(true)}>Nova Oportunidade</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'TOTAL OPORTUNIDADES', value: '84', icon: <Target size={20} />, color: 'blue' },
          { label: 'VALOR POTENCIAL', value: 'R$ 2.8M', icon: <DollarSign size={20} />, color: 'green' },
          { label: 'TAXA DE CONVERSÃO', value: '23.6%', icon: <Activity size={20} />, color: 'purple' },
          { label: 'EM NEGOCIAÇÃO', value: '15', icon: <MessageSquare size={20} />, color: 'amber' },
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

      <div className="flex-1 min-h-0">
        {viewMode === 'list' ? (
          <Card className="overflow-hidden">
            <div className="p-6 border-b border-[var(--color-brand-border)] flex items-center justify-between">
              <h3 className="text-[15px] font-bold text-gray-900">Leads & Oportunidades Ativas</h3>
              <div className="flex gap-2">
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="text" placeholder="Buscar por nome ou código..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
                </div>
                <Button variant="ghost" size="sm" leftIcon={<Filter size={16} />}>Filtros</Button>
              </div>
            </div>
            <Table 
              columns={[
                { header: 'CÓDIGO / CLIENTE', accessor: 'customer', render: (val, row: any) => (
                  <div>
                    <p className="text-[13px] font-bold text-gray-900">{val}</p>
                    <p className="text-[11px] font-bold text-[var(--color-brand-primary)] tabular-nums">{row.code}</p>
                  </div>
                )},
                { header: 'ETAPA', accessor: 'status', render: (val) => <Badge variant={val === 'Fechado ganho' ? 'green' : 'blue'}>{val}</Badge> },
                { header: 'VALOR', accessor: 'value', render: (val) => <span className="text-[13px] font-bold text-gray-900 tabular-nums">R$ {Number(val).toLocaleString()}</span> },
                { header: 'RESPONSÁVEL', accessor: 'seller', render: (val) => <span className="text-[13px] font-medium text-gray-600">{val}</span> },
                { header: 'PRÓXIMA AÇÃO', accessor: 'nextActivity', render: (val) => <span className="text-[12px] font-bold text-gray-500">{val}</span> },
                { header: '', accessor: 'actions', render: () => (
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon"><Eye size={16} /></Button>
                    <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
                  </div>
                )}
              ]}
              data={[
                { id: '1', code: 'OP-2025-0432', customer: 'Felipe Albuquerque', seller: 'Ana Paula Lima', value: '31250', status: 'Fechado ganho', nextActivity: 'Assinar contrato' },
                { id: '2', code: 'OP-2025-0435', customer: 'João Martins', seller: 'Ricardo Silva', value: '36800', status: 'Em contato', nextActivity: 'Ligar hoje' },
              ]}
            />
          </Card>
        ) : (
          <div className="flex gap-6 overflow-x-auto pb-8 custom-scrollbar h-full min-h-[500px]">
             {COLUMNS.map(col => (
               <div key={col.id} className="w-80 flex-none flex flex-col gap-4">
                  <div className="flex items-center justify-between bg-white p-3 rounded-[12px] border border-[var(--color-brand-border)] shadow-sm">
                    <div className="flex items-center gap-2">
                       <div className={`w-3 h-3 rounded-full ${col.color}`} />
                       <span className="text-[13px] font-bold text-gray-900">{col.title}</span>
                    </div>
                    <span className="text-[11px] font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-md">2</span>
                  </div>
                  <div className="flex-1 space-y-3 overflow-y-auto">
                     <div className="bg-white p-4 rounded-[16px] border border-[var(--color-brand-border)] shadow-sm hover:border-[var(--color-brand-primary)] cursor-pointer transition-all">
                        <div className="flex justify-between items-start mb-2">
                           <span className="text-[10px] font-bold text-gray-400 tabular-nums">OP-432</span>
                           <Badge variant="blue" size="sm">Hot</Badge>
                        </div>
                        <p className="text-[13px] font-bold text-gray-900 mb-4">Felipe Albuquerque</p>
                        <div className="flex justify-between items-end">
                           <div className="flex -space-x-2">
                              <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white" />
                           </div>
                           <span className="text-[13px] font-bold text-gray-900 tabular-nums">R$ 31k</span>
                        </div>
                     </div>
                  </div>
               </div>
             ))}
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nova Oportunidade">
        <div className="space-y-6 p-2">
          <div className="space-y-1.5">
            <label className="label-caps opacity-60">Cliente</label>
            <select className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none font-bold">
               <option>Selecione um cliente...</option>
               <option>+ Cadastrar Novo</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="label-caps opacity-60">Valor Estimado</label>
              <input type="text" placeholder="R$ 0,00" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none font-bold" />
            </div>
            <div className="space-y-1.5">
              <label className="label-caps opacity-60">Probabilidade</label>
              <select className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none font-bold">
                <option>Baixa</option>
                <option>Média</option>
                <option>Alta</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-[var(--color-brand-border)]">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button onClick={() => setIsModalOpen(false)}>Criar Oportunidade</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
