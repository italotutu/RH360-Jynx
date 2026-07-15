import React, { useState } from 'react';
import { 
  FileText, Search, ShieldCheck, Calendar, Zap, Download, Filter, 
  MoreHorizontal, Eye, Edit3, Trash2, Sparkles, ChevronDown, Plus
} from 'lucide-react';

import { Project } from '../types';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';

interface HomologationModuleProps {
  onNavigate: (view: string, id?: string) => void;
  projects: Project[];
}

export default function HomologationModule({ onNavigate, projects }: HomologationModuleProps) {
  const homologationProjects = projects.filter(p => (p.status as string) === 'Em homologação' || (p.status as string) === 'Pendente' || (p.status as string) === 'Com pendência');

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title="Homologação Técnica" 
        subtitle="Controle de protocolos, pareceres de acesso e vistorias junto às concessionárias."
        actions={
          <div className="flex gap-3">
            <Button variant="outline" leftIcon={<Download size={16} />}>Exportar Fila</Button>
            <Button leftIcon={<Plus size={16} />}>Novo Protocolo</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'DOSSIÊS PENDENTES', value: '2', icon: <FileText size={20} />, color: 'gray' },
          { label: 'EM ANÁLISE', value: '5', icon: <Search size={20} />, color: 'blue' },
          { label: 'VISTORIAS (MÊS)', value: '1', icon: <Calendar size={20} />, color: 'purple' },
          { label: 'TROCA DE MEDIDOR', value: '3', icon: <Zap size={20} />, color: 'green' },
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

      <Card className="bg-gray-900 text-white border-gray-800 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white/10 rounded-[12px] flex items-center justify-center text-orange-400">
              <Sparkles size={20} />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-500">Assistente RH360 IA</p>
              <p className="text-[13px] text-gray-300">Detectamos 3 novos pareceres de acesso. Deseja realizar a leitura automática e extrair os prazos?</p>
            </div>
          </div>
          <Button variant="outline" className="bg-white/5 border-white/10 text-white hover:bg-white/10">Processar Documentos</Button>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="p-6 border-b border-[var(--color-brand-border)] flex items-center justify-between">
          <h3 className="text-[15px] font-bold text-gray-900">Fila de Homologação</h3>
          <div className="flex gap-2">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Buscar por protocolo ou cliente..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
            </div>
            <Button variant="ghost" size="sm" leftIcon={<Filter size={16} />}>Filtros</Button>
          </div>
        </div>
        <Table 
          columns={[
            { header: 'PROJETO', accessor: 'id', render: (val) => <span className="text-[12px] font-bold text-[var(--color-brand-primary)] tabular-nums uppercase">{val}</span> },
            { header: 'CLIENTE', accessor: 'customer', render: (val, row: any) => (
              <div>
                <p className="text-[13px] font-bold text-gray-900">{val}</p>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{row.power}</p>
              </div>
            )},
            { header: 'CONCESSIONÁRIA', accessor: 'utility', render: () => <span className="text-[13px] font-bold text-gray-700">Neoenergia Brasília</span> },
            { header: 'STATUS', accessor: 'status', render: (val) => (
              <Badge variant={
                val === 'Aprovado' ? 'green' : 
                val === 'Com pendência' ? 'red' : 
                val === 'Em análise' ? 'blue' : 'gray'
              }>{val}</Badge>
            )},
            { header: 'PRAZO', accessor: 'deadline', render: () => <span className="text-[12px] font-bold text-gray-500 tabular-nums">5 dias</span> },
            { header: '', accessor: 'actions', render: (_, row: any) => (
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon" onClick={() => onNavigate('project-detail', row.id)}><Eye size={16} /></Button>
                <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
              </div>
            )}
          ]}
          data={homologationProjects}
        />
      </Card>
    </div>
  );
}

function PlusIcon({ size, className }: { size?: number, className?: string }) {
  return <FileText size={size} className={className} />;
}
