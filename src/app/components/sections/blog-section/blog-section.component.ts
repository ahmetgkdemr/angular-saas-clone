import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Post {
  tag: string;
  title: string;
  desc: string;
  date: string;
  readTime: string;
}

@Component({
  selector: 'app-blog-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="blog" class="w-full py-28 px-8 md:px-16" style="background-color: #fafafa">
      <div style="max-width: 1080px; margin: 0 auto">
        <p class="mb-3" style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: #5f6368">
          Blog
        </p>
        <h2 class="mb-16" style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(28px, 4vw, 44px); font-weight: 400; letter-spacing: -0.018em; color: #1a1a1a; line-height: 1.18">
          Latest from the team
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            *ngFor="let post of posts"
            href="#"
            class="rounded-2xl p-6 flex flex-col transition-shadow"
            style="background-color: #fff; border: 1px solid rgba(0,0,0,0.07); text-decoration: none"
            (mouseover)="onCardHover($event, '0 4px 20px rgba(0,0,0,0.08)')"
            (mouseout)="onCardHover($event, 'none')"
          >
            <span
              class="inline-block mb-4 rounded-full px-3 py-1"
              style="font-family: 'Google Sans Flex', sans-serif; font-size: 11px; font-weight: 500; color: #1a1a1a; background-color: #f1f3f4; width: fit-content"
            >
              {{ post.tag }}
            </span>
            <h3 style="font-family: 'Google Sans Flex', sans-serif; font-size: 17px; font-weight: 500; color: #1a1a1a; line-height: 1.4; margin-bottom: 12px">
              {{ post.title }}
            </h3>
            <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; line-height: 1.6; flex: 1">
              {{ post.desc }}
            </p>
            <div class="flex items-center gap-2 mt-5" style="color: #9aa0a6">
              <span style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px">{{ post.date }}</span>
              <span>·</span>
              <span style="font-family: 'Google Sans Flex', sans-serif; font-size: 12px">{{ post.readTime }}</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  `,
})
export class BlogSectionComponent {
  posts: Post[] = [
    {
      tag: 'Product',
      title: 'Introducing multi-file agents in Antigravity',
      desc: "Today we're launching the ability to run agents that autonomously plan and execute changes across your entire repository.",
      date: 'Mar 12, 2026',
      readTime: '5 min read',
    },
    {
      tag: 'Engineering',
      title: 'How we built a 200k-token context window for code',
      desc: 'A deep dive into the infrastructure and model techniques that allow Antigravity to hold your whole project in context.',
      date: 'Feb 28, 2026',
      readTime: '8 min read',
    },
    {
      tag: 'Company',
      title: "Why we're rethinking the IDE from first principles",
      desc: "The editor hasn't fundamentally changed in 30 years. We think it's time to build something designed for the agent-first era.",
      date: 'Feb 10, 2026',
      readTime: '4 min read',
    },
  ];

  onCardHover(event: MouseEvent, shadow: string) {
    (event.currentTarget as HTMLElement).style.boxShadow = shadow;
  }
}
