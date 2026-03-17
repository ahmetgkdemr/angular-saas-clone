import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface DocSection {
  title: string;
  slug: string;
  docs: DocItem[];
}

export interface DocItem {
  slug: string;
  title: string;
  section: string;
  content: string;
  headings: { id: string; text: string; level: number }[];
  relatedDocs: string[];
  lastUpdated: string;
}

@Injectable({
  providedIn: 'root'
})
export class DocsService {
  private docSections: DocSection[] = [
    {
      title: 'Getting Started',
      slug: 'getting-started',
      docs: [
        {
          slug: 'introduction',
          title: 'Introduction',
          section: 'Getting Started',
          content: `# Introduction

Welcome to our comprehensive documentation. This guide will help you understand and use our platform effectively.

## What is This Platform?

Our platform is a modern SaaS solution designed to help teams collaborate and build amazing projects. Whether you're a developer, designer, or product manager, you'll find tools to streamline your workflow.

## Key Features

- **Real-time Collaboration**: Work with your team simultaneously
- **Modern Design System**: Pre-built components and design tokens
- **API-First Architecture**: RESTful APIs for seamless integration
- **Scalable Infrastructure**: Built to grow with your needs
- **Enterprise Security**: SOC 2 Type II certified

## Quick Navigation

- **New to the platform?** Start with [Installation](./installation)
- **Want to configure settings?** See [Configuration](./configuration)
- **Looking for API details?** Check [API Reference](./api-reference)

## Getting Help

If you can't find what you need:
- Browse our [Guides & Tutorials](./guides)
- Check [Troubleshooting](./troubleshooting)
- Read our [FAQ](/faq)

---

Happy building!`,
          headings: [
            { id: 'introduction', text: 'Introduction', level: 1 },
            { id: 'what-is-this-platform', text: 'What is This Platform?', level: 2 },
            { id: 'key-features', text: 'Key Features', level: 2 },
            { id: 'quick-navigation', text: 'Quick Navigation', level: 2 },
            { id: 'getting-help', text: 'Getting Help', level: 2 }
          ],
          relatedDocs: ['installation', 'configuration'],
          lastUpdated: '2024-03-15'
        },
        {
          slug: 'installation',
          title: 'Installation',
          section: 'Getting Started',
          content: `# Installation

Get up and running in minutes with our easy installation process.

## System Requirements

- Node.js 18.0 or higher
- npm 9.0 or higher (or yarn)
- A modern web browser
- 2GB RAM minimum
- 100MB free disk space

## Step 1: Clone or Download

\`\`\`bash
git clone https://github.com/yourcompany/yourproject.git
cd yourproject
\`\`\`

## Step 2: Install Dependencies

\`\`\`bash
npm install
\`\`\`

Or if you prefer yarn:

\`\`\`bash
yarn install
\`\`\`

## Step 3: Configure Environment

Create a \`.env.local\` file in the root directory:

\`\`\`env
VITE_API_URL=https://api.example.com
VITE_AUTH_TOKEN=your_auth_token
DEBUG=true
\`\`\`

## Step 4: Start the Development Server

\`\`\`bash
npm start
\`\`\`

Navigate to \`http://localhost:3000\` in your browser.

## Troubleshooting Installation

**Issue: npm install fails**
- Clear npm cache: \`npm cache clean --force\`
- Delete node_modules: \`rm -rf node_modules\`
- Try installing again

**Issue: Port 3000 is already in use**
- Kill the process: \`lsof -ti:3000 | xargs kill -9\`
- Or use a different port: \`npm start -- --port 3001\`

Next: [Configuration →](./configuration)`,
          headings: [
            { id: 'installation', text: 'Installation', level: 1 },
            { id: 'system-requirements', text: 'System Requirements', level: 2 },
            { id: 'step-1-clone-or-download', text: 'Step 1: Clone or Download', level: 2 },
            { id: 'step-2-install-dependencies', text: 'Step 2: Install Dependencies', level: 2 },
            { id: 'step-3-configure-environment', text: 'Step 3: Configure Environment', level: 2 },
            { id: 'step-4-start-the-development-server', text: 'Step 4: Start the Development Server', level: 2 },
            { id: 'troubleshooting-installation', text: 'Troubleshooting Installation', level: 2 }
          ],
          relatedDocs: ['introduction', 'configuration'],
          lastUpdated: '2024-03-14'
        }
      ]
    },
    {
      title: 'Configuration',
      slug: 'configuration',
      docs: [
        {
          slug: 'configuration',
          title: 'Configuration',
          section: 'Configuration',
          content: `# Configuration

Learn how to configure the platform for your specific needs.

## Environment Variables

Our platform uses environment variables for configuration. Create a \`.env.local\` file in your project root:

\`\`\`env
# API Configuration
VITE_API_URL=https://api.example.com
VITE_API_TIMEOUT=30000

# Authentication
VITE_AUTH_TOKEN=your_token_here
VITE_AUTH_EXPIRES=86400

# Feature Flags
VITE_FEATURE_ANALYTICS=true
VITE_FEATURE_EXPORT=true

# Debug Mode
DEBUG=false
LOG_LEVEL=info
\`\`\`

## Configuration File

Alternatively, create a \`config.json\` file:

\`\`\`json
{
  "api": {
    "baseUrl": "https://api.example.com",
    "timeout": 30000
  },
  "auth": {
    "provider": "oauth2",
    "clientId": "your_client_id"
  },
  "features": {
    "analytics": true,
    "darkMode": true
  }
}
\`\`\`

## Theme Customization

Customize colors and styles in \`theme.config.js\`:

\`\`\`javascript
module.exports = {
  colors: {
    primary: '#0066cc',
    secondary: '#ff6b6b',
    accent: '#ffd93d'
  },
  fonts: {
    body: 'Inter, sans-serif',
    heading: 'Poppins, sans-serif'
  },
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px'
  }
};
\`\`\`

## Building for Production

\`\`\`bash
npm run build
\`\`\`

This creates an optimized production build in the \`dist\` directory.

Next: [API Reference →](./api-reference)`,
          headings: [
            { id: 'configuration', text: 'Configuration', level: 1 },
            { id: 'environment-variables', text: 'Environment Variables', level: 2 },
            { id: 'configuration-file', text: 'Configuration File', level: 2 },
            { id: 'theme-customization', text: 'Theme Customization', level: 2 },
            { id: 'building-for-production', text: 'Building for Production', level: 2 }
          ],
          relatedDocs: ['installation', 'api-reference'],
          lastUpdated: '2024-03-13'
        }
      ]
    },
    {
      title: 'API Reference',
      slug: 'api-reference',
      docs: [
        {
          slug: 'api-reference',
          title: 'API Reference',
          section: 'API Reference',
          content: `# API Reference

Complete documentation for our REST API.

## Authentication

All API requests require authentication. Include your API token in the Authorization header:

\`\`\`bash
curl -H "Authorization: Bearer YOUR_API_TOKEN" \\
  https://api.example.com/v1/users
\`\`\`

## Endpoints

### Users

#### Get User
\`\`\`
GET /v1/users/:id
\`\`\`

Response:
\`\`\`json
{
  "id": "user_123",
  "email": "user@example.com",
  "name": "John Doe",
  "role": "admin",
  "createdAt": "2024-01-01T00:00:00Z"
}
\`\`\`

#### Create User
\`\`\`
POST /v1/users
\`\`\`

Request:
\`\`\`json
{
  "email": "newuser@example.com",
  "name": "Jane Doe",
  "role": "user"
}
\`\`\`

### Projects

#### List Projects
\`\`\`
GET /v1/projects
\`\`\`

Query Parameters:
- \`page\`: Page number (default: 1)
- \`limit\`: Results per page (default: 20)
- \`sort\`: Sort field (createdAt, name)

#### Get Project
\`\`\`
GET /v1/projects/:id
\`\`\`

#### Create Project
\`\`\`
POST /v1/projects
\`\`\`

Request:
\`\`\`json
{
  "name": "My Project",
  "description": "Project description",
  "visibility": "private"
}
\`\`\`

## Error Handling

API errors return JSON with appropriate HTTP status codes:

\`\`\`json
{
  "error": {
    "code": "INVALID_REQUEST",
    "message": "Email is required",
    "details": {
      "field": "email"
    }
  }
}
\`\`\`

## Rate Limiting

API requests are limited to 1000 requests per hour per API token. Check \`X-RateLimit-*\` headers in the response.

Next: [Guides & Tutorials →](./guides)`,
          headings: [
            { id: 'api-reference', text: 'API Reference', level: 1 },
            { id: 'authentication', text: 'Authentication', level: 2 },
            { id: 'endpoints', text: 'Endpoints', level: 2 },
            { id: 'users', text: 'Users', level: 3 },
            { id: 'projects', text: 'Projects', level: 3 },
            { id: 'error-handling', text: 'Error Handling', level: 2 },
            { id: 'rate-limiting', text: 'Rate Limiting', level: 2 }
          ],
          relatedDocs: ['configuration', 'guides'],
          lastUpdated: '2024-03-12'
        }
      ]
    },
    {
      title: 'Guides & Tutorials',
      slug: 'guides',
      docs: [
        {
          slug: 'guides',
          title: 'Guides & Tutorials',
          section: 'Guides & Tutorials',
          content: `# Guides & Tutorials

Step-by-step guides to help you get the most out of the platform.

## Getting Started with Projects

### Creating Your First Project

1. Log in to your account
2. Click "New Project" in the top-right
3. Enter a project name and description
4. Choose visibility (public or private)
5. Click "Create"

Your project is now ready to use!

### Inviting Team Members

1. Open your project
2. Go to "Settings" → "Team"
3. Click "Invite Member"
4. Enter email addresses (comma-separated)
5. Choose role: Admin, Editor, or Viewer
6. Click "Send Invitations"

## Advanced Features

### Using Webhooks

Webhooks allow you to receive real-time notifications when events occur:

\`\`\`bash
curl -X POST https://api.example.com/v1/webhooks \\
  -H "Authorization: Bearer YOUR_API_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "event": "project.created",
    "url": "https://your-app.com/webhooks/projects",
    "active": true
  }'
\`\`\`

### Bulk Operations

Export and import data in bulk:

\`\`\`bash
# Export users
curl https://api.example.com/v1/users/export \\
  -H "Authorization: Bearer YOUR_API_TOKEN" \\
  -o users.csv

# Import projects
curl -X POST https://api.example.com/v1/projects/import \\
  -H "Authorization: Bearer YOUR_API_TOKEN" \\
  -F "file=@projects.csv"
\`\`\`

## Best Practices

- Use strong, unique passwords
- Regularly rotate your API tokens
- Use environment variables for sensitive data
- Monitor your usage and set alerts
- Back up your data regularly

Next: [Troubleshooting →](./troubleshooting)`,
          headings: [
            { id: 'guides-tutorials', text: 'Guides & Tutorials', level: 1 },
            { id: 'getting-started-with-projects', text: 'Getting Started with Projects', level: 2 },
            { id: 'creating-your-first-project', text: 'Creating Your First Project', level: 3 },
            { id: 'inviting-team-members', text: 'Inviting Team Members', level: 3 },
            { id: 'advanced-features', text: 'Advanced Features', level: 2 },
            { id: 'using-webhooks', text: 'Using Webhooks', level: 3 },
            { id: 'bulk-operations', text: 'Bulk Operations', level: 3 },
            { id: 'best-practices', text: 'Best Practices', level: 2 }
          ],
          relatedDocs: ['api-reference', 'troubleshooting'],
          lastUpdated: '2024-03-11'
        }
      ]
    },
    {
      title: 'Troubleshooting',
      slug: 'troubleshooting',
      docs: [
        {
          slug: 'troubleshooting',
          title: 'Troubleshooting',
          section: 'Troubleshooting',
          content: `# Troubleshooting

Common issues and how to solve them.

## Installation Issues

### npm install fails with permission errors

\`\`\`bash
# Try using sudo (not recommended)
sudo npm install

# Or fix npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
\`\`\`

### Module not found errors

\`\`\`bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
\`\`\`

## Runtime Issues

### Application won't start

1. Check Node.js version: \`node --version\` (should be 18+)
2. Check port availability: \`lsof -i :3000\`
3. Check for syntax errors in config files
4. Clear build cache: \`npm run clean\`

### API connection errors

- Verify API URL in environment variables
- Check network connectivity
- Ensure API token is valid
- Check CORS settings if using custom domain

## Performance Issues

### Slow loading times

- Check browser DevTools Network tab for slow requests
- Enable caching: Set \`CACHE_ENABLED=true\`
- Optimize images and assets
- Use Content Delivery Network (CDN)

### High memory usage

- Check for memory leaks in console
- Limit logging level: \`LOG_LEVEL=error\`
- Close unused tabs
- Restart the application

## Getting More Help

- Check our [FAQ](/faq)
- Read [API Reference](./api-reference)
- Contact support: support@example.com
- Join our community: community.example.com`,
          headings: [
            { id: 'troubleshooting', text: 'Troubleshooting', level: 1 },
            { id: 'installation-issues', text: 'Installation Issues', level: 2 },
            { id: 'npm-install-fails-with-permission-errors', text: 'npm install fails with permission errors', level: 3 },
            { id: 'module-not-found-errors', text: 'Module not found errors', level: 3 },
            { id: 'runtime-issues', text: 'Runtime Issues', level: 2 },
            { id: 'application-wont-start', text: 'Application won\'t start', level: 3 },
            { id: 'api-connection-errors', text: 'API connection errors', level: 3 },
            { id: 'performance-issues', text: 'Performance Issues', level: 2 },
            { id: 'slow-loading-times', text: 'Slow loading times', level: 3 },
            { id: 'high-memory-usage', text: 'High memory usage', level: 3 },
            { id: 'getting-more-help', text: 'Getting More Help', level: 2 }
          ],
          relatedDocs: ['installation', 'guides'],
          lastUpdated: '2024-03-10'
        }
      ]
    }
  ];

  constructor() {}

  getSections(): Observable<DocSection[]> {
    return of(this.docSections);
  }

  getSection(slug: string): Observable<DocSection | undefined> {
    return of(this.docSections.find(s => s.slug === slug));
  }

  getDoc(slug: string): Observable<DocItem | undefined> {
    for (const section of this.docSections) {
      const doc = section.docs.find(d => d.slug === slug);
      if (doc) {
        return of(doc);
      }
    }
    return of(undefined);
  }

  getAllDocs(): Observable<DocItem[]> {
    return of(
      this.docSections.reduce((acc, section) => {
        acc.push(...section.docs);
        return acc;
      }, [] as DocItem[])
    );
  }

  searchDocs(query: string): Observable<DocItem[]> {
    const lowerQuery = query.toLowerCase();
    return of(
      this.docSections
        .reduce((acc, section) => {
          acc.push(...section.docs);
          return acc;
        }, [] as DocItem[])
        .filter(doc =>
          doc.title.toLowerCase().includes(lowerQuery) ||
          doc.content.toLowerCase().includes(lowerQuery)
        )
    );
  }
}
