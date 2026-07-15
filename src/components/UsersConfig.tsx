import React, { useState } from 'react';
import { 
  Users, UserPlus, Search, Shield, MoreHorizontal, CheckCircle2, 
  XCircle, Settings, Mail, Filter, ChevronDown, Lock, ShieldAlert
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';

export default function UsersConfig() {
  const [activeTab, setActiveTab] = useState<'users' | 'permissions'>('users');
  const [selectedProfile, setSelectedProfile] = useState('Vendedor');

  const users = [
    { id: '1', nome: 'Mariana Souza', email: 'mariana@rh360.com', perfil: 'Gestor', foto: 'https://i.pravatar.cc/150?u=mariana', ativo: true },
    { id: '2', nome: 'Ana Paula Lima', email: 'ana.paula@rh360.com', perfil: 'Vendedor', foto: 'https://i.pravatar.cc/150?u=ana', ativo: true },
    { id: '3', nome: 'Roberto Silva', email: 'roberto.eng@rh360.com', perfil: 'Engenheiro', foto: 'https://i.pravatar.cc/150?u=roberto', ativo: true },
    { id: '4', nome: 'Claudio Ferreira', email: 'claudio.compras@rh360.com', perfil: 'Comprador', foto: 'https://i.pravatar.cc/150?u=claudio', ativo: true },
  ];

  const profiles = ['Gestor', 'Vendedor', 'Engenheiro', 'Homologação', 'Comprador', 'Financeiro'];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title="Controle de Acessos" 
        subtitle="Gerencie usuários, perfis e a matriz de permissões do ecossistema RH360."
        actions={
          <div className="flex gap-3">
             <div className="bg-white border border-gray-200 rounded-[14px] p-1 flex shadow-sm">
                <button 
                  onClick={() => setActiveTab('users')}
                  className={`px-6 py-2 rounded-[10px] text-[11px] font-black transition-all uppercase tracking-widest ${activeTab === 'users' ? 'bg-[var(--color-brand-primary)] text-white shadow-md' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  USUÁRIOS
                </button>
                <button 
                  onClick={() => setActiveTab('permissions')}
                  className={`px-6 py-2 rounded-[10px] text-[11px] font-black transition-all uppercase tracking-widest ${activeTab === 'permissions' ? 'bg-[var(--color-brand-primary)] text-white shadow-md' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  MATRIZ
                </button>
             </div>
             {activeTab === 'users' && <Button leftIcon={<UserPlus size={16} />}>Novo Usuário</Button>}
          </div>
        }
      />

      {activeTab === 'users' ? (
        <div className="space-y-6">
           <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Buscar usuários por nome ou e-mail..." className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-[12px] text-[13px] font-medium outline-none focus:ring-1 focus:ring-[var(--color-brand-primary)]" />
              </div>
              <Button variant="outline" leftIcon={<Filter size={16} />}>Filtros</Button>
           </div>

           <Card className="overflow-hidden">
              <Table 
                columns={[
                  { header: 'USUÁRIO', accessor: 'nome', render: (val, row: any) => (
                    <div className="flex items-center gap-3">
                       <img src={row.foto} className="w-10 h-10 rounded-[12px] border border-gray-100 object-cover" alt="Avatar" />
                       <div>
                          <p className="text-[13px] font-bold text-gray-900">{val}</p>
                          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{row.email}</p>
                       </div>
                    </div>
                  )},
                  { header: 'PERFIL', accessor: 'perfil', render: (val) => (
                    <Badge variant={val === 'Gestor' ? 'purple' : 'orange'}>{val}</Badge>
                  )},
                  { header: 'STATUS', accessor: 'ativo', render: (val) => (
                    <div className="flex items-center gap-2">
                       {val ? (
                         <span className="flex items-center gap-1.5 text-[10px] font-black text-green-600 uppercase tracking-widest">
                           <CheckCircle2 size={12} /> ATIVO
                         </span>
                       ) : (
                         <span className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                           <XCircle size={12} /> INATIVO
                         </span>
                       )}
                    </div>
                  )},
                  { header: '', accessor: 'actions', render: () => (
                    <div className="flex justify-end gap-1">
                       <Button variant="ghost" size="icon"><Settings size={14} /></Button>
                       <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-50"><XCircle size={14} /></Button>
                    </div>
                  )}
                ]}
                data={users}
              />
           </Card>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
           <div className="space-y-4">
              <p className="label-caps opacity-40 px-2">SELECIONAR PERFIL</p>
              <Card className="p-2 space-y-1">
                 {profiles.map(p => (
                   <button 
                     key={p}
                     onClick={() => setSelectedProfile(p)}
                     className={`w-full text-left p-4 rounded-[12px] text-[13px] font-bold transition-all flex items-center justify-between group ${
                       selectedProfile === p 
                         ? 'bg-[var(--color-brand-primary)] text-white shadow-md' 
                         : 'text-gray-500 hover:bg-gray-50'
                     }`}
                   >
                     {p}
                     {selectedProfile === p ? <Shield size={14} /> : <ChevronDown size={14} className="opacity-0 group-hover:opacity-100" />}
                   </button>
                 ))}
              </Card>
           </div>

           <div className="lg:col-span-3 space-y-6">
              <Card className="p-8" title={`Permissões: ${selectedProfile}`}>
                 <div className="space-y-4 mt-6">
                    {[
                      { id: 'dashboard', label: 'Painel de Controle' },
                      { id: 'crm', label: 'CRM / Funil' },
                      { id: 'projects', label: 'Projetos' },
                      { id: 'engineering', label: 'Engenharia' },
                      { id: 'financial', label: 'Financeiro' },
                    ].map(module => (
                      <div key={module.id} className="flex items-center justify-between p-5 bg-gray-50 rounded-[16px] border border-gray-100">
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white rounded-[12px] flex items-center justify-center text-gray-400 shadow-sm border border-gray-100">
                               <Lock size={16} />
                            </div>
                            <span className="text-[13px] font-bold text-gray-900">{module.label}</span>
                         </div>
                         <div className="flex gap-2">
                            {['VER', 'EDITAR', 'EXCLUIR'].map(perm => (
                              <button key={perm} className="px-4 py-2 bg-white border border-gray-100 rounded-[10px] text-[9px] font-black uppercase tracking-widest text-gray-400 hover:text-[var(--color-brand-primary)] hover:border-[var(--color-brand-primary)] transition-all">
                                {perm}
                              </button>
                            ))}
                         </div>
                      </div>
                    ))}
                 </div>
                 <div className="mt-8 pt-8 border-t border-gray-100 flex justify-end gap-3">
                    <Button variant="outline" size="sm">Restaurar Padrão</Button>
                    <Button size="sm">Salvar Permissões</Button>
                 </div>
              </Card>
           </div>
        </div>
      )}
    </div>
  );
}
