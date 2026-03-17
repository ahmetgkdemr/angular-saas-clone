import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BlogService, BlogPost } from '../../services/blog.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-white" *ngIf="post; else notFound">
      <!-- Hero Section -->
      <article class="w-full">
        <!-- Featured Image -->
        <div class="w-full h-96 bg-gradient-to-br from-blue-400 to-blue-600 overflow-hidden">
          <img
            [src]="post.image"
            [alt]="post.title"
            class="w-full h-full object-cover"
          />
        </div>

        <!-- Main Content -->
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <!-- Meta Section -->
          <div class="mb-8">
            <div class="flex items-center gap-2 mb-4">
              <span
                class="inline-block px-3 py-1 text-xs font-semibold rounded-full"
                [ngClass]="getCategoryBadgeClass(post.category)"
              >
                {{ post.category }}
              </span>
            </div>

            <!-- Title -->
            <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {{ post.title }}
            </h1>

            <!-- Author and Meta Info -->
            <div class="flex flex-col md:flex-row md:items-center md:justify-between border-b border-gray-200 pb-6">
              <div class="flex items-center gap-4 mb-4 md:mb-0">
                <img
                  [src]="post.author.avatar"
                  [alt]="post.author.name"
                  class="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p class="font-semibold text-gray-900">{{ post.author.name }}</p>
                  <p class="text-sm text-gray-600">{{ formatDate(post.publishDate) }}</p>
                </div>
              </div>
              <div class="text-gray-600">
                <span class="font-medium">{{ post.readingTime }} min read</span>
              </div>
            </div>
          </div>

          <!-- Main Article Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <!-- Table of Contents (Sidebar) -->
            <aside class="lg:col-span-1" *ngIf="post.tableOfContents && post.tableOfContents.length > 0">
              <div class="sticky top-20 bg-gray-50 rounded-lg p-4">
                <h3 class="font-semibold text-gray-900 mb-4 text-sm">Table of Contents</h3>
                <nav class="space-y-2">
                  <a
                    *ngFor="let item of post.tableOfContents"
                    [href]="'#' + item.id"
                    [style.margin-left]="(item.level - 1) * 12 + 'px'"
                    class="block text-sm text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    {{ item.title }}
                  </a>
                </nav>
              </div>
            </aside>

            <!-- Article Content -->
            <div class="lg:col-span-3">
              <!-- Content -->
              <div class="prose prose-lg max-w-none mb-12">
                <p class="text-gray-700 whitespace-pre-wrap leading-relaxed">
                  {{ post.content }}
                </p>
              </div>

              <!-- Share Section -->
              <div class="border-t border-b border-gray-200 py-8 mb-12">
                <h3 class="font-semibold text-gray-900 mb-4">Share this post</h3>
                <div class="flex items-center gap-4">
                  <!-- Twitter -->
                  <a
                    href="javascript:void(0)"
                    (click)="shareOnTwitter()"
                    class="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors"
                    title="Share on Twitter"
                  >
                    <span class="text-lg font-bold">𝕏</span>
                  </a>

                  <!-- LinkedIn -->
                  <a
                    href="javascript:void(0)"
                    (click)="shareOnLinkedIn()"
                    class="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
                    title="Share on LinkedIn"
                  >
                    <span class="text-lg">in</span>
                  </a>

                  <!-- Copy Link -->
                  <button
                    (click)="copyLink()"
                    class="flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                    [title]="linkCopied ? 'Copied!' : 'Copy link'"
                  >
                    <span>🔗</span>
                    {{ linkCopied ? 'Copied!' : 'Copy link' }}
                  </button>
                </div>
              </div>

              <!-- Author Bio -->
              <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8 mb-12">
                <h3 class="font-semibold text-gray-900 mb-4">About the author</h3>
                <div class="flex gap-6">
                  <img
                    [src]="post.author.avatar"
                    [alt]="post.author.name"
                    class="w-20 h-20 rounded-full object-cover flex-shrink-0"
                  />
                  <div class="flex-grow">
                    <h4 class="font-semibold text-gray-900 mb-2">{{ post.author.name }}</h4>
                    <p class="text-gray-600 text-sm mb-4">{{ post.author.bio }}</p>
                    <div class="flex items-center gap-3">
                      <a
                        *ngIf="post.author.social.twitter"
                        [href]="post.author.social.twitter"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-blue-500 hover:text-blue-700 transition-colors"
                        title="Twitter"
                      >
                        𝕏
                      </a>
                      <a
                        *ngIf="post.author.social.linkedin"
                        [href]="post.author.social.linkedin"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-blue-700 hover:text-blue-900 transition-colors"
                        title="LinkedIn"
                      >
                        LinkedIn
                      </a>
                      <a
                        *ngIf="post.author.social.github"
                        [href]="post.author.social.github"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-gray-800 hover:text-gray-900 transition-colors"
                        title="GitHub"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Comments Section Placeholder -->
              <div class="bg-gray-50 rounded-lg p-8 mb-12">
                <h3 class="font-semibold text-gray-900 mb-4">Comments</h3>
                <p class="text-gray-600 text-sm mb-4">
                  Comments section coming soon. Join our community to discuss this article.
                </p>
                <button class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Sign in to comment
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>

      <!-- Related Posts Section -->
      <section *ngIf="relatedPosts && relatedPosts.length > 0" class="bg-gray-50 border-t border-gray-200 py-16">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 class="text-3xl font-bold text-gray-900 mb-8">Related posts</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article
              *ngFor="let relatedPost of relatedPosts"
              class="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg hover:border-gray-300 transition-all duration-300 cursor-pointer group"
              (click)="navigateToPost(relatedPost)"
            >
              <!-- Featured Image -->
              <div class="h-40 bg-gradient-to-br from-blue-400 to-blue-600 overflow-hidden">
                <img
                  [src]="relatedPost.image"
                  [alt]="relatedPost.title"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <!-- Content -->
              <div class="p-4">
                <span
                  class="inline-block px-2 py-1 text-xs font-semibold rounded-full mb-2"
                  [ngClass]="getCategoryBadgeClass(relatedPost.category)"
                >
                  {{ relatedPost.category }}
                </span>
                <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {{ relatedPost.title }}
                </h3>
                <div class="flex items-center justify-between text-xs text-gray-500">
                  <span>{{ formatDate(relatedPost.publishDate) }}</span>
                  <span>{{ relatedPost.readingTime }} min</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- Previous/Next Navigation -->
      <nav class="bg-white border-t border-gray-200 py-8">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Previous Post -->
            <div *ngIf="previousPost" class="cursor-pointer group">
              <a
                [routerLink]="['/blog', previousPost.id]"
                class="flex items-start gap-4 p-4 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all"
              >
                <span class="text-2xl">←</span>
                <div class="flex-grow">
                  <p class="text-xs text-gray-500 uppercase tracking-wider mb-1">Previous post</p>
                  <h3 class="font-semibold text-gray-900 group-hover:text-blue-600 line-clamp-2">
                    {{ previousPost.title }}
                  </h3>
                </div>
              </a>
            </div>

            <!-- Next Post -->
            <div *ngIf="nextPost" class="cursor-pointer group md:col-start-2">
              <a
                [routerLink]="['/blog', nextPost.id]"
                class="flex items-start gap-4 p-4 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all"
              >
                <div class="flex-grow text-right">
                  <p class="text-xs text-gray-500 uppercase tracking-wider mb-1">Next post</p>
                  <h3 class="font-semibold text-gray-900 group-hover:text-blue-600 line-clamp-2">
                    {{ nextPost.title }}
                  </h3>
                </div>
                <span class="text-2xl">→</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <!-- Back to Blog -->
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <a
          routerLink="/blog"
          class="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
        >
          ← Back to blog
        </a>
      </div>
    </div>

    <!-- Not Found Template -->
    <ng-template #notFound>
      <div class="min-h-screen bg-white flex items-center justify-center">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-gray-900 mb-4">Post not found</h1>
          <p class="text-gray-600 mb-8">Sorry, the post you're looking for doesn't exist.</p>
          <a
            routerLink="/blog"
            class="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to blog
          </a>
        </div>
      </div>
    </ng-template>
  `,
})
export class BlogDetailComponent implements OnInit, OnDestroy {
  post: BlogPost | null = null;
  relatedPosts: BlogPost[] = [];
  previousPost: BlogPost | null = null;
  nextPost: BlogPost | null = null;
  linkCopied = false;

  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private blogService: BlogService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.loadPost(id);
        this.loadNavigation(id);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadPost(id: string): void {
    this.blogService
      .getPostById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe(post => {
        this.post = post || null;

        if (post) {
          this.loadRelatedPosts(post.id);
          // Set page title
          window.scrollTo(0, 0);
        }
      });
  }

  loadRelatedPosts(postId: string): void {
    this.blogService
      .getRelatedPosts(postId, 3)
      .pipe(takeUntil(this.destroy$))
      .subscribe(posts => {
        this.relatedPosts = posts;
      });
  }

  loadNavigation(postId: string): void {
    this.blogService
      .getPreviousPost(postId)
      .pipe(takeUntil(this.destroy$))
      .subscribe(post => {
        this.previousPost = post || null;
      });

    this.blogService
      .getNextPost(postId)
      .pipe(takeUntil(this.destroy$))
      .subscribe(post => {
        this.nextPost = post || null;
      });
  }

  shareOnTwitter(): void {
    if (!this.post) return;

    const text = `Check out "${this.post.title}" on Antigravity`;
    const url = window.location.href;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(twitterUrl, '_blank', 'width=550,height=420');
  }

  shareOnLinkedIn(): void {
    if (!this.post) return;

    const url = window.location.href;
    const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    window.open(linkedinUrl, '_blank', 'width=550,height=420');
  }

  copyLink(): void {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      this.linkCopied = true;
      setTimeout(() => {
        this.linkCopied = false;
      }, 2000);
    });
  }

  navigateToPost(post: BlogPost): void {
    this.router.navigate(['/blog', post.id]);
  }

  formatDate(dateStr: string): string {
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
}

