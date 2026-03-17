import { Component, HostListener, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DropdownItem {
  iconSvg: string;
  label: string;
  desc: string;
}

const DROPDOWNS: Record<string, DropdownItem[]> = {
  'Use Cases': [
    { iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`, label: 'AI Code Generation', desc: 'Write, refactor, and debug with AI' },
    { iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="6" height="6"/><rect x="9" y="3" width="6" height="6"/><rect x="16" y="3" width="6" height="6"/><rect x="2" y="10" width="6" height="6"/><rect x="9" y="10" width="6" height="6"/><rect x="16" y="10" width="6" height="6"/><rect x="2" y="17" width="6" height="6"/><rect x="9" y="17" width="6" height="6"/><rect x="16" y="17" width="6" height="6"/></svg>`, label: 'Multi-file Editing', desc: 'Coordinated changes across your codebase' },
    { iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`, label: 'Agent Workflows', desc: 'Automate complex dev tasks end-to-end' },
    { iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`, label: 'Team Collaboration', desc: 'Share context and sessions with your team' },
  ],
  'Resources': [
    { iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`, label: 'Documentation', desc: 'Guides, API reference, and examples' },
    { iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`, label: 'Video Tutorials', desc: 'Step-by-step walkthroughs' },
    { iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`, label: 'Blog', desc: 'Updates, deep dives, and engineering stories' },
    { iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, label: 'Support', desc: 'Community forum and help center' },
  ],
};

interface NavItem {
  label: string;
  href?: string;
  dropdown?: boolean;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header
      class="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 h-[60px]"
      style="background-color: rgba(255,255,255,0.95); backdrop-filter: blur(8px); border-bottom: 1px solid rgba(0,0,0,0.06);"
    >
      <!-- Logo -->
      <a href="#" class="flex items-center gap-2 select-none" style="text-decoration: none">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L4 20h4l1.5-4h5l1.5 4h4L12 2z" fill="url(#nav-a)" />
          <defs>
            <linearGradient id="nav-a" x1="4" y1="2" x2="20" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#4285f4" />
              <stop offset="33%" stop-color="#ea4335" />
              <stop offset="66%" stop-color="#fbbc04" />
              <stop offset="100%" stop-color="#34a853" />
            </linearGradient>
          </defs>
        </svg>
        <span style="font-family: 'Google Sans Flex', sans-serif; font-size: 15px; font-weight: 500; color: #1a1a1a; letter-spacing: -0.01em;">
          Google <span style="font-weight: 400">Antigravity</span>
        </span>
      </a>

      <!-- Nav -->
      <nav class="hidden md:flex items-center gap-1">
        <div *ngFor="let item of navItems" class="relative">
          <button
            *ngIf="item.dropdown"
            (click)="toggleDropdown(item.label)"
            (mouseenter)="hoveredItem = item.label"
            (mouseleave)="hoveredItem = null"
            class="flex items-center gap-1 px-3 py-2 rounded-full transition-colors"
            [style.background-color]="hoveredItem === item.label || openDropdown === item.label ? 'rgba(0,0,0,0.05)' : 'transparent'"
            style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #3c4043; border: none; cursor: pointer;"
          >
            {{ item.label }}
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
              [style.transform]="openDropdown === item.label ? 'rotate(180deg)' : 'rotate(0deg)'"
              style="opacity: 0.6; transition: transform 0.2s">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>

          <a
            *ngIf="!item.dropdown"
            [href]="item.href"
            (mouseenter)="hoveredItem = item.label"
            (mouseleave)="hoveredItem = null"
            class="flex items-center gap-1 px-3 py-2 rounded-full transition-colors"
            [style.background-color]="hoveredItem === item.label ? 'rgba(0,0,0,0.05)' : 'transparent'"
            style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #3c4043; text-decoration: none;"
          >
            {{ item.label }}
          </a>

          <!-- Dropdown -->
          <div
            *ngIf="item.dropdown && openDropdown === item.label"
            class="absolute top-full mt-2 left-0 rounded-2xl py-2"
            style="background-color: #fff; border: 1px solid rgba(0,0,0,0.08); box-shadow: 0 8px 30px rgba(0,0,0,0.12); width: 280px; animation: fade-in 0.15s ease-out;"
          >
            <a
              *ngFor="let entry of getDropdownItems(item.label)"
              href="#"
              class="flex items-start gap-3 px-4 py-3 transition-colors"
              style="text-decoration: none; color: inherit;"
              (mouseover)="onDropdownItemHover($event, '#f8f9fa')"
              (mouseout)="onDropdownItemHover($event, 'transparent')"
            >
              <span style="color: #5f6368; margin-top: 2px; flex-shrink: 0" [innerHTML]="entry.iconSvg"></span>
              <div>
                <div style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; color: #1a1a1a;">
                  {{ entry.label }}
                </div>
                <div style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; color: #5f6368; margin-top: 2px;">
                  {{ entry.desc }}
                </div>
              </div>
            </a>
          </div>
        </div>
      </nav>

      <!-- Download CTA -->
      <a
        href="#"
        class="hidden md:flex items-center gap-2 rounded-full transition-opacity hover:opacity-90 active:scale-95"
        style="background-color: #1a1a1a; color: #fff; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; padding: 8px 18px; text-decoration: none;"
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        Download
      </a>
    </header>
  `,
})
export class HeaderComponent {
  openDropdown: string | null = null;
  hoveredItem: string | null = null;

  navItems: NavItem[] = [
    { label: 'Product', href: '#features' },
    { label: 'Use Cases', dropdown: true },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Blog', href: '#blog' },
    { label: 'Resources', dropdown: true },
  ];

  constructor(private el: ElementRef) {}

  @HostListener('document:mousedown', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.el.nativeElement.contains(event.target)) {
      this.openDropdown = null;
    }
  }

  toggleDropdown(label: string) {
    this.openDropdown = this.openDropdown === label ? null : label;
  }

  getDropdownItems(label: string): DropdownItem[] {
    return DROPDOWNS[label] ?? [];
  }

  onDropdownItemHover(event: MouseEvent, color: string) {
    (event.currentTarget as HTMLElement).style.backgroundColor = color;
  }
}
