import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  tags: string[];
  helpfulCount: number;
  unhelpfulCount: number;
  isHelpful?: boolean;
}

export interface FaqCategory {
  name: string;
  slug: string;
  count: number;
}

@Injectable({
  providedIn: 'root'
})
export class FaqService {
  private faqs: FaqItem[] = [
    // Getting Started
    {
      id: 'faq-1',
      question: 'How do I get started with the platform?',
      answer: 'Getting started is easy! Follow these steps: 1) Create an account on our website, 2) Verify your email, 3) Set up your profile, 4) Create your first project. Check our Installation guide for detailed instructions.',
      category: 'Getting Started',
      tags: ['setup', 'installation', 'beginner'],
      helpfulCount: 245,
      unhelpfulCount: 12
    },
    {
      id: 'faq-2',
      question: 'What are the system requirements?',
      answer: 'You need Node.js 18.0 or higher, npm 9.0 or higher, a modern web browser (Chrome, Firefox, Safari, or Edge), at least 2GB RAM, and 100MB free disk space. These are the minimum requirements for development.',
      category: 'Getting Started',
      tags: ['requirements', 'system', 'technical'],
      helpfulCount: 189,
      unhelpfulCount: 8
    },
    {
      id: 'faq-3',
      question: 'Is there a free trial available?',
      answer: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required. After the trial, choose a plan that fits your needs or continue with our free tier with limited features.',
      category: 'Getting Started',
      tags: ['trial', 'pricing', 'free'],
      helpfulCount: 312,
      unhelpfulCount: 15
    },
    {
      id: 'faq-4',
      question: 'How long does setup take?',
      answer: 'Basic setup takes about 5-10 minutes. You can have your first project running in less than 15 minutes. For advanced configurations, allow 30 minutes to an hour.',
      category: 'Getting Started',
      tags: ['setup', 'quick-start', 'time'],
      helpfulCount: 156,
      unhelpfulCount: 5
    },
    {
      id: 'faq-5',
      question: 'Do you offer onboarding assistance?',
      answer: 'Absolutely! We provide video tutorials, written guides, interactive walkthroughs, and one-on-one support for enterprise customers. Our support team is available 24/7 to help.',
      category: 'Getting Started',
      tags: ['support', 'onboarding', 'assistance'],
      helpfulCount: 198,
      unhelpfulCount: 7
    },

    // Pricing & Billing
    {
      id: 'faq-6',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, bank transfers, and purchase orders for enterprise customers. All transactions are processed securely.',
      category: 'Pricing & Billing',
      tags: ['payment', 'billing', 'methods'],
      helpfulCount: 287,
      unhelpfulCount: 9
    },
    {
      id: 'faq-7',
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, you can cancel your subscription anytime without penalties. Your access will continue until the end of your current billing period. No questions asked.',
      category: 'Pricing & Billing',
      tags: ['cancellation', 'refund', 'policy'],
      helpfulCount: 401,
      unhelpfulCount: 18
    },
    {
      id: 'faq-8',
      question: 'Do you offer discounts for annual billing?',
      answer: 'Yes! Annual subscriptions save you 20% compared to monthly billing. We also offer volume discounts for teams and enterprise plans. Contact our sales team for custom pricing.',
      category: 'Pricing & Billing',
      tags: ['discount', 'annual', 'billing'],
      helpfulCount: 334,
      unhelpfulCount: 11
    },
    {
      id: 'faq-9',
      question: 'What\'s included in each plan?',
      answer: 'Our Free plan includes basic features, up to 2 projects, and community support. Pro includes unlimited projects, advanced analytics, and priority support. Enterprise includes everything plus custom features and dedicated support.',
      category: 'Pricing & Billing',
      tags: ['plans', 'features', 'comparison'],
      helpfulCount: 456,
      unhelpfulCount: 22
    },
    {
      id: 'faq-10',
      question: 'Is there a refund policy?',
      answer: 'We offer a 30-day money-back guarantee. If you\'re not satisfied, request a refund within 30 days of purchase for a full refund, no questions asked.',
      category: 'Pricing & Billing',
      tags: ['refund', 'guarantee', 'policy'],
      helpfulCount: 278,
      unhelpfulCount: 14
    },

    // Features
    {
      id: 'faq-11',
      question: 'What integrations do you support?',
      answer: 'We support integrations with GitHub, GitLab, Slack, Jira, Microsoft Teams, Zapier, and many more. Check our integrations marketplace for the complete list. Custom integrations available for enterprise customers.',
      category: 'Features',
      tags: ['integrations', 'api', 'third-party'],
      helpfulCount: 322,
      unhelpfulCount: 13
    },
    {
      id: 'faq-12',
      question: 'Can I collaborate with my team in real-time?',
      answer: 'Yes! Our platform supports real-time collaboration. Multiple team members can work on the same project simultaneously, see live updates, and communicate through built-in chat.',
      category: 'Features',
      tags: ['collaboration', 'real-time', 'team'],
      helpfulCount: 389,
      unhelpfulCount: 16
    },
    {
      id: 'faq-13',
      question: 'What security features are included?',
      answer: 'We provide end-to-end encryption, two-factor authentication, IP whitelisting, role-based access control, SOC 2 Type II certification, and regular security audits. Enterprise customers get additional security features.',
      category: 'Features',
      tags: ['security', 'encryption', 'compliance'],
      helpfulCount: 298,
      unhelpfulCount: 10
    },
    {
      id: 'faq-14',
      question: 'Can I export my data?',
      answer: 'Yes, you can export your data anytime in multiple formats (JSON, CSV, XML). You own your data and can download it at any time. We also provide API access for programmatic exports.',
      category: 'Features',
      tags: ['export', 'data', 'backup'],
      helpfulCount: 267,
      unhelpfulCount: 8
    },
    {
      id: 'faq-15',
      question: 'Is there an API for custom development?',
      answer: 'Absolutely! We provide a comprehensive REST API with full documentation. You can build custom applications, automate workflows, and integrate with your existing tools. API access is available on all paid plans.',
      category: 'Features',
      tags: ['api', 'development', 'integration'],
      helpfulCount: 234,
      unhelpfulCount: 9
    },

    // Support & Technical
    {
      id: 'faq-16',
      question: 'What is your uptime guarantee?',
      answer: 'We guarantee 99.9% uptime with a Service Level Agreement (SLA). Our infrastructure is distributed across multiple regions for redundancy. We have a dedicated monitoring team.',
      category: 'Support & Technical',
      tags: ['uptime', 'sla', 'reliability'],
      helpfulCount: 276,
      unhelpfulCount: 11
    },
    {
      id: 'faq-17',
      question: 'How often do you release updates?',
      answer: 'We release updates weekly with new features, improvements, and bug fixes. Major updates happen monthly. All updates are tested thoroughly before release to ensure stability.',
      category: 'Support & Technical',
      tags: ['updates', 'releases', 'roadmap'],
      helpfulCount: 198,
      unhelpfulCount: 7
    },
    {
      id: 'faq-18',
      question: 'What should I do if I encounter a bug?',
      answer: 'Report bugs through our support portal, email support@example.com, or our GitHub issues page. Include steps to reproduce, expected behavior, and your system information. Our team will investigate and provide a fix.',
      category: 'Support & Technical',
      tags: ['bug', 'support', 'report'],
      helpfulCount: 212,
      unhelpfulCount: 8
    },
    {
      id: 'faq-19',
      question: 'How do I increase my storage limit?',
      answer: 'Storage limits depend on your plan. Free tier: 5GB, Pro: 50GB, Business: 500GB. You can upgrade anytime, and the new limit is applied immediately. Additional storage can be purchased separately.',
      category: 'Support & Technical',
      tags: ['storage', 'limits', 'upgrade'],
      helpfulCount: 156,
      unhelpfulCount: 6
    },
    {
      id: 'faq-20',
      question: 'Is there a status page where I can check service health?',
      answer: 'Yes! Visit status.example.com to check real-time status of all services. You can subscribe to status updates via email or Slack. We post incident reports and maintenance notices there.',
      category: 'Support & Technical',
      tags: ['status', 'health', 'incidents'],
      helpfulCount: 189,
      unhelpfulCount: 5
    },

    // Account Management
    {
      id: 'faq-21',
      question: 'How do I change my password?',
      answer: 'Go to Account Settings → Security → Change Password. Enter your current password and new password. For security, your session will be logged out on all devices.',
      category: 'Account Management',
      tags: ['password', 'security', 'account'],
      helpfulCount: 267,
      unhelpfulCount: 9
    },
    {
      id: 'faq-22',
      question: 'How do I delete my account?',
      answer: 'You can delete your account from Account Settings → Danger Zone → Delete Account. This is permanent and cannot be undone. All your data will be deleted within 30 days.',
      category: 'Account Management',
      tags: ['delete', 'account', 'permanent'],
      helpfulCount: 134,
      unhelpfulCount: 12
    },
    {
      id: 'faq-23',
      question: 'Can I have multiple accounts?',
      answer: 'Yes, you can create multiple accounts with different email addresses. However, only one account per email is allowed. Consider using teams instead for organizational collaboration.',
      category: 'Account Management',
      tags: ['accounts', 'email', 'teams'],
      helpfulCount: 178,
      unhelpfulCount: 7
    },
    {
      id: 'faq-24',
      question: 'How do I enable two-factor authentication?',
      answer: 'Go to Account Settings → Security → Two-Factor Authentication. Choose your method (authenticator app, SMS, or email), follow the setup instructions, and save your backup codes in a safe place.',
      category: 'Account Management',
      tags: ['2fa', 'security', 'authentication'],
      helpfulCount: 345,
      unhelpfulCount: 14
    }
  ];

  private helpfulVotesSubject = new BehaviorSubject<{ [key: string]: boolean }>({});

  constructor() {}

  getFaqs(): Observable<FaqItem[]> {
    return of(this.faqs);
  }

  getFaqsByCategory(category: string): Observable<FaqItem[]> {
    return of(this.faqs.filter(faq => faq.category === category));
  }

  getCategories(): Observable<FaqCategory[]> {
    const categories = new Map<string, number>();
    this.faqs.forEach(faq => {
      const count = categories.get(faq.category) || 0;
      categories.set(faq.category, count + 1);
    });

    return of(
      Array.from(categories.entries())
        .map(([name, count]) => ({
          name,
          slug: name.toLowerCase().replace(/\s+/g, '-'),
          count
        }))
        .sort((a, b) => a.name.localeCompare(b.name))
    );
  }

  searchFaqs(query: string): Observable<FaqItem[]> {
    const lowerQuery = query.toLowerCase();
    return of(
      this.faqs.filter(
        faq =>
          faq.question.toLowerCase().includes(lowerQuery) ||
          faq.answer.toLowerCase().includes(lowerQuery) ||
          faq.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
      )
    );
  }

  markHelpful(faqId: string, helpful: boolean): void {
    const faq = this.faqs.find(f => f.id === faqId);
    if (faq) {
      const votes = this.helpfulVotesSubject.value;
      const previousVote = votes[faqId];

      if (helpful) {
        faq.helpfulCount += 1;
        if (previousVote === false) {
          faq.unhelpfulCount -= 1;
        }
      } else {
        faq.unhelpfulCount += 1;
        if (previousVote === true) {
          faq.helpfulCount -= 1;
        }
      }

      votes[faqId] = helpful;
      this.helpfulVotesSubject.next(votes);
    }
  }

  getHelpfulVotes(): Observable<{ [key: string]: boolean }> {
    return this.helpfulVotesSubject.asObservable();
  }
}
