import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { DocsService, DocSection, DocItem } from '../../services/docs.service';

@Component({
  selector: 'app-docs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      <!-- Header -->
      <div class="border-b border-slate-700 bg-slate-800/50">
        <div class="container mx-auto px-4 py-8">
          <h1 class="text-4xl font-bold text-white mb-2">Documentation</h1>
          <p class="text-slate-400">Comprehensive guides and API reference</p>
        </div>
      </div>

      <!-- Main Content Area -->
      <div class="container mx-auto px-4 py-8">
        <div class="flex flex-col lg:flex-row gap-8">
          <!-- Sidebar Navigation -->
          <aside class="w-full lg:w-64 flex-shrink-0">
            <!-- Mobile Toggle -->
            <button
              (click)="sidebarOpen = !sidebarOpen"
              class="lg:hidden mb-4 px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 w-full"
            >
              {{ sidebarOpen ? '✕ Close Menu' : '☰ Show Menu' }}
            </button>

            <!-- Sidebar Content -->
            <nav
              [class.hidden]="!sidebarOpen"
              class="lg:block bg-slate-800/30 rounded-lg p-4 sticky top-4"
            >
              <!-- Search Box -->
              <div class="mb-6">
                <input
                  [(ngModel)]="searchQuery"
                  (ngModelChange)="onSearch()"
                  type="text"
                  placeholder="Search docs..."
                  class="w-full px-3 py-2 bg-slate-700 text-white rounded text-sm placeholder-slate-400 border border-slate-600 focus:outline-none focus:border-blue-500"
                />
              </div>

              <!-- Sections Navigation -->
              <div class="space-y-1">
                <div
                  *ngFor="let section of sections"
                  class="mb-4"
                >
                  <h3 class="text-sm font-semibold text-slate-300 mb-2 px-2">
                    {{ section.title }}
                  </h3>
                  <ul class="space-y-1">
                    <li
                      *ngFor="let doc of section.docs"
                      class="relative"
                    >
                      <button
                        (click)="selectDoc(doc)"
                        [class.active]="selectedDoc?.slug === doc.slug"
                        class="w-full text-left px-3 py-1.5 text-sm text-slate-300 rounded hover:bg-slate-700 transition-colors"
                        [class.bg-blue-600]="selectedDoc?.slug === doc.slug"
                        [class.text-white]="selectedDoc?.slug === doc.slug"
                      >
                        {{ doc.title }}
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </nav>
          </aside>

          <!-- Main Content -->
          <main class="flex-1 min-w-0">
            <!-- Breadcrumb Navigation -->
            <div class="mb-6 text-sm text-slate-400" *ngIf="selectedDoc">
              <a href="/docs" class="text-blue-400 hover:text-blue-300">Docs</a>
              <span class="mx-2">/</span>
              <a href="/docs" class="text-blue-400 hover:text-blue-300">
                {{ selectedDoc.section }}
              </a>
              <span class="mx-2">/</span>
              <span class="text-slate-300">{{ selectedDoc.title }}</span>
            </div>

            <!-- Content -->
            <div *ngIf="selectedDoc" class="prose prose-invert max-w-none mb-8">
              <!-- Title -->
              <h1 class="text-3xl font-bold text-white mb-4">{{ selectedDoc.title }}</h1>

              <!-- Content Rendering (Simple Markdown-like) -->
              <div class="bg-slate-800/50 rounded-lg p-6 text-slate-300 space-y-4">
                <div *ngFor="let paragraph of formatContent(selectedDoc.content)" [innerHTML]="sanitize(paragraph)"></div>
              </div>

              <!-- Last Updated -->
              <div class="mt-6 text-sm text-slate-400">
                Last updated: {{ selectedDoc.lastUpdated | date: 'MMM d, yyyy' }}
              </div>

              <!-- Edit and Navigation -->
              <div class="mt-8 flex items-center justify-between">
                <a
                  [href]="'https://github.com/yourorg/docs/edit/main/' + selectedDoc.slug"
                  target="_blank"
                  class="text-blue-400 hover:text-blue-300 text-sm flex items-center gap-1"
                >
                  <span>✏️</span> Edit this page
                </a>

                <div class="flex gap-4">
                  <button
                    (click)="previousDoc()"
                    [disabled]="!canGoPrevious()"
                    class="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    ← Previous
                  </button>
                  <button
                    (click)="nextDoc()"
                    [disabled]="!canGoNext()"
                    class="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>

            <!-- Table of Contents (Sidebar on Desktop) -->
            <aside
              *ngIf="selectedDoc"
              class="hidden xl:block w-64 flex-shrink-0 ml-8"
            >
              <div class="bg-slate-800/30 rounded-lg p-4 sticky top-4">
                <h4 class="text-sm font-semibold text-slate-300 mb-3">On this page</h4>
                <nav class="space-y-1 text-sm">
                  <a
                    *ngFor="let heading of selectedDoc.headings"
                    [href]="'#' + heading.id"
                    [style.padding-left]="(heading.level - 1) * 0.75 + 'rem'"
                    class="block text-slate-400 hover:text-blue-400 transition-colors"
                  >
                    {{ heading.text }}
                  </a>
                </nav>
              </div>
            </aside>
          </main>
        </div>

        <!-- Related Docs -->
        <div *ngIf="selectedDoc && selectedDoc.relatedDocs.length > 0" class="mt-12 pt-8 border-t border-slate-700">
          <h3 class="text-lg font-semibold text-white mb-4">Related Documentation</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              *ngFor="let relatedSlug of selectedDoc.relatedDocs"
              class="p-4 bg-slate-800/30 rounded-lg hover:bg-slate-700/50 transition-colors cursor-pointer"
              (click)="selectDoc(findDocBySlug(relatedSlug))"
            >
              <h4 class="text-blue-400 hover:text-blue-300 font-medium">
                {{ findDocBySlug(relatedSlug)?.title }}
              </h4>
              <p class="text-sm text-slate-400 mt-1">
                {{ findDocBySlug(relatedSlug)?.section }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host ::ng-deep {
      code {
        background-color: rgba(15, 23, 42, 0.8);
        padding: 2px 6px;
        border-radius: 3px;
        font-family: 'Courier New', monospace;
        font-size: 0.9em;
      }
      pre {
        background-color: rgba(15, 23, 42, 0.9);
        padding: 12px;
        border-radius: 6px;
        overflow-x: auto;
        border: 1px solid rgba(148, 163, 184, 0.1);
      }
      h2 {
        margin-top: 1.5em;
        margin-bottom: 0.5em;
      }
      h3 {
        margin-top: 1.2em;
        margin-bottom: 0.4em;
      }
      ul, ol {
        margin-left: 1.5em;
        margin-bottom: 1em;
      }
      li {
        margin-bottom: 0.5em;
      }
    }
  `]
})
export class DocsComponent implements OnInit {
  sections: DocSection[] = [];
  selectedDoc: DocItem | null = null;
  searchQuery = '';
  sidebarOpen = true;

  private allDocs: DocItem[] = [];

  constructor(
    private docsService: DocsService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.docsService.getSections().subscribe(sections => {
      this.sections = sections;

      // Load all docs for search
      this.docsService.getAllDocs().subscribe(docs => {
        this.allDocs = docs;

        // Load initial doc from route params or use first doc
        this.route.params.subscribe(params => {
          const slug = params['slug'];
          if (slug) {
            this.docsService.getDoc(slug).subscribe(doc => {
              if (doc) {
                this.selectedDoc = doc;
              }
            });
          } else if (sections.length > 0 && sections[0].docs.length > 0) {
            this.selectedDoc = sections[0].docs[0];
          }
        });
      });
    });
  }

  selectDoc(doc: DocItem | undefined): void {
    if (doc) {
      this.selectedDoc = doc;
      this.sidebarOpen = false;
      window.scrollTo(0, 0);
    }
  }

  onSearch(): void {
    if (!this.searchQuery.trim()) {
      // Reset to normal sections view
      return;
    }

    this.docsService.searchDocs(this.searchQuery).subscribe(results => {
      if (results.length > 0) {
        this.selectedDoc = results[0];
      }
    });
  }

  formatContent(content: string): string[] {
    // Simple paragraph splitting
    return content.split('\n\n').filter(p => p.trim());
  }

  sanitize(text: string): string {
    // Simple markdown-like formatting
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-white">$1</strong>');
    text = text.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
    text = text.replace(/\`(.*?)\`/g, '<code class="bg-slate-700 px-1.5 py-0.5 rounded text-sm">$1</code>');
    text = text.replace(/^# (.*?)$/gm, '<h2 class="text-2xl font-bold text-white mt-6 mb-3">$1</h2>');
    text = text.replace(/^## (.*?)$/gm, '<h3 class="text-xl font-bold text-white mt-4 mb-2">$1</h3>');
    text = text.replace(/^### (.*?)$/gm, '<h4 class="text-lg font-semibold text-slate-200 mt-3 mb-2">$1</h4>');
    text = text.replace(/\n- (.*?)$/gm, '<li class="ml-4">$1</li>');
    text = text.replace(/(\r\n|\n)+/g, '<br/>');

    return text;
  }

  findDocBySlug(slug: string): DocItem | undefined {
    return this.allDocs.find(d => d.slug === slug);
  }

  previousDoc(): void {
    const index = this.allDocs.findIndex(d => d.slug === this.selectedDoc?.slug);
    if (index > 0) {
      this.selectDoc(this.allDocs[index - 1]);
    }
  }

  nextDoc(): void {
    const index = this.allDocs.findIndex(d => d.slug === this.selectedDoc?.slug);
    if (index < this.allDocs.length - 1) {
      this.selectDoc(this.allDocs[index + 1]);
    }
  }

  canGoPrevious(): boolean {
    const index = this.allDocs.findIndex(d => d.slug === this.selectedDoc?.slug);
    return index > 0;
  }

  canGoNext(): boolean {
    const index = this.allDocs.findIndex(d => d.slug === this.selectedDoc?.slug);
    return index < this.allDocs.length - 1 && index >= 0;
  }
}
