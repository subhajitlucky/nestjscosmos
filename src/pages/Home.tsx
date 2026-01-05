import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Layers, Zap, Terminal } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { PipelineVisualizer } from '../visualizers/PipelineVisualizer';
import { NestEngine } from '../engine/NestEngine';
import type { ExecutionStep } from '../types/nest';

const Home = () => {
  const [demoSteps, setDemoSteps] = useState<ExecutionStep[]>([]);

  const runDemo = useCallback(async () => {
    const engine = new NestEngine((step) => {
      setDemoSteps(prev => {
        const index = prev.findIndex(s => s.type === step.type && s.name === step.name);
        if (index >= 0) {
          const newSteps = [...prev];
          newSteps[index] = step;
          return newSteps;
        }
        return [...prev, step];
      });
    });

    await engine.simulateRequest([
      { type: 'MIDDLEWARE', name: 'Logger', description: 'Request received' },
      { type: 'GUARD', name: 'AuthGuard', description: 'Validating session' },
      { type: 'PIPE', name: 'Validation', description: 'Parsing payload' },
      { type: 'CONTROLLER', name: 'Handler', description: 'Executing logic' }
    ]);

    // Restart after delay
    setTimeout(() => {
      setDemoSteps([]);
      runDemo();
    }, 3000);
  }, []);

  useEffect(() => {
    runDemo();
  }, [runDemo]);

  return (
    <div className="flex flex-col min-h-[calc(100vh-3.5rem)]">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 border-b bg-background/50">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="flex flex-col items-center text-center space-y-8">
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
              v1.0 Public Beta
            </div>
            
            <div className="space-y-4 max-w-4xl">
              <h1 className="text-5xl font-extrabold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/40 pb-2">
                See the Invisible.
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-2xl leading-relaxed font-light">
                The visual engine for <span className="text-foreground font-medium">NestJS Architecture</span>. 
                <br className="hidden md:block"/>
                Watch dependency injection resolve, trace request lifecycles, and decode the module graph in real-time.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/lab">
                <Button size="lg" className="h-11 px-8">
                  Open Laboratory <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/concepts">
                <Button variant="outline" size="lg" className="h-11 px-8">
                  Documentation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Features */}
      <section className="w-full py-24 bg-muted/20">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col space-y-4 p-8 rounded-lg border bg-background hover:border-primary/50 transition-colors">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Box className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold">Module Encapsulation</h3>
              <p className="text-muted-foreground leading-relaxed">
                See how providers are shared, exported, and scoped across your application graph.
              </p>
            </div>
            
            <div className="flex flex-col space-y-4 p-8 rounded-lg border bg-background hover:border-primary/50 transition-colors">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold">Dependency Injection</h3>
              <p className="text-muted-foreground leading-relaxed">
                Trace the resolution path of every provider. Understand SINGLETON vs TRANSIENT scopes.
              </p>
            </div>
            
            <div className="flex flex-col space-y-4 p-8 rounded-lg border bg-background hover:border-primary/50 transition-colors">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold">Request Lifecycle</h3>
              <p className="text-muted-foreground leading-relaxed">
                Visualize the execution order: Middleware → Guards → Interceptors → Pipes → Controller.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Code Preview Section */}
      <section className="w-full py-24 border-t">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <Badge variant="outline">Interactive</Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Real-time Simulation
              </h2>
              <p className="text-muted-foreground text-lg">
                Type code on the left, see the execution flow on the right. Our engine parses your decorators and simulates the exact behavior of the NestJS runtime.
              </p>
              <ul className="space-y-2 mt-4 text-muted-foreground">
                <li className="flex items-center"><Terminal className="mr-2 h-4 w-4" /> Full support for @Injectable()</li>
                <li className="flex items-center"><Terminal className="mr-2 h-4 w-4" /> Visual Guard execution</li>
                <li className="flex items-center"><Terminal className="mr-2 h-4 w-4" /> Interceptor timeout simulation</li>
              </ul>
            </div>
            <div className="rounded-xl border bg-muted/30 flex flex-col relative group">
              <div className="px-4 py-2 border-b bg-background/50 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-red-500/20" />
                  <div className="h-2 w-2 rounded-full bg-yellow-500/20" />
                  <div className="h-2 w-2 rounded-full bg-green-500/20" />
                </div>
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Simulation_Engine_v1.0.log</span>
              </div>
              <div className="relative min-h-[400px]">
                <div className="absolute inset-0 bg-grid-slate-200/50 [mask-image:linear-gradient(to_bottom,white,transparent)] pointer-events-none" />
                <div className="relative z-10">
                  <PipelineVisualizer steps={demoSteps} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;