import React, { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RHProcess, Employee } from '../types';
import { 
  X, User, Search, Landmark, CheckCircle2, AlertCircle, 
  UserPlus, Flag, Palmtree, TrendingUp, Move, Activity, 
  UserMinus, GraduationCap, Target, DollarSign, CreditCard, 
  Users, Clock, Building2, Save, Send, AlertTriangle,
  FileText, ChevronRight
} from 'lucide-react';
import { useAppConfig } from '../contexts/AppConfigContext';
import { FormRenderer } from './FormRenderer';
import { Button } from './ui/Button';
import { EmployeeZoom } from './EmployeeZoom';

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

interface RHRequestFormProps {
  process: RHProcess;
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialData?: any;
}

export default function RHRequestForm({ process, onClose, onSubmit, initialData = {} }: RHRequestFormProps) {
  const { config } = useAppConfig();
  const definition = config.processDefinitions[process.id];

  // Selection state
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [requestForOther, setRequestForOther] = useState(false);
  const [showCloseConfirmation, setShowCloseConfirmation] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  // Form Data state
  const [formInitialData, setFormInitialData] = useState<any>(null);
  const [currentFormData, setCurrentFormData] = useState<any>({});
  const [hasChanges, setHasChanges] = useState(false);

  // Identify the current user's employee record
  const currentUserEmp = useMemo(() => 
    config.colaboradores.find(e => e.name === config.usuarioAtual.name),
    [config.colaboradores, config.usuarioAtual.name]
  );

  // Pre-fill fields
  useEffect(() => {
    if (!formInitialData) {
      const year = new Date().getFullYear();
      const currentYearRequests = config.solicitacoes.filter(r => r.numero.includes(`RH-${year}-`));
      const nextNumber = currentYearRequests.length + 1;
      const seqNumber = `RH-${year}-${nextNumber.toString().padStart(4, '0')}`;

      setFormInitialData({
        solicitante: config.usuarioAtual.name,
        matriculaSolicitante: currentUserEmp?.registration || 'N/A',
        setorSolicitante: currentUserEmp?.department || config.usuarioAtual.role,
        centroCustoSolicitante: currentUserEmp?.costCenter || 'N/A',
        filialSolicitante: currentUserEmp?.branch || 'N/A',
        gestorDiretoSolicitante: currentUserEmp?.manager || 'N/A',
        nºSolicitacao: seqNumber,
        ...initialData
      });
      
      // Auto-select for process 9 if not requesting for other
      if (process.id === '9' && currentUserEmp && !requestForOther) {
        handleSelectEmployee(currentUserEmp);
      }
    }
  }, [currentUserEmp, initialData, formInitialData, config.solicitacoes, config.usuarioAtual, process.id, requestForOther]);

  // For processes that need a target employee
  const needsEmployeeSelector = useMemo(() => {
    const list = ['2', '3', '4', '5', '6', '7', '8', '10', '11', '12', '14', '15'];
    if (list.includes(process.id)) return true;
    if (process.id === '1' && currentFormData.motivoAdmissao === 'Reposição') return true;
    if (process.id === '9' && requestForOther) return true;
    return false;
  }, [process.id, currentFormData.motivoAdmissao, requestForOther]);

  const handleSelectEmployee = (emp: Employee) => {
    setSelectedEmployee(emp);
    setHasChanges(true);
    
    const baseData: any = {
      employeeId: emp.id,
      colaborador: emp.name,
      matriculaAlvo: emp.registration,
      cargoAlvo: emp.role,
      setorAlvo: emp.department,
      filialAlvo: emp.branch,
      centroCustoAlvo: emp.costCenter,
      // Common aliases
      matricula: emp.registration,
      cargo: emp.role,
      setor: emp.department,
      centroCusto: emp.costCenter,
      filial: emp.branch,
      gestorDireto: emp.manager,
      dataAdmissao: emp.admissionDate,
      salario: emp.salary,
      salarioAtual: emp.salary,
      cargoAtual: emp.role,
      deptoOrigem: emp.department,
      statusAlvo: emp.status,
      saldoFerias: emp.vacationRecords?.[0]?.balance || 0
    };

    // Specific logic for Vacation (ID 9)
    if (process.id === '9') {
      const vr = emp.vacationRecords?.[0];
      const admission = new Date(emp.admissionDate);
      const today = new Date();
      const lastYear = today.getFullYear() - 1;
      
      baseData.periodoAquisitivo = vr?.acquisitivePeriod || `01/01/${lastYear} - 31/12/${lastYear}`;
      baseData.diasDireito = vr?.daysEntitled || 30;
      baseData.diasGozados = vr?.daysTaken || 0;
      baseData.saldoDisponivel = vr?.balance || 30;
      baseData.ultimaFerias = vr?.history?.[0]?.period || 'N/A';
    }
    
    setFormInitialData(prev => ({
      ...prev,
      ...baseData
    }));
  };

  const handleFormSubmit = () => {
    if (needsEmployeeSelector && !selectedEmployee) {
      // In a real app we'd show a toast, but this prevents submission
      alert('Por favor, selecione um colaborador alvo.');
      return;
    }
    const form = document.getElementById('rh-request-form') as HTMLFormElement;
    if (form) {
      form.requestSubmit();
    }
  };

  const handleClose = () => {
    if (hasChanges) {
      setShowCloseConfirmation(true);
    } else {
      onClose();
    }
  };

  const handleSaveDraft = () => {
    // Logic for saving draft
    console.log('Salvando rascunho:', currentFormData);
  };

  if (!definition) {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
        <div className="bg-white rounded-[40px] w-full max-w-md p-10 text-center space-y-6">
           <h3 className="text-xl font-black">Processo não configurado</h3>
           <p className="text-gray-500">A definição para o processo {process.name} ainda não foi implementada.</p>
           <button onClick={onClose} className="w-full py-4 bg-gray-100 rounded-2xl font-bold">Voltar</button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-[32px] w-full max-w-[1080px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Fixed Header */}
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between shrink-0 bg-white">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 rounded-[16px] flex items-center justify-center text-orange-500">
              {React.cloneElement(iconMap[process.icon] || <Landmark />, { size: 24 })}
            </div>
            <div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight leading-tight">{process.name}</h2>
              <p className="text-[13px] text-gray-400 font-bold uppercase tracking-wider">Solicitação de Processo RH</p>
            </div>
          </div>
          <button 
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-gray-50/30">
          <div className="max-w-5xl mx-auto space-y-10">
            {/* Solicitante Block */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <User size={16} className="text-orange-500" />
                <h3 className="text-[14px] font-black text-gray-900 uppercase tracking-widest">1. Dados do Solicitante</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 bg-white rounded-[24px] border border-gray-100 shadow-sm">
                {[
                  { label: 'Matrícula', value: currentUserEmp?.registration || 'N/A' },
                  { label: 'Nome Completo', value: config.usuarioAtual.name },
                  { label: 'Setor', value: currentUserEmp?.department || config.usuarioAtual.role },
                  { label: 'Centro de Custo', value: currentUserEmp?.costCenter || 'N/A' },
                  { label: 'Filial', value: currentUserEmp?.branch || 'N/A' },
                  { label: 'Gestor Direto', value: currentUserEmp?.manager || 'N/A' },
                ].map(item => (
                  <div key={item.label} className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{item.label}</label>
                    <div className="bg-blue-50 border border-blue-100 rounded-[12px] px-4 py-2.5 text-[13px] font-bold text-blue-700">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Toggle for Vacation Process */}
            {process.id === '9' && (
              <section className="space-y-4">
                <div className="flex items-center justify-between p-6 bg-white rounded-[24px] border border-gray-100 shadow-sm">
                  <div>
                    <h3 className="text-[14px] font-black text-gray-900 uppercase tracking-widest">Solicitar para outro colaborador</h3>
                    <p className="text-[12px] text-gray-500 font-bold mt-1">Ative para solicitar férias em nome de um membro da equipe.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setRequestForOther(!requestForOther);
                      if (requestForOther && currentUserEmp) {
                        handleSelectEmployee(currentUserEmp); // Revert to self if toggled off
                      } else {
                        setSelectedEmployee(null); // Clear selection if toggled on
                      }
                    }}
                    className={`w-12 h-6 rounded-full transition-all relative ${requestForOther ? 'bg-orange-500' : 'bg-gray-200'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${requestForOther ? 'left-7' : 'left-1'}`} />
                  </button>
                </div>
              </section>
            )}

            {/* Employee Selection (Zoom) */}
            {needsEmployeeSelector && (
              <section className="space-y-4 animate-in slide-in-from-top-4 duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <Search size={16} className="text-orange-500" />
                  <h3 className="text-[14px] font-black text-gray-900 uppercase tracking-widest">2. Selecionar Colaborador Alvo</h3>
                </div>
                <div className="bg-white rounded-[24px] border border-gray-100 p-6 space-y-6 shadow-sm">
                  {requestForOther && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 border-b border-gray-50">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Empresa</label>
                        <select className="w-full bg-gray-50 border-none rounded-[12px] px-4 py-2.5 text-[13px] font-bold outline-none focus:ring-1 focus:ring-orange-500/20 transition-all">
                          <option>{config.empresaAtual.name}</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Filial</label>
                        <select className="w-full bg-gray-50 border-none rounded-[12px] px-4 py-2.5 text-[13px] font-bold outline-none focus:ring-1 focus:ring-orange-500/20 transition-all">
                          {config.filiais.map(f => <option key={f}>{f}</option>)}
                        </select>
                      </div>
                    </div>
                  )}
                  <EmployeeZoom 
                    onSelect={handleSelectEmployee} 
                    label=""
                    placeholder="Nome ou Matrícula do colaborador alvo..."
                  />

                  {selectedEmployee && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-6 bg-orange-50/50 border border-orange-100 rounded-[20px] grid grid-cols-2 md:grid-cols-4 gap-6"
                    >

                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Colaborador</p>
                        <p className="text-[13px] font-black text-gray-900">{selectedEmployee.name}</p>
                        <p className="text-[11px] text-orange-600 font-bold">Matrícula: {selectedEmployee.registration}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Cargo / Setor</p>
                        <p className="text-[13px] font-black text-gray-900">{selectedEmployee.role}</p>
                        <p className="text-[11px] text-gray-500 font-bold">{selectedEmployee.department}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Remuneração / Admissão</p>
                        <p className="text-[13px] font-black text-gray-900">{selectedEmployee.salary.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                        <p className="text-[11px] text-gray-500 font-bold">{new Date(selectedEmployee.admissionDate).toLocaleDateString('pt-BR')}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Saldo de Férias</p>
                        <p className="text-[13px] font-black text-gray-900">{selectedEmployee.vacationRecords?.[0]?.balance || 0} dias</p>
                        <Badge variant={selectedEmployee.status === 'Ativo' ? 'green' : 'amber'} className="mt-1">{selectedEmployee.status}</Badge>
                      </div>
                    </motion.div>
                  )}
                </div>
              </section>
            )}

            {/* Dynamic Form Content */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <FileText size={16} className="text-orange-500" />
                <h3 className="text-[14px] font-black text-gray-900 uppercase tracking-widest">
                  {needsEmployeeSelector ? '3. Detalhes da Solicitação' : '2. Detalhes da Solicitação'}
                </h3>
              </div>
              <div className="bg-white p-8 border border-gray-100 rounded-[24px] shadow-sm">
                <FormRenderer 
                  definition={definition} 
                  initialData={formInitialData || {}} 
                  onSubmit={onSubmit}
                  onCancel={onClose}
                  onDataChange={(data) => {
                    setCurrentFormData(data);
                    setHasChanges(true);
                  }}
                  onValidityChange={setIsFormValid}
                />
              </div>
            </section>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="px-8 py-6 border-t border-gray-100 flex items-center justify-between shrink-0 bg-white">
          <Button variant="ghost" size="sm" onClick={handleSaveDraft} leftIcon={<Save size={16} />} className="text-gray-500 hover:text-gray-900">
            Salvar Rascunho
          </Button>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handleClose} className="px-6 h-10 font-bold text-[13px]">Cancelar</Button>
            <Button 
              onClick={handleFormSubmit} 
              disabled={!isFormValid}
              leftIcon={<Send size={16} />}
              className="px-8 h-10 font-black text-[13px] shadow-lg shadow-orange-500/20 disabled:opacity-50"
            >
              Enviar Solicitação
            </Button>
          </div>
        </div>

        {/* Close Confirmation Modal */}
        <AnimatePresence>
          {showCloseConfirmation && (
            <div className="fixed inset-0 bg-black/40 z-[110] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-[24px] w-full max-w-sm p-8 text-center space-y-6 shadow-2xl"
              >
                <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-amber-500">
                  <AlertTriangle size={32} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-gray-900">Descartar alterações?</h3>
                  <p className="text-[14px] text-gray-500 font-medium">Existem dados preenchidos que serão perdidos se você sair agora.</p>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Button variant="ghost" onClick={() => setShowCloseConfirmation(false)} className="font-bold">Continuar Editando</Button>
                  <Button variant="outline" onClick={onClose} className="border-red-100 text-red-600 hover:bg-red-50 font-bold">Descartar</Button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}


function Badge({ children, variant = 'gray', className = '' }: { children: React.ReactNode, variant?: 'gray' | 'green' | 'amber' | 'red' | 'blue' | 'purple', className?: string }) {
  const variants = {
    gray: 'bg-gray-100 text-gray-600',
    green: 'bg-green-50 text-green-700 border border-green-100',
    amber: 'bg-amber-50 text-amber-700 border border-amber-100',
    red: 'bg-red-50 text-red-700 border border-red-100',
    blue: 'bg-blue-50 text-blue-700 border border-blue-100',
    purple: 'bg-purple-50 text-purple-700 border border-purple-100',
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-[6px] text-[10px] font-black uppercase tracking-wider ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
