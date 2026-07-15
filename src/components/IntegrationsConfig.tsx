import React from 'react';
import { 
  Zap, MessageSquare, FileText, Globe, ShoppingBag, 
  CreditCard, LogIn, CheckCircle2, Link as LinkIcon, 
  ExternalLink, Settings, AlertCircle, Info, Users
} from 'lucide-react';

interface Integration {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  status: 'Conectado' | 'Desconectado' | 'Erro';
  category: string;
}

const INTEGRATIONS: Integration[] = [
  { id: 'whatsapp', name: 'WhatsApp API', description: 'Envio automático de propostas, avisos de obra e suporte.', icon: <MessageSquare className="w-6 h-6" />, status: 'Conectado', category: 'Comunicação' },
  { id: 'bling', name: 'Bling ERP', description: 'Emissão de Notas Fiscais e sincronização de pedidos de compra.', icon: <FileText className="w-6 h-6" />, status: 'Conectado', category: 'Financeiro' },
  { id: 'asaas', name: 'Asaas Gateway', description: 'Conciliação bancária, boletos e pagamentos via cartão/Pix.', icon: <CreditCard className="w-6 h-6" />, status: 'Erro', category: 'Financeiro' },
  { id: 'google', name: 'Google Workspace', description: 'Login único (SSO), sincronização de agenda e Drive.', icon: <LogIn className="w-6 h-6" />, status: 'Conectado', category: 'Sistema' },
  { id: 'senior', name: 'Senior RH', description: 'Sincronização de folha de pagamento e dados mestres de colaboradores.', icon: <Users className="w-6 h-6" />, status: 'Desconectado', category: 'ERP' },
];

export default function IntegrationsConfig() {
  return (
    <div className="flex-1 bg-[#F7F7F8] overflow-auto p-8">
      <div className="max-w-[1400px] mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Integrações</h1>
            <p className="text-gray-500 text-sm mt-1">Conecte o RH360 ao que a empresa já usa.</p>
          </div>
          <div className="flex gap-4">
            <button className="bg-[#1A1A1A] text-white px-8 py-3 rounded-2xl text-xs font-black hover:bg-gray-800 transition-all flex items-center gap-2 shadow-lg">
              <LinkIcon className="w-4 h-4" /> NOVA INTEGRAÇÃO
            </button>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-orange-600 rounded-[32px] p-8 text-white shadow-xl shadow-orange-500/20 relative overflow-hidden">
          <div className="relative z-10 flex items-center gap-8">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-black mb-1">Filosofia de Ecossistema</h3>
              <p className="text-orange-100 text-sm font-bold opacity-90 max-w-2xl leading-relaxed">
                Nossa premissa é <span className="text-white">integrar, não substituir</span>. O RH360 funciona como o cérebro da sua operação, conectando-se às melhores ferramentas do mercado para evitar retrabalho.
              </p>
            </div>
          </div>
          <Zap className="absolute -right-8 -bottom-8 w-48 h-48 text-white/5 rotate-12" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INTEGRATIONS.map(integration => (
            <div 
              key={integration.id} 
              className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-sm hover:shadow-md transition-all group flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${
                  integration.status === 'Conectado' ? 'bg-orange-50 text-[#F26522]' :
                  integration.status === 'Erro' ? 'bg-red-50 text-red-500' :
                  'bg-gray-50 text-gray-400'
                }`}>
                  {integration.icon}
                </div>
                <div className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 ${
                  integration.status === 'Conectado' ? 'bg-green-50 text-green-600' :
                  integration.status === 'Erro' ? 'bg-red-50 text-red-600' :
                  'bg-gray-100 text-gray-400'
                }`}>
                  {integration.status === 'Conectado' && <CheckCircle2 className="w-3 h-3" />}
                  {integration.status === 'Erro' && <AlertCircle className="w-3 h-3" />}
                  {integration.status}
                </div>
              </div>

              <div className="flex-1">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{integration.category}</p>
                <h4 className="text-lg font-black text-gray-900 tracking-tight mb-2">{integration.name}</h4>
                <p className="text-sm text-gray-500 leading-relaxed font-bold">{integration.description}</p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between">
                <button className="text-xs font-black text-gray-400 uppercase tracking-widest hover:text-gray-600 transition-colors flex items-center gap-2">
                  <Info className="w-4 h-4" /> Detalhes
                </button>
                <button className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  integration.status === 'Conectado'
                    ? 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    : 'bg-[#F26522] text-white shadow-lg shadow-orange-500/10 hover:bg-orange-600'
                }`}>
                  {integration.status === 'Conectado' ? 'Configurar' : 'Conectar Agora'}
                </button>
              </div>
            </div>
          ))}
          
          {/* Add more placeholder */}
          <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-[32px] p-8 flex flex-col items-center justify-center text-center group hover:border-[#F26522] transition-all cursor-pointer">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-300 group-hover:text-[#F26522] transition-all shadow-sm mb-4">
              <LinkIcon className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest group-hover:text-[#F26522] transition-all">Sugerir Integração</h4>
          </div>
        </div>
      </div>
    </div>
  );
}
