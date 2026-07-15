import React, { useState } from 'react';
import { 
  ChevronLeft, Sparkles, CheckCircle2, User, Briefcase, Upload, Save, 
  ChevronRight, Zap, Info, DollarSign, Trophy, TrendingUp, ArrowLeft
} from 'lucide-react';

import { Button } from './ui/Button';
import { Card } from './ui/CardAndTable';
import { PageHeader } from './ui/FormAndHeader';

interface BudgetProps {
  onBack: () => void;
  onNavigate: (view: string, projectId?: string) => void;
}

export default function Budget({ onBack, onNavigate }: BudgetProps) {
  const [activeStep, setActiveStep] = useState(1);
  const [isReadingAI, setIsReadingAI] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const [budgetData, setBudgetData] = useState({
    customer: 'Felipe Albuquerque',
    opportunity: 'PROC-2025-0432',
    seller: 'Ana Paula Lima',
    city: 'Brasília/DF',
    role: 'Analista de Sistemas Pleno',
    department: 'Tecnologia',
    salaryExpectation: '8.500,00',
    seniority: 'Pleno',
    experience: '5 anos',
    skills: 'React, Node.js, AWS'
  });

  const steps = [
    { id: 1, name: 'Candidato' },
    { id: 2, name: 'Requisitos' },
    { id: 3, name: 'Benefícios' },
    { id: 4, name: 'Budget' },
    { id: 5, name: 'Proposta' }
  ];

  const handleAIRead = () => {
    setIsReadingAI(true);
    setTimeout(() => {
      setIsReadingAI(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 2000);
  };

  const handleNext = () => {
    if (activeStep === 2) {
      onNavigate('budget-products');
    } else if (activeStep < steps.length) {
      setActiveStep(prev => prev + 1);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-12">
      {showToast && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-4">
          <div className="bg-gray-900 text-white px-6 py-3 rounded-[16px] shadow-2xl flex items-center gap-3 border border-white/10">
            <Sparkles size={18} className="text-[var(--color-brand-primary)]" />
            <span className="font-bold text-[13px]">Currículo lido com sucesso! Dados extraídos.</span>
          </div>
        </div>
      )}

      <PageHeader 
        title="Nova Proposta de Contratação" 
        subtitle="Siga o fluxo para dimensionar o pacote e gerar a proposta final."
        actions={
          <Button variant="ghost" leftIcon={<ArrowLeft size={16} />} onClick={onBack}>Cancelar Processo</Button>
        }
      />

      {/* Stepper */}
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
        <div className="lg:col-span-8 space-y-6">
          {activeStep === 1 && (
            <Card className="p-8" title="Identificação">
               <div className="grid grid-cols-2 gap-6 mt-6">
                  <div className="space-y-2">
                    <label className="label-caps opacity-40">CANDIDATO / CLIENTE</label>
                    <input type="text" value={budgetData.customer} className="w-full px-4 py-3 bg-gray-50 border-none rounded-[12px] text-[13px] font-bold" readOnly />
                  </div>
                  <div className="space-y-2">
                    <label className="label-caps opacity-40">OPORTUNIDADE</label>
                    <input type="text" value={budgetData.opportunity} className="w-full px-4 py-3 bg-gray-50 border-none rounded-[12px] text-[13px] font-bold" readOnly />
                  </div>
                  <div className="space-y-2">
                    <label className="label-caps opacity-40">VENDEDOR / RECRUTADOR</label>
                    <input type="text" value={budgetData.seller} className="w-full px-4 py-3 bg-gray-50 border-none rounded-[12px] text-[13px] font-bold" readOnly />
                  </div>
                  <div className="space-y-2">
                    <label className="label-caps opacity-40">CIDADE/UF</label>
                    <input type="text" value={budgetData.city} className="w-full px-4 py-3 bg-gray-50 border-none rounded-[12px] text-[13px] font-bold" readOnly />
                  </div>
               </div>
            </Card>
          )}

          {activeStep === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <div className="bg-gray-900 rounded-[20px] p-6 flex items-center justify-between shadow-xl">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-[16px] flex items-center justify-center border border-white/10">
                       <Sparkles className={`text-[var(--color-brand-primary)] ${isReadingAI ? 'animate-pulse' : ''}`} size={24} />
                    </div>
                    <div>
                       <h4 className="text-[14px] font-bold text-white">Leitura Inteligente (IA)</h4>
                       <p className="text-gray-500 text-[12px]">Extraia dados do CV e valide contra a vaga.</p>
                    </div>
                 </div>
                 <Button 
                   onClick={handleAIRead}
                   isLoading={isReadingAI}
                   leftIcon={!isReadingAI && <Sparkles size={16} />}
                 >
                   {isReadingAI ? 'Lendo CV...' : 'Processar currículo'}
                 </Button>
              </div>

              <Card className="p-8" title="Perfil da Vaga">
                 <div className="grid grid-cols-2 gap-6 mt-6">
                    <div className="space-y-2">
                      <label className="label-caps opacity-40">VAGA PRETENDIDA</label>
                      <input type="text" value={budgetData.role} className="w-full px-4 py-3 bg-gray-50 border-none rounded-[12px] text-[13px] font-bold outline-none focus:ring-1 focus:ring-[var(--color-brand-primary)]" />
                    </div>
                    <div className="space-y-2">
                      <label className="label-caps opacity-40">DEPARTAMENTO</label>
                      <input type="text" value={budgetData.department} className="w-full px-4 py-3 bg-gray-50 border-none rounded-[12px] text-[13px] font-bold outline-none focus:ring-1 focus:ring-[var(--color-brand-primary)]" />
                    </div>
                    <div className="space-y-2">
                      <label className="label-caps opacity-40">EXPECTATIVA SALARIAL</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[11px] font-bold text-gray-400">R$</span>
                        <input type="text" value={budgetData.salaryExpectation} className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-[12px] text-[13px] font-bold outline-none focus:ring-1 focus:ring-[var(--color-brand-primary)]" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="label-caps opacity-40">SÊNIORIDADE</label>
                      <select className="w-full px-4 py-3 bg-gray-50 border-none rounded-[12px] text-[13px] font-bold outline-none appearance-none">
                        <option>Júnior</option>
                        <option>Pleno</option>
                        <option>Sênior</option>
                      </select>
                    </div>
                 </div>
                 <div className="mt-8">
                    <div className="border-2 border-dashed border-gray-100 rounded-[20px] p-8 text-center hover:border-[var(--color-brand-primary)] hover:bg-orange-50/20 transition-all cursor-pointer group">
                       <Upload className="w-8 h-8 text-gray-300 mx-auto mb-3 group-hover:text-[var(--color-brand-primary)]" />
                       <p className="text-[13px] font-bold text-gray-900">Anexar Currículo ou Proposta Anterior</p>
                       <p className="text-[11px] font-bold text-gray-400 mt-1">PDF, DOCX ou JPG até 10MB</p>
                    </div>
                 </div>
              </Card>
            </div>
          )}

          <div className="flex justify-between items-center pt-8">
             <Button variant="ghost" leftIcon={<ArrowLeft size={16} />} onClick={() => activeStep === 1 ? onBack() : setActiveStep(prev => prev - 1)}>
                Voltar
             </Button>
             <div className="flex gap-3">
                <Button variant="outline" leftIcon={<Save size={16} />}>Salvar Rascunho</Button>
                <Button rightIcon={<ChevronRight size={16} />} onClick={handleNext}>
                   {activeStep === 2 ? 'Configurar Pacotes' : 'Próxima Etapa'}
                </Button>
             </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
           <Card title="Resumo ROI" className="sticky top-8">
              <div className="space-y-6 mt-6">
                 {[
                   { label: 'BUDGET SUGERIDO', value: 'R$ 15.000,00', icon: <DollarSign size={18} />, color: 'orange' },
                   { label: 'RETENTION ESTIMADA', value: '92%', icon: <Trophy size={18} />, color: 'green' },
                   { label: 'ECONOMIA ANUAL', value: 'R$ 45.000,00', icon: <TrendingUp size={18} />, color: 'blue' },
                 ].map((item, i) => (
                   <div key={i} className="flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                         <div className={`w-10 h-10 rounded-[12px] bg-${item.color}-50 text-${item.color}-600 flex items-center justify-center`}>
                            {item.icon}
                         </div>
                         <div>
                            <p className="label-caps !text-[9px] opacity-40 mb-0.5">{item.label}</p>
                            <p className="text-[14px] font-bold text-gray-900 tabular-nums">{item.value}</p>
                         </div>
                      </div>
                   </div>
                 ))}
                 <div className="pt-6 border-t border-gray-100">
                    <div className="bg-gray-900 rounded-[16px] p-5 text-white">
                       <p className="label-caps !text-[9px] opacity-40 mb-2">TIME TO HIRE</p>
                       <p className="text-[20px] font-bold text-white tabular-nums">22 dias</p>
                       <p className="text-[10px] text-gray-500 mt-2">Média histórica do departamento.</p>
                    </div>
                 </div>
              </div>
           </Card>

           <div className="bg-blue-50/50 rounded-[20px] p-6 border border-blue-100 flex gap-4">
              <Info size={18} className="text-blue-600 shrink-0" />
              <p className="text-[11px] text-blue-800 font-bold leading-relaxed">
                 O dimensionamento é baseado na matriz de cargos e salários vigente.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
