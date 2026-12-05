import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PwaService {
  constructor() {
    this.registerServiceWorker();
  }

  private registerServiceWorker(): void {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    navigator.serviceWorker.register(new URL('service-worker.js', document.baseURI).href)
      .then(registration => {
        void registration;
      })
      .catch(err => {
        console.log('ServiceWorker registration failed:', err);
      });
  }

  checkForUpdates(): void {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.controller?.postMessage({ type: 'CHECK_FOR_UPDATES' });
    }
  }
}
