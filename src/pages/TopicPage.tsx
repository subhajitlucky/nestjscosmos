import { useState, useCallback, useRef, useEffect } from 'react';
import { useParams, Navigate, Link, useNavigate } from 'react-router-dom';
import { Play, RotateCcw, ChevronRight, Terminal, ArrowLeft, ArrowRight, StepForward } from 'lucide-react';
import Editor from '@monaco-editor/react';

import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { topics } from '../data/topics';
import { NestEngine } from '../engine/NestEngine';
import type { ExecutionStep } from '../types/nest';

import { PipelineVisualizer } from '../visualizers/PipelineVisualizer';
import DIContainerVisualizer from '../visualizers/DIContainerVisualizer';
import ModuleGraphVisualizer from '../visualizers/ModuleGraphVisualizer';

const TopicPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const topicIndex = topics.findIndex(t => t.id === id);
  const topic = topics[topicIndex];
  
  const [steps, setSteps] = useState<ExecutionStep[]>([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const engineRef = useRef<NestEngine | null>(null);

  const prevTopic = topicIndex > 0 ? topics[topicIndex - 1] : null;
  const nextTopic = topicIndex < topics.length - 1 ? topics[topicIndex + 1] : null;

  // Initialize engine
  useEffect(() => {
    engineRef.current = new NestEngine((updatedStep) => {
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
  }, []);

  // Reset state when topic changes
  useEffect(() => {
    reset();
  }, [id]);

  const runSimulation = useCallback(async () => {
    if (!topic || !engineRef.current) return;
    setIsExecuting(true);
    setSteps([]);
    setCurrentStepIndex(0); // Mark start

    await engineRef.current.simulateRequest(topic.simulationSteps);
    setIsExecuting(false);
    setCurrentStepIndex((topic.simulationSteps?.length || 0)); 
  }, [topic]);

  const stepForward = useCallback(async () => {
    if (!topic || !topic.simulationSteps || !engineRef.current) return;
    
    const nextIndex = currentStepIndex + 1;
    if (nextIndex > topic.simulationSteps.length) return;

    setIsExecuting(true);
    
    // If starting fresh
    if (currentStepIndex === -1) {
        setSteps([]);
    }

    const stepConfig = topic.simulationSteps[currentStepIndex === -1 ? 0 : currentStepIndex];
    if (stepConfig) {
        await engineRef.current.executeStepByStep(stepConfig);
        setCurrentStepIndex(prev => prev + 1);
    }
    
    setIsExecuting(false);
  }, [topic, currentStepIndex]);

  const reset = () => {
    setSteps([]);
    setIsExecuting(false);
    setCurrentStepIndex(-1); // -1 means ready to start
  };

  if (!topic) {
    return <Navigate to="/concepts" replace />;
  }

  const isSimulationActive = steps.length > 0;
  const isSimulationComplete = topic.simulationSteps && currentStepIndex >= topic.simulationSteps.length;

  return (
    <div className="flex flex-col min-h-[calc(100vh-3.5rem)]">
      {/* Header */}
      <div className="border-b bg-background py-8">
        <div className="container px-4 md:px-6 max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to="/concepts">
              <Button variant="ghost" size="sm" className="-ml-3 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Concepts
              </Button>
            </Link>
            
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="icon" 
                disabled={!prevTopic}
                onClick={() => prevTopic && navigate(`/concepts/${prevTopic.id}`)}
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                disabled={!nextTopic}
                onClick={() => nextTopic && navigate(`/concepts/${nextTopic.id}`)}
              >
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <span className="font-medium text-primary">{topic.category}</span>
            <ChevronRight className="h-4 w-4" />
            <span>{topic.title}</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">{topic.title}</h1>
          <p className="text-lg text-muted-foreground">{topic.description}</p>
        </div>
      </div>

      <div className="flex-1 container px-4 md:px-6 max-w-7xl mx-auto py-8">
        <div className="grid lg:grid-cols-2 gap-12 h-full">
          {/* Left: Content & Code */}
          <div className="space-y-8">
            <div className="prose prose-zinc dark:prose-invert max-w-none">
              {topic.content.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="text-muted-foreground leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="rounded-lg border bg-zinc-950 overflow-hidden shadow-sm">
              <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs font-mono text-muted-foreground">Example Code</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/20" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/20" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500/20" />
                </div>
              </div>
              <Editor
                height="300px"
                defaultLanguage="typescript"
                theme="vs-dark"
                value={topic.codeSnippet}
                options={{
                  readOnly: true,
                  minimap: { enabled: false },
                  fontSize: 13,
                  fontFamily: 'Menlo, Monaco, "Courier New", monospace',
                  scrollBeyondLastLine: false,
                  lineNumbers: 'on',
                  padding: { top: 16, bottom: 16 },
                  renderLineHighlight: 'none',
                  contextmenu: false,
                }}
              />
            </div>
          </div>

          {/* Right: Simulation */}
          <div className="flex flex-col h-full min-h-[500px] lg:min-h-0 rounded-xl border bg-muted/10 overflow-hidden">
            <div className="p-4 border-b bg-background/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs font-mono uppercase">
                  {isSimulationActive ? 'Execution Log' : 
                   topic.visualizerType === 'pipeline' ? 'Request Pipeline' : 
                   topic.visualizerType === 'di' ? 'Container Graph' : 'Module Tree'}
                </Badge>
              </div>
              
              <div className="flex gap-2">
                 <Button 
                   size="sm" 
                   variant="secondary"
                   onClick={stepForward} 
                   disabled={isExecuting || isSimulationComplete} 
                   className="h-8"
                 >
                    <StepForward className="h-3.5 w-3.5 mr-2" /> Step
                 </Button>
                 <Button size="sm" onClick={runSimulation} disabled={isExecuting} className="h-8">
                    <Play className="h-3.5 w-3.5 mr-2" /> Play All
                 </Button>
                 <Button size="sm" variant="outline" onClick={reset} disabled={isExecuting} className="h-8">
                    <RotateCcw className="h-3.5 w-3.5" />
                 </Button>
              </div>
            </div>

            <div className="flex-1 relative overflow-auto bg-grid-slate-100 dark:bg-grid-slate-900/50">
              {/* Always show PipelineVisualizer if stepping through execution */}
              {isSimulationActive ? (
                 <PipelineVisualizer steps={steps} />
              ) : (
                 <>
                   {topic.visualizerType === 'pipeline' && <PipelineVisualizer steps={steps} />}
                   {topic.visualizerType === 'di' && <div className="p-4"><DIContainerVisualizer /></div>}
                   {topic.visualizerType === 'module' && <div className="p-4"><ModuleGraphVisualizer /></div>}
                 </>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer Navigation */}
      <div className="border-t bg-muted/20 py-8 mt-12">
        <div className="container px-4 md:px-6 max-w-7xl mx-auto flex justify-between">
          {prevTopic ? (
             <div 
               onClick={() => navigate(`/concepts/${prevTopic.id}`)}
               className="group cursor-pointer flex flex-col items-start"
             >
               <span className="text-xs text-muted-foreground uppercase tracking-wider mb-1 group-hover:text-primary transition-colors">Previous Topic</span>
               <div className="flex items-center gap-2">
                 <ArrowLeft className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                 <span className="font-semibold">{prevTopic.title}</span>
               </div>
             </div>
          ) : <div />}

          {nextTopic ? (
             <div 
               onClick={() => navigate(`/concepts/${nextTopic.id}`)}
               className="group cursor-pointer flex flex-col items-end"
             >
               <span className="text-xs text-muted-foreground uppercase tracking-wider mb-1 group-hover:text-primary transition-colors">Next Topic</span>
               <div className="flex items-center gap-2">
                 <span className="font-semibold">{nextTopic.title}</span>
                 <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
               </div>
             </div>
          ) : <div />}
        </div>
      </div>
    </div>
  );
};

export default TopicPage;