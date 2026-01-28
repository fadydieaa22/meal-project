import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ThemeService } from './core/services/theme.service';
import { ScrollToTopComponent } from './shared/scroll-to-top/scroll-to-top.component';
import { LoadingScreenComponent } from './shared/loading-screen/loading-screen.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule, ScrollToTopComponent, LoadingScreenComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  title = 'meal-app';
  isLoggedIn = false;
  fabMenuOpen = false;
  showLoading = true;

  constructor(private router: Router, public themeService: ThemeService) {
    // Check auth state on init
    this.checkAuthState();

    // Listen for auth changes
    window.addEventListener('auth-changed', ((event: CustomEvent) => {
      this.isLoggedIn = event.detail.isLoggedIn;
    }) as EventListener);

    // Loading screen will hide automatically when images are loaded
    // No need for manual timeout anymore
  }

  ngOnInit() {
    // Check auth state when component initializes
    this.checkAuthState();
  }

  private checkAuthState() {
    const user = localStorage.getItem('currentUser');
    this.isLoggedIn = !!user;
  }

  logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('authToken');
    this.isLoggedIn = false;
    window.dispatchEvent(
      new CustomEvent('auth-changed', {
        detail: { isLoggedIn: false, user: null },
      }),
    );
    this.router.navigate(['/']);
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  isDarkMode() {
    return this.themeService.isDarkMode();
  }

  toggleFabMenu() {
    this.fabMenuOpen = !this.fabMenuOpen;
  }
}
