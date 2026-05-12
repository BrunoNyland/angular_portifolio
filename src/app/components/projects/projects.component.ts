import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  template: `
    <section id="projetos" class="projects section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Portfólio</span>
          <h2 class="section-title">Projetos em Destaque</h2>
        </div>

        <div class="featured-project">
          <div class="project-info">
            <div class="project-meta">
              <span class="project-type">Projeto Principal</span>
              <div class="project-tags">
                <span class="tag">Django</span>
                <span class="tag">Wagtail CMS</span>
                <span class="tag">Tailwind</span>
              </div>
            </div>
            <h3 class="project-title">SINTRAFFMS Website</h3>
            <p class="project-desc">
              Plataforma completa de notícias e afiliados com painel administrativo,
              gerenciamento de conteúdo via CMS e sistema de gestão de afiliados.
              Construído com Django, Tailwind CSS e Wagtail CMS para alta escalabilidade.
            </p>
            <ul class="project-features">
              <li>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Dashboard administrativo completo
              </li>
              <li>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                CMS de conteúdo com Wagtail
              </li>
              <li>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Sistema de gestão de afiliados
              </li>
            </ul>
          </div>
          <div class="project-visual">
            <div class="visual-card">
              <div class="visual-dots">
                <span></span><span></span><span></span>
              </div>
              <div class="visual-lines">
                <div class="vl vl-1"></div>
                <div class="vl vl-2"></div>
                <div class="vl vl-3"></div>
                <div class="vl vl-4"></div>
                <div class="vl vl-5"></div>
              </div>
              <div class="visual-badge">SINTRAFFMS</div>
            </div>
          </div>
        </div>

        <div class="tools-section">
          <div class="tools-header">
            <h3>Ferramentas Gratuitas</h3>
            <p>Utilitários open-source desenvolvidos para a comunidade</p>
          </div>
          <div class="tools-grid">
            @for (tool of freeTools; track tool.name) {
              <div class="tool-card">
                <span class="tool-emoji">{{ tool.icon }}</span>
                <div>
                  <h4>{{ tool.name }}</h4>
                  <p>{{ tool.desc }}</p>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .projects { padding: 6rem 2rem; }

    .container {
      max-width: 1100px;
      margin: 0 auto;
    }

    .section-header { margin-bottom: 3.5rem; }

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

    .featured-project {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      background: rgba(8, 8, 22, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 24px;
      padding: 3rem;
      margin-bottom: 3rem;
      align-items: center;
      transition: border-color 0.2s;
    }

    .featured-project:hover {
      border-color: rgba(239, 131, 89, 0.2);
    }

    .project-meta {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1.25rem;
      flex-wrap: wrap;
    }

    .project-type {
      font-size: 0.75rem;
      font-weight: 600;
      color: #ef8359;
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }

    .project-tags {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .tag {
      font-size: 0.75rem;
      color: rgba(232, 232, 248, 0.5);
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.08);
      padding: 0.2rem 0.7rem;
      border-radius: 100px;
    }

    .project-title {
      font-family: 'Inter Tight', sans-serif;
      font-size: 1.8rem;
      font-weight: 800;
      color: #e8e8f8;
      letter-spacing: -0.03em;
      margin-bottom: 1rem;
    }

    .project-desc {
      font-size: 0.95rem;
      line-height: 1.75;
      color: rgba(232, 232, 248, 0.55);
      margin-bottom: 1.5rem;
    }

    .project-features {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }

    .project-features li {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      font-size: 0.9rem;
      color: rgba(232, 232, 248, 0.7);
    }

    .project-features svg { color: #50dbb8; flex-shrink: 0; }

    .project-visual {
      display: flex;
      justify-content: center;
    }

    .visual-card {
      width: 100%;
      max-width: 320px;
      background: rgba(4, 4, 12, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 16px;
      padding: 1.5rem;
      position: relative;
      overflow: hidden;
    }

    .visual-dots {
      display: flex;
      gap: 6px;
      margin-bottom: 1.5rem;
    }

    .visual-dots span {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.1);
    }

    .visual-dots span:nth-child(1) { background: rgba(199, 31, 41, 0.6); }
    .visual-dots span:nth-child(2) { background: rgba(239, 131, 89, 0.6); }
    .visual-dots span:nth-child(3) { background: rgba(80, 219, 184, 0.6); }

    .visual-lines {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .vl {
      height: 8px;
      border-radius: 4px;
      background: rgba(255, 255, 255, 0.07);
    }

    .vl-1 { width: 75%; background: rgba(239, 131, 89, 0.3); }
    .vl-2 { width: 90%; }
    .vl-3 { width: 60%; }
    .vl-4 { width: 82%; background: rgba(80, 219, 184, 0.2); }
    .vl-5 { width: 45%; }

    .visual-badge {
      position: absolute;
      bottom: 1.25rem;
      right: 1.25rem;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      color: #ef8359;
      background: rgba(239, 131, 89, 0.12);
      border: 1px solid rgba(239, 131, 89, 0.25);
      padding: 0.3rem 0.75rem;
      border-radius: 100px;
    }

    .tools-section {
      background: rgba(8, 8, 22, 0.4);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 24px;
      padding: 2.5rem;
    }

    .tools-header {
      margin-bottom: 1.75rem;
    }

    .tools-header h3 {
      font-family: 'Inter Tight', sans-serif;
      font-size: 1.3rem;
      font-weight: 700;
      color: #e8e8f8;
      letter-spacing: -0.02em;
      margin-bottom: 0.4rem;
    }

    .tools-header p {
      font-size: 0.88rem;
      color: #6e6e98;
    }

    .tools-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1rem;
    }

    .tool-card {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 12px;
      padding: 1.1rem 1.25rem;
      transition: background 0.2s, border-color 0.2s;
    }

    .tool-card:hover {
      background: rgba(255, 255, 255, 0.06);
      border-color: rgba(255, 255, 255, 0.12);
    }

    .tool-emoji {
      font-size: 1.4rem;
      line-height: 1;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .tool-card h4 {
      font-size: 0.9rem;
      font-weight: 600;
      color: #e8e8f8;
      margin-bottom: 0.3rem;
    }

    .tool-card p {
      font-size: 0.8rem;
      color: #6e6e98;
      line-height: 1.5;
    }

    @media (max-width: 768px) {
      .featured-project { grid-template-columns: 1fr; padding: 2rem; }
      .project-visual { display: none; }
    }

    @media (max-width: 640px) {
      .projects { padding: 4rem 1.5rem; }
      .tools-section { padding: 1.75rem; }
      .tools-grid { grid-template-columns: 1fr; }
    }
  `],
})
export class ProjectsComponent {
  freeTools = [
    { icon: '📱', name: 'Gerador de QR Code', desc: 'Crie QR Codes personalizados instantaneamente.' },
    { icon: '🔍', name: 'Validador CPF/CNPJ/NIS/IE', desc: 'Valide documentos brasileiros com precisão.' },
    { icon: '🔐', name: 'Gerador de Senhas', desc: 'Senhas seguras com funções de hash.' },
    { icon: '⏱️', name: 'Calculadora de Horas Extras', desc: 'Calcule horas extras de forma simples.' },
    { icon: '🗜️', name: 'Minificador de Código', desc: 'Compacte HTML, CSS e JavaScript.' },
    { icon: '🎵', name: 'Player de Áudio com Equalizador', desc: 'Reprodutor com controle de equalização.' },
  ];
}
