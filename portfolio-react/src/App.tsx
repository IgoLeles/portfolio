import { HashRouter, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Projetos from './pages/Projetos';
import ProjetoOsfAcademy from './pages/ProjetoOsfAcademy';
import ProjetoBalf360 from './pages/ProjetoBalf360';
import ProjetoBuscadorCep from './pages/ProjetoBuscadorCep';
import ProjetoQaBuscadorCep from './pages/ProjetoQaBuscadorCep';
import ProjetoCalculadora from './pages/ProjetoCalculadora';
import ProjetoDashboardFinanceiro from './pages/ProjetoDashboardFinanceiro';
import ProjetoQaDashboardFinanceiro from './pages/ProjetoQaDashboardFinanceiro';
import ProjetoDevSecOpsChecklist from './pages/ProjetoDevSecOpsChecklist';
import ProjetoListaTarefas from './pages/ProjetoListaTarefas';
import ProjetoQaListaTarefas from './pages/ProjetoQaListaTarefas';
import ProjetoMiniEcommerce from './pages/ProjetoMiniEcommerce';
import ProjetoQaMiniEcommerce from './pages/ProjetoQaMiniEcommerce';
import ProjetoPoliticaSenhas from './pages/ProjetoPoliticaSenhas';
import ProjetoClassificacaoRisco from './pages/ProjetoClassificacaoRisco';
import ProjetoSecurityHeaders from './pages/ProjetoSecurityHeaders';
import ProjetoSalesforcePortfolioApp from './pages/ProjetoSalesforcePortfolioApp';
import ProjetoSalvadorAbas from './pages/ProjetoSalvadorAbas';
import Contato from './pages/Contato';
import NaoEncontrada from './pages/NaoEncontrada';

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="app-shell">
        <div className="bg-orbs" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <Header />
        <main className="page-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/projetos" element={<Projetos />} />
            <Route path="/projetos/osf-academy" element={<ProjetoOsfAcademy />} />
            <Route path="/projetos/balf360" element={<ProjetoBalf360 />} />
            <Route path="/projetos/buscador-de-cep" element={<ProjetoBuscadorCep />} />
            <Route path="/projetos/qa-buscador-de-cep" element={<ProjetoQaBuscadorCep />} />
            <Route path="/projetos/calculadora" element={<ProjetoCalculadora />} />
            <Route path="/projetos/dashboard-financeiro" element={<ProjetoDashboardFinanceiro />} />
            <Route path="/projetos/qa-dashboard-financeiro" element={<ProjetoQaDashboardFinanceiro />} />
            <Route path="/projetos/devsecops-checklist" element={<ProjetoDevSecOpsChecklist />} />
            <Route path="/projetos/lista-de-tarefas" element={<ProjetoListaTarefas />} />
            <Route path="/projetos/qa-lista-de-tarefas" element={<ProjetoQaListaTarefas />} />
            <Route path="/projetos/mini-ecommerce" element={<ProjetoMiniEcommerce />} />
            <Route path="/projetos/qa-mini-ecommerce" element={<ProjetoQaMiniEcommerce />} />
            <Route path="/projetos/politica-de-senhas" element={<ProjetoPoliticaSenhas />} />
            <Route path="/projetos/classificacao-de-risco" element={<ProjetoClassificacaoRisco />} />
            <Route path="/projetos/security-headers" element={<ProjetoSecurityHeaders />} />
            <Route path="/projetos/salesforce-portfolio-app" element={<ProjetoSalesforcePortfolioApp />} />
            <Route path="/projetos/salvador-de-abas" element={<ProjetoSalvadorAbas />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}
