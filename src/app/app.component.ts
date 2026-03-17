import { Component } from '@angular/core';
import { HeaderComponent } from './components/layout/header/header.component';
import { IntroSectionComponent } from './components/sections/intro-section/intro-section.component';
import { HeroSectionComponent } from './components/sections/hero-section/hero-section.component';
import { DescriptionSectionComponent } from './components/sections/description-section/description-section.component';
import { FeaturesSectionComponent } from './components/sections/features-section/features-section.component';
import { PricingSectionComponent } from './components/sections/pricing-section/pricing-section.component';
import { BlogSectionComponent } from './components/sections/blog-section/blog-section.component';
import { PromptSectionComponent } from './components/sections/prompt-section/prompt-section.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    IntroSectionComponent,
    HeroSectionComponent,
    DescriptionSectionComponent,
    FeaturesSectionComponent,
    PricingSectionComponent,
    BlogSectionComponent,
    PromptSectionComponent,
  ],
  template: `
    <main>
      <app-header></app-header>
      <app-intro-section></app-intro-section>
      <app-hero-section></app-hero-section>
      <app-description-section></app-description-section>
      <app-features-section></app-features-section>
      <app-pricing-section></app-pricing-section>
      <app-blog-section></app-blog-section>
      <app-prompt-section></app-prompt-section>
    </main>
  `,
})
export class AppComponent {}
