import { motion } from 'framer-motion';
import { Box } from 'lucide-react';
import { Badge } from '../components/ui/badge';

const modules = [
  { name: 'AppModule', imports: ['UsersModule', 'AuthModule', 'DatabaseModule'], isRoot: true },
  { name: 'UsersModule', imports: ['DatabaseModule'], providers: ['UsersService'], exports: ['UsersService'] },
  { name: 'AuthModule', imports: ['UsersModule'], providers: ['AuthService'] },
  { name: 'DatabaseModule', imports: [], providers: ['DatabaseProvider'], exports: ['DatabaseProvider'] },
];

const ModuleGraphVisualizer = () => {
  return (
    <div className="p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex items-center justify-between border-b pb-4">
           <h2 className="text-lg font-semibold">Module Graph</h2>
           <Badge variant="secondary">Tree View</Badge>
        </div>

        <div className="grid gap-6">
          {modules.map((mod, idx) => (
            <motion.div
              key={mod.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`
                relative p-6 rounded-lg border bg-background transition-all
                ${mod.isRoot ? 'border-primary/50 ring-1 ring-primary/20' : 'hover:border-primary/30'}
              `}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-md ${mod.isRoot ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                    <Box className="h-4 w-4" />
                  </div>
                  <h4 className="font-bold text-sm">{mod.name}</h4>
                  {mod.isRoot && <Badge className="text-[10px] ml-2">Root</Badge>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                {mod.imports.length > 0 && (
                  <div>
                    <div className="text-[10px] font-semibold uppercase text-muted-foreground mb-3">Imports</div>
                    <div className="space-y-2">
                      {mod.imports.map(imp => (
                        <div key={imp} className="flex items-center text-xs font-mono text-foreground/80">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2" />
                          {imp}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {mod.exports && mod.exports.length > 0 && (
                  <div>
                    <div className="text-[10px] font-semibold uppercase text-muted-foreground mb-3">Exports</div>
                    <div className="space-y-2">
                      {mod.exports.map(exp => (
                        <div key={exp} className="flex items-center text-xs font-mono text-foreground/80">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2" />
                          {exp}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModuleGraphVisualizer;