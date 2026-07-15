import React, { useState } from 'react';
import { 
  Building2, Package, XCircle, Search, Plus, Upload, FileDown, Edit2, 
  Trash2, ChevronRight, Settings, LayoutGrid, Zap
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';

type Tab = 'concessionarias' | 'produtos' | 'perdas' | 'kits';

export default function TablesConfig() {
  const [activeTab, setActiveTab] = useState<Tab>('produtos');

  const TABS = [
    { id: 'produtos', label: 'Benefícios & Serviços', icon: <Package size={14} /> },
    { id: 'concessionarias', label: 'Operadoras', icon: <Building2 size={14} /> },
    { id: 'perdas', label: 'Motivos Perda', icon: <XCircle size={14} /> },
    { id: 'kits', label: 'Pacotes Onboarding', icon: <LayoutGrid size={14} /> },
  ];

  const renderTable = () => {
    switch(activeTab) {
      case 'concessionarias':
        return (
          <Table 
            columns={[
              { header: 'CONCESSIONÁRIA', accessor: 'nome', render: (val) => <span className="text-[13px] font-bold text-gray-900">{val}</span> },
              { header: 'UF', accessor: 'uf', render: (val) => <Badge variant="gray">{val}</Badge> },
              { header: 'TARIFA (R$/KWH)', accessor: 'tarifa', render: (val) => <span className="text-[13px] font-bold text-gray-900 tabular-nums">{val}</span> },
              { header: 'PRAZO MÉDIO', accessor: 'prazo', render: (val) => <span className="text-[12px] font-bold text-gray-500 tabular-nums">{val}</span> },
              { header: '', accessor: 'actions', render: () => (
                <div className="flex justify-end gap-1">
                   <Button variant="ghost" size="icon"><Edit2 size={14} /></Button>
                   <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-50"><Trash2 size={14} /></Button>
                </div>
              )}
            ]}
            data={[
              { id: 1, nome: 'Neoenergia Brasília', uf: 'DF', tarifa: '0,85', prazo: '15 dias' },
              { id: 2, nome: 'Enel São Paulo', uf: 'SP', tarifa: '0,92', prazo: '30 dias' },
              { id: 3, nome: 'Equatorial Pará', uf: 'PA', tarifa: '1,05', prazo: '20 dias' },
            ]}
          />
        );
      case 'produtos':
      default:
        return (
          <Table 
            columns={[
              { header: 'PRODUTO / SERVIÇO', accessor: 'nome', render: (val, row: any) => (
                <div>
                   <p className="text-[13px] font-bold text-gray-900">{val}</p>
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{row.fornecedor}</p>
                </div>
              )},
              { header: 'CATEGORIA', accessor: 'cat', render: (val) => <Badge variant="blue">{val}</Badge> },
              { header: 'CUSTO', accessor: 'custo', render: (val) => <span className="text-[13px] font-bold text-gray-500 tabular-nums">{val}</span> },
              { header: 'VENDA', accessor: 'venda', render: (val) => <span className="text-[13px] font-bold text-gray-900 tabular-nums">{val}</span> },
              { header: '', accessor: 'actions', render: () => (
                <div className="flex justify-end gap-1">
                   <Button variant="ghost" size="icon"><Edit2 size={14} /></Button>
                   <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-50"><Trash2 size={14} /></Button>
                </div>
              )}
            ]}
            data={[
              { id: 1, nome: 'Plano de Saúde Bradesco Top', cat: 'Saúde', custo: 'R$ 450,00', venda: 'R$ 550,00', fornecedor: 'Bradesco Saúde' },
              { id: 2, nome: 'Vale Refeição / Alimentação', cat: 'Benefício', custo: 'R$ 800,00', venda: 'R$ 800,00', fornecedor: 'Sodexo' },
              { id: 3, nome: 'Seguro de Vida em Grupo', cat: 'Seguro', custo: 'R$ 45,00', venda: 'R$ 60,00', fornecedor: 'Prudential' },
            ]}
          />
        );
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title="Tabelas de Apoio" 
        subtitle="Cadastros fundamentais que alimentam os processos de RH e Engenharia."
        actions={
          <div className="flex gap-3">
            <Button variant="outline" leftIcon={<FileDown size={16} />}>Exportar</Button>
            <Button leftIcon={<Plus size={16} />}>Novo Registro</Button>
          </div>
        }
      />

      <div className="flex gap-2 p-1 bg-white border border-gray-200 rounded-[14px] w-fit shadow-sm">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as Tab)}
            className={`px-6 py-2 rounded-[10px] text-[11px] font-black transition-all flex items-center gap-2 whitespace-nowrap uppercase tracking-widest ${
              activeTab === tab.id 
                ? 'bg-[var(--color-brand-primary)] text-white shadow-md' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="p-6 border-b border-[var(--color-brand-border)] flex items-center justify-between">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Buscar registros..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none" />
          </div>
          <Button variant="ghost" size="sm" leftIcon={<Upload size={14} />}>Importar Planilha</Button>
        </div>
        {renderTable()}
      </Card>
    </div>
  );
}
