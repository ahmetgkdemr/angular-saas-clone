import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  department: string;
  bio: string;
  avatar: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class TeamService {
  private teamMembers: TeamMember[] = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'CEO & Co-Founder',
      department: 'Leadership',
      bio: 'Former Google engineer with 10+ years of experience building developer tools. Passionate about making coding more intuitive.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      socials: {
        linkedin: 'https://linkedin.com/in/sarahchen',
        twitter: 'https://twitter.com/sarahchen',
        github: 'https://github.com/sarahchen',
      },
    },
    {
      id: 2,
      name: 'Marcus Johnson',
      role: 'CTO & Co-Founder',
      department: 'Engineering',
      bio: 'AI researcher from Stanford. Led the development of our core IDE architecture and ML inference pipeline.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      socials: {
        linkedin: 'https://linkedin.com/in/marcusjohnson',
        twitter: 'https://twitter.com/marcusjohnson',
        github: 'https://github.com/marcusjohnson',
      },
    },
    {
      id: 3,
      name: 'Elena Rodriguez',
      role: 'Head of Design',
      department: 'Design',
      bio: 'Design Systems expert. Obsessed with creating interfaces that feel natural and delightful to use.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      socials: {
        linkedin: 'https://linkedin.com/in/elenarod',
        twitter: 'https://twitter.com/elenarod',
        github: 'https://github.com/elenarod',
      },
    },
    {
      id: 4,
      name: 'David Park',
      role: 'Senior Software Engineer',
      department: 'Engineering',
      bio: 'Full-stack engineer focused on performance optimization. Built our real-time sync engine.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      socials: {
        linkedin: 'https://linkedin.com/in/davidpark',
        twitter: 'https://twitter.com/davidpark',
        github: 'https://github.com/davidpark',
      },
    },
    {
      id: 5,
      name: 'Zara Okonkwo',
      role: 'Product Manager',
      department: 'Product',
      bio: 'Former startup founder. Drives our product vision and makes sure we\'re building what developers actually need.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      socials: {
        linkedin: 'https://linkedin.com/in/zaraokonkwo',
        twitter: 'https://twitter.com/zaraokonkwo',
      },
    },
    {
      id: 6,
      name: 'Alex Thompson',
      role: 'ML Engineer',
      department: 'Engineering',
      bio: 'Machine learning specialist. Responsible for model selection and fine-tuning our code generation capabilities.',
      avatar: 'https://images.unsplash.com/photo-1519085360771-9852f59a3579?w=400&h=400&fit=crop',
      socials: {
        linkedin: 'https://linkedin.com/in/alexthompson',
        github: 'https://github.com/alexthompson',
      },
    },
    {
      id: 7,
      name: 'Jasmine Lee',
      role: 'Head of Marketing',
      department: 'Marketing',
      bio: 'Growth hacker at heart. Building Antigravity\'s community and bringing developer voices to the forefront.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      socials: {
        linkedin: 'https://linkedin.com/in/jasminelee',
        twitter: 'https://twitter.com/jasminelee',
      },
    },
    {
      id: 8,
      name: 'Tom Werner',
      role: 'DevOps Engineer',
      department: 'Engineering',
      bio: 'Infrastructure specialist. Ensures Antigravity scales reliably and securely for all our users worldwide.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      socials: {
        linkedin: 'https://linkedin.com/in/tomwerner',
        github: 'https://github.com/tomwerner',
      },
    },
    {
      id: 9,
      name: 'Priya Sharma',
      role: 'UX Researcher',
      department: 'Design',
      bio: 'Conducts user research to ensure our design decisions are grounded in real developer needs and workflows.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      socials: {
        linkedin: 'https://linkedin.com/in/priyasharma',
        twitter: 'https://twitter.com/priyasharma',
      },
    },
    {
      id: 10,
      name: 'Miguel Santos',
      role: 'Customer Success Manager',
      department: 'Sales',
      bio: 'Dedicated to helping enterprise customers get maximum value from Antigravity.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      socials: {
        linkedin: 'https://linkedin.com/in/miguelsantos',
        twitter: 'https://twitter.com/miguelsantos',
      },
    },
    {
      id: 11,
      name: 'Lisa Zhang',
      role: 'Frontend Engineer',
      department: 'Engineering',
      bio: 'Builds beautiful and performant user interfaces. Expert in React and animations.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      socials: {
        linkedin: 'https://linkedin.com/in/lisazhang',
        github: 'https://github.com/lisazhang',
      },
    },
    {
      id: 12,
      name: 'James Elliott',
      role: 'Security Lead',
      department: 'Engineering',
      bio: 'Security-first mindset. Protects our users\' code and data with industry-leading practices.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      socials: {
        linkedin: 'https://linkedin.com/in/jameselliott',
        github: 'https://github.com/jameselliott',
      },
    },
  ];

  getTeamMembers(): Observable<TeamMember[]> {
    return of(this.teamMembers);
  }

  getTeamMemberById(id: number): Observable<TeamMember | undefined> {
    return of(this.teamMembers.find((member) => member.id === id));
  }

  getDepartments(): Observable<string[]> {
    const departments = Array.from(new Set(this.teamMembers.map((m) => m.department)));
    return of(departments.sort());
  }

  searchTeamMembers(query: string): Observable<TeamMember[]> {
    const lowerQuery = query.toLowerCase();
    return of(
      this.teamMembers.filter(
        (member) =>
          member.name.toLowerCase().includes(lowerQuery) ||
          member.role.toLowerCase().includes(lowerQuery) ||
          member.bio.toLowerCase().includes(lowerQuery)
      )
    );
  }

  filterByDepartment(department: string): Observable<TeamMember[]> {
    if (!department || department === 'All') {
      return of(this.teamMembers);
    }
    return of(this.teamMembers.filter((member) => member.department === department));
  }
}
