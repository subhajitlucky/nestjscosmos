import { motion } from 'framer-motion';
import { Cpu, ArrowRight } from 'lucide-react';
import { Badge } from '../components/ui/badge';

interface DIProvider {
  token: string;
  type: 'CLASS' | 'VALUE' | 'FACTORY';
  scope: 'SINGLETON' | 'REQUEST' | 'TRANSIENT';
  dependencies: string[];
}

const mockProviders: DIProvider[] = [
  { token: 'UsersService', type: 'CLASS', scope: 'SINGLETON', dependencies: ['ConfigService', 'DatabaseProvider'] },
  { token: 'ConfigService', type: 'VALUE', scope: 'SINGLETON', dependencies: [] },
  { token: 'DatabaseProvider', type: 'FACTORY', scope: 'SINGLETON', dependencies: ['ConfigService'] },
  { token: 'AuthGuard', type: 'CLASS', scope: 'TRANSIENT', dependencies: ['UsersService'] },
];

const DIContainerVisualizer = () => {
  return (
    <div className="p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between border-b pb-4">
          <h2 className="text-lg font-semibold">Container Resolution</h2>
          <Badge variant="secondary">4 Providers</Badge>
        </div>

        <div className="grid gap-4">
          {mockProviders.map((provider, idx) => (
            <motion.div
              key={provider.token}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group p-4 rounded-lg border bg-background hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-mono font-semibold text-sm">{provider.token}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">Hash: {Math.random().toString(36).substring(7)}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-[10px]">{provider.type}</Badge>
                  <Badge variant="secondary" className="text-[10px]">{provider.scope}</Badge>
                </div>
              </div>

              {provider.dependencies.length > 0 && (
                <div className="pl-11">
                  <div className="text-[10px] uppercase text-muted-foreground font-semibold mb-2">Dependencies</div>
                  <div className="flex flex-wrap gap-2">
                    {provider.dependencies.map((dep) => (
                      <div key={dep} className="flex items-center gap-1.5 px-2 py-1 rounded border bg-muted/30 text-xs text-muted-foreground">
                        <ArrowRight className="h-3 w-3" />
                        {dep}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DIContainerVisualizer;