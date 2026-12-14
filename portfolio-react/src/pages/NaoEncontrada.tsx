import { Link } from 'react-router-dom';

export default function NaoEncontrada() {
  return (
    <section className="cases-page">
      <header className="page-hero">
        <span className="kicker">Erro 404</span>
        <h1>Página não encontrada</h1>
        <p>O endereço pode ter mudado ou sido digitado com erro.</p>
      </header>
      <div className="button-row">
        <Link to="/projetos" className="btn-gold btn-lg">Ver cases</Link>
        <Link to="/" className="btn-glass glass">Ir para o início</Link>
      </div>
    </section>
  );
}
