import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ImageOptimizationService {
  /**
   * Generates optimized image URL with size hints for lazy loading
   * Returns responsive image URLs or placeholders
   */
  getOptimizedUrl(originalUrl: string | null, width: number = 400): string {
    if (!originalUrl) return this.getPlaceholder();

    // For demo events, return as-is (no transformation needed)
    if (originalUrl.includes('data:') || originalUrl.startsWith('blob:')) {
      return originalUrl;
    }

    // For HTTP images, could add imgix/cloudinary URL here
    // For now, return original but with lazy loading considerations
    return originalUrl;
  }

  /**
   * Get srcset for responsive images
   */
  getResponsiveImageUrl(originalUrl: string | null): { src: string; srcset: string } {
    if (!originalUrl) {
      return { src: this.getPlaceholder(), srcset: '' };
    }

    return {
      src: this.getOptimizedUrl(originalUrl, 400),
      srcset: `
        ${this.getOptimizedUrl(originalUrl, 200)} 200w,
        ${this.getOptimizedUrl(originalUrl, 400)} 400w,
        ${this.getOptimizedUrl(originalUrl, 800)} 800w
      `.trim()
    };
  }

  /**
   * Get placeholder color based on category
   */
  getPlaceholder(): string {
    return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="225"%3E%3Crect fill="%23e0e0e0" width="400" height="225"/%3E%3C/svg%3E';
  }

  /**
   * Preload critical images for better perceived performance
   */
  preloadImages(urls: string[]): void {
    urls.forEach(url => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = this.getOptimizedUrl(url);
      document.head.appendChild(link);
    });
  }

  /**
   * Check if WebP is supported for progressive enhancement
   */
  isWebPSupported(): boolean {
    return new Promise((resolve) => {
      const webp = new Image();
      webp.onload = webp.onerror = () => resolve(webp.height === 2);
      webp.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAADwAQCdASoBAAEAAwAcJaACdLoB/gAA';
    }) as any;
  }
}
