import React, { useState } from 'react';
import { 
  X, Check, CornerUpLeft, AlertCircle, History, FileText,
  UserPlus, Search, CheckCircle2, Flag, Palmtree, TrendingUp, 
  Move, Activity, UserMinus, GraduationCap, Target, DollarSign, 
  CreditCard, Users, Clock
} from 'lucide-react';
import { RHRequest, HistoryEntry, Job, Task, ProcessPermission } from '../types';
import { useAppConfig } from '../contexts/AppConfigContext';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { SLABar, Modal } from './ui/Misc';
import { FormRenderer } from './FormRenderer';

const statusVariants: Record<string, 'blue' | 'amber' | 'green' | 'red' | 'purple' | 'gray'> = {
  'Rascunho': 'gray',
  'Enviada': 'blue',
  'Em Análise': 'amber',
  'Devolvida': 'purple',
  'Aprovada': 'green',
  'Reprovada': 'red',
  'Concluída': 'green',
  'Cancelada': 'red',
};

const iconMap: Record<string, any> = {
  'UserPlus': <UserPlus />,
  'Search': <Search />,
  'CheckCircle2': <CheckCircle2 />,
  'Flag': <Flag />,
  'Palmtree': <Palmtree />,
  'TrendingUp': <TrendingUp />,
  'Move': <Move />,
  'Activity': <Activity />,
  'UserMinus': <UserMinus />,
  'GraduationCap': <GraduationCap />,
  'Target': <Target />,
  'DollarSign': <DollarSign />,
  'CreditCard': <CreditCard />,
  'Users': <Users />,
  'Clock': <Clock />,
};

interface RequestDetailProps {
  isOpen: boolean;
  onClose: () => void;
  request: RHRequest | null;
}

export default function RequestDetail({ isOpen, onClose, request }: RequestDetailProps) {
  const { config, updateConfig, approveRequest, returnRequest, rejectRequest, updateRequest } = useAppConfig();
  const [comment, setComment] = useState('');
  const [isActionModalOpen, setIsActionModalOpen] = useState<'devolver' | 'reprovar' | 'cancelar' | null>(null);

  if (!request) return null;

  const process = config.processos.find(p => p.id === request.tipoProcesso);
  const steps = request.trail || process?.etapas || ['Início', 'Análise', 'Conclusão'];
  const currentStepIndex = steps.indexOf(request.etapaAtual) !== -1 ? steps.indexOf(request.etapaAtual) : 1;

  const handleAction = (action: string) => {
    if ((action === 'devolver' || action === 'reprovar' || action === 'cancelar') && !comment) {
      alert('O preenchimento do motivo é obrigatório para esta ação.');
      return;
    }

    if (action === 'aprovar') {
      approveRequest(request.id);
    } else if (action === 'devolver') {
      returnRequest(request.id, comment);
    } else if (action === 'reprovar') {
      rejectRequest(request.id, comment);
    } else if (action === 'cancelar') {
      updateRequest(request.id, { 
        status: 'Cancelada', 
        responsavelAtual: 'Encerrado',
        historico: [...request.historico, {
          id: `h-${Date.now()}`,
          autor: config.usuarioAtual.name,
          etapa: request.etapaAtual,
          de: request.status,
          para: 'Cancelada',
          comentario: comment,
          dataHora: new Date().toISOString()
        }]
      });
    }

    updateConfig({ currentRequestId: null });
    setIsActionModalOpen(null);
    setComment('');
    onClose();
  };

  const isEditable = request.status === 'Devolvida' && request.solicitante === config.usuarioAtual.name;

  const handleResubmit = (updatedData: any) => {
    updateRequest(request.id, {
      status: 'Enviada',
      etapaAtual: steps[1] || 'Análise',
      responsavelAtual: steps[1] === 'Análise RH' ? 'RH' : 'Gestor Direto',
      data: updatedData,
      historico: [...request.historico, {
        id: `h-${Date.now()}`,
        autor: config.usuarioAtual.name,
        etapa: request.etapaAtual,
        de: request.status,
        para: 'Enviada',
        comentario: 'Solicitação corrigida e reenviada.',
        dataHora: new Date().toISOString()
      }]
    });
    updateConfig({ currentRequestId: null });
    onClose();
  };

  return (
    <>
      <div className={`fixed inset-y-0 right-0 w-full max-w-3xl bg-white shadow-2xl z-[100] transform transition-transform duration-500 ease-out border-l border-[var(--color-brand-border)] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-20">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-50 rounded-[12px]">
                {React.cloneElement((iconMap[process?.icon || 'FileText'] || <FileText />) as React.ReactElement<any>, { className: 'w-6 h-6 text-gray-400' })}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-mono text-[12px] font-bold text-gray-400">{request.numero}</span>
                  <Badge variant={statusVariants[request.status] || 'blue'}>{request.status}</Badge>
                </div>
                <h2 className="text-xl font-black text-gray-900 tracking-tight">{process?.name}</h2>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-10 bg-gray-50/30 custom-scrollbar">
            {/* Stepper */}
            <div className="relative pt-4 pb-12">
              <div className="absolute top-10 left-0 w-full h-1 bg-gray-200 rounded-full"></div>
              <div className="flex justify-between relative z-10">
                {steps.map((step, i) => (
                  <div key={step} className="flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-[14px] border-4 border-white shadow-md transition-all ${
                      i < currentStepIndex ? 'bg-green-500 text-white' : 
                      i === currentStepIndex ? 'bg-orange-500 text-white scale-110 shadow-lg ring-4 ring-orange-500/20' : 
                      'bg-gray-200 text-gray-400'
                    }`}>
                      {i < currentStepIndex ? <Check className="w-6 h-6" /> : i + 1}
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-widest mt-4 text-center max-w-[80px] ${
                      i === currentStepIndex ? 'text-orange-600' : 'text-gray-400'
                    }`}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* SLA Bar */}
            <div className="bg-white p-6 rounded-[16px] hairline-border shadow-sm">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-[12px] font-black text-gray-400 uppercase tracking-wider">Prazo da Etapa Atual</h3>
                <span className="text-[12px] font-bold text-red-500">Vence em 4h</span>
              </div>
              <SLABar progress={request.slaStatus === 'critical' ? 95 : 60} />
              {request.slaStatus === 'critical' && (
                <p className="text-[11px] font-bold text-red-500 mt-3 flex items-center gap-1">
                  <AlertCircle size={14} /> SLA estourado: notificado aprovador e nível acima.
                </p>
              )}
            </div>

            {/* Request Data */}
            <div className="grid grid-cols-1 gap-6">
              <div className="bg-white p-8 rounded-[24px] hairline-border shadow-sm">
                <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
                  <div className="p-2 bg-orange-50 rounded-lg">
                    <FileText className="w-5 h-5 text-orange-500" />
                  </div>
                  <h3 className="text-[14px] font-black text-gray-900 uppercase tracking-wider">Detalhamento da Solicitação</h3>
                </div>
                
                {config.processDefinitions[request.tipoProcesso] ? (
                  <FormRenderer 
                    definition={config.processDefinitions[request.tipoProcesso]}
                    initialData={{
                      ...request.data,
                      solicitante: request.solicitante,
                      centroCusto: request.centroCusto,
                      filial: request.filial,
                      nºSolicitacao: request.numero
                    }}
                    readOnly={!isEditable}
                    onCancel={() => {}}
                    onSubmit={isEditable ? handleResubmit : () => {}}
                  />
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-8">
                    {Object.entries(request.data).map(([key, value]) => (
                      <div key={key}>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">{key}</p>
                        <p className="text-[14px] font-bold text-gray-900">{String(value)}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white p-6 rounded-[16px] hairline-border shadow-sm">
              <div className="flex items-center gap-2 mb-8">
                <History className="w-5 h-5 text-gray-400" />
                <h3 className="text-[13px] font-black text-gray-900 uppercase tracking-wider">Histórico do Processo</h3>
              </div>
              <div className="space-y-8 relative before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                {request.historico.map((event) => (
                  <div key={event.id} className="relative pl-10">
                    <div className="absolute left-0 top-1.5 w-5 h-5 rounded-full bg-white border-4 border-orange-500 shadow-sm z-10"></div>
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-[13px] font-black text-gray-900">{event.etapa}</p>
                      <span className="text-[11px] font-bold text-gray-400">{new Date(event.dataHora).toLocaleString('pt-BR')}</span>
                    </div>
                    <p className="text-[12px] text-gray-500 font-medium mb-2">{event.autor} • {event.de} → {event.para}</p>
                    {event.comentario && (
                      <div className="bg-gray-50 p-4 rounded-[12px] border-l-4 border-orange-200 italic text-[12px] text-gray-600 shadow-sm">
                        "{event.comentario}"
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-gray-100 bg-white sticky bottom-0 z-20 flex gap-3">
            {isEditable ? (
              <Button 
                variant="primary" 
                className="w-full"
                leftIcon={<Check size={18} />}
                type="submit"
                form="rh-request-form"
              >
                Salvar Correções e Reenviar
              </Button>
            ) : request.status !== 'Concluída' && request.status !== 'Reprovada' && request.status !== 'Cancelada' ? (
              <>
                <Button 
                  variant="outline" 
                  className="flex-1"
                  leftIcon={<CornerUpLeft size={18} />}
                  onClick={() => setIsActionModalOpen('devolver')}
                >
                  Devolver
                </Button>
                <Button 
                  variant="danger" 
                  className="flex-1"
                  leftIcon={<X size={18} />}
                  onClick={() => setIsActionModalOpen('reprovar')}
                >
                  Reprovar
                </Button>
                <Button 
                  variant="primary" 
                  className="flex-[2]"
                  leftIcon={<Check size={18} />}
                  onClick={() => handleAction('aprovar')}
                >
                  Aprovar Solicitação
                </Button>
              </>
            ) : null}
            
            {request.status === 'Enviada' && request.solicitante === config.usuarioAtual.name && (
              <Button 
                variant="ghost" 
                className="text-red-500 hover:bg-red-50"
                onClick={() => setIsActionModalOpen('cancelar')}
              >
                Cancelar
              </Button>
            )}
          </div>
        </div>
      </div>

      <Modal 
        isOpen={!!isActionModalOpen} 
        onClose={() => setIsActionModalOpen(null)}
        title={`${isActionModalOpen === 'devolver' ? 'Devolver' : isActionModalOpen === 'reprovar' ? 'Reprovar' : 'Cancelar'} Solicitação`}
      >
        <div className="space-y-6 p-2">
          <div className="p-4 bg-orange-50 text-orange-700 rounded-[12px] text-[13px] font-medium flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p>O preenchimento do motivo é obrigatório para prosseguir com esta ação. O solicitante será notificado.</p>
          </div>
          <div>
            <label className="text-[12px] font-black text-gray-400 uppercase tracking-widest mb-2 block">Motivo / Observação</label>
            <textarea 
              className="w-full h-32 p-4 bg-gray-50 border border-gray-200 rounded-[12px] text-[14px] outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
              placeholder="Descreva detalhadamente o motivo..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            ></textarea>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" className="flex-1" onClick={() => setIsActionModalOpen(null)}>Desistir</Button>
            <Button 
              variant={isActionModalOpen === 'reprovar' || isActionModalOpen === 'cancelar' ? 'danger' : 'primary'} 
              className="flex-2"
              disabled={!comment}
              onClick={() => handleAction(isActionModalOpen!)}
            >
              Confirmar {isActionModalOpen}
            </Button>
          </div>
        </div>
      </Modal>

      {isOpen && <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[90] transition-all duration-500" onClick={onClose} />}
    </>
  );
}
