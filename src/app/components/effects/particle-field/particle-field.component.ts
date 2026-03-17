import { Component, Input, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';

const COLORS = [
  '#4285f4', '#1a73e8', '#7b61ff', '#a142f4',
  '#ea4335', '#ff7043', '#ff9800', '#fbbc04',
  '#34a853', '#00acc1', '#e91e63', '#5f43d4',
];

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  size: number; length: number;
  rotation: number; rotationSpeed: number;
  color: string; opacity: number;
}

@Component({
  selector: 'app-particle-field',
  standalone: true,
  template: `<canvas #canvas class="absolute inset-0 w-full h-full pointer-events-none"></canvas>`,
})
export class ParticleFieldComponent implements AfterViewInit, OnDestroy {
  @Input() count = 80;
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  private animId = 0;
  private resizeHandler!: () => void;

  ngAfterViewInit() {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d')!;

    this.resizeHandler = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    this.resizeHandler();
    window.addEventListener('resize', this.resizeHandler);

    const particles: Particle[] = Array.from({ length: this.count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 1.5 + 1,
      length: Math.random() * 10 + 4,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.015,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      opacity: Math.random() * 0.55 + 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.rotation += p.rotationSpeed;
        if (p.x < -20) p.x = canvas.width + 20;
        if (p.x > canvas.width + 20) p.x = -20;
        if (p.y < -20) p.y = canvas.height + 20;
        if (p.y > canvas.height + 20) p.y = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        const w = p.size, h = p.length, r = w / 2;
        ctx.beginPath();
        ctx.moveTo(-w / 2 + r, -h / 2);
        ctx.lineTo(w / 2 - r, -h / 2);
        ctx.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
        ctx.lineTo(w / 2, h / 2 - r);
        ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
        ctx.lineTo(-w / 2 + r, h / 2);
        ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
        ctx.lineTo(-w / 2, -h / 2 + r);
        ctx.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
      this.animId = requestAnimationFrame(draw);
    };
    draw();
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.animId);
    window.removeEventListener('resize', this.resizeHandler);
  }
}
