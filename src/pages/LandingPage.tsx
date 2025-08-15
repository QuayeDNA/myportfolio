import React, { useState, useEffect } from 'react';
import {
  Container,
  Heading,
  Text,
  Button,
  Grid,
  Flex,
  Panel,
  Badge,
  StatusDot
} from '../design-system';

interface LandingPageProps {
  onNavigate?: (view: 'home' | 'portfolio' | 'components') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeMetric, setActiveMetric] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    const metricTimer = setInterval(() => {
      setActiveMetric(prev => (prev + 1) % 4);
    }, 2000);

    return () => {
      clearInterval(timer);
      clearInterval(metricTimer);
    };
  }, []);

  const metrics = [
    { label: 'Projects Delivered', value: '50+', color: 'primary' },
    { label: 'Years Experience', value: '5+', color: 'success' },
    { label: 'Happy Clients', value: '30+', color: 'warning' },
    { label: 'Technologies', value: '25+', color: 'secondary' }
  ];

  const workspaces = [
    {
      title: 'Development Studio',
      description: 'Full-stack applications with modern technologies',
      icon: '💻',
      status: 'Active',
      projects: '12 Projects',
      tech: ['React', 'Node.js', 'TypeScript', 'PostgreSQL']
    },
    {
      title: 'Design Workshop',
      description: 'UI/UX design and brand identity systems',
      icon: '🎨',
      status: 'Available',
      projects: '8 Projects',
      tech: ['Figma', 'Adobe XD', 'Sketch', 'Principle']
    },
    {
      title: 'Innovation Lab',
      description: 'Experimental projects and prototypes',
      icon: '🧪',
      status: 'Building',
      projects: '15 Experiments',
      tech: ['AI/ML', 'WebGL', 'PWA', 'Mobile']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white overflow-hidden">
      {/* Animated Background Grid */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <Container size="xl">
          {/* Status Bar */}
          <div className="mb-8">
            <Panel variant="glass" padding="md">
              <Flex justify="between" align="center">
                <Flex align="center" gap="md">
                  <StatusDot status="online" />
                  <Text size="sm" className="text-neutral-300">
                    System Online • {currentTime.toLocaleTimeString()}
                  </Text>
                </Flex>
                <Flex align="center" gap="sm">
                  <Badge variant="success" size="sm">Available</Badge>
                  <Text size="sm" className="text-neutral-400">Accra, Ghana</Text>
                </Flex>
              </Flex>
            </Panel>
          </div>

          <Grid cols={2} gap="xl" className="items-center">
            {/* Hero Content */}
            <div>
              <div className="mb-6">
                <Text size="sm" className="text-primary-400 mb-2 font-mono">
                  $ whoami
                </Text>
                <Heading level={1} className="text-5xl lg:text-6xl mb-4 bg-gradient-to-r from-white to-neutral-300 bg-clip-text text-transparent">
                  David Quaye
                </Heading>
                <Text size="xl" className="text-neutral-300 mb-6">
                  Full-Stack Developer & Digital Architect
                </Text>
              </div>

              <div className="mb-8">
                <Text className="text-neutral-400 mb-4 leading-relaxed">
                  Welcome to my digital workspace. I craft exceptional web experiences 
                  and scalable solutions that bridge the gap between innovative design 
                  and robust engineering.
                </Text>
                
                <div className="mb-6">
                  <Text size="sm" className="text-neutral-500 mb-2 font-mono">
                    Current Focus:
                  </Text>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="primary" size="sm">React Ecosystem</Badge>
                    <Badge variant="secondary" size="sm">Cloud Architecture</Badge>
                    <Badge variant="success" size="sm">UI/UX Systems</Badge>
                  </div>
                </div>
              </div>

              <Flex gap="lg" wrap>
                <Button 
                  variant="primary" 
                  size="lg" 
                  className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600"
                  onClick={() => onNavigate?.('portfolio')}
                >
                  Explore Workspaces
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-neutral-600 text-neutral-300 hover:bg-neutral-800"
                  onClick={() => onNavigate?.('portfolio')}
                >
                  View Projects
                </Button>
                <Button variant="ghost" size="lg" className="text-neutral-400 hover:text-white">
                  Download CV
                </Button>
              </Flex>
            </div>

            {/* Interactive Terminal/Dashboard */}
            <div>
              <Panel variant="glass" padding="lg" className="bg-neutral-800/50 border border-neutral-700">
                <div className="mb-4">
                  <Flex align="center" gap="sm" className="mb-4">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <Text size="sm" className="text-neutral-500 font-mono">
                      david@workspace:~$
                    </Text>
                  </Flex>
                </div>

                <div className="space-y-3 font-mono text-sm">
                  <div className="text-green-400">
                    <span className="text-neutral-500">$</span> system --status
                  </div>
                  <div className="text-neutral-300 pl-4">
                    ✅ Development Environment: Active<br/>
                    ✅ Design Tools: Operational<br/>
                    ✅ Project Pipeline: {metrics[activeMetric].value} {metrics[activeMetric].label.toLowerCase()}<br/>
                    ✅ Client Satisfaction: 98.5%
                  </div>
                  
                  <div className="text-blue-400 pt-2">
                    <span className="text-neutral-500">$</span> skills --list
                  </div>
                  <div className="text-neutral-300 pl-4">
                    Frontend: React, TypeScript, Next.js<br/>
                    Backend: Node.js, Python, PostgreSQL<br/>
                    Design: Figma, Adobe Creative Suite<br/>
                    Cloud: AWS, Docker, Kubernetes
                  </div>

                  <div className="text-purple-400 pt-2">
                    <span className="text-neutral-500">$</span> availability --check
                  </div>
                  <div className="text-green-300 pl-4">
                    Status: Available for new projects<br/>
                    Response time: &lt; 24 hours<br/>
                    <span className="animate-pulse">▊</span>
                  </div>
                </div>
              </Panel>
            </div>
          </Grid>
        </Container>
      </section>

      {/* Workspace Environments */}
      <section className="py-16 relative">
        <Container size="xl">
          <div className="text-center mb-12">
            <Heading level={2} className="mb-4 text-white">
              Professional Workspaces
            </Heading>
            <Text size="lg" className="text-neutral-400 max-w-2xl mx-auto">
              Explore different environments where innovation meets execution
            </Text>
          </div>

          <Grid cols={3} gap="lg">
            {workspaces.map((workspace) => (
              <Panel 
                key={workspace.title}
                variant="glass" 
                padding="lg" 
                className="bg-neutral-800/30 border border-neutral-700 hover:border-neutral-600 transition-all duration-300 hover:bg-neutral-800/50"
              >
                <div className="text-center mb-4">
                  <div className="text-4xl mb-3">{workspace.icon}</div>
                  <Heading level={4} className="text-white mb-2">
                    {workspace.title}
                  </Heading>
                  <Text size="sm" className="text-neutral-400">
                    {workspace.description}
                  </Text>
                </div>

                <div className="space-y-3">
                  <Flex justify="between" align="center">
                    <Text size="sm" className="text-neutral-500">Status:</Text>
                    <Badge 
                      variant={workspace.status === 'Active' ? 'success' : workspace.status === 'Available' ? 'primary' : 'warning'} 
                      size="sm"
                    >
                      {workspace.status}
                    </Badge>
                  </Flex>

                  <Flex justify="between" align="center">
                    <Text size="sm" className="text-neutral-500">Portfolio:</Text>
                    <Text size="sm" className="text-neutral-300">{workspace.projects}</Text>
                  </Flex>

                  <div>
                    <Text size="sm" className="text-neutral-500 mb-2">Tech Stack:</Text>
                    <div className="flex flex-wrap gap-1">
                      {workspace.tech.map((tech) => (
                        <span 
                          key={tech}
                          className="text-xs bg-neutral-700 text-neutral-300 px-2 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full mt-4 border-neutral-600 text-neutral-300 hover:bg-neutral-700"
                    onClick={() => onNavigate?.('portfolio')}
                  >
                    Enter Workspace →
                  </Button>
                </div>
              </Panel>
            ))}
          </Grid>
        </Container>
      </section>

      {/* Live Metrics Dashboard */}
      <section className="py-16 bg-gradient-to-r from-neutral-900/50 to-neutral-800/50">
        <Container size="lg">
          <div className="text-center mb-8">
            <Heading level={3} className="text-white mb-2">
              Live Performance Metrics
            </Heading>
            <Text className="text-neutral-400">
              Real-time insights into professional impact
            </Text>
          </div>

          <Grid cols={4} gap="lg">
            {metrics.map((metric, index) => (
              <Panel 
                key={metric.label}
                variant="glass" 
                padding="lg" 
                className={`text-center transition-all duration-500 ${
                  index === activeMetric 
                    ? 'bg-primary-500/20 border-primary-500/50 scale-105' 
                    : 'bg-neutral-800/30 border-neutral-700'
                }`}
              >
                <Text size="xl" weight="bold" className={`mb-2 text-4xl ${
                  index === activeMetric ? 'text-primary-400' : 'text-white'
                }`}>
                  {metric.value}
                </Text>
                <Text size="sm" className="text-neutral-400">
                  {metric.label}
                </Text>
              </Panel>
            ))}
          </Grid>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <Container size="lg">
          <Panel variant="gradient" padding="xl" className="text-center bg-gradient-to-r from-primary-600/20 to-secondary-600/20 border border-primary-500/30">
            <Heading level={2} className="text-white mb-4">
              Ready to Build Something Amazing?
            </Heading>
            <Text size="lg" className="text-neutral-300 mb-8 max-w-2xl mx-auto">
              Let's collaborate on your next project. From concept to deployment, 
              I'll help bring your vision to life with cutting-edge technology and design.
            </Text>
            
            <Flex gap="lg" justify="center" wrap>
              <Button variant="primary" size="lg" className="bg-gradient-to-r from-primary-500 to-secondary-500">
                Start a Project
              </Button>
              <Button variant="outline" size="lg" className="border-primary-400 text-primary-400 hover:bg-primary-500/10">
                Schedule Consultation
              </Button>
            </Flex>

            <div className="mt-8 pt-8 border-t border-neutral-700">
              <Text size="sm" className="text-neutral-500">
                Preferred communication: {' '}
                <span className="text-primary-400 ml-2">david@example.com</span> {' | '}
                <span className="text-secondary-400 ml-2">+233 XX XXX XXXX</span>
              </Text>
            </div>
          </Panel>
        </Container>
      </section>
    </div>
  );
};
