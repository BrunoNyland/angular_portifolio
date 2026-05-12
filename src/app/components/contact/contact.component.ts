import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section id="contato" class="contact section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Contato</span>
          <h2 class="section-title">Vamos Trabalhar Juntos</h2>
          <p class="section-sub">
            Tem um projeto em mente ou quer sugerir uma nova ferramenta?
            Estou disponível para novas oportunidades.
          </p>
        </div>

        <div class="contact-grid">
          <div class="contact-info">
            <div class="info-card">
              <div class="info-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div>
                <p class="info-label">E-mail</p>
                <a href="mailto:contato@brunonyland.com" class="info-value">
                  contato&#64;brunonyland.com
                </a>
              </div>
            </div>
            <div class="info-card">
              <div class="info-icon teal">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
              </div>
              <div>
                <p class="info-label">GitHub</p>
                <a href="https://github.com/brunonyland" target="_blank" rel="noopener" class="info-value">
                  github.com/brunonyland
                </a>
              </div>
            </div>
            <div class="availability">
              <span class="dot"></span>
              Disponível para novos projetos
            </div>
          </div>

          <form class="contact-form" (submit)="submitForm($event)">
            @if (submitted()) {
              <div class="success-message">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <div>
                  <p>Mensagem enviada!</p>
                  <p>Entrarei em contato em breve.</p>
                </div>
              </div>
            } @else {
              <div class="form-group">
                <label for="name">Nome</label>
                <input id="name" type="text" placeholder="Seu nome" [(ngModel)]="name" name="name" required />
              </div>
              <div class="form-group">
                <label for="email">E-mail</label>
                <input id="email" type="email" placeholder="seu@email.com" [(ngModel)]="email" name="email" required />
              </div>
              <div class="form-group">
                <label for="message">Mensagem</label>
                <textarea id="message" rows="5" placeholder="Conte-me sobre seu projeto..." [(ngModel)]="message" name="message" required></textarea>
              </div>
              <button type="submit" class="submit-btn" [disabled]="!name || !email || !message">
                Enviar Mensagem
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            }
          </form>
        </div>
      </div>

      <footer class="footer">
        <p>© 2025 Bruno Nyland · Desenvolvido com Angular 21</p>
      </footer>
    </section>
  `,
  styles: [`
    .contact { padding: 6rem 2rem 0; }

    .container {
      max-width: 1100px;
      margin: 0 auto;
    }

    .section-header { margin-bottom: 3.5rem; }

    .section-tag {
      display: inline-block;
      font-size: 0.8rem;
      font-weight: 600;
      color: #ef8359;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      margin-bottom: 0.75rem;
    }

    .section-title {
      font-family: 'Inter Tight', sans-serif;
      font-size: clamp(2rem, 5vw, 3rem);
      font-weight: 800;
      color: #e8e8f8;
      letter-spacing: -0.03em;
      line-height: 1.1;
      margin-bottom: 1rem;
    }

    .section-sub {
      font-size: 1.05rem;
      color: rgba(232, 232, 248, 0.5);
      line-height: 1.7;
      max-width: 500px;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1.5fr;
      gap: 3rem;
      align-items: start;
    }

    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .info-card {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      background: rgba(8, 8, 22, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 14px;
      padding: 1.25rem 1.5rem;
      transition: border-color 0.2s;
    }

    .info-card:hover { border-color: rgba(239, 131, 89, 0.2); }

    .info-icon {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: rgba(239, 131, 89, 0.12);
      color: #ef8359;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .info-icon.teal { background: rgba(80, 219, 184, 0.12); color: #50dbb8; }

    .info-label {
      font-size: 0.75rem;
      color: #6e6e98;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 0.3rem;
    }

    .info-value {
      font-size: 0.92rem;
      font-weight: 500;
      color: rgba(232, 232, 248, 0.8);
      transition: color 0.2s;
    }

    .info-value:hover { color: #ef8359; }

    .availability {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      font-size: 0.85rem;
      color: #50dbb8;
      padding: 0.5rem 0;
    }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #50dbb8;
      box-shadow: 0 0 8px #50dbb8;
      animation: pulse 2s ease infinite;
    }

    .contact-form {
      background: rgba(8, 8, 22, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 20px;
      padding: 2.25rem;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    label {
      font-size: 0.82rem;
      font-weight: 600;
      color: rgba(232, 232, 248, 0.6);
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    input, textarea {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 10px;
      padding: 0.75rem 1rem;
      font-size: 0.95rem;
      font-family: inherit;
      color: #e8e8f8;
      outline: none;
      transition: border-color 0.2s, background 0.2s;
      resize: vertical;
    }

    input::placeholder, textarea::placeholder { color: #4a4a6a; }

    input:focus, textarea:focus {
      border-color: rgba(239, 131, 89, 0.4);
      background: rgba(255, 255, 255, 0.06);
    }

    .submit-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.6rem;
      background: linear-gradient(135deg, #ef8359, #c71f29);
      color: #fff;
      border: none;
      border-radius: 100px;
      padding: 0.875rem 2rem;
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
      box-shadow: 0 4px 24px rgba(239, 131, 89, 0.3);
      margin-top: 0.25rem;
    }

    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 32px rgba(239, 131, 89, 0.4);
    }

    .submit-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .success-message {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 2rem;
      color: #50dbb8;
    }

    .success-message p:first-child {
      font-size: 1.1rem;
      font-weight: 600;
      color: #e8e8f8;
    }

    .success-message p:last-child {
      font-size: 0.88rem;
      color: #6e6e98;
      margin-top: 0.25rem;
    }

    .footer {
      max-width: 1100px;
      margin: 4rem auto 0;
      padding: 2rem 0;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
      text-align: center;
    }

    .footer p {
      font-size: 0.82rem;
      color: #4a4a6a;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.4; }
    }

    @media (max-width: 768px) {
      .contact-grid { grid-template-columns: 1fr; }
    }

    @media (max-width: 640px) {
      .contact { padding: 4rem 1.5rem 0; }
      .contact-form { padding: 1.75rem; }
    }
  `],
})
export class ContactComponent {
  name = '';
  email = '';
  message = '';
  submitted = signal(false);

  submitForm(e: Event): void {
    e.preventDefault();
    const mailto = `mailto:contato@brunonyland.com?subject=Contato pelo Portfólio - ${encodeURIComponent(this.name)}&body=${encodeURIComponent(`Nome: ${this.name}\nE-mail: ${this.email}\n\n${this.message}`)}`;
    window.location.href = mailto;
    this.submitted.set(true);
  }
}
