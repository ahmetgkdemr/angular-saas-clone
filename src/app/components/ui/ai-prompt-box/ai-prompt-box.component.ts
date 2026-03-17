import {
  Component, Input, Output, EventEmitter,
  ViewChild, ElementRef, AfterViewInit, OnDestroy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-ai-prompt-box',
  standalone: true,
  imports: [CommonModule, FormsModule],
  animations: [
    trigger('fileSlide', [
      transition(':enter', [
        style({ opacity: 0, height: '0px', overflow: 'hidden' }),
        animate('150ms ease', style({ opacity: 1, height: '*' })),
      ]),
      transition(':leave', [
        animate('150ms ease', style({ opacity: 0, height: '0px' })),
      ]),
    ]),
  ],
  template: `
    <div class="w-full max-w-2xl mx-auto">
      <!-- Main input container -->
      <div
        class="rounded-3xl border p-2 shadow-[0_8px_30px_rgba(0,0,0,0.24)] transition-all duration-300"
        [style.border-color]="isLoading ? 'rgba(239,68,68,0.7)' : '#444'"
        style="background-color: #1F2023"
        (dragover)="$event.preventDefault()"
        (dragleave)="$event.preventDefault()"
        (drop)="onDrop($event)"
      >
        <!-- File previews -->
        <div *ngIf="files.length > 0" @fileSlide class="flex gap-2 px-3 pt-2 pb-1 flex-wrap">
          <div *ngFor="let file of files" class="relative group">
            <button *ngIf="filePreviews[file.name]" (click)="selectedImage = filePreviews[file.name]">
              <img [src]="filePreviews[file.name]" [alt]="file.name" class="w-16 h-16 rounded-lg object-cover" />
            </button>
            <button
              (click)="removeFile(file.name)"
              class="absolute -top-1.5 -right-1.5 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
              style="background-color: #444; border: none; cursor: pointer"
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
        </div>

        <!-- Voice recorder OR textarea -->
        <div *ngIf="isRecording; else textareaBlock" class="flex flex-col items-center py-3">
          <div class="flex items-center gap-2 mb-3">
            <div class="h-2 w-2 rounded-full bg-red-500 animate-pulse"></div>
            <span class="font-mono text-sm" style="color: rgba(255,255,255,0.8)">{{ formatTime(recordTime) }}</span>
          </div>
          <div class="flex items-center justify-center gap-0.5 px-4 h-10 w-full">
            <div
              *ngFor="let bar of waveBars; let i = index"
              class="w-0.5 rounded-full animate-pulse"
              style="background-color: rgba(255,255,255,0.5)"
              [style.height]="bar + '%'"
              [style.animation-delay]="(i * 0.05) + 's'"
            ></div>
          </div>
        </div>

        <ng-template #textareaBlock>
          <textarea
            #textarea
            [(ngModel)]="input"
            (ngModelChange)="autoResize()"
            (keydown)="onKeyDown($event)"
            [placeholder]="placeholder"
            [disabled]="isLoading"
            rows="1"
            class="flex w-full bg-transparent px-3 py-2.5 text-base focus:outline-none disabled:opacity-50 resize-none"
            style="color: #f3f4f6; min-height: 44px; max-height: 200px; font-family: inherit"
          ></textarea>
        </ng-template>

        <!-- Actions row -->
        <div class="flex items-center gap-2 px-2 pb-1.5 pt-0.5 justify-between">
          <div class="flex items-center gap-1">
            <!-- Attach -->
            <div class="relative" (mouseenter)="activeTooltip='attach'" (mouseleave)="activeTooltip=null">
              <button
                (click)="uploadRef.click()"
                class="h-8 w-8 rounded-full inline-flex items-center justify-center transition-colors"
                style="background: transparent; color: #9ca3af; border: none; cursor: pointer"
                (mouseover)="onBtnHover($event, '#3A3A40')"
                (mouseout)="onBtnHover($event, 'transparent')"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
              </button>
              <div *ngIf="activeTooltip === 'attach'" class="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 z-50 rounded-md px-3 py-1.5 text-sm text-white whitespace-nowrap" style="background-color: #1F2023; border: 1px solid #333">Attach image</div>
            </div>

            <!-- Web search -->
            <div class="relative" (mouseenter)="activeTooltip='search'" (mouseleave)="activeTooltip=null">
              <button
                (click)="toggleSearch()"
                class="h-8 w-8 rounded-full inline-flex items-center justify-center transition-colors"
                [style.color]="showSearch ? '#60a5fa' : '#9ca3af'"
                [style.background-color]="showSearch ? 'rgba(59,130,246,0.1)' : 'transparent'"
                style="border: none; cursor: pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              </button>
              <div *ngIf="activeTooltip === 'search'" class="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 z-50 rounded-md px-3 py-1.5 text-sm text-white whitespace-nowrap" style="background-color: #1F2023; border: 1px solid #333">Web search</div>
            </div>

            <!-- Extended thinking -->
            <div class="relative" (mouseenter)="activeTooltip='think'" (mouseleave)="activeTooltip=null">
              <button
                (click)="toggleThink()"
                class="h-8 w-8 rounded-full inline-flex items-center justify-center transition-colors"
                [style.color]="showThink ? '#c084fc' : '#9ca3af'"
                [style.background-color]="showThink ? 'rgba(168,85,247,0.1)' : 'transparent'"
                style="border: none; cursor: pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/><circle cx="12" cy="12" r="10"/></svg>
              </button>
              <div *ngIf="activeTooltip === 'think'" class="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 z-50 rounded-md px-3 py-1.5 text-sm text-white whitespace-nowrap" style="background-color: #1F2023; border: 1px solid #333">Extended thinking</div>
            </div>

            <!-- Canvas -->
            <div class="relative" (mouseenter)="activeTooltip='canvas'" (mouseleave)="activeTooltip=null">
              <button
                class="h-8 w-8 rounded-full inline-flex items-center justify-center transition-colors"
                style="background: transparent; color: #9ca3af; border: none; cursor: pointer"
                (mouseover)="onBtnHover($event, '#3A3A40')"
                (mouseout)="onBtnHover($event, 'transparent')"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>
              </button>
              <div *ngIf="activeTooltip === 'canvas'" class="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 z-50 rounded-md px-3 py-1.5 text-sm text-white whitespace-nowrap" style="background-color: #1F2023; border: 1px solid #333">Canvas</div>
            </div>

            <!-- Voice -->
            <div class="relative" (mouseenter)="activeTooltip='voice'" (mouseleave)="activeTooltip=null">
              <button
                (click)="toggleRecording()"
                class="h-8 w-8 rounded-full inline-flex items-center justify-center transition-colors"
                [style.color]="isRecording ? '#f87171' : '#9ca3af'"
                style="background: transparent; border: none; cursor: pointer"
                (mouseover)="onBtnHover($event, '#3A3A40')"
                (mouseout)="onBtnHover($event, 'transparent')"
              >
                <svg *ngIf="!isRecording" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
                <svg *ngIf="isRecording" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>
              </button>
              <div *ngIf="activeTooltip === 'voice'" class="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 z-50 rounded-md px-3 py-1.5 text-sm text-white whitespace-nowrap" style="background-color: #1F2023; border: 1px solid #333">{{ isRecording ? 'Stop' : 'Voice' }}</div>
            </div>
          </div>

          <!-- Submit button -->
          <button
            (click)="handleSubmit()"
            [disabled]="!input.trim() && files.length === 0 && !isLoading"
            class="h-8 w-8 rounded-full inline-flex items-center justify-center font-medium transition-colors disabled:pointer-events-none disabled:opacity-50"
            style="background-color: #fff; color: #000; border: none; cursor: pointer"
          >
            <svg *ngIf="!isLoading" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
            <svg *ngIf="isLoading" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>
          </button>
        </div>
      </div>

      <!-- Hidden file input -->
      <input
        #uploadRef
        type="file"
        accept="image/*"
        class="hidden"
        (change)="onFileChange($event)"
      />

      <!-- Image preview dialog -->
      <div
        *ngIf="selectedImage"
        class="fixed inset-0 z-50 flex items-center justify-center"
        style="background-color: rgba(0,0,0,0.6); backdrop-filter: blur(4px)"
        (click)="selectedImage = null"
      >
        <div
          class="relative w-full rounded-2xl overflow-hidden"
          style="max-width: min(90vw, 800px); background-color: #1F2023; border: 1px solid #333"
          (click)="$event.stopPropagation()"
        >
          <button
            (click)="selectedImage = null"
            class="absolute right-4 top-4 z-10 rounded-full p-2 transition-colors"
            style="background-color: rgba(46,48,51,0.8); border: none; cursor: pointer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e5e7eb" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <img [src]="selectedImage" alt="Preview" class="w-full object-contain rounded-2xl" style="max-height: 80vh" />
        </div>
      </div>
    </div>
  `,
})
export class AiPromptBoxComponent implements AfterViewInit, OnDestroy {
  @Input() placeholder = 'Type your message here...';
  @Input() isLoading = false;
  @Output() send = new EventEmitter<{ message: string; files: File[] }>();

  @ViewChild('textarea') textareaRef!: ElementRef<HTMLTextAreaElement>;
  @ViewChild('uploadRef') uploadRef!: ElementRef<HTMLInputElement>;

  input = '';
  files: File[] = [];
  filePreviews: Record<string, string> = {};
  selectedImage: string | null = null;
  isRecording = false;
  showSearch = false;
  showThink = false;
  activeTooltip: string | null = null;
  recordTime = 0;
  waveBars: number[] = Array.from({ length: 28 }, () => Math.max(15, Math.random() * 100));

  private recordTimer: ReturnType<typeof setInterval> | null = null;

  ngAfterViewInit() {}

  ngOnDestroy() {
    if (this.recordTimer) clearInterval(this.recordTimer);
  }

  autoResize() {
    const el = this.textareaRef?.nativeElement;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 200) + 'px';
  }

  onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.handleSubmit();
    }
  }

  handleSubmit() {
    if (!this.input.trim() && this.files.length === 0) return;
    this.send.emit({ message: this.input, files: this.files });
    this.input = '';
    this.files = [];
    this.filePreviews = {};
    setTimeout(() => this.autoResize(), 0);
  }

  processFile(file: File) {
    if (!file.type.startsWith('image/') || file.size > 10 * 1024 * 1024) return;
    this.files = [file];
    const reader = new FileReader();
    reader.onload = (e) => {
      this.filePreviews = { [file.name]: e.target?.result as string };
    };
    reader.readAsDataURL(file);
  }

  removeFile(name: string) {
    this.files = this.files.filter(f => f.name !== name);
    const previews = { ...this.filePreviews };
    delete previews[name];
    this.filePreviews = previews;
  }

  onFileChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) this.processFile(file);
    (event.target as HTMLInputElement).value = '';
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    if (event.dataTransfer?.files) {
      Array.from(event.dataTransfer.files).forEach(f => this.processFile(f));
    }
  }

  toggleSearch() {
    this.showSearch = !this.showSearch;
    if (this.showSearch) this.showThink = false;
  }

  toggleThink() {
    this.showThink = !this.showThink;
    if (this.showThink) this.showSearch = false;
  }

  toggleRecording() {
    this.isRecording = !this.isRecording;
    if (this.isRecording) {
      this.recordTime = 0;
      this.recordTimer = setInterval(() => this.recordTime++, 1000);
    } else {
      if (this.recordTimer) { clearInterval(this.recordTimer); this.recordTimer = null; }
      this.recordTime = 0;
    }
  }

  formatTime(s: number): string {
    return `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;
  }

  onBtnHover(event: MouseEvent, color: string) {
    (event.currentTarget as HTMLElement).style.backgroundColor = color;
  }
}
