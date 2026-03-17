import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Plan {
  name: string;
  price: string;
  period: string;
  desc: string;
  cta: string;
  ctaBg: string;
  ctaColor: string;
  highlight?: boolean;
  features: string[];
}

@Component({
  selector: 'app-pricing-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="pricing" class="w-full py-28 px-8 md:px-16" style="background-color: #fff">
      <div style="max-width: 1080px; margin: 0 auto">
        <p class="mb-3" style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: #5f6368">
          Pricing
        </p>
        <h2 class="mb-16" style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(28px, 4vw, 44px); font-weight: 400; letter-spacing: -0.018em; color: #1a1a1a; line-height: 1.18">
          Simple, transparent pricing
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            *ngFor="let plan of plans"
            class="rounded-2xl p-8 flex flex-col"
            [style.border]="plan.highlight ? '2px solid #1a1a1a' : '1px solid rgba(0,0,0,0.08)'"
            style="background-color: #fff"
          >
            <div class="mb-6">
              <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 13px; font-weight: 500; color: #5f6368; margin-bottom: 8px">
                {{ plan.name }}
              </p>
              <div class="flex items-baseline gap-1">
                <span style="font-family: 'Google Sans Flex', sans-serif; font-size: 36px; font-weight: 400; color: #1a1a1a; letter-spacing: -0.02em">
                  {{ plan.price }}
                </span>
                <span *ngIf="plan.period" style="font-family: 'Google Sans Flex', sans-serif; font-size: 13px; color: #5f6368">
                  {{ plan.period }}
                </span>
              </div>
              <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; margin-top: 8px">
                {{ plan.desc }}
              </p>
            </div>

            <ul class="flex flex-col gap-3 mb-8 flex-1" style="list-style: none; padding: 0; margin: 0">
              <li *ngFor="let feat of plan.features" class="flex items-start gap-2.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34a853" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-top: 3px; flex-shrink: 0">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #3c4043">{{ feat }}</span>
              </li>
            </ul>

            <a
              href="#"
              class="flex items-center justify-center rounded-full py-3 transition-opacity hover:opacity-90"
              [style.background-color]="plan.ctaBg"
              [style.color]="plan.ctaColor"
              style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; text-decoration: none"
            >
              {{ plan.cta }}
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PricingSectionComponent {
  plans: Plan[] = [
    {
      name: 'Personal',
      price: 'Free',
      period: '',
      desc: 'For solo developers exploring Antigravity.',
      cta: 'Get started',
      ctaBg: '#f1f3f4',
      ctaColor: '#1a1a1a',
      features: ['50 AI requests / day', 'Single-file agent', 'Integrated terminal', 'Community support'],
    },
    {
      name: 'Pro',
      price: '$20',
      period: '/ month',
      desc: 'For professionals who ship every day.',
      cta: 'Start free trial',
      ctaBg: '#1a1a1a',
      ctaColor: '#fff',
      highlight: true,
      features: ['Unlimited AI requests', 'Multi-file agents', 'Priority model access', 'Context up to 200k tokens', 'Email support'],
    },
    {
      name: 'Team',
      price: '$40',
      period: '/ seat / month',
      desc: 'For teams building together.',
      cta: 'Contact sales',
      ctaBg: '#f1f3f4',
      ctaColor: '#1a1a1a',
      features: ['Everything in Pro', 'Shared agent sessions', 'Admin & audit controls', 'SSO / SAML', 'Dedicated support'],
    },
  ];
}
