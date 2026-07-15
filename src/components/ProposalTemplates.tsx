import React, { useState } from 'react';
import { 
  FileText, Plus, Eye, Copy, Trash2, CheckCircle2, 
  Settings, Layout, ArrowRight, Save, Info,
  Search, Filter, ChevronDown, Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Template {
  id: string;
  name: string;
  public: 'Residencial' | 'Comercial' | 'Industrial' | 'Rural';
  active: boolean;
  isDefault: boolean;
  updatedAt: string;
  previewUrl?: string;
  toggles: {
    showEconomy: boolean;
    showPayback: boolean;
    showBrands: boolean;
  };
}

const INITIAL_TEMPLATES: Template[] = [
  { 
    id: '1', name: 'Residencial Premium 2025', public: 'Residencial', active: true, isDefault: true, updatedAt: '12/06/2025',
    toggles: { showEconomy: true, showPayback: true, showBrands: true }
  },
  { 
    id: '2', name: 'Comercial/Industrial - Fluxo', public: 'Comercial', active: true, isDefault: false, updatedAt: '05/06/2025',
    toggles: { showEconomy: true, showPayback: true, showBrands: false }
  },
  { 
    id: '3', name: 'Rural / Agronegócio', public: 'Rural', active: false, isDefault: false, updatedAt: '01/06/2025',
    toggles: { showEconomy: true, showPayback: false, showBrands: true }
  },
];

export default function ProposalTemplates() {
  const [templates, setTemplates] = useState(INITIAL_TEMPLATES);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  const handleToggle = (templateId: string, field: keyof Template['toggles']) => {
    if (!selectedTemplate) return;
    setSelectedTemplate({
      ...selectedTemplate,
      toggles: { ...selectedTemplate.toggles, [field]: !selectedTemplate.toggles[field] }
    });
  };

  return (
    <div className="flex-1 bg-[#F7F7F8] overflow-auto p-8">
      <div className="max-w-[1400px] mx-auto space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Modelos de Proposta</h1>
            <p className="text-gray-500 text-sm mt-1">Gestão de templates visuais e comerciais para o time de vendas.</p>
          </div>
          <button className="bg-[#F26522] text-white px-6 py-3 rounded-2xl text-xs font-black shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-all flex items-center gap-2">
            <Plus className="w-4 h-4" /> NOVO MODELO
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((tpl) => (
            <motion.div 
              key={tpl.id}
              whileHover={{ y: -4 }}
              className={`bg-white border-2 rounded-[32px] overflow-hidden shadow-sm transition-all group ${
                selectedTemplate?.id === tpl.id ? 'border-[#F26522] ring-4 ring-orange-50' : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              {/* Preview Header */}
              <div className="h-48 bg-[#1A1A1A] p-6 relative overflow-hidden flex flex-col justify-between">
                <div className="flex justify-between items-start relative z-10">
                  <div className="bg-[#F26522] p-2 rounded-lg">
                    <Layout className="w-4 h-4 text-white" />
                  </div>
                  {tpl.active && (
                    <span className="bg-green-500 text-white text-[8px] font-black uppercase px-2 py-1 rounded-md tracking-widest shadow-lg">ATIVO</span>
                  )}
                </div>
                <div className="relative z-10">
                  <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-1">Preview do Template</p>
                  <h3 className="text-lg font-black text-white leading-tight">{tpl.name}</h3>
                </div>
                {/* Abstract Background pattern */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-orange-500/10 rounded-full -ml-16 -mb-16 blur-2xl pointer-events-none" />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-2">
                    <span className="bg-gray-50 text-gray-400 text-[10px] font-black uppercase px-2 py-1 rounded-lg border border-gray-100">
                      {tpl.public}
                    </span>
                    {tpl.isDefault && (
                      <span className="bg-orange-50 text-[#F26522] text-[10px] font-black uppercase px-2 py-1 rounded-lg border border-orange-100">
                        PADRÃO
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase">{tpl.updatedAt}</span>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => setSelectedTemplate(tpl)}
                    className="flex-1 bg-gray-900 text-white py-3 rounded-xl text-[10px] font-black hover:bg-black transition-all flex items-center justify-center gap-2"
                  >
                    <Settings className="w-3 h-3" /> EDITAR
                  </button>
                  <button className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:text-gray-900 transition-colors">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedTemplate && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-gray-200 rounded-[40px] shadow-2xl overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3">
                <div className="lg:col-span-2 p-12 border-r border-gray-100">
                  <div className="flex justify-between items-center mb-12">
                    <div>
                      <h2 className="text-2xl font-black text-gray-900 tracking-tight">Editor de Modelo</h2>
                      <p className="text-gray-500 text-sm mt-1">Configure o que aparece para o cliente final.</p>
                    </div>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setSelectedTemplate(null)}
                        className="px-6 py-3 text-xs font-black text-gray-400 hover:text-gray-600 uppercase tracking-widest"
                      >
                        Cancelar
                      </button>
                      <button className="bg-[#F26522] text-white px-8 py-3 rounded-2xl text-xs font-black shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-all flex items-center gap-2">
                        <Save className="w-4 h-4" /> SALVAR ALTERAÇÕES
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-12">
                    <div className="space-y-8">
                      <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Toggles do Gerador</h4>
                      <div className="space-y-4">
                        {[
                          { key: 'showEconomy', label: 'Mostrar Economia Mensal', desc: 'Exibe o valor economizado por mês na primeira página.' },
                          { key: 'showPayback', label: 'Exibir Payback (Retorno)', desc: 'Calcula automaticamente o tempo de retorno do investimento.' },
                          { key: 'showBrands', label: 'Logos das Marcas', desc: 'Mostra os logos dos fabricantes (Inversor/Módulos).' }
                        ].map(item => (
                          <div 
                            key={item.key}
                            onClick={() => handleToggle(selectedTemplate.id, item.key as any)}
                            className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-all cursor-pointer group"
                          >
                            <div className={`w-6 h-6 rounded-md border-2 transition-all flex items-center justify-center shrink-0 mt-1 ${
                              selectedTemplate.toggles[item.key as keyof Template['toggles']] ? 'bg-[#F26522] border-[#F26522]' : 'border-gray-200 group-hover:border-gray-300'
                            }`}>
                              {selectedTemplate.toggles[item.key as keyof Template['toggles']] && <Check className="w-4 h-4 text-white" />}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-gray-900">{item.label}</p>
                              <p className="text-xs text-gray-400 font-medium leading-relaxed">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-8">
                      <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Textos Padrão</h4>
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Introdução da Empresa</label>
                          <textarea 
                            className="w-full bg-gray-50 border-none rounded-2xl p-4 text-sm font-bold text-gray-700 h-24 focus:ring-2 focus:ring-[#F26522] transition-all resize-none"
                            placeholder="Texto padrão de apresentação..."
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Observações Finais</label>
                          <textarea 
                            className="w-full bg-gray-50 border-none rounded-2xl p-4 text-sm font-bold text-gray-700 h-24 focus:ring-2 focus:ring-[#F26522] transition-all resize-none"
                            placeholder="Garantias, prazos de entrega..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-12">
                  <div className="flex items-center gap-2 mb-6">
                    <Info className="w-4 h-4 text-[#F26522]" />
                    <h3 className="font-black text-xs text-gray-400 uppercase tracking-widest">Dica de Conversão</h3>
                  </div>
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 space-y-4">
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Modelos <span className="text-[#F26522] font-black italic">Residenciais</span> têm <span className="font-black">22% mais conversão</span> quando a Economia Mensal está em destaque na primeira página.
                    </p>
                    <div className="h-px bg-gray-50" />
                    <p className="text-xs text-gray-400">
                      Evite textos muito longos na introdução. O cliente solar decide nos primeiros 15 segundos da leitura.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
