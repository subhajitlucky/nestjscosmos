import { AnimatePresence, motion } from 'framer-motion';
import { Badge } from '../components/ui/badge';
import type { ExecutionStep } from '../types/nest';

interface PipelineVisualizerProps {
  steps: ExecutionStep[];
}

export const PipelineVisualizer = ({ steps }: PipelineVisualizerProps) => {
  return (
    <div className="flex-1 overflow-auto p-4 md:p-8">
      <div className="max-w-xl mx-auto space-y-4">
        {steps.length === 0 && (
           <div className="flex flex-col items-center justify-center py-24 text-center opacity-40">
              <div className="h-12 w-12 rounded-xl bg-muted border flex items-center justify-center mb-4">
                <div className="h-6 w-6 rounded-full border-2 border-current border-t-transparent animate-spin" />
              </div>
              <p className="text-sm font-medium">Waiting for execution...</p>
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
                h-8 w-8 rounded-md flex items-center justify-center text-xs font-bold shrink-0
                ${step.status === 'active' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}
              `}>
                 {idx + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                   <Badge variant="outline" className="text-[10px] h-5 px-1.5 uppercase shrink-0">{step.type}</Badge>
                   <span className="font-semibold text-sm truncate">{step.name}</span>
                </div>
                <p className="text-xs text-muted-foreground truncate">{step.description}</p>
              </div>
              {step.status === 'completed' && (
                <div className="h-2 w-2 rounded-full bg-green-500 shrink-0" />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
