import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading',
  standalone: true,
  template: `
    <div class="loading-overlay" [class.fading]="fading()">
      <div class="loading-content">
        <div class="logo-ring">
          <div class="ring ring-1"></div>
          <div class="ring ring-2"></div>
          <div class="ring ring-3"></div>
          <span class="initials">BN</span>
        </div>
        <p class="loading-name">Bruno Nyland</p>
        <div class="progress-bar">
          <div class="progress-fill"></div>
        </div>
        <p class="loading-label">Carregando...</p>
      </div>
    </div>
  `,
  styles: [`
    .loading-overlay {
      position: fixed;
      inset: 0;
      background: #06060f;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      transition: opacity 0.7s ease, visibility 0.7s ease;
    }

    .loading-overlay.fading {
      opacity: 0;
      visibility: hidden;
    }

    .loading-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;
    }

    .logo-ring {
      position: relative;
      width: 100px;
      height: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .ring {
      position: absolute;
      border-radius: 50%;
      border: 2px solid transparent;
      animation: spin 2s linear infinite;
    }

    .ring-1 {
      width: 100px;
      height: 100px;
      border-top-color: #ef8359;
      animation-duration: 1.8s;
    }

    .ring-2 {
      width: 76px;
      height: 76px;
      border-right-color: #50dbb8;
      animation-duration: 2.4s;
      animation-direction: reverse;
    }

    .ring-3 {
      width: 54px;
      height: 54px;
      border-bottom-color: #c71f29;
      animation-duration: 3s;
    }

    .initials {
      font-family: 'Inter Tight', 'Inter', sans-serif;
      font-size: 1.4rem;
      font-weight: 800;
      background: linear-gradient(135deg, #ef8359, #50dbb8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      text-shadow: none;
      z-index: 1;
      letter-spacing: -0.02em;
    }

    .loading-name {
      font-size: 1.1rem;
      font-weight: 500;
      color: #e8e8f8;
      letter-spacing: 0.05em;
      opacity: 0;
      animation: fadeUp 0.6s ease 0.4s forwards;
    }

    .progress-bar {
      width: 180px;
      height: 2px;
      background: rgba(255, 255, 255, 0.08);
      border-radius: 2px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #ef8359, #50dbb8);
      border-radius: 2px;
      animation: progress 1.6s cubic-bezier(0.4, 0, 0.2, 1) 0.2s forwards;
      width: 0%;
    }

    .loading-label {
      font-size: 0.75rem;
      color: #6e6e98;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      opacity: 0;
      animation: fadeUp 0.6s ease 0.6s forwards;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    @keyframes progress {
      0% { width: 0%; }
      30% { width: 35%; }
      60% { width: 65%; }
      85% { width: 88%; }
      100% { width: 100%; }
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `],
})
export class LoadingComponent {
  fading = input(false);
}
