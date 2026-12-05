import { Injectable, inject, signal } from '@angular/core';
import { TelegramService } from './telegram.service';
import { FirebaseEventsService } from './firebase-events.service';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private telegram = inject(TelegramService);
  private firebaseEvents = inject(FirebaseEventsService);

  donations = signal<{ userId: string; eventId: string; amount: number; date: string }[]>([]);

  async supportOrganizer(eventId: string, eventTitle: string, organizerName: string, amount: number = 1000): Promise<boolean> {
    if (!this.telegram.isInTelegram) {
      alert('Поддержка организаторов доступна только из Telegram');
      return false;
    }

    try {
      // Telegram Payments Invoice
      const invoiceUrl = this.createInvoiceUrl(eventId, eventTitle, organizerName, amount);

      // Open Telegram payment
      const result = this.telegram.openInvoice(invoiceUrl, (status) => {
        if (status === 'paid') {
          this.recordDonation(eventId, amount);
          return true;
        }
        return false;
      });

      return result || false;
    } catch (error) {
      console.error('Payment error:', error);
      return false;
    }
  }

  private createInvoiceUrl(eventId: string, eventTitle: string, organizerName: string, amount: number): string {
    // Placeholder invoice URL - requires backend Telegram Payments setup
    // Format: https://t.me/{BOT_USERNAME}?start=invoice_{eventId}_{amount}
    const description = `Поддержать организатора: ${organizerName}`;
    return `https://t.me/astana_party_bot?start=donate_${eventId}_${amount}`;
  }

  private recordDonation(eventId: string, amount: number): void {
    const userId = localStorage.getItem('tusa-user-id') || 'anonymous';
    const donation = {
      userId,
      eventId,
      amount,
      date: new Date().toISOString(),
    };

    this.donations.update(d => [...d, donation]);
    localStorage.setItem('tusa-donations', JSON.stringify(this.donations()));
  }

  getDonationsForEvent(eventId: string): number {
    return this.donations()
      .filter(d => d.eventId === eventId)
      .reduce((sum, d) => sum + d.amount, 0);
  }

  getTotalDonations(): number {
    return this.donations().reduce((sum, d) => sum + d.amount, 0);
  }
}
