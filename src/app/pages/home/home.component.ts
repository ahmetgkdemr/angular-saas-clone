import { Component } from '@angular/core';
import { IntroSectionComponent } from '../../components/sections/intro-section/intro-section.component';
import { HeroSectionComponent } from '../../components/sections/hero-section/hero-section.component';
import { DescriptionSectionComponent } from '../../components/sections/description-section/description-section.component';
import { FeaturesSectionComponent } from '../../components/sections/features-section/features-section.component';
import { PromptSectionComponent } from '../../components/sections/prompt-section/prompt-section.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    IntroSectionComponent,
    HeroSectionComponent,
    DescriptionSectionComponent,
    FeaturesSectionComponent,
    PromptSectionComponent,
  ],
  template: `
    <app-intro-section></app-intro-section>
    <app-hero-section></app-hero-section>
    <app-description-section></app-description-section>
    <app-features-section></app-features-section>
    <app-prompt-section></app-prompt-section>
  `,
})
export class HomeComponent {}
