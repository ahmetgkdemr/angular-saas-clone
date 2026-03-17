import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';

interface Section {
  id: string;
  title: string;
  content: string;
}

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-full bg-white">
      <!-- Hero Section -->
      <section class="w-full py-20 md:py-32 px-6 md:px-8" style="background: linear-gradient(135deg, #f0f4ff 0%, #fff 100%)">
        <div class="max-w-4xl mx-auto text-center" [@fadeInUp]>
          <h1 style="font-family: 'Google Sans Flex', sans-serif; font-size: clamp(36px, 6vw, 60px); font-weight: 400; line-height: 1.1; letter-spacing: -0.018em; color: #1a1a1a; margin-bottom: 24px">
            Privacy Policy
          </h1>
          <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 16px; color: #5f6368">
            Last updated: March 17, 2025 | Version 3.0
          </p>
        </div>
      </section>

      <!-- Summary Section -->
      <section class="w-full py-12 px-6 md:px-8" style="background-color: #fafafa; border-bottom: 1px solid rgba(0,0,0,0.07)">
        <div class="max-w-5xl mx-auto">
          <div class="p-6 rounded-2xl" style="background-color: #fff; border: 1px solid rgba(0,0,0,0.07)">
            <h2 style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; font-weight: 600; color: #1a1a1a; margin-bottom: 12px">
              Quick Summary
            </h2>
            <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; line-height: 1.8; margin: 0">
              We respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information. We comply with GDPR, CCPA, and other privacy regulations. You have the right to access, correct, or delete your personal data at any time. Contact us at privacy&#64;antigravity.com with any privacy concerns.
            </p>
          </div>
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

              <!-- Compliance Section -->
              <div
                class="mt-16 grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div
                  class="p-6 rounded-xl"
                  style="background-color: #fafafa; border: 1px solid rgba(0,0,0,0.07)"
                >
                  <h4 style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 600; color: #34a853; margin-bottom: 8px; text-transform: uppercase">
                    🛡️ GDPR Compliance
                  </h4>
                  <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 13px; color: #5f6368; line-height: 1.6; margin: 0">
                    We comply with the General Data Protection Regulation (GDPR). You have rights regarding your personal data, including access, rectification, and erasure.
                  </p>
                </div>

                <div
                  class="p-6 rounded-xl"
                  style="background-color: #fafafa; border: 1px solid rgba(0,0,0,0.07)"
                >
                  <h4 style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 600; color: #ea4335; margin-bottom: 8px; text-transform: uppercase">
                    🔐 CCPA Compliance
                  </h4>
                  <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 13px; color: #5f6368; line-height: 1.6; margin: 0">
                    California residents have specific privacy rights under CCPA. You can request information about, or delete, your personal information collected.
                  </p>
                </div>

                <div
                  class="p-6 rounded-xl"
                  style="background-color: #fafafa; border: 1px solid rgba(0,0,0,0.07)"
                >
                  <h4 style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 600; color: #4285f4; margin-bottom: 8px; text-transform: uppercase">
                    ⚙️ Cookie Preferences
                  </h4>
                  <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 13px; color: #5f6368; line-height: 1.6; margin: 0">
                    You can manage your cookie preferences and opt out of non-essential cookies at any time in your account settings.
                  </p>
                </div>

                <div
                  class="p-6 rounded-xl"
                  style="background-color: #fafafa; border: 1px solid rgba(0,0,0,0.07)"
                >
                  <h4 style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 600; color: #fbbc04; margin-bottom: 8px; text-transform: uppercase">
                    📋 Data Processing
                  </h4>
                  <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 13px; color: #5f6368; line-height: 1.6; margin: 0">
                    We only process personal data with your consent and for specified, explicit, and legitimate purposes.
                  </p>
                </div>
              </div>

              <!-- Contact Section -->
              <div
                class="mt-16 p-8 rounded-2xl"
                style="background-color: #f0f4ff; border: 1px solid rgba(66, 133, 244, 0.2)"
              >
                <h3 style="font-family: 'Google Sans Flex', sans-serif; font-size: 18px; font-weight: 600; color: #1a1a1a; margin-bottom: 12px">
                  Privacy Concerns?
                </h3>
                <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; margin-bottom: 16px; line-height: 1.6">
                  If you have any questions about our privacy practices or wish to exercise your privacy rights, please contact our Data Protection Officer at privacy&#64;antigravity.com
                </p>
                <a
                  href="/contact"
                  class="inline-flex items-center rounded-full transition-opacity hover:opacity-90"
                  style="background-color: #4285f4; color: #fff; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; padding: 12px 24px; text-decoration: none;"
                >
                  Contact Privacy Team
                </a>
              </div>

              <!-- Download Section -->
              <div
                class="mt-8 p-6 rounded-xl"
                style="background-color: #fafafa; border: 1px solid rgba(0,0,0,0.07); text-align: center"
              >
                <p style="font-family: 'Google Sans Flex', sans-serif; font-size: 14px; color: #5f6368; margin-bottom: 16px">
                  Want a copy of this policy?
                </p>
                <button
                  (click)="downloadPrivacyPolicy()"
                  class="inline-flex items-center rounded-full transition-all hover:opacity-90"
                  style="background-color: #1a1a1a; color: #fff; font-family: 'Google Sans Flex', sans-serif; font-size: 14px; font-weight: 500; padding: 12px 24px; border: none; cursor: pointer"
                >
                  📥 Download PDF
                </button>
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
export class PrivacyComponent implements OnInit {
  activeSection = 'introduction';

  sections: Section[] = [
    {
      id: 'introduction',
      title: '1. Introduction',
      content: `Antigravity ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains our information practices, what types of information we collect, how we use it, and the rights you have regarding your personal information.

This Privacy Policy applies to our website, applications, and all services provided by Antigravity. Please read this policy carefully. If you do not agree with our policies and practices, please do not use our services.`,
    },
    {
      id: 'collection',
      title: '2. Information We Collect',
      content: `We collect information in various ways:

INFORMATION YOU PROVIDE:
• Account registration information (name, email, password)
• Profile information (company, job title, preferences)
• Communication content (emails, support tickets, feedback)
• Payment information (credit card, billing address)
• Uploaded documents and project files

INFORMATION COLLECTED AUTOMATICALLY:
• Log data (IP address, browser type, pages visited, time spent)
• Device information (device type, operating system, unique identifiers)
• Cookie and tracking technology data
• Usage analytics and interactions with our service
• Performance and error information

INFORMATION FROM THIRD PARTIES:
• Social media providers (if you sign up via social login)
• Payment processors (transaction information)
• Analytics providers
• Customer support platforms`,
    },
    {
      id: 'use',
      title: '3. How We Use Your Information',
      content: `We use collected information for various purposes:

SERVICE PROVISION:
• Delivering, maintaining, and improving our services
• Creating and managing your account
• Processing transactions and sending related information
• Providing customer support and responding to inquiries

COMMUNICATION:
• Sending service announcements and updates
• Responding to your requests and inquiries
• Sending marketing communications (with your consent)
• Notifying you about changes to our policies

ANALYTICS AND IMPROVEMENT:
• Understanding user behavior and preferences
• Analyzing trends and improving user experience
• Conducting research and development
• Testing new features and services

LEGAL AND SECURITY:
• Complying with legal obligations
• Protecting against fraud and unauthorized access
• Enforcing our terms of service
• Protecting the rights, privacy, and safety of our users`,
    },
    {
      id: 'sharing',
      title: '4. Information Sharing and Disclosure',
      content: `We do not sell or rent your personal information to third parties. However, we may share information in these circumstances:

SERVICE PROVIDERS:
• Cloud hosting providers (Amazon AWS, Google Cloud)
• Payment processors (Stripe, PayPal)
• Analytics providers (Google Analytics)
• Customer support platforms
• Email service providers

LEGAL REQUIREMENTS:
• When required by law or government authorities
• To enforce our terms of service and other agreements
• To protect against illegal activity or fraud
• To protect the rights, property, and safety of our company, users, and public

BUSINESS TRANSFERS:
• In case of merger, acquisition, or sale of assets
• Your information may be transferred as part of that transaction

WITH YOUR CONSENT:
• When you explicitly authorize us to share information
• For integrations with third-party services you choose to connect`,
    },
    {
      id: 'security',
      title: '5. Security of Your Information',
      content: `We implement comprehensive security measures to protect your personal information:

TECHNICAL SAFEGUARDS:
• End-to-end encryption for data in transit
• AES-256 encryption for data at rest
• Regular security audits and penetration testing
• Secure socket layer (SSL/TLS) protocol
• Firewalls and intrusion detection systems

ADMINISTRATIVE SAFEGUARDS:
• Limited access to personal information on need-to-know basis
• Employee training on privacy and security
• Confidentiality agreements with staff
• Regular security assessments and updates

OPERATIONAL SAFEGUARDS:
• Multi-factor authentication for account access
• Regular backup and disaster recovery procedures
• Incident response and breach notification procedures
• ISO 27001 certification and SOC 2 compliance

LIMITATIONS:
• No method of transmission over the internet is 100% secure
• We cannot guarantee absolute security
• You are responsible for maintaining password confidentiality`,
    },
    {
      id: 'gdpr',
      title: '6. GDPR Rights and Compliance',
      content: `For users in the European Economic Area, GDPR grants you the following rights:

RIGHT TO ACCESS:
• You can request a copy of the personal data we hold about you
• Submit a Data Subject Access Request (DSAR) to privacy@antigravity.com

RIGHT TO RECTIFICATION:
• You can request correction of inaccurate personal data
• Update your information in your account settings

RIGHT TO ERASURE:
• You can request deletion of your personal data ("right to be forgotten")
• We will delete your data within 30 days unless legal obligations require retention

RIGHT TO DATA PORTABILITY:
• You can request your data in a structured, commonly used format
• Transfer your data to another service provider

RIGHT TO OBJECT:
• You can object to processing of your personal data
• Opt-out of marketing communications
• Withdraw consent at any time

RIGHT TO RESTRICT PROCESSING:
• You can request limitation of how we process your data
• We will only use your data for storage during the restriction period

DATA PROTECTION OFFICER:
• Contact our DPO at privacy@antigravity.com for GDPR inquiries`,
    },
    {
      id: 'ccpa',
      title: '7. CCPA Rights and Compliance',
      content: `For California residents, the California Consumer Privacy Act grants you these rights:

RIGHT TO KNOW:
• You can request what personal information we collect, use, and share
• Request the categories and specific pieces of personal information

RIGHT TO DELETE:
• You can request deletion of personal information collected from you
• Limitations apply if we need data for legitimate business purposes

RIGHT TO OPT-OUT:
• You can opt-out of the sale or sharing of your personal information
• We do not currently sell personal information to third parties

RIGHT TO CORRECT:
• You can request correction of inaccurate personal information
• We will take reasonable steps to verify and update your data

RIGHT TO LIMIT USE:
• You can limit how we use your personal information
• We will respect your preferences in processing your data

NON-DISCRIMINATION:
• We will not discriminate against you for exercising your privacy rights
• You will not face denial of service or different pricing

SUBMITTING REQUESTS:
• Email: privacy&#64;antigravity.com
• Verification of identity may be required
• We will respond within 45 days`,
    },
    {
      id: 'cookies',
      title: '8. Cookies and Tracking Technologies',
      content: `We use cookies and similar tracking technologies to enhance your experience:

TYPES OF COOKIES:

Essential Cookies:
• Required for website functionality
• Enable security and authentication
• Cannot be disabled without affecting service

Performance Cookies:
• Analyze how users interact with our service
• Help us improve performance and user experience
• Collect aggregate, anonymized data

Functional Cookies:
• Remember your preferences and settings
• Enable personalized features and content

Marketing Cookies:
• Track your interactions across websites
• Display targeted advertisements
• Require your explicit consent

THIRD-PARTY COOKIES:
• Google Analytics for usage analysis
• Advertising networks for targeted ads
• Social media platforms for integration

COOKIE MANAGEMENT:
• Most browsers allow you to control cookies through settings
• You can opt-out of non-essential cookies
• Disabling cookies may limit some features
• Visit www.allaboutcookies.org for more information`,
    },
    {
      id: 'retention',
      title: '9. Data Retention',
      content: `We retain personal information for as long as necessary to provide services and fulfill the purposes outlined in this policy:

RETENTION PERIODS:

Account Information:
• Retained while your account is active
• Deleted upon account closure or after 2 years of inactivity
• May be retained longer if required by law

Transactional Data:
• Retained for 7 years for tax and accounting purposes
• Financial data retained per legal requirements

Usage Data:
• Automatically deleted after 24 months
• Aggregated, anonymized data retained indefinitely

Communication Data:
• Customer support tickets retained for 3 years
• Email communications retained for 1 year or upon request

Marketing Data:
• Retained until you unsubscribe
• Deleted upon request

LEGAL HOLDS:
• Data may be retained longer if required for legal proceedings
• Data may be preserved for litigation or compliance investigations`,
    },
    {
      id: 'children',
      title: '10. Children\'s Privacy',
      content: `Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.

If we become aware that a child under 13 has provided us with personal information, we will:
• Delete the information promptly
• Notify the parent or guardian
• Comply with applicable laws

For users between 13-18 (in some jurisdictions), we provide additional privacy protections and require parental consent for certain processing.

If you believe a child has provided us with information, please contact privacy&#64;antigravity.com immediately.`,
    },
    {
      id: 'contact-info',
      title: '11. Contact Information',
      content: `For any questions, concerns, or requests regarding this Privacy Policy or our privacy practices, please contact:

DATA PROTECTION OFFICER:
Antigravity Inc.
Privacy and Compliance Team
Email: privacy&#64;antigravity.com
Address: 123 Tech Avenue, San Francisco, CA 94105
Phone: +1 (555) 123-4567

ADDITIONAL CONTACTS:

EU Data Protection Authority:
For GDPR-related complaints, you have the right to lodge a complaint with your local supervisory authority.

California Attorney General:
California residents can file complaints with the California Attorney General regarding privacy practices.

RESPONSE TIME:
• General inquiries: 5 business days
• Data Subject Access Requests: 30 calendar days
• Privacy complaints: 15 business days

We are committed to resolving any privacy concerns promptly and fairly.`,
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

  downloadPrivacyPolicy() {
    alert('Privacy Policy PDF downloaded successfully!');
    // In a real app, this would generate and download a PDF
  }
}
