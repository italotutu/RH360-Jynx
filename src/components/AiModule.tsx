import React, { useState } from 'react';
import { 
  Sparkles, FileText, Upload, Eye, MoreHorizontal, FileCheck, 
  AlertCircle, CheckCircle2, Bot, FileDown, Search, ArrowRight, Activity, Zap, Filter
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';
import { Modal } from './ui/Misc';

interface AiModuleProps {
  onNavigate: (view: string) => void;
  view?: string;
}

export default function AiModule({ onNavigate, view = 'ai' }: AiModuleProps) {
  const renderContent = () => {
    switch(view) {
      case 'ai-invoice': return <AiInvoiceView />;
      case 'ai-access': return <AiAccessView />;
      case 'ai-nf': return <AiNfView />;
      case 'ai-review': return <AiReviewView />;
      case 'ai':
      default: return <AiVaultView />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {renderContent()}
    </div>
  );
}

function AiVaultView() {
  return (
    <>
      <PageHeader 
        title="Cofre de Documentos (IA)" 
        subtitle="Repositório central de documentos com processamento inteligente de dados."
        actions={
          <Button leftIcon={<Upload size={16} />}>Novo Upload</Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'PROCESSADOS COM SUCESSO', value: '1,248', icon: <CheckCircle2 size={20} />, color: 'green' },
          { label: 'AGUARDANDO REVISÃO', value: '12', icon: <Activity size={20} />, color: 'amber' },
          { label: 'CRÉDITOS IA RESTANTES', value: '85%', icon: <Zap size={20} />, color: 'blue' },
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
          <h3 className="text-[15px] font-bold text-gray-900">Histórico de Processamento</h3>
          <div className="flex gap-2">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Buscar documento..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
            </div>
            <Button variant="ghost" size="sm" leftIcon={<Filter size={16} />}>Filtros</Button>
          </div>
        </div>
        <Table 
          columns={[
            { header: 'DOCUMENTO', accessor: 'doc', render: (val) => <span className="font-bold text-[13px] text-gray-900">{val}</span> },
            { header: 'ID / PROCESSO', accessor: 'proj', render: (val) => <span className="font-bold text-[12px] text-[var(--color-brand-primary)] tabular-nums">{val}</span> },
            { header: 'TIPO', accessor: 'type', render: (val) => <Badge variant="gray">{val}</Badge> },
            { header: 'STATUS IA', accessor: 'status', render: (val) => <Badge variant={val === 'Confirmado' ? 'green' : 'amber'}>{val}</Badge> },
            { header: 'DATA', accessor: 'date', render: (val) => <span className="text-[12px] font-bold text-gray-500 tabular-nums">{val}</span> },
            { header: '', accessor: 'actions', render: () => (
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon" title="Ler com IA"><Bot size={16} className="text-[var(--color-brand-primary)]" /></Button>
                <Button variant="ghost" size="icon"><Eye size={16} /></Button>
                <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
              </div>
            )}
          ]}
          data={[
            { doc: 'Fatura_Neoenergia.pdf', proj: 'PRJ-0432', type: 'Fatura', status: 'Lido (Pendente)', date: '10/05/2026' },
            { doc: 'Parecer_Assinado.pdf', proj: 'PRJ-0432', type: 'Parecer', status: 'Confirmado', date: '15/05/2026' },
            { doc: 'NF_Sinosolar.xml', proj: 'PRJ-0432', type: 'Nota Fiscal', status: 'Aguardando', date: 'Hoje, 09:12' },
          ]}
        />
      </Card>
    </>
  );
}

function AiInvoiceView() { return <div className="p-20 text-center opacity-40">Módulo de Leitura de Fatura em Construção</div>; }
function AiAccessView() { return <div className="p-20 text-center opacity-40">Módulo de Leitura de Parecer em Construção</div>; }
function AiNfView() { return <div className="p-20 text-center opacity-40">Módulo de Leitura de NF em Construção</div>; }
function AiReviewView() { return <div className="p-20 text-center opacity-40">Módulo de Revisão Humana em Construção</div>; }
