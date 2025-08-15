import React from 'react';
import { 
  Card, 
  CardContent, 
  Text, 
  Flex, 
  Grid 
} from '../design-system';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
  rating: number;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export const Testimonials: React.FC<TestimonialsProps> = ({ testimonials }) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span 
        key={index} 
        className={index < rating ? 'text-warning-500' : 'text-neutral-300'}
      >
        ★
      </span>
    ));
  };

  return (
    <Grid cols={1} gap="lg" className="md:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((testimonial) => (
        <Card key={testimonial.id} variant="elevated" padding="lg" className="h-full">
          <CardContent>
            {/* Rating */}
            <div className="mb-4">
              <Flex gap="sm" className="mb-2">
                {renderStars(testimonial.rating)}
              </Flex>
            </div>

            {/* Testimonial Content */}
            <Text className="mb-6 italic">
              "{testimonial.content}"
            </Text>

            {/* Author Info */}
            <Flex align="center" gap="md">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-secondary-500 rounded-full flex items-center justify-center flex-shrink-0">
                {testimonial.avatar ? (
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <Text className="text-white font-semibold">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </Text>
                )}
              </div>
              
              <div className="flex-1">
                <Text weight="semibold" className="mb-1">
                  {testimonial.name}
                </Text>
                <Text size="sm" color="muted">
                  {testimonial.role} at {testimonial.company}
                </Text>
              </div>
            </Flex>
          </CardContent>
        </Card>
      ))}
    </Grid>
  );
};

// Default testimonials data
export const defaultTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Product Manager',
    company: 'TechCorp',
    content: 'David delivered exceptional work on our e-commerce platform. His attention to detail and technical expertise made the project a huge success.',
    rating: 5
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'CTO',
    company: 'StartupXYZ',
    content: 'Working with David was a game-changer for our startup. He built a scalable architecture that grew with our business needs.',
    rating: 5
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    role: 'Design Director',
    company: 'Creative Agency',
    content: 'David perfectly translated our designs into functional, beautiful interfaces. His collaboration skills are outstanding.',
    rating: 5
  },
  {
    id: '4',
    name: 'James Wilson',
    role: 'Founder',
    company: 'Digital Solutions',
    content: 'Professional, reliable, and incredibly skilled. David exceeded our expectations and delivered on time.',
    rating: 5
  },
  {
    id: '5',
    name: 'Lisa Thompson',
    role: 'Marketing Manager',
    company: 'E-commerce Plus',
    content: 'The dashboard David created for us improved our team productivity by 40%. Highly recommend his services.',
    rating: 5
  },
  {
    id: '6',
    name: 'David Park',
    role: 'Lead Developer',
    company: 'Tech Innovations',
    content: 'David\'s code quality and documentation are exceptional. It was a pleasure collaborating on complex technical challenges.',
    rating: 5
  }
];
