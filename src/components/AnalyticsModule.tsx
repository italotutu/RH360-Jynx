import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, Legend
} from 'recharts';
import { 
  TrendingUp, Users, DollarSign, Target, Award, Share2, 
  Layers, Clock, CheckCircle2, AlertCircle, Calendar, Filter, 
  Download, ChevronDown, ArrowUpRight, ArrowDownRight, Zap, MoreHorizontal, Eye, Activity
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';

interface AnalyticsModuleProps {
  onNavigate: (view: string) => void;
  view: string;
}

export default function AnalyticsModule({ onNavigate, view }: AnalyticsModuleProps) {
  const getTitle = () => {
    switch (view) {
      case 'reports-sales': return 'Relatório de Vendas';
      case 'reports-prod': return 'Produtividade';
      case 'reports-sellers': return 'Top Vendedores';
      case 'reports-channels': return 'Top Canais';
      case 'reports-conversion': return 'Conversão por Etapa';
      case 'reports-margins': return 'Margem por Período';
      case 'reports-status': return 'Projetos por Status';
      case 'exec-indicators': return 'Indicadores Executivos';
      case 'sales-funnel-analytic': return 'Funil de Vendas (Analítico)';
      default: return 'Relatórios';
    }
  };

  const renderContent = () => {
    switch (view) {
      case 'reports-sales': return <SalesReport />;
      case 'exec-indicators': return <ExecutiveDashboard />;
      default: return <SalesReport />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title={getTitle()} 
        subtitle="Dados consolidados do período de 01/01/2026 a 31/05/2026."
        actions={
          <div className="flex gap-3">
            <Button variant="outline" leftIcon={<Calendar className="w-4 h-4" />}>Filtro: 2026</Button>
            <Button leftIcon={<Download className="w-4 h-4" />}>Exportar PDF</Button>
          </div>
        }
      />

      {renderContent()}
    </div>
  );
}

function SalesReport() {
  const data = [
    { name: 'Jan', sales: 312500, proposals: 45 },
    { name: 'Fev', sales: 428750, proposals: 52 },
    { name: 'Mar', sales: 380000, proposals: 61 },
    { name: 'Abr', sales: 510000, proposals: 70 },
    { name: 'Mai', sales: 428750, proposals: 82 },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard label="Faturamento Total" value="R$ 2.06M" change="+12.5%" trend="up" />
        <MetricCard label="Propostas Enviadas" value="310" change="+8.2%" trend="up" />
        <MetricCard label="Taxa de Fechamento" value="24,8%" change="+1.2%" trend="up" />
        <MetricCard label="Ticket Médio" value="R$ 31.2k" change="-2.1%" trend="down" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title="Evolução de Vendas (R$)">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F26522" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#F26522" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Area type="monotone" dataKey="sales" stroke="#F26522" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Propostas Enviadas por Mês">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="proposals" fill="#1e1e24" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card title="Performance por Colaborador">
        <Table 
          columns={[
            { header: 'COLABORADOR', accessor: 'name', render: (val) => <span className="font-bold text-[13px] text-[var(--color-brand-primary)]">{val}</span> },
            { header: 'VENDAS', accessor: 'sales', render: (val) => <span className="text-[13px] font-bold text-gray-900 tabular-nums">{val}</span> },
            { header: 'PROPOSTAS', accessor: 'props', render: (val) => <span className="text-[13px] font-medium text-gray-600 tabular-nums">{val}</span> },
            { header: 'CONVERSÃO', accessor: 'conv', render: (val) => <Badge variant="green">{val}</Badge> },
            { header: 'TICKET MÉDIO', accessor: 'ticket', render: (val) => <span className="text-[13px] font-bold text-gray-700 tabular-nums">{val}</span> },
          ]}
          data={[
            { name: 'Ana Paula Lima', sales: 'R$ 312.500', props: 45, conv: '28,8%', ticket: 'R$ 31.250' },
            { name: 'Ricardo Silva', sales: 'R$ 245.800', props: 40, conv: '22,5%', ticket: 'R$ 30.725' },
            { name: 'Juliana Costa', sales: 'R$ 210.400', props: 38, conv: '21,0%', ticket: 'R$ 30.500' },
          ]}
        />
      </Card>
    </div>
  );
}

function ExecutiveDashboard() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card title="Insights da IA" className="bg-gray-900 text-white border-gray-800">
           <div className="space-y-4">
              <div className="flex items-center gap-2 text-orange-400">
                <Zap size={18} fill="currentColor" />
                <span className="text-[12px] font-bold uppercase tracking-widest">Resumo Estratégico</span>
              </div>
              <p className="text-[13px] text-gray-300 leading-relaxed">
                O faturamento de Maio superou a meta em <span className="text-white font-bold">24%</span>. 
                A margem real está <span className="text-white font-bold">0.7%</span> abaixo da prevista devido ao aumento nos custos de logística. 
                Recomendamos otimizar as rotas de instalação para reduzir o desvio no próximo trimestre.
              </p>
           </div>
        </Card>
        
        <Card title="Origem dos Leads">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={[
                  { name: 'WhatsApp', value: 42 },
                  { name: 'Indicação', value: 28 },
                  { name: 'Site', value: 30 },
                ]}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {[ '#F26522', '#1e1e24', '#e2e8f0'].map((color, index) => (
                  <Cell key={`cell-${index}`} fill={color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Metas do Trimestre">
           <div className="space-y-6">
              {[
                { label: 'Faturamento', current: 85, target: 100 },
                { label: 'Novos Leads', current: 62, target: 100 },
                { label: 'Projetos Concluídos', current: 92, target: 100 },
              ].map((meta, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[12px] font-bold text-gray-700">{meta.label}</span>
                    <span className="text-[12px] font-bold text-gray-900">{meta.current}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--color-brand-primary)]" style={{ width: `${meta.current}%` }} />
                  </div>
                </div>
              ))}
           </div>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({ label, value, change, trend }: { label: string; value: string; change: string; trend: 'up' | 'down' }) {
  return (
    <Card className="p-6">
      <p className="label-caps opacity-60 mb-1">{label}</p>
      <h3 className="text-2xl font-bold text-gray-900 tabular-nums">{value}</h3>
      <div className={`flex items-center gap-1 mt-2 ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
        {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        <span className="text-[12px] font-bold">{change}</span>
        <span className="text-[10px] text-gray-400 font-bold uppercase ml-1">vs mês ant.</span>
      </div>
    </Card>
  );
}
