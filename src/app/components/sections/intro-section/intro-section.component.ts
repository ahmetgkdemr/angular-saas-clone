import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ParticleFieldComponent } from '../../effects/particle-field/particle-field.component';

@Component({
  selector: 'app-intro-section',
  standalone: true,
  imports: [CommonModule, ParticleFieldComponent],
  template: `
    <section
      *ngIf="visible"
      class="relative w-full flex items-center justify-center overflow-hidden"
      [style.background-color]="'#000'"
      [style.min-height]="'100vh'"
      [style.opacity]="hiding ? '0' : '1'"
      [style.transition]="'opacity 0.7s ease'"
    >
      <app-particle-field [count]="100"></app-particle-field>

      <button
        (click)="dismiss()"
        (mouseover)="dismissBtnBg = '#e8eaed'"
        (mouseout)="dismissBtnBg = '#fff'"
        class="absolute top-6 left-6 z-10 flex items-center gap-2 rounded-full transition-all"
        [style.background-color]="dismissBtnBg"
        style="color: #1a1a1a; font-family: 'Google Sans Flex', sans-serif; font-size: 13px; font-weight: 500; padding: 10px 18px; border: none; cursor: pointer;"
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="5 3 19 12 5 21 5 3"/>
        </svg>
        Play intro
      </button>

      <div
        class="relative z-10 flex items-center gap-4"
        style="animation: scale-in 0.6s cubic-bezier(0.4,0,0.2,1) 0.2s both"
      >
        <svg width="54" height="54" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L4 20h4l1.5-4h5l1.5 4h4L12 2z" fill="url(#intro-a)" />
          <defs>
            <linearGradient id="intro-a" x1="4" y1="2" x2="20" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#4285f4" />
              <stop offset="33%" stop-color="#ea4335" />
              <stop offset="66%" stop-color="#fbbc04" />
              <stop offset="100%" stop-color="#34a853" />
            </linearGradient>
          </defs>
        </svg>
        <div style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(36px,5vw,54px); font-weight: 500; letter-spacing: -0.02em; line-height: 1;">
          <span style="color: #fff">Google </span>
          <span style="color: #9aa0a6">Antigravity</span>
        </div>
      </div>
    </section>
  `,
})
export class IntroSectionComponent {
  visible = true;
  hiding = false;
  dismissBtnBg = '#fff';

  dismiss() {
    this.hiding = true;
    setTimeout(() => { this.visible = false; }, 700);
  }
}
