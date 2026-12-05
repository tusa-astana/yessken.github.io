import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Initialize Telegram WebApp
if ((window as any).Telegram?.WebApp) {
  const tg = (window as any).Telegram.WebApp;
  tg.ready();
}

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
