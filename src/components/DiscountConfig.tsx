import React, { useState } from 'react';
import { 
  Percent, ShieldAlert, Clock, CheckCircle2, XCircle, 
  ArrowUpRight, DollarSign, TrendingUp, AlertCircle, 
  MoreHorizontal, User, FileText, Settings, Save, Plus
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';

interface ApprovalRequest {
  id: string;
  orcamento: string;
  vendedor: string;
  cliente: string;
  descontoSolicitado: number;
  margemResultante: number;
  data: string;
  status: 'Pendente' | 'Aprovado' | 'Recusado';
}

export default function DiscountConfig() {
  const [requests, setRequests] = useState<ApprovalRequest[]>([
    { id: '1', orcamento: 'ORC-2025-098', vendedor: 'Ana Paula Lima', cliente: 'Felipe Albuquerque', descontoSolicitado: 8.5, margemResultante: 12.4, data: 'Hoje, 09:42', status: 'Pendente' },
    { id: '2', orcamento: 'ORC-2025-102', vendedor: 'Bruno Silveira', cliente: 'João Martins', descontoSolicitado: 4.2, margemResultante: 15.8, data: 'Ontem, 14:20', status: 'Pendente' },
    { id: '3', orcamento: 'ORC-2025-085', vendedor: 'Ricardo Gomes', cliente: 'Mercado Bom Preço', descontoSolicitado: 12.0, margemResultante: 9.5, data: '04/07/2025', status: 'Recusado' },
  ]);

  const limits = [
    { perfil: 'Vendedor', limite: 3 },
    { perfil: 'Coordenador', limite: 7 },
    { perfil: 'Gestor', limite: 15 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title="Alçadas de Desconto" 
        subtitle="Controle de limites de negociação por perfil e fluxo de aprovação de orçamentos."
        actions={
          <div className="flex gap-3">
             <div className="bg-orange-50 border border-orange-100 px-4 py-2 rounded-[12px] flex items-center gap-3">
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                   <p className="label-caps !text-[9px] text-gray-900">Aprovações Críticas</p>
                </div>
                <span className="text-[18px] font-bold text-[var(--color-brand-primary)] tabular-nums">{requests.filter(r => r.status === 'Pendente').length}</span>
             </div>
             <Button leftIcon={<Save size={16} />}>Salvar Alçadas</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-8">
          <Card className="p-8" title="Limites por Perfil">
             <div className="space-y-4 mt-6">
                {limits.map((limit, i) => (
                  <div key={i} className="p-5 bg-gray-50 rounded-[16px] border border-gray-100 space-y-4">
                     <div className="flex justify-between items-end">
                        <div>
                           <p className="label-caps opacity-40 mb-1">{limit.perfil}</p>
                           <p className="text-[14px] font-bold text-gray-900">Limite Operacional</p>
                        </div>
                        <div className="flex items-baseline gap-1">
                           <span className="text-[18px] font-bold text-[var(--color-brand-primary)] tabular-nums">{limit.limite}</span>
                           <span className="text-[11px] font-bold text-gray-400">%</span>
                        </div>
                     </div>
                     <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-[var(--color-brand-primary)]" style={{ width: `${(limit.limite / 20) * 100}%` }} />
                     </div>
                  </div>
                ))}
             </div>
             <div className="mt-6 p-4 bg-blue-50/50 rounded-[16px] border border-blue-100 flex gap-4">
                <ShieldAlert size={18} className="text-blue-600 shrink-0" />
                <p className="text-[11px] text-blue-800 font-bold leading-relaxed">
                   Descontos acima destes limites bloquearão automaticamente a proposta, exigindo aprovação do nível superior.
                </p>
             </div>
          </Card>

          <div className="bg-gray-900 rounded-[24px] p-8 text-white">
             <p className="label-caps opacity-40 mb-6">FLUXO DE ALÇADA</p>
             <div className="space-y-6">
                {[
                  'Vendedor solicita desconto acima de 3%',
                  'Orcamento entra em status "Pendente"',
                  'Gestor recebe notificação via Slack/Push',
                  'Aprovação libera documento para envio'
                ].map((step, i) => (
                  <div key={i} className="flex gap-4 items-start">
                     <div className="w-6 h-6 rounded-[8px] bg-white/10 flex items-center justify-center text-[11px] font-bold shrink-0">{i+1}</div>
                     <p className="text-[12px] font-medium text-gray-400 leading-tight pt-0.5">{step}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <Card className="overflow-hidden">
             <div className="p-6 border-b border-[var(--color-brand-border)] flex items-center justify-between">
                <h3 className="text-[15px] font-bold text-gray-900">Solicitações de Aprovação</h3>
             </div>
             <Table 
               columns={[
                 { header: 'ORÇAMENTO / VENDEDOR', accessor: 'orcamento', render: (val, row: any) => (
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-50 rounded-[12px] flex items-center justify-center text-gray-400 border border-gray-100">
                         <FileText size={18} />
                      </div>
                      <div>
                         <p className="text-[13px] font-bold text-gray-900">{val}</p>
                         <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{row.vendedor}</p>
                      </div>
                   </div>
                 )},
                 { header: 'DESCONTO', accessor: 'descontoSolicitado', render: (val) => (
                   <div className="flex items-center gap-2">
                      <span className="text-[13px] font-bold text-red-500 tabular-nums">{val}%</span>
                      <div className="w-12 h-1 bg-red-100 rounded-full overflow-hidden">
                         <div className="h-full bg-red-500" style={{ width: `${(val / 15) * 100}%` }} />
                      </div>
                   </div>
                 )},
                 { header: 'MARGEM RESULTANTE', accessor: 'margemResultante', render: (val) => (
                   <div className="flex items-center gap-2">
                      <span className={`text-[13px] font-bold tabular-nums ${val < 12 ? 'text-amber-500' : 'text-green-500'}`}>{val}%</span>
                      <TrendingUp size={14} className={val < 12 ? 'text-amber-500' : 'text-green-500'} />
                   </div>
                 )},
                 { header: 'STATUS', accessor: 'status', render: (val) => (
                   <Badge variant={val === 'Aprovado' ? 'green' : val === 'Pendente' ? 'amber' : 'red'}>{val}</Badge>
                 )},
                 { header: '', accessor: 'actions', render: (_, row: any) => (
                   <div className="flex justify-end gap-1">
                      {row.status === 'Pendente' ? (
                        <>
                          <Button variant="ghost" size="icon" className="text-green-600 hover:bg-green-50"><CheckCircle2 size={16} /></Button>
                          <Button variant="ghost" size="icon" className="text-red-600 hover:bg-red-50"><XCircle size={16} /></Button>
                        </>
                      ) : (
                        <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
                      )}
                   </div>
                 )}
               ]}
               data={requests}
             />
          </Card>
        </div>
      </div>
    </div>
  );
}
