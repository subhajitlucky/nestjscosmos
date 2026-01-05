import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';
import { Button } from '../components/ui/button';
import { NestEngine } from '../engine/NestEngine';
import type { ExecutionStep } from '../types/nest';

import Editor from '@monaco-editor/react';
import DIContainerVisualizer from '../visualizers/DIContainerVisualizer';
import ModuleGraphVisualizer from '../visualizers/ModuleGraphVisualizer';
import { Badge } from '../components/ui/badge';

const Lab = () => {
  const [steps, setSteps] = useState<ExecutionStep[]>([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeTab, setActiveTab] = useState<'pipeline' | 'di' | 'modules'>('pipeline');
  const [code, setCode] = useState(`@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @UseGuards(AuthGuard)
  @UseInterceptors(LoggingInterceptor)
  findAll(@Query() query: any) {
    return this.usersService.findAll();
  }
}`);

  const runSimulation = useCallback(async () => {
    setActiveTab('pipeline');
    setIsExecuting(true);
    setSteps([]);
    
    const engine = new NestEngine((updatedStep) => {
      setSteps(prev => {
        const index = prev.findIndex(s => s.type === updatedStep.type && s.name === updatedStep.name);
        if (index >= 0) {
          const newSteps = [...prev];
          newSteps[index] = updatedStep;
          return newSteps;
        }
        return [...prev, updatedStep];
      });
    });

    await engine.simulateRequest();
    setIsExecuting(false);
  }, []);

  const reset = () => {
    setSteps([]);
    setIsExecuting(false);
  };

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-3.5rem)] overflow-hidden container mx-auto max-w-7xl border-x border-border/40">
      {/* Toolbar */}
      <div className="h-14 border-b bg-background px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500"></span>
            <span className="text-sm font-medium">Ready</span>
          </div>
          <div className="h-4 w-[1px] bg-border mx-2" />
          <div className="flex bg-muted/50 p-1 rounded-md">
             {(['pipeline', 'di', 'modules'] as const).map((tab) => (
               <button
                 key={tab}
                 onClick={() => setActiveTab(tab)}
                 className={`px-3 py-1 text-xs font-medium rounded-sm transition-all capitalize ${activeTab === tab ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
               >
                 {tab}
               </button>
             ))}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button size="sm" onClick={runSimulation} disabled={isExecuting} className="h-8">
            <Play className="h-3.5 w-3.5 mr-2" /> Run
          </Button>
          <Button size="sm" variant="outline" onClick={reset} disabled={isExecuting} className="h-8">
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Editor */}
        <div className="w-[400px] border-r flex flex-col bg-[#1e1e1e]">
          <div className="px-4 py-2 bg-[#1e1e1e] border-b border-[#333] text-xs text-[#999] font-mono">
            users.controller.ts
          </div>
          <div className="flex-1">
            <Editor
              height="100%"
              defaultLanguage="typescript"
              theme="vs-dark"
              value={code}
              onChange={(value) => setCode(value || '')}
              options={{
                minimap: { enabled: false },
                fontSize: 13,
                fontFamily: 'Menlo, Monaco, "Courier New", monospace',
                scrollBeyondLastLine: false,
                lineNumbers: 'on',
                padding: { top: 16 },
                renderLineHighlight: 'none', 
                contextmenu: false,
              }}
            />
          </div>
        </div>

        {/* Visualization Area */}
        <div className="flex-1 bg-muted/10 relative overflow-hidden flex flex-col">
          {activeTab === 'pipeline' && (
            <div className="flex-1 overflow-auto p-8">
              <div className="max-w-2xl mx-auto space-y-4">
                {steps.length === 0 && (
                   <div className="flex flex-col items-center justify-center py-24 text-center opacity-40">
                      <div className="h-12 w-12 rounded-xl bg-muted border flex items-center justify-center mb-4">
                        <Play className="h-6 w-6" />
                      </div>
                      <p className="text-sm font-medium">Click Run to start simulation</p>
                   </div>
                )}
                
                <AnimatePresence mode="popLayout">
                  {steps.map((step, idx) => (
                    <motion.div
                      key={`${step.name}-${idx}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`
                        p-4 rounded-lg border bg-background shadow-sm flex items-center gap-4
                        ${step.status === 'active' ? 'ring-2 ring-primary/20 border-primary' : ''}
                      `}
                    >
                      <div className={`
                        h-8 w-8 rounded-md flex items-center justify-center text-xs font-bold
                        ${step.status === 'active' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}
                      `}>
                         {idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                           <Badge variant="outline" className="text-[10px] h-5 px-1.5 uppercase">{step.type}</Badge>
                           <span className="font-semibold text-sm">{step.name}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{step.description}</p>
                      </div>
                      {step.status === 'completed' && (
                        <div className="h-2 w-2 rounded-full bg-green-500" />
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}
          
          {activeTab === 'di' && (
             <div className="flex-1 overflow-auto">
               <DIContainerVisualizer />
             </div>
          )}

          {activeTab === 'modules' && (
            <div className="flex-1 overflow-auto">
              <ModuleGraphVisualizer />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Lab;