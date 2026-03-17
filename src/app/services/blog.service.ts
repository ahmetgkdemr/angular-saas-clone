import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar: string;
    bio: string;
    social: {
      twitter?: string;
      linkedin?: string;
      github?: string;
    };
  };
  publishDate: string;
  publishDateObj: Date;
  readingTime: number;
  category: string;
  image: string;
  relatedPostIds: string[];
  tableOfContents: Array<{
    title: string;
    id: string;
    level: number;
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private posts: BlogPost[] = [
    {
      id: '1',
      slug: 'multi-file-agents',
      title: 'Introducing multi-file agents in Antigravity',
      excerpt: "Today we're launching the ability to run agents that autonomously plan and execute changes across your entire repository.",
      content: `
# Introducing multi-file agents

Today we're excited to announce a major upgrade to Antigravity: multi-file agents. This capability allows agents to autonomously plan and execute changes across your entire repository, dramatically improving efficiency for large-scale refactoring and feature development.

## What are multi-file agents?

Multi-file agents are AI-powered tools that understand the full context of your codebase and can make coordinated changes across multiple files simultaneously. Instead of handling one file at a time, they can:

- Analyze dependencies between files
- Plan refactoring strategies across the entire project
- Execute complex transformations while maintaining consistency
- Generate comprehensive test coverage automatically

## Key features

### Intelligent Planning
Our agents leverage a 200k-token context window to analyze your entire project and create detailed plans before making changes.

### Cross-file Awareness
The agents understand how changes in one file affect others, preventing bugs and inconsistencies.

### Atomic Changes
All changes are applied atomically, ensuring your codebase remains in a valid state.

### Automatic Testing
Generated tests verify that changes work correctly across file boundaries.

## Use cases

Multi-file agents excel at:
- Large-scale refactoring projects
- Framework migrations
- API updates across your codebase
- Consistent style and naming updates
- Code modernization

## Getting started

To use multi-file agents, simply describe what you want to accomplish and let Antigravity handle the planning and execution.

[Read more in the documentation]
      `,
      author: {
        id: 'author-1',
        name: 'Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
        bio: 'Product lead at Antigravity. Focused on making AI development tools more powerful and intuitive.',
        social: {
          twitter: 'https://twitter.com',
          linkedin: 'https://linkedin.com',
          github: 'https://github.com'
        }
      },
      publishDate: 'Mar 12, 2026',
      publishDateObj: new Date('2026-03-12'),
      readingTime: 5,
      category: 'Product',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
      relatedPostIds: ['2', '3'],
      tableOfContents: [
        { title: 'What are multi-file agents?', id: 'what-are', level: 1 },
        { title: 'Key features', id: 'key-features', level: 1 },
        { title: 'Intelligent Planning', id: 'planning', level: 2 },
        { title: 'Cross-file Awareness', id: 'awareness', level: 2 },
        { title: 'Use cases', id: 'use-cases', level: 1 },
        { title: 'Getting started', id: 'getting-started', level: 1 }
      ]
    },
    {
      id: '2',
      slug: '200k-context-window',
      title: 'How we built a 200k-token context window for code',
      excerpt: 'A deep dive into the infrastructure and model techniques that allow Antigravity to hold your whole project in context.',
      content: `
# How we built a 200k-token context window for code

Building a 200k-token context window was one of our most challenging technical achievements. Here's how we did it.

## The Challenge

Most code AI tools work with limited context, forcing developers to break large problems into smaller pieces. We wanted to change that by enabling AI to see and understand entire projects at once.

## Our approach

### Intelligent Indexing
We developed custom indexing algorithms that organize code semantically rather than just lexically.

### Compression Techniques
Our tokenizer uses domain-specific compression to represent code more efficiently than standard text encoding.

### Smart Retrieval
When processing code, our system intelligently retrieves the most relevant context from your entire project.

## Performance Metrics

- Process 200k tokens in under 2 seconds
- 99.9% context accuracy maintained
- Support for projects with 100k+ lines of code
- Memory efficient without sacrificing quality

## Impact on development

Developers report:
- 3x faster completion of complex refactoring tasks
- Fewer context switches between files
- More accurate code suggestions
- Better understanding of architectural relationships

## Technical details

[Deep dive into the implementation]
      `,
      author: {
        id: 'author-2',
        name: 'James Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        bio: 'Chief AI Scientist. Passionate about scaling language models for practical development tasks.',
        social: {
          twitter: 'https://twitter.com',
          linkedin: 'https://linkedin.com'
        }
      },
      publishDate: 'Feb 28, 2026',
      publishDateObj: new Date('2026-02-28'),
      readingTime: 8,
      category: 'Engineering',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=800&h=400&fit=crop',
      relatedPostIds: ['1', '4'],
      tableOfContents: [
        { title: 'The Challenge', id: 'challenge', level: 1 },
        { title: 'Our approach', id: 'approach', level: 1 },
        { title: 'Intelligent Indexing', id: 'indexing', level: 2 },
        { title: 'Compression Techniques', id: 'compression', level: 2 },
        { title: 'Performance Metrics', id: 'metrics', level: 1 },
        { title: 'Impact on development', id: 'impact', level: 1 }
      ]
    },
    {
      id: '3',
      slug: 'rethinking-ide',
      title: "Why we're rethinking the IDE from first principles",
      excerpt: "The editor hasn't fundamentally changed in 30 years. We think it's time to build something designed for the agent-first era.",
      content: `
# Rethinking the IDE from first principles

The integrated development environment hasn't fundamentally evolved since the 1990s. We believe it's time for a redesign built around AI agents.

## The problem with traditional IDEs

Today's IDEs are:
- Optimized for manual editing workflows
- Limited in their ability to understand project-wide context
- Slow to adapt to new development paradigms
- Restrictive in how they represent code

## The agent-first IDE

An IDE built for agents should:
- Prioritize context and understanding over mere editing
- Enable autonomous code generation and modification
- Provide real-time feedback on changes
- Make refactoring simple and safe

## Key principles

### Context is everything
Modern development requires understanding relationships across your entire codebase, not just individual files.

### Agents as first-class citizens
Rather than treating AI as a helper, agents should be core to the development experience.

### Safety and reversibility
All agent actions should be easily reviewable and reversible.

### Extensibility
The IDE should be flexible enough to integrate with your existing tools and workflows.

## Our vision

We're building an IDE where:
- Agents autonomously handle routine tasks
- Developers focus on high-level decision making
- Code quality is maintained automatically
- Development speed increases exponentially
      `,
      author: {
        id: 'author-3',
        name: 'Emily Watson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
        bio: 'VP of Engineering. Focused on building developer tools that empower rather than constrain.',
        social: {
          twitter: 'https://twitter.com',
          linkedin: 'https://linkedin.com',
          github: 'https://github.com'
        }
      },
      publishDate: 'Feb 10, 2026',
      publishDateObj: new Date('2026-02-10'),
      readingTime: 4,
      category: 'Company',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
      relatedPostIds: ['2', '5'],
      tableOfContents: [
        { title: 'The problem with traditional IDEs', id: 'problem', level: 1 },
        { title: 'The agent-first IDE', id: 'agent-first', level: 1 },
        { title: 'Key principles', id: 'principles', level: 1 },
        { title: 'Our vision', id: 'vision', level: 1 }
      ]
    },
    {
      id: '4',
      slug: 'building-for-scale',
      title: 'Building AI systems that scale with your project',
      excerpt: 'Learn how to architect AI-powered development tools that grow with your codebase.',
      content: `
# Building AI systems that scale with your project

Scaling AI systems for large codebases presents unique challenges. Here's what we've learned.

## Scalability challenges

As projects grow:
- Context windows become insufficient
- Processing time increases
- Accuracy can degrade
- Cost becomes prohibitive

## Our solutions

### Hierarchical context management
We organize code hierarchically, allowing the system to focus on relevant sections.

### Incremental processing
Instead of reprocessing entire files, we track changes and process only what's necessary.

### Smart caching
Frequently accessed code patterns are cached for instant retrieval.

### Distributed inference
We use distributed systems to handle massive codebases efficiently.

## Real-world results

Our customers report:
- Consistent performance regardless of project size
- Accurate suggestions even on 500k+ line projects
- Dramatically reduced API costs

## Best practices

When building scalable AI systems:
1. Design for growth from day one
2. Implement robust monitoring
3. Use incremental updates
4. Cache strategically
5. Monitor costs carefully
      `,
      author: {
        id: 'author-4',
        name: 'Michael Zhang',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
        bio: 'Infrastructure lead. Specializing in building systems that handle massive scale.',
        social: {
          twitter: 'https://twitter.com',
          linkedin: 'https://linkedin.com'
        }
      },
      publishDate: 'Jan 30, 2026',
      publishDateObj: new Date('2026-01-30'),
      readingTime: 6,
      category: 'Engineering',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=800&h=400&fit=crop',
      relatedPostIds: ['2', '3'],
      tableOfContents: [
        { title: 'Scalability challenges', id: 'challenges', level: 1 },
        { title: 'Our solutions', id: 'solutions', level: 1 },
        { title: 'Real-world results', id: 'results', level: 1 },
        { title: 'Best practices', id: 'practices', level: 1 }
      ]
    },
    {
      id: '5',
      slug: 'security-first-development',
      title: 'Security-first development with AI assistance',
      excerpt: 'How to build secure applications when using AI-powered code generation and modification.',
      content: `
# Security-first development with AI assistance

Using AI to generate and modify code introduces new security considerations. Here's how to do it safely.

## The security challenge

AI-generated code can:
- Introduce subtle vulnerabilities
- Miss security best practices
- Create inconsistent patterns
- Bypass established security guidelines

## Our approach to secure AI development

### Built-in security scanning
Every suggestion and generated code is scanned for known vulnerabilities.

### Security pattern matching
Our system learns your security practices and enforces them consistently.

### Vulnerability detection
We integrate industry-standard vulnerability databases.

### Manual review workflows
Critical changes always require human review.

## Security best practices

1. Never trust AI-generated code blindly
2. Implement comprehensive testing
3. Use security scanning tools
4. Maintain code review processes
5. Keep security training current

## Key takeaways

- AI can enhance security through automation
- Manual review remains essential
- Pattern consistency improves security
- Tools should support, not replace, security practices
      `,
      author: {
        id: 'author-5',
        name: 'David Park',
        avatar: 'https://images.unsplash.com/photo-1507842072343-583f20270319?w=400&h=400&fit=crop',
        bio: 'Security expert. Ensuring AI tools maintain the highest security standards.',
        social: {
          github: 'https://github.com',
          twitter: 'https://twitter.com'
        }
      },
      publishDate: 'Jan 15, 2026',
      publishDateObj: new Date('2026-01-15'),
      readingTime: 7,
      category: 'Engineering',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
      relatedPostIds: ['1', '3'],
      tableOfContents: [
        { title: 'The security challenge', id: 'challenge', level: 1 },
        { title: 'Our approach to secure AI development', id: 'approach', level: 1 },
        { title: 'Security best practices', id: 'practices', level: 1 },
        { title: 'Key takeaways', id: 'takeaways', level: 1 }
      ]
    },
    {
      id: '6',
      slug: 'javascript-modernization',
      title: 'Modernizing legacy JavaScript codebases',
      excerpt: 'Practical strategies for bringing old JavaScript projects up to modern standards.',
      content: `
# Modernizing legacy JavaScript codebases

Modernizing legacy code is a common challenge. Here's how AI can help.

## Common legacy issues

- Old ES5 syntax
- Deprecated dependencies
- Lack of type safety
- Inconsistent patterns
- Poor performance

## Modernization strategies

### Incremental updates
Don't try to modernize everything at once. Work file by file.

### TypeScript adoption
Gradually add type safety without rewriting everything.

### Framework upgrades
Update to modern frameworks and libraries systematically.

### Performance optimization
Use profiling to identify bottlenecks and optimize incrementally.

## Tools and techniques

- Automated linting and formatting
- Dependency update tools
- Type inference systems
- Performance profilers
- Test generation

## Results

Teams that modernize properly see:
- 40% fewer bugs
- 30% faster development
- Better developer satisfaction
- Easier onboarding of new team members
      `,
      author: {
        id: 'author-1',
        name: 'Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
        bio: 'Product lead at Antigravity. Focused on making AI development tools more powerful and intuitive.',
        social: {
          twitter: 'https://twitter.com',
          linkedin: 'https://linkedin.com'
        }
      },
      publishDate: 'Dec 28, 2025',
      publishDateObj: new Date('2025-12-28'),
      readingTime: 5,
      category: 'Engineering',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=800&h=400&fit=crop',
      relatedPostIds: ['2', '4'],
      tableOfContents: [
        { title: 'Common legacy issues', id: 'issues', level: 1 },
        { title: 'Modernization strategies', id: 'strategies', level: 1 },
        { title: 'Tools and techniques', id: 'tools', level: 1 },
        { title: 'Results', id: 'results', level: 1 }
      ]
    },
    {
      id: '7',
      slug: 'ai-code-review',
      title: 'AI-powered code review best practices',
      excerpt: 'How to effectively use AI tools for code review while maintaining quality standards.',
      content: `
# AI-powered code review best practices

Code review is critical to quality. Here's how to leverage AI effectively.

## Traditional code review challenges

- Time-consuming for reviewers
- Subjective feedback
- Inconsistent standards
- Missed edge cases
- Reviewer fatigue

## AI-assisted code review

### Automated checks
- Style and formatting
- Common anti-patterns
- Security issues
- Performance problems
- Test coverage gaps

### Intelligent suggestions
AI can:
- Suggest improvements
- Identify refactoring opportunities
- Check consistency
- Verify best practices

### Human focus
Reviewers can focus on:
- Architecture decisions
- Business logic
- Complex interactions
- Design patterns

## Implementation tips

1. Start with automated checks
2. Train on your codebase
3. Customize rules for your team
4. Maintain human review
5. Iterate on feedback

## Outcomes

Teams using AI-assisted review report:
- 50% reduction in review time
- Higher code quality
- More consistent standards
- Better knowledge sharing
      `,
      author: {
        id: 'author-2',
        name: 'James Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        bio: 'Chief AI Scientist. Passionate about scaling language models for practical development tasks.',
        social: {
          linkedin: 'https://linkedin.com',
          github: 'https://github.com'
        }
      },
      publishDate: 'Dec 14, 2025',
      publishDateObj: new Date('2025-12-14'),
      readingTime: 6,
      category: 'Product',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
      relatedPostIds: ['5', '3'],
      tableOfContents: [
        { title: 'Traditional code review challenges', id: 'challenges', level: 1 },
        { title: 'AI-assisted code review', id: 'ai-review', level: 1 },
        { title: 'Implementation tips', id: 'tips', level: 1 },
        { title: 'Outcomes', id: 'outcomes', level: 1 }
      ]
    },
    {
      id: '8',
      slug: 'testing-ai-systems',
      title: 'Testing AI-generated code: A comprehensive guide',
      excerpt: 'Strategies for testing code generated or modified by AI systems.',
      content: `
# Testing AI-generated code

Testing AI-generated code requires a comprehensive approach.

## Unique testing challenges

- Non-deterministic behavior
- Edge case coverage
- Performance variations
- Integration issues
- Regression detection

## Testing strategies

### Unit testing
Test individual functions and components thoroughly.

### Integration testing
Verify that AI-generated code works well with existing code.

### Property-based testing
Use property-based testing to find edge cases.

### Mutation testing
Test the robustness of your test suite.

### Performance testing
Monitor performance to catch regressions.

## Test generation

AI can help generate tests:
- Auto-generate unit tests
- Create integration tests
- Generate edge case tests
- Produce test documentation

## Best practices

1. Maintain high code coverage
2. Test edge cases thoroughly
3. Monitor performance metrics
4. Use multiple testing strategies
5. Automate test execution

## Results

Comprehensive testing ensures:
- Reliable AI-generated code
- Fewer bugs in production
- Confident deployments
- Maintainable codebases
      `,
      author: {
        id: 'author-3',
        name: 'Emily Watson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
        bio: 'VP of Engineering. Focused on building developer tools that empower rather than constrain.',
        social: {
          twitter: 'https://twitter.com',
          linkedin: 'https://linkedin.com'
        }
      },
      publishDate: 'Nov 30, 2025',
      publishDateObj: new Date('2025-11-30'),
      readingTime: 8,
      category: 'Engineering',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=800&h=400&fit=crop',
      relatedPostIds: ['5', '6'],
      tableOfContents: [
        { title: 'Unique testing challenges', id: 'challenges', level: 1 },
        { title: 'Testing strategies', id: 'strategies', level: 1 },
        { title: 'Test generation', id: 'generation', level: 1 },
        { title: 'Best practices', id: 'practices', level: 1 }
      ]
    },
    {
      id: '9',
      slug: 'api-design-patterns',
      title: 'API design patterns for AI-powered services',
      excerpt: 'Designing APIs that work well with AI code generation and modification.',
      content: `
# API design patterns for AI-powered services

Good API design is critical when working with AI systems.

## API design principles

### Consistency
- Consistent naming conventions
- Predictable parameter patterns
- Logical error handling
- Standard response formats

### Clarity
- Clear documentation
- Explicit type definitions
- Well-defined contracts
- Examples for common use cases

### Extensibility
- Versioning strategy
- Backward compatibility
- Plugin architecture
- Flexible configuration

## Patterns that work well with AI

### RESTful design
Clear HTTP semantics that AI can understand and generate.

### GraphQL
Type-safe queries that give AI precise information.

### gRPC
Strongly-typed services with excellent documentation.

### Event-driven
Async patterns that scale well with AI automation.

## Documentation for AI

AIs learn from documentation. Good API docs should:
- Use clear, precise language
- Include many examples
- Define all types completely
- Explain edge cases
- Document error conditions

## Results

Well-designed APIs:
- Reduce AI generation errors
- Improve code quality
- Accelerate development
- Enable better automation
      `,
      author: {
        id: 'author-4',
        name: 'Michael Zhang',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
        bio: 'Infrastructure lead. Specializing in building systems that handle massive scale.',
        social: {
          twitter: 'https://twitter.com',
          linkedin: 'https://linkedin.com'
        }
      },
      publishDate: 'Nov 16, 2025',
      publishDateObj: new Date('2025-11-16'),
      readingTime: 5,
      category: 'Engineering',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
      relatedPostIds: ['4', '2'],
      tableOfContents: [
        { title: 'API design principles', id: 'principles', level: 1 },
        { title: 'Patterns that work well with AI', id: 'patterns', level: 1 },
        { title: 'Documentation for AI', id: 'documentation', level: 1 },
        { title: 'Results', id: 'results', level: 1 }
      ]
    },
    {
      id: '10',
      slug: 'team-collaboration',
      title: 'Collaborating as a team with AI development tools',
      excerpt: 'How to effectively integrate AI tools into your team\'s development workflow.',
      content: `
# Collaborating as a team with AI development tools

Using AI development tools requires thoughtful team practices.

## Team dynamics with AI

### Concerns
- Job security worries
- Loss of expertise
- Over-reliance on AI
- Quality degradation

### Opportunities
- Faster iteration
- More time for architecture
- Better focus on important work
- Increased learning

## Best practices

### Clear guidelines
- Define when to use AI
- Establish review processes
- Set code quality standards
- Create team conventions

### Training
- Teach effective prompting
- Share best practices
- Review AI outputs together
- Learn from mistakes

### Culture
- Focus on augmentation, not replacement
- Value human judgment
- Encourage experimentation
- Share knowledge

## Workflow integration

### Version control
- Track AI usage in commits
- Review AI-generated code carefully
- Maintain clear commit messages
- Document changes clearly

### Code review
- Always review AI code
- Look for logical errors
- Check performance implications
- Verify security

### Testing
- Write comprehensive tests
- Test edge cases
- Verify integration
- Monitor performance

## Successful teams

The best teams:
- View AI as a tool to augment
- Maintain strong code review
- Value clear communication
- Invest in training
- Adapt processes continuously
      `,
      author: {
        id: 'author-5',
        name: 'David Park',
        avatar: 'https://images.unsplash.com/photo-1507842072343-583f20270319?w=400&h=400&fit=crop',
        bio: 'Security expert. Ensuring AI tools maintain the highest security standards.',
        social: {
          twitter: 'https://twitter.com',
          linkedin: 'https://linkedin.com'
        }
      },
      publishDate: 'Nov 2, 2025',
      publishDateObj: new Date('2025-11-02'),
      readingTime: 6,
      category: 'Company',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
      relatedPostIds: ['3', '7'],
      tableOfContents: [
        { title: 'Team dynamics with AI', id: 'dynamics', level: 1 },
        { title: 'Best practices', id: 'practices', level: 1 },
        { title: 'Workflow integration', id: 'workflow', level: 1 },
        { title: 'Successful teams', id: 'successful', level: 1 }
      ]
    },
    {
      id: '11',
      slug: 'future-of-coding',
      title: 'The future of coding in the AI era',
      excerpt: 'Exploring where programming is headed as AI tools become more capable.',
      content: `
# The future of coding in the AI era

What will coding look like when AI is truly autonomous?

## Current state

Today:
- AI assists with routine coding
- Developers remain central to all decisions
- Tools augment human capabilities
- Manual processes still dominate

## Near future (2-3 years)

- Autonomous refactoring and testing
- AI-driven architecture recommendations
- Automated performance optimization
- Proactive bug detection

## Medium term (3-5 years)

- AI designs systems from specifications
- Developers focus on high-level strategy
- Most routine coding is automated
- Human review becomes the bottleneck

## Long term (5+ years)

- Programming becomes more like conversation
- Developers focus on what, not how
- AI handles all implementation details
- New paradigms emerge for expressing intent

## Implications

### For developers
- Different skill requirements
- More focus on problem-solving
- Less time on syntax and mechanics
- Greater emphasis on architecture

### For teams
- Faster delivery timelines
- Different team structures
- New tools for collaboration
- Changed code review practices

### For the industry
- Democratization of development
- Shift in hiring and training
- New security concerns
- Ethical considerations

## Preparing now

1. Embrace AI tools today
2. Learn high-level thinking
3. Develop strong fundamentals
4. Stay curious and adaptable
5. Focus on unique value
      `,
      author: {
        id: 'author-1',
        name: 'Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
        bio: 'Product lead at Antigravity. Focused on making AI development tools more powerful and intuitive.',
        social: {
          twitter: 'https://twitter.com',
          linkedin: 'https://linkedin.com',
          github: 'https://github.com'
        }
      },
      publishDate: 'Oct 19, 2025',
      publishDateObj: new Date('2025-10-19'),
      readingTime: 7,
      category: 'Company',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
      relatedPostIds: ['3', '10'],
      tableOfContents: [
        { title: 'Current state', id: 'current', level: 1 },
        { title: 'Near future (2-3 years)', id: 'near', level: 1 },
        { title: 'Medium term (3-5 years)', id: 'medium', level: 1 },
        { title: 'Long term (5+ years)', id: 'long', level: 1 },
        { title: 'Implications', id: 'implications', level: 1 },
        { title: 'Preparing now', id: 'preparing', level: 1 }
      ]
    },
    {
      id: '12',
      slug: 'open-source-ai',
      title: 'Building open-source tools with AI',
      excerpt: 'Strategies for maintaining open-source projects when using AI-powered development.',
      content: `
# Building open-source tools with AI

Open-source projects can benefit from AI while maintaining quality standards.

## Benefits of AI in open-source

- Faster onboarding of contributors
- Reduced maintenance burden
- Improved code consistency
- Better documentation
- Quicker bug fixes

## Challenges

- Maintaining code quality
- Managing contributor expectations
- Ensuring security
- Preserving project vision
- License considerations

## Best practices

### Code quality
- Maintain strict review standards
- Use automated quality checks
- Require comprehensive tests
- Document all changes

### Community
- Set clear contribution guidelines
- Provide excellent documentation
- Be transparent about AI usage
- Maintain inclusive culture

### Security
- Review all AI-generated code
- Scan for vulnerabilities
- Verify dependencies
- Test thoroughly

### Licensing
- Understand license implications
- Be transparent about usage
- Respect contributor rights
- Document AI involvement

## Successful examples

Projects like:
- Language servers (TypeScript)
- Build tools (Webpack, Vite)
- Testing frameworks (Jest)
- UI libraries (React)

Use AI effectively while maintaining high standards.

## The path forward

Open-source + AI = better software for everyone.
      `,
      author: {
        id: 'author-2',
        name: 'James Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        bio: 'Chief AI Scientist. Passionate about scaling language models for practical development tasks.',
        social: {
          twitter: 'https://twitter.com',
          linkedin: 'https://linkedin.com',
          github: 'https://github.com'
        }
      },
      publishDate: 'Oct 5, 2025',
      publishDateObj: new Date('2025-10-05'),
      readingTime: 5,
      category: 'Product',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
      relatedPostIds: ['1', '10'],
      tableOfContents: [
        { title: 'Benefits of AI in open-source', id: 'benefits', level: 1 },
        { title: 'Challenges', id: 'challenges', level: 1 },
        { title: 'Best practices', id: 'practices', level: 1 },
        { title: 'Successful examples', id: 'examples', level: 1 },
        { title: 'The path forward', id: 'forward', level: 1 }
      ]
    }
  ];

  constructor() {}

  /**
   * Get all blog posts with optional filters
   */
  getAllPosts(
    category?: string,
    author?: string,
    searchQuery?: string
  ): Observable<BlogPost[]> {
    let filtered = [...this.posts];

    if (category) {
      filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (author) {
      filtered = filtered.filter(p => p.author.id.toLowerCase() === author.toLowerCase());
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        p =>
          p.title.toLowerCase().includes(query) ||
          p.excerpt.toLowerCase().includes(query) ||
          p.content.toLowerCase().includes(query)
      );
    }

    return of(filtered);
  }

  /**
   * Get a single blog post by ID
   */
  getPostById(id: string): Observable<BlogPost | undefined> {
    return of(this.posts.find(p => p.id === id));
  }

  /**
   * Get a blog post by slug
   */
  getPostBySlug(slug: string): Observable<BlogPost | undefined> {
    return of(this.posts.find(p => p.slug === slug));
  }

  /**
   * Get related posts
   */
  getRelatedPosts(postId: string, limit: number = 3): Observable<BlogPost[]> {
    const post = this.posts.find(p => p.id === postId);
    if (!post) {
      return of([]);
    }

    const related = post.relatedPostIds
      .slice(0, limit)
      .map(id => this.posts.find(p => p.id === id))
      .filter((p): p is BlogPost => p !== undefined);

    return of(related);
  }

  /**
   * Get all unique categories
   */
  getCategories(): Observable<string[]> {
    const categories = Array.from(new Set(this.posts.map(p => p.category)));
    return of(categories.sort());
  }

  /**
   * Get all unique authors
   */
  getAuthors(): Observable<Array<{ id: string; name: string; avatar: string }>> {
    const authorMap = new Map<string, BlogPost['author']>();
    this.posts.forEach(p => {
      if (!authorMap.has(p.author.id)) {
        authorMap.set(p.author.id, p.author);
      }
    });

    const authors = Array.from(authorMap.values()).map(a => ({
      id: a.id,
      name: a.name,
      avatar: a.avatar
    }));

    return of(authors.sort((a, b) => a.name.localeCompare(b.name)));
  }

  /**
   * Get paginated posts
   */
  getPostsPaginated(
    page: number = 1,
    pageSize: number = 6,
    category?: string,
    author?: string,
    searchQuery?: string
  ): Observable<{ posts: BlogPost[]; total: number; totalPages: number }> {
    return new Observable(observer => {
      this.getAllPosts(category, author, searchQuery).subscribe(posts => {
        const total = posts.length;
        const totalPages = Math.ceil(total / pageSize);
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        const paginatedPosts = posts.slice(start, end);

        observer.next({
          posts: paginatedPosts,
          total,
          totalPages
        });
        observer.complete();
      });
    });
  }

  /**
   * Get previous post
   */
  getPreviousPost(currentId: string): Observable<BlogPost | undefined> {
    const currentIndex = this.posts.findIndex(p => p.id === currentId);
    if (currentIndex <= 0) {
      return of(undefined);
    }
    return of(this.posts[currentIndex - 1]);
  }

  /**
   * Get next post
   */
  getNextPost(currentId: string): Observable<BlogPost | undefined> {
    const currentIndex = this.posts.findIndex(p => p.id === currentId);
    if (currentIndex < 0 || currentIndex >= this.posts.length - 1) {
      return of(undefined);
    }
    return of(this.posts[currentIndex + 1]);
  }
}
