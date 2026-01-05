import { Link } from 'react-router-dom';
import { 
  Box, 
  Layers, 
  Zap, 
  Shield, 
  Activity, 
  Search,
  Cpu,
  Lock,
  MessageSquare,
  AlertCircle,
  Network
} from 'lucide-react';
import { topics } from '../data/topics';

// Map icon names to components manually or store icon directly in data
const iconMap: Record<string, any> = {
  'What is NestJS': Box,
  'Modules': Layers,
  'Controllers': Activity,
  'Providers': Cpu,
  'DI Container': Network,
  'Provider Scopes': Search,
  'Custom Providers': MessageSquare,
  'Middleware': Zap,
  'Guards': Lock,
  'Interceptors': Shield,
  'Pipes': Activity,
  'Exception Filters': AlertCircle,
};

const Concepts = () => {
  // Group topics by category
  const categories = Array.from(new Set(topics.map(t => t.category)));

  return (
    <div className="container py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto">
      <div className="flex flex-col space-y-4 mb-16 text-center md:text-left">
        <h1 className="text-4xl font-bold tracking-tight">Concepts</h1>
        <p className="text-xl text-muted-foreground max-w-[800px]">
          Master the building blocks of NestJS through interactive visualizations.
        </p>
      </div>

      <div className="space-y-20">
        {categories.map((category) => (
          <div key={category} className="space-y-8">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold tracking-tight">{category}</h2>
              <div className="h-[1px] flex-1 bg-border" />
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {topics.filter(t => t.category === category).map((topic) => {
                const Icon = iconMap[topic.title] || Box;
                return (
                  <Link 
                    key={topic.id} 
                    to={`/concepts/${topic.id}`}
                    className="group block h-full"
                  >
                    <div className="relative h-full flex flex-col p-6 rounded-xl border bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                      <div className="mb-4 inline-flex p-3 rounded-lg bg-muted text-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{topic.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                        {topic.description}
                      </p>
                      
                      <div className="mt-4 flex items-center text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                        Explore Concept <span className="ml-1">→</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Concepts;
