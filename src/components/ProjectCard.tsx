import React from 'react';
import { 
  Card, 
  CardHeader, 
  CardContent, 
  Heading, 
  Text, 
  Button, 
  Badge, 
  Flex 
} from '../design-system';

interface ProjectCardProps {
  title: string;
  description: string;
  imageUrl?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  imageUrl,
  technologies,
  liveUrl,
  githubUrl,
  featured = false
}) => {
  return (
    <Card variant={featured ? "elevated" : "default"} padding="none" className={featured ? "ring-2 ring-primary-200" : ""}>
      {/* Project Image/Placeholder */}
      <div className="h-48 bg-gradient-to-br from-primary-400 to-secondary-500 rounded-t-lg flex items-center justify-center relative overflow-hidden">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover"
          />
        ) : (
          <Text className="text-white text-lg font-medium">Project Preview</Text>
        )}
        {featured && (
          <div className="absolute top-4 right-4">
            <Badge variant="warning" size="sm">Featured</Badge>
          </div>
        )}
      </div>

      {/* Project Content */}
      <div className="p-6">
        <CardHeader className="p-0 mb-4">
          <Heading level={4} className="mb-2">{title}</Heading>
        </CardHeader>
        
        <CardContent className="p-0">
          <Text color="secondary" className="mb-4 line-clamp-3">
            {description}
          </Text>
          
          {/* Technologies */}
          <div className="mb-6">
            <Flex gap="sm" wrap>
              {technologies.map((tech) => (
                <Badge 
                  key={tech} 
                  size="sm" 
                  variant={tech.length % 4 === 0 ? "primary" : tech.length % 4 === 1 ? "secondary" : tech.length % 4 === 2 ? "info" : "success"}
                >
                  {tech}
                </Badge>
              ))}
            </Flex>
          </div>
          
          {/* Action Buttons */}
          <Flex gap="md">
            {liveUrl && (
              <Button 
                variant="primary" 
                size="sm"
                onClick={() => window.open(liveUrl, '_blank')}
              >
                Live Demo
              </Button>
            )}
            {githubUrl && (
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.open(githubUrl, '_blank')}
              >
                View Code
              </Button>
            )}
          </Flex>
        </CardContent>
      </div>
    </Card>
  );
};
