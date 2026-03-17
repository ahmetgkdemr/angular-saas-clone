import { Component } from '@angular/core';
import { FloatingIconsComponent } from '../../effects/floating-icons/floating-icons.component';

@Component({
  selector: 'app-description-section',
  standalone: true,
  imports: [FloatingIconsComponent],
  template: `
    <section class="w-full overflow-hidden py-20" style="background-color: #fff">
      <div class="mb-16">
        <app-floating-icons></app-floating-icons>
      </div>

      <div class="px-8 md:px-16" style="max-width: 920px">
        <p
          style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(30px, 4.5vw, 50px); font-weight: 400; line-height: 1.22; letter-spacing: -0.014em; color: #1a1a1a;"
        >
          Google Antigravity is our agentic development platform, evolving the
          IDE into the agent-first era.
        </p>
      </div>
    </section>
  `,
})
export class DescriptionSectionComponent {}
