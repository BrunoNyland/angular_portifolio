import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section id="hero" class="hero">
      <div class="hero-content">
        <span class="hero-tag">Olá, eu sou 👋</span>
        <h1 class="hero-name">Bruno<br><span class="gradient-text">Nyland</span></h1>
        <p class="hero-title">Desenvolvedor Web Full-Stack</p>
        <p class="hero-desc">
          Construo aplicações web robustas e escaláveis com foco em código limpo,
          performance e experiências elegantes do início ao fim.
        </p>
        <div class="hero-actions">
          <a href="#projetos" class="btn btn-primary">
            Ver Projetos
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="https://github.com/brunonyland" target="_blank" rel="noopener" class="btn btn-secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
        </div>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-number">5+</span>
            <span class="stat-label">Anos de experiência</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-number">10+</span>
            <span class="stat-label">Projetos entregues</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-number">6</span>
            <span class="stat-label">Ferramentas gratuitas</span>
          </div>
        </div>
      </div>
      <div class="scroll-indicator">
        <div class="scroll-line"></div>
        <span>scroll</span>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 8rem 2rem 4rem;
      position: relative;
    }

    .hero-content {
      max-width: 1100px;
      margin: 0 auto;
      width: 100%;
    }

    .hero-tag {
      display: inline-block;
      font-size: 0.9rem;
      font-weight: 500;
      color: #50dbb8;
      background: rgba(80, 219, 184, 0.1);
      border: 1px solid rgba(80, 219, 184, 0.2);
      padding: 0.35rem 1rem;
      border-radius: 100px;
      margin-bottom: 1.5rem;
      letter-spacing: 0.02em;
      animation: fadeUp 0.6s ease both;
    }

    .hero-name {
      font-family: 'Inter Tight', 'Inter', sans-serif;
      font-size: clamp(3.5rem, 9vw, 7rem);
      font-weight: 800;
      line-height: 0.95;
      letter-spacing: -0.03em;
      color: #e8e8f8;
      margin-bottom: 1.25rem;
      animation: fadeUp 0.6s ease 0.1s both;
    }

    .gradient-text {
      background: linear-gradient(135deg, #ef8359 0%, #c71f29 50%, #50dbb8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      text-shadow: none;
    }

    .hero-title {
      font-size: clamp(1rem, 2.5vw, 1.3rem);
      font-weight: 500;
      color: rgba(232, 232, 248, 0.6);
      margin-bottom: 1.25rem;
      letter-spacing: 0.02em;
      animation: fadeUp 0.6s ease 0.2s both;
    }

    .hero-desc {
      max-width: 520px;
      font-size: 1.05rem;
      line-height: 1.7;
      color: rgba(232, 232, 248, 0.55);
      margin-bottom: 2.5rem;
      animation: fadeUp 0.6s ease 0.3s both;
    }

    .hero-actions {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 3.5rem;
      animation: fadeUp 0.6s ease 0.4s both;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.75rem;
      border-radius: 100px;
      font-size: 0.95rem;
      font-weight: 600;
      transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
      letter-spacing: 0.01em;
    }

    .btn:hover { transform: translateY(-2px); }

    .btn-primary {
      background: linear-gradient(135deg, #ef8359, #c71f29);
      color: #fff;
      box-shadow: 0 4px 24px rgba(239, 131, 89, 0.3);
    }

    .btn-primary:hover {
      box-shadow: 0 8px 32px rgba(239, 131, 89, 0.45);
    }

    .btn-secondary {
      background: rgba(255, 255, 255, 0.06);
      color: rgba(232, 232, 248, 0.85);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    .hero-stats {
      display: flex;
      align-items: center;
      gap: 2rem;
      animation: fadeUp 0.6s ease 0.5s both;
    }

    .stat {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
    }

    .stat-number {
      font-family: 'Inter Tight', sans-serif;
      font-size: 1.75rem;
      font-weight: 800;
      color: #e8e8f8;
      letter-spacing: -0.03em;
    }

    .stat-label {
      font-size: 0.75rem;
      color: #6e6e98;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    .stat-divider {
      width: 1px;
      height: 40px;
      background: rgba(255, 255, 255, 0.08);
    }

    .scroll-indicator {
      position: absolute;
      bottom: 2.5rem;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      animation: fadeIn 1s ease 1.5s both;
    }

    .scroll-line {
      width: 1px;
      height: 40px;
      background: linear-gradient(to bottom, transparent, rgba(239, 131, 89, 0.5));
      animation: scrollPulse 2s ease infinite;
    }

    .scroll-indicator span {
      font-size: 0.65rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: #6e6e98;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes scrollPulse {
      0%, 100% { opacity: 0.3; transform: scaleY(0.8); }
      50% { opacity: 1; transform: scaleY(1); }
    }

    @media (max-width: 640px) {
      .hero { padding: 7rem 1.5rem 5rem; }
      .hero-stats { gap: 1.25rem; }
      .stat-number { font-size: 1.4rem; }
    }
  `],
})
export class HeroComponent {}
