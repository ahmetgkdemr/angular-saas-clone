import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';

interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'guide' | 'whitepaper' | 'webinar' | 'template' | 'video';
  category: string;
  duration: string;
  downloads: number;
  lastUpdated: string;
  downloadUrl: string;
  image: string;
}

@Component({
  selector: 'app-resources',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="w-full bg-white">
      <!-- Hero Section -->
      <section class="w-full py-20 md:py-32 px-6 md:px-8" style="background: linear-gradient(135deg, #f0f4ff 0%, #fff 100%)">
        <div class="max-w-4xl mx-auto text-center" [@fadeInUp]>
          <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: #5f6368; margin-bottom: 16px">
            LEARNING RESOURCES
          </p>
          <h1 style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(36px, 6vw, 60px); font-weight: 400; line-height: 1.1; letter-spacing: -0.018em; color: #1a1a1a; margin-bottom: 24px">
            Everything you need to succeed
          </h1>
          <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; color: #5f6368; line-height: 1.6">
            Guides, whitepapers, webinars, and templates to help you get the most out of our platform
          </p>
        </div>
      </section>

      <!-- Search and Filter Section -->
      <section class="w-full py-8 px-6 md:px-8" style="background-color: #fafafa; border-bottom: 1px solid rgba(0,0,0,0.07)">
        <div class="max-w-6xl mx-auto">
          <div class="flex flex-col md:flex-row gap-4 items-stretch">
            <!-- Search -->
            <div class="flex-1">
              <input
                type="text"
                [(ngModel)]="searchQuery"
                (input)="filterResources()"
                placeholder="Search resources..."
                style="width: 100%; padding: 12px 16px; border-radius: 8px; border: 1px solid rgba(0,0,0,0.12); font-family: 'Google Sans Flex', sans-serif; font-size: 14px"
              />
            </div>
            <!-- Filter by Type -->
            <select
              [(ngModel)]="selectedType"
              (change)="filterResources()"
              style="padding: 12px 16px; border-radius: 8px; border: 1px solid rgba(0,0,0,0.12); font-family: 'Google Sans Flex', sans-serif; font-size: 14px; min-width: 180px"
            >
              <option value="">All Types</option>
              <option value="guide">Guides</option>
              <option value="whitepaper">Whitepapers</option>
              <option value="webinar">Webinars</option>
              <option value="template">Templates</option>
              <option value="video">Videos</option>
            </select>
            <!-- Filter by Category -->
            <select
              [(ngModel)]="selectedCategory"
              (change)="filterResources()"
              style="padding: 12px 16px; border-radius: 8px; border: 1px solid rgba(0,0,0,0.12); font-family: 'Google Sans Flex', sans-serif; font-size: 14px; min-width: 180px"
            >
              <option value="">All Categories</option>
              <option value="Getting Started">Getting Started</option>
              <option value="Advanced">Advanced</option>
              <option value="Best Practices">Best Practices</option>
              <option value="Integration">Integration</option>
              <option value="Security">Security</option>
            </select>
          </div>
        </div>
      </section>

      <!-- Most Downloaded Section -->
      <section class="w-full py-12 px-6 md:px-8" style="background-color: #fff; border-bottom: 1px solid rgba(0,0,0,0.07)">
        <div class="max-w-6xl mx-auto">
          <h2 style="font-family: 'Google Sans Flex', sans-serif; font-size: 20px; font-weight: 600; color: #1a1a1a; margin-bottom: 16px">
            📥 Most Downloaded
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6" [@staggerAnimation]="mostDownloaded">
            <div
              *ngFor="let resource of mostDownloaded"
              class="rounded-xl p-4 cursor-pointer transition-all hover:shadow-lg"
              style="background-color: #fafafa; border: 1px solid rgba(0,0,0,0.07)"
              (click)="downloadResource(resource)"
              [@fadeInUp]
            >
              <div class="flex items-start gap-3 mb-3">
                <span style="font-size: 24px">{{ getResourceIcon(resource.type) }}</span>
                <div class="flex-1">
                  <h4 style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 600; color: #1a1a1a; margin: 0">
                    {{ resource.title }}
                  </h4>
                  <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 11px; color: #5f6368; margin: 4px 0 0 0">
                    {{ resource.downloads }} downloads
                  </p>
                </div>
              </div>
              <button
                (click)="downloadResource(resource); $event.stopPropagation()"
                class="w-full rounded-lg py-2 text-xs transition-all hover:opacity-90"
                style="background-color: #1a1a1a; color: #fff; border: none; font-family: 'Google Sans Flex', sans-serif; font-weight: 500; cursor: pointer"
              >
                Download Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Resources Grid -->
      <section class="w-full py-20 md:py-32 px-6 md:px-8">
        <div class="max-w-6xl mx-auto">
          <div *ngIf="filteredResources.length === 0" class="text-center py-20">
            <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; color: #5f6368">
              No resources found matching your criteria.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" [@staggerAnimation]="filteredResources">
            <div
              *ngFor="let resource of filteredResources"
              class="rounded-2xl overflow-hidden cursor-pointer transition-all hover:shadow-xl"
              style="background-color: #fff; border: 1px solid rgba(0,0,0,0.07)"
              [@fadeInUp]
            >
              <!-- Header -->
              <div class="relative overflow-hidden p-6" style="background-color: #fafafa; border-bottom: 1px solid rgba(0,0,0,0.07)">
                <div class="flex items-start justify-between mb-4">
                  <div style="font-size: 40px">{{ getResourceIcon(resource.type) }}</div>
                  <span
                    class="px-2 py-1 rounded-full text-xs font-medium"
                    [style.background-color]="getTypeColor(resource.type) + '20'"
                    [style.color]="getTypeColor(resource.type)"
                    style="font-family: 'Google Sans Flex', sans-serif; text-transform: capitalize"
                  >
                    {{ resource.type }}
                  </span>
                </div>
                <h3 style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; font-weight: 600; color: #1a1a1a; margin: 0; line-height: 1.4">
                  {{ resource.title }}
                </h3>
              </div>

              <!-- Content -->
              <div class="p-6 space-y-4">
                <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 13px; color: #5f6368; line-height: 1.6; margin: 0">
                  {{ resource.description }}
                </p>

                <!-- Metadata -->
                <div class="flex items-center justify-between text-xs" style="padding: 12px 0; border-top: 1px solid rgba(0,0,0,0.07); border-bottom: 1px solid rgba(0,0,0,0.07)">
                  <div style="color: #5f6368; font-family: 'Google Sans Flex', sans-serif">
                    <span *ngIf="resource.duration">⏱️ {{ resource.duration }}</span>
                    <span *ngIf="!resource.duration">📅 {{ resource.lastUpdated }}</span>
                  </div>
                  <div style="color: #5f6368; font-family: 'Google Sans Flex', sans-serif">
                    📥 {{ resource.downloads }} downloads
                  </div>
                </div>

                <!-- Category Tag -->
                <div style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px">
                  <span class="px-2 py-1 rounded" style="background-color: #f0f4ff; color: #4285f4">
                    {{ resource.category }}
                  </span>
                </div>

                <!-- CTA -->
                <button
                  (click)="downloadResource(resource)"
                  class="w-full rounded-full py-3 transition-all hover:opacity-90 active:scale-95"
                  style="background-color: #1a1a1a; color: #fff; border: none; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; cursor: pointer"
                >
                  {{ resource.type === 'webinar' ? 'Watch Now' : 'Download Now' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Email Signup CTA -->
      <section class="w-full py-20 md:py-32 px-6 md:px-8" style="background: linear-gradient(135deg, #4285f4 0%, #34a853 100%)">
        <div class="max-w-2xl mx-auto text-center" [@fadeInUp]>
          <h2 style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(28px, 5vw, 44px); font-weight: 400; letter-spacing: -0.018em; color: #fff; margin-bottom: 16px">
            Stay updated with new resources
          </h2>
          <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; color: rgba(255,255,255,0.9); margin-bottom: 32px; line-height: 1.6">
            Get notified when we publish new guides, whitepapers, and webinars
          </p>
          <div class="flex flex-col md:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              style="flex-1; padding: 14px 20px; border-radius: 8px; border: none; font-family: 'Google Sans Flex', sans-serif; font-size: 14px"
            />
            <button
              (click)="subscribeNewsletter()"
              class="rounded-full px-8 py-3 transition-all hover:opacity-90 active:scale-95"
              style="background-color: #1a1a1a; color: #fff; border: none; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; cursor: pointer; white-space: nowrap"
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  `,
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.6s ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
    trigger('staggerAnimation', [
      transition(':enter', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger('100ms', [animate('0.6s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))]),
        ], { optional: true }),
      ]),
    ]),
  ],
})
export class ResourcesComponent implements OnInit {
  resources: Resource[] = [
    {
      id: '1',
      title: 'Getting Started with Antigravity',
      description: 'A comprehensive guide to setting up your development environment and creating your first project.',
      type: 'guide',
      category: 'Getting Started',
      duration: '15 min read',
      downloads: 2451,
      lastUpdated: 'Mar 2025',
      downloadUrl: '#',
      image: '/guide-1.jpg',
    },
    {
      id: '2',
      title: 'Advanced Performance Optimization',
      description: 'Deep dive into optimization techniques to make your applications faster and more efficient.',
      type: 'whitepaper',
      category: 'Advanced',
      duration: '45 min read',
      downloads: 1823,
      lastUpdated: 'Feb 2025',
      downloadUrl: '#',
      image: '/whitepaper-1.jpg',
    },
    {
      id: '3',
      title: 'Building Scalable APIs',
      description: 'Learn best practices for designing and implementing scalable REST and GraphQL APIs.',
      type: 'guide',
      category: 'Best Practices',
      duration: '20 min read',
      downloads: 1945,
      lastUpdated: 'Mar 2025',
      downloadUrl: '#',
      image: '/guide-2.jpg',
    },
    {
      id: '4',
      title: 'Security in Modern Applications',
      description: 'Essential security practices every developer should know to build secure applications.',
      type: 'whitepaper',
      category: 'Security',
      duration: '60 min read',
      downloads: 1567,
      lastUpdated: 'Jan 2025',
      downloadUrl: '#',
      image: '/whitepaper-2.jpg',
    },
    {
      id: '5',
      title: 'Live Webinar: Database Optimization',
      description: 'Join us for an interactive session on database optimization strategies and real-world examples.',
      type: 'webinar',
      category: 'Advanced',
      duration: '60 min',
      downloads: 892,
      lastUpdated: 'Upcoming',
      downloadUrl: '#',
      image: '/webinar-1.jpg',
    },
    {
      id: '6',
      title: 'React Project Starter Template',
      description: 'A production-ready React template with all essential tools and best practices pre-configured.',
      type: 'template',
      category: 'Getting Started',
      duration: '',
      downloads: 3421,
      lastUpdated: 'Mar 2025',
      downloadUrl: '#',
      image: '/template-1.jpg',
    },
    {
      id: '7',
      title: 'Microservices Architecture Guide',
      description: 'Complete guide to designing, building, and deploying microservices-based applications.',
      type: 'guide',
      category: 'Advanced',
      duration: '30 min read',
      downloads: 1234,
      lastUpdated: 'Feb 2025',
      downloadUrl: '#',
      image: '/guide-3.jpg',
    },
    {
      id: '8',
      title: 'API Integration Best Practices',
      description: 'Learn how to integrate third-party APIs safely and efficiently in your applications.',
      type: 'guide',
      category: 'Integration',
      duration: '18 min read',
      downloads: 1678,
      lastUpdated: 'Mar 2025',
      downloadUrl: '#',
      image: '/guide-4.jpg',
    },
    {
      id: '9',
      title: 'Testing Strategies for Modern Applications',
      description: 'Comprehensive video series on unit testing, integration testing, and end-to-end testing.',
      type: 'video',
      category: 'Best Practices',
      duration: '45 min',
      downloads: 1456,
      lastUpdated: 'Mar 2025',
      downloadUrl: '#',
      image: '/video-1.jpg',
    },
  ];

  filteredResources: Resource[] = [];
  mostDownloaded: Resource[] = [];
  searchQuery = '';
  selectedType = '';
  selectedCategory = '';

  ngOnInit() {
    this.filterResources();
    this.mostDownloaded = [...this.resources].sort((a, b) => b.downloads - a.downloads).slice(0, 3);
    window.scrollTo(0, 0);
  }

  filterResources() {
    this.filteredResources = this.resources.filter(resource => {
      const matchesSearch = resource.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                          resource.description.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesType = !this.selectedType || resource.type === this.selectedType;
      const matchesCategory = !this.selectedCategory || resource.category === this.selectedCategory;

      return matchesSearch && matchesType && matchesCategory;
    });
  }

  downloadResource(resource: Resource) {
    console.log(`Downloading: ${resource.title}`);
    // Increment download count
    const idx = this.resources.findIndex(r => r.id === resource.id);
    if (idx > -1) {
      this.resources[idx].downloads++;
      this.mostDownloaded = [...this.resources].sort((a, b) => b.downloads - a.downloads).slice(0, 3);
    }
    // In a real app, this would trigger a file download
    alert(`Downloading "${resource.title}"...`);
  }

  subscribeNewsletter() {
    alert('Thank you for subscribing! Check your email for confirmation.');
  }

  getResourceIcon(type: string): string {
    const icons: { [key: string]: string } = {
      guide: '📖',
      whitepaper: '📄',
      webinar: '🎥',
      template: '🎨',
      video: '▶️',
    };
    return icons[type] || '📚';
  }

  getTypeColor(type: string): string {
    const colors: { [key: string]: string } = {
      guide: '#4285f4',
      whitepaper: '#34a853',
      webinar: '#fbbc04',
      template: '#ea4335',
      video: '#9c27b0',
    };
    return colors[type] || '#5f6368';
  }
}
