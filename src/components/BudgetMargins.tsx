import React, { useState } from 'react';
import { 
  ChevronLeft, CheckCircle2, BarChart2, ShieldCheck, ChevronRight, ArrowLeft, TrendingUp, DollarSign, Info
} from 'lucide-react';

import { Button } from './ui/Button';
import { Card } from './ui/CardAndTable';
import { PageHeader } from './ui/FormAndHeader';

interface BudgetMarginsProps {
  onBack: () => void;
  onNavigate: (view: string, projectId?: string) => void;
}

export default function BudgetMargins({ onBack, onNavigate }: BudgetMarginsProps) {
  const [activeStep] = useState(4);
  const [showApprovalSuccess, setShowApprovalSuccess] = useState(false);

  const steps = [
    { id: 1, name: 'Candidato' },
    { id: 2, name: 'Requisitos' },
    { id: 3, name: 'Benefícios' },
    { id: 4, name: 'Budget' },
    { id: 5, name: 'Proposta' }
  ];

  const costs = {
    salary: 8500.00,
    benefits: 1850.00,
    taxes: 4250.00,
    equipment: 4500.00,
    recruitment: 1500.00,
    total: 20600.00
  };

  const initialPrice = 25000.00; // Allocated Budget

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-12">
      {showApprovalSuccess && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-4">
          <div className="bg-gray-900 text-white px-6 py-3 rounded-[16px] shadow-2xl flex items-center gap-3 border border-white/10">
            <CheckCircle2 size={18} className="text-green-500" />
            <span className="font-bold text-[13px]">Solicitação de aprovação enviada com sucesso.</span>
          </div>
        </div>
      )}

      <PageHeader 
        title="Análise de Viabilidade" 
        subtitle="Valide o impacto financeiro desta contratação no budget planejado para o departamento."
        actions={
          <Button variant="ghost" leftIcon={<ArrowLeft size={16} />} onClick={onBack}>Voltar para Pacotes</Button>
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        <div className="lg:col-span-7 space-y-8">
          <Card className="p-8" title="Composição Detalhada de Custos">
             <div className="space-y-4 mt-6">
                {[
                  { label: 'Salário Base Mensal', value: costs.salary },
                  { label: 'Encargos e Impostos', value: costs.taxes },
                  { label: 'Benefícios Diretos', value: costs.benefits },
                  { label: 'Hardware e Setup Iniciais', value: costs.equipment },
                  { label: 'Taxa de Recrutamento (Internal/SaaS)', value: costs.recruitment },
                ].map((c, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0 group">
                    <span className="text-[13px] font-medium text-gray-500 group-hover:text-gray-900 transition-colors">{c.label}</span>
                    <span className="text-[13px] font-bold text-gray-900 tabular-nums">R$ {c.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                  </div>
                ))}
                <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
                   <p className="label-caps !text-[11px] text-gray-900">CUSTO TOTAL PROJETADO</p>
                   <p className="text-[20px] font-bold text-gray-900 tabular-nums">R$ {costs.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                </div>
             </div>
          </Card>

          <div className="bg-gray-900 rounded-[24px] p-8 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[100%]" />
             <p className="label-caps opacity-40 mb-6 flex items-center gap-2">
                <TrendingUp size={14} className="text-[var(--color-brand-primary)]" /> EFICIÊNCIA DE BUDGET
             </p>
             <div className="grid grid-cols-2 gap-8 relative z-10">
                <div>
                   <p className="label-caps !text-[9px] opacity-40 mb-1">BUDGET PLANEJADO</p>
                   <p className="text-[24px] font-bold text-white tabular-nums">R$ {initialPrice.toLocaleString()}</p>
                </div>
                <div>
                   <p className="label-caps !text-[9px] opacity-40 mb-1">VARIAÇÃO ESTIMADA</p>
                   <p className="text-[24px] font-bold text-green-400 tabular-nums">R$ {(initialPrice - costs.total).toLocaleString()}</p>
                </div>
             </div>
             <div className="mt-8 pt-8 border-t border-white/10">
                <div className="flex justify-between items-end mb-2">
                   <p className="label-caps !text-[9px] opacity-40">CONSUMO DO BUDGET</p>
                   <p className="text-[12px] font-bold text-green-400">{((costs.total / initialPrice) * 100).toFixed(1)}%</p>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                   <div className="h-full bg-green-500 transition-all duration-1000" style={{ width: `${(costs.total / initialPrice) * 100}%` }} />
                </div>
             </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
           <Card className="p-8 sticky top-8">
              <p className="label-caps opacity-40 mb-6">VIABILIDADE FINANCEIRA</p>
              <div className="space-y-6">
                 <div className="bg-green-50/50 rounded-[20px] p-6 border border-green-100 space-y-3">
                    <div className="flex items-center gap-3 text-green-600">
                       <ShieldCheck size={20} />
                       <h4 className="label-caps !text-[11px] text-green-800">BUDGET DISPONÍVEL</h4>
                    </div>
                    <p className="text-[12px] text-green-700 font-medium leading-relaxed">
                       O custo projetado está dentro da margem de segurança do departamento. A contratação não exige alçada extraordinária.
                    </p>
                 </div>

                 <div className="pt-4 space-y-4">
                    <Button 
                      className="w-full" 
                      size="lg" 
                      rightIcon={<ChevronRight size={18} />}
                      onClick={() => onNavigate('proposal')}
                    >
                      Gerar Proposta Final
                    </Button>
                    <p className="text-[10px] font-bold text-gray-400 text-center uppercase tracking-widest">Aprovação financeira automática validada</p>
                 </div>
              </div>
           </Card>

           <div className="bg-blue-50/50 rounded-[20px] p-6 border border-blue-100 flex gap-4">
              <Info size={18} className="text-blue-600 shrink-0" />
              <p className="text-[11px] text-blue-800 font-bold leading-relaxed">
                 Valores calculados em tempo real com base na tabela tributária {new Date().getFullYear()}.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
