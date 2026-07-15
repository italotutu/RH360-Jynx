import React, { useState } from 'react';
import { 
  Plus, Calendar, Clock, CheckCircle2, AlertCircle, 
  Phone, Mail, MessageSquare, MapPin, User, Search, Filter,
  MoreVertical, MoreHorizontal, Edit3, Trash2, ChevronRight
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';
import { Modal } from './ui/Misc';

export default function CommercialActivities() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title="Atividades Comerciais" 
        subtitle="Controle de agenda, follow-ups e compromissos da equipe comercial."
        actions={
          <div className="flex gap-3">
             <Button variant="outline" leftIcon={<Calendar className="w-4 h-4" />}>Ver Agenda</Button>
             <Button leftIcon={<Plus className="w-4 h-4" />} onClick={() => setIsModalOpen(true)}>Nova Atividade</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'HOJE', value: '5', icon: <Calendar size={20} />, color: 'blue' },
          { label: 'ATRASADAS', value: '2', icon: <AlertCircle size={20} />, color: 'red' },
          { label: 'PRÓXIMOS 7 DIAS', value: '14', icon: <Clock size={20} />, color: 'amber' },
          { label: 'CONCLUÍDAS/MÊS', value: '42', icon: <CheckCircle2 size={20} />, color: 'green' },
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
          <div className="flex gap-2 p-1 bg-gray-100/50 rounded-[10px] border border-[var(--color-brand-border)]">
             <button className="px-4 py-1.5 rounded-[6px] font-bold text-[12px] bg-white text-[var(--color-brand-primary)] shadow-sm">Todas</button>
             <button className="px-4 py-1.5 rounded-[6px] font-bold text-[12px] text-gray-500 hover:text-gray-700">Pendentes</button>
             <button className="px-4 py-1.5 rounded-[6px] font-bold text-[12px] text-gray-500 hover:text-gray-700">Concluídas</button>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Buscar atividades..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
            </div>
            <Button variant="ghost" size="sm" leftIcon={<Filter size={16} />}>Filtros</Button>
          </div>
        </div>
        <Table 
          columns={[
            { header: 'TIPO', accessor: 'type', render: (val) => {
              const icons: any = {
                'Ligação': <Phone className="w-4 h-4" />,
                'E-mail': <Mail className="w-4 h-4" />,
                'WhatsApp': <MessageSquare className="w-4 h-4" />,
                'Visita': <MapPin className="w-4 h-4" />,
                'Reunião': <User className="w-4 h-4" />,
              };
              return (
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gray-50 rounded-[6px] flex items-center justify-center text-gray-400 border border-gray-100">
                    {icons[val] || <Calendar className="w-4 h-4" />}
                  </div>
                  <span className="text-[12px] font-bold text-gray-700">{val}</span>
                </div>
              );
            }},
            { header: 'TÍTULO / OPORTUNIDADE', accessor: 'title', render: (val, row: any) => (
              <div>
                <p className="text-[13px] font-bold text-gray-900">{val}</p>
                <p className="text-[11px] text-[var(--color-brand-primary)] font-bold uppercase tabular-nums">{row.opportunity}</p>
              </div>
            )},
            { header: 'COLABORADOR', accessor: 'customer', render: (val) => <span className="text-[13px] font-medium text-gray-700">{val}</span> },
            { header: 'RESPONSÁVEL', accessor: 'responsible', render: (val) => <span className="text-[13px] font-medium text-gray-600">{val}</span> },
            { header: 'PRAZO', accessor: 'deadline', render: (val) => <span className="text-[13px] font-bold text-gray-900 tabular-nums">{val}</span> },
            { header: 'STATUS', accessor: 'status', render: (val) => (
              <Badge variant={val === 'Concluída' ? 'green' : val === 'Atrasada' ? 'red' : 'amber'}>
                {val}
              </Badge>
            )},
            { header: '', accessor: 'actions', render: () => (
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon"><CheckCircle2 size={16} /></Button>
                <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
              </div>
            )}
          ]}
          data={[
            { type: 'Ligação', title: 'Follow-up da proposta', customer: 'Felipe Albuquerque', opportunity: 'OP-2025-0432', responsible: 'Ana Paula Lima', deadline: 'Hoje, 14:00', status: 'Pendente' },
            { type: 'WhatsApp', title: 'Enviar fotos da obra', customer: 'Condomínio Vila Verde', opportunity: 'OP-2025-0398', responsible: 'Ana Paula Lima', deadline: 'Ontem, 10:00', status: 'Atrasada' },
            { type: 'Visita', title: 'Vistoria técnica local', customer: 'Mercado Bom Preço', opportunity: 'OP-2025-0410', responsible: 'Ricardo Gomes', deadline: 'Hoje, 09:30', status: 'Concluída' },
          ]}
        />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nova Atividade Comercial">
        <div className="space-y-6 p-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="label-caps opacity-60">Tipo de Atividade</label>
              <select className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none font-bold">
                <option>Ligação</option>
                <option>WhatsApp</option>
                <option>Reunião</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="label-caps opacity-60">Prioridade</label>
              <select className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none font-bold">
                <option>Normal</option>
                <option>Alta</option>
                <option>Crítica</option>
              </select>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="label-caps opacity-60">Título da Atividade</label>
            <input type="text" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" placeholder="Ex: Follow-up de proposta" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="label-caps opacity-60">Data</label>
              <input type="date" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
            </div>
            <div className="space-y-1.5">
              <label className="label-caps opacity-60">Hora</label>
              <input type="time" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-[var(--color-brand-border)]">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button onClick={() => setIsModalOpen(false)}>Agendar Atividade</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
