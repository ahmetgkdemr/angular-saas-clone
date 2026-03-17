import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';
import { TeamService, TeamMember } from '../../services/team.service';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [TeamService],
  template: `
    <div class="w-full bg-white">
      <!-- Hero Section -->
      <section
        class="relative w-full flex flex-col items-center justify-center overflow-hidden py-20 md:py-32"
        style="background: linear-gradient(135deg, #f0f4ff 0%, #fff 100%)"
      >
        <div class="max-w-4xl px-6 md:px-8 text-center" [@fadeInUp]>
          <h1
            style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(36px, 6vw, 60px); font-weight: 400; line-height: 1.1; letter-spacing: -0.018em; color: #1a1a1a; margin-bottom: 24px"
          >
            Meet Our Team
          </h1>
          <p
            style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; color: #5f6368; line-height: 1.6"
          >
            Talented builders from around the world, united by a mission to transform software development.
          </p>
        </div>
      </section>

      <!-- Filters Section -->
      <section class="w-full py-12 px-6 md:px-8" style="background-color: #fafafa; border-bottom: 1px solid rgba(0,0,0,0.07)">
        <div style="max-width: 1080px; margin: 0 auto">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Department Filter -->
            <div [@fadeInUp]>
              <label style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; color: #1a1a1a; display: block; margin-bottom: 8px">
                Filter by Department
              </label>
              <select
                [(ngModel)]="selectedDepartment"
                (change)="onDepartmentChange()"
                style="width: 100%; padding: 10px 14px; border: 1px solid rgba(0,0,0,0.12); border-radius: 8px; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #1a1a1a; background-color: #fff"
              >
                <option value="">All Departments</option>
                <option *ngFor="let dept of departments" [value]="dept">
                  {{ dept }}
                </option>
              </select>
            </div>

            <!-- Search Box -->
            <div [@fadeInUp]>
              <label style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; color: #1a1a1a; display: block; margin-bottom: 8px">
                Search Team Members
              </label>
              <input
                type="text"
                [(ngModel)]="searchQuery"
                (ngModelChange)="onSearch($event)"
                placeholder="Search by name or role..."
                style="width: 100%; padding: 10px 14px; border: 1px solid rgba(0,0,0,0.12); border-radius: 8px; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #1a1a1a; background-color: #fff"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Team Grid Section -->
      <section class="w-full py-20 md:py-32 px-6 md:px-8" style="background-color: #fff">
        <div style="max-width: 1080px; margin: 0 auto">
          <p
            *ngIf="filteredMembers.length === 0"
            style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; color: #5f6368; text-align: center; padding: 40px 0"
          >
            No team members found. Try adjusting your filters.
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" [@staggerAnimation]="filteredMembers">
            <div
              *ngFor="let member of filteredMembers"
              class="group rounded-2xl overflow-hidden transition-all duration-300"
              style="background-color: #fafafa; border: 1px solid rgba(0,0,0,0.07)"
              (mouseover)="onCardHover($event, '0 12px 32px rgba(0,0,0,0.12)')"
              (mouseout)="onCardHover($event, '0 1px 3px rgba(0,0,0,0.07)')"
              [@fadeInUp]
            >
              <!-- Avatar -->
              <div class="relative overflow-hidden h-64 bg-gradient-to-br from-blue-400 to-green-400">
                <img
                  [src]="member.avatar"
                  [alt]="member.name"
                  style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease"
                  class="group-hover:scale-110"
                />
              </div>

              <!-- Content -->
              <div class="p-6">
                <h3
                  style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; font-weight: 500; color: #1a1a1a; margin-bottom: 4px"
                >
                  {{ member.name }}
                </h3>
                <p
                  style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #4285f4; font-weight: 500; margin-bottom: 12px"
                >
                  {{ member.role }}
                </p>
                <p
                  style="font-family: 'Google Sans Flex', sans-serif; font-size: 13px; color: #5f6368; line-height: 1.6; margin-bottom: 16px"
                >
                  {{ member.bio }}
                </p>

                <!-- Socials -->
                <div class="flex gap-3">
                  <a
                    *ngIf="member.socials.linkedin"
                    [href]="member.socials.linkedin"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center justify-center w-8 h-8 rounded-full transition-colors"
                    style="background-color: #e8eaed; color: #1a1a1a"
                    (mouseover)="socialHoverBg = '#4285f4'; socialHoverColor = '#fff'"
                    (mouseout)="socialHoverBg = '#e8eaed'; socialHoverColor = '#1a1a1a'"
                    [style.background-color]="socialHoverBg"
                    [style.color]="socialHoverColor"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path
                        d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                      />
                    </svg>
                  </a>
                  <a
                    *ngIf="member.socials.twitter"
                    [href]="member.socials.twitter"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center justify-center w-8 h-8 rounded-full transition-colors"
                    style="background-color: #e8eaed; color: #1a1a1a"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path
                        d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7s1.1 1.5 1.5 3c.5-2 .5-4 0-6z"
                      />
                    </svg>
                  </a>
                  <a
                    *ngIf="member.socials.github"
                    [href]="member.socials.github"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center justify-center w-8 h-8 rounded-full transition-colors"
                    style="background-color: #e8eaed; color: #1a1a1a"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path
                        d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
                      />
                    </svg>
                  </a>
                </div>

                <!-- Department badge -->
                <div class="mt-4 pt-4" style="border-top: 1px solid rgba(0,0,0,0.07)">
                  <span
                    style="display: inline-block; font-family: 'Google Sans Flex', sans-serif; font-size: 12px; font-weight: 500; padding: 4px 8px; border-radius: 4px; background-color: #e8f0fe; color: #1967d2"
                  >
                    {{ member.department }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Careers CTA -->
      <section
        class="w-full py-20 md:py-32 px-6 md:px-8"
        style="background: linear-gradient(135deg, #4285f4 0%, #34a853 100%)"
      >
        <div class="max-w-3xl mx-auto text-center" [@fadeInUp]>
          <h2
            style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(28px, 5vw, 44px); font-weight: 400; letter-spacing: -0.018em; color: #fff; margin-bottom: 16px"
          >
            Interested in Joining Us?
          </h2>
          <p
            style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; color: rgba(255,255,255,0.9); margin-bottom: 32px; line-height: 1.6"
          >
            We're always looking for talented people who are passionate about building the future of development tools.
          </p>
          <a
            href="#"
            class="inline-flex items-center rounded-full transition-opacity hover:opacity-90"
            style="background-color: #fff; color: #4285f4; font-family: 'Google Sans Flex', sans-serif; font-size: 15px; font-weight: 500; padding: 14px 28px; text-decoration: none;"
          >
            View Careers
          </a>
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
export class TeamComponent implements OnInit, OnDestroy {
  teamMembers: TeamMember[] = [];
  filteredMembers: TeamMember[] = [];
  departments: string[] = [];
  selectedDepartment = '';
  searchQuery = '';
  socialHoverBg = '#e8eaed';
  socialHoverColor = '#1a1a1a';

  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(private teamService: TeamService) {}

  ngOnInit() {
    window.scrollTo(0, 0);

    // Load team members
    this.teamService
      .getTeamMembers()
      .pipe(takeUntil(this.destroy$))
      .subscribe((members) => {
        this.teamMembers = members;
        this.filteredMembers = members;
      });

    // Load departments
    this.teamService
      .getDepartments()
      .pipe(takeUntil(this.destroy$))
      .subscribe((depts) => {
        this.departments = depts;
      });

    // Setup search debouncing
    this.searchSubject
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe((query) => {
        this.applyFilters();
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSearch(query: string) {
    this.searchQuery = query;
    this.searchSubject.next(query);
  }

  onDepartmentChange() {
    this.applyFilters();
  }

  private applyFilters() {
    let filtered = this.teamMembers;

    // Apply department filter
    if (this.selectedDepartment) {
      filtered = filtered.filter((m) => m.department === this.selectedDepartment);
    }

    // Apply search filter
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (m) =>
          m.name.toLowerCase().includes(query) ||
          m.role.toLowerCase().includes(query) ||
          m.bio.toLowerCase().includes(query)
      );
    }

    this.filteredMembers = filtered;
  }

  onCardHover(event: MouseEvent, shadow: string) {
    (event.currentTarget as HTMLElement).style.boxShadow = shadow;
  }
}
