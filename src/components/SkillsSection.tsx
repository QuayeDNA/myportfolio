import React from 'react';
import { 
  Card, 
  CardHeader, 
  CardContent, 
  Heading, 
  Text, 
  Badge, 
  Flex, 
  ProgressBar 
} from '../design-system';

interface Skill {
  name: string;
  level: number; // 0-100
  category: 'frontend' | 'backend' | 'tools' | 'design';
}

interface SkillsSectionProps {
  skills: Skill[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  const skillsByCategory = {
    frontend: skills.filter(skill => skill.category === 'frontend'),
    backend: skills.filter(skill => skill.category === 'backend'),
    tools: skills.filter(skill => skill.category === 'tools'),
    design: skills.filter(skill => skill.category === 'design')
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'frontend': return 'primary';
      case 'backend': return 'success';
      case 'tools': return 'secondary';
      case 'design': return 'warning';
      default: return 'default';
    }
  };

  const getCategoryTitle = (category: string) => {
    switch (category) {
      case 'frontend': return 'Frontend Development';
      case 'backend': return 'Backend Development';
      case 'tools': return 'Tools & DevOps';
      case 'design': return 'Design & UX';
      default: return category;
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
        categorySkills.length > 0 && (
          <Card key={category} variant="elevated" padding="lg">
            <CardHeader>
              <Flex align="center" gap="md">
                <Heading level={4}>{getCategoryTitle(category)}</Heading>
                <Badge variant={getCategoryColor(category) as any} size="sm">
                  {categorySkills.length} skills
                </Badge>
              </Flex>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                {categorySkills.map((skill) => (
                  <div key={skill.name}>
                    <Flex justify="between" align="center" className="mb-2">
                      <Text weight="medium">{skill.name}</Text>
                      <Text size="sm" color="muted">{skill.level}%</Text>
                    </Flex>
                    <ProgressBar 
                      value={skill.level} 
                      variant={
                        skill.level >= 80 ? 'success' : 
                        skill.level >= 60 ? 'warning' : 
                        'default'
                      }
                      size="sm"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )
      ))}
    </div>
  );
};

// Default skills data
export const defaultSkills: Skill[] = [
  // Frontend
  { name: 'React', level: 95, category: 'frontend' },
  { name: 'TypeScript', level: 90, category: 'frontend' },
  { name: 'Next.js', level: 85, category: 'frontend' },
  { name: 'Tailwind CSS', level: 90, category: 'frontend' },
  { name: 'JavaScript', level: 95, category: 'frontend' },
  { name: 'HTML/CSS', level: 95, category: 'frontend' },
  { name: 'Vue.js', level: 70, category: 'frontend' },
  
  // Backend
  { name: 'Node.js', level: 85, category: 'backend' },
  { name: 'Python', level: 80, category: 'backend' },
  { name: 'Express.js', level: 85, category: 'backend' },
  { name: 'PostgreSQL', level: 75, category: 'backend' },
  { name: 'MongoDB', level: 70, category: 'backend' },
  { name: 'REST APIs', level: 90, category: 'backend' },
  { name: 'GraphQL', level: 65, category: 'backend' },
  
  // Tools
  { name: 'Git', level: 90, category: 'tools' },
  { name: 'Docker', level: 75, category: 'tools' },
  { name: 'VS Code', level: 95, category: 'tools' },
  { name: 'Webpack', level: 70, category: 'tools' },
  { name: 'Jest', level: 80, category: 'tools' },
  { name: 'Cypress', level: 75, category: 'tools' },
  
  // Design
  { name: 'Figma', level: 85, category: 'design' },
  { name: 'Adobe XD', level: 75, category: 'design' },
  { name: 'UI/UX Design', level: 80, category: 'design' },
  { name: 'Prototyping', level: 85, category: 'design' }
];
