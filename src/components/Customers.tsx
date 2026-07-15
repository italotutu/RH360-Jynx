import React, { useState } from 'react';
import { 
  Users, Search, Plus, ChevronDown, Eye, MoreHorizontal, User as UserIcon, Building, Briefcase, MapPin, Tag, Filter
} from 'lucide-react';
import { Employee } from '../types';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';
import { Avatar, Modal } from './ui/Misc';

interface EmployeesProps {
  onNavigate: (view: string, employeeId?: string) => void;
  employees: Employee[];
}

export default function Employees({ onNavigate, employees }: EmployeesProps) {
  const [isNewEmployeeModalOpen, setIsNewEmployeeModalOpen] = useState(false);

  // KPIs
  const activeCount = employees.filter(e => e.status === 'Ativo').length;
  const awayCount = employees.filter(e => e.status === 'Afastado').length;
  const preAdmitCount = employees.filter(e => e.status === 'Pré-admissão').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title="Colaboradores"
        subtitle="Gerencie o quadro de funcionários da RH360 Corporate."
        actions={
          <Button leftIcon={<Plus className="w-4 h-4" />} onClick={() => setIsNewEmployeeModalOpen(true)}>
            Novo colaborador
          </Button>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'ATIVOS', value: activeCount, icon: <Users size={20} />, color: 'green' },
          { label: 'AFASTADOS', value: awayCount, icon: <UserIcon size={20} />, color: 'amber' },
          { label: 'PRÉ-ADMISSÃO', value: preAdmitCount, icon: <Plus size={20} />, color: 'blue' },
        ].map((kpi, i) => (
          <Card key={i} className="p-6">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-[12px] bg-${kpi.color}-50 text-${kpi.color}-600 flex items-center justify-center`}>
                {kpi.icon}
              </div>
              <div>
                <p className="label-caps opacity-60">{kpi.label}</p>
                <h3 className="text-2xl font-bold text-[var(--color-brand-text-primary)] mt-0.5 tabular-nums">{kpi.value}</h3>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Data Table */}
      <Card className="overflow-hidden">
        <div className="p-6 border-b border-[var(--color-brand-border)] flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Buscar colaborador por nome, CPF ou e-mail..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" leftIcon={<Filter className="w-4 h-4" />}>
              Filtrar
            </Button>
            <div className="h-4 w-px bg-gray-200 mx-2" />
            <select className="bg-white border border-[var(--color-brand-border)] rounded-[8px] px-3 py-2 text-[13px] font-bold outline-none focus:ring-2 focus:ring-orange-500/20">
              <option>Todos Departamentos</option>
            </select>
          </div>
        </div>
        <Table 
          columns={[
            { header: 'NOME / E-MAIL', accessor: 'name', render: (val, row) => (
              <div className="flex items-center gap-3">
                <Avatar name={val} size="sm" />
                <div>
                  <p className="font-bold text-[13px] text-[var(--color-brand-text-primary)]">{val}</p>
                  <p className="text-[12px] text-[var(--color-brand-text-secondary)]">{row.email}</p>
                </div>
              </div>
            )},
            { header: 'CARGO', accessor: 'role', render: (val) => <span className="text-[13px] font-medium text-gray-700">{val}</span> },
            { header: 'DEPARTAMENTO', accessor: 'department', render: (val) => <span className="text-[13px] font-medium text-gray-700">{val}</span> },
            { header: 'FILIAL', accessor: 'branch', render: (val) => <span className="text-[13px] font-medium text-gray-700">{val}</span> },
            { header: 'STATUS', accessor: 'status', render: (val) => (
              <Badge variant={val === 'Ativo' ? 'green' : val === 'Afastado' ? 'amber' : 'blue'}>
                {val}
              </Badge>
            )},
            { header: '', accessor: 'actions', render: (_, row) => (
              <div className="flex items-center justify-end gap-1">
                <Button variant="ghost" size="icon" onClick={() => onNavigate('profile-360', row.id)}>
                  <Eye className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            )}
          ]}
          data={employees}
        />
      </Card>

      <Modal
        isOpen={isNewEmployeeModalOpen}
        onClose={() => setIsNewEmployeeModalOpen(false)}
        title="Novo Colaborador"
      >
        <div className="space-y-8 p-2">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-6">
              <h4 className="label-caps opacity-60 border-b border-gray-100 pb-2 flex items-center gap-2">
                <UserIcon className="w-4 h-4" /> Dados Básicos
              </h4>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Nome Completo</label>
                  <input type="text" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none focus:ring-2 focus:ring-orange-500/20" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">CPF</label>
                    <input type="text" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none focus:ring-2 focus:ring-orange-500/20" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Data Nasc.</label>
                    <input type="date" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none focus:ring-2 focus:ring-orange-500/20" />
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="label-caps opacity-60 border-b border-gray-100 pb-2 flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Profissional
              </h4>
              <div className="space-y-4">
                 <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Cargo</label>
                  <input type="text" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none focus:ring-2 focus:ring-orange-500/20" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Departamento</label>
                    <input type="text" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none focus:ring-2 focus:ring-orange-500/20" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Filial</label>
                    <select className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none focus:ring-2 focus:ring-orange-500/20 font-bold">
                      <option>Matriz SP</option>
                      <option>Filial PR</option>
                      <option>Filial RJ</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-[var(--color-brand-border)]">
            <Button variant="ghost" onClick={() => setIsNewEmployeeModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setIsNewEmployeeModalOpen(false)}>
              Salvar Colaborador
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
