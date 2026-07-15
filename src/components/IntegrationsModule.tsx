import React, { useState } from 'react';
import { 
  Link, MessagesSquare, FileSignature, Target, Globe, Activity, 
  CheckCircle2, AlertCircle, Search, Power, Settings, Shield, Plus, Filter, MoreHorizontal, Eye, ExternalLink, RefreshCw
} from 'lucide-react';

import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';

interface IntegrationsModuleProps {
  onNavigate: (view: string) => void;
  view?: string;
}

export default function IntegrationsModule({ onNavigate, view = 'integrations' }: IntegrationsModuleProps) {
  const getTitle = () => {
    switch(view) {
      case 'integrations-whatsapp': return 'WhatsApp Oficial';
      case 'integrations-esign': return 'Assinatura Eletrônica';
      case 'integrations-gupy': return 'Gupy Recrutamento';
      case 'integrations-logs': return 'Logs de Integração';
      default: return 'Integrações & Ecossistema';
    }
  };

  const renderContent = () => {
    switch(view) {
      case 'integrations-whatsapp': return <WhatsAppView />;
      case 'integrations-esign': return <EsignView />;
      case 'integrations-gupy': return <GupyView />;
      case 'integrations-logs': return <LogsView />;
      default: return <OverviewView onNavigate={onNavigate} />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title={getTitle()} 
        subtitle="Conecte o RH360 com as melhores ferramentas do mercado para automação total."
        actions={
          <div className="flex gap-3">
            <Button variant="outline" leftIcon={<RefreshCw size={16} />}>Sincronizar Tudo</Button>
            <Button leftIcon={<Plus size={16} />}>Novo Conector</Button>
          </div>
        }
      />

      {renderContent()}
    </div>
  );
}

function OverviewView({ onNavigate }: any) {
  const connectors = [
    { name: 'WhatsApp API', type: 'MENSAGERIA', status: 'Online', icon: <MessagesSquare size={24} />, color: 'green', desc: 'Envio de notificações automáticas via WhatsApp.' },
    { name: 'ZapSign', type: 'ASSINATURA', status: 'Online', icon: <FileSignature size={24} />, color: 'blue', desc: 'Assinatura de contratos e termos via link.' },
    { name: 'Gupy', type: 'RECRUTAMENTO', status: 'Online', icon: <Target size={24} />, color: 'orange', desc: 'Sincronização de vagas e onboarding.' },
    { name: 'Google Workspace', type: 'PRODUTIVIDADE', status: 'Online', icon: <Globe size={24} />, color: 'blue', desc: 'Drive, E-mail e Agenda integrados.' },
    { name: 'Slack', type: 'COMUNICAÇÃO', status: 'Offline', icon: <Activity size={24} />, color: 'purple', desc: 'Notificações de aprovação em canais.' },
    { name: 'ERP Sênior', type: 'ERP FISCAL', status: 'Offline', icon: <Link size={24} />, color: 'gray', desc: 'Sincronização de folha de pagamento.' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {connectors.map((c, i) => (
        <Card key={i} className="group hover:border-[var(--color-brand-primary)] transition-all flex flex-col justify-between p-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className={`w-12 h-12 rounded-[16px] bg-gray-50 text-${c.color === 'gray' ? 'gray' : c.color}-500 flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all border border-transparent group-hover:border-gray-100`}>
                {c.icon}
              </div>
              <Badge variant={c.status === 'Online' ? 'green' : 'gray'}>{c.status}</Badge>
            </div>
            <div>
              <p className="label-caps opacity-40 mb-1">{c.type}</p>
              <h3 className="text-[15px] font-bold text-gray-900">{c.name}</h3>
              <p className="text-[12px] text-gray-500 mt-1 line-clamp-2">{c.desc}</p>
            </div>
          </div>
          <div className="mt-8 flex gap-2">
            <Button variant="outline" className="flex-1 text-[11px]" size="sm">Configurar</Button>
            {c.status === 'Online' ? (
               <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-50"><Power size={14} /></Button>
            ) : (
               <Button variant="primary" className="flex-1 text-[11px]" size="sm">Conectar</Button>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}

function WhatsAppView() {
  return (
    <Card title="Configurações de Mensageria">
      <div className="space-y-4 p-2">
        {[
          { label: 'Notificar nova proposta comercial', active: true },
          { label: 'Aviso de vencimento de contrato', active: true },
          { label: 'Confirmação de recebimento de kit', active: false },
          { label: 'Status de homologação técnica', active: true },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-[12px] border border-gray-100">
             <span className="text-[13px] font-bold text-gray-700">{item.label}</span>
             <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-all ${item.active ? 'bg-green-500' : 'bg-gray-200'}`}>
                <div className={`w-3.5 h-3.5 bg-white rounded-full absolute top-[3px] transition-all ${item.active ? 'right-[4px]' : 'left-[4px]'}`} />
             </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function EsignView() {
  return (
    <Card title="Automação de Assinaturas">
       <p className="text-[13px] text-gray-500 mb-6 px-2">Documentos que disparam fluxo automático de assinatura ao serem gerados.</p>
       <div className="space-y-3 p-2">
         {['Contrato O&M', 'Termo de Entrega de Obra', 'Proposta Técnica'].map((doc, i) => (
           <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-[12px] border border-gray-100">
             <span className="text-[13px] font-bold text-gray-700">{doc}</span>
             <Badge variant="blue">Ativo</Badge>
           </div>
         ))}
       </div>
    </Card>
  );
}

function GupyView() {
  return (
    <Card title="Recrutamento & Seleção">
       <div className="p-6 bg-[var(--color-brand-primary)]/5 rounded-[20px] border border-[var(--color-brand-primary)]/10 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 rounded-[16px] bg-white flex items-center justify-center text-[var(--color-brand-primary)] shadow-sm">
                <Target size={24} />
             </div>
             <div>
                <h4 className="text-[15px] font-bold text-gray-900">Gupy API v2</h4>
                <p className="text-[12px] font-bold text-gray-500 uppercase">Status: 12 Vagas Sincronizadas</p>
             </div>
          </div>
          <Button variant="primary" size="sm">Forçar Sync</Button>
       </div>
    </Card>
  );
}

function LogsView() {
  return (
    <Card className="overflow-hidden">
      <Table 
        columns={[
          { header: 'DATA/HORA', accessor: 'date', render: (val) => <span className="text-[12px] font-bold text-gray-400 tabular-nums uppercase">{val}</span> },
          { header: 'CONECTOR', accessor: 'conn', render: (val) => <span className="text-[13px] font-bold text-gray-900">{val}</span> },
          { header: 'EVENTO', accessor: 'event', render: (val) => <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">{val}</span> },
          { header: 'RESULTADO', accessor: 'res', render: (val) => <Badge variant={val === 'Sucesso' ? 'green' : 'red'}>{val}</Badge> },
          { header: 'MENSAGEM', accessor: 'msg', render: (val) => <span className="text-[12px] font-medium text-gray-600 italic">{val}</span> },
          { header: '', accessor: 'actions', render: () => <Button variant="ghost" size="sm" className="text-[var(--color-brand-primary)] font-bold text-[11px]">REPROCESSAR</Button> }
        ]}
        data={[
          { date: 'Hoje, 11:23', conn: 'ZapSign', event: 'Webhook: Assinatura', res: 'Sucesso', msg: 'Documento assinado' },
          { date: 'Hoje, 10:45', conn: 'Growatt', event: 'Sync: Geração Diária', res: 'Sucesso', msg: '142 usinas atualizadas' },
          { date: 'Hoje, 09:10', conn: 'Bling', event: 'POST /pedidos', res: 'Erro', msg: 'Time-out na API destino' },
        ]}
      />
    </Card>
  );
}
