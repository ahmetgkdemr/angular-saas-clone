import { Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
      { path: 'pricing', loadComponent: () => import('./pages/pricing/pricing.component').then(m => m.PricingComponent) },
      { path: 'blog', loadComponent: () => import('./pages/blog/blog.component').then(m => m.BlogComponent) },
      { path: 'blog/:id', loadComponent: () => import('./pages/blog/blog-detail.component').then(m => m.BlogDetailComponent) },
      { path: 'docs', loadComponent: () => import('./pages/docs/docs.component').then(m => m.DocsComponent) },
      { path: 'docs/:slug', loadComponent: () => import('./pages/docs/docs.component').then(m => m.DocsComponent) },
      { path: 'about', loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent) },
      { path: 'team', loadComponent: () => import('./pages/about/team.component').then(m => m.TeamComponent) },
      { path: 'contact', loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent) },
      { path: 'faq', loadComponent: () => import('./pages/faq/faq.component').then(m => m.FaqComponent) },
      { path: 'case-studies', loadComponent: () => import('./pages/case-studies/case-studies.component').then(m => m.CaseStudiesComponent) },
      { path: 'resources', loadComponent: () => import('./pages/resources/resources.component').then(m => m.ResourcesComponent) },
      { path: 'terms', loadComponent: () => import('./pages/legal/terms.component').then(m => m.TermsComponent) },
      { path: 'privacy', loadComponent: () => import('./pages/legal/privacy.component').then(m => m.PrivacyComponent) },
    ]
  }
];
