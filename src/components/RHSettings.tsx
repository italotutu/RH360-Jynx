import React, { useState } from 'react';
import { 
  Settings, Users, Shield, Clock, Plus, Trash2, Edit3, 
  Search, Filter, ChevronRight, Building2, Landmark, 
  Briefcase, Target, CheckCircle2, XCircle, Hash, Zap,
  Power, Layout, Cpu, Share2, UserPlus, GripVertical,
  AlertCircle, Save, Info, Database
} from 'lucide-react';
import { 
  RHProcess, ProcessTrailStep, FormField, AIPoint, 
  Group, Sector, FieldType, FieldOrigin, ProcessDefinition 
} from '../types';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';
import { Modal, Tabs } from './ui/Misc';
import { useAppConfig } from '../contexts/AppConfigContext';

export default function RHSettings() {
  const { config, resetDemo } = useAppConfig();
  const [activeTab, setActiveTab] = useState<'processes' | 'rbac' | 'hierarchy' | 'integrations'>('processes');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'processes':
        return <ProcessesTab />;
      case 'rbac':
        return <RBACTab />;
      case 'hierarchy':
        return <HierarchyTab sectors={config.setores} />;
      case 'integrations':
        return <IntegrationsTab />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title="Configurações do Sistema" 
        subtitle="Gerencie processos, formulários, fluxos, perfis de acesso e integrações."
      />

      <Tabs 
        tabs={[
          { id: 'processes', label: 'Processos', icon: <Target size={16} /> },
          { id: 'rbac', label: 'Perfis e Grupos', icon: <Shield size={16} /> },
          { id: 'hierarchy', label: 'Estrutura', icon: <Building2 size={16} /> },
          { id: 'integrations', label: 'Integrações', icon: <Share2 size={16} /> },
        ]}
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id as any)}
        className="mb-8"
      />

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        {renderTabContent()}
      </div>

      {/* System Actions Footer */}
      <div className="pt-12 border-t border-gray-100 flex justify-center">
        <Button 
          variant="ghost" 
          size="sm" 
          className="text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all font-bold gap-2"
          onClick={() => {
            if (confirm('Deseja resetar todos os dados da demonstração? Esta ação é irreversível.')) {
              resetDemo();
              window.location.reload();
            }
          }}
        >
          <Database size={14} /> Reset Demo Data
        </Button>
      </div>
    </div>
  );
}

function ProcessesTab() {
  const { config, updateConfig } = useAppConfig();
  const [selectedProcessId, setSelectedProcessId] = useState<string>(config.processos[0].id);
  const [activeSubTab, setActiveSubTab] = useState<'trail' | 'form' | 'ai'>('trail');

  const selectedProcess = config.processos.find(p => p.id === selectedProcessId)!;

  const updateProcess = (updates: Partial<RHProcess>) => {
    updateConfig({
      processos: config.processos.map(p => p.id === selectedProcessId ? { ...p, ...updates } : p)
    });
  };

  const updateForm = (updates: Partial<ProcessDefinition>) => {
    const currentDef = config.processDefinitions[selectedProcessId] || { processId: selectedProcessId, steps: [{ name: 'Dados', fields: [] }] };
    updateConfig({
      processDefinitions: {
        ...config.processDefinitions,
        [selectedProcessId]: { ...currentDef, ...updates }
      }
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-1 space-y-4">
        <h3 className="label-caps opacity-60 px-2 flex items-center justify-between">
          Processos
          <button className="p-1 hover:bg-gray-100 rounded-md text-orange-500">
            <Plus size={14} />
          </button>
        </h3>
        <div className="space-y-1 max-h-[700px] overflow-y-auto custom-scrollbar pr-2">
          {config.processos.map(p => (
            <button
              key={p.id}
              onClick={() => setSelectedProcessId(p.id)}
              className={`w-full text-left px-4 py-3 rounded-[12px] font-bold text-[13px] transition-all border flex items-center justify-between ${
                selectedProcessId === p.id 
                  ? 'bg-orange-50 border-orange-200 text-orange-600 shadow-sm' 
                  : 'bg-white border-transparent text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span>{p.name}</span>
              {!p.ativo && <Badge variant="gray" size="sm">OFF</Badge>}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-3 space-y-6">
        <div className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500">
              <Layout size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight">{selectedProcess.name}</h2>
              <p className="text-[13px] text-gray-500 font-medium">Configure as regras, formulários e inteligência deste processo.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={selectedProcess.ativo ? 'green' : 'gray'}>
              {selectedProcess.ativo ? 'Processo Ativo' : 'Processo Inativo'}
            </Badge>
            <button 
              onClick={() => updateProcess({ ativo: !selectedProcess.ativo })}
              className={`w-10 h-5 rounded-full transition-colors relative ${selectedProcess.ativo ? 'bg-orange-500' : 'bg-gray-200'}`}
            >
              <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${selectedProcess.ativo ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
        </div>

        <div className="flex gap-1 p-1 bg-gray-100 rounded-[12px] w-fit">
          {[
            { id: 'trail', label: 'Fluxo (Trilha)', icon: <Clock size={14} /> },
            { id: 'ai', label: 'Inteligência AI', icon: <Cpu size={14} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-[8px] font-bold text-[12px] transition-all ${
                activeSubTab === tab.id 
                  ? 'bg-white text-gray-900 shadow-sm border border-gray-200' 
                  : 'text-gray-500 hover:bg-white/50 hover:text-gray-700'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <div className="animate-in fade-in duration-300">
          {activeSubTab === 'trail' && <TrailBuilder process={selectedProcess} onUpdate={updateProcess} />}
          {activeSubTab === 'ai' && <AIBuilder process={selectedProcess} onUpdate={updateProcess} />}
        </div>
      </div>
    </div>
  );
}

function TrailBuilder({ process, onUpdate }: { process: RHProcess, onUpdate: (updates: Partial<RHProcess>) => void }) {
  const rawSteps = process.trail || [];
  
  // Ensure we have Solicitação and Encerramento if missing
  const steps = React.useMemo(() => {
    let s = [...rawSteps];
    if (!s.find(st => st.name === 'Solicitação')) {
      s.unshift({ id: 'fixed-1', name: 'Solicitação', actorType: 'Pessoa', actorId: 'Solicitante', sla: 24, slaUnit: 'h', isFixed: true });
    }
    if (!s.find(st => st.name === 'Encerramento')) {
      s.push({ id: 'fixed-2', name: 'Encerramento', actorType: 'Papel', actorId: 'RH', sla: 24, slaUnit: 'h', isFixed: true });
    }
    return s;
  }, [rawSteps]);

  const addApproval = () => {
    const approvals = steps.filter(s => !s.isFixed);
    if (approvals.length >= 3) return;

    const newStep: ProcessTrailStep = {
      id: Math.random().toString(36).substring(2, 9),
      name: `Aprovação ${approvals.length + 1}`,
      actorType: 'Papel',
      actorId: 'Gestor Direto',
      sla: 48,
      slaUnit: 'h',
      condition: 'Sempre',
      requireApproval: true,
      isFixed: false
    };

    const encerramentoIndex = steps.findIndex(s => s.name === 'Encerramento');
    const nextTrail = [...steps];
    nextTrail.splice(encerramentoIndex, 0, newStep);

    onUpdate({ 
      trail: nextTrail,
      etapas: nextTrail.map(s => s.name)
    });
  };

  const updateStep = (id: string, updates: Partial<ProcessTrailStep>) => {
    const nextTrail = steps.map(s => s.id === id ? { ...s, ...updates } : s);
    onUpdate({ 
      trail: nextTrail,
      etapas: nextTrail.map(s => s.name)
    });
  };

  const removeStep = (id: string) => {
    const step = steps.find(s => s.id === id);
    if (step?.isFixed) return;
    
    const nextTrail = steps.filter(s => s.id !== id);
    onUpdate({ 
      trail: nextTrail,
      etapas: nextTrail.map(s => s.name)
    });
  };

  const approvalCount = steps.filter(s => !s.isFixed).length;

  return (
    <Card className="p-8 space-y-6">
      <div className="bg-orange-50 border border-orange-100 p-4 rounded-[16px] flex items-start gap-3 mb-4">
        <Info size={20} className="text-orange-500 shrink-0 mt-0.5" />
        <p className="text-[13px] text-orange-800 font-medium leading-relaxed">
          O fluxo já vem pronto. Aqui você só define quantas aprovações e quem aprova.
        </p>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-black text-gray-900 tracking-tight">Trilha de Processo</h3>
          <p className="text-[13px] text-gray-500">Defina o caminho que a solicitação percorre e quem deve atuar.</p>
        </div>
        <Button 
          size="sm" 
          leftIcon={<Plus size={16} />} 
          onClick={addApproval}
          disabled={approvalCount >= 3}
        >
          Adicionar Aprovação
        </Button>
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.id} className={`group relative flex items-center gap-6 p-6 bg-white border rounded-[20px] shadow-sm transition-all ${step.isFixed ? 'border-gray-100 bg-gray-50/30' : 'border-orange-100 hover:shadow-md'}`}>
            <div className="flex flex-col items-center gap-1">
               <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm ${step.isFixed ? 'bg-gray-100 text-gray-400' : 'bg-orange-50 text-orange-500'}`}>
                 {index + 1}
               </div>
               {index < steps.length - 1 && <div className="w-0.5 h-8 bg-gray-100" />}
            </div>
            
            <div className="flex-1 grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Etapa</label>
                <div className="relative">
                  <input 
                    type="text" 
                    value={step.name ?? ''}
                    disabled={step.isFixed}
                    onChange={(e) => updateStep(step.id, { name: e.target.value })}
                    className={`w-full border border-gray-200 rounded-[12px] px-3 py-2 text-[13px] font-bold outline-none focus:border-orange-500 ${step.isFixed ? 'bg-transparent text-gray-500 italic' : 'bg-white'}`}
                  />
                  {step.isFixed && <Badge className="absolute right-2 top-1/2 -translate-y-1/2" variant="gray" size="sm">FIXA</Badge>}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Quem Atua</label>
                <select 
                  value={step.actorType ?? 'Papel'}
                  disabled={step.isFixed}
                  onChange={(e) => updateStep(step.id, { actorType: e.target.value as any })}
                  className={`w-full border border-gray-200 rounded-[12px] px-3 py-2 text-[13px] font-bold outline-none focus:border-orange-500 ${step.isFixed ? 'bg-transparent' : 'bg-white'}`}
                >
                  <option value="Papel">Papel / Função</option>
                  <option value="Grupo">Grupo de Trabalho</option>
                  <option value="Pessoa">Pessoa Específica</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Responsável</label>
                <input 
                  type="text" 
                  value={step.actorId ?? ''}
                  disabled={step.isFixed}
                  onChange={(e) => updateStep(step.id, { actorId: e.target.value })}
                  className={`w-full border border-gray-200 rounded-[12px] px-3 py-2 text-[13px] font-bold outline-none focus:border-orange-500 ${step.isFixed ? 'bg-transparent' : 'bg-white'}`}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Condição</label>
                <select 
                  value={step.condition ?? 'Sempre'}
                  disabled={step.isFixed}
                  onChange={(e) => updateStep(step.id, { condition: e.target.value })}
                  className={`w-full border border-gray-200 rounded-[12px] px-3 py-2 text-[13px] font-bold outline-none focus:border-orange-500 ${step.isFixed ? 'bg-transparent text-gray-400' : 'bg-white'}`}
                >
                  <option value="Sempre">Sempre</option>
                  <option value="Tipo">Tipo</option>
                  <option value="Valor">Valor</option>
                  <option value="Percentual">Percentual</option>
                  <option value="Cargo">Cargo</option>
                  <option value="Área">Área</option>
                  <option value="Filial">Filial</option>
                  <option value="Centro de Custo">Centro de Custo</option>
                  <option value="Com Custo">Com custo</option>
                  <option value="Sem Custo">Sem custo</option>
                  <option value="Excedente">Excedente</option>
                </select>
              </div>

              <div className="space-y-1.5 flex items-end gap-3">
                <div className="flex-1 space-y-1.5">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">SLA</label>
                  <div className="flex gap-2">
                    <input 
                      type="number" 
                      value={step.sla ?? ''}
                      onChange={(e) => updateStep(step.id, { sla: e.target.value === '' ? undefined : parseInt(e.target.value) })}
                      className={`w-full border border-gray-200 rounded-[12px] px-3 py-2 text-[13px] font-bold outline-none focus:border-orange-500 text-center ${step.isFixed ? 'bg-transparent' : 'bg-white'}`}
                    />
                    <select 
                      value={step.slaUnit ?? 'h'}
                      onChange={(e) => updateStep(step.id, { slaUnit: e.target.value as any })}
                      className={`w-20 border border-gray-200 rounded-[12px] px-2 py-2 text-[13px] font-bold outline-none focus:border-orange-500 ${step.isFixed ? 'bg-transparent' : 'bg-white'}`}
                    >
                      <option value="h">Horas</option>
                      <option value="d">Dias</option>
                    </select>
                  </div>
                </div>

                {!step.isFixed && (
                  <div className="pb-2">
                    <label className="flex flex-col items-center gap-1 cursor-pointer">
                      <span className="text-[9px] font-black text-gray-400 uppercase tracking-tight">Exigir</span>
                      <input 
                        type="checkbox" 
                        checked={!!step.requireApproval}
                        onChange={(e) => updateStep(step.id, { requireApproval: e.target.checked })}
                        className="w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-0" 
                      />
                    </label>
                  </div>
                )}
              </div>
            </div>

            {!step.isFixed && (
              <button 
                onClick={() => removeStep(step.id)}
                className="p-2 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}

function FormBuilder({ process, definition, onUpdate }: { process: RHProcess, definition: ProcessDefinition | undefined, onUpdate: (updates: Partial<ProcessDefinition>) => void }) {
  const fields = definition?.steps[0]?.fields || [];

  const addField = () => {
    const newField: FormField = {
      name: `campo_${Math.floor(Math.random() * 1000)}`,
      label: 'Novo Campo',
      type: 'text',
      origin: 'C',
      required: false,
      section: 'Dados Gerais'
    };
    onUpdate({ 
      steps: [{ 
        name: 'Solicitação', 
        fields: [...fields, newField] 
      }] 
    });
  };

  const updateField = (index: number, updates: Partial<FormField>) => {
    const newFields = [...fields];
    newFields[index] = { ...newFields[index], ...updates };
    onUpdate({ 
      steps: [{ 
        name: 'Solicitação', 
        fields: newFields 
      }] 
    });
  };

  const removeField = (index: number) => {
    const newFields = fields.filter((_, i) => i !== index);
    onUpdate({ 
      steps: [{ 
        name: 'Solicitação', 
        fields: newFields 
      }] 
    });
  };

  return (
    <Card className="p-8 space-y-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-black text-gray-900 tracking-tight">Construtor de Formulário</h3>
          <p className="text-[13px] text-gray-500">Adicione ou remova campos que o solicitante deve preencher.</p>
        </div>
        <Button size="sm" leftIcon={<Plus size={16} />} onClick={addField}>Adicionar Campo</Button>
      </div>

      <div className="space-y-4">
        {fields.map((field, index) => (
          <div key={index} className="group flex items-center gap-4 p-5 bg-white border border-gray-100 rounded-[20px] shadow-sm hover:border-orange-200 transition-all">
            <div className="cursor-grab text-gray-300 hover:text-gray-400">
              <GripVertical size={20} />
            </div>
            
            <div className="flex-1 grid grid-cols-2 md:grid-cols-6 gap-3">
              <div className="col-span-1 md:col-span-2 space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Label</label>
                <input 
                  type="text" 
                  value={field.label ?? ''}
                  onChange={(e) => updateField(index, { label: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-[12px] font-bold outline-none focus:border-orange-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Tipo</label>
                <select 
                  value={field.type ?? 'text'}
                  onChange={(e) => updateField(index, { type: e.target.value as FieldType })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-[12px] font-bold outline-none focus:border-orange-500"
                >
                  <option value="text">Texto</option>
                  <option value="number">Número</option>
                  <option value="currency">Moeda</option>
                  <option value="date">Data</option>
                  <option value="boolean">Booleano</option>
                  <option value="select">Seleção</option>
                  <option value="textarea">Área de Texto</option>
                  <option value="file">Arquivo</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Origem</label>
                <select 
                  value={field.origin ?? 'C'}
                  onChange={(e) => updateField(index, { origin: e.target.value as FieldOrigin })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-[12px] font-bold outline-none focus:border-orange-500"
                >
                  <option value="F">Fonte (Fixa)</option>
                  <option value="C">Campo (Input)</option>
                  <option value="K">Keep (Calculado)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Seção</label>
                <input 
                  type="text" 
                  value={field.section ?? ''}
                  onChange={(e) => updateField(index, { section: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-[12px] font-bold outline-none focus:border-orange-500"
                />
              </div>

              <div className="flex items-center justify-center pt-5">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={!!field.required}
                    onChange={(e) => updateField(index, { required: e.target.checked })}
                    className="w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-0" 
                  />
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Obrig.</span>
                </label>
              </div>
            </div>

            <button 
              onClick={() => removeField(index)}
              className="p-2 text-gray-300 hover:text-red-500 transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </Card>
  );
}

function AIBuilder({ process, onUpdate }: { process: RHProcess, onUpdate: (updates: Partial<RHProcess>) => void }) {
  const { config: globalConfig, updateConfig } = useAppConfig();
  const config = process.aiConfig || { enabled: false, points: [] };

  const toggleAI = () => {
    onUpdate({ aiConfig: { ...config, enabled: !config.enabled } });
  };

  const toggleGlobalAI = () => {
    updateConfig({ aiGlobalEnabled: !globalConfig.aiGlobalEnabled });
  };

  const togglePoint = (id: string) => {
    onUpdate({ 
      aiConfig: { 
        ...config, 
        points: config.points.map(p => p.id === id ? { ...p, active: !p.active } : p) 
      } 
    });
  };

  return (
    <Card className="p-10 space-y-8 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
        <Cpu size={240} className="text-orange-500" />
      </div>

      {/* Global Toggle */}
      <div className="bg-gray-900 text-white p-6 rounded-[28px] flex items-center justify-between shadow-xl relative z-10">
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-2xl ${globalConfig.aiGlobalEnabled ? 'bg-orange-500' : 'bg-gray-800'}`}>
            <Zap size={24} />
          </div>
          <div>
            <h4 className="font-black text-lg">Ativação Global de IA</h4>
            <p className="text-gray-400 text-xs font-medium">Liga/Desliga inteligência em todo o RH360.</p>
          </div>
        </div>
        <button 
          onClick={toggleGlobalAI}
          className={`w-14 h-7 rounded-full transition-all relative ${globalConfig.aiGlobalEnabled ? 'bg-orange-500' : 'bg-gray-700'}`}
        >
          <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${globalConfig.aiGlobalEnabled ? 'left-8' : 'left-1'}`} />
        </button>
      </div>

      <div className="flex items-center justify-between relative z-10 pt-4 border-t border-gray-100">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-black text-gray-900 tracking-tight">Regras do Processo</h3>
            <Badge variant="blue" size="sm">Gemini 1.5 Pro</Badge>
          </div>
          <p className="text-gray-500 font-medium">Configure como a IA deve atuar especificamente neste fluxo.</p>
        </div>
        <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-[24px] border border-gray-100">
          <span className="text-sm font-black text-gray-900 uppercase tracking-widest">{config.enabled ? 'Ativo' : 'Desativado'}</span>
          <button 
            disabled={!globalConfig.aiGlobalEnabled}
            onClick={toggleAI}
            className={`w-14 h-7 rounded-full transition-all relative ${!globalConfig.aiGlobalEnabled ? 'bg-gray-100 cursor-not-allowed' : config.enabled ? 'bg-green-500 shadow-lg shadow-green-500/20' : 'bg-gray-300'}`}
          >
            <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${config.enabled ? 'left-8' : 'left-1'}`} />
          </button>
        </div>
      </div>

      {!globalConfig.aiGlobalEnabled ? (
        <div className="py-20 text-center bg-gray-50/50 rounded-[32px] border border-dashed border-gray-200">
          <AlertCircle size={40} className="mx-auto text-red-300 mb-4" />
          <p className="text-red-900 font-bold">A Inteligência Artificial está desativada Globalmente.</p>
          <p className="text-gray-400 text-xs mt-1">Ative o switch superior para liberar as funcionalidades deste processo.</p>
        </div>
      ) : config.enabled ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          {config.points.map(point => (
            <div key={point.id} className="p-6 bg-white border border-gray-100 rounded-[28px] shadow-sm hover:shadow-md transition-all flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl transition-colors ${point.active ? 'bg-orange-50 text-orange-500' : 'bg-gray-50 text-gray-300'}`}>
                  <Zap size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">{point.label}</p>
                  <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-1">Status: {point.active ? 'Monitorando' : 'Pendente'}</p>
                </div>
              </div>
              <button 
                onClick={() => togglePoint(point.id)}
                className={`w-10 h-5 rounded-full transition-colors relative ${point.active ? 'bg-orange-500' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${point.active ? 'left-6' : 'left-1'}`} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center bg-gray-50/50 rounded-[32px] border border-dashed border-gray-200">
          <AlertCircle size={40} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-400 font-bold">A inteligência artificial está desativada para este processo.</p>
          <p className="text-gray-400 text-xs mt-1">O fluxo seguirá 100% manual e sem sugestões automatizadas.</p>
        </div>
      )}
    </Card>
  );
}

function RBACTab() {
  const { config, updateConfig } = useAppConfig();
  const [selectedGroupId, setSelectedGroupId] = useState<string>(config.grupos[0].id);
  const [isNewGroupModalOpen, setIsNewGroupModalOpen] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');

  const selectedGroup = config.grupos.find(g => g.id === selectedGroupId) || config.grupos[0];

  const addGroup = () => {
    if (!newGroupName) return;
    const newGroup: Group = {
      id: `g${Math.floor(Math.random() * 1000)}`,
      nome: newGroupName,
      setor: 'Geral',
      escopo: 'Global',
      membros: [config.usuarioAtual.id],
      permissoes: {}
    };
    updateConfig({ grupos: [...config.grupos, newGroup] });
    setSelectedGroupId(newGroup.id);
    setIsNewGroupModalOpen(false);
    setNewGroupName('');
  };

  const updateGroup = (updates: Partial<Group>) => {
    updateConfig({
      grupos: config.grupos.map(g => g.id === selectedGroupId ? { ...g, ...updates } : g)
    });
  };

  const updatePermission = (processId: string, permission: keyof Group['permissoes'][string], value: boolean) => {
    const currentPerms = selectedGroup.permissoes[processId] || { solicitar: false, executar: false, aprovar: false, ver: false, verSigiloso: false };
    updateGroup({
      permissoes: {
        ...selectedGroup.permissoes,
        [processId]: { ...currentPerms, [permission]: value }
      }
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-1 space-y-4">
        <h3 className="label-caps opacity-60 px-2 flex items-center justify-between">
          Grupos e Perfis
          <button 
            onClick={() => setIsNewGroupModalOpen(true)}
            className="p-1 hover:bg-gray-100 rounded-md text-orange-500"
          >
            <UserPlus size={14} />
          </button>
        </h3>
        <div className="space-y-1">
          {config.grupos.map(g => (
            <button
              key={g.id}
              onClick={() => setSelectedGroupId(g.id)}
              className={`w-full text-left px-4 py-3 rounded-[12px] font-bold text-[13px] transition-all border ${
                selectedGroupId === g.id 
                  ? 'bg-orange-50 border-orange-200 text-orange-600 shadow-sm' 
                  : 'bg-white border-transparent text-gray-600 hover:bg-gray-50'
              }`}
            >
              {g.nome}
            </button>
          ))}
        </div>

        <Modal isOpen={isNewGroupModalOpen} onClose={() => setIsNewGroupModalOpen(false)} title="Criar Novo Grupo">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Nome do Grupo</label>
              <input 
                type="text" 
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                placeholder="Ex: RH Benefícios..."
                className="w-full bg-gray-50 border border-gray-200 rounded-[12px] px-4 py-3 text-[14px] font-bold outline-none focus:border-orange-500"
              />
            </div>
            <div className="flex gap-3 pt-4">
              <Button variant="ghost" className="flex-1" onClick={() => setIsNewGroupModalOpen(false)}>Cancelar</Button>
              <Button className="flex-1" onClick={addGroup}>Criar Grupo</Button>
            </div>
          </div>
        </Modal>
      </div>

      <div className="lg:col-span-3 space-y-6">
        <div className="bg-white p-8 rounded-[24px] border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight">{selectedGroup.nome}</h2>
              <p className="text-[13px] text-gray-500 font-medium">Setor: {selectedGroup.setor} | Escopo: {selectedGroup.escopo}</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" leftIcon={<Save size={16} />}>Salvar Alterações</Button>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 flex flex-wrap gap-4 border border-gray-100">
            {[
              { id: 'solicitar', label: 'Solicitar', desc: 'pode abrir' },
              { id: 'ver', label: 'Ver', desc: 'pode visualizar' },
              { id: 'aprovar', label: 'Aprovar', desc: 'pode aprovar' },
              { id: 'executar', label: 'Executar', desc: 'pode executar tarefa' },
              { id: 'sigiloso', label: 'Sigiloso', desc: 'vê processos sensíveis' },
            ].map(item => (
              <div key={item.id} className="flex items-center gap-1.5">
                <span className="text-[10px] font-black bg-gray-200 px-1.5 py-0.5 rounded uppercase tracking-tighter">{item.label}</span>
                <span className="text-[11px] text-gray-500 font-medium">{item.desc}</span>
              </div>
            ))}
            <div className="w-full pt-1 border-t border-gray-200 mt-1">
              <p className="text-[11px] text-gray-400 italic">As permissões são herdadas e somadas de todos os grupos em que o usuário está inserido.</p>
            </div>
          </div>
        </div>

        <Card className="overflow-hidden">
          <Table 
            columns={[
              { header: 'PROCESSO', accessor: 'name', render: (val) => <span className="font-bold text-[13px] text-gray-900">{val}</span> },
              { header: 'SOLICITAR', accessor: 'id', render: (_, p) => (
                <div className="flex justify-center">
                  <input 
                    type="checkbox" 
                    checked={!!(selectedGroup.permissoes[p.id]?.solicitar)}
                    onChange={(e) => updatePermission(p.id, 'solicitar', e.target.checked)}
                    className="w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-0 cursor-pointer" 
                  />
                </div>
              )},
              { header: 'VER', accessor: 'id', render: (_, p) => (
                <div className="flex justify-center">
                  <input 
                    type="checkbox" 
                    checked={!!(selectedGroup.permissoes[p.id]?.ver)}
                    onChange={(e) => updatePermission(p.id, 'ver', e.target.checked)}
                    className="w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-0 cursor-pointer" 
                  />
                </div>
              )},
              { header: 'APROVAR', accessor: 'id', render: (_, p) => (
                <div className="flex justify-center">
                  <input 
                    type="checkbox" 
                    checked={!!(selectedGroup.permissoes[p.id]?.aprovar)}
                    onChange={(e) => updatePermission(p.id, 'aprovar', e.target.checked)}
                    className="w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-0 cursor-pointer" 
                  />
                </div>
              )},
              { header: 'EXECUTAR', accessor: 'id', render: (_, p) => (
                <div className="flex justify-center">
                  <input 
                    type="checkbox" 
                    checked={!!(selectedGroup.permissoes[p.id]?.executar)}
                    onChange={(e) => updatePermission(p.id, 'executar', e.target.checked)}
                    className="w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-0 cursor-pointer" 
                  />
                </div>
              )},
              { header: 'SIGILOSO', accessor: 'id', render: (_, p) => (
                <div className="flex justify-center">
                  <input 
                    type="checkbox" 
                    checked={!!(selectedGroup.permissoes[p.id]?.verSigiloso)}
                    onChange={(e) => updatePermission(p.id, 'verSigiloso', e.target.checked)}
                    className="w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-0 cursor-pointer" 
                  />
                </div>
              )},
            ]}
            data={config.processos}
          />
        </Card>
      </div>
    </div>
  );
}

function IntegrationsTab() {
  const connectors = [
    { id: 'whatsapp', name: 'WhatsApp API', provider: 'Meta / Twilio', status: 'Desconectado', icon: <Share2 className="text-green-500" /> },
    { id: 'zapsign', name: 'ZapSign', provider: 'Assinatura Digital', status: 'Conectado', icon: <Edit3 className="text-blue-500" /> },
    { id: 'gupy', name: 'Gupy', provider: 'ATS / Recrutamento', status: 'Desconectado', icon: <Target className="text-orange-500" /> },
    { id: 'google', name: 'Google Workspace', provider: 'Calendar / Drive', status: 'Configurando', icon: <Layout className="text-red-500" /> },
    { id: 'senior', name: 'Senior HCM', provider: 'Folha / Cadastro', status: 'Conectado', icon: <Building2 className="text-sky-500" /> },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {connectors.map(c => (
        <Card key={c.id} className="p-8 space-y-6 hover:shadow-xl transition-all border border-gray-100 group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 transition-transform">
            {c.icon}
          </div>
          <div className="flex items-start justify-between">
            <div className="p-4 bg-gray-50 rounded-2xl group-hover:bg-orange-50 group-hover:text-orange-500 transition-colors">
              {React.cloneElement(c.icon as React.ReactElement, { size: 32 } as any)}
            </div>
            <Badge variant={c.status === 'Conectado' ? 'green' : c.status === 'Configurando' ? 'amber' : 'gray'}>
              {c.status}
            </Badge>
          </div>
          <div>
            <h3 className="text-lg font-black text-gray-900 tracking-tight">{c.name}</h3>
            <p className="text-[13px] text-gray-500 font-medium">{c.provider}</p>
          </div>
          <div className="pt-4 border-t border-gray-50">
            <Button variant="outline" className="w-full justify-between" rightIcon={<ChevronRight size={16} />}>
              Configurar Conector
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}

function HierarchyTab({ sectors }: { sectors: Sector[] }) {
  const [activeSubTab, setActiveSubTab] = useState<'sectors' | 'companies' | 'branches' | 'roles' | 'costCenters'>('sectors');

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {[
          { id: 'sectors', label: 'Setores' },
          { id: 'companies', label: 'Empresas' },
          { id: 'branches', label: 'Filiais' },
          { id: 'roles', label: 'Cargos' },
          { id: 'costCenters', label: 'Centros de Custo' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id as any)}
            className={`px-4 py-2 rounded-[8px] font-bold text-[12px] transition-all ${
              activeSubTab === tab.id 
                ? 'bg-gray-900 text-white shadow-md' 
                : 'bg-white text-gray-500 border border-gray-100 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <Card className="overflow-hidden">
        {activeSubTab === 'sectors' && (
          <>
            <div className="p-8 border-b border-gray-50 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-gray-900 tracking-tight">Setores e Departamentos</h3>
                <p className="text-sm text-gray-500">Estrutura organizacional para filtros e relatórios.</p>
              </div>
              <Button size="sm" leftIcon={<Plus size={14} />}>Novo Setor</Button>
            </div>
            <Table 
              columns={[
                { header: 'NOME DO SETOR', accessor: 'name', render: (val) => <span className="font-bold text-[14px] text-gray-900">{val}</span> },
                { header: 'RESPONSÁVEL', accessor: 'manager', render: (val) => <span className="font-bold text-[14px] text-gray-700">{val}</span> },
                { header: 'FILIAL', accessor: 'branch', render: (val) => <Badge variant="gray">{val}</Badge> },
                { header: '', accessor: 'id', render: () => (
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon"><Edit3 size={16} /></Button>
                    <Button variant="ghost" size="icon" className="hover:text-red-500"><Trash2 size={16} /></Button>
                  </div>
                )}
              ]}
              data={sectors}
            />
          </>
        )}
        {activeSubTab !== 'sectors' && (
          <div className="p-24 text-center space-y-6">
            <div className="w-20 h-20 bg-gray-50 rounded-[28px] flex items-center justify-center mx-auto text-gray-300">
              <Settings className="w-10 h-10" />
            </div>
            <div>
              <p className="text-gray-900 font-black text-xl">Cadastro de {activeSubTab === 'companies' ? 'Empresas' : 'Itens'}</p>
              <p className="text-gray-500 text-[14px] font-medium mt-2 max-w-md mx-auto">Gerencie os registros fundamentais para organizar sua empresa.</p>
            </div>
            <Button size="lg">+ Novo Registro</Button>
          </div>
        )}
      </Card>
    </div>
  );
}
