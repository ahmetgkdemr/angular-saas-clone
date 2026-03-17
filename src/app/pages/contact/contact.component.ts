import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';
import { ContactService } from '../../services/contact.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

interface FAQ {
  id: number;
  question: string;
  answer: string;
  expanded: boolean;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  providers: [ContactService],
  template: `
    <div class="w-full bg-white">
      <!-- Hero Section -->
      <section
        class="relative w-full flex flex-col items-center justify-center overflow-hidden py-20 md:py-32"
        style="background: linear-gradient(135deg, #f0f4ff 0%, #fff 100%)"
      >
        <div class="max-w-4xl px-6 md:px-8 text-center" [@fadeInUp]>
          <h1
            style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(36px, 6vw, 60px); font-weight: 400; line-height: 1.1; letter-spacing: -0.018em; color: #1a1a1a; margin-bottom: 24px"
          >
            Get in Touch
          </h1>
          <p
            style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; color: #5f6368; line-height: 1.6"
          >
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      <!-- Main Contact Section -->
      <section class="w-full py-20 md:py-32 px-6 md:px-8" style="background-color: #fafafa">
        <div style="max-width: 1080px; margin: 0 auto">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <!-- Contact Info Column -->
            <div [@fadeInUp]>
              <div class="mb-12">
                <h2
                  style="font-family: 'Google Sans Flex', sans-serif; font-size: 24px; font-weight: 500; color: #1a1a1a; margin-bottom: 24px"
                >
                  Contact Information
                </h2>

                <!-- Email -->
                <div class="mb-8">
                  <div style="display: flex; gap: 12px; margin-bottom: 12px">
                    <div style="flex-shrink: 0; font-size: 20px">📧</div>
                    <div>
                      <h3
                        style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; color: #1a1a1a; margin-bottom: 4px"
                      >
                        Email
                      </h3>
                      <a
                        href="mailto:hello&#64;antigravity.dev"
                        style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #4285f4; text-decoration: none"
                      >
                        hello&#64;antigravity.dev
                      </a>
                    </div>
                  </div>
                </div>

                <!-- Phone -->
                <div class="mb-8">
                  <div style="display: flex; gap: 12px; margin-bottom: 12px">
                    <div style="flex-shrink: 0; font-size: 20px">📞</div>
                    <div>
                      <h3
                        style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; color: #1a1a1a; margin-bottom: 4px"
                      >
                        Phone
                      </h3>
                      <a
                        href="tel:+1-555-123-4567"
                        style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #4285f4; text-decoration: none"
                      >
                        +1 (555) 123-4567
                      </a>
                    </div>
                  </div>
                </div>

                <!-- Address -->
                <div class="mb-8">
                  <div style="display: flex; gap: 12px; margin-bottom: 12px">
                    <div style="flex-shrink: 0; font-size: 20px">📍</div>
                    <div>
                      <h3
                        style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; color: #1a1a1a; margin-bottom: 4px"
                      >
                        Office
                      </h3>
                      <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; line-height: 1.6">
                        123 Innovation Drive<br />
                        San Francisco, CA 94105<br />
                        United States
                      </p>
                    </div>
                  </div>
                </div>

                <!-- Business Hours -->
                <div class="mb-8">
                  <div style="display: flex; gap: 12px; margin-bottom: 12px">
                    <div style="flex-shrink: 0; font-size: 20px">🕐</div>
                    <div>
                      <h3
                        style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; color: #1a1a1a; margin-bottom: 4px"
                      >
                        Business Hours
                      </h3>
                      <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368">
                        Monday - Friday: 9:00 AM - 6:00 PM PST<br />
                        Saturday - Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Social Links -->
              <div>
                <h2
                  style="font-family: 'Google Sans Flex', sans-serif; font-size: 24px; font-weight: 500; color: #1a1a1a; margin-bottom: 16px"
                >
                  Follow Us
                </h2>
                <div class="flex gap-3 flex-wrap">
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center justify-center w-10 h-10 rounded-full transition-colors"
                    style="background-color: #e8eaed; color: #1a1a1a"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path
                        d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7s1.1 1.5 1.5 3c.5-2 .5-4 0-6z"
                      />
                    </svg>
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center justify-center w-10 h-10 rounded-full transition-colors"
                    style="background-color: #e8eaed; color: #1a1a1a"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path
                        d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                      />
                    </svg>
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center justify-center w-10 h-10 rounded-full transition-colors"
                    style="background-color: #e8eaed; color: #1a1a1a"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path
                        d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <!-- Contact Form Column -->
            <div class="lg:col-span-2" [@fadeInUp]>
              <div
                class="rounded-2xl p-8 md:p-12"
                style="background-color: #fff; border: 1px solid rgba(0,0,0,0.07)"
              >
                <!-- Success Message -->
                <div
                  *ngIf="submitSuccess"
                  class="mb-6 p-4 rounded-lg"
                  style="background-color: #e6f4ea; border: 1px solid #81c995; color: #137333"
                  [@fadeInUp]
                >
                  <div style="font-family: 'Google Sans Flex', sans-serif; font-weight: 500; margin-bottom: 4px">
                    ✓ Message Sent Successfully!
                  </div>
                  <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                </div>

                <!-- Error Message -->
                <div
                  *ngIf="submitError"
                  class="mb-6 p-4 rounded-lg"
                  style="background-color: #fce8e6; border: 1px solid #f4cccc; color: #c5221f"
                  [@fadeInUp]
                >
                  <div style="font-family: 'Google Sans Flex', sans-serif; font-weight: 500; margin-bottom: 4px">
                    ✕ Something Went Wrong
                  </div>
                  <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px">
                    {{ submitError }}
                  </p>
                </div>

                <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" *ngIf="!submitSuccess">
                  <!-- Name Field -->
                  <div class="mb-6">
                    <label
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; color: #1a1a1a; display: block; margin-bottom: 8px"
                    >
                      Full Name <span style="color: #ea4335">*</span>
                    </label>
                    <input
                      type="text"
                      formControlName="name"
                      placeholder="John Doe"
                      style="width: 100%; padding: 12px 14px; border: 1px solid rgba(0,0,0,0.12); border-radius: 8px; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #1a1a1a; background-color: #fff; box-sizing: border-box"
                    />
                    <div
                      *ngIf="isFieldInvalid('name')"
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; color: #ea4335; margin-top: 4px"
                    >
                      <span *ngIf="getFieldError('name', 'required')">Name is required</span>
                    </div>
                  </div>

                  <!-- Email Field -->
                  <div class="mb-6">
                    <label
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; color: #1a1a1a; display: block; margin-bottom: 8px"
                    >
                      Email Address <span style="color: #ea4335">*</span>
                    </label>
                    <input
                      type="email"
                      formControlName="email"
                      placeholder="john@example.com"
                      style="width: 100%; padding: 12px 14px; border: 1px solid rgba(0,0,0,0.12); border-radius: 8px; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #1a1a1a; background-color: #fff; box-sizing: border-box"
                    />
                    <div
                      *ngIf="isFieldInvalid('email')"
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; color: #ea4335; margin-top: 4px"
                    >
                      <span *ngIf="getFieldError('email', 'required')">Email is required</span>
                      <span *ngIf="getFieldError('email', 'email')">Please enter a valid email</span>
                    </div>
                  </div>

                  <!-- Phone Field -->
                  <div class="mb-6">
                    <label
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; color: #1a1a1a; display: block; margin-bottom: 8px"
                    >
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      formControlName="phone"
                      placeholder="+1 (555) 123-4567"
                      style="width: 100%; padding: 12px 14px; border: 1px solid rgba(0,0,0,0.12); border-radius: 8px; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #1a1a1a; background-color: #fff; box-sizing: border-box"
                    />
                  </div>

                  <!-- Subject Field -->
                  <div class="mb-6">
                    <label
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; color: #1a1a1a; display: block; margin-bottom: 8px"
                    >
                      Subject <span style="color: #ea4335">*</span>
                    </label>
                    <select
                      formControlName="subject"
                      style="width: 100%; padding: 12px 14px; border: 1px solid rgba(0,0,0,0.12); border-radius: 8px; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #1a1a1a; background-color: #fff; box-sizing: border-box"
                    >
                      <option value="" disabled>Select a subject</option>
                      <option *ngFor="let topic of topics" [value]="topic">
                        {{ topic }}
                      </option>
                    </select>
                    <div
                      *ngIf="isFieldInvalid('subject')"
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; color: #ea4335; margin-top: 4px"
                    >
                      <span *ngIf="getFieldError('subject', 'required')">Subject is required</span>
                    </div>
                  </div>

                  <!-- Message Field -->
                  <div class="mb-6">
                    <label
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; color: #1a1a1a; display: block; margin-bottom: 8px"
                    >
                      Message <span style="color: #ea4335">*</span>
                    </label>
                    <textarea
                      formControlName="message"
                      placeholder="Tell us more about your inquiry..."
                      rows="6"
                      style="width: 100%; padding: 12px 14px; border: 1px solid rgba(0,0,0,0.12); border-radius: 8px; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #1a1a1a; background-color: #fff; resize: vertical; box-sizing: border-box"
                    ></textarea>
                    <div
                      *ngIf="isFieldInvalid('message')"
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; color: #ea4335; margin-top: 4px"
                    >
                      <span *ngIf="getFieldError('message', 'required')">Message is required</span>
                      <span *ngIf="getFieldError('message', 'minlength')">Message must be at least 10 characters</span>
                    </div>
                  </div>

                  <!-- Submit Button -->
                  <button
                    type="submit"
                    [disabled]="contactForm.invalid || isSubmitting"
                    class="w-full rounded-full transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                    style="background-color: #1a1a1a; color: #fff; font-family: 'Google Sans Flex', sans-serif; font-size: 15px; font-weight: 500; padding: 14px 28px; text-decoration: none; border: none; cursor: pointer; box-sizing: border-box"
                  >
                    {{ isSubmitting ? 'Sending...' : 'Send Message' }}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- FAQ Section -->
      <section class="w-full py-20 md:py-32 px-6 md:px-8" style="background-color: #fff">
        <div style="max-width: 900px; margin: 0 auto">
          <h2
            style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(28px, 5vw, 48px); font-weight: 400; letter-spacing: -0.018em; color: #1a1a1a; margin-bottom: 12px; text-align: center"
          >
            Frequently Asked Questions
          </h2>
          <p
            style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; color: #5f6368; text-align: center; margin-bottom: 48px"
          >
            Common questions about working with us
          </p>

          <div class="space-y-4" [@staggerAnimation]="faqs">
            <div
              *ngFor="let faq of faqs"
              class="rounded-xl border overflow-hidden transition-all"
              style="border: 1px solid rgba(0,0,0,0.07)"
              [@fadeInUp]
            >
              <button
                (click)="toggleFaq(faq.id)"
                style="width: 100%; padding: 20px; background-color: #fafafa; border: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; box-sizing: border-box"
              >
                <h3
                  style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; font-weight: 500; color: #1a1a1a; text-align: left; margin: 0"
                >
                  {{ faq.question }}
                </h3>
                <span
                  style="flex-shrink: 0; font-size: 20px; transition: transform 0.3s; display: inline-block"
                  [style.transform]="faq.expanded ? 'rotate(180deg)' : 'rotate(0)'"
                >
                  ▼
                </span>
              </button>
              <div
                *ngIf="faq.expanded"
                style="padding: 20px; background-color: #fff; border-top: 1px solid rgba(0,0,0,0.07); box-sizing: border-box"
                [@fadeInUp]
              >
                <p
                  style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; line-height: 1.6; margin: 0"
                >
                  {{ faq.answer }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.6s ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
    trigger('staggerAnimation', [
      transition(':enter', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger('100ms', [animate('0.6s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))]),
        ], { optional: true }),
      ]),
    ]),
  ],
})
export class ContactComponent implements OnInit, OnDestroy {
  contactForm: FormGroup;
  topics: string[] = [];
  isSubmitting = false;
  submitSuccess = false;
  submitError: string | null = null;

  faqs: FAQ[] = [
    {
      id: 1,
      question: 'What is your typical response time?',
      answer:
        'We aim to respond to all inquiries within 24 business hours. During business hours (9 AM - 6 PM PST, Monday-Friday), you can expect a response within a few hours.',
      expanded: false,
    },
    {
      id: 2,
      question: 'Do you offer free trials?',
      answer:
        'Yes! We offer a 14-day free trial of Antigravity Pro with full access to all features. No credit card required to get started.',
      expanded: false,
    },
    {
      id: 3,
      question: 'Is there a free plan available?',
      answer:
        'Yes, we have a free Community plan with limited features, perfect for individual developers and open-source projects. Check our pricing page for details.',
      expanded: false,
    },
    {
      id: 4,
      question: 'How can I request a feature?',
      answer:
        'You can submit feature requests through our contact form (select "Feature Request" as the subject) or visit our community forum where you can upvote and discuss ideas with other users.',
      expanded: false,
    },
    {
      id: 5,
      question: 'Do you provide API access?',
      answer:
        'For enterprise customers, we provide REST and GraphQL APIs for integration with your existing tools and workflows. Contact our sales team to learn more.',
      expanded: false,
    },
    {
      id: 6,
      question: 'What about data privacy and security?',
      answer:
        'We take security seriously. All data is encrypted in transit and at rest. We comply with GDPR, CCPA, and SOC 2 Type II standards. Your code never leaves your machine without permission.',
      expanded: false,
    },
  ];

  private destroy$ = new Subject<void>();

  constructor(private fb: FormBuilder, private contactService: ContactService) {
    this.contactForm = this.createForm();
  }

  ngOnInit() {
    window.scrollTo(0, 0);

    // Load contact topics
    this.contactService
      .getTopics()
      .pipe(takeUntil(this.destroy$))
      .subscribe((topics) => {
        this.topics = topics;
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private createForm(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string, errorType: string): boolean {
    const field = this.contactForm.get(fieldName);
    return !!(field && field.hasError(errorType) && field.touched);
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.contactForm.controls).forEach((key) => {
        const control = this.contactForm.get(key);
        if (control) {
          control.markAsTouched();
        }
      });
      return;
    }

    this.isSubmitting = true;
    this.submitError = null;

    this.contactService
      .submitContactForm(this.contactForm.value)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.submitSuccess = true;
            this.contactForm.reset();
            setTimeout(() => {
              this.submitSuccess = false;
            }, 5000);
          } else {
            this.submitError = response.message;
          }
          this.isSubmitting = false;
        },
        error: () => {
          this.submitError = 'An error occurred while submitting the form. Please try again.';
          this.isSubmitting = false;
        },
      });
  }

  toggleFaq(id: number) {
    const faq = this.faqs.find((f) => f.id === id);
    if (faq) {
      faq.expanded = !faq.expanded;
    }
  }
}
