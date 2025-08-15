import React from 'react';
import {
  Container,
  Heading,
  Text,
  Button,
  Grid,
  Flex,
  Panel
} from '../design-system';
import { ProjectCard } from '../components/ProjectCard';
import { SkillsSection, defaultSkills } from '../components/SkillsSection';
import { Testimonials, defaultTestimonials } from '../components/Testimonials';

// Sample project data
const featuredProjects = [
  {
    title: 'E-Commerce Platform',
    description: 'A comprehensive e-commerce solution with user authentication, payment processing, inventory management, and analytics dashboard. Built for scalability and performance.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis', 'Docker'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example',
    featured: true
  },
  {
    title: 'Task Management SaaS',
    description: 'Collaborative project management tool with real-time updates, team collaboration, file sharing, and advanced reporting capabilities.',
    technologies: ['Next.js', 'TypeScript', 'MongoDB', 'Socket.io', 'AWS S3'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example',
    featured: true
  },
  {
    title: 'Analytics Dashboard',
    description: 'Interactive data visualization dashboard with real-time metrics, custom reports, and advanced filtering for business intelligence.',
    technologies: ['React', 'D3.js', 'Python', 'FastAPI', 'PostgreSQL'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example'
  },
  {
    title: 'Mobile Banking App',
    description: 'Secure mobile banking application with biometric authentication, transaction history, and budget tracking features.',
    technologies: ['React Native', 'Node.js', 'JWT', 'Encryption', 'MongoDB'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example'
  }
];

export const PortfolioPageEnhanced: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <Container size="xl">
          <div className="text-center mb-16">
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary-400 to-secondary-500 rounded-full mb-6 flex items-center justify-center shadow-xl">
                <Text size="xl" className="text-white font-bold">DQ</Text>
              </div>
            </div>
            
            <Heading level={1} className="mb-6 text-5xl lg:text-6xl text-white">
              David Quaye
            </Heading>
            
            <Text size="xl" color="secondary" className="mb-8 max-w-3xl mx-auto text-neutral-300">
              Full-Stack Developer & UI/UX Designer passionate about creating beautiful, 
              functional digital experiences that solve real-world problems.
            </Text>
            
            <Flex gap="lg" justify="center" wrap className="mb-8">
              <Button variant="primary" size="lg">
                View My Work
              </Button>
              <Button variant="outline" size="lg">
                Download Resume
              </Button>
              <Button variant="ghost" size="lg">
                Get In Touch
              </Button>
            </Flex>

            {/* Quick Stats */}
            <Grid cols={3} gap="lg" className="max-w-2xl mx-auto">
              <div className="text-center">
                <Text size="xl" weight="bold" className="text-primary-400 mb-1">5+</Text>
                <Text size="sm" className="text-neutral-400">Years Experience</Text>
              </div>
              <div className="text-center">
                <Text size="xl" weight="bold" className="text-secondary-400 mb-1">50+</Text>
                <Text size="sm" className="text-neutral-400">Projects Completed</Text>
              </div>
              <div className="text-center">
                <Text size="xl" weight="bold" className="text-success-400 mb-1">30+</Text>
                <Text size="sm" className="text-neutral-400">Happy Clients</Text>
              </div>
            </Grid>
          </div>
        </Container>
      </section>

      {/* Skills Section */}
      <section className="py-16 bg-neutral-800/50">
        <Container size="xl">
          <div className="text-center mb-12">
            <Heading level={2} className="mb-4 text-white">
              Technical Expertise
            </Heading>
            <Text size="lg" className="max-w-2xl mx-auto text-neutral-300">
              A comprehensive skill set spanning modern web technologies, 
              from frontend frameworks to backend systems and design tools.
            </Text>
          </div>

          <SkillsSection skills={defaultSkills} />
        </Container>
      </section>

      {/* Featured Projects Section */}
      <section className="py-16">
        <Container size="xl">
          <div className="text-center mb-12">
            <Heading level={2} className="mb-4">
              Featured Projects
            </Heading>
            <Text size="lg" color="secondary" className="max-w-2xl mx-auto">
              A showcase of recent work demonstrating technical skills, 
              problem-solving abilities, and attention to detail.
            </Text>
          </div>

          <Grid cols={2} gap="xl">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                technologies={project.technologies}
                liveUrl={project.liveUrl}
                githubUrl={project.githubUrl}
                featured={project.featured}
              />
            ))}
          </Grid>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              View All Projects
            </Button>
          </div>
        </Container>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white/60 backdrop-blur-sm">
        <Container size="lg">
          <Grid cols={2} gap="xl" className="items-center">
            <div>
              <Heading level={2} className="mb-6">
                About Me
              </Heading>
              <div className="space-y-6">
                <Text size="lg">
                  I'm a passionate full-stack developer with a strong background in creating 
                  scalable web applications and intuitive user experiences. My journey in 
                  technology spans over 5 years, during which I've worked with startups 
                  and established companies alike.
                </Text>
                <Text>
                  I believe in writing clean, maintainable code and creating solutions that 
                  not only meet technical requirements but also provide exceptional user 
                  experiences. My approach combines technical expertise with design thinking 
                  to deliver products that users love.
                </Text>
                <Text>
                  When I'm not coding, I'm exploring new technologies, contributing to open 
                  source projects, and sharing knowledge through technical writing and 
                  community involvement.
                </Text>
                
                <div className="mt-8">
                  <Heading level={4} className="mb-4">Core Values</Heading>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                      <Text>Quality over quantity in every line of code</Text>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-secondary-500 rounded-full"></div>
                      <Text>Continuous learning and adaptation</Text>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-success-500 rounded-full"></div>
                      <Text>Collaboration and knowledge sharing</Text>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-warning-500 rounded-full"></div>
                      <Text>User-centered design and development</Text>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Panel variant="glass" padding="xl">
              <div className="text-center">
                <div className="w-64 h-64 mx-auto bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl mb-6 flex items-center justify-center shadow-inner">
                  <Text color="muted" className="text-sm">Professional Photo</Text>
                </div>
                <Text size="sm" color="muted" className="italic">
                  "The best code is not just functional, but also tells a story of thoughtful design and careful craftsmanship."
                </Text>
              </div>
            </Panel>
          </Grid>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section className="py-16">
        <Container size="xl">
          <div className="text-center mb-12">
            <Heading level={2} className="mb-4">
              Client Testimonials
            </Heading>
            <Text size="lg" color="secondary" className="max-w-2xl mx-auto">
              What clients and colleagues say about working with me
            </Text>
          </div>

          <Testimonials testimonials={defaultTestimonials} />
        </Container>
      </section>

      {/* Contact CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-secondary-600">
        <Container size="lg">
          <div className="text-center text-white">
            <Heading level={2} className="mb-4 text-white">
              Ready to Start Your Project?
            </Heading>
            <Text size="lg" className="mb-8 text-primary-100 max-w-2xl mx-auto">
              Let's discuss how we can bring your ideas to life with clean code, 
              beautiful design, and exceptional user experiences.
            </Text>
            <Flex gap="lg" justify="center" wrap>
              <Button variant="secondary" size="lg">
                Start a Project
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary-600">
                Schedule a Call
              </Button>
            </Flex>
          </div>
        </Container>
      </section>
    </div>
  );
};
