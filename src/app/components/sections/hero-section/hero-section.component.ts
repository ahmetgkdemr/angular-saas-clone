import { Component } from '@angular/core';
import { ParticleFieldComponent } from '../../effects/particle-field/particle-field.component';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [ParticleFieldComponent],
  template: `
    <section
      class="relative w-full flex flex-col items-center justify-center overflow-hidden"
      style="background-color: #fff; min-height: 100vh; padding-top: 80px;"
    >
      <app-particle-field [count]="75"></app-particle-field>

      <div class="relative z-10 flex flex-col items-center text-center px-6" style="max-width: 900px">
        <!-- Logo row -->
        <div class="flex items-center gap-2 mb-10" style="animation: float-up 0.7s ease-out 0.1s both">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L4 20h4l1.5-4h5l1.5 4h4L12 2z" fill="url(#hero-a)" />
            <defs>
              <linearGradient id="hero-a" x1="4" y1="2" x2="20" y2="20" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#4285f4" />
                <stop offset="33%" stop-color="#ea4335" />
                <stop offset="66%" stop-color="#fbbc04" />
                <stop offset="100%" stop-color="#34a853" />
              </linearGradient>
            </defs>
          </svg>
          <span style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; font-weight: 500; color: #1a1a1a;">
            Google <span style="font-weight: 400">Antigravity</span>
          </span>
        </div>

        <!-- Headline -->
        <h1
          style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(48px, 7.5vw, 74px); font-weight: 400; line-height: 1.08; letter-spacing: -0.022em; color: #1a1a1a; margin-bottom: 48px; animation: float-up 0.7s ease-out 0.2s both;"
        >
          Experience liftoff with the<br />next-generation IDE
        </h1>

        <!-- CTAs -->
        <div class="flex items-center gap-3 flex-wrap justify-center" style="animation: float-up 0.7s ease-out 0.35s both">
          <a
            href="#"
            class="flex items-center gap-2.5 rounded-full transition-opacity hover:opacity-90"
            style="background-color: #1a1a1a; color: #fff; font-family: 'Google Sans Flex', sans-serif; font-size: 15px; font-weight: 500; padding: 14px 28px; text-decoration: none;"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M0 3.5L10 2v10H0V3.5zM11.5 1.8L24 0v12H11.5V1.8zM0 13h10v10L0 21.5V13zM11.5 13H24v12l-12.5-1.8V13z" />
            </svg>
            Download for Windows
          </a>
          <a
            href="#"
            class="flex items-center gap-2 rounded-full transition-colors"
            (mouseover)="exploreBg = '#e8eaed'"
            (mouseout)="exploreBg = '#f1f3f4'"
            [style.background-color]="exploreBg"
            style="color: #1a1a1a; font-family: 'Google Sans Flex', sans-serif; font-size: 15px; font-weight: 500; padding: 14px 28px; text-decoration: none;"
          >
            Explore use cases
          </a>
        </div>
      </div>
    </section>
  `,
})
export class HeroSectionComponent {
  exploreBg = '#f1f3f4';
}
