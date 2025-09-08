import React from 'react';
import { services } from '../constants/data';
import { ServiceCard } from '../components/ServiceCard';

export const ProfilePage: React.FC = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8 pb-20 lg:pb-8" style={{ color: 'var(--color-text)', backgroundColor: 'var(--color-background)' }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 lg:mb-4" style={{ color: 'var(--color-primary)' }}>PROFILE</h1>
          <div className="w-12 md:w-14 lg:w-16 h-1 mb-4 lg:mb-6" style={{ backgroundColor: 'var(--color-accent)' }}></div>
        </div>

        {/* About Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-8 lg:mb-12">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold mb-3 lg:mb-4" style={{ color: 'var(--color-accent)' }}>About Me</h2>
            <p className="leading-relaxed mb-3 lg:mb-4 text-sm lg:text-base" style={{ color: 'var(--color-text-secondary)' }}>
              Hi! I'm David Quaye, a passionate software developer and designer with a love for creating 
              digital experiences that make a difference. I specialize in frontend development, UI/UX design, 
              and have recently been exploring the exciting world of game development.
            </p>
            <p className="leading-relaxed mb-4 text-sm lg:text-base" style={{ color: 'var(--color-text-secondary)' }}>
              When I'm not coding, you'll find me experimenting with new technologies, playing games for 
              inspiration, or working on creative projects that challenge my skills and push me to grow.
            </p>
            
            {/* CV Download Button */}
            <a 
              href="/Quaye David_CV.pdf" 
              download
              className="inline-flex items-center px-6 py-3 rounded-lg transition-all duration-300 font-medium hover:shadow-lg"
              style={{ 
                backgroundColor: 'var(--color-primary)', 
                color: '#ffffff',
                border: `2px solid var(--color-primary)`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-secondary)';
                e.currentTarget.style.borderColor = 'var(--color-secondary)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-primary)';
                e.currentTarget.style.borderColor = 'var(--color-primary)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/>
              </svg>
              Download CV
            </a>
          </div>
          
          <div>
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop"
              alt="Workspace"
              className="rounded-lg shadow-lg w-full h-48 md:h-56 lg:h-64 object-cover border-2"
              style={{ borderColor: 'var(--color-primary)' }}
            />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 lg:gap-6 mb-8 lg:mb-12">
          <div className="p-3 md:p-4 lg:p-6 rounded-lg text-center border-2 transition-all duration-300 hover:shadow-lg" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-primary)' }}>
            <div className="text-xl md:text-2xl lg:text-3xl font-bold mb-1 lg:mb-2" style={{ color: 'var(--color-primary)' }}>3+</div>
            <div className="text-xs md:text-sm" style={{ color: 'var(--color-text-secondary)' }}>Years Experience</div>
          </div>
          <div className="p-3 md:p-4 lg:p-6 rounded-lg text-center border-2 transition-all duration-300 hover:shadow-lg" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-primary)' }}>
            <div className="text-xl md:text-2xl lg:text-3xl font-bold mb-1 lg:mb-2" style={{ color: 'var(--color-primary)' }}>17+</div>
            <div className="text-xs md:text-sm" style={{ color: 'var(--color-text-secondary)' }}>Projects Completed</div>
          </div>
          <div className="p-3 md:p-4 lg:p-6 rounded-lg text-center border-2 transition-all duration-300 hover:shadow-lg" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-primary)' }}>
            <div className="text-xl md:text-2xl lg:text-3xl font-bold mb-1 lg:mb-2" style={{ color: 'var(--color-primary)' }}>15+</div>
            <div className="text-xs md:text-sm" style={{ color: 'var(--color-text-secondary)' }}>Happy Clients</div>
          </div>
          <div className="p-3 md:p-4 lg:p-6 rounded-lg text-center border-2 transition-all duration-300 hover:shadow-lg" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-primary)' }}>
            <div className="text-xl md:text-2xl lg:text-3xl font-bold mb-1 lg:mb-2" style={{ color: 'var(--color-primary)' }}>8+</div>
            <div className="text-xs md:text-sm" style={{ color: 'var(--color-text-secondary)' }}>Technologies</div>
          </div>
        </div>

        {/* Services */}
        <div>
          <h2 className="text-2xl font-semibold mb-6" style={{ color: 'var(--color-accent)' }}>What I Do</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                id={service.id}
                title={service.title}
                description={service.description}
                color={service.color}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
