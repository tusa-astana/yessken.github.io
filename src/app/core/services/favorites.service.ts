import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  favorites = signal<Set<string>>(new Set());

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    if (typeof window === 'undefined') return;
    const saved = localStorage.getItem('tusa-favorites-v1');
    if (saved) {
      try {
        const ids = JSON.parse(saved);
        this.favorites.set(new Set(ids));
      } catch {}
    }
  }

  private saveToStorage(): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem('tusa-favorites-v1', JSON.stringify([...this.favorites()]));
  }

  toggle(eventId: string): void {
    this.favorites.update(favs => {
      const newFavs = new Set(favs);
      if (newFavs.has(eventId)) {
        newFavs.delete(eventId);
      } else {
        newFavs.add(eventId);
      }
      this.saveToStorage();
      return newFavs;
    });
  }

  isFavorite(eventId: string): boolean {
    return this.favorites().has(eventId);
  }

  getFavorites(): string[] {
    return [...this.favorites()];
  }

  clear(): void {
    this.favorites.set(new Set());
    this.saveToStorage();
  }
}
