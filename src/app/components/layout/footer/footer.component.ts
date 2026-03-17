import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-zinc-900 text-zinc-300 py-12 border-t border-zinc-800">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <!-- Company -->
          <div>
            <h4 class="font-semibold text-white mb-4">Company</h4>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/about" class="hover:text-white transition">About Us</a></li>
              <li><a routerLink="/team" class="hover:text-white transition">Team</a></li>
              <li><a routerLink="/case-studies" class="hover:text-white transition">Case Studies</a></li>
              <li><a href="#" class="hover:text-white transition">Blog</a></li>
            </ul>
          </div>

          <!-- Product -->
          <div>
            <h4 class="font-semibold text-white mb-4">Product</h4>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/pricing" class="hover:text-white transition">Pricing</a></li>
              <li><a routerLink="/docs" class="hover:text-white transition">Documentation</a></li>
              <li><a routerLink="/resources" class="hover:text-white transition">Resources</a></li>
              <li><a routerLink="/faq" class="hover:text-white transition">FAQ</a></li>
            </ul>
          </div>

          <!-- Support -->
          <div>
            <h4 class="font-semibold text-white mb-4">Support</h4>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/contact" class="hover:text-white transition">Contact Us</a></li>
              <li><a href="mailto:support@example.com" class="hover:text-white transition">Email Support</a></li>
              <li><a href="#" class="hover:text-white transition">Status Page</a></li>
              <li><a href="#" class="hover:text-white transition">Community</a></li>
            </ul>
          </div>

          <!-- Legal -->
          <div>
            <h4 class="font-semibold text-white mb-4">Legal</h4>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/privacy" class="hover:text-white transition">Privacy Policy</a></li>
              <li><a routerLink="/terms" class="hover:text-white transition">Terms of Service</a></li>
              <li><a href="#" class="hover:text-white transition">Cookie Policy</a></li>
              <li><a href="#" class="hover:text-white transition">Licenses</a></li>
            </ul>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center">
          <p class="text-sm">&copy; 2024 Angular SaaS. All rights reserved.</p>
          <div class="flex gap-4 mt-4 md:mt-0">
            <a href="#" class="text-zinc-400 hover:text-white transition">Twitter</a>
            <a href="#" class="text-zinc-400 hover:text-white transition">GitHub</a>
            <a href="#" class="text-zinc-400 hover:text-white transition">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {}
