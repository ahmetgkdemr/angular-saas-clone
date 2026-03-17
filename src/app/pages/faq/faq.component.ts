import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FaqService, FaqItem, FaqCategory } from '../../services/faq.service';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, FormsModule],
  animations: [
    trigger('expandCollapse', [
      state('collapsed', style({
        height: '0',
        overflow: 'hidden',
        opacity: '0'
      })),
      state('expanded', style({
        height: '*',
        overflow: 'visible',
        opacity: '1'
      })),
      transition('collapsed <=> expanded', [
        animate('300ms ease-in-out')
      ])
    ])
  ],
  template: `
    <div class="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      <!-- Header -->
      <div class="border-b border-slate-700 bg-slate-800/50">
        <div class="container mx-auto px-4 py-12">
          <h1 class="text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
          <p class="text-slate-400 text-lg">Find answers to common questions about our platform</p>
        </div>
      </div>

      <!-- Main Content -->
      <div class="container mx-auto px-4 py-12">
        <div class="max-w-4xl mx-auto">
          <!-- Search Bar -->
          <div class="mb-8">
            <div class="relative">
              <input
                [(ngModel)]="searchQuery"
                (ngModelChange)="onSearch()"
                type="text"
                placeholder="Search FAQs..."
                class="w-full px-4 py-3 bg-slate-800 text-white rounded-lg border border-slate-700 focus:outline-none focus:border-blue-500 text-lg"
              />
              <span class="absolute right-4 top-3 text-slate-400">🔍</span>
            </div>
          </div>

          <!-- Expand/Collapse All -->
          <div class="flex gap-3 mb-8">
            <button
              (click)="expandAll()"
              class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Expand All
            </button>
            <button
              (click)="collapseAll()"
              class="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 transition-colors text-sm font-medium"
            >
              Collapse All
            </button>
          </div>

          <!-- Category Filter -->
          <div class="mb-8">
            <div class="flex flex-wrap gap-2">
              <button
                (click)="selectedCategory = null"
                [class.active]="selectedCategory === null"
                class="px-4 py-2 rounded-full text-sm font-medium transition-colors"
                [class.bg-blue-600]="selectedCategory === null"
                [class.text-white]="selectedCategory === null"
                [class.bg-slate-700]="selectedCategory !== null"
                [class.text-slate-300]="selectedCategory !== null"
              >
                All Categories
              </button>
              <button
                *ngFor="let category of categories"
                (click)="selectedCategory = category.name"
                [class.active]="selectedCategory === category.name"
                class="px-4 py-2 rounded-full text-sm font-medium transition-colors"
                [class.bg-blue-600]="selectedCategory === category.name"
                [class.text-white]="selectedCategory === category.name"
                [class.bg-slate-700]="selectedCategory !== category.name"
                [class.text-slate-300]="selectedCategory !== category.name"
              >
                {{ category.name }} ({{ category.count }})
              </button>
            </div>
          </div>

          <!-- FAQ List -->
          <div class="space-y-3 mb-12">
            <div
              *ngFor="let faq of displayedFaqs"
              class="bg-slate-800/50 rounded-lg border border-slate-700 overflow-hidden hover:border-slate-600 transition-colors"
            >
              <!-- Question Header -->
              <button
                (click)="toggleFaq(faq.id)"
                class="w-full text-left px-6 py-4 flex items-center justify-between hover:bg-slate-700/30 transition-colors"
              >
                <span class="text-lg font-medium text-white">{{ faq.question }}</span>
                <span
                  class="text-slate-400 text-xl flex-shrink-0 ml-4 transition-transform"
                  [class.rotate-180]="expandedFaqs[faq.id]"
                >
                  ▼
                </span>
              </button>

              <!-- Answer Content -->
              <div
                [@expandCollapse]="expandedFaqs[faq.id] ? 'expanded' : 'collapsed'"
                class="px-6 py-4 bg-slate-900/50 border-t border-slate-700 text-slate-300 leading-relaxed"
              >
                <p>{{ faq.answer }}</p>

                <!-- Tags -->
                <div class="flex flex-wrap gap-2 mt-4">
                  <span
                    *ngFor="let tag of faq.tags"
                    class="inline-block px-2 py-1 bg-slate-700/50 text-xs text-slate-300 rounded"
                  >
                    {{ tag }}
                  </span>
                </div>

                <!-- Helpful Votes -->
                <div class="flex items-center gap-4 mt-4 pt-4 border-t border-slate-700">
                  <span class="text-sm text-slate-400">Was this helpful?</span>
                  <button
                    (click)="markHelpful(faq.id, true)"
                    [disabled]="userVotes[faq.id] === true"
                    class="px-3 py-1 text-sm bg-slate-700 text-slate-300 rounded hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
                  >
                    <span>👍</span> {{ faq.helpfulCount }}
                  </button>
                  <button
                    (click)="markHelpful(faq.id, false)"
                    [disabled]="userVotes[faq.id] === false"
                    class="px-3 py-1 text-sm bg-slate-700 text-slate-300 rounded hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
                  >
                    <span>👎</span> {{ faq.unhelpfulCount }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- No Results Message -->
          <div
            *ngIf="displayedFaqs.length === 0"
            class="text-center py-12 bg-slate-800/30 rounded-lg"
          >
            <p class="text-slate-400 text-lg mb-4">No FAQs found matching your search.</p>
            <p class="text-slate-500 text-sm">Try adjusting your search terms or selecting a different category.</p>
          </div>

          <!-- Contact CTA -->
          <div class="mt-12 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-lg p-8 text-center">
            <h3 class="text-2xl font-bold text-white mb-2">Didn't find what you need?</h3>
            <p class="text-slate-300 mb-6">Get in touch with our support team for personalized help.</p>
            <div class="flex gap-4 justify-center flex-wrap">
              <a
                href="/contact"
                class="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-medium"
              >
                Contact Support
              </a>
              <a
                href="/docs"
                class="px-6 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 transition-colors font-medium"
              >
                View Documentation
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host ::ng-deep {
      .active {
        transition: all 0.2s ease-in-out;
      }
    }
  `]
})
export class FaqComponent implements OnInit {
  faqs: FaqItem[] = [];
  displayedFaqs: FaqItem[] = [];
  categories: FaqCategory[] = [];
  searchQuery = '';
  selectedCategory: string | null = null;
  expandedFaqs: { [key: string]: boolean } = {};
  userVotes: { [key: string]: boolean } = {};

  constructor(private faqService: FaqService) {}

  ngOnInit(): void {
    // Load FAQs
    this.faqService.getFaqs().subscribe(faqs => {
      this.faqs = faqs;
      this.displayedFaqs = faqs;
      // Initialize all FAQs as collapsed
      faqs.forEach(faq => {
        this.expandedFaqs[faq.id] = false;
      });
    });

    // Load categories
    this.faqService.getCategories().subscribe(categories => {
      this.categories = categories;
    });

    // Load user votes
    this.faqService.getHelpfulVotes().subscribe(votes => {
      this.userVotes = votes;
    });
  }

  toggleFaq(faqId: string): void {
    this.expandedFaqs[faqId] = !this.expandedFaqs[faqId];
  }

  expandAll(): void {
    this.faqs.forEach(faq => {
      this.expandedFaqs[faq.id] = true;
    });
  }

  collapseAll(): void {
    this.faqs.forEach(faq => {
      this.expandedFaqs[faq.id] = false;
    });
  }

  onSearch(): void {
    if (!this.searchQuery.trim() && !this.selectedCategory) {
      this.displayedFaqs = this.faqs;
      return;
    }

    let results = this.faqs;

    // Apply category filter
    if (this.selectedCategory) {
      results = results.filter(faq => faq.category === this.selectedCategory);
    }

    // Apply search filter
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      results = results.filter(
        faq =>
          faq.question.toLowerCase().includes(query) ||
          faq.answer.toLowerCase().includes(query) ||
          faq.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    this.displayedFaqs = results;

    // Expand matching FAQs
    if (this.searchQuery.trim()) {
      results.forEach(faq => {
        this.expandedFaqs[faq.id] = true;
      });
    }
  }

  markHelpful(faqId: string, helpful: boolean): void {
    this.faqService.markHelpful(faqId, helpful);
    this.userVotes[faqId] = helpful;
  }
}
