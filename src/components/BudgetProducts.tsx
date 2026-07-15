import React, { useState } from 'react';
import { 
  ChevronLeft, Plus, Eye, EyeOff, Package, Box, Hammer, Shield, Check, X, Filter, 
  Zap, MapPin, User as UserIcon, Save, ChevronRight, ArrowLeft, Upload, Edit3, Trash2, MoreHorizontal,
  CheckCircle2
} from 'lucide-react';

import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';
import { Modal } from './ui/Misc';

interface BudgetProductsProps {
  onBack: () => void;
  onNavigate: (view: string, projectId?: string) => void;
}

export default function BudgetProducts({ onBack, onNavigate }: BudgetProductsProps) {
  const [activeStep] = useState(3);
  const [showCosts, setShowCosts] = useState(true);
  const [isKitModalOpen, setIsKitModalOpen] = useState(false);
  
  const steps = [
    { id: 1, name: 'Candidato' },
    { id: 2, name: 'Requisitos' },
    { id: 3, name: 'Benefícios' },
    { id: 4, name: 'Budget' },
    { id: 5, name: 'Proposta' }
  ];

  const standardKits = [
    { id: 'kit-1', name: 'Pacote Estagiário Standard', description: 'Benefícios base + Equipamento Nível 1', level: 'Nível 1', modules: 'Entry', setup: 'Laptop' },
    { id: 'kit-2', name: 'Pacote Especialista Tech', description: 'Benefícios Pro + Equipamento Nível 3', level: 'Nível 3', modules: 'Specialist', setup: 'MacBook' },
    { id: 'kit-3', name: 'Pacote Liderança Executiva', description: 'Full Benefits + Carro + Equipamento', level: 'Nível 4+', modules: 'Senior', setup: 'MacBook Pro' }
  ];

  const [products] = useState([
    { id: 1, name: 'Notebook Dell Latitude 3420', category: 'Equipamento', brand: 'Dell', qty: '1', unit: 'un.', cost: 3500.00, price: 4500.00, supplier: 'Dell Direct', stock: '25' },
    { id: 2, name: 'Licença Microsoft 365 E3', category: 'Software', brand: 'Microsoft', qty: '1', unit: 'un.', cost: 120.00, price: 150.00, supplier: 'Microsoft', stock: 'Infinito' },
    { id: 3, name: 'Kit Boas-vindas (Mochila/Agenda)', category: 'Material', brand: 'Personalizado', qty: '1', unit: 'kit', cost: 150.00, price: 200.00, supplier: 'BrindeTop', stock: '150' },
    { id: 4, name: 'Plano de Saúde (Custo Empresa)', category: 'Benefício', brand: 'Bradesco', qty: '1', unit: 'mes', cost: 450.00, price: 450.00, supplier: 'Bradesco', stock: '-' },
    { id: 5, name: 'VR / VA (Custo Empresa)', category: 'Benefício', brand: 'Sodexo', qty: '1', unit: 'mes', cost: 850.00, price: 850.00, supplier: 'Sodexo', stock: '-' },
  ]);

  const calculateTotalCost = () => products.reduce((acc, p) => acc + (p.cost * (parseFloat(p.qty) || 1)), 0);
  const calculateTotalPrice = () => products.reduce((acc, p) => acc + (p.price * (parseFloat(p.qty) || 1)), 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-12">
      <PageHeader 
        title="Pacotes e Benefícios" 
        subtitle="Monte a estrutura de benefícios e recursos tecnológicos para a nova contratação."
        actions={
          <Button variant="ghost" leftIcon={<ArrowLeft size={16} />} onClick={onBack}>Voltar</Button>
        }
      />

      <div className="max-w-4xl mx-auto py-4">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-100 -translate-y-1/2 z-0" />
          <div 
            className="absolute top-1/2 left-0 h-0.5 bg-[var(--color-brand-primary)] -translate-y-1/2 z-0 transition-all duration-500" 
            style={{ width: `${((activeStep - 1) / (steps.length - 1)) * 100}%` }}
          />

          {steps.map((step) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 ${
                activeStep === step.id 
                  ? 'bg-white border-[var(--color-brand-primary)] text-[var(--color-brand-primary)]' 
                  : activeStep > step.id 
                    ? 'bg-[var(--color-brand-primary)] border-[var(--color-brand-primary)] text-white' 
                    : 'bg-white border-gray-100 text-gray-400'
              } transition-all duration-300 font-bold text-sm`}>
                {activeStep > step.id ? <CheckCircle2 size={18} /> : step.id}
              </div>
              <span className={`absolute top-12 whitespace-nowrap text-[10px] font-black uppercase tracking-widest ${
                activeStep === step.id ? 'text-[var(--color-brand-primary)]' : 'text-gray-400'
              }`}>
                {step.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-900 rounded-[24px] p-8 text-white shadow-xl flex flex-wrap items-center justify-between gap-8 border border-white/5">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-white/5 rounded-[20px] flex items-center justify-center text-[var(--color-brand-primary)] border border-white/10">
            <UserIcon size={32} />
          </div>
          <div>
            <p className="label-caps opacity-40 mb-1">Candidato Selecionado</p>
            <h3 className="text-2xl font-bold text-white tracking-tight">Felipe Albuquerque</h3>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-[11px] font-bold text-gray-500 flex items-center gap-1"><MapPin size={12} /> Brasília/DF</span>
              <span className="text-[11px] font-bold text-orange-400 flex items-center gap-1"><Zap size={12} /> Neoenergia Brasília</span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-12">
          <div className="flex flex-col">
            <p className="label-caps opacity-40 mb-1">Custo Total</p>
            <p className="text-2xl font-bold text-white tabular-nums">R$ {calculateTotalCost().toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          </div>
          <div className="flex flex-col">
            <p className="label-caps opacity-40 mb-1">Impacto Budget</p>
            <p className="text-2xl font-bold text-[var(--color-brand-primary)] tabular-nums">R$ {calculateTotalPrice().toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-[16px] border border-[var(--color-brand-border)]">
        <div className="flex items-center gap-3">
          <Button size="sm" leftIcon={<Plus size={14} />}>Adicionar Item</Button>
          <Button variant="outline" size="sm" leftIcon={<Package size={14} />} onClick={() => setIsKitModalOpen(true)}>Selecionar Kit Padrão</Button>
        </div>

        <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-[12px] border border-gray-100">
          <button 
            onClick={() => setShowCosts(true)}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-[8px] text-[10px] font-black uppercase tracking-widest transition-all ${
              showCosts ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Eye size={14} /> Ver Custos
          </button>
          <button 
            onClick={() => setShowCosts(false)}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-[8px] text-[10px] font-black uppercase tracking-widest transition-all ${
              !showCosts ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <EyeOff size={14} /> Ocultar
          </button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <Table 
          columns={[
            { header: 'ITEM / CATEGORIA', accessor: 'name', render: (val, row: any) => (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-50 rounded-[8px] flex items-center justify-center text-gray-400 border border-gray-100">
                   <Package size={16} />
                </div>
                <div>
                   <p className="text-[13px] font-bold text-gray-900">{val}</p>
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{row.category}</p>
                </div>
              </div>
            )},
            { header: 'MARCA / FORNECEDOR', accessor: 'brand', render: (val, row: any) => (
              <div>
                 <p className="text-[13px] font-bold text-gray-700">{val}</p>
                 <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{row.supplier}</p>
              </div>
            )},
            { header: 'ESTOQUE', accessor: 'stock', render: (val) => (
              <Badge variant={val === '-' ? 'gray' : 'green'}>{val}</Badge>
            )},
            { header: 'QTD.', accessor: 'qty', render: (val, row: any) => (
              <span className="text-[13px] font-bold text-gray-900 tabular-nums">{val} <span className="text-[10px] text-gray-400 uppercase">{row.unit}</span></span>
            )},
            ...(showCosts ? [{ header: 'CUSTO UNIT.', accessor: 'cost', render: (val: any) => <span className="text-[13px] font-bold text-gray-500 tabular-nums">R$ {val.toLocaleString()}</span> }] : []),
            { header: 'IMPACTO UNIT.', accessor: 'price', render: (val) => <span className="text-[13px] font-bold text-gray-900 tabular-nums">R$ {val.toLocaleString()}</span> },
            { header: '', accessor: 'actions', render: () => (
              <div className="flex justify-end gap-1">
                 <Button variant="ghost" size="icon"><Edit3 size={14} /></Button>
                 <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-50"><Trash2 size={14} /></Button>
              </div>
            )}
          ]}
          data={products}
        />
        <div className="p-8 bg-gray-50/50 flex justify-end border-t border-gray-100">
           <div className="flex gap-12 items-center">
              <div className="text-right">
                 <p className="label-caps !text-[9px] opacity-40 mb-1">TOTAL IMPACTO BUDGET</p>
                 <p className="text-[24px] font-bold text-gray-900 tabular-nums">R$ {calculateTotalPrice().toLocaleString()}</p>
              </div>
              <Button rightIcon={<ChevronRight size={18} />} onClick={() => onNavigate('margins')}>Continuar para Budget</Button>
           </div>
        </div>
      </Card>

      <Modal isOpen={isKitModalOpen} onClose={() => setIsKitModalOpen(false)} title="Pacotes de Benefícios Padrão" size="lg">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-2">
            {standardKits.map(kit => (
              <div key={kit.id} className="p-6 rounded-[24px] border border-gray-100 hover:border-[var(--color-brand-primary)] hover:shadow-xl transition-all cursor-pointer group">
                 <div className="w-12 h-12 bg-orange-50 rounded-[16px] flex items-center justify-center text-[var(--color-brand-primary)] mb-4">
                    <Package size={24} />
                 </div>
                 <h4 className="text-[16px] font-bold text-gray-900 mb-2 leading-tight">{kit.name}</h4>
                 <p className="text-[12px] font-medium text-gray-500 mb-6">{kit.description}</p>
                 <div className="space-y-3 mb-8">
                    <div className="flex justify-between items-center text-[11px] font-bold">
                       <span className="text-gray-400 uppercase tracking-widest">Nível</span>
                       <span className="text-gray-900">{kit.level}</span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] font-bold">
                       <span className="text-gray-400 uppercase tracking-widest">Setup</span>
                       <span className="text-gray-900">{kit.setup}</span>
                    </div>
                 </div>
                 <Button className="w-full" variant="outline" size="sm">Selecionar Pacote</Button>
              </div>
            ))}
         </div>
      </Modal>
    </div>
  );
}
