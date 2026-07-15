import React, { useState } from 'react';
import { 
  Building2, Users, Percent, Database, Zap, FileSignature, 
  Plus, Eye, MoreHorizontal, CheckCircle2, AlertCircle, 
  Upload, X, Search, Shield, Save, Settings, ChevronRight, Filter
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';
import { Avatar, Modal } from './ui/Misc';
import RHSettings from './RHSettings';
import { useAppConfig } from '../contexts/AppConfigContext';

interface AdminModuleProps {
  onNavigate: (view: string) => void;
  activeModules?: string[];
  onToggleModule?: (id: string) => void;
  view?: string;
}

export default function AdminModule({ onNavigate, activeModules, onToggleModule, view = 'admin-company' }: AdminModuleProps) {
  const renderContent = () => {
    switch(view) {
      case 'admin-users': return <UsersConfigView />;
      case 'admin-discounts': return <DiscountsConfigView />;
      case 'admin-tables': return <TablesConfigView />;
      case 'admin-plans': return <PlansConfigView activeModules={activeModules} onToggleModule={onToggleModule} />;
      case 'admin-templates': return <TemplatesConfigView />;
      case 'admin-company':
      case 'admin':
      default: return <RHSettings />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {renderContent()}
    </div>
  );
}

function UsersConfigView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMatrixOpen, setIsMatrixOpen] = useState(false);

  return (
    <div className="space-y-8">
      <PageHeader 
        title="Usuários e Permissões"
        subtitle="Gerencie os acessos ao sistema e os perfis de cada colaborador."
        actions={
          <div className="flex gap-3">
            <Button variant="outline" leftIcon={<Shield className="w-4 h-4" />} onClick={() => setIsMatrixOpen(true)}>
              Matriz de Permissões
            </Button>
            <Button leftIcon={<Plus className="w-4 h-4" />} onClick={() => setIsModalOpen(true)}>
              Novo Usuário
            </Button>
          </div>
        }
      />

      <Card className="overflow-hidden">
        <div className="p-6 border-b border-[var(--color-brand-border)] flex items-center justify-between">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Buscar usuário..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
            />
          </div>
          <Button variant="ghost" size="sm" leftIcon={<Filter className="w-4 h-4" />}>
            Filtrar
          </Button>
        </div>
        <Table 
          columns={[
            { header: 'NOME', accessor: 'name', render: (val) => (
              <div className="flex items-center gap-3">
                <Avatar name={val} size="xs" />
                <span className="font-bold text-[13px] text-gray-900">{val}</span>
              </div>
            )},
            { header: 'E-MAIL', accessor: 'email', render: (val) => <span className="text-[13px] font-medium text-gray-600">{val}</span> },
            { header: 'PERFIL', accessor: 'role', render: (val) => <Badge variant="gray">{val}</Badge> },
            { header: 'UNIDADE', accessor: 'unit', render: (val) => <span className="text-[13px] font-medium text-gray-500">{val}</span> },
            { header: 'STATUS', accessor: 'status', render: (val, row: any) => (
              <div>
                <Badge variant="green">{val}</Badge>
                <p className="text-[11px] text-gray-400 mt-1 font-bold">{row.last}</p>
              </div>
            )},
            { header: '', accessor: 'actions', render: () => (
              <div className="flex items-center justify-end gap-1">
                <Button variant="ghost" size="icon">
                  <Eye className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            )}
          ]}
          data={[
            { name: 'Ana Paula Lima', email: 'ana.lima@rh360.com.br', role: 'Administrador', unit: 'Matriz', status: 'Ativo', last: 'Hoje, 11:20' },
            { name: 'Ricardo Silva', email: 'ricardo.s@rh360.com.br', role: 'Gestor', unit: 'Matriz', status: 'Ativo', last: 'Ontem, 16:45' },
            { name: 'Juliana Costa', email: 'juliana.c@rh360.com.br', role: 'Analista', unit: 'Filial', status: 'Ativo', last: 'Hoje, 09:15' },
          ]}
        />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Novo Usuário">
        <div className="space-y-6 p-2">
          <div className="space-y-1.5">
            <label className="label-caps opacity-60">Nome</label>
            <input type="text" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none focus:ring-2 focus:ring-orange-500/20" />
          </div>
          <div className="space-y-1.5">
            <label className="label-caps opacity-60">E-mail</label>
            <input type="email" className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none focus:ring-2 focus:ring-orange-500/20" />
          </div>
          <div className="space-y-1.5">
            <label className="label-caps opacity-60">Perfil</label>
            <select className="w-full p-2.5 bg-gray-50 border border-[var(--color-brand-border)] rounded-[8px] text-[13px] outline-none focus:ring-2 focus:ring-orange-500/20 font-bold">
              <option>Administrador</option>
              <option>Gestor</option>
              <option>Colaborador</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-[var(--color-brand-border)]">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button onClick={() => setIsModalOpen(false)}>Salvar Usuário</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={isMatrixOpen} onClose={() => setIsMatrixOpen(false)} title="Matriz de Permissões">
        <div className="space-y-6 p-2">
          <p className="text-[13px] text-gray-500 font-medium">Configure o nível de acesso para cada perfil do sistema.</p>
          <Table 
            columns={[
              { header: 'PERFIL / MÓDULO', accessor: 'module', render: (val) => <span className="font-bold text-[13px] text-gray-900">{val}</span> },
              { header: 'VER', accessor: 'read', render: (val) => <div className="flex justify-center"><CheckCircle2 className={`w-4 h-4 ${val ? 'text-green-500' : 'text-gray-200'}`} /></div> },
              { header: 'CRIAR', accessor: 'create', render: (val) => <div className="flex justify-center"><CheckCircle2 className={`w-4 h-4 ${val ? 'text-green-500' : 'text-gray-200'}`} /></div> },
              { header: 'EDITAR', accessor: 'update', render: (val) => <div className="flex justify-center"><CheckCircle2 className={`w-4 h-4 ${val ? 'text-green-500' : 'text-gray-200'}`} /></div> },
              { header: 'EXCLUIR', accessor: 'delete', render: (val) => <div className="flex justify-center"><CheckCircle2 className={`w-4 h-4 ${val ? 'text-green-500' : 'text-gray-200'}`} /></div> },
            ]}
            data={[
              { module: 'Gestor > Colaboradores', read: true, create: true, update: true, delete: false },
              { module: 'Gestor > Solicitações', read: true, create: true, update: true, delete: true },
              { module: 'Colaborador > Minhas Solicitações', read: true, create: true, update: false, delete: false },
            ]}
          />
        </div>
      </Modal>
    </div>
  );
}

function DiscountsConfigView() {
  return (
    <div className="space-y-8">
      <PageHeader title="Alçadas de Aprovação" subtitle="Configure os limites de aprovação para solicitações financeiras e administrativas." />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title="Limites de Aprovação">
          <div className="space-y-3">
            {[
              { role: 'Gestor I', limit: 'Até R$ 5.000,00' },
              { role: 'Gestor II', limit: 'Até R$ 25.000,00' },
              { role: 'Diretoria', limit: 'Sem limite' },
            ].map((i, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 border border-[var(--color-brand-border)] rounded-[12px]">
                <span className="font-bold text-[13px] text-gray-900">{i.role}</span>
                <span className="font-bold text-[13px] text-[var(--color-brand-primary)]">{i.limit}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Regras Críticas" icon={<AlertCircle size={18} className="text-amber-500" />}>
          <div className="space-y-4">
            <div className="p-4 bg-amber-50 border border-amber-100 rounded-[12px] flex items-start gap-3">
              <Zap className="w-5 h-5 text-amber-600 mt-0.5" />
              <div>
                <p className="text-[13px] font-bold text-amber-900">Aprovação Dupla Habilitada</p>
                <p className="text-[12px] text-amber-700 mt-0.5">Solicitações de desligamento acima do orçamento exigem aprovação de dois diretores.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function TablesConfigView() {
  const [activeTab, setActiveTab] = useState('Estrutura');
  const tabs = ['Estrutura', 'Centros de Custo', 'Cargos', 'Motivos'];

  return (
    <div className="space-y-8">
      <PageHeader 
        title="Tabelas do Sistema"
        subtitle="Gerencie os cadastros base da organização."
        actions={
          <div className="flex gap-3">
            <Button variant="outline" leftIcon={<Upload className="w-4 h-4" />}>Importar</Button>
            <Button leftIcon={<Plus className="w-4 h-4" />}>Novo Registro</Button>
          </div>
        }
      />

      <div className="flex gap-2 p-1 bg-gray-100/50 rounded-[12px] w-fit border border-[var(--color-brand-border)]">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2.5 rounded-[8px] font-bold text-[13px] transition-all ${
              activeTab === tab 
                ? 'bg-white text-[var(--color-brand-primary)] shadow-sm' 
                : 'text-gray-500 hover:bg-white/50 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <Card className="overflow-hidden">
        <Table 
          columns={[
            { header: 'DESCRIÇÃO', accessor: 'name', render: (val) => <span className="font-bold text-[13px] text-gray-900">{val}</span> },
            { header: 'CÓDIGO', accessor: 'code', render: (val) => <Badge variant="gray">{val}</Badge> },
            { header: 'STATUS', accessor: 'status', render: (val) => <Badge variant="green">{val}</Badge> },
            { header: '', accessor: 'actions', render: () => (
              <div className="flex justify-end">
                <Button variant="ghost" size="icon"><MoreHorizontal size={16} /></Button>
              </div>
            )}
          ]}
          data={[
            { name: 'Recursos Humanos', code: 'RH-01', status: 'Ativo' },
            { name: 'Tecnologia da Informação', code: 'TI-01', status: 'Ativo' },
            { name: 'Financeiro', code: 'FIN-01', status: 'Ativo' },
          ]}
        />
      </Card>
    </div>
  );
}

function PlansConfigView({ activeModules, onToggleModule }: any) {
  const modules = [
    { id: 'dashboard', label: 'Painel Geral', type: 'core' },
    { id: 'requests', label: 'Processos & Solicitações', type: 'core' },
    { id: 'employees', label: 'Gestão de Colaboradores', type: 'core' },
    { id: 'financial', label: 'Folha & Financeiro', type: 'core' },
    { id: 'ai', label: 'IA & Automação', type: 'addon' },
    { id: 'reports', label: 'Business Intelligence', type: 'addon' },
    { id: 'integrations', label: 'API & Integrações', type: 'addon' },
    { id: 'admin', label: 'Configurações de Admin', type: 'core' },
  ];

  return (
    <div className="space-y-8">
      <PageHeader title="Módulos & Licenças" subtitle="Gerencie as funcionalidades ativas na sua instância do RH360." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map(mod => (
          <Card key={mod.id} className="p-6 flex items-center justify-between group hover:border-[var(--color-brand-primary)] transition-all">
             <div>
               <h3 className="font-bold text-[15px] text-gray-900">{mod.label}</h3>
               <p className="label-caps opacity-60 mt-1">{mod.type === 'core' ? 'Módulo Base' : 'Extensão'}</p>
             </div>
             {mod.type === 'core' ? (
               <Badge variant="blue">ATIVO</Badge>
             ) : (
               <div className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${activeModules.includes(mod.id) ? 'bg-[var(--color-brand-primary)]' : 'bg-gray-200'}`}
                    onClick={() => onToggleModule(mod.id)}>
                 <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${activeModules.includes(mod.id) ? 'right-1' : 'left-1'}`}></div>
               </div>
             )}
          </Card>
        ))}
      </div>
    </div>
  );
}

function TemplatesConfigView() {
  return (
    <div className="space-y-8">
      <PageHeader title="Templates de Documentos" subtitle="Gerencie os modelos de documentos e comunicações oficiais." />
      <Card className="p-20 text-center flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
          <FileSignature className="w-8 h-8 text-gray-200" />
        </div>
        <div>
          <h4 className="text-lg font-bold text-gray-900">Em Breve</h4>
          <p className="text-[var(--color-brand-text-secondary)] font-medium">Editor visual de templates para contratos e formulários.</p>
        </div>
      </Card>
    </div>
  );
}
