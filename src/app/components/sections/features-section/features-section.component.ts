import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Feature {
  iconSvg: string;
  title: string;
  desc: string;
}

@Component({
  selector: 'app-features-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="features" class="w-full py-28 px-8 md:px-16" style="background-color: #fafafa">
      <div style="max-width: 1080px; margin: 0 auto">
        <p class="mb-3" style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: #5f6368">
          Platform
        </p>
        <h2 class="mb-16" style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(28px, 4vw, 44px); font-weight: 400; letter-spacing: -0.018em; color: #1a1a1a; line-height: 1.18">
          Everything you need to ship faster
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            *ngFor="let f of features"
            class="rounded-2xl p-6 transition-shadow cursor-default"
            style="background-color: #fff; border: 1px solid rgba(0,0,0,0.07)"
            (mouseover)="onCardHover($event, '0 4px 20px rgba(0,0,0,0.08)')"
            (mouseout)="onCardHover($event, 'none')"
          >
            <div
              class="flex items-center justify-center w-10 h-10 rounded-xl mb-4"
              style="background-color: #f1f3f4; color: #1a1a1a"
              [innerHTML]="f.iconSvg"
            ></div>
            <h3 style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; font-weight: 500; color: #1a1a1a; margin-bottom: 8px">
              {{ f.title }}
            </h3>
            <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; line-height: 1.6">
              {{ f.desc }}
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class FeaturesSectionComponent {
  features: Feature[] = [
    {
      iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
      title: 'AI-native editing',
      desc: 'Every keystroke is model-aware. Antigravity predicts your next move across files, tests, and configs.',
    },
    {
      iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="6" height="6"/><rect x="9" y="3" width="6" height="6"/><rect x="16" y="3" width="6" height="6"/><rect x="2" y="10" width="6" height="6"/><rect x="9" y="10" width="6" height="6"/><rect x="16" y="10" width="6" height="6"/></svg>`,
      title: 'Multi-file agents',
      desc: 'Spin up agents that plan, execute, and validate changes across your entire repository autonomously.',
    },
    {
      iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
      title: 'Integrated terminal',
      desc: 'Run commands, watch tests, and stream logs — all in the same surface as your code.',
    },
    {
      iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>`,
      title: 'Context-aware diffs',
      desc: 'See exactly what changed and why. Every AI edit comes with an explanation and a one-click undo.',
    },
    {
      iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
      title: 'Private by design',
      desc: 'Your code never leaves your machine without permission. On-device models available for sensitive work.',
    },
    {
      iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
      title: 'Continuous learning',
      desc: 'Antigravity learns your codebase conventions and improves with every session.',
    },
  ];

  onCardHover(event: MouseEvent, shadow: string) {
    (event.currentTarget as HTMLElement).style.boxShadow = shadow;
  }
}
