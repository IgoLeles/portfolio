import { ExternalLink } from 'lucide-react';
import IlqCta from '../components/IlqCta';

export default function Contato() {
  return (
    <section className="contact-view glass">
      <span className="kicker">Contato</span>
      <h1>Aberto a conversas sobre Salesforce, AppSec e QA.</h1>
      <div className="contact-links">
        <a
          href="https://www.linkedin.com/in/igoquaresma/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="contact-button"
        >
          <ExternalLink aria-hidden="true" />
          <span>LinkedIn</span>
        </a>
        <a
          href="https://github.com/IgoLeles"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="contact-button"
        >
          <ExternalLink aria-hidden="true" />
          <span>GitHub</span>
        </a>
      </div>
      <IlqCta />
    </section>
  );
}
