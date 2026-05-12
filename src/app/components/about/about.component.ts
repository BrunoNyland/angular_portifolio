import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section id="sobre" class="about section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Sobre mim</span>
          <h2 class="section-title">Quem sou eu</h2>
        </div>
        <div class="about-grid">
          <div class="about-text">
            <p>
              Sou desenvolvedor web full-stack com mais de <strong>5 anos de experiência</strong>
              construindo aplicações que combinam funcionalidade robusta com design elegante.
            </p>
            <p>
              Minha especialidade está em criar soluções completas — do backend com <strong>Python e Django</strong>
              até interfaces modernas e responsivas. Valorizo código limpo, manutenível e que resolva
              problemas reais de forma eficiente.
            </p>
            <p>
              Além de projetos profissionais, desenvolvo <strong>ferramentas gratuitas</strong> para a comunidade,
              porque acredito que boas ferramentas devem ser acessíveis a todos.
            </p>
            <div class="about-links">
              <a href="mailto:contato@brunonyland.com" class="about-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                contato&#64;brunonyland.com
              </a>
              <a href="https://github.com/brunonyland" target="_blank" rel="noopener" class="about-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                github.com/brunonyland
              </a>
            </div>
          </div>
          <div class="about-cards">
            <div class="about-card">
              <div class="card-icon coral">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
                </svg>
              </div>
              <h3>Full-Stack</h3>
              <p>Backend com Python/Django e frontend moderno com JavaScript.</p>
            </div>
            <div class="about-card">
              <div class="card-icon teal">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
              </div>
              <h3>Código Limpo</h3>
              <p>Código bem estruturado, manutenível e fácil de escalar.</p>
            </div>
            <div class="about-card">
              <div class="card-icon red">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
                </svg>
              </div>
              <h3>Entrega Rápida</h3>
              <p>Soluções eficientes entregues dentro do prazo e com qualidade.</p>
            </div>
            <div class="about-card">
              <div class="card-icon coral">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
                </svg>
              </div>
              <h3>Comunidade</h3>
              <p>Ferramentas gratuitas para desenvolvedores e o público geral.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about { padding: 6rem 2rem; }

    .container {
      max-width: 1100px;
      margin: 0 auto;
    }

    .section-header {
      margin-bottom: 3.5rem;
    }

    .section-tag {
      display: inline-block;
      font-size: 0.8rem;
      font-weight: 600;
      color: #50dbb8;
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
    }

    .about-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: start;
    }

    .about-text {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .about-text p {
      font-size: 1.05rem;
      line-height: 1.75;
      color: rgba(232, 232, 248, 0.65);
    }

    .about-text strong {
      color: #e8e8f8;
      font-weight: 600;
    }

    .about-links {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      margin-top: 0.5rem;
    }

    .about-link {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      font-size: 0.9rem;
      color: rgba(232, 232, 248, 0.5);
      transition: color 0.2s;
    }

    .about-link:hover { color: #ef8359; }

    .about-cards {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .about-card {
      background: rgba(8, 8, 22, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 16px;
      padding: 1.5rem;
      transition: border-color 0.2s, transform 0.2s;
    }

    .about-card:hover {
      border-color: rgba(239, 131, 89, 0.25);
      transform: translateY(-2px);
    }

    .card-icon {
      width: 44px;
      height: 44px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1rem;
    }

    .card-icon.coral { background: rgba(239, 131, 89, 0.15); color: #ef8359; }
    .card-icon.teal { background: rgba(80, 219, 184, 0.15); color: #50dbb8; }
    .card-icon.red { background: rgba(199, 31, 41, 0.15); color: #f55; }

    .about-card h3 {
      font-size: 0.95rem;
      font-weight: 600;
      color: #e8e8f8;
      margin-bottom: 0.5rem;
    }

    .about-card p {
      font-size: 0.83rem;
      line-height: 1.6;
      color: #6e6e98;
    }

    @media (max-width: 768px) {
      .about-grid { grid-template-columns: 1fr; gap: 2.5rem; }
    }

    @media (max-width: 480px) {
      .about-cards { grid-template-columns: 1fr; }
      .about { padding: 4rem 1.5rem; }
    }
  `],
})
export class AboutComponent {}
