import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';

interface Section {
  id: string;
  title: string;
  content: string;
}

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-full bg-white">
      <!-- Hero Section -->
      <section class="w-full py-20 md:py-32 px-6 md:px-8" style="background: linear-gradient(135deg, #f0f4ff 0%, #fff 100%)">
        <div class="max-w-4xl mx-auto text-center" [@fadeInUp]>
          <h1 style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(36px, 6vw, 60px); font-weight: 400; line-height: 1.1; letter-spacing: -0.018em; color: #1a1a1a; margin-bottom: 24px">
            Terms of Service
          </h1>
          <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; color: #5f6368">
            Last updated: March 17, 2025 | Version 2.1
          </p>
        </div>
      </section>

      <!-- Content Wrapper -->
      <section class="w-full py-12 px-6 md:px-8">
        <div class="max-w-5xl mx-auto">
          <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <!-- Table of Contents -->
            <div class="lg:col-span-1">
              <div
                class="sticky top-8"
                style="background-color: #fafafa; border-radius: 12px; padding: 24px; border: 1px solid rgba(0,0,0,0.07)"
              >
                <h3 style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 600; color: #1a1a1a; margin-bottom: 16px; text-transform: uppercase; letter-spacing: 0.05em">
                  Contents
                </h3>
                <nav class="space-y-2">
                  <a
                    *ngFor="let section of sections"
                    [href]="'#' + section.id"
                    (click)="scrollToSection(section.id)"
                    class="block px-3 py-2 rounded text-sm transition-colors"
                    [style.background-color]="activeSection === section.id ? '#e8eaed' : 'transparent'"
                    style="color: #1a1a1a; font-family: 'Google Sans Flex', sans-serif; text-decoration: none"
                  >
                    {{ section.title }}
                  </a>
                </nav>
              </div>
            </div>

            <!-- Main Content -->
            <div class="lg:col-span-3 space-y-12">
              <div *ngFor="let section of sections" [id]="section.id" class="scroll-mt-8">
                <h2 style="font-family: 'Google Sans Flex', sans-serif; font-size: 24px; font-weight: 600; color: #1a1a1a; margin-bottom: 16px">
                  {{ section.title }}
                </h2>
                <div style="font-family: 'Google Sans Flex', sans-serif; font-size: 15px; color: #5f6368; line-height: 1.8; white-space: pre-wrap">
                  {{ section.content }}
                </div>
              </div>

              <!-- Contact Section -->
              <div
                class="mt-16 p-8 rounded-2xl"
                style="background-color: #f0f4ff; border: 1px solid rgba(66, 133, 244, 0.2)"
              >
                <h3 style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; font-weight: 600; color: #1a1a1a; margin-bottom: 12px">
                  Questions about these terms?
                </h3>
                <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; margin-bottom: 16px; line-height: 1.6">
                  If you have any questions about these Terms of Service, please contact our legal team at legal&#64;antigravity.com
                </p>
                <a
                  href="/contact"
                  class="inline-flex items-center rounded-full transition-opacity hover:opacity-90"
                  style="background-color: #4285f4; color: #fff; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; padding: 12px 24px; text-decoration: none;"
                >
                  Contact Us
                </a>
              </div>
            </div>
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
  ],
})
export class TermsComponent implements OnInit {
  activeSection = 'agreement';

  sections: Section[] = [
    {
      id: 'agreement',
      title: '1. Agreement to Terms',
      content: `These Terms of Service ("Terms") constitute a legally binding agreement between you ("User" or "you") and Antigravity ("Company," "we," "us," or "our"). By accessing, visiting, or using the Antigravity website, application, or services (collectively, the "Service"), you agree to be bound by these Terms. If you do not agree to abide by the above, please do not use this service.

We reserve the right to modify these Terms at any time. Your continued use of the Service following the posting of changes to these Terms means you accept and agree to the changes.`,
    },
    {
      id: 'use',
      title: '2. Use of Service',
      content: `You agree to use the Service only for lawful purposes and in a way that does not infringe upon the rights of others or restrict their use and enjoyment of the Service. Prohibited behavior includes:

• Harassing or causing distress or inconvenience to any person
• Obscene or offensive language or images
• Disrupting the normal flow of dialogue within our Service
• Attempting to gain unauthorized access to our systems
• Uploading or transmitting viruses or any malicious code
• Collecting or tracking personal information of others
• Spamming, phishing, pretexting, scraping, or phishing
• Interfering with or disrupting servers or networks
• Reverse engineering, disassembling, or attempting to derive source code
• Removing or altering any proprietary notices or labels`,
    },
    {
      id: 'intellectual',
      title: '3. Intellectual Property Rights',
      content: `All content included on the Service, such as text, graphics, logos, images, and software, is the property of Antigravity or its content suppliers and is protected by international copyright laws. The compilation of all content on the Service is the exclusive property of Antigravity and protected by international copyright laws.

You may not reproduce, publish, distribute, display, modify, or transmit any content from the Service without our express written permission. All rights not expressly granted herein are reserved.`,
    },
    {
      id: 'limitations',
      title: '4. Limitations of Liability',
      content: `TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL ANTIGRAVITY, ITS OFFICERS, DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, PUNITIVE, OR EXEMPLARY DAMAGES, INCLUDING BUT NOT LIMITED TO DAMAGES FOR LOSS OF PROFITS, GOODWILL, USE, DATA OR OTHER INTANGIBLE LOSSES.

YOUR SOLE AND EXCLUSIVE REMEDY FOR ANY DISPUTE WITH ANTIGRAVITY IS TO STOP USING THE SERVICE AND/OR CANCEL YOUR ACCOUNT.`,
    },
    {
      id: 'warranty',
      title: '5. Disclaimer of Warranty',
      content: `THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS. ANTIGRAVITY MAKES NO WARRANTIES, EXPRESSED OR IMPLIED, REGARDING THE SERVICE INCLUDING, WITHOUT LIMITATION, IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.

ANTIGRAVITY DOES NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, TIMELY, SECURE, OR ERROR-FREE. ANTIGRAVITY DOES NOT WARRANT THAT THE RESULTS THAT MAY BE OBTAINED FROM THE USE OF THE SERVICE WILL BE ACCURATE OR RELIABLE.`,
    },
    {
      id: 'indemnification',
      title: '6. Indemnification',
      content: `You agree to indemnify, defend, and hold harmless Antigravity, its officers, directors, employees, agents, and suppliers from any claim, demand, loss, cause of action, damage, lawsuit, or judgment, including reasonable attorneys' fees and costs, arising out of or relating to your use of the Service or your violation of these Terms.`,
    },
    {
      id: 'termination',
      title: '7. Termination',
      content: `Antigravity reserves the right to terminate your account and access to the Service immediately, without prior notice or liability, for any reason whatsoever, including if you breach the Terms.

Upon termination, your right to use the Service will immediately cease. All provisions of these Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, and limitations of liability.`,
    },
    {
      id: 'governing',
      title: '8. Governing Law',
      content: `These Terms and Conditions and any separate agreements we may enter into with you will be governed by and construed in accordance with the laws of the jurisdiction in which Antigravity is located, without regard to its conflict of law provisions.

You agree to submit to the personal and exclusive jurisdiction of the courts located within that jurisdiction.`,
    },
    {
      id: 'changes',
      title: '9. Changes to Terms',
      content: `Antigravity reserves the right to make changes to these Terms at any time. If any provision of these Terms is found to be invalid, void, or unenforceable, the remaining provisions shall remain in full force and effect.

Your continued use of the Service after we make changes is deemed to be acceptance of those changes. If you do not agree to any modified terms, you must stop using the Service.`,
    },
    {
      id: 'contact',
      title: '10. Contact Information',
      content: `If you have any questions about these Terms of Service, please contact us at:

Antigravity Inc.
Legal Department
Email: legal&#64;antigravity.com
Address: 123 Tech Avenue, San Francisco, CA 94105
Phone: +1 (555) 123-4567

We will respond to all inquiries within 5 business days.`,
    },
  ];

  ngOnInit() {
    window.scrollTo(0, 0);
  }

  scrollToSection(sectionId: string) {
    this.activeSection = sectionId;
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
