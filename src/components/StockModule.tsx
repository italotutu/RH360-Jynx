import React, { useState } from 'react';
import { 
  Package, TrendingDown, ArrowUpRight, ArrowDownLeft, 
  RefreshCcw, Search, Filter, Plus, FileText, 
  AlertCircle, CheckCircle2, ShoppingCart, Hammer, 
  DollarSign, Activity, History, MoreHorizontal, Eye
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';

export default function StockModule() {
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title="Almoxarifado & Equipamentos" 
        subtitle="Controle de saldo, movimentações de hardware e gestão de ativos de TI/RH."
        actions={
          <div className="flex gap-3">
             <Button variant="outline" leftIcon={<History size={16} />}>Histórico</Button>
             <Button leftIcon={<Plus size={16} />}>Lançar Movimentação</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'VALOR EM ESTOQUE', value: 'R$ 1.2M', icon: <DollarSign size={20} />, color: 'green' },
          { label: 'ITENS ABAIXO DO MÍN.', value: '3', icon: <TrendingDown size={20} />, color: 'red' },
          { label: 'ENTRADAS (MÊS)', value: '12', icon: <ArrowUpRight size={20} />, color: 'blue' },
          { label: 'SAÍDAS (MÊS)', value: '34', icon: <ArrowDownLeft size={20} />, color: 'amber' },
        ].map((kpi, i) => (
          <Card key={i} className={`p-6 ${kpi.label.includes('MIN') ? 'bg-red-50/50 border-red-100' : ''}`}>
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
          <h3 className="text-[15px] font-bold text-gray-900">Inventário de Ativos</h3>
          <div className="flex gap-2">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Buscar ativo ou marca..." 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <Button variant="ghost" size="sm" leftIcon={<Filter size={16} />}>Filtros</Button>
          </div>
        </div>
        <Table 
          columns={[
            { header: 'PRODUTO / MARCA', accessor: 'produto', render: (val, row: any) => (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-50 rounded-[8px] flex items-center justify-center text-gray-400 border border-gray-100">
                  <Package size={20} />
                </div>
                <div>
                  <p className="text-[13px] font-bold text-gray-900">{val}</p>
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{row.marca}</p>
                </div>
              </div>
            )},
            { header: 'SALDO ATUAL', accessor: 'saldoAtual', render: (val, row: any) => (
              <div>
                <p className="text-[14px] font-bold text-gray-900 tabular-nums">{val} {row.unidade}</p>
                <p className="text-[11px] font-medium text-gray-400">Min: {row.estoqueMinimo}</p>
              </div>
            )},
            { header: 'STATUS', accessor: 'saldoAtual', render: (val, row: any) => {
              const isLow = val < row.estoqueMinimo;
              return <Badge variant={isLow ? 'amber' : 'green'}>{isLow ? 'Baixo Estoque' : 'Normal'}</Badge>;
            }},
            { header: 'VALOR UNIT.', accessor: 'custoUnit', render: (val) => <span className="text-[13px] font-bold text-gray-700 tabular-nums">R$ {val.toLocaleString()}</span> },
            { header: '', accessor: 'actions', render: () => (
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon"><Eye size={16} /></Button>
                <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
              </div>
            )}
          ]}
          data={[
            { id: '1', produto: 'Notebook Dell Latitude 3420', categoria: 'Equipamento', marca: 'Dell', saldoAtual: 42, unidade: 'UN', estoqueMinimo: 10, custoUnit: 3500.00 },
            { id: '2', produto: 'MacBook Air M2 13"', categoria: 'Equipamento', marca: 'Apple', saldoAtual: 12, unidade: 'UN', estoqueMinimo: 5, custoUnit: 8200.00 },
            { id: '3', produto: 'Cadeira Ergonômica Pro', categoria: 'Mobiliário', marca: 'Herman Miller', saldoAtual: 4, unidade: 'UN', estoqueMinimo: 5, custoUnit: 1450.00 },
          ].filter(i => i.produto.toLowerCase().includes(search.toLowerCase()))}
        />
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title="Integração de Onboarding" className="bg-gray-900 text-white border-gray-800">
          <div className="space-y-4">
             <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-[10px] bg-white/10 flex items-center justify-center text-orange-400">
                  <ShoppingCart size={20} />
                </div>
                <div>
                   <p className="text-[13px] font-bold">Saídas para Novos Contratos</p>
                   <p className="text-[12px] text-gray-400">Baixa automática ao aprovar solicitações de RH.</p>
                </div>
             </div>
             <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-[10px] bg-white/10 flex items-center justify-center text-purple-400">
                  <RefreshCcw size={20} />
                </div>
                <div>
                   <p className="text-[13px] font-bold">Logística Reversa</p>
                   <p className="text-[12px] text-gray-400">Entrada automática em desligamentos de colaboradores.</p>
                </div>
             </div>
          </div>
        </Card>
        <Card title="Equipamentos Críticos">
           <div className="space-y-4">
             <div className="p-4 bg-orange-50 border border-orange-100 rounded-[12px] flex items-start gap-3">
               <AlertCircle size={18} className="text-orange-600 shrink-0 mt-0.5" />
               <p className="text-[12px] font-bold text-orange-900 leading-snug">
                 Reserva de 4 Notebooks solicitada para o projeto PRJ-0432. Saldo disponível será de 8 UN.
               </p>
             </div>
             <Button variant="ghost" size="sm" className="w-full text-center">Ver Todas as Reservas</Button>
           </div>
        </Card>
      </div>
    </div>
  );
}
