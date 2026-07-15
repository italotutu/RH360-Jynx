import React, { useState } from 'react';
import { 
  Plus, Settings, Eye, XCircle, AlertCircle, TrendingDown,
  Target, DollarSign, Activity, Search, Filter, Trash2
} from 'lucide-react';
import Modal from './Modal';

export default function LossReasons() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const kpis = [
    { label: 'Total Perdido (Nº)', value: '15', icon: <Target className="w-5 h-5 text-gray-400" /> },
    { label: 'Valor Perdido (R$)', value: 'R$ 512.400', icon: <DollarSign className="w-5 h-5 text-red-500" /> },
    { label: 'Principal Motivo', value: 'Preço', icon: <AlertCircle className="w-5 h-5" /> },
    { label: 'Taxa de Perda', value: '18,4%', icon: <Activity className="w-5 h-5" /> },
  ];

  const lossData = [
    { customer: 'Sacolão do Povo', value: 'R$ 45.000', seller: 'Ana Paula Lima', step: 'Em negociação', reason: 'Preço', date: 'Há 2 dias' },
    { customer: 'Posto Estrela', value: 'R$ 132.000', seller: 'Ricardo Gomes', step: 'Proposta enviada', reason: 'Concorrência', date: 'Hoje' },
    { customer: 'Sítio Novo Horizonte', value: 'R$ 28.500', seller: 'Bruno Silveira', step: 'Qualificação', reason: 'Desistiu do investimento', date: 'Há 5 dias' },
    { customer: 'Padaria Central', value: 'R$ 15.200', seller: 'Ana Paula Lima', step: 'Em contato', reason: 'Sem retorno do cliente', date: 'Há 1 semana' },
  ];

  return (
    <div className="flex-1 overflow-auto bg-[#F7F7F8] p-8">
      <div className="max-w-[1400px] mx-auto space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Motivos de Perda</h1>
            <p className="text-gray-500 text-sm mt-1 font-medium">Análise qualitativa das oportunidades não fechadas.</p>
          </div>
          <div className="flex gap-3">
             <button 
               onClick={() => setIsModalOpen(true)}
               className="bg-white border border-gray-200 text-gray-700 font-black py-2.5 px-6 rounded-xl text-xs flex items-center gap-2 hover:bg-gray-50 transition-all shadow-sm uppercase tracking-widest"
             >
               <Settings className="w-4 h-4" /> Configurar Motivos
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {kpis.map((kpi, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{kpi.label}</span>
                <div className="text-gray-400">{kpi.icon}</div>
              </div>
              <h3 className="text-2xl font-black text-gray-900">{kpi.value}</h3>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-[32px] overflow-hidden shadow-sm">
              <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
                <h3 className="font-black text-gray-900 text-sm uppercase tracking-widest">Oportunidades Perdidas</h3>
                <div className="flex items-center gap-2">
                   <div className="relative">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                     <input 
                       type="text" 
                       placeholder="Buscar..."
                       className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-xs w-48 focus:ring-2 focus:ring-red-600/20 outline-none"
                     />
                   </div>
                </div>
              </div>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    <th className="px-6 py-4">Cliente</th>
                    <th className="px-6 py-4">Valor</th>
                    <th className="px-6 py-4">Etapa Final</th>
                    <th className="px-6 py-4">Motivo</th>
                    <th className="px-6 py-4">Data</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {lossData.map((item, i) => (
                    <tr key={i} className="hover:bg-red-50/30 transition-colors">
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-gray-900">{item.customer}</p>
                        <p className="text-[10px] text-gray-400 font-medium">{item.seller}</p>
                      </td>
                      <td className="px-6 py-4 font-black text-gray-700">{item.value}</td>
                      <td className="px-6 py-4 text-xs font-bold text-gray-500">{item.step}</td>
                      <td className="px-6 py-4">
                        <span className="text-red-600 font-black text-xs">{item.reason}</span>
                      </td>
                      <td className="px-6 py-4 text-[10px] font-bold text-gray-400">{item.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
              <h3 className="font-black text-gray-900 tracking-tight mb-4 flex items-center gap-2 uppercase text-xs">
                <Settings className="w-4 h-4 text-[#F26522]" /> Gerenciar Motivos
              </h3>
              <div className="space-y-2">
                {['Preço alto', 'Prazo de instalação', 'Concorrência', 'Desistência', 'Sem Retorno', 'Financiamento Negado'].map((m, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl group hover:bg-orange-50 transition-colors">
                    <span className="text-xs font-bold text-gray-700">{m}</span>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="text-gray-400 hover:text-[#F26522] transition-colors"><Eye className="w-4 h-4" /></button>
                      <button className="text-gray-400 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="w-full mt-4 py-3 border-2 border-dashed border-gray-200 rounded-xl text-[10px] font-black text-gray-400 hover:border-[#F26522] hover:text-[#F26522] transition-all uppercase tracking-widest"
                >
                  + ADICIONAR MOTIVO
                </button>
              </div>
            </div>

            <div className="bg-[#1A1A1A] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#F26522] blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <h4 className="font-black text-[10px] uppercase mb-4 flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-red-500" /> Insight de Perda
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed mb-4">
                A perda por <span className="font-bold text-white uppercase">Preço</span> aumentou <span className="text-red-400 font-bold">12%</span> este mês.
              </p>
              <p className="text-[11px] text-gray-400 leading-relaxed italic">
                "Recomendamos revisar as margens para kits residenciais entre 4kWp e 8kWp, onde a concorrência está mais agressiva."
              </p>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Gerenciar Motivos de Perda"
        size="md"
        footer={
          <button 
            onClick={() => setIsModalOpen(false)}
            className="px-6 py-3 rounded-2xl font-bold bg-[#F26522] text-white hover:bg-[#d9561a] transition-all shadow-lg"
          >
            Salvar Alterações
          </button>
        }
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Novo Motivo</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Ex: Localização geográfica"
                className="flex-1 p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#F26522]/20"
              />
              <button className="bg-white border border-gray-200 p-3 rounded-xl text-gray-400 hover:text-[#F26522] transition-colors">
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Motivos Cadastrados</label>
            <div className="space-y-2">
              {['Preço alto', 'Prazo de instalação', 'Concorrência'].map((m, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm font-bold text-gray-700">{m}</span>
                  <button className="text-gray-300 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
