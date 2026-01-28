import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private darkMode = signal<boolean>(true); // Default to dark mode
  
  constructor() {
    // Check localStorage for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    const body = document.body;
    const html = document.documentElement;
    
    if (savedTheme === 'light') {
      // Only switch to light if explicitly saved
      this.darkMode.set(false);
      body.classList.remove('dark-mode');
      html.classList.remove('dark-mode');
    } else {
      // Default to dark mode
      this.darkMode.set(true);
      body.classList.add('dark-mode');
      html.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    }
  }

  isDarkMode() {
    return this.darkMode();
  }

  toggleTheme() {
    this.darkMode.update(value => !value);
    const body = document.body;
    const html = document.documentElement;
    
    if (this.darkMode()) {
      body.classList.add('dark-mode');
      html.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      body.classList.remove('dark-mode');
      html.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  }
}
