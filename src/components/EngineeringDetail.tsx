import React, { useState } from 'react';
import { 
  Zap, FileText, TrendingUp, ShieldCheck, HardHat, 
  Settings, CheckCircle2, AlertCircle, Upload, Save,
  ArrowRight, DollarSign, Activity, Info, BarChart2,
  Package, Layout, MapPin, Building2, ChevronDown, Users, Search, Filter, ArrowUpRight, Plus, Eye
} from 'lucide-react';
import { Project } from '../types';
import { Button } from './ui/Button';
import { Card, Table } from './ui/CardAndTable';
import { Badge } from './ui/Badge';
import { PageHeader } from './ui/FormAndHeader';

interface EngineeringDetailProps {
  project?: Project;
  onNavigate: (view: string) => void;
}

export default function EngineeringDetail({ project, onNavigate }: EngineeringDetailProps) {
  const [data, setData] = useState({
    modules: 15,
    powerModule: 550,
    inverter: '8kW GoodWe',
    strings: 2,
    roofType: 'Cerâmico',
    hsp: 5.2,
    efficiency: 0.85
  });

  const totalPower = (data.modules * data.powerModule) / 1000;
  const estimatedGeneration = totalPower * data.hsp * 30 * data.efficiency;
  const consumption = 680; // kWh/mês
  const generationPerformance = (estimatedGeneration / consumption) * 100;

  const ROI = {
    investment: 'R$ 31.250,00',
    monthlyEconomy: 'R$ 640,00',
    paybackMonths: 48,
    economy25Years: 'R$ 412.000,00'
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <PageHeader 
        title={project?.customer || 'Dimensionamento Técnico'} 
        subtitle={`Engenharia & ROI para ${project?.id || 'PRJ-2025-0432'}`}
        actions={
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => onNavigate('projects')}>Descartar</Button>
            <Button leftIcon={<CheckCircle2 size={16} />} onClick={() => onNavigate('homologation')}>Aprovar Engenharia</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card title="Dados da Conta de Energia">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-2">
                <div className="aspect-[3/4] bg-gray-50 border-2 border-dashed border-gray-100 rounded-[20px] flex flex-col items-center justify-center p-6 text-center group hover:border-[var(--color-brand-primary)] transition-all cursor-pointer">
                  <FileText className="w-10 h-10 text-gray-300 group-hover:text-[var(--color-brand-primary)] transition-colors mb-4" />
                  <p className="text-[11px] font-bold text-gray-400 group-hover:text-gray-600">fatura_energia_maio.pdf</p>
                  <button className="mt-4 text-[10px] font-black text-[var(--color-brand-primary)] uppercase tracking-widest">Visualizar</button>
                </div>
                <div className="md:col-span-2 grid grid-cols-2 gap-6">
                   <DataField label="Concessionária" value="Neoenergia Brasília" icon={<Building2 size={14} />} />
                   <DataField label="Consumo Médio" value="680 kWh/mês" icon={<Zap size={14} />} />
                   <DataField label="Tipo de Ligação" value="Trifásico" icon={<Activity size={14} />} />
                   <DataField label="Cidade / UF" value="Brasília / DF" icon={<MapPin size={14} />} />
                </div>
             </div>
          </Card>

          <Card title="Dimensionamento do Sistema">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-2">
                <div className="space-y-6">
                   <InputField 
                     label="Qtd. Módulos" 
                     value={data.modules} 
                     onChange={(val: string) => setData({...data, modules: parseInt(val)})} 
                     type="number"
                   />
                   <InputField 
                     label="Potência Módulo (W)" 
                     value={data.powerModule} 
                     onChange={(val: string) => setData({...data, powerModule: parseInt(val)})} 
                     type="number"
                   />
                </div>
                <div className="space-y-6">
                   <InputField label="Inversor Principal" value={data.inverter} onChange={(val: string) => setData({...data, inverter: val})} />
                   <InputField label="HSP (Irradiação)" value={data.hsp} onChange={(val: string) => setData({...data, hsp: parseFloat(val)})} type="number" step="0.1" />
                </div>
                <div className="bg-gray-900 rounded-[24px] p-6 text-white flex flex-col justify-between">
                   <div>
                     <p className="label-caps opacity-40 mb-4">GERAÇÃO ESTIMADA</p>
                     <div className="flex items-baseline gap-2">
                       <h2 className="text-3xl font-bold tabular-nums">{Math.round(estimatedGeneration)}</h2>
                       <span className="text-[12px] font-bold text-gray-500 uppercase tracking-widest">kWh/mês</span>
                     </div>
                     <div className="mt-4 flex items-center gap-2">
                       <Badge variant={generationPerformance < 90 ? 'red' : 'green'} size="sm">
                         {generationPerformance < 90 ? 'Subdimensionado' : 'Ideal'}
                       </Badge>
                       <span className="text-[11px] font-bold text-gray-500">{Math.round(generationPerformance)}% do consumo</span>
                     </div>
                   </div>
                   {generationPerformance < 90 && (
                     <div className="mt-6 flex items-start gap-2 bg-red-500/10 p-3 rounded-[12px] border border-red-500/20">
                       <AlertCircle size={14} className="text-red-500 shrink-0 mt-0.5" />
                       <p className="text-[10px] text-red-200/80 leading-relaxed font-bold uppercase tracking-tight">
                         Considere adicionar mais módulos para atingir a meta de consumo.
                       </p>
                     </div>
                   )}
                </div>
             </div>
          </Card>
        </div>

        <div className="space-y-8">
           <Card title="Retorno (ROI)">
              <div className="space-y-6">
                 <div>
                   <p className="label-caps opacity-60">INVESTIMENTO</p>
                   <p className="text-xl font-bold text-gray-900 tabular-nums">{ROI.investment}</p>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                   <div className="bg-green-50 p-4 rounded-[16px] border border-green-100">
                     <p className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-1">Econ. Mensal</p>
                     <p className="text-[15px] font-bold text-green-700 tabular-nums">{ROI.monthlyEconomy}</p>
                   </div>
                   <div className="bg-gray-50 p-4 rounded-[16px] border border-gray-100">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Payback</p>
                     <p className="text-[15px] font-bold text-gray-900 tabular-nums">{ROI.paybackMonths} meses</p>
                   </div>
                 </div>
                 <div className="bg-[var(--color-brand-primary)] rounded-[20px] p-6 text-white shadow-lg shadow-orange-100">
                    <p className="label-caps opacity-40 mb-1">ECONOMIA EM 25 ANOS</p>
                    <p className="text-2xl font-bold tabular-nums">{ROI.economy25Years}</p>
                 </div>
              </div>
           </Card>

           <Card className="bg-gray-50 border-gray-100" title="Validação do Kit">
              <div className="space-y-4">
                 <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-[10px] bg-white flex items-center justify-center text-[var(--color-brand-primary)] border border-gray-100">
                      <Package size={16} />
                    </div>
                    <div>
                       <p className="text-[13px] font-bold text-gray-900">{data.inverter}</p>
                       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{data.modules}x Módulos 550W</p>
                    </div>
                 </div>
                 <div className="p-3 bg-green-50 rounded-[12px] border border-green-100 flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-green-600" />
                    <span className="text-[11px] font-bold text-green-700 uppercase tracking-tight">Kit validado em estoque</span>
                 </div>
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
}

function DataField({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="p-4 bg-gray-50 rounded-[16px] border border-gray-100">
      <div className="flex items-center gap-2 mb-1 text-gray-400">
        {icon}
        <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
      </div>
      <p className="text-[13px] font-bold text-gray-900">{value}</p>
    </div>
  );
}

function InputField({ label, value, onChange, type = 'text', step }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</label>
      <input 
        type={type}
        step={step}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full bg-gray-50 border border-gray-100 rounded-[12px] px-4 py-2.5 text-[13px] font-bold text-gray-900 focus:ring-2 focus:ring-[var(--color-brand-primary)] outline-none transition-all"
      />
    </div>
  );
}
