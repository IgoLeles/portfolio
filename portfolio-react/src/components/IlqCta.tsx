import { ExternalLink } from 'lucide-react';

/** Linha discreta que leva ao site comercial (ILQ Tecnologia), abaixo dos botões de contato. */
export default function IlqCta() {
  return (
    <div className="ilq-cta">
      <p>Prevenção e investigação de golpes digitais? Atendo empresas e advogados pela ILQ Tecnologia.</p>
      <a className="btn-glass glass" href="https://ilq.com.br" target="_blank" rel="noopener noreferrer">
        Conheça a ILQ Tecnologia <ExternalLink size={16} aria-hidden="true" />
      </a>
    </div>
  );
}
