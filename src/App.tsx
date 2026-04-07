import { useState } from 'react';
import './App.css';

function App() {
  const [abaAtiva, setAbaAtiva] = useState('inicio');
  const [pda, setPda] = useState({ percepcao: '', decisao: '', acao: '' });
  const [status, setStatus] = useState(false);

  const executarAlinhamento = () => {
    if(pda.percepcao && pda.decisao && pda.acao) {
      setStatus(true);
    } else {
      alert("Para identificar o ponto de estagnação, preencha os 3 pilares do PDA.");
    }
  };

  const renderConteudo = () => {
    switch (abaAtiva) {
      case 'pda':
        return (
          <div className="card-vidro">
            <h2 className="chamada">Frequência de Alinhamento</h2>
            <div className="input-group">
              <label>1. PERCEPÇÃO (O que identifiquei agora?)</label>
              <textarea 
                placeholder="Identifique o início de regressão..." 
                value={pda.percepcao}
                onChange={(e) => setPda({...pda, percepcao: e.target.value})}
              />
              <label>2. DECISÃO (Nova Permissão)</label>
              <textarea 
                placeholder="Eu me dou permissão para..." 
                value={pda.decisao}
                onChange={(e) => setPda({...pda, decisao: e.target.value})}
              />
              <label>3. AÇÃO (Rompimento)</label>
              <textarea 
                placeholder="Qual ação rompe a estagnação agora?" 
                value={pda.acao}
                onChange={(e) => setPda({...pda, acao: e.target.value})}
              />
            </div>
            <button className="btn-conectar" onClick={executarAlinhamento}>
              ATIVAR FREQUÊNCIA
            </button>
            {status && (
              <div className="status-container">
                <h3 className="status-destravado">ESTAGNAÇÃO ROMPIDA</h3>
                <p>Início de regressão neutralizado. Siga para a ação.</p>
              </div>
            )}
          </div>
        );
      case 'biblioteca':
        return (
          <div className="card-vidro">
            <h2 className="chamada">Biblioteca de Expansão</h2>
            <div className="item-lista">📚 Livro: A Coragem da Ação</div>
            <div className="item-lista">🎧 Áudio: Frequência do Subconsciente</div>
            <div className="item-lista">📖 Guia: Teoria da Permissão</div>
          </div>
        );
      default:
        return (
          <div className="home-container">
            <div className="stats-box">
              <span className="fire">🔥</span>
              <div>
                <p>Sequência</p>
                <strong>12 DIAS ATIVOS</strong>
              </div>
            </div>
            <div className="grid-modulos">
              <div className="modulo" onClick={() => setAbaAtiva('pda')}>
                <h3>Identificar Regressão</h3>
                <p>PDA Diário</p>
              </div>
              <div className="modulo">
                <h3>Meus Resultados</h3>
                <p>Estatísticas</p>
              </div>
              <div className="modulo">
                <h3>Eventos</h3>
                <p>Próximas Calls</p>
              </div>
              <div className="modulo" onClick={() => setAbaAtiva('biblioteca')}>
                <h3>Conteúdos</h3>
                <p>Biblioteca</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="App">
      <header className="portal-header">
        <h1 className="logo-alianca">MEU PSICÓLOGO IA</h1>
        <p className="tagline">TEORIA DA PERMISSÃO • BARCARENA PA</p>
      </header>

      <main className="container-central">
        {renderConteudo()}
      </main>

      <nav className="menu-inferior">
        <button onClick={() => setAbaAtiva('inicio')} className={abaAtiva === 'inicio' ? 'active' : ''}>Início</button>
        <button onClick={() => setAbaAtiva('pda')} className={abaAtiva === 'pda' ? 'active' : ''}>PDA</button>
        <button onClick={() => setAbaAtiva('biblioteca')} className={abaAtiva === 'biblioteca' ? 'active' : ''}>Conteúdos</button>
      </nav>
    </div>
  );
}

export default App;