import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-scroll-to-top',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button 
      class="scroll-to-top"
      [class.visible]="isVisible"
      (click)="scrollToTop()"
      title="Scroll to top"
    >
      ↑
    </button>
  `,
  styles: [`
    .scroll-to-top {
      position: fixed;
      bottom: var(--space-8);
      right: var(--space-8);
      width: 56px;
      height: 56px;
      border-radius: var(--radius-full);
      background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
      color: var(--white);
      border: none;
      font-size: 1.5rem;
      font-weight: bold;
      cursor: pointer;
      box-shadow: var(--shadow-xl);
      transition: var(--transition-base);
      opacity: 0;
      visibility: hidden;
      transform: scale(0.8);
      z-index: 999;
    }

    .scroll-to-top.visible {
      opacity: 1;
      visibility: visible;
      transform: scale(1);
      animation: bounceIn 0.6s ease-out;
    }

    .scroll-to-top:hover {
      transform: scale(1.1) translateY(-4px);
      box-shadow: var(--shadow-2xl), 0 0 30px rgba(16, 185, 129, 0.5);
      animation: pulse 1s ease-in-out infinite;
    }

    .scroll-to-top:active {
      transform: scale(0.95);
    }

    @keyframes bounceIn {
      0% { transform: scale(0); opacity: 0; }
      50% { transform: scale(1.2); }
      100% { transform: scale(1); opacity: 1; }
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1.1) translateY(-4px); }
      50% { transform: scale(1.15) translateY(-6px); }
    }

    @media (max-width: 768px) {
      .scroll-to-top {
        width: 48px;
        height: 48px;
        bottom: var(--space-6);
        right: var(--space-6);
        font-size: 1.3rem;
      }
    }
  `]
})
export class ScrollToTopComponent {
  isVisible = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isVisible = window.pageYOffset > 300;
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}
