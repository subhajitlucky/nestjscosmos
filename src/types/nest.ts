export type NestScope = 'DEFAULT' | 'REQUEST' | 'TRANSIENT';

export interface Provider {
  provide: string;
  useClass?: new (...args: unknown[]) => unknown;
  useValue?: unknown;
  useFactory?: (...args: unknown[]) => unknown;
  inject?: string[];
  scope?: NestScope;
}

export interface ModuleMetadata {
  imports?: unknown[];
  controllers?: unknown[];
  providers?: Provider[];
  exports?: unknown[];
}

export type RequestStepType = 
  | 'BOOTSTRAP'
  | 'RESOLVE'
  | 'CIRCULAR_CHECK'
  | 'MIDDLEWARE' 
  | 'GUARD' 
  | 'INTERCEPTOR_PRE' 
  | 'PIPE' 
  | 'CONTROLLER' 
  | 'INTERCEPTOR_POST' 
  | 'FILTER';

export interface ExecutionStep {
  type: RequestStepType;
  name: string;
  description: string;
  timestamp: number;
  data?: unknown;
  status: 'pending' | 'active' | 'completed' | 'failed';
}

export interface SimulationState {
  steps: ExecutionStep[];
  currentStepIndex: number;
  diContainer: Map<string, unknown>;
  isExecuting: boolean;
}
