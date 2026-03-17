import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BlogService, BlogPost } from '../../services/blog.service';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-white py-20">
      <!-- Header Section -->
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div class="text-center mb-12">
          <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Insights & Stories
          </h1>
          <p class="text-xl text-gray-600">
            Explore our latest thoughts on AI development, engineering, and the future of code.
          </p>
        </div>

        <!-- Filters and Search Section -->
        <div class="bg-gray-50 rounded-lg p-6">
          <!-- Search -->
          <div class="mb-6">
            <input
              type="text"
              placeholder="Search posts..."
              [(ngModel)]="searchQuery"
              (ngModelChange)="onSearchChange($event)"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <!-- Filter Controls -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Category Filter -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                [(ngModel)]="selectedCategory"
                (ngModelChange)="onCategoryChange($event)"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="">All categories</option>
                <option *ngFor="let cat of categories" [value]="cat">{{ cat }}</option>
              </select>
            </div>

            <!-- Author Filter -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Author</label>
              <select
                [(ngModel)]="selectedAuthor"
                (ngModelChange)="onAuthorChange($event)"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="">All authors</option>
                <option *ngFor="let author of authors" [value]="author.id">{{ author.name }}</option>
              </select>
            </div>
          </div>

          <!-- Clear Filters -->
          <div class="mt-4" *ngIf="selectedCategory || selectedAuthor || searchQuery">
            <button
              (click)="clearFilters()"
              class="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Clear all filters
            </button>
          </div>
        </div>
      </div>

      <!-- Results Count -->
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <p class="text-gray-600">
          Showing <span class="font-semibold">{{ posts.length }}</span> of
          <span class="font-semibold">{{ totalPosts }}</span> posts
        </p>
      </div>

      <!-- Blog Posts Grid -->
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div *ngIf="posts.length > 0; else noPosts" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <article
            *ngFor="let post of posts"
            class="flex flex-col bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg hover:border-gray-300 transition-all duration-300 cursor-pointer group"
            (click)="navigateToPost(post)"
          >
            <!-- Featured Image -->
            <div class="h-48 bg-gradient-to-br from-blue-400 to-blue-600 overflow-hidden">
              <img
                [src]="post.image"
                [alt]="post.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <!-- Content -->
            <div class="p-6 flex flex-col flex-grow">
              <!-- Category Badge -->
              <div class="mb-3">
                <span
                  class="inline-block px-3 py-1 text-xs font-semibold rounded-full"
                  [ngClass]="getCategoryBadgeClass(post.category)"
                >
                  {{ post.category }}
                </span>
              </div>

              <!-- Title -->
              <h2 class="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                {{ post.title }}
              </h2>

              <!-- Excerpt -->
              <p class="text-gray-600 text-sm mb-4 flex-grow line-clamp-2">
                {{ post.excerpt }}
              </p>

              <!-- Meta Info -->
              <div class="pt-4 border-t border-gray-100">
                <div class="flex items-center gap-3 mb-3">
                  <img
                    [src]="post.author.avatar"
                    [alt]="post.author.name"
                    class="w-8 h-8 rounded-full object-cover"
                  />
                  <div class="flex-grow">
                    <p class="text-sm font-medium text-gray-900">{{ post.author.name }}</p>
                  </div>
                </div>

                <!-- Date and Reading Time -->
                <div class="flex items-center justify-between text-xs text-gray-500">
                  <span>{{ formatDate(post.publishDate) }}</span>
                  <span class="font-medium">{{ post.readingTime }} min read</span>
                </div>
              </div>
            </div>
          </article>
        </div>

        <!-- No Posts Message -->
        <ng-template #noPosts>
          <div class="col-span-full text-center py-12">
            <p class="text-lg text-gray-600 mb-4">No posts found matching your filters.</p>
            <button
              (click)="clearFilters()"
              class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear filters
            </button>
          </div>
        </ng-template>
      </div>

      <!-- Pagination -->
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16" *ngIf="paginationData.totalPages > 1">
        <div class="flex items-center justify-center gap-2">
          <!-- Previous -->
          <button
            (click)="previousPage()"
            [disabled]="currentPage === 1"
            class="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
          >
            Previous
          </button>

          <!-- Page Numbers -->
          <div class="flex items-center gap-1">
            <button
              *ngFor="let page of getPageNumbers()"
              (click)="goToPage(page)"
              [class.bg-blue-600]="currentPage === page"
              [class.text-white]="currentPage === page"
              [class.bg-gray-100]="currentPage !== page"
              [class.text-gray-900]="currentPage !== page"
              class="px-3 py-2 rounded-lg hover:bg-gray-200 transition-colors"
            >
              {{ page }}
            </button>
          </div>

          <!-- Next -->
          <button
            (click)="nextPage()"
            [disabled]="currentPage === paginationData.totalPages"
            class="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
          >
            Next
          </button>
        </div>

        <div class="text-center mt-4 text-sm text-gray-600">
          Page {{ currentPage }} of {{ paginationData.totalPages }}
        </div>
      </div>
    </div>
  `,
})
export class BlogComponent implements OnInit, OnDestroy {
  posts: BlogPost[] = [];
  categories: string[] = [];
  authors: Array<{ id: string; name: string; avatar: string }> = [];

  currentPage = 1;
  pageSize = 6;
  paginationData = { posts: [] as BlogPost[], total: 0, totalPages: 0 };
  totalPosts = 0;

  selectedCategory = '';
  selectedAuthor = '';
  searchQuery = '';

  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(
    private blogService: BlogService,
    private router: Router
  ) {
    this.setupSearch();
  }

  ngOnInit(): void {
    this.loadCategories();
    this.loadAuthors();
    this.loadPosts();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadCategories(): void {
    this.blogService
      .getCategories()
      .pipe(takeUntil(this.destroy$))
      .subscribe(categories => {
        this.categories = categories;
      });
  }

  loadAuthors(): void {
    this.blogService
      .getAuthors()
      .pipe(takeUntil(this.destroy$))
      .subscribe(authors => {
        this.authors = authors;
      });
  }

  loadPosts(): void {
    this.blogService
      .getPostsPaginated(
        this.currentPage,
        this.pageSize,
        this.selectedCategory || undefined,
        this.selectedAuthor || undefined,
        this.searchQuery || undefined
      )
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.paginationData = data;
        this.posts = data.posts;
        this.totalPosts = data.total;
      });
  }

  onSearchChange(query: string): void {
    this.searchSubject.next(query);
  }

  private setupSearch(): void {
    this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.currentPage = 1;
        this.loadPosts();
      });
  }

  onCategoryChange(category: string): void {
    this.currentPage = 1;
    this.loadPosts();
  }

  onAuthorChange(author: string): void {
    this.currentPage = 1;
    this.loadPosts();
  }

  clearFilters(): void {
    this.selectedCategory = '';
    this.selectedAuthor = '';
    this.searchQuery = '';
    this.currentPage = 1;
    this.loadPosts();
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadPosts();
      this.scrollToTop();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.paginationData.totalPages) {
      this.currentPage++;
      this.loadPosts();
      this.scrollToTop();
    }
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.loadPosts();
    this.scrollToTop();
  }

  getPageNumbers(): number[] {
    const maxPages = 5;
    let startPage = Math.max(1, this.currentPage - Math.floor(maxPages / 2));
    let endPage = Math.min(this.paginationData.totalPages, startPage + maxPages - 1);

    if (endPage - startPage < maxPages - 1) {
      startPage = Math.max(1, endPage - maxPages + 1);
    }

    return Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);
  }

  navigateToPost(post: BlogPost): void {
    this.router.navigate(['/blog', post.id]);
  }

  formatDate(dateStr: string): string {
    // Parse date string and return formatted date
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  getCategoryBadgeClass(category: string): string {
    const baseClass = 'px-3 py-1 text-xs font-semibold rounded-full';
    const classes: { [key: string]: string } = {
      'Product': 'bg-blue-100 text-blue-800',
      'Engineering': 'bg-purple-100 text-purple-800',
      'Company': 'bg-green-100 text-green-800'
    };
    return `${baseClass} ${classes[category] || 'bg-gray-100 text-gray-800'}`;
  }

  private scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

