import type { RequestStepType } from '../types/nest';

export interface TopicSimulationStep {
  type: RequestStepType;
  name: string;
  description: string;
}

export interface TopicData {
  id: string;
  title: string;
  category: string;
  description: string;
  content: string;
  simulationSteps?: TopicSimulationStep[];
  visualizerType: 'pipeline' | 'di' | 'module';
  codeSnippet: string;
}

export const topics: TopicData[] = [
  // NestJS Fundamentals
  {
    id: 'what-is-nestjs',
    title: 'What is NestJS?',
    category: 'NestJS Fundamentals',
    description: 'Philosophy and core architecture of the framework.',
    content: `NestJS is a framework for building efficient, scalable Node.js server-side applications. It uses progressive JavaScript, is built with and fully supports TypeScript (yet still enables developers to code in pure JavaScript) and combines elements of OOP (Object Oriented Programming), FP (Functional Programming), and FRP (Functional Reactive Programming).`,
    visualizerType: 'pipeline',
    simulationSteps: [
      { type: 'BOOTSTRAP', name: 'NestFactory.create()', description: 'Initializing application instance' },
      { type: 'BOOTSTRAP', name: 'Module Scanner', description: 'Discovering @Module() declarations' },
      { type: 'BOOTSTRAP', name: 'Server Ready', description: 'Listening on port 3000' }
    ],
    codeSnippet: `const app = await NestFactory.create(AppModule);
await app.listen(3000);`
  },
  {
    id: 'nestjs-philosophy',
    title: 'NestJS Philosophy',
    category: 'NestJS Fundamentals',
    description: 'Architecture over magic: The opinionated structure of Nest.',
    content: `While Node.js provides a lot of freedom, it doesn't solve the problem of "Architecture". Nest provides an out-of-the-box application architecture which allows developers and teams to create highly testable, scalable, loosely coupled, and easily maintainable applications.`,
    visualizerType: 'pipeline',
    simulationSteps: [
      { type: 'BOOTSTRAP', name: 'Structural Check', description: 'Verifying dependency graph integrity' },
      { type: 'BOOTSTRAP', name: 'Design Patterns', description: 'Applying Singleton and Factory patterns' }
    ],
    codeSnippet: `// Opinionated structure
src/
  users/
    users.module.ts
    users.controller.ts
    users.service.ts`
  },
  {
    id: 'nestjs-vs-express',
    title: 'NestJS vs Express/Fastify',
    category: 'NestJS Fundamentals',
    description: 'Abstraction layer vs low-level framework.',
    content: `Nest provides an abstraction level above common Node.js frameworks, but also exposes their APIs directly to the developer. This gives developers the freedom to use the myriad of third-party modules which are available for the underlying platform.`,
    visualizerType: 'pipeline',
    simulationSteps: [
      { type: 'MIDDLEWARE', name: 'Express/Fastify', description: 'Receiving raw HTTP request' },
      { type: 'BOOTSTRAP', name: 'Nest Adapter', description: 'Mapping raw request to Nest Context' }
    ],
    codeSnippet: `// main.ts
const app = await NestFactory.create<NestExpressApplication>(AppModule);`
  },

  // Modules & Dependency Injection
  {
    id: 'modules',
    title: 'Modules',
    category: 'Modules & Dependency Injection',
    description: 'The primary building block of NestJS applications.',
    content: `Each application has at least one module, a root module. The root module is the starting point Nest uses to build the application graph.`,
    visualizerType: 'module',
    codeSnippet: `@Module({
  imports: [AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}`
  },
  {
    id: 'root-module',
    title: 'Root Module',
    category: 'Modules & Dependency Injection',
    description: 'The entry point of your application graph.',
    content: `The root module is the starting point Nest uses to build the application graph - the internal data structure Nest uses to resolve module and provider relationships.`,
    visualizerType: 'module',
    simulationSteps: [
      { type: 'BOOTSTRAP', name: 'Root Discovery', description: 'Starting scan from AppModule' },
      { type: 'BOOTSTRAP', name: 'Branching', description: 'Importing Feature Modules' }
    ],
    codeSnippet: `// Usually AppModule.ts
@Module({...}) export class AppModule {}`
  },
  {
    id: 'feature-modules',
    title: 'Feature Modules',
    category: 'Modules & Dependency Injection',
    description: 'Encapsulating specific domains of logic.',
    content: `A feature module simply organizes code relevant for a specific feature, keeping code organized and establishing clear boundaries.`,
    visualizerType: 'module',
    codeSnippet: `@Module({
  providers: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}`
  },
  {
    id: 'module-encapsulation',
    title: 'Module Encapsulation',
    category: 'Modules & Dependency Injection',
    description: 'Private by default: The scope of providers.',
    content: `In Nest, modules encapsulate providers by default. This means that it's impossible to inject providers that are neither part of the current module nor exported from their imported modules.`,
    visualizerType: 'module',
    simulationSteps: [
      { type: 'BOOTSTRAP', name: 'Scope Check', description: 'Verifying provider visibility' },
      { type: 'CIRCULAR_CHECK', name: 'Export Check', description: 'Checking if provider is in "exports"' }
    ],
    codeSnippet: `@Module({
  providers: [PrivateService],
  exports: [PublicService] // Only Public is visible outside
})`
  },
  {
    id: 'global-modules',
    title: 'Global Modules',
    category: 'Modules & Dependency Injection',
    description: 'Making providers available everywhere.',
    content: `When you want to provide a set of providers which should be available everywhere out-of-the-box (e.g., helpers, database connection, etc.), make the module global with the @Global() decorator.`,
    visualizerType: 'module',
    codeSnippet: `@Global()
@Module({
  providers: [ConfigService],
  exports: [ConfigService],
})
export class ConfigModule {}`
  },
  {
    id: 'dependency-injection',
    title: 'Dependency Injection',
    category: 'Modules & Dependency Injection',
    description: 'The core design pattern of NestJS.',
    content: `Dependency injection is an IoC (Inversion of Control) technique where you delegate the instantiation of dependencies to the IoC container (in our case, the NestJS runtime system).`,
    visualizerType: 'di',
    simulationSteps: [
      { type: 'RESOLVE', name: 'Scanner', description: 'Reading constructor parameters' },
      { type: 'RESOLVE', name: 'Injector', description: 'Searching for UsersService instance' }
    ],
    codeSnippet: `constructor(private readonly service: UsersService) {}`
  },
  {
    id: 'provider-tokens',
    title: 'Provider Tokens',
    category: 'Modules & Dependency Injection',
    description: 'The unique identifiers for your providers.',
    content: `Every provider is identified by a token. Most of the time, the token is simply the class reference. However, you can use strings or symbols for custom providers.`,
    visualizerType: 'di',
    codeSnippet: `@Inject('CONNECTION_TOKEN') private connection;`
  },
  {
    id: 'custom-providers',
    title: 'Custom Providers',
    category: 'Modules & Dependency Injection',
    description: 'Value, Factory, and Class providers.',
    content: `You can define providers using useValue, useClass, or useFactory to customize how they are instantiated.`,
    visualizerType: 'di',
    codeSnippet: `{
  provide: 'API_URL',
  useValue: 'https://api.example.com'
}`
  },

  // Controllers & Providers
  {
    id: 'controllers',
    title: 'Controllers',
    category: 'Controllers & Providers',
    description: 'Handling incoming requests and returning responses.',
    content: `Controllers are responsible for handling incoming requests and returning responses to the client.`,
    visualizerType: 'pipeline',
    simulationSteps: [
      { type: 'MIDDLEWARE', name: 'Router', description: 'Finding matching handler' },
      { type: 'CONTROLLER', name: 'UsersController', description: 'Calling GET /users' }
    ],
    codeSnippet: `@Controller('users') export class UsersController {}`
  },
  {
    id: 'routes',
    title: 'Routes',
    category: 'Controllers & Providers',
    description: 'Defining the entry points of your API.',
    content: `Routing is determined by the @Controller() prefix and method decorators like @Get(), @Post(), @Delete(), etc.`,
    visualizerType: 'pipeline',
    simulationSteps: [
      { type: 'MIDDLEWARE', name: 'Path Parser', description: 'Extracting params from /users/123' },
      { type: 'CONTROLLER', name: 'findOne()', description: 'Passing id=123 to handler' }
    ],
    codeSnippet: `@Get(':id') findOne(@Param('id') id: string) {}`
  },
  {
    id: 'providers',
    title: 'Providers',
    category: 'Controllers & Providers',
    description: 'Classes that can be injected as dependencies.',
    content: `Providers are a fundamental concept in Nest. Many of the basic Nest classes may be treated as a provider – services, repositories, factories, helpers, etc.`,
    visualizerType: 'di',
    codeSnippet: `@Injectable() export class UsersService {}`
  },
  {
    id: 'services',
    title: 'Services',
    category: 'Controllers & Providers',
    description: 'The home for business logic.',
    content: `Services are a type of provider that typically hold the application's business logic and data access.`,
    visualizerType: 'di',
    codeSnippet: `export class UsersService {
  findAll() { return []; }
}`
  },

  // Request Lifecycle
  {
    id: 'request-lifecycle',
    title: 'Request Lifecycle',
    category: 'Request Lifecycle',
    description: 'The journey of a request through the NestJS pipeline.',
    content: `A request flows through middleware, guards, interceptors, pipes, the controller, and finally interceptors again on the way out.`,
    visualizerType: 'pipeline',
    simulationSteps: [
      { type: 'MIDDLEWARE', name: 'Global Middleware', description: '1st layer' },
      { type: 'GUARD', name: 'AuthGuard', description: '2nd layer' },
      { type: 'INTERCEPTOR_PRE', name: 'Interceptor', description: '3rd layer' },
      { type: 'PIPE', name: 'ValidationPipe', description: '4th layer' },
      { type: 'CONTROLLER', name: 'Handler', description: '5th layer' }
    ],
    codeSnippet: `// The pipeline sequence is deterministic.`
  },
  {
    id: 'middleware',
    title: 'Middleware',
    category: 'Request Lifecycle',
    description: 'Functions called before the route handler.',
    content: `Middleware functions have access to the request and response objects. They are identical to Express middleware.`,
    visualizerType: 'pipeline',
    simulationSteps: [
      { type: 'MIDDLEWARE', name: 'Logger', description: 'Recording stats' },
      { type: 'MIDDLEWARE', name: 'BodyParser', description: 'Formatting payload' }
    ],
    codeSnippet: `use(req: Request, res: Response, next: NextFunction) { next(); }`
  },
  {
    id: 'guards',
    title: 'Guards',
    category: 'Request Lifecycle',
    description: 'Determining if a request is authorized.',
    content: `Guards determine whether a request will be handled by the route handler or not.`,
    visualizerType: 'pipeline',
    simulationSteps: [
      { type: 'GUARD', name: 'AuthGuard', description: 'Verifying identity' },
      { type: 'GUARD', name: 'RolesGuard', description: 'Checking permissions' }
    ],
    codeSnippet: `canActivate(context: ExecutionContext): boolean { return true; }`
  },
  {
    id: 'interceptors',
    title: 'Interceptors',
    category: 'Request Lifecycle',
    description: 'Wrapping the request/response execution stream.',
    content: `Interceptors bind extra logic before and after method execution.`,
    visualizerType: 'pipeline',
    simulationSteps: [
      { type: 'INTERCEPTOR_PRE', name: 'Timer', description: 'Starting clock' },
      { type: 'CONTROLLER', name: 'Handler', description: 'Doing work' },
      { type: 'INTERCEPTOR_POST', name: 'Timer', description: 'Stopping clock' }
    ],
    codeSnippet: `intercept(context, next) { return next.handle(); }`
  },
  {
    id: 'pipes',
    title: 'Pipes',
    category: 'Request Lifecycle',
    description: 'Validation and transformation of input data.',
    content: `Pipes transform input data to the desired form or validate it.`,
    visualizerType: 'pipeline',
    simulationSteps: [
      { type: 'PIPE', name: 'ParseUUIDPipe', description: 'Validating UUID' },
      { type: 'PIPE', name: 'TransformPipe', description: 'Mapping to DTO' }
    ],
    codeSnippet: `transform(value: any) { return value; }`
  },
  {
    id: 'exception-filters',
    title: 'Exception Filters',
    category: 'Request Lifecycle',
    description: 'Processing unhandled exceptions.',
    content: `Exception filters catch unhandled exceptions and format the response.`,
    visualizerType: 'pipeline',
    simulationSteps: [
      { type: 'CONTROLLER', name: 'Logic', description: 'Throwing Error' },
      { type: 'FILTER', name: 'HttpFilter', description: 'Formatting JSON Error' }
    ],
    codeSnippet: `@Catch(HttpException) export class HttpFilter {}`
  },
  {
    id: 'execution-context',
    title: 'Execution Context',
    category: 'Request Lifecycle',
    description: 'The environment of the current request.',
    content: `ArgumentsHost and ExecutionContext provide information about the current execution process.`,
    visualizerType: 'pipeline',
    simulationSteps: [
      { type: 'GUARD', name: 'Context Reader', description: 'Switching to HTTP' },
      { type: 'CONTROLLER', name: 'Reflector', description: 'Reading metadata' }
    ],
    codeSnippet: `const [req, res] = host.getArgs();`
  },

  // Advanced NestJS
  {
    id: 'singleton-scope',
    title: 'Singleton Scope',
    category: 'Advanced NestJS',
    description: 'One instance for the whole application.',
    content: `By default, every provider is a singleton. It's shared across the whole application.`,
    visualizerType: 'di',
    simulationSteps: [
      { type: 'RESOLVE', name: 'Cache Check', description: 'Returning existing instance' }
    ],
    codeSnippet: `@Injectable({ scope: Scope.DEFAULT })`
  },
  {
    id: 'request-scope',
    title: 'Request Scope',
    category: 'Advanced NestJS',
    description: 'A new instance for every incoming request.',
    content: `A new instance of the provider is created exclusively for each incoming request.`,
    visualizerType: 'di',
    simulationSteps: [
      { type: 'RESOLVE', name: 'Factory', description: 'Creating per-request instance' }
    ],
    codeSnippet: `@Injectable({ scope: Scope.REQUEST })`
  },
  {
    id: 'transient-scope',
    title: 'Transient Scope',
    category: 'Advanced NestJS',
    description: 'A new instance for every consumer.',
    content: `Transient providers are not shared. Each consumer that injects a transient provider will receive a new, dedicated instance.`,
    visualizerType: 'di',
    simulationSteps: [
      { type: 'RESOLVE', name: 'Spawner', description: 'Creating unique instance for consumer' }
    ],
    codeSnippet: `@Injectable({ scope: Scope.TRANSIENT })`
  },
  {
    id: 'async-providers',
    title: 'Async Providers',
    category: 'Advanced NestJS',
    description: 'Waiting for external resources before startup.',
    content: `Sometimes, the application startup should be delayed until one or more asynchronous tasks are completed.`,
    visualizerType: 'di',
    simulationSteps: [
      { type: 'RESOLVE', name: 'Promise', description: 'Awaiting database connection' },
      { type: 'BOOTSTRAP', name: 'Ready', description: 'Resuming startup' }
    ],
    codeSnippet: `useFactory: async () => await connect()`
  },
  {
    id: 'circular-dependencies',
    title: 'Circular Dependencies',
    category: 'Advanced NestJS',
    description: 'Solving A -> B -> A injection loops.',
    content: `Circular dependencies occur when two classes depend on each other. Use forwardRef() to resolve them.`,
    visualizerType: 'di',
    simulationSteps: [
      { type: 'CIRCULAR_CHECK', name: 'Loop Detected', description: 'A depends on B' },
      { type: 'RESOLVE', name: 'forwardRef()', description: 'Breaking loop with proxy' }
    ],
    codeSnippet: `constructor(@Inject(forwardRef(() => B)) private b) {}`
  }
];