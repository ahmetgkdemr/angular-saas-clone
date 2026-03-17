import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  id?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private supportedTopics = [
    'General Inquiry',
    'Sales',
    'Support',
    'Partnership',
    'Press',
    'Bug Report',
    'Feature Request',
  ];

  getTopics(): Observable<string[]> {
    return of(this.supportedTopics);
  }

  submitContactForm(data: ContactFormData): Observable<ContactResponse> {
    // Simulate API call with delay
    console.log('Contact form submitted:', data);

    return of({
      success: true,
      message: 'Thank you for reaching out! We\'ll get back to you within 24 hours.',
      id: this.generateId(),
    }).pipe(delay(1500));
  }

  private generateId(): string {
    return 'MSG-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }
}
