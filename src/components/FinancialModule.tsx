import React, { useState } from 'react';
import { 
  FileText, Search, Plus, ChevronDown, User as UserIcon, DollarSign, TrendingUp, CreditCard, PieChart, Filter, MoreHorizontal, Eye, Download, CheckCircle2, FileDown, ChevronRight, ArrowUpRight, ArrowDownRight, Activity
} from 'lucide-react';
import { Project, PurchaseOrder } from '../types';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';
import { Modal } from './ui/Misc';

interface FinancialModuleProps {
  onNavigate: (view: string, projectId?: string) => void;
  projects: Project[];
  purchases: PurchaseOrder[];
  view?: string;
}

export default function FinancialModule({ onNavigate, projects, purchases, view = 'financial' }: FinancialModuleProps) {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
  const [hasFirstReceipt, setHasFirstReceipt] = useState(false);

  const renderContent = () => {
    switch (view) {
      case 'financial-revenue': return <RevenueView onLancar={() => setIsReceiptModalOpen(true)} />;
      case 'financial-costs': return <CostsView />;
      case 'financial-margins': return <MarginsView />;
      case 'financial-commissions': return <CommissionsView hasFirstReceipt={hasFirstReceipt} />;
      case 'financial-payable': return <PayableView onLancar={() => setIsPaymentModalOpen(true)} />;
      default: return <OverviewView onNavigate={onNavigate} onLancar={() => setIsPaymentModalOpen(true)} />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {renderContent()}

      <Modal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        title="Lançar Pagamento"
      >
        <div className="space-y-6 p-2">
          <div className="space-y-1.5">
            <label className="label-caps opacity-60">Projeto / Referência</label>
            <select className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none focus:ring-2 focus:ring-orange-500/20 font-bold">
              <option>PRJ-2025-0432 - Mercado Bom Preço</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="label-caps opacity-60">Valor (R$)</label>
              <input type="text" defaultValue="5.000,00" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none font-bold" />
            </div>
            <div className="space-y-1.5">
              <label className="label-caps opacity-60">Data de Vencimento</label>
              <input type="date" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none font-bold" />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-[var(--color-brand-border)]">
            <Button variant="ghost" onClick={() => setIsPaymentModalOpen(false)}>Cancelar</Button>
            <Button onClick={() => setIsPaymentModalOpen(false)}>Confirmar Lançamento</Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isReceiptModalOpen}
        onClose={() => setIsReceiptModalOpen(false)}
        title="Lançar Recebimento"
      >
        <div className="space-y-6 p-2">
          <div className="space-y-1.5">
            <label className="label-caps opacity-60">Projeto</label>
            <select className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none focus:ring-2 focus:ring-orange-500/20 font-bold">
              <option>PRJ-2025-0432 - Mercado Bom Preço</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="label-caps opacity-60">Valor Recebido (R$)</label>
              <input type="text" defaultValue="31.250,00" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none font-bold" />
            </div>
            <div className="space-y-1.5">
              <label className="label-caps opacity-60">Data</label>
              <input type="date" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none font-bold" />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-[var(--color-brand-border)]">
            <Button variant="ghost" onClick={() => setIsReceiptModalOpen(false)}>Cancelar</Button>
            <Button onClick={() => { setIsReceiptModalOpen(false); setHasFirstReceipt(true); }}>Confirmar Recebimento</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function OverviewView({ onNavigate, onLancar }: any) {
  return (
    <>
      <PageHeader 
        title="Financeiro & Folha" 
        subtitle="Acompanhamento consolidado de faturamento, custos e comissões."
        actions={
          <div className="flex gap-3">
            <Button variant="outline" leftIcon={<FileDown className="w-4 h-4" />}>Exportar PDF</Button>
            <Button leftIcon={<Plus className="w-4 h-4" />} onClick={onLancar}>Lançar Pagamento</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'FATURAMENTO TOTAL', value: 'R$ 2.060k', icon: <DollarSign size={20} />, color: 'green', trend: '+12%' },
          { label: 'CUSTOS OPERACIONAIS', value: 'R$ 1.240k', icon: <Activity size={20} />, color: 'red', trend: '+5%' },
          { label: 'MARGEM MÉDIA REAL', value: '16,8%', icon: <TrendingUp size={20} />, color: 'blue', trend: '-0.2%' },
          { label: 'COMISSÕES A PAGAR', value: 'R$ 37.2k', icon: <CreditCard size={20} />, color: 'amber', trend: 'Estável' },
        ].map((kpi, i) => (
          <Card key={i} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-[10px] bg-${kpi.color}-50 text-${kpi.color}-600 flex items-center justify-center`}>
                {kpi.icon}
              </div>
              <span className={`text-[11px] font-bold ${kpi.trend.startsWith('+') ? 'text-green-600' : kpi.trend.startsWith('-') ? 'text-red-600' : 'text-gray-400'}`}>
                {kpi.trend}
              </span>
            </div>
            <p className="label-caps opacity-60">{kpi.label}</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1 tabular-nums">{kpi.value}</h3>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="p-6 border-b border-[var(--color-brand-border)] flex items-center justify-between">
          <h3 className="text-[15px] font-bold text-gray-900">Projetos & Processos com Impacto Financeiro</h3>
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Buscar projeto..." className="w-full pl-10 pr-4 py-2 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
          </div>
        </div>
        <Table 
          columns={[
            { header: 'PROJETO / SOLICITAÇÃO', accessor: 'id', render: (val, row: any) => (
              <div>
                <p className="font-bold text-[13px] text-[var(--color-brand-primary)] tabular-nums">{val}</p>
                <p className="text-[12px] font-medium text-gray-900">{row.client}</p>
              </div>
            )},
            { header: 'STATUS FINANCEIRO', accessor: 'status', render: (val) => <Badge variant={val === 'Pago' ? 'green' : 'blue'}>{val}</Badge> },
            { header: 'RECEITA TOTAL', accessor: 'revenue', render: (val) => <span className="text-[13px] font-bold text-gray-900 tabular-nums">{val}</span> },
            { header: 'MARGEM REAL', accessor: 'margin', render: (val) => <span className="text-[13px] font-bold text-green-600 tabular-nums">{val}</span> },
            { header: '', accessor: 'actions', render: () => (
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon"><Eye size={16} /></Button>
                <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
              </div>
            )}
          ]}
          data={[
            { id: 'PRJ-2025-0432', client: 'Mercado Bom Preço', status: 'Parcialmente Pago', revenue: 'R$ 312.500,00', margin: '16,8%' },
            { id: 'PROC-2026-112', client: 'Contratação Especialista', status: 'Em aberto', revenue: 'R$ 15.000,00', margin: '-' },
          ]}
        />
      </Card>
    </>
  );
}

function RevenueView({ onLancar }: any) {
  return (
    <div className="space-y-8">
      <PageHeader title="Contas a Receber" subtitle="Acompanhamento de faturamento e parcelas de contratos de serviço." actions={
        <Button leftIcon={<DollarSign className="w-4 h-4" />} onClick={onLancar}>Lançar Recebimento</Button>
      }/>
      <Card className="overflow-hidden">
        <Table 
          columns={[
            { header: 'SOLICITAÇÃO / CLIENTE', accessor: 'id', render: (val, row: any) => (
              <div>
                <p className="font-bold text-[13px] text-[var(--color-brand-primary)]">{val}</p>
                <p className="text-[12px] font-medium text-gray-900">{row.client}</p>
              </div>
            )},
            { header: 'VALOR TOTAL', accessor: 'total', render: (val) => <span className="text-[13px] font-bold text-gray-900 tabular-nums">{val}</span> },
            { header: 'RECEBIDO', accessor: 'received', render: (val) => <span className="text-[13px] font-bold text-green-600 tabular-nums">{val}</span> },
            { header: 'EM ABERTO', accessor: 'balance', render: (val) => <span className="text-[13px] font-bold text-red-500 tabular-nums">{val}</span> },
            { header: 'VENCIMENTO', accessor: 'due', render: (val) => <span className="text-[12px] font-medium text-gray-500">{val}</span> },
            { header: 'STATUS', accessor: 'status', render: (val) => <Badge variant={val === 'Recebido' ? 'green' : 'amber'}>{val}</Badge> },
            { header: '', accessor: 'actions', render: () => <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button> }
          ]}
          data={[
            { id: 'SRV-0432', client: 'Mercado Bom Preço', total: 'R$ 45.000,00', received: 'R$ 15.000,00', balance: 'R$ 30.000,00', due: '15/07/2026', status: 'Aguardando' }
          ]}
        />
      </Card>
    </div>
  );
}

function CostsView() {
  return (
    <div className="space-y-8">
      <PageHeader title="Custos & Despesas" subtitle="Relatório de custos realizados vs orçados por centro de custo." />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card title="Composição de Custos" className="lg:col-span-2">
           <Table 
            columns={[
              { header: 'CENTRO DE CUSTO', accessor: 'cc', render: (val) => <span className="font-bold text-[13px] text-gray-900">{val}</span> },
              { header: 'ORÇADO', accessor: 'budgeted', render: (val) => <span className="text-[13px] font-medium text-gray-600 tabular-nums">{val}</span> },
              { header: 'REALIZADO', accessor: 'actual', render: (val) => <span className="text-[13px] font-bold text-gray-900 tabular-nums">{val}</span> },
              { header: 'DESVIO', accessor: 'variance', render: (val) => <span className={`text-[12px] font-bold ${val.startsWith('+') ? 'text-red-500' : 'text-green-500'}`}>{val}</span> }
            ]}
            data={[
              { cc: 'Administrativo', budgeted: 'R$ 120.000', actual: 'R$ 122.500', variance: '+2.1%' },
              { cc: 'Operacional', budgeted: 'R$ 450.000', actual: 'R$ 440.000', variance: '-2.2%' },
            ]}
           />
        </Card>
        <Card title="Alertas de Margem">
          <div className="space-y-4">
            <div className="p-4 bg-red-50 border border-red-100 rounded-[12px]">
              <p className="text-[13px] font-bold text-red-900">Desvio Crítico: Filial PR</p>
              <p className="text-[12px] text-red-700 mt-0.5">Aumento de 15% nos custos de deslocamento.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function MarginsView() { return <div className="p-20 text-center opacity-40">Módulo de Margens em Construção</div>; }
function CommissionsView({ hasFirstReceipt }: any) { 
  return (
    <div className="space-y-8">
      <PageHeader title="Comissões de Vendas" subtitle="Cálculo e liberação de comissões por faturamento." />
      <Card className="overflow-hidden">
        <Table 
          columns={[
            { header: 'VENDEDOR', accessor: 'name', render: (val) => <span className="font-bold text-[13px] text-gray-900">{val}</span> },
            { header: 'PROJETO', accessor: 'proj', render: (val) => <span className="text-[13px] font-medium text-gray-600">{val}</span> },
            { header: 'VALOR COMISSÃO', accessor: 'val', render: (val) => <span className="text-[13px] font-bold text-[var(--color-brand-primary)] tabular-nums">{val}</span> },
            { header: 'STATUS LIBERAÇÃO', accessor: 'status', render: () => (
              <Badge variant={hasFirstReceipt ? 'green' : 'amber'}>
                {hasFirstReceipt ? 'Liberado para PGTO' : 'Aguardando Faturamento'}
              </Badge>
            )}
          ]}
          data={[
            { name: 'Ana Paula Lima', proj: 'Mercado Bom Preço', val: 'R$ 9.375,00' }
          ]}
        />
      </Card>
    </div>
  );
}
function PayableView({ onLancar }: any) { return <div className="p-20 text-center opacity-40">Módulo de Contas a Pagar em Construção</div>; }
