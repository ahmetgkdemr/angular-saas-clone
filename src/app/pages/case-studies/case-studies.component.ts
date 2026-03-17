import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';

interface Technology {
  name: string;
  color: string;
}

interface CaseStudy {
  id: string;
  company: string;
  logo: string;
  industry: string;
  problem: string;
  solution: string;
  results: string;
  metrics: { label: string; value: string }[];
  technologies: Technology[];
  image: string;
  imageAlt: string;
}

@Component({
  selector: 'app-case-studies',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="w-full bg-white">
      <!-- Hero Section -->
      <section class="w-full py-20 md:py-32 px-6 md:px-8" style="background: linear-gradient(135deg, #f0f4ff 0%, #fff 100%)">
        <div class="max-w-4xl mx-auto text-center" [@fadeInUp]>
          <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: #5f6368; margin-bottom: 16px">
            SUCCESS STORIES
          </p>
          <h1 style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(36px, 6vw, 60px); font-weight: 400; line-height: 1.1; letter-spacing: -0.018em; color: #1a1a1a; margin-bottom: 24px">
            How companies transform their workflow
          </h1>
          <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; color: #5f6368; line-height: 1.6">
            Discover real-world results from teams using our platform to build faster and smarter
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
                (input)="filterCaseStudies()"
                placeholder="Search case studies..."
                style="width: 100%; padding: 12px 16px; border-radius: 8px; border: 1px solid rgba(0,0,0,0.12); font-family: 'Google Sans Flex', sans-serif; font-size: 14px"
              />
            </div>
            <!-- Filter by Industry -->
            <select
              [(ngModel)]="selectedIndustry"
              (change)="filterCaseStudies()"
              style="padding: 12px 16px; border-radius: 8px; border: 1px solid rgba(0,0,0,0.12); font-family: 'Google Sans Flex', sans-serif; font-size: 14px; min-width: 180px"
            >
              <option value="">All Industries</option>
              <option value="fintech">Fintech</option>
              <option value="healthcare">Healthcare</option>
              <option value="saas">SaaS</option>
              <option value="ecommerce">E-commerce</option>
              <option value="media">Media</option>
            </select>
            <!-- Filter by Technology -->
            <select
              [(ngModel)]="selectedTechnology"
              (change)="filterCaseStudies()"
              style="padding: 12px 16px; border-radius: 8px; border: 1px solid rgba(0,0,0,0.12); font-family: 'Google Sans Flex', sans-serif; font-size: 14px; min-width: 180px"
            >
              <option value="">All Technologies</option>
              <option value="React">React</option>
              <option value="Angular">Angular</option>
              <option value="Vue">Vue</option>
              <option value="Node.js">Node.js</option>
              <option value="Python">Python</option>
            </select>
          </div>
        </div>
      </section>

      <!-- Case Studies Grid -->
      <section class="w-full py-20 md:py-32 px-6 md:px-8">
        <div class="max-w-6xl mx-auto">
          <div *ngIf="filteredCaseStudies.length === 0" class="text-center py-20">
            <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; color: #5f6368">
              No case studies found matching your criteria.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" [@staggerAnimation]="filteredCaseStudies">
            <div
              *ngFor="let study of filteredCaseStudies"
              class="rounded-2xl overflow-hidden cursor-pointer transition-all hover:shadow-xl"
              style="background-color: #fff; border: 1px solid rgba(0,0,0,0.07)"
              (click)="selectCaseStudy(study)"
              [@fadeInUp]
            >
              <!-- Image -->
              <div class="relative overflow-hidden" style="height: 200px; background: linear-gradient(135deg, #f0f4ff 0%, #fff 100%)">
                <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 60px">
                  {{ getIndustryIcon(study.industry) }}
                </div>
              </div>

              <!-- Content -->
              <div class="p-6">
                <!-- Company Header -->
                <div class="flex items-center gap-3 mb-4">
                  <div style="width: 40px; height: 40px; border-radius: 8px; background: linear-gradient(135deg, #4285f4, #34a853); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 20px">
                    {{ study.logo }}
                  </div>
                  <div>
                    <h3 style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; font-weight: 600; color: #1a1a1a; margin: 0">
                      {{ study.company }}
                    </h3>
                    <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; color: #5f6368; margin: 2px 0 0 0">
                      {{ study.industry }}
                    </p>
                  </div>
                </div>

                <!-- Problem & Solution Teaser -->
                <div class="mb-4 space-y-2">
                  <div>
                    <span style="font-family: 'Google Sans Flex', sans-serif; font-size: 11px; font-weight: 600; color: #4285f4; text-transform: uppercase">Problem</span>
                    <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 13px; color: #3c4043; margin: 4px 0 0 0; line-height: 1.5">
                      {{ study.problem.substring(0, 60) }}...
                    </p>
                  </div>
                </div>

                <!-- Key Metrics -->
                <div class="grid grid-cols-2 gap-3 mb-4 pb-4" style="border-bottom: 1px solid rgba(0,0,0,0.07)">
                  <div *ngFor="let metric of study.metrics.slice(0, 2)">
                    <div style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 600; color: #34a853">
                      {{ metric.value }}
                    </div>
                    <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 11px; color: #5f6368; margin: 2px 0 0 0">
                      {{ metric.label }}
                    </p>
                  </div>
                </div>

                <!-- Technologies -->
                <div class="flex flex-wrap gap-2 mb-4">
                  <span
                    *ngFor="let tech of study.technologies.slice(0, 3)"
                    class="px-2 py-1 rounded text-xs font-medium"
                    [style.background-color]="tech.color + '20'"
                    [style.color]="tech.color"
                    style="font-family: 'Google Sans Flex', sans-serif; font-weight: 500"
                  >
                    {{ tech.name }}
                  </span>
                  <span
                    *ngIf="study.technologies.length > 3"
                    style="color: #5f6368; font-family: 'Google Sans Flex', sans-serif; font-size: 12px"
                  >
                    +{{ study.technologies.length - 3 }} more
                  </span>
                </div>

                <!-- CTA Button -->
                <button
                  (click)="selectCaseStudy(study); $event.stopPropagation()"
                  class="w-full rounded-full py-2 transition-all hover:opacity-90"
                  style="background-color: #1a1a1a; color: #fff; border: none; font-family: 'Google Sans Flex', sans-serif; font-size: 13px; font-weight: 500; cursor: pointer"
                >
                  View Case Study
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Detail Modal -->
      <div
        *ngIf="selectedStudy"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        style="background-color: rgba(0,0,0,0.5)"
        (click)="selectedStudy = null"
      >
        <div
          class="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
          (click)="$event.stopPropagation()"
          [@fadeInUp]
        >
          <!-- Close Button -->
          <div class="sticky top-0 flex justify-between items-center p-6" style="border-bottom: 1px solid rgba(0,0,0,0.07); background-color: #fff">
            <h2 style="font-family: 'Google Sans Flex', sans-serif; font-size: 24px; font-weight: 600; color: #1a1a1a; margin: 0">
              {{ selectedStudy.company }}
            </h2>
            <button
              (click)="selectedStudy = null"
              style="background: none; border: none; font-size: 24px; cursor: pointer; color: #5f6368"
            >
              ✕
            </button>
          </div>

          <!-- Modal Content -->
          <div class="p-6 space-y-8">
            <!-- Hero Section -->
            <div class="space-y-4">
              <div class="flex items-center gap-4">
                <div style="width: 50px; height: 50px; border-radius: 12px; background: linear-gradient(135deg, #4285f4, #34a853); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 28px">
                  {{ selectedStudy.logo }}
                </div>
                <div>
                  <h3 style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; font-weight: 600; color: #1a1a1a; margin: 0">
                    {{ selectedStudy.company }}
                  </h3>
                  <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; margin: 4px 0 0 0">
                    {{ selectedStudy.industry }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Metrics Grid -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div
                *ngFor="let metric of selectedStudy.metrics"
                class="rounded-xl p-4"
                style="background-color: #fafafa; border: 1px solid rgba(0,0,0,0.07)"
              >
                <div style="font-family: 'Google Sans Flex', sans-serif; font-size: 20px; font-weight: 600; color: #34a853; margin-bottom: 4px">
                  {{ metric.value }}
                </div>
                <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; color: #5f6368; margin: 0">
                  {{ metric.label }}
                </p>
              </div>
            </div>

            <!-- Problem, Solution, Results -->
            <div class="space-y-6">
              <div>
                <h4 style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; font-weight: 600; color: #1a1a1a; margin-bottom: 12px">
                  The Challenge
                </h4>
                <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; line-height: 1.8">
                  {{ selectedStudy.problem }}
                </p>
              </div>

              <div>
                <h4 style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; font-weight: 600; color: #1a1a1a; margin-bottom: 12px">
                  Our Solution
                </h4>
                <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; line-height: 1.8">
                  {{ selectedStudy.solution }}
                </p>
              </div>

              <div>
                <h4 style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; font-weight: 600; color: #1a1a1a; margin-bottom: 12px">
                  The Results
                </h4>
                <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; line-height: 1.8">
                  {{ selectedStudy.results }}
                </p>
              </div>
            </div>

            <!-- Technologies -->
            <div>
              <h4 style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; font-weight: 600; color: #1a1a1a; margin-bottom: 12px">
                Technologies Used
              </h4>
              <div class="flex flex-wrap gap-2">
                <span
                  *ngFor="let tech of selectedStudy.technologies"
                  class="px-3 py-1 rounded-full text-sm font-medium"
                  [style.background-color]="tech.color + '20'"
                  [style.color]="tech.color"
                  style="font-family: 'Google Sans Flex', sans-serif"
                >
                  {{ tech.name }}
                </span>
              </div>
            </div>

            <!-- CTA -->
            <div class="flex gap-3 pt-4" style="border-top: 1px solid rgba(0,0,0,0.07)">
              <button
                (click)="selectedStudy = null"
                class="flex-1 rounded-full py-3 transition-all"
                style="background-color: #f1f3f4; color: #1a1a1a; border: none; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; cursor: pointer"
              >
                Close
              </button>
              <button
                class="flex-1 rounded-full py-3 transition-all hover:opacity-90"
                style="background-color: #1a1a1a; color: #fff; border: none; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; cursor: pointer"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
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
export class CaseStudiesComponent implements OnInit {
  caseStudies: CaseStudy[] = [
    {
      id: '1',
      company: 'TechFlow',
      logo: '⚡',
      industry: 'fintech',
      problem: 'TechFlow faced significant performance bottlenecks in their payment processing system, with API response times averaging 2.5 seconds.',
      solution: 'We implemented a comprehensive optimization strategy including code-splitting, lazy loading, and database indexing improvements.',
      results: 'Reduced API response time by 40% and improved user satisfaction scores by 25%.',
      metrics: [
        { label: 'Performance Improvement', value: '40%' },
        { label: 'Response Time', value: '1.5s' },
        { label: 'User Satisfaction', value: '+25%' },
        { label: 'Cost Savings', value: '35%' },
      ],
      technologies: [
        { name: 'React', color: '#4285f4' },
        { name: 'Node.js', color: '#34a853' },
        { name: 'PostgreSQL', color: '#5f6368' },
        { name: 'Redis', color: '#ea4335' },
      ],
      image: '/case-1.jpg',
      imageAlt: 'TechFlow Payment System',
    },
    {
      id: '2',
      company: 'HealthHub',
      logo: '🏥',
      industry: 'healthcare',
      problem: 'HealthHub needed to migrate their legacy monolithic application to a modern microservices architecture while maintaining zero downtime.',
      solution: 'We designed and implemented a phased migration approach using containerization and orchestration technologies.',
      results: 'Successfully migrated 50+ microservices with 99.99% uptime maintained throughout the process.',
      metrics: [
        { label: 'Uptime', value: '99.99%' },
        { label: 'Services Migrated', value: '50+' },
        { label: 'Deployment Time', value: '-60%' },
        { label: 'Scalability', value: '10x' },
      ],
      technologies: [
        { name: 'Kubernetes', color: '#4285f4' },
        { name: 'Docker', color: '#2496ed' },
        { name: 'Java', color: '#ea4335' },
        { name: 'Istio', color: '#466bb0' },
      ],
      image: '/case-2.jpg',
      imageAlt: 'HealthHub Migration',
    },
    {
      id: '3',
      company: 'ShopGenius',
      logo: '🛒',
      industry: 'ecommerce',
      problem: 'ShopGenius experienced severe performance degradation during peak shopping seasons with conversion rates dropping significantly.',
      solution: 'Implemented advanced caching strategies, CDN optimization, and database query optimization to handle peak loads.',
      results: 'Achieved 50% improvement in page load speed and 30% increase in conversion rates during peak seasons.',
      metrics: [
        { label: 'Load Speed', value: '-50%' },
        { label: 'Conversions', value: '+30%' },
        { label: 'User Retention', value: '+22%' },
        { label: 'Revenue Growth', value: '+45%' },
      ],
      technologies: [
        { name: 'Next.js', color: '#1a1a1a' },
        { name: 'GraphQL', color: '#e10098' },
        { name: 'MongoDB', color: '#13aa52' },
        { name: 'Elasticsearch', color: '#005571' },
      ],
      image: '/case-3.jpg',
      imageAlt: 'ShopGenius Platform',
    },
    {
      id: '4',
      company: 'NewsHub',
      logo: '📰',
      industry: 'media',
      problem: 'NewsHub struggled with managing real-time content distribution across multiple platforms with inconsistent user experience.',
      solution: 'Built a unified content management system with real-time synchronization and adaptive delivery optimization.',
      results: 'Reduced content publishing time from 30 minutes to 2 minutes while improving reach by 65%.',
      metrics: [
        { label: 'Publishing Time', value: '-93%' },
        { label: 'Content Reach', value: '+65%' },
        { label: 'Reader Engagement', value: '+40%' },
        { label: 'Platform Availability', value: '99.95%' },
      ],
      technologies: [
        { name: 'Vue.js', color: '#42b983' },
        { name: 'Python', color: '#3776ab' },
        { name: 'Apache Kafka', color: '#000' },
        { name: 'Elasticsearch', color: '#005571' },
      ],
      image: '/case-4.jpg',
      imageAlt: 'NewsHub Platform',
    },
    {
      id: '5',
      company: 'CloudSoft',
      logo: '☁️',
      industry: 'saas',
      problem: 'CloudSoft needed to improve their multi-tenant architecture to support 10x growth in customer base with better isolation and security.',
      solution: 'Redesigned the entire architecture with tenant-aware routing, data isolation, and enhanced security protocols.',
      results: 'Scaled to support 10,000+ customers with improved security compliance and reduced operational overhead.',
      metrics: [
        { label: 'Customer Capacity', value: '10000+' },
        { label: 'Security Score', value: '99%' },
        { label: 'Operational Cost', value: '-40%' },
        { label: 'Deployment Cycles', value: '-55%' },
      ],
      technologies: [
        { name: 'Angular', color: '#dd0031' },
        { name: 'Node.js', color: '#34a853' },
        { name: 'AWS', color: '#ff9900' },
        { name: 'PostgreSQL', color: '#5f6368' },
      ],
      image: '/case-5.jpg',
      imageAlt: 'CloudSoft Architecture',
    },
    {
      id: '6',
      company: 'DataFlow',
      logo: '📊',
      industry: 'saas',
      problem: 'DataFlow needed to process and visualize massive datasets in real-time while maintaining sub-second query latency.',
      solution: 'Implemented a distributed data processing pipeline with advanced caching and visualization optimization.',
      results: 'Achieved sub-second query responses for 99% of queries even with 100x data growth.',
      metrics: [
        { label: 'Query Latency', value: '<100ms' },
        { label: 'Data Processing', value: '+100x' },
        { label: 'Visualization Speed', value: '-70%' },
        { label: 'User Growth', value: '+200%' },
      ],
      technologies: [
        { name: 'React', color: '#4285f4' },
        { name: 'Apache Spark', color: '#e25a1c' },
        { name: 'ClickHouse', color: '#ffcc00' },
        { name: 'D3.js', color: '#f9a825' },
      ],
      image: '/case-6.jpg',
      imageAlt: 'DataFlow Analytics',
    },
  ];

  filteredCaseStudies: CaseStudy[] = [];
  selectedStudy: CaseStudy | null = null;
  searchQuery = '';
  selectedIndustry = '';
  selectedTechnology = '';

  ngOnInit() {
    this.filteredCaseStudies = [...this.caseStudies];
    window.scrollTo(0, 0);
  }

  filterCaseStudies() {
    this.filteredCaseStudies = this.caseStudies.filter(study => {
      const matchesSearch = study.company.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                          study.problem.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesIndustry = !this.selectedIndustry || study.industry === this.selectedIndustry;
      const matchesTech = !this.selectedTechnology ||
                         study.technologies.some(t => t.name === this.selectedTechnology);

      return matchesSearch && matchesIndustry && matchesTech;
    });
  }

  selectCaseStudy(study: CaseStudy) {
    this.selectedStudy = study;
  }

  getIndustryIcon(industry: string): string {
    const icons: { [key: string]: string } = {
      fintech: '💰',
      healthcare: '🏥',
      saas: '☁️',
      ecommerce: '🛒',
      media: '📰',
    };
    return icons[industry] || '📊';
  }
}
