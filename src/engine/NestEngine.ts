import type { ExecutionStep, RequestStepType } from '../types/nest';
import type { TopicSimulationStep } from '../data/topics';

export class NestEngine {
  private steps: ExecutionStep[] = [];
  private onStepCallback: (step: ExecutionStep) => void = () => {};

  constructor(onStep?: (step: ExecutionStep) => void) {
    if (onStep) this.onStepCallback = onStep;
  }

  private addStep(type: RequestStepType, name: string, description: string) {
    const step: ExecutionStep = {
      type,
      name,
      description,
      timestamp: Date.now(),
      status: 'pending',
    };
    this.steps.push(step);
    return step;
  }

  async simulateRequest(customSteps?: TopicSimulationStep[]) {
    this.steps = [];
    
    // Default sequence if no custom steps provided
    const sequence = customSteps || [
        { type: 'MIDDLEWARE', name: 'LoggerMiddleware', description: 'Logging request details...' },
        { type: 'GUARD', name: 'AuthGuard', description: 'Checking authentication...' },
        { type: 'INTERCEPTOR_PRE', name: 'LoggingInterceptor', description: 'Starting execution timer...' },
        { type: 'PIPE', name: 'ValidationPipe', description: 'Validating request payload...' },
        { type: 'CONTROLLER', name: 'UsersController', description: 'Handling business logic...' },
        { type: 'INTERCEPTOR_POST', name: 'LoggingInterceptor', description: 'Request processed, mapping response...' },
    ];

    for (const stepConfig of sequence) {
        await this.executeStep(stepConfig.type, stepConfig.name, stepConfig.description);
    }
    
    return this.steps;
  }

  async executeStepByStep(stepConfig: TopicSimulationStep) {
      await this.executeStep(stepConfig.type, stepConfig.name, stepConfig.description);
  }

  private async executeStep(type: RequestStepType, name: string, description: string) {
    const step = this.addStep(type, name, description);
    step.status = 'active';
    this.onStepCallback({ ...step });
    
    // Artificial delay for visualization
    await new Promise(resolve => setTimeout(resolve, 800));
    
    step.status = 'completed';
    this.onStepCallback({ ...step });
  }
}
