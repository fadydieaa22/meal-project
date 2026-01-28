import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appImageLoader]',
  standalone: true
})
export class ImageLoaderDirective implements OnInit {
  @Input() appImageLoader: string = '';
  @Input() placeholder: string = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"%3E%3Crect fill="%23f3f4f6" width="400" height="300"/%3E%3Ctext fill="%239ca3af" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="18"%3ELoading...%3C/text%3E%3C/svg%3E';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    const img = this.el.nativeElement;
    
    // Set loading attribute for native lazy loading
    this.renderer.setAttribute(img, 'loading', 'lazy');
    
    // Add fade-in animation class
    this.renderer.addClass(img, 'image-loading');
    
    // Set placeholder
    this.renderer.setAttribute(img, 'src', this.placeholder);
    
    // Load actual image
    const actualImg = new Image();
    actualImg.onload = () => {
      this.renderer.setAttribute(img, 'src', this.appImageLoader);
      this.renderer.removeClass(img, 'image-loading');
      this.renderer.addClass(img, 'image-loaded');
    };
    actualImg.onerror = () => {
      this.renderer.addClass(img, 'image-error');
    };
    actualImg.src = this.appImageLoader;
  }
}
