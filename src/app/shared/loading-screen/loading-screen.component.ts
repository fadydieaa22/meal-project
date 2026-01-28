import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-screen',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="loading-screen" [class.fade-out]="fadeOut">
      <div class="loading-content">
        <div class="logo-container">
          <div class="logo-text">🍽️ MealsApp</div>
          <div class="tagline">Discover Culinary Excellence</div>
        </div>
        <div class="loading-spinner">
          <div class="spinner"></div>
        </div>
        <div class="loading-text">{{ loadingText }}</div>
        <div class="loading-progress">
          <div class="progress-bar">
            <div class="progress-fill" [style.width.%]="progress"></div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .loading-screen {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      transition: opacity 0.5s ease-out;
    }

    .loading-screen.fade-out {
      opacity: 0;
      pointer-events: none;
    }

    .loading-content {
      text-align: center;
      color: var(--white);
      max-width: 500px;
      padding: 0 var(--space-6);
    }

    .logo-container {
      margin-bottom: var(--space-12);
      animation: fadeInScale 0.6s ease-out;
    }

    .logo-text {
      font-size: 3.5rem;
      font-weight: 800;
      margin-bottom: var(--space-3);
      text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    }

    .tagline {
      font-size: 1.2rem;
      opacity: 0.95;
      font-weight: 500;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    .loading-spinner {
      margin: var(--space-8) 0;
      animation: fadeIn 0.8s ease-out 0.3s both;
    }

    .spinner {
      width: 60px;
      height: 60px;
      margin: 0 auto;
      border: 4px solid rgba(255, 255, 255, 0.3);
      border-top: 4px solid var(--white);
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    .loading-progress {
      margin-top: var(--space-8);
      animation: fadeIn 0.8s ease-out 0.6s both;
    }

    .progress-bar {
      width: 100%;
      height: 8px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: var(--space-2);
      overflow: hidden;
      margin-bottom: var(--space-3);
    }

    .progress-fill {
      height: 100%;
      background: var(--white);
      transition: width 0.3s ease-out;
      border-radius: var(--space-2);
      box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
    }


    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes fadeInScale {
      from { opacity: 0; transform: scale(0.9); }
      to { opacity: 1; transform: scale(1); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .loading-text {
      font-size: 1rem;
      opacity: 0.9;
      animation: fadeIn 0.8s ease-out 0.5s both;
      margin-bottom: var(--space-4);
    }

    @media (max-width: 640px) {
      .logo-text {
        font-size: 2.5rem;
      }

      .tagline {
        font-size: 0.9rem;
      }

      .spinner {
        width: 50px;
        height: 50px;
      }
    }
  `]
})
export class LoadingScreenComponent implements OnInit, OnDestroy {
  fadeOut = false;
  progress = 0;
  loadingText = 'Loading delicious recipes...';
  private loadingInterval: any;
  private imageCheckInterval: any;
  private allImagesLoaded = false;

  ngOnInit() {
    this.startProgressBar();
    this.checkAllImagesLoaded();
  }

  ngOnDestroy() {
    if (this.loadingInterval) {
      clearInterval(this.loadingInterval);
    }
    if (this.imageCheckInterval) {
      clearInterval(this.imageCheckInterval);
    }
  }

  startProgressBar() {
    // Simulate progress with actual checks
    this.loadingInterval = setInterval(() => {
      if (this.progress < 90 && !this.allImagesLoaded) {
        // Increment slowly until images load
        this.progress += Math.random() * 3;
        if (this.progress > 90) this.progress = 90;
      } else if (this.allImagesLoaded && this.progress < 100) {
        // Fast complete when images are ready
        this.progress += 8;
        if (this.progress >= 100) {
          this.progress = 100;
          this.loadingText = 'Ready to serve!';
          // Wait longer before hiding (1.5 seconds instead of 300ms)
          setTimeout(() => this.hideLoadingScreen(), 1500);
        }
      }
    }, 200);
  }

  checkAllImagesLoaded() {
    // Check if all images on page are loaded
    this.imageCheckInterval = setInterval(() => {
      const images = Array.from(document.images);
      if (images.length === 0) return;

      const allLoaded = images.every(img => img.complete && img.naturalHeight !== 0);
      
      if (allLoaded) {
        this.allImagesLoaded = true;
        clearInterval(this.imageCheckInterval);
        
        // Update loading text based on progress
        if (this.progress >= 50) {
          this.loadingText = 'Almost ready...';
        }
      }
    }, 100);

    // Force hide after maximum 7 seconds regardless of image status
    setTimeout(() => {
      if (!this.allImagesLoaded) {
        this.allImagesLoaded = true;
        this.loadingText = 'Ready!';
      }
    }, 7000);
  }

  hideLoadingScreen() {
    clearInterval(this.loadingInterval);
    clearInterval(this.imageCheckInterval);
    
    this.fadeOut = true;
    // Remove from DOM after fade out animation completes
    setTimeout(() => {
      const element = document.querySelector('.loading-screen');
      if (element) {
        element.remove();
      }
    }, 500);
  }
}
