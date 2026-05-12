import { Component } from '@angular/core';

interface Tool {
  name: string;
  description: string;
  icon: string; // simple-icons slug
}

interface Category {
  name: string;
  icon: string; // simple-icons slug
  color: string;
  tools: Tool[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  template: `
    <section id="habilidades" class="skills section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Tecnologias</span>
          <h2 class="section-title">O que eu sei fazer</h2>
          <p class="section-sub">Ferramentas que uso no dia a dia, com contexto real de aplicação.</p>
        </div>

        <div class="categories">
          @for (cat of categories; track cat.name) {
            <div class="category">
              <div class="category-header">
                <img class="cat-icon" [src]="iconUrl(cat.icon, cat.color)" [alt]="cat.name" width="22" height="22" />
                <h3 class="cat-name" [style.color]="cat.color">{{ cat.name }}</h3>
              </div>
              <div class="tools-grid">
                @for (tool of cat.tools; track tool.name) {
                  <div class="tool-card" [style.--accent]="cat.color">
                    <div class="tool-top">
                      <img
                        class="tool-icon"
                        [src]="iconUrl(tool.icon, cat.color)"
                        [alt]="tool.name"
                        width="20"
                        height="20"
                      />
                      <span class="tool-name">{{ tool.name }}</span>
                    </div>
                    <p class="tool-desc">{{ tool.description }}</p>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills { padding: 6rem 2rem; }

    .container {
      max-width: 1100px;
      margin: 0 auto;
    }

    .section-header { margin-bottom: 4rem; }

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
      margin-bottom: 0.75rem;
    }

    .section-sub {
      font-size: 1rem;
      color: #6e6e98;
      max-width: 480px;
    }

    .categories {
      display: flex;
      flex-direction: column;
      gap: 3rem;
    }

    .category-header {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      margin-bottom: 1.25rem;
    }

    .cat-icon {
      font-size: 1.3rem;
    }

    .cat-name {
      font-family: 'Inter Tight', sans-serif;
      font-size: 1.1rem;
      font-weight: 700;
      letter-spacing: -0.01em;
    }

    .tools-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 0.875rem;
    }

    .tool-card {
      background: rgba(8, 8, 22, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 14px;
      padding: 1.25rem 1.4rem;
      transition: border-color 0.2s, transform 0.2s;
    }

    .tool-card:hover {
      border-color: color-mix(in srgb, var(--accent) 40%, transparent);
      transform: translateY(-2px);
    }

    .tool-top {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      margin-bottom: 0.6rem;
    }

    .tool-icon {
      font-size: 1.1rem;
    }

    .tool-name {
      font-size: 0.95rem;
      font-weight: 600;
      color: #e8e8f8;
    }

    .tool-desc {
      font-size: 0.82rem;
      color: #6e6e98;
      line-height: 1.55;
    }

    @media (max-width: 640px) {
      .skills { padding: 4rem 1.5rem; }
      .tools-grid { grid-template-columns: 1fr; }
    }
  `],
})
export class SkillsComponent {
  iconUrl(slug: string, color: string): string {
    return `https://cdn.simpleicons.org/${slug}/${color.replace('#', '')}`;
  }

  categories: Category[] = [
    {
      name: 'Python',
      icon: 'python',
      color: '#4b9cd3',
      tools: [
        { name: 'Django', icon: 'django', description: 'Framework web full stack. Construção de aplicações robustas com ORM, autenticação, admin e APIs REST.' },
        { name: 'Wagtail CMS', icon: 'wagtail', description: 'CMS baseado em Django para gerenciamento de conteúdo editorial com painel personalizado e StreamField.' },
        { name: 'FastAPI', icon: 'fastapi', description: 'APIs assíncronas de alta performance com tipagem automática, validação via Pydantic e docs interativas.' },
        { name: 'Pandas', icon: 'pandas', description: 'Manipulação e análise de dados: limpeza, transformação, agregações e séries temporais.' },
        { name: 'NumPy', icon: 'numpy', description: 'Operações vetorizadas e cálculo numérico de alta performance sobre arrays multidimensionais.' },
        { name: 'Selenium', icon: 'selenium', description: 'Automação de navegadores, web scraping e testes de interface web end-to-end.' },
      ],
    },
    {
      name: 'TypeScript & JavaScript',
      icon: 'typescript',
      color: '#3178c6',
      tools: [
        { name: 'Angular', icon: 'angular', description: 'Framework front-end para SPAs escaláveis com componentes, signals, roteamento e injeção de dependência.' },
        { name: 'React', icon: 'react', description: 'Biblioteca para construção de interfaces reativas com hooks, context e gerenciamento de estado.' },
        { name: 'Next.js', icon: 'nextdotjs', description: 'Framework React com SSR, SSG e rotas de API. Ideal para aplicações com foco em SEO e performance.' },
        { name: 'Express', icon: 'express', description: 'Back-end minimalista com Node.js para APIs REST, middlewares e integração com bancos de dados.' },
      ],
    },
    {
      name: 'Testes',
      icon: 'jest',
      color: '#c21325',
      tools: [
        { name: 'Jest + Angular', icon: 'jest', description: 'Testes unitários e de integração em componentes Angular com mocks, spies e cobertura de código.' },
        { name: 'Jest + React', icon: 'jest', description: 'Testes de componentes React com React Testing Library, simulação de eventos e asserções de DOM.' },
      ],
    },
    {
      name: 'HTML & CSS',
      icon: 'html5',
      color: '#e34f26',
      tools: [
        { name: 'HTML5', icon: 'html5', description: 'Marcação semântica, acessibilidade (ARIA), formulários e estruturação correta de documentos.' },
        { name: 'SCSS', icon: 'sass', description: 'CSS com variáveis, mixins, aninhamento e organização modular para projetos de grande escala.' },
        { name: 'Tailwind CSS', icon: 'tailwindcss', description: 'Utility-first CSS para construção rápida de interfaces com design system consistente e responsivo.' },
      ],
    },
    {
      name: 'SEO',
      icon: 'googlesearchconsole',
      color: '#50dbb8',
      tools: [
        { name: 'SEO Técnico', icon: 'googlesearchconsole', description: 'Otimização de meta tags, Open Graph, sitemap, robots.txt, Core Web Vitals e indexação estruturada.' },
        { name: 'SEO On-page', icon: 'googleanalytics', description: 'Estrutura de headings, densidade de palavras-chave, URLs canônicas e performance de carregamento.' },
      ],
    },
  ];
}
