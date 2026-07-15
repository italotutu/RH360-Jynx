/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { INITIAL_PROJECTS, INITIAL_EMPLOYEES, INITIAL_PURCHASES } from './data';
import { Project, Employee, PurchaseOrder } from './types';
import Login from './components/Login';
import PortalExternal, { PortalExternalLogin } from './components/PortalExternal';
import Dashboard from './components/Dashboard';
import Crm from './components/Crm';
import Customers from './components/Customers';
import CustomerProfile from './components/CustomerProfile';
import Budget from './components/Budget';
import BudgetProducts from './components/BudgetProducts';
import BudgetMargins from './components/BudgetMargins';
import BudgetProposal from './components/BudgetProposal';
import Projects from './components/Projects';
import ProjectDetail from './components/ProjectDetail';
import EngineeringModule from './components/EngineeringModule';
import EngineeringDetail from './components/EngineeringDetail';
import HomologationModule from './components/HomologationModule';
import WorkModule from './components/WorkModule';
import FinancialModule from './components/FinancialModule';
import MaintenanceModule from './components/MaintenanceModule';
import AdminModule from './components/AdminModule';
import AiModule from './components/AiModule';
import IntegrationsModule from './components/IntegrationsModule';
import AnalyticsModule from './components/AnalyticsModule';
import AppShell from './components/AppShell';
import PurchasingModule from './components/PurchasingModule';
import PortalModule from './components/PortalModule';
import ProposalsModule from './components/ProposalsModule';
import QuickSignup from './components/QuickSignup';
import CustomerDocuments from './components/CustomerDocuments';
import ProposalTemplates from './components/ProposalTemplates';
import CompanyConfig from './components/CompanyConfig';
import UsersConfig from './components/UsersConfig';
import DiscountConfig from './components/DiscountConfig';
import TablesConfig from './components/TablesConfig';
import IntegrationsConfig from './components/IntegrationsConfig';
import StockModule from './components/StockModule';
import CommercialActivities from './components/CommercialActivities';
import LossReasons from './components/LossReasons';
import RHRequests from './components/RHRequests';
import IntranetModule from './components/IntranetModule';
import ReportsModule from './components/ReportsModule';
import TaskCenterModule from './components/TaskCenterModule';
import EmployeesModule from './components/EmployeesModule';
import Profile360Module from './components/Profile360Module';

import ModuleView from './components/ModuleView';
import * as MockData from './mockData';
import { CheckCircle2 } from 'lucide-react';
import { AppConfigProvider, useAppConfig } from './contexts/AppConfigContext';

function AppContent() {
  const { config, updateConfig } = useAppConfig();
  const currentView = config.activeView;

  const handleNavigate = (view: string, id?: string) => {
    if (view === 'new-opportunity') {
      updateConfig({ isNewRequestModalOpen: true });
      return;
    }

    if (id) {
      if (view === 'profile-360') {
        updateConfig({ selectedEmployeeId: id, activeView: 'profile-360' });
        return;
      }
    }
    
    updateConfig({ activeView: view });
  };

  if (currentView === 'login') {
    return <Login onLogin={() => handleNavigate('intranet')} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard onNavigate={handleNavigate} />;
      case 'crm': return <Crm onBack={() => handleNavigate('dashboard')} onNavigate={handleNavigate} projects={[]} />;
      case 'customers': return <Customers onNavigate={handleNavigate} employees={config.colaboradores} />;
      case 'customer-profile': return <CustomerProfile onNavigate={handleNavigate} employees={config.colaboradores} />;
      case 'budget': return <Budget onBack={() => handleNavigate('dashboard')} onNavigate={handleNavigate} />;
      case 'proposals': return <ProposalsModule onNavigate={handleNavigate} />;
      case 'projects': return <Projects onNavigate={handleNavigate} projects={[]} />;
      case 'engineering': return <EngineeringModule onNavigate={handleNavigate} projects={[]} />;
      case 'homologation': return <HomologationModule onNavigate={handleNavigate} projects={[]} />;
      case 'purchasing': return <PurchasingModule onNavigate={handleNavigate} projects={[]} setProjects={() => {}} purchases={[]} setPurchases={() => {}} />;
      case 'work': return <WorkModule onNavigate={handleNavigate} projects={[]} purchases={[]} />;
      case 'financial':
      case 'financial-revenue':
      case 'financial-costs':
      case 'financial-margins':
      case 'financial-commissions':
      case 'financial-payable':
        return <FinancialModule onNavigate={handleNavigate} projects={[]} purchases={[]} view={currentView} />;
      case 'maintenance':
      case 'maintenance-contracts':
      case 'maintenance-tickets':
      case 'maintenance-warranties':
      case 'maintenance-preventive':
        return <MaintenanceModule onNavigate={handleNavigate} projects={[]} view={currentView} />;
      case 'portal':
      case 'portal-tracking':
      case 'portal-docs':
      case 'portal-tickets':
        return <PortalModule onNavigate={handleNavigate} view={currentView} projects={[]} />;
      case 'admin': return <AdminModule onNavigate={handleNavigate} view={currentView} />;
      case 'admin-company': return <AdminModule onNavigate={handleNavigate} view="admin-company" />;
      case 'admin-users': return <AdminModule onNavigate={handleNavigate} view="admin-users" />;
      case 'admin-discounts': return <AdminModule onNavigate={handleNavigate} view="admin-discounts" />;
      case 'admin-tables': return <AdminModule onNavigate={handleNavigate} view="admin-tables" />;
      case 'hr-processes': return <RHRequests initialTab="hub" />;
      case 'reports': return <ReportsModule />;
      case 'intranet': return <IntranetModule onNavigate={handleNavigate} />;
      case 'tasks': return <TaskCenterModule />;
      case 'hr-proc-1': 
      case 'hr-proc-2': 
      case 'hr-proc-3': 
      case 'hr-proc-4': 
      case 'hr-proc-5': 
      case 'hr-proc-6': 
      case 'hr-proc-7': 
      case 'hr-proc-8': 
      case 'hr-proc-9': 
      case 'hr-proc-10': 
      case 'hr-proc-11': 
      case 'hr-proc-12': 
      case 'hr-proc-13': 
      case 'hr-proc-14': 
      case 'hr-proc-15': 
        return <RHRequests initialTab="hub" initialProcessId={currentView.split('-').pop()} />;
      case 'requests': return <RHRequests initialTab="mine" />;
      case 'approvals': return <RHRequests initialTab="approvals" />;
      case 'employees': return <EmployeesModule onNavigate={handleNavigate} />;
      case 'profile-360': return <Profile360Module employeeId={config.selectedEmployeeId || undefined} />;
      case 'integrations-config': return <IntegrationsConfig />;
      case 'stock': return <StockModule />;
      case 'ai':
      case 'ai-invoice':
      case 'ai-access':
      case 'ai-nf':
      case 'ai-review':
        return <AiModule onNavigate={handleNavigate} view={currentView} />;
      case 'integrations':
      case 'integrations-whatsapp':
      case 'integrations-esign':
      case 'integrations-inverters':
      case 'integrations-distributors':
      case 'integrations-logs':
        return <IntegrationsModule onNavigate={handleNavigate} view={currentView} />;

      default: return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <AppShell 
      currentView={currentView} 
      onNavigate={handleNavigate}
    >
      {renderView()}
    </AppShell>
  );
}

export default function App() {
  return (
    <AppConfigProvider>
      <AppContent />
    </AppConfigProvider>
  );
}
