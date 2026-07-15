import React, { useState } from 'react';
import { 
  LayoutDashboard, Trophy, FileText, Send, Folder, Triangle, 
  ShieldCheck, HardHat, Headphones, BarChart2, Settings, Search, Plus, 
  ChevronDown, MapPin, Tag, User, Calendar, Filter, MoreHorizontal, Eye, Clock, CheckCircle2, AlertCircle, Hammer, DollarSign, Wrench, Sparkles, Zap, Download, Edit3, Trash2
} from 'lucide-react';
import { Project } from '../types';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';
import { SLABar } from './ui/Misc';

interface EngineeringModuleProps {
  onNavigate: (view: string, projectId?: string) => void;
  projects: Project[];
}

export default function EngineeringModule({ onNavigate, projects }: EngineeringModuleProps) {
  const engineeringProjects = projects.filter(p => p.step === 'Engenharia');

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title="Engenharia" 
        subtitle="Dimensionamento técnico, validação de solicitações e emissão de pareceres."
        actions={
          <Button variant="outline" leftIcon={<Download size={16} />}>Exportar Fila</Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'FILA TÉCNICA', value: '8', icon: <Triangle size={20} />, color: 'blue' },
          { label: 'AGUARDANDO APROVAÇÃO', value: '3', icon: <CheckCircle2 size={20} />, color: 'amber' },
          { label: 'PRAZO MÉDIO (SLA)', value: '2.4 dias', icon: <Clock size={20} />, color: 'green' },
          { label: 'ALERTAS CRÍTICOS', value: '1', icon: <AlertCircle size={20} />, color: 'red' },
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
          <h3 className="text-[15px] font-bold text-gray-900">Processos em Análise Técnica</h3>
          <div className="flex gap-2">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Buscar ID ou cliente..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
            </div>
            <Button variant="ghost" size="sm" leftIcon={<Filter size={16} />}>Filtros</Button>
          </div>
        </div>
        <Table 
          columns={[
            { header: 'ID / PROCESSO', accessor: 'id', render: (val) => <span className="font-bold text-[13px] text-[var(--color-brand-primary)] tabular-nums">{val}</span> },
            { header: 'COLABORADOR / CLIENTE', accessor: 'customer', render: (val) => <span className="font-bold text-[13px] text-gray-900">{val}</span> },
            { header: 'PROGRESSO', accessor: 'id', render: () => (
              <div className="w-24">
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[var(--color-brand-primary)]" style={{ width: '15%' }} />
                </div>
              </div>
            )},
            { header: 'STATUS', accessor: 'status', render: (val) => <Badge variant="amber">{val}</Badge> },
            { header: 'SLA RESTANTE', accessor: 'id', render: () => <SLABar progress={75} /> },
            { header: '', accessor: 'actions', render: (_, row) => (
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon" onClick={() => onNavigate('engineering-detail', row.id)}>
                  <Eye size={16} />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal size={16} />
                </Button>
              </div>
            )}
          ]}
          data={engineeringProjects}
        />
      </Card>
    </div>
  );
}
