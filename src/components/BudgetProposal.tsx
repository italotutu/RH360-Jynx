import React, { useState } from 'react';
import { 
  ChevronLeft, CheckCircle2, Send, FileText, Share2, Mail as MailIcon, 
  Sparkles, ArrowLeft, ChevronRight, MapPin, Zap
} from 'lucide-react';

import { Button } from './ui/Button';
import { Card } from './ui/CardAndTable';
import { PageHeader } from './ui/FormAndHeader';

interface BudgetProposalProps {
  onBack: () => void;
  onNavigate: (view: string, projectId?: string) => void;
}

export default function BudgetProposal({ onBack, onNavigate }: BudgetProposalProps) {
  const [activeStep] = useState(5);
  const [isSending, setIsSending] = useState(false);
  const [showSentSuccess, setShowSentSuccess] = useState(false);

  const steps = [
    { id: 1, name: 'Candidato' },
    { id: 2, name: 'Requisitos' },
    { id: 3, name: 'Benefícios' },
    { id: 4, name: 'Budget' },
    { id: 5, name: 'Proposta' }
  ];

  const handleSendProposal = () => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setShowSentSuccess(true);
      setTimeout(() => {
        setShowSentSuccess(false);
        onNavigate('proposals');
      }, 2000);
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-12">
      {showSentSuccess && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-4">
          <div className="bg-gray-900 text-white px-6 py-3 rounded-[16px] shadow-2xl flex items-center gap-3 border border-white/10">
            <Send size={18} className="text-[var(--color-brand-primary)]" />
            <span className="font-bold text-[13px]">Proposta enviada com sucesso para o candidato.</span>
          </div>
        </div>
      )}

      <PageHeader 
        title="Gerador de Proposta" 
        subtitle="Revise o documento final antes do envio oficial para o candidato selecionado."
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        <div className="lg:col-span-8 space-y-6">
           <div className="bg-white border border-[var(--color-brand-border)] rounded-[24px] shadow-sm overflow-hidden flex flex-col min-h-[700px]">
              {/* Proposal Header */}
              <div className="bg-gray-900 p-10 text-white flex justify-between items-start">
                 <div>
                    <div className="w-12 h-12 bg-[var(--color-brand-primary)] rounded-[12px] flex items-center justify-center text-white">
                       <FileText size={24} />
                    </div>
                    <div className="mt-8 space-y-1">
                       <p className="label-caps opacity-40">PROPOSTA DE CONTRATAÇÃO</p>
                       <h2 className="text-3xl font-bold tracking-tight">PROP-2025-0432</h2>
                       <p className="text-[12px] text-gray-500 font-medium">Emitido em 06 de Julho, 2025</p>
                    </div>
                 </div>
                 <div className="text-right">
                    <div className="bg-[var(--color-brand-primary)] text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                       Válido por 10 dias
                    </div>
                    <div className="space-y-1">
                       <p className="label-caps opacity-40">PREPARADO POR</p>
                       <p className="text-[14px] font-bold text-white">Ana Paula Lima</p>
                       <p className="text-[10px] text-gray-500 font-medium">Recrutamento | RH360</p>
                    </div>
                 </div>
              </div>

              {/* Proposal Body */}
              <div className="p-12 space-y-12 flex-1">
                 <div className="space-y-4">
                    <h3 className="text-[20px] font-bold text-gray-900 tracking-tight">Olá, Felipe Albuquerque</h3>
                    <p className="text-gray-600 leading-relaxed text-[14px] max-w-2xl">
                       Agradecemos o seu interesse na <strong>RH360</strong>. Com base no seu perfil e na vaga de <strong>Analista de Sistemas</strong>, 
                       formalizamos esta proposta contemplando um pacote competitivo e plano de carreira estruturado.
                    </p>
                 </div>

                 <div className="grid grid-cols-3 gap-6">
                    {[
                      { label: 'Salário Base', value: 'R$ 8.500,00', sub: 'CLT Full' },
                      { label: 'Carga Horária', value: '44h/semana', sub: 'Híbrido' },
                      { label: 'Total Benefícios', value: 'R$ 1.850,00', sub: 'VA + VR + Saúde' },
                    ].map((item, i) => (
                      <div key={i} className="bg-gray-50 rounded-[20px] p-6 border border-gray-100">
                         <p className="label-caps !text-[9px] opacity-40 mb-2">{item.label}</p>
                         <p className="text-[18px] font-bold text-gray-900 tabular-nums">{item.value}</p>
                         <p className="text-[10px] text-gray-500 mt-1 font-bold italic">{item.sub}</p>
                      </div>
                    ))}
                 </div>

                 <div className="bg-gray-50/50 rounded-[24px] p-10 border border-gray-100">
                    <div className="flex items-center justify-between mb-8">
                       <h4 className="label-caps !text-[11px] text-gray-900">RESUMO DA COMPOSIÇÃO MENSAL</h4>
                       <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Valores brutos</span>
                    </div>
                    
                    <div className="space-y-4">
                       <div className="flex items-center justify-between text-[13px]">
                          <span className="text-gray-500 font-bold">Remuneração Direta</span>
                          <span className="text-gray-900 font-bold tabular-nums">R$ 8.500,00</span>
                       </div>
                       <div className="flex items-center justify-between text-[13px]">
                          <span className="text-gray-500 font-bold">Auxílios e Benefícios</span>
                          <span className="text-gray-900 font-bold tabular-nums">R$ 1.850,00</span>
                       </div>
                       <div className="pt-6 border-t border-gray-200 flex items-center justify-between">
                          <span className="text-[14px] font-bold text-gray-900 uppercase">Total Disponibilizado</span>
                          <div className="text-right">
                             <span className="text-[32px] font-bold text-[var(--color-brand-primary)] tracking-tight tabular-nums">R$ 10.350,00</span>
                             <p className="text-[10px] text-gray-400 font-bold mt-1">Custo total para a empresa: R$ 12.750,00 (inc. encargos)</p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="p-8 bg-gray-50 border-t border-gray-100 text-center">
                 <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">RH360 Corporativo</p>
                 <p className="text-[10px] text-gray-500 font-medium tracking-tight">Setor Comercial Sul, Brasília/DF | rh360.com.br</p>
              </div>
           </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
           <Card className="p-8 sticky top-8" title="Configurações de Envio">
              <div className="space-y-6 mt-6">
                 <div className="space-y-2">
                    <label className="label-caps opacity-40">E-MAIL DO CANDIDATO</label>
                    <div className="relative">
                       <MailIcon size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                       <input type="text" value="felipe.alb@gmail.com" className="w-full pl-11 pr-4 py-3 bg-gray-50 border-none rounded-[12px] text-[13px] font-bold" readOnly />
                    </div>
                 </div>

                 <div className="space-y-3 pt-2">
                    {[
                      'Incluir memorial de benefícios',
                      'Simulação de carreira 2 anos',
                      'Notificar gestor ao abrir',
                    ].map((opt, i) => (
                      <label key={i} className="flex items-center gap-3 cursor-pointer group">
                         <div className="w-4 h-4 rounded border border-gray-300 flex items-center justify-center group-hover:border-[var(--color-brand-primary)] transition-all">
                            <div className="w-2 h-2 bg-[var(--color-brand-primary)] rounded-sm opacity-0 group-hover:opacity-10" />
                         </div>
                         <span className="text-[12px] font-bold text-gray-600">{opt}</span>
                      </label>
                    ))}
                 </div>

                 <div className="pt-6 border-t border-gray-100 flex flex-col gap-3">
                    <Button 
                      className="w-full" 
                      onClick={handleSendProposal} 
                      isLoading={isSending}
                      leftIcon={!isSending && <Send size={16} />}
                    >
                       Enviar Proposta Oficial
                    </Button>
                    <Button className="w-full" variant="outline" leftIcon={<FileText size={16} />}>Baixar PDF</Button>
                 </div>
              </div>
           </Card>

           <div className="bg-orange-50/50 rounded-[24px] p-6 border border-orange-100 space-y-4">
              <div className="flex items-center gap-3 text-orange-800">
                 <Sparkles size={18} />
                 <h4 className="label-caps !text-[11px]">AUTOMAÇÃO INTELIGENTE</h4>
              </div>
              <p className="text-[11px] text-orange-700 font-bold leading-relaxed">
                 O candidato receberá acesso ao portal de onboarding temporário para aceite da proposta e envio de documentos iniciais via assinatura digital.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
