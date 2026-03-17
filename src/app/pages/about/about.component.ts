import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';

interface MilestoneEvent {
  year: number;
  title: string;
  description: string;
}

interface Statistic {
  label: string;
  value: string;
  icon: string;
}

interface ValueCard {
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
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
            Building the future of software development
          </h1>
          <p
            style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; color: #5f6368; line-height: 1.6; margin-bottom: 32px"
          >
            We're on a mission to empower developers with AI-native tools that make coding faster, smarter, and more intuitive.
          </p>
          <div
            class="flex gap-3 justify-center flex-wrap"
            [@fadeInUp]
            [style.animationDelay.ms]="200"
          >
            <a
              href="/team"
              class="inline-flex items-center rounded-full transition-opacity hover:opacity-90"
              style="background-color: #1a1a1a; color: #fff; font-family: 'Google Sans Flex', sans-serif; font-size: 15px; font-weight: 500; padding: 14px 28px; text-decoration: none;"
            >
              Meet the Team
            </a>
            <a
              href="/contact"
              class="inline-flex items-center rounded-full transition-colors"
              (mouseover)="contactBg = '#e8eaed'"
              (mouseout)="contactBg = '#f1f3f4'"
              [style.background-color]="contactBg"
              style="color: #1a1a1a; font-family: 'Google Sans Flex', sans-serif; font-size: 15px; font-weight: 500; padding: 14px 28px; text-decoration: none;"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      <!-- Company Story Section -->
      <section class="w-full py-20 md:py-32 px-6 md:px-8" style="background-color: #fafafa">
        <div style="max-width: 900px; margin: 0 auto">
          <h2
            style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(28px, 5vw, 48px); font-weight: 400; letter-spacing: -0.018em; color: #1a1a1a; margin-bottom: 32px; text-align: center"
          >
            Our Story
          </h2>

          <div class="space-y-6" [@staggerAnimation]="storyParagraphs">
            <p
              *ngFor="let para of storyParagraphs"
              style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; color: #5f6368; line-height: 1.8; margin-bottom: 24px"
              [@fadeInUp]
            >
              {{ para }}
            </p>
          </div>
        </div>
      </section>

      <!-- Vision & Values Section -->
      <section class="w-full py-20 md:py-32 px-6 md:px-8" style="background-color: #fff">
        <div style="max-width: 1080px; margin: 0 auto">
          <h2
            style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(28px, 5vw, 48px); font-weight: 400; letter-spacing: -0.018em; color: #1a1a1a; margin-bottom: 12px; text-align: center"
          >
            Our Values
          </h2>
          <p
            style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; color: #5f6368; text-align: center; margin-bottom: 48px"
          >
            These principles guide everything we build
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" [@staggerAnimation]="values">
            <div
              *ngFor="let value of values"
              class="rounded-2xl p-8 transition-shadow cursor-default"
              style="background-color: #fafafa; border: 1px solid rgba(0,0,0,0.07)"
              (mouseover)="onCardHover($event, '0 8px 24px rgba(0,0,0,0.1)')"
              (mouseout)="onCardHover($event, 'none')"
              [@fadeInUp]
            >
              <div
                class="flex items-center justify-center w-12 h-12 rounded-xl mb-6"
                style="background: linear-gradient(135deg, #4285f4 0%, #34a853 100%); color: #fff; font-size: 20px"
              >
                {{ value.icon }}
              </div>
              <h3
                style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; font-weight: 500; color: #1a1a1a; margin-bottom: 12px"
              >
                {{ value.title }}
              </h3>
              <p
                style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; line-height: 1.6"
              >
                {{ value.description }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Timeline Section -->
      <section class="w-full py-20 md:py-32 px-6 md:px-8" style="background-color: #fafafa">
        <div style="max-width: 900px; margin: 0 auto">
          <h2
            style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(28px, 5vw, 48px); font-weight: 400; letter-spacing: -0.018em; color: #1a1a1a; margin-bottom: 12px; text-align: center"
          >
            Our Journey
          </h2>
          <p
            style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; color: #5f6368; text-align: center; margin-bottom: 48px"
          >
            Major milestones and moments that shaped us
          </p>

          <div class="relative" style="padding: 0 20px">
            <!-- Timeline line -->
            <div
              style="position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; background: linear-gradient(to bottom, #4285f4, #34a853, #fbbc04); transform: translateX(-50%)"
              class="hidden lg:block"
            ></div>

            <div class="space-y-12" [@staggerAnimation]="milestones">
              <div
                *ngFor="let event of milestones; let i = index"
                class="relative"
                [ngClass]="{ 'lg:pr-1/2': i % 2 === 0, 'lg:pl-1/2': i % 2 === 1 }"
                [@fadeInUp]
              >
                <!-- Desktop alternating layout -->
                <div
                  *ngIf="i % 2 === 0"
                  class="hidden lg:grid grid-cols-2 gap-8 items-center"
                >
                  <div
                    class="rounded-2xl p-8"
                    style="background-color: #fff; border: 1px solid rgba(0,0,0,0.07)"
                  >
                    <div
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 28px; font-weight: 600; color: #4285f4; margin-bottom: 8px"
                    >
                      {{ event.year }}
                    </div>
                    <h3
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; font-weight: 500; color: #1a1a1a; margin-bottom: 8px"
                    >
                      {{ event.title }}
                    </h3>
                    <p
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; line-height: 1.6"
                    >
                      {{ event.description }}
                    </p>
                  </div>
                  <div></div>
                </div>

                <div
                  *ngIf="i % 2 === 1"
                  class="hidden lg:grid grid-cols-2 gap-8 items-center"
                >
                  <div></div>
                  <div
                    class="rounded-2xl p-8"
                    style="background-color: #fff; border: 1px solid rgba(0,0,0,0.07)"
                  >
                    <div
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 28px; font-weight: 600; color: #34a853; margin-bottom: 8px"
                    >
                      {{ event.year }}
                    </div>
                    <h3
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; font-weight: 500; color: #1a1a1a; margin-bottom: 8px"
                    >
                      {{ event.title }}
                    </h3>
                    <p
                      style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; line-height: 1.6"
                    >
                      {{ event.description }}
                    </p>
                  </div>
                </div>

                <!-- Mobile layout -->
                <div
                  class="lg:hidden rounded-2xl p-6"
                  style="background-color: #fff; border: 1px solid rgba(0,0,0,0.07)"
                >
                  <div
                    style="font-family: 'Google Sans Flex', sans-serif; font-size: 24px; font-weight: 600; color: #4285f4; margin-bottom: 8px"
                  >
                    {{ event.year }}
                  </div>
                  <h3
                    style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; font-weight: 500; color: #1a1a1a; margin-bottom: 8px"
                  >
                    {{ event.title }}
                  </h3>
                  <p
                    style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; line-height: 1.6"
                  >
                    {{ event.description }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Statistics Section -->
      <section class="w-full py-20 md:py-32 px-6 md:px-8" style="background-color: #fff">
        <div style="max-width: 1080px; margin: 0 auto">
          <h2
            style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(28px, 5vw, 48px); font-weight: 400; letter-spacing: -0.018em; color: #1a1a1a; margin-bottom: 48px; text-align: center"
          >
            By the Numbers
          </h2>

          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6" [@staggerAnimation]="stats">
            <div
              *ngFor="let stat of stats"
              class="text-center p-4 rounded-xl transition-transform hover:scale-105"
              [@fadeInUp]
            >
              <div
                style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: #4285f4; margin-bottom: 8px"
              >
                {{ stat.icon }}
              </div>
              <div
                style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(24px, 4vw, 36px); font-weight: 600; color: #1a1a1a; margin-bottom: 8px"
              >
                {{ stat.value }}
              </div>
              <p
                style="font-family: 'Google Sans Flex', sans-serif; font-size: 13px; color: #5f6368; line-height: 1.4"
              >
                {{ stat.label }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section
        class="w-full py-20 md:py-32 px-6 md:px-8"
        style="background: linear-gradient(135deg, #4285f4 0%, #34a853 100%)"
      >
        <div class="max-w-3xl mx-auto text-center" [@fadeInUp]>
          <h2
            style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(28px, 5vw, 44px); font-weight: 400; letter-spacing: -0.018em; color: #fff; margin-bottom: 16px"
          >
            Ready to transform your development workflow?
          </h2>
          <p
            style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; color: rgba(255,255,255,0.9); margin-bottom: 32px; line-height: 1.6"
          >
            Join thousands of developers already using Antigravity to build better software faster.
          </p>
          <div class="flex gap-3 justify-center flex-wrap">
            <a
              href="/contact"
              class="inline-flex items-center rounded-full transition-opacity hover:opacity-90"
              style="background-color: #fff; color: #4285f4; font-family: 'Google Sans Flex', sans-serif; font-size: 15px; font-weight: 500; padding: 14px 28px; text-decoration: none;"
            >
              Contact Sales
            </a>
            <a
              href="#"
              class="inline-flex items-center rounded-full transition-colors"
              (mouseover)="demoHoverBg = 'rgba(255,255,255,0.2)'"
              (mouseout)="demoHoverBg = 'rgba(255,255,255,0.1)'"
              [style.background-color]="demoHoverBg"
              style="color: #fff; font-family: 'Google Sans Flex', sans-serif; font-size: 15px; font-weight: 500; padding: 14px 28px; text-decoration: none; border: 1px solid rgba(255,255,255,0.3);"
            >
              Schedule Demo
            </a>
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
export class AboutComponent implements OnInit, OnDestroy {
  contactBg = '#f1f3f4';
  demoHoverBg = 'rgba(255,255,255,0.1)';

  storyParagraphs = [
    "Founded in 2020, Antigravity emerged from a simple observation: developers spend more time context-switching and boilerplate than actually solving problems. Our founders, frustrated by the limitations of existing tools, decided to build something radically different.",
    "What started as a side project quickly evolved into a full-featured IDE built from the ground up for the AI era. We focused on creating an experience where AI feels like a natural extension of your thinking, not an afterthought bolted on top of legacy architecture.",
    "Today, we're proud to serve developers across startups, agencies, and enterprises who believe that the future of software development lies in seamless human-AI collaboration. Our mission is to make every developer 10x more productive, regardless of their experience level.",
  ];

  values: ValueCard[] = [
    {
      title: 'AI First',
      description:
        'Everything we build is designed with AI at its core, not as an add-on. Our entire architecture is optimized for model awareness.',
      icon: '🤖',
    },
    {
      title: 'Developer Joy',
      description:
        'We believe great tools should delight. From animations to interactions, every detail is crafted for an exceptional experience.',
      icon: '✨',
    },
    {
      title: 'Privacy & Trust',
      description:
        'Your code is yours. We give you control over what data is shared, with on-device models for sensitive work.',
      icon: '🔒',
    },
    {
      title: 'Continuous Innovation',
      description:
        'The AI landscape moves fast. We iterate rapidly to bring the latest models and techniques to your fingertips.',
      icon: '🚀',
    },
  ];

  milestones: MilestoneEvent[] = [
    {
      year: 2020,
      title: 'Founded',
      description: 'Antigravity is born with a vision to revolutionize how developers code.',
    },
    {
      year: 2021,
      title: 'Beta Launch',
      description: 'We launch our closed beta with 500 early adopters, refining the experience based on real feedback.',
    },
    {
      year: 2022,
      title: 'Series A',
      description: 'Securing $15M in Series A funding to expand our team and accelerate product development.',
    },
    {
      year: 2023,
      title: 'Public Release',
      description:
        'Antigravity becomes publicly available. Thousands of developers start their journey with us.',
    },
    {
      year: 2024,
      title: '100K Users',
      description: 'We celebrate reaching 100,000 active developers on our platform within the first year of public release.',
    },
    {
      year: 2025,
      title: 'Enterprise Edition',
      description:
        'Launch of Antigravity Enterprise with advanced security, compliance, and team management features.',
    },
  ];

  stats: Statistic[] = [
    { label: 'Active Users', value: '100K+', icon: '👥' },
    { label: 'Lines of Code Generated', value: '500M+', icon: '📝' },
    { label: 'Countries', value: '150+', icon: '🌍' },
    { label: 'Hours Saved', value: '5M+', icon: '⏱️' },
    { label: 'Developer Happiness', value: '98%', icon: '😊' },
    { label: 'Uptime', value: '99.99%', icon: '✅' },
  ];

  ngOnInit() {
    window.scrollTo(0, 0);
  }

  ngOnDestroy() {}

  onCardHover(event: MouseEvent, shadow: string) {
    (event.currentTarget as HTMLElement).style.boxShadow = shadow;
  }
}
