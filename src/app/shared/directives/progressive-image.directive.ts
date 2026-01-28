import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: 'img[appProgressiveImage]',
  standalone: true
})
export class ProgressiveImageDirective implements OnInit {
  @Input() appProgressiveImage: string = '';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    const img = this.el.nativeElement;
    
    // Create tiny blurred placeholder
    const tinyUrl = this.appProgressiveImage.replace(/\/(preview)?$/, '') + '?w=20&blur=20';
    
    // Set placeholder with blur
    this.renderer.addClass(img, 'progressive-image-loading');
    this.renderer.setStyle(img, 'filter', 'blur(10px)');
    this.renderer.setAttribute(img, 'src', tinyUrl);
    
    // Preload full quality image
    const fullImg = new Image();
    fullImg.onload = () => {
      // Fade to sharp image
      this.renderer.setAttribute(img, 'src', this.appProgressiveImage);
      this.renderer.setStyle(img, 'filter', 'blur(0)');
      this.renderer.removeClass(img, 'progressive-image-loading');
      this.renderer.addClass(img, 'progressive-image-loaded');
    };
    fullImg.onerror = () => {
      // On error, try to load original
      this.renderer.setAttribute(img, 'src', this.appProgressiveImage);
      this.renderer.setStyle(img, 'filter', 'blur(0)');
    };
    fullImg.src = this.appProgressiveImage;
  }
}
