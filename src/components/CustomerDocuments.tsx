import React, { useState } from 'react';
import { 
  FileText, Upload, Search, Filter, Download, Eye, Trash2, 
  CheckCircle2, AlertCircle, File, Image as ImageIcon, 
  Archive, MoreVertical, Plus, ChevronDown, User, Zap
} from 'lucide-react';
import { motion } from 'motion/react';

interface Document {
  id: string;
  name: string;
  type: 'Fatura de energia' | 'Contrato' | 'RG/CPF' | 'Comprovante endereço' | 'ART' | 'Documento homologação' | 'Nota fiscal' | 'Outro';
  project: string;
  sentAt: string;
  size: string;
  isAiReady?: boolean;
}

const MOCK_DOCS: Document[] = [
  { id: '1', name: 'Conta_Maio_Felipe.pdf', type: 'Fatura de energia', project: 'PRJ-2025-0432', sentAt: 'Há 2h', size: '1.2 MB', isAiReady: true },
  { id: '2', name: 'Contrato_Assinado_Felipe.pdf', type: 'Contrato', project: 'PRJ-2025-0432', sentAt: 'Ontem, 14:20', size: '2.4 MB' },
  { id: '3', name: 'RG_Felipe_Albuquerque.jpg', type: 'RG/CPF', project: 'PRJ-2025-0432', sentAt: '15/05/2025', size: '850 KB' },
  { id: '4', name: 'Comprovante_Residencia.pdf', type: 'Comprovante endereço', project: 'PRJ-2025-0432', sentAt: '15/05/2025', size: '1.1 MB' },
];

export default function CustomerDocuments() {
  const [selectedCustomer, setSelectedCustomer] = useState('Felipe Albuquerque');
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('Todos');

  const filteredDocs = MOCK_DOCS.filter(doc => 
    (filterType === 'Todos' || doc.type === filterType) &&
    doc.name.toLowerCase().includes(search.toLowerCase())
  );

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'Fatura de energia': return <Zap className="w-5 h-5 text-orange-500" />;
      case 'Contrato': return <FileText className="w-5 h-5 text-blue-500" />;
      case 'RG/CPF': return <User className="w-5 h-5 text-purple-500" />;
      default: return <File className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="flex-1 bg-[#F7F7F8] overflow-auto p-8">
      <div className="max-w-[1400px] mx-auto space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Documentos do Cliente</h1>
            <p className="text-gray-500 text-sm mt-1">Repositório de arquivos e contratos por cliente.</p>
          </div>
          <div className="flex gap-4">
            <div className="relative">
              <select 
                value={selectedCustomer}
                onChange={e => setSelectedCustomer(e.target.value)}
                className="bg-white border-none rounded-2xl pl-12 pr-10 py-3 text-sm font-bold shadow-sm focus:ring-2 focus:ring-[#F26522] appearance-none min-w-[250px]"
              >
                <option>Felipe Albuquerque</option>
                <option>João Martins</option>
                <option>Mercado Bom Preço</option>
              </select>
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
            <button className="bg-[#F26522] text-white px-6 py-3 rounded-2xl text-xs font-black shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-all flex items-center gap-2">
              <Plus className="w-4 h-4" /> ANEXAR DOCUMENTO
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
              <h3 className="font-black text-gray-900 tracking-tight mb-4 uppercase text-[10px] tracking-widest text-gray-400">Upload de Arquivos</h3>
              <div className="border-2 border-dashed border-gray-100 rounded-2xl p-8 text-center space-y-4 hover:border-[#F26522] transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-orange-50 transition-colors">
                  <Upload className="w-6 h-6 text-gray-400 group-hover:text-[#F26522]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-700">Arraste ou clique</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">PDF, JPG, PNG até 10MB</p>
                </div>
              </div>
            </div>

            <div className="bg-orange-600 rounded-3xl p-6 text-white shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-black text-sm tracking-tight leading-none uppercase">Leitura de Fatura</h3>
              </div>
              <p className="text-[11px] text-orange-100 leading-relaxed mb-4">
                Ao anexar uma <span className="font-bold text-white uppercase tracking-wider">Fatura de Energia</span>, nossa IA lerá os dados automaticamente para o orçamento.
              </p>
              <button className="w-full bg-white text-[#F26522] py-2.5 rounded-xl text-[10px] font-black hover:bg-orange-50 transition-colors">
                TESTAR AGORA
              </button>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Buscar documento pelo nome..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-[#F26522]"
                  />
                </div>
                <div className="relative">
                  <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select 
                    value={filterType}
                    onChange={e => setFilterType(e.target.value)}
                    className="pl-12 pr-10 py-3 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-[#F26522] appearance-none min-w-[180px]"
                  >
                    <option>Todos</option>
                    <option>Fatura de energia</option>
                    <option>Contrato</option>
                    <option>RG/CPF</option>
                    <option>ART</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                      <th className="px-6 py-4">Arquivo</th>
                      <th className="px-6 py-4">Tipo</th>
                      <th className="px-6 py-4">Projeto</th>
                      <th className="px-6 py-4">Enviado em</th>
                      <th className="px-6 py-4 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredDocs.map((doc) => (
                      <tr key={doc.id} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                              {getFileIcon(doc.type)}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-gray-900 leading-none">{doc.name}</p>
                              <p className="text-[10px] text-gray-400 font-bold mt-1 uppercase tracking-wider">{doc.size}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1 rounded-lg">
                              {doc.type}
                            </span>
                            {doc.isAiReady && (
                              <div className="flex items-center gap-1 text-[#F26522]">
                                <CheckCircle2 className="w-3 h-3" />
                                <span className="text-[8px] font-black uppercase">Pronto p/ IA</span>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-xs font-black text-[#F26522] uppercase tracking-widest">{doc.project}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-xs font-bold text-gray-400">{doc.sentAt}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-[#F26522] transition-colors">
                              <Download className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
