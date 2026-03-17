import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface PricingTier {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  cta: string;
  ctaBg: string;
  ctaColor: string;
  popular: boolean;
  features: string[];
}

interface Feature {
  name: string;
  description: string;
  starter: boolean;
  professional: boolean;
  enterprise: boolean;
  [key: string]: string | boolean;
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Hero Section -->
    <section class="w-full py-20 px-4 md:px-8 lg:px-16" style="background-color: #fff">
      <div style="max-width: 1200px; margin: 0 auto">
        <div class="text-center mb-16">
          <p class="mb-3" style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: #5f6368">
            Pricing Plans
          </p>
          <h1 class="mb-4" style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(32px, 5vw, 48px); font-weight: 400; letter-spacing: -0.02em; color: #1a1a1a; line-height: 1.2">
            Transparent pricing for every team size
          </h1>
          <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; color: #5f6368; line-height: 1.6; max-width: 600px; margin: 0 auto">
            Choose the perfect plan to unlock your team's potential. All plans include a 14-day free trial.
          </p>
        </div>

        <!-- Pricing Toggle -->
        <div class="flex items-center justify-center gap-4 mb-16">
          <span [style.color]="billingPeriod === 'monthly' ? '#1a1a1a' : '#5f6368'" style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500">
            Monthly
          </span>
          <button
            (click)="toggleBilling()"
            class="relative w-14 h-7 rounded-full transition-all"
            [style.background-color]="billingPeriod === 'yearly' ? '#1a1a1a' : '#e8eaed'"
            style="border: none; cursor: pointer"
          >
            <span
              class="absolute top-1 w-5 h-5 rounded-full transition-transform"
              [style.left]="billingPeriod === 'yearly' ? '28px' : '2px'"
              style="background-color: #fff"
            ></span>
          </button>
          <span [style.color]="billingPeriod === 'yearly' ? '#1a1a1a' : '#5f6368'" style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500">
            Yearly
            <span style="color: #34a853; margin-left: 4px">Save 20%</span>
          </span>
        </div>

        <!-- Pricing Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <div
            *ngFor="let tier of pricingTiers"
            class="rounded-2xl p-8 flex flex-col transition-all hover:shadow-xl"
            [style.border]="tier.popular ? '2px solid #1a1a1a' : '1px solid rgba(0,0,0,0.08)'"
            [style.transform]="tier.popular ? 'scale(1.02)' : 'scale(1)'"
            style="background-color: #fff; position: relative"
          >
            <!-- Popular Badge -->
            <div *ngIf="tier.popular" class="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span class="px-3 py-1 rounded-full text-xs font-medium" style="background-color: #1a1a1a; color: #fff; font-family: 'Google Sans Flex', sans-serif">
                Most Popular
              </span>
            </div>

            <!-- Plan Header -->
            <div class="mb-8">
              <h3 style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; font-weight: 500; color: #1a1a1a; margin-bottom: 12px">
                {{ tier.name }}
              </h3>
              <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; margin-bottom: 16px">
                {{ tier.description }}
              </p>
              <div class="flex items-baseline gap-2">
                <span style="font-family: 'Google Sans Flex', sans-serif; font-size: 40px; font-weight: 400; color: #1a1a1a; letter-spacing: -0.02em">
                  {{ tier.price === 0 ? 'Free' : '$' + getDisplayPrice(tier) }}
                </span>
                <span *ngIf="tier.price > 0" style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368">
                  {{ tier.period }}
                </span>
              </div>
              <p *ngIf="billingPeriod === 'yearly' && tier.price > 0" style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; color: #34a853; margin-top: 8px">
                Save {{ Math.floor(tier.price * 12 * 0.2) }}/year compared to monthly
              </p>
            </div>

            <!-- Features List -->
            <ul class="flex flex-col gap-4 mb-8 flex-1" style="list-style: none; padding: 0; margin: 0">
              <li *ngFor="let feature of tier.features" class="flex items-start gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34a853" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-top: 2px; flex-shrink: 0">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #3c4043">{{ feature }}</span>
              </li>
            </ul>

            <!-- CTA Button -->
            <button
              (click)="onCtaClick(tier.name)"
              class="w-full rounded-full py-3 font-medium transition-all hover:opacity-90 active:scale-95"
              [style.background-color]="tier.ctaBg"
              [style.color]="tier.ctaColor"
              style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; border: none; cursor: pointer"
            >
              {{ tier.cta }}
            </button>
          </div>
        </div>

        <!-- Feature Comparison Table -->
        <div class="mt-20">
          <h2 class="text-center mb-12" style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(28px, 4vw, 36px); font-weight: 400; letter-spacing: -0.018em; color: #1a1a1a">
            Complete feature comparison
          </h2>

          <!-- Mobile: Stacked Cards -->
          <div class="md:hidden space-y-6">
            <div *ngFor="let feature of allFeatures" class="rounded-2xl p-6" style="background-color: #fafafa; border: 1px solid rgba(0,0,0,0.07)">
              <div class="flex items-center justify-between mb-4">
                <h4 style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; color: #1a1a1a">
                  {{ feature.name }}
                </h4>
                <button
                  (click)="toggleTooltip(feature.name)"
                  class="text-gray-400 hover:text-gray-600 transition-colors"
                  style="background: none; border: none; cursor: pointer; font-size: 18px"
                >
                  ℹ️
                </button>
              </div>
              <div *ngIf="expandedTooltips.has(feature.name)" class="mb-4 p-3 rounded bg-blue-50 border-l-2" style="border-left-color: #4285f4">
                <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; color: #1a1a1a; margin: 0">
                  {{ feature.description }}
                </p>
              </div>
              <div class="space-y-3">
                <div *ngFor="let tier of pricingTiers" class="flex items-center justify-between">
                  <span style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; color: #5f6368">
                    {{ tier.name }}
                  </span>
                  <svg *ngIf="feature[tier.id]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34a853" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span *ngIf="!feature[tier.id]" style="color: #ccc">—</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Desktop: Table -->
          <div class="hidden md:block overflow-x-auto rounded-2xl border" style="border-color: rgba(0,0,0,0.07)">
            <table class="w-full" style="background-color: #fff">
              <thead>
                <tr style="border-bottom: 1px solid rgba(0,0,0,0.07)">
                  <th style="padding: 16px; text-align: left; font-family: 'Google Sans Flex', sans-serif; font-size: 12px; font-weight: 600; color: #5f6368; text-transform: uppercase; letter-spacing: 0.05em">
                    Feature
                  </th>
                  <th *ngFor="let tier of pricingTiers" style="padding: 16px; text-align: center; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; color: #1a1a1a">
                    {{ tier.name }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let feature of allFeatures" style="border-bottom: 1px solid rgba(0,0,0,0.04)">
                  <td style="padding: 16px; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #1a1a1a; font-weight: 500">
                    <div class="flex items-center gap-2">
                      <span>{{ feature.name }}</span>
                      <button
                        (click)="toggleTooltip(feature.name)"
                        class="text-gray-400 hover:text-gray-600 transition-colors"
                        style="background: none; border: none; cursor: pointer; font-size: 14px; padding: 0"
                      >
                        ℹ️
                      </button>
                    </div>
                    <div *ngIf="expandedTooltips.has(feature.name)" class="mt-3 p-2 rounded text-xs" style="background-color: #f0f4ff; color: #1a1a1a">
                      {{ feature.description }}
                    </div>
                  </td>
                  <td *ngFor="let tier of pricingTiers" style="padding: 16px; text-align: center">
                    <svg *ngIf="feature[tier.id]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34a853" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span *ngIf="!feature[tier.id]" style="color: #ccc; font-size: 20px">—</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- FAQ Section -->
        <div class="mt-20 py-16">
          <h2 class="text-center mb-12" style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(28px, 4vw, 36px); font-weight: 400; letter-spacing: -0.018em; color: #1a1a1a">
            Frequently asked questions
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div *ngFor="let faq of faqs" class="rounded-xl p-6" style="background-color: #fafafa">
              <h3 style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 600; color: #1a1a1a; margin-bottom: 8px">
                {{ faq.question }}
              </h3>
              <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 13px; color: #5f6368; line-height: 1.6; margin: 0">
                {{ faq.answer }}
              </p>
            </div>
          </div>
        </div>

        <!-- CTA Section -->
        <div class="mt-20 py-16 rounded-2xl text-center" style="background: linear-gradient(135deg, #4285f4 0%, #ea4335 25%, #fbbc04 50%, #34a853 75%, #ea4335 100%); background-size: 200% 200%">
          <h2 class="mb-4" style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(24px, 4vw, 32px); font-weight: 400; letter-spacing: -0.018em; color: #fff">
            Ready to get started?
          </h2>
          <p class="mb-8" style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; color: rgba(255,255,255,0.9); line-height: 1.6">
            Join thousands of teams already using our platform to build better software faster.
          </p>
          <button
            (click)="onStartTrialClick()"
            class="px-8 py-3 rounded-full font-medium transition-all hover:opacity-90 active:scale-95"
            style="background-color: #fff; color: #1a1a1a; border: none; cursor: pointer; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500"
          >
            Start your free trial
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host ::ng-deep {
      --gradient-google: linear-gradient(135deg, #4285f4 0%, #ea4335 25%, #fbbc04 50%, #34a853 75%, #ea4335 100%);
    }

    button:focus {
      outline: 2px solid #4285f4;
      outline-offset: 2px;
    }

    @media (prefers-reduced-motion: no-preference) {
      .pricing-card {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .pricing-card:hover {
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      }
    }
  `],
})
export class PricingComponent implements OnInit {
  billingPeriod: 'monthly' | 'yearly' = 'monthly';
  expandedTooltips = new Set<string>();
  Math = Math;

  pricingTiers: PricingTier[] = [
    {
      id: 'starter',
      name: 'Starter',
      price: 0,
      period: 'Forever free',
      description: 'Perfect for learning and personal projects',
      cta: 'Get started for free',
      ctaBg: '#f1f3f4',
      ctaColor: '#1a1a1a',
      popular: false,
      features: [
        '50 AI requests / day',
        'Single-file editing',
        'Basic terminal access',
        'Community support',
        'Standard model access',
      ],
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 20,
      period: '/ month',
      description: 'For professionals who ship every day',
      cta: 'Start free trial',
      ctaBg: '#1a1a1a',
      ctaColor: '#fff',
      popular: true,
      features: [
        'Unlimited AI requests',
        'Multi-file agents',
        'Priority model access',
        'Context up to 200k tokens',
        'Priority email support',
        'Advanced analytics',
      ],
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 100,
      period: '/ month',
      description: 'For teams that need custom solutions',
      cta: 'Contact sales',
      ctaBg: '#f1f3f4',
      ctaColor: '#1a1a1a',
      popular: false,
      features: [
        'Everything in Professional',
        'Shared agent sessions',
        'Admin & audit controls',
        'SSO / SAML integration',
        '24/7 dedicated support',
        'Custom integrations',
      ],
    },
  ];

  allFeatures: Feature[] = [
    {
      name: 'AI Requests',
      description: 'Number of AI-powered operations you can perform per day or unlimited access',
      starter: true,
      professional: true,
      enterprise: true,
    },
    {
      name: 'Multi-File Editing',
      description: 'Edit and manage multiple files simultaneously in a single session',
      starter: false,
      professional: true,
      enterprise: true,
    },
    {
      name: 'Agent System',
      description: 'Autonomous agents that can plan and execute complex tasks across your codebase',
      starter: false,
      professional: true,
      enterprise: true,
    },
    {
      name: 'Priority Model Access',
      description: 'Get priority queue access to the latest and most capable AI models',
      starter: false,
      professional: true,
      enterprise: true,
    },
    {
      name: 'Context Window',
      description: 'Maximum amount of code context you can include in a single request',
      starter: true,
      professional: true,
      enterprise: true,
    },
    {
      name: 'Terminal Integration',
      description: 'Run and debug code directly from the editor with integrated terminal',
      starter: true,
      professional: true,
      enterprise: true,
    },
    {
      name: 'Shared Sessions',
      description: 'Collaborate with team members in real-time on shared editing sessions',
      starter: false,
      professional: false,
      enterprise: true,
    },
    {
      name: 'Admin Controls',
      description: 'Manage team members, permissions, and audit logs for enterprise security',
      starter: false,
      professional: false,
      enterprise: true,
    },
    {
      name: 'SSO / SAML',
      description: 'Enterprise-grade authentication with single sign-on capabilities',
      starter: false,
      professional: false,
      enterprise: true,
    },
    {
      name: 'Custom Integrations',
      description: 'Build custom workflows and integrations tailored to your needs',
      starter: false,
      professional: false,
      enterprise: true,
    },
    {
      name: 'API Access',
      description: 'Full REST API access to automate and integrate with your tools',
      starter: false,
      professional: false,
      enterprise: true,
    },
    {
      name: 'Support',
      description: 'Level of priority given to your support requests and response times',
      starter: true,
      professional: true,
      enterprise: true,
    },
  ];

  faqs = [
    {
      question: 'Can I switch plans anytime?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect at your next billing cycle with prorated adjustments.',
    },
    {
      question: 'Is there a free trial?',
      answer: 'All paid plans include a 14-day free trial. No credit card required to start.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, wire transfers, and purchase orders for enterprise customers.',
    },
    {
      question: 'Do you offer annual discounts?',
      answer: 'Yes! Switch to yearly billing and save 20% on all plans. Perfect for commitment-ready teams.',
    },
    {
      question: 'What happens if I exceed my request limit?',
      answer: 'We\'ll notify you when approaching limits. You can upgrade anytime, and unused credits roll over.',
    },
    {
      question: 'Do you have volume discounts?',
      answer: 'Yes, contact our sales team for custom pricing if you\'re interested in 10+ seats or more.',
    },
  ];

  ngOnInit() {
    // Component initialization
  }

  toggleBilling() {
    this.billingPeriod = this.billingPeriod === 'monthly' ? 'yearly' : 'monthly';
  }

  getDisplayPrice(tier: PricingTier): number {
    if (tier.price === 0) return 0;
    if (this.billingPeriod === 'yearly') {
      return Math.floor(tier.price * 12 * 0.8); // 20% discount for yearly
    }
    return tier.price;
  }

  toggleTooltip(featureName: string) {
    if (this.expandedTooltips.has(featureName)) {
      this.expandedTooltips.delete(featureName);
    } else {
      this.expandedTooltips.add(featureName);
    }
  }

  onCtaClick(tierName: string) {
    console.log(`CTA clicked for ${tierName} plan`);
    // In a real app, this would navigate to signup or contact page
    alert(`Getting started with ${tierName} plan...`);
  }

  onStartTrialClick() {
    console.log('Start trial clicked');
    // In a real app, this would navigate to signup
    alert('Starting your free trial...');
  }
}
