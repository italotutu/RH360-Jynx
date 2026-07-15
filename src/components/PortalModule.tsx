import React, { useState } from 'react';
import { 
  Users, Layout, FileText, Settings, Key, Eye, MoreHorizontal, 
  ExternalLink, Mail, Phone, Clock, FileDown, CheckCircle2, Shield, AlertCircle, Plus, Filter, Search
} from 'lucide-react';
import { Project } from '../types';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';
import { Modal } from './ui/Misc';

interface PortalModuleProps {
  onNavigate: (view: string, id?: string) => void;
  projects: Project[];
  view?: string;
}

export default function PortalModule({ onNavigate, projects, view = 'portal' }: PortalModuleProps) {
  const getTitle = () => {
    switch(view) {
      case 'portal-tracking': return 'Acompanhamento do Projeto';
      case 'portal-docs': return 'Documentos do Cliente';
      case 'portal-tickets': return 'Chamados do Cliente';
      default: return 'Portal do Cliente';
    }
  };

  const renderContent = () => {
    switch(view) {
      case 'portal-tracking': return <TrackingAdminView />;
      case 'portal-docs': return <DocsAdminView />;
      case 'portal-tickets': return <TicketsAdminView />;
      default: return <AccessAdminView onNavigate={onNavigate} />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title={getTitle()} 
        subtitle="Gerenciamento da interface externa e interação com o cliente final."
        actions={
          <div className="flex gap-3">
            <Button variant="outline" leftIcon={<Settings size={16} />}>Configurar Portal</Button>
            <Button leftIcon={<Key size={16} />}>Novo Acesso</Button>
          </div>
        }
      />

      {renderContent()}
    </div>
  );
}

function AccessAdminView({ onNavigate }: any) {
  return (
    <Card className="overflow-hidden">
      <div className="p-6 border-b border-[var(--color-brand-border)] flex items-center justify-between">
        <h3 className="text-[15px] font-bold text-gray-900">Clientes com Acesso Ativo</h3>
        <div className="flex gap-2">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Buscar cliente..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
          </div>
          <Button variant="ghost" size="sm" leftIcon={<Filter size={16} />}>Filtros</Button>
        </div>
      </div>
      <Table 
        columns={[
          { header: 'CLIENTE / PROJETO', accessor: 'customer', render: (val, row: any) => (
            <div>
              <p className="text-[13px] font-bold text-gray-900">{val}</p>
              <p className="text-[11px] font-bold text-[var(--color-brand-primary)] tabular-nums">{row.project}</p>
            </div>
          )},
          { header: 'PESSOA AUTORIZADA', accessor: 'authorized', render: (val) => <span className="text-[13px] font-medium text-gray-700">{val}</span> },
          { header: 'CONTATO', accessor: 'contact', render: (val, row: any) => (
            <div className="space-y-0.5">
              <p className="text-[12px] font-medium text-gray-600 flex items-center gap-1"><Mail size={12} className="opacity-40" /> {val}</p>
              <p className="text-[11px] font-medium text-gray-400 flex items-center gap-1"><Phone size={11} className="opacity-40" /> {row.phone}</p>
            </div>
          )},
          { header: 'STATUS', accessor: 'status', render: (val) => <Badge variant={val === 'Ativo' ? 'green' : 'amber'}>{val}</Badge> },
          { header: 'ÚLTIMO LOGIN', accessor: 'lastLogin', render: (val) => <span className="text-[12px] font-bold text-gray-500 tabular-nums">{val}</span> },
          { header: '', accessor: 'actions', render: () => (
            <div className="flex justify-end gap-1">
              <Button variant="ghost" size="icon" title="Ver como cliente"><ExternalLink size={16} /></Button>
              <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
            </div>
          )}
        ]}
        data={[
          { id: '1', customer: 'Mercado Bom Preço', project: 'PRJ-0432', authorized: 'Felipe Albuquerque', contact: 'felipe@email.com', phone: '(61) 99999-9999', status: 'Ativo', lastLogin: 'Hoje, 10:45' },
        ]}
      />
    </Card>
  );
}

function TrackingAdminView() {
  return (
    <Card className="overflow-hidden">
      <Table 
        columns={[
          { header: 'ETAPA DO PROJETO', accessor: 'step', render: (val) => <span className="text-[13px] font-bold text-gray-900">{val}</span> },
          { header: 'DESCRIÇÃO PERSONALIZADA (VISÍVEL AO CLIENTE)', accessor: 'desc', render: (val) => <span className="text-[13px] font-medium text-gray-600">{val}</span> },
          { header: 'VISÍVEL', accessor: 'visible', render: (val) => <Badge variant={val ? 'green' : 'gray'}>{val ? 'Visível' : 'Oculto'}</Badge> },
          { header: '', accessor: 'actions', render: () => (
            <div className="flex justify-end gap-1">
              <Button variant="ghost" size="icon"><Eye size={16} /></Button>
              <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
            </div>
          )}
        ]}
        data={[
          { step: 'Engenharia', desc: 'Seu projeto está sendo dimensionado por nossos engenheiros.', visible: true },
          { step: 'Homologação', desc: 'Documentos enviados para a concessionária.', visible: true },
          { step: 'Compras', desc: 'Materiais em preparação.', visible: true },
          { step: 'Obra', desc: 'Equipe a caminho para a instalação.', visible: true },
          { step: 'Concluído', desc: 'Projeto concluído. Usina em operação.', visible: true },
        ]}
      />
    </Card>
  );
}

function DocsAdminView() {
  return (
    <Card className="overflow-hidden">
      <Table 
        columns={[
          { header: 'DOCUMENTO', accessor: 'doc', render: (val) => <span className="text-[13px] font-bold text-gray-900">{val}</span> },
          { header: 'CATEGORIA', accessor: 'cat', render: (val) => <span className="text-[12px] font-bold text-gray-400 uppercase tracking-widest">{val}</span> },
          { header: 'PROJETO', accessor: 'proj', render: (val) => <span className="text-[12px] font-bold text-[var(--color-brand-primary)] tabular-nums">{val}</span> },
          { header: 'VISÍVEL', accessor: 'vis', render: (val) => <Badge variant={val ? 'green' : 'gray'}>{val ? 'Visível ao cliente' : 'Interno'}</Badge> },
          { header: '', accessor: 'actions', render: () => (
            <div className="flex justify-end gap-1">
              <Button variant="ghost" size="icon"><Eye size={16} /></Button>
              <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
            </div>
          )}
        ]}
        data={[
          { doc: 'Proposta Comercial - PROP-0432.pdf', cat: 'Proposta', proj: 'PRJ-0432', vis: true },
          { doc: 'Contrato de Serviço.pdf', cat: 'Contrato', proj: 'PRJ-0432', vis: true },
          { doc: 'Parecer de Acesso.pdf', cat: 'Homologação', proj: 'PRJ-0432', vis: true },
          { doc: 'Fatura de Energia.pdf', cat: 'Fatura', proj: 'PRJ-0432', vis: false },
        ]}
      />
    </Card>
  );
}

function TicketsAdminView() {
  return (
    <Card className="overflow-hidden">
      <Table 
        columns={[
          { header: 'CÓDIGO', accessor: 'code', render: (val) => <span className="text-[12px] font-bold text-[var(--color-brand-primary)] tabular-nums">{val}</span> },
          { header: 'CLIENTE / PROJETO', accessor: 'customer', render: (val, row: any) => (
            <div>
              <p className="text-[13px] font-bold text-gray-900">{val}</p>
              <p className="text-[11px] font-bold text-gray-400 tabular-nums">{row.proj}</p>
            </div>
          )},
          { header: 'ASSUNTO', accessor: 'subject', render: (val) => <span className="text-[13px] font-bold text-gray-700">{val}</span> },
          { header: 'DATA', accessor: 'date', render: (val) => <span className="text-[12px] font-bold text-gray-500 tabular-nums">{val}</span> },
          { header: 'STATUS', accessor: 'status', render: (val) => <Badge variant="amber">{val}</Badge> },
          { header: '', accessor: 'actions', render: () => (
            <div className="flex justify-end gap-1">
              <Button variant="ghost" size="icon"><Eye size={16} /></Button>
              <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
            </div>
          )}
        ]}
        data={[
          { id: '1', code: 'TKT-104', customer: 'Mercado Bom Preço', proj: 'PRJ-0432', subject: 'Inversor desligando', date: 'Hoje, 09:12', status: 'Aberto' },
        ]}
      />
    </Card>
  );
}
