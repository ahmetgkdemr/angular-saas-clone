import { Component } from '@angular/core';
import { AiPromptBoxComponent } from '../../ui/ai-prompt-box/ai-prompt-box.component';

@Component({
  selector: 'app-prompt-section',
  standalone: true,
  imports: [AiPromptBoxComponent],
  template: `
    <section
      class="w-full py-24 px-6 flex flex-col items-center gap-8"
      style="background-color: #0f0f0f"
    >
      <h2
        class="text-center text-sm tracking-widest uppercase"
        style="color: rgba(255,255,255,0.6); font-family: 'Google Sans Flex', sans-serif"
      >
        Try the AI assistant
      </h2>
      <app-ai-prompt-box placeholder="Ask Antigravity anything..."></app-ai-prompt-box>
    </section>
  `,
})
export class PromptSectionComponent {}
