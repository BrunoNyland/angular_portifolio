import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-nav',
  standalone: true,
  template: `
    <nav [class.scrolled]="scrolled()">
      <div class="nav-inner">
        <a href="#hero" class="nav-logo">
          <span class="logo-text">BN</span>
        </a>
        <ul class="nav-links">
          <li><a href="#sobre">Sobre</a></li>
          <li><a href="#habilidades">Habilidades</a></li>
          <li><a href="#projetos">Projetos</a></li>
          <li><a href="#contato" class="nav-cta">Contato</a></li>
        </ul>
        <button
          class="hamburger"
          (click)="toggleMenu()"
          [class.open]="menuOpen()"
          aria-label="Menu"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
      @if (menuOpen()) {
        <div class="mobile-menu">
          <a href="#sobre" (click)="closeMenu()">Sobre</a>
          <a href="#habilidades" (click)="closeMenu()">Habilidades</a>
          <a href="#projetos" (click)="closeMenu()">Projetos</a>
          <a href="#contato" (click)="closeMenu()">Contato</a>
        </div>
      }
    </nav>
  `,
  styles: [
    `
      nav {
        user-select: none;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 100;
        padding: 1.25rem 2rem;
        transition:
          background 0.3s ease,
          padding 0.3s ease,
          backdrop-filter 0.3s ease;
      }

      nav.scrolled {
        background: rgba(6, 6, 15, 0.75);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        padding: 0.875rem 2rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      }

      .nav-inner {
        max-width: 1100px;
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .nav-logo {
        display: flex;
        align-items: center;
      }

      .logo-text {
        font-family: 'Inter Tight', 'Inter', sans-serif;
        font-size: 1.25rem;
        font-weight: 800;
        background: linear-gradient(135deg, #ef8359, #50dbb8);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        text-shadow: none;
        letter-spacing: -0.02em;
      }

      .nav-links {
        display: flex;
        align-items: center;
        gap: 2.5rem;
        list-style: none;
      }

      .nav-links a {
        font-size: 0.9rem;
        font-weight: 500;
        color: rgba(232, 232, 248, 0.7);
        transition: color 0.2s ease;
        letter-spacing: 0.01em;
      }

      .nav-links a:hover {
        color: #e8e8f8;
      }

      .nav-cta {
        background: rgba(239, 131, 89, 0.12) !important;
        color: #ef8359 !important;
        padding: 0.45rem 1.1rem;
        border-radius: 100px;
        border: 1px solid rgba(239, 131, 89, 0.25);
        transition:
          background 0.2s ease,
          border-color 0.2s ease !important;
      }

      .nav-cta:hover {
        background: rgba(239, 131, 89, 0.2) !important;
        border-color: rgba(239, 131, 89, 0.5) !important;
      }

      .hamburger {
        display: none;
        flex-direction: column;
        gap: 5px;
        background: none;
        border: none;
        padding: 0.25rem;
        cursor: pointer;
      }

      .hamburger span {
        display: block;
        width: 22px;
        height: 2px;
        background: #e8e8f8;
        border-radius: 2px;
        transition:
          transform 0.3s ease,
          opacity 0.3s ease;
      }

      .hamburger.open span:nth-child(1) {
        transform: translateY(7px) rotate(45deg);
      }
      .hamburger.open span:nth-child(2) {
        opacity: 0;
      }
      .hamburger.open span:nth-child(3) {
        transform: translateY(-7px) rotate(-45deg);
      }

      .mobile-menu {
        background: rgba(6, 6, 15, 0.95);
        backdrop-filter: blur(20px);
        border-top: 1px solid rgba(255, 255, 255, 0.06);
        padding: 1rem 2rem;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }

      .mobile-menu a {
        padding: 0.75rem 0;
        font-size: 1rem;
        font-weight: 500;
        color: rgba(232, 232, 248, 0.8);
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        display: block;
        transition: color 0.2s;
      }

      .mobile-menu a:last-child {
        border-bottom: none;
      }
      .mobile-menu a:hover {
        color: #ef8359;
      }

      @media (max-width: 640px) {
        .nav-links {
          display: none;
        }
        .hamburger {
          display: flex;
        }
      }
    `,
  ],
})
export class NavComponent {
  scrolled = signal(false);
  menuOpen = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 40);
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
