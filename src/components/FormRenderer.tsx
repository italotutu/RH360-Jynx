import React, { useState, useEffect, useRef } from 'react';
import { FormField, ProcessDefinition } from '../types';
import { Button } from './ui/Button';
import { 
  FileText, Plus, Trash2, Calendar, DollarSign, Percent, 
  Clock, User, Hash, Search, List, ChevronDown, Check,
  X
} from 'lucide-react';
import { EmployeeZoom } from './EmployeeZoom';

interface FormRendererProps {
  definition: ProcessDefinition;
  initialData?: Record<string, any>;
  onSubmit: (data: Record<string, any>) => void;
  onCancel: () => void;
  onDataChange?: (data: Record<string, any>) => void;
  onValidityChange?: (isValid: boolean) => void;
  readOnly?: boolean;
}

export function FormRenderer({ 
  definition, 
  initialData = {}, 
  onSubmit, 
  onCancel,
  onDataChange,
  onValidityChange,
  readOnly = false 
}: FormRendererProps) {
  const [formData, setFormData] = useState<Record<string, any>>({ ...initialData });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isFirstRender, setIsFirstRender] = useState(true);
  const firstErrorRef = useRef<HTMLDivElement>(null);

  // Sync with initialData if it changes
  useEffect(() => {
    setFormData(prev => {
      // Only update if it's actually different to avoid infinite loops with onDataChange
      const next = { ...prev, ...initialData };
      if (JSON.stringify(prev) !== JSON.stringify(next)) {
        return next;
      }
      return prev;
    });
  }, [initialData]);

  // Notify parent of changes and validity
  useEffect(() => {
    if (onDataChange) {
      onDataChange(formData);
    }
    
    // Auto-validate for validity change notification
    const currentStep = definition.steps[0];
    const fields = currentStep.fields;
    let isValid = true;
    fields.forEach(field => {
      if (field.condition && !field.condition(formData)) return;
      const value = formData[field.name];
      if (field.required && (value === undefined || value === null || value === '')) {
        isValid = false;
      }
    });
    if (onValidityChange) onValidityChange(isValid);
    
  }, [formData]);

  // Handle calculations
  useEffect(() => {
    const currentStep = definition.steps[0];
    const fields = currentStep.fields;
    let hasChanged = false;
    const newData = { ...formData };

    fields.forEach(field => {
      if (field.origin === 'K' && field.calculate) {
        const newValue = field.calculate(newData);
        if (JSON.stringify(newData[field.name]) !== JSON.stringify(newValue)) {
          newData[field.name] = newValue;
          hasChanged = true;
        }
      }
    });

    if (hasChanged) {
      setFormData(newData);
    }
  }, [formData, definition.steps]);

  const handleChange = (name: string, value: any) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const currentStep = definition.steps[0];
    const fields = currentStep.fields;
    const newErrors: Record<string, string> = {};
    let firstErrorField: string | null = null;

    fields.forEach(field => {
      if (field.condition && !field.condition(formData)) return;
      
      const value = formData[field.name];
      if (field.required && (value === undefined || value === null || value === '')) {
        newErrors[field.name] = 'Campo obrigatório';
        if (!firstErrorField) firstErrorField = field.name;
      }
      if (field.validation && value !== undefined) {
        const error = field.validation(value, formData);
        if (error) {
          newErrors[field.name] = error;
          if (!firstErrorField) firstErrorField = field.name;
        }
      }
    });

    setErrors(newErrors);

    if (firstErrorField) {
      const element = document.getElementById(`field-${firstErrorField}`);
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      (element?.querySelector('input, select, textarea') as HTMLElement)?.focus();
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const renderField = (field: FormField) => {
    // Check condition
    if (field.condition && !field.condition(formData)) return null;

    const isReadOnlyField = readOnly || field.origin === 'F' || field.origin === 'K';
    const rawValue = formData[field.name];
    let value = rawValue;
    if (value === undefined || value === null) {
      if (field.type === 'checklist' || field.type === 'dependent-list') {
        value = [];
      } else if (field.type === 'boolean') {
        value = false;
      } else {
        value = '';
      }
    }
    const error = errors[field.name];

    const gridClass = field.gridCols === 3 ? 'col-span-1 md:col-span-3' : field.gridCols === 2 ? 'col-span-1 md:col-span-2' : 'col-span-1';

    const Label = () => (
      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5 ml-1">
        {field.label} {field.required && <span className="text-red-500">*</span>}
        {field.origin === 'F' && <Badge variant="blue">FONTE</Badge>}
        {field.origin === 'K' && <Badge variant="purple">CALC</Badge>}
      </label>
    );

    const ErrorMsg = () => error ? (
      <p className="text-[10px] font-bold text-red-500 mt-1 ml-1 animate-in fade-in slide-in-from-top-1">
        {error}
      </p>
    ) : null;

    const inputBaseClass = `w-full bg-white border ${error ? 'border-red-500' : 'border-gray-200'} rounded-[12px] px-4 py-2.5 text-[13px] font-bold text-gray-900 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all`;
    const readOnlyClass = field.origin === 'F' ? 'bg-blue-50/30 border-blue-100 text-blue-900' : field.origin === 'K' ? 'bg-purple-50/30 border-purple-100 text-purple-900 font-black' : 'bg-gray-50 text-gray-500 cursor-not-allowed';

    switch (field.type) {
      case 'zoom':
        return (
          <div key={field.name} id={`field-${field.name}`} className="col-span-1 md:col-span-3 space-y-3">
            <Label />
            {!value ? (
              <EmployeeZoom 
                onSelect={(emp) => {
                  handleChange(field.name, emp.name);
                  // Auto-fill other fields if they exist in definition and are FONTE
                  const currentStep = definition.steps[0];
                  const updates: Record<string, any> = {};
                  currentStep.fields.forEach(f => {
                    if (f.name.toLowerCase() === 'matricula') updates[f.name] = emp.registration;
                    if (f.name.toLowerCase() === 'cargo' || f.name.toLowerCase() === 'cargoatual') updates[f.name] = emp.role;
                    if (f.name.toLowerCase() === 'setor') updates[f.name] = emp.department;
                    if (f.name.toLowerCase() === 'filial') updates[f.name] = emp.branch;
                    if (f.name.toLowerCase() === 'centrocusto' || f.name.toLowerCase() === 'centrocustoatual') updates[f.name] = emp.costCenter;
                    if (f.name.toLowerCase() === 'gestor') updates[f.name] = emp.manager;
                    if (f.name.toLowerCase() === 'unidade' || f.name.toLowerCase() === 'unidadeatual') updates[f.name] = emp.company;
                  });
                  setFormData(prev => ({ ...prev, [field.name]: emp.name, ...updates }));
                }} 
                label=""
                placeholder={field.placeholder || "Buscar colaborador..."}
              />
            ) : (
              <div className="flex items-center justify-between p-4 bg-orange-50 border border-orange-100 rounded-[12px]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-black text-[10px]">
                    {String(value).charAt(0)}
                  </div>
                  <div>
                    <p className="text-[13px] font-black text-gray-900">{value}</p>
                    <p className="text-[10px] text-orange-600 font-bold uppercase tracking-wider">Selecionado</p>
                  </div>
                </div>
                {!isReadOnlyField && (
                  <button 
                    onClick={() => handleChange(field.name, '')}
                    className="p-1.5 hover:bg-orange-100 rounded-full text-orange-400 transition-colors"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            )}
            <ErrorMsg />
          </div>
        );

      case 'text':
      case 'number':
      case 'date':
        return (
          <div key={field.name} id={`field-${field.name}`} className={gridClass}>
            <Label />
            <div className="relative group">
              <input
                type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
                value={value !== null && value !== undefined ? String(value) : ''}
                onChange={(e) => handleChange(field.name, field.type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value)}
                disabled={isReadOnlyField}
                placeholder={field.placeholder}
                className={`${inputBaseClass} ${isReadOnlyField ? readOnlyClass : 'group-hover:border-gray-300'}`}
              />
              {field.type === 'date' && !isReadOnlyField && <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />}
            </div>
            <ErrorMsg />
          </div>
        );

      case 'currency':
        return (
          <div key={field.name} id={`field-${field.name}`} className={gridClass}>
            <Label />
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-[13px]">
                R$
              </div>
              <input
                type="number"
                value={value !== null && value !== undefined ? String(value) : ''}
                onChange={(e) => handleChange(field.name, e.target.value === '' ? '' : Number(e.target.value))}
                disabled={isReadOnlyField}
                className={`${inputBaseClass} pl-10 ${isReadOnlyField ? readOnlyClass : 'group-hover:border-gray-300'}`}
              />
            </div>
            <ErrorMsg />
          </div>
        );

      case 'select':
        return (
          <div key={field.name} id={`field-${field.name}`} className={gridClass}>
            <Label />
            <div className="relative group">
              <select
                value={value !== null && value !== undefined ? String(value) : ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
                disabled={isReadOnlyField}
                className={`${inputBaseClass} appearance-none pr-10 ${isReadOnlyField ? readOnlyClass : 'group-hover:border-gray-300'}`}
              >
                <option value="">Selecione...</option>
                {field.options?.map(opt => (
                  <option key={typeof opt === 'string' ? opt : opt.value} value={typeof opt === 'string' ? opt : opt.value}>
                    {typeof opt === 'string' ? opt : opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
            </div>
            <ErrorMsg />
          </div>
        );

      case 'textarea':
        return (
          <div key={field.name} id={`field-${field.name}`} className="col-span-1 md:col-span-3">
            <Label />
            <textarea
              value={value !== null && value !== undefined ? String(value) : ''}
              onChange={(e) => handleChange(field.name, e.target.value)}
              disabled={isReadOnlyField}
              rows={3}
              placeholder={field.placeholder}
              className={`${inputBaseClass} resize-none ${isReadOnlyField ? readOnlyClass : 'hover:border-gray-300'}`}
            />
            <ErrorMsg />
          </div>
        );

      case 'boolean':
        return (
          <div key={field.name} id={`field-${field.name}`} className="flex items-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => !isReadOnlyField && handleChange(field.name, !value)}
              className={`w-10 h-5 rounded-full transition-all relative ${value ? 'bg-orange-500' : 'bg-gray-200'} ${isReadOnlyField ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${value ? 'left-6' : 'left-1'}`} />
            </button>
            <span className="text-[12px] font-black text-gray-700 uppercase tracking-widest">{field.label}</span>
          </div>
        );

      case 'file':
        return (
          <div key={field.name} id={`field-${field.name}`} className="col-span-1 md:col-span-3">
            <Label />
            <div className="border-2 border-dashed border-gray-100 rounded-[20px] p-8 text-center bg-gray-50/50 hover:bg-gray-50 hover:border-orange-200 transition-all cursor-pointer group">
              <div className="w-12 h-12 bg-white rounded-[16px] flex items-center justify-center mx-auto mb-3 shadow-sm group-hover:scale-110 transition-transform text-gray-400 group-hover:text-orange-500">
                <Plus size={24} />
              </div>
              <p className="text-[12px] font-black text-gray-900">Clique ou arraste o arquivo</p>
              <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider">PDF, PNG ou JPG (máx 10MB)</p>
            </div>
            <ErrorMsg />
          </div>
        );

      case 'checklist':
        return (
          <div key={field.name} id={`field-${field.name}`} className="col-span-1 md:col-span-3 space-y-3">
            <Label />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {field.options?.map((opt: any) => {
                const optLabel = typeof opt === 'string' ? opt : opt.label;
                const isChecked = (value || []).includes(optLabel);
                return (
                  <button
                    key={optLabel}
                    type="button"
                    disabled={readOnly}
                    onClick={() => {
                      const current = value || [];
                      const next = isChecked ? current.filter((i: any) => i !== optLabel) : [...current, optLabel];
                      handleChange(field.name, next);
                    }}
                    className={`flex items-center gap-3 p-3 rounded-[12px] border text-left transition-all ${isChecked ? 'bg-orange-50 border-orange-200 ring-2 ring-orange-500/10' : 'bg-white border-gray-100 hover:border-gray-200'}`}
                  >
                    <div className={`w-5 h-5 rounded-[6px] border flex items-center justify-center transition-all ${isChecked ? 'bg-orange-500 border-orange-500' : 'bg-gray-50 border-gray-200'}`}>
                      {isChecked && <Check size={14} className="text-white" />}
                    </div>
                    <span className={`text-[12px] font-bold ${isChecked ? 'text-orange-700' : 'text-gray-600'}`}>{optLabel}</span>
                  </button>
                );
              })}
            </div>
            <ErrorMsg />
          </div>
        );

      case 'dependent-list':
        return (
          <div key={field.name} id={`field-${field.name}`} className="col-span-1 md:col-span-3 space-y-4">
            <div className="flex items-center justify-between">
              <Label />
              {!readOnly && (
                <Button variant="outline" size="sm" leftIcon={<Plus size={14} />} onClick={() => {
                  const current = value || [];
                  handleChange(field.name, [...current, { name: '', birthDate: '', relationship: '', action: 'inclusao' }]);
                }}>
                  Adicionar Dependente
                </Button>
              )}
            </div>
            <div className="space-y-3">
              {(value || []).map((dep: any, idx: number) => (
                <div key={idx} className="bg-white p-4 rounded-[16px] border border-gray-100 grid grid-cols-1 md:grid-cols-4 gap-4 items-end shadow-sm">
                   <div className="col-span-1">
                      <label className="block text-[10px] font-black text-gray-300 uppercase mb-1">Nome</label>
                      <input 
                        type="text" 
                        value={dep.name ?? ''} 
                        onChange={(e) => {
                          const next = [...value];
                          next[idx].name = e.target.value;
                          handleChange(field.name, next);
                        }}
                        className="w-full border-b border-gray-100 text-[13px] font-bold outline-none py-1 focus:border-orange-500 transition-colors" 
                      />
                   </div>
                   <div className="col-span-1">
                      <label className="block text-[10px] font-black text-gray-300 uppercase mb-1">Parentesco</label>
                      <select 
                        value={dep.relationship ?? ''} 
                        onChange={(e) => {
                          const next = [...value];
                          next[idx].relationship = e.target.value;
                          handleChange(field.name, next);
                        }}
                        className="w-full border-b border-gray-100 text-[13px] font-bold outline-none py-1 focus:border-orange-500 transition-colors"
                      >
                         <option value="">Selecione...</option>
                         <option>Filho(a)</option>
                         <option>Cônjuge</option>
                         <option>Pai/Mãe</option>
                      </select>
                   </div>
                   <div className="col-span-1">
                      <label className="block text-[10px] font-black text-gray-300 uppercase mb-1">Ação</label>
                      <select 
                        value={dep.action ?? ''} 
                        onChange={(e) => {
                          const next = [...value];
                          next[idx].action = e.target.value;
                          handleChange(field.name, next);
                        }}
                        className={`w-full border-b border-gray-100 text-[11px] font-black uppercase outline-none py-1 ${dep.action === 'exclusao' ? 'text-red-500' : 'text-green-500'}`}
                      >
                         <option value="inclusao">Inclusão</option>
                         <option value="alteracao">Alteração</option>
                         <option value="exclusao">Exclusão</option>
                      </select>
                   </div>
                   <div className="flex justify-end">
                      <button 
                        onClick={() => {
                          const next = value.filter((_: any, i: number) => i !== idx);
                          handleChange(field.name, next);
                        }}
                        className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                   </div>
                </div>
              ))}
              {(value || []).length === 0 && (
                <div className="py-8 text-center bg-gray-50/30 rounded-[16px] border border-dashed border-gray-200">
                   <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Nenhum registro adicionado</p>
                </div>
              )}
            </div>
            <ErrorMsg />
          </div>
        );

      case 'radio':
        return (
          <div key={field.name} id={`field-${field.name}`} className={gridClass}>
            <Label />
            <div className="flex flex-wrap gap-3 mt-1">
              {field.options?.map((opt: any) => {
                const optLabel = typeof opt === 'string' ? opt : opt.label;
                const isSelected = value === optLabel;
                return (
                  <button
                    key={optLabel}
                    type="button"
                    disabled={readOnly}
                    onClick={() => handleChange(field.name, optLabel)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-[12px] border transition-all ${isSelected ? 'bg-orange-50 border-orange-500 text-orange-700 ring-2 ring-orange-500/10' : 'bg-white border-gray-100 text-gray-600 hover:border-gray-200'}`}
                  >
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-orange-500' : 'border-gray-300'}`}>
                      {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />}
                    </div>
                    <span className="text-[12px] font-bold">{optLabel}</span>
                  </button>
                );
              })}
            </div>
            <ErrorMsg />
          </div>
        );

      default:
        return null;
    }
  };

  // Group fields by section
  const fields = definition.steps[0].fields;
  const hasSections = fields.some(f => f.section);

  const renderFields = () => {
    if (!hasSections) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-8">
          {fields.map(renderField)}
        </div>
      );
    }

    const sections = Array.from(new Set(fields.map(f => f.section || 'Geral')));
    
    return (
      <div className="space-y-8">
        {sections.map(section => {
          const sectionFields = fields.filter(f => (f.section || 'Geral') === section);
          const visibleFields = sectionFields.filter(f => !f.condition || f.condition(formData));
          
          if (visibleFields.length === 0) return null;

          return (
            <div key={section} className="bg-white border border-gray-100 rounded-[20px] overflow-hidden shadow-sm">
              <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100">
                <h3 className="text-[13px] font-black text-gray-900 uppercase tracking-widest">{section}</h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-8">
                  {sectionFields.map(renderField)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <form id="rh-request-form" onSubmit={handleSubmit} className="space-y-10">
      {renderFields()}
    </form>
  );
}

function Badge({ children, variant = 'gray', className = '' }: { children: React.ReactNode, variant?: 'gray' | 'blue' | 'purple', className?: string }) {
  const variants = {
    gray: 'bg-gray-100 text-gray-600',
    blue: 'bg-blue-50 text-blue-600 border border-blue-100',
    purple: 'bg-purple-50 text-purple-600 border border-purple-100',
  };

  return (
    <span className={`inline-flex items-center px-1.5 py-0.5 rounded-[4px] text-[8px] font-black uppercase tracking-wider ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
