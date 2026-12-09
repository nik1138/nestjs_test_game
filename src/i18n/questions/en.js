// NestJS questions (en), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "What does the @Module decorator declare in NestJS?",
    "options": [
      "Metadata describing providers, controllers, imports, and exports for a class",
      "An HTTP request handler bound to a GET route",
      "A database transaction wrapper around a service method",
      "A global middleware applied to every route"
    ],
    "correctIndex": 0,
    "explanation": "The @Module decorator marks a class as a module and supplies metadata that tells Nest which controllers and providers belong to it and what it imports or exports.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Which module property makes a provider available to modules that import it?",
    "options": [
      "controllers",
      "providers",
      "exports",
      "imports"
    ],
    "correctIndex": 2,
    "explanation": "Only providers listed in exports, including re-exported modules, can be injected by consumers that import the module.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "What does the @Global decorator do on a NestJS module?",
    "options": [
      "It makes every provider public to other packages",
      "It registers the module once so it is available application-wide without repeated imports",
      "It runs the module in a separate process",
      "It converts the module into middleware"
    ],
    "correctIndex": 1,
    "explanation": "A module decorated with @Global is registered once, and its exported providers can be injected anywhere without importing it again.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "What is the primary role of a controller in NestJS?",
    "options": [
      "It stores application configuration values",
      "It defines database schema migrations",
      "It implements all business rules exclusively",
      "It receives specific HTTP requests and returns responses to the client"
    ],
    "correctIndex": 3,
    "explanation": "Controllers are responsible for handling incoming requests and returning responses, while delegating business work to providers.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Which decorator maps a controller method to an HTTP GET route?",
    "options": [
      "@Post()",
      "@Get()",
      "@Put()",
      "@Body()"
    ],
    "correctIndex": 1,
    "explanation": "The @Get() HTTP method decorator registers the handler for GET requests on the route path built from the controller and method metadata.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "What is a provider in NestJS?",
    "options": [
      "A class or value that can be injected as a dependency through the IoC container",
      "A function that terminates the request chain",
      "A decorator that extracts request headers",
      "A CLI command that scaffolds a project"
    ],
    "correctIndex": 0,
    "explanation": "Providers are classes or values registered with a module that Nest can instantiate and inject into other components.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "How does Nest resolve a service dependency into a controller?",
    "options": [
      "By reading environment variables automatically",
      "By importing the service file inside the controller file",
      "By calling the service constructor directly in the handler",
      "By matching the constructor parameter type against providers registered in the module"
    ],
    "correctIndex": 3,
    "explanation": "Nest inspects constructor parameter types and resolves them from the module provider registry, which is the core of dependency injection.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Where does business logic typically live in a NestJS application?",
    "options": [
      "In the bootstrap file",
      "Only in global middleware",
      "In a service class annotated with @Injectable",
      "In the module decorator metadata"
    ],
    "correctIndex": 2,
    "explanation": "Services annotated with @Injectable hold reusable business logic and are injected into controllers or other providers.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Which factory function creates a Nest application instance in main.ts?",
    "options": [
      "createServer()",
      "NestFactory.create()",
      "NestFactory.listen()",
      "bootstrap()"
    ],
    "correctIndex": 1,
    "explanation": "NestFactory.create() takes the root module and an optional adapter and returns an INestApplication that can listen for requests.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Which lifecycle hook runs after a module has been initialized and its providers are ready?",
    "options": [
      "onModuleInit",
      "onApplicationShutdown",
      "beforeApplicationShutdown",
      "onModuleDestroy"
    ],
    "correctIndex": 0,
    "explanation": "onModuleInit is called once after the host module and its imported dependencies have been initialized.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "At which point in the request pipeline does middleware execute?",
    "options": [
      "After the route handler sends the response",
      "Only when an exception is thrown",
      "Before guards, interceptors, pipes, and route handlers",
      "Only during application bootstrap"
    ],
    "correctIndex": 2,
    "explanation": "Middleware runs before the rest of the request pipeline and can call next() to pass control onward or end the response itself.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "What is the primary use of a pipe in NestJS?",
    "options": [
      "Registering global modules",
      "Emitting WebSocket events",
      "Measuring request duration only",
      "Transforming or validating incoming data before it reaches a handler"
    ],
    "correctIndex": 3,
    "explanation": "Pipes implement PipeTransform and run on route arguments to validate or convert values before the handler is invoked.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "What does a guard decide?",
    "options": [
      "Whether a response should be serialized",
      "Whether a request is allowed to reach the route handler",
      "Which database driver is loaded",
      "Whether a module is global"
    ],
    "correctIndex": 1,
    "explanation": "Guards implement CanActivate and return a boolean that determines whether the request proceeds to the handler.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "What is the purpose of a custom parameter decorator in NestJS?",
    "options": [
      "To extract a specific value from the request and inject it into a handler parameter",
      "To add a new HTTP method to the router",
      "To declare a new provider token automatically",
      "To replace the Express adapter"
    ],
    "correctIndex": 0,
    "explanation": "createParamDecorator builds decorators that read from ExecutionContext and supply a value for a handler parameter.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Which decorator injects the underlying platform request object into a handler?",
    "options": [
      "@Body()",
      "@Query()",
      "@Req()",
      "@Headers()"
    ],
    "correctIndex": 2,
    "explanation": "The @Req() parameter decorator gives direct access to the platform-specific request object.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "What is a DTO most commonly used for in NestJS controllers?",
    "options": [
      "Starting the HTTP server",
      "Registering middleware globally",
      "Defining the shape and validation rules of request body data",
      "Generating database migrations"
    ],
    "correctIndex": 2,
    "explanation": "Data transfer objects describe payload structure and, with class-validator decorators, define validation rules for incoming data.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Which built-in pipe validates objects against class-validator decorators?",
    "options": [
      "ValidationPipe",
      "ParseIntPipe",
      "DefaultValuePipe",
      "HttpExceptionPipe"
    ],
    "correctIndex": 0,
    "explanation": "ValidationPipe uses class-validator and class-transformer to check DTO instances and throw a BadRequestException on failure.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Which interceptor applies class-transformer exclusion metadata when serializing responses?",
    "options": [
      "CacheInterceptor",
      "ClassSerializerInterceptor",
      "LoggingInterceptor",
      "TimeoutInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor converts handler results with class-transformer so decorators such as @Exclude affect the response.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "What does an exception filter provide?",
    "options": [
      "A way to declare routes",
      "A dependency injection container",
      "A request body parser",
      "Control over the response sent when an exception is thrown"
    ],
    "correctIndex": 3,
    "explanation": "Exception filters catch exceptions in the request lifecycle and can customize the status code and body returned to the client.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Which method of NestInterceptor can transform the value returned by a handler?",
    "options": [
      "handle()",
      "intercept()",
      "tap() on the Observable returned by next.handle()",
      "catch()"
    ],
    "correctIndex": 2,
    "explanation": "Interceptors receive an Observable from next.handle() and can use RxJS operators such as tap or map to observe or alter the result.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Which kind of module configures a database connection in a typical NestJS app?",
    "options": [
      "A database module such as TypeOrmModule.forRoot",
      "RouterModule.forRoot",
      "CacheModule.register",
      "ConfigModule.forRoot"
    ],
    "correctIndex": 0,
    "explanation": "Database integrations provide a root module that registers the connection and feature modules that register repositories or models.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Which decorator injects a TypeORM repository into a service?",
    "options": [
      "@Repository()",
      "@InjectRepository()",
      "@Entity()",
      "@InjectModel()"
    ],
    "correctIndex": 1,
    "explanation": "@InjectRepository() resolves the repository provider registered by TypeOrmModule.forFeature.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "How is Prisma usually exposed to the rest of a NestJS app?",
    "options": [
      "Through a global exception filter",
      "Through a WebSocket gateway",
      "Through a middleware chain",
      "Through a PrismaService that extends PrismaClient and is provided by a module"
    ],
    "correctIndex": 3,
    "explanation": "A PrismaService wraps PrismaClient, manages its connection lifecycle, and is registered as a provider for injection elsewhere.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Which decorator injects a Mongoose model into a provider?",
    "options": [
      "@InjectRepository()",
      "@InjectConnection() only",
      "@InjectModel()",
      "@Model()"
    ],
    "correctIndex": 2,
    "explanation": "@InjectModel() injects the model provider created by MongooseModule.forFeature for a given schema.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "What does the repository pattern abstract in NestJS data access?",
    "options": [
      "The details of querying and persisting domain entities",
      "The HTTP routing configuration",
      "The exception filter chain",
      "The application bootstrap sequence"
    ],
    "correctIndex": 0,
    "explanation": "Repositories present a collection-like API for entities so services do not depend directly on a specific database API.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "database"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Why is a database transaction used?",
    "options": [
      "To cache query results in memory",
      "To treat several operations as one atomic unit of work",
      "To generate API documentation",
      "To shorten route paths"
    ],
    "correctIndex": 1,
    "explanation": "Transactions keep multiple writes atomic so either all operations commit together or the whole unit is rolled back.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Which token is commonly injected to interact with the cache manager?",
    "options": [
      "CACHE_TOKEN",
      "CACHE_KEY",
      "CACHE_MANAGER",
      "CACHE_STORE"
    ],
    "correctIndex": 2,
    "explanation": "CacheModule registers the cache under the CACHE_MANAGER injection token used with @Inject.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Which module loads environment files and exposes configuration values in NestJS?",
    "options": [
      "HttpModule",
      "RouterModule",
      "ScheduleModule",
      "ConfigModule"
    ],
    "correctIndex": 3,
    "explanation": "ConfigModule loads configuration sources such as .env files, and ConfigService reads values from them.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "What is the default logger used by Nest applications?",
    "options": [
      "The built-in Logger class",
      "console.log exclusively",
      "A Winston instance configured automatically",
      "A custom logger that must always be supplied"
    ],
    "correctIndex": 0,
    "explanation": "Nest uses its own Logger class by default and allows custom loggers to be configured during bootstrap.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "In a Passport-based NestJS app, where is user validation from a token typically implemented?",
    "options": [
      "In the main.ts bootstrap file",
      "In a Passport strategy validate method",
      "In a global pipe",
      "In the module constructor"
    ],
    "correctIndex": 1,
    "explanation": "Passport strategies call validate with the extracted credentials or payload, and the returned user is attached to the request.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "What does a roles guard usually inspect to decide access?",
    "options": [
      "The response status code",
      "The number of registered providers",
      "Metadata attached by a custom decorator via Reflector",
      "The database connection string"
    ],
    "correctIndex": 2,
    "explanation": "A roles guard reads metadata set by a decorator with Reflector and compares it with the current user roles.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Which decorator marks a method as a WebSocket message handler in a gateway?",
    "options": [
      "@Get()",
      "@Post()",
      "@Injectable()",
      "@SubscribeMessage()"
    ],
    "correctIndex": 3,
    "explanation": "@SubscribeMessage() binds a gateway method to an incoming message pattern from connected clients.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "In code-first GraphQL NestJS apps, what generates the schema?",
    "options": [
      "Decorators and TypeScript type metadata",
      "Only a hand-written .graphql file",
      "The CLI reading controller routes",
      "The Swagger module"
    ],
    "correctIndex": 0,
    "explanation": "Code-first development derives the SDL from decorators and emitted type metadata at application startup.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "decorators"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Which decorator registers a task to run on a cron schedule?",
    "options": [
      "@Interval()",
      "@Cron()",
      "@Timeout()",
      "@Queue()"
    ],
    "correctIndex": 1,
    "explanation": "@Cron() accepts a cron expression and schedules the method through the SchedulerRegistry.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Which library is commonly used with NestJS to create background job queues?",
    "options": [
      "RxJS",
      "Passport",
      "Bull",
      "class-transformer"
    ],
    "correctIndex": 2,
    "explanation": "Bull provides Redis-backed queues that Nest wraps with BullModule for producing and consuming jobs.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Which helper builds a Nest dependency injection container for unit tests?",
    "options": [
      "Test.createApplication()",
      "NestFactory.createTestingApp()",
      "createMockApp()",
      "Test.createTestingModule()"
    ],
    "correctIndex": 3,
    "explanation": "Test.createTestingModule() returns a TestingModuleBuilder that compiles a container with the providers under test.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Which library is typically paired with Nest for HTTP end-to-end tests?",
    "options": [
      "supertest",
      "jest-dom",
      "sinon",
      "chai-http"
    ],
    "correctIndex": 0,
    "explanation": "supertest sends real HTTP requests to the Nest application instance returned by app.getHttpServer().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Which CLI command generates a resource with module, controller, service, and DTO files?",
    "options": [
      "nest new resource",
      "nest generate resource",
      "nest build resource",
      "nest start resource"
    ],
    "correctIndex": 1,
    "explanation": "nest generate resource scaffolds the files for a resource and can also create CRUD routes with the --crud flag.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Which module creates OpenAPI documentation from Nest route metadata?",
    "options": [
      "ConfigModule",
      "HttpModule",
      "SwaggerModule",
      "DocModule"
    ],
    "correctIndex": 2,
    "explanation": "SwaggerModule.createDocument builds an OpenAPI document and SwaggerModule.setup serves the documentation UI.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Which decorator marks a handler that responds to a message pattern in a microservice?",
    "options": [
      "@Get()",
      "@EventPattern() only for events",
      "@Controller()",
      "@MessagePattern()"
    ],
    "correctIndex": 3,
    "explanation": "@MessagePattern() registers a request-response message handler, while @EventPattern() handles events without a reply.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "What does ExecutionContext provide to guards and interceptors?",
    "options": [
      "Only the response object",
      "A unified API to access the current execution context such as the HTTP request",
      "A database connection pool",
      "The compiled module metadata"
    ],
    "correctIndex": 1,
    "explanation": "ExecutionContext abstracts the transport so enhancers can inspect the handler, class, and platform-specific request.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "How do you register an exception filter for the whole application?",
    "options": [
      "app.useGlobalFilters(new MyFilter())",
      "app.useGlobalPipes(new MyFilter())",
      "app.enableCors(new MyFilter())",
      "app.setGlobalPrefix(new MyFilter())"
    ],
    "correctIndex": 0,
    "explanation": "useGlobalFilters on the application instance applies a filter to every registered controller route.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Can the same module be imported by multiple other modules?",
    "options": [
      "No, Nest allows a module to be imported only once",
      "Only if it is decorated with @Injectable",
      "Yes, and Nest reuses the same module instance",
      "Only when it exports nothing"
    ],
    "correctIndex": 2,
    "explanation": "Nest registers a module once in the container and reuses that instance wherever it is imported.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "For @Controller(\"cats\") with a method decorated @Get(\":id\"), which path does it handle?",
    "options": [
      "/id",
      "/cats",
      "/cats/id",
      "/cats/:id"
    ],
    "correctIndex": 3,
    "explanation": "Nest concatenates the controller path prefix with the method path, keeping the route parameter token in the final path.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Which provider syntax creates a value using a factory function?",
    "options": [
      "{ provide: TOKEN, useFactory: () => value }",
      "{ provide: TOKEN, useClass: value }",
      "{ TOKEN: value }",
      "useFactory(TOKEN)"
    ],
    "correctIndex": 0,
    "explanation": "A factory provider uses useFactory to compute the injected value and may list its own dependencies in inject.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Which decorator injects a provider registered under a custom token?",
    "options": [
      "@Injectable()",
      "@Inject(TOKEN)",
      "@Token(TOKEN)",
      "@Provide(TOKEN)"
    ],
    "correctIndex": 1,
    "explanation": "@Inject(TOKEN) tells Nest which custom provider token to use for that constructor parameter.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "What does ParseIntPipe do when given a non-numeric path parameter?",
    "options": [
      "Returns 0",
      "Returns undefined",
      "Passes NaN to the handler",
      "Throws a BadRequestException"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe throws a BadRequestException when the value cannot be parsed as an integer.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Which interface must a class implement to be used as a guard?",
    "options": [
      "NestInterceptor",
      "PipeTransform",
      "CanActivate",
      "OnModuleInit"
    ],
    "correctIndex": 2,
    "explanation": "Guards implement CanActivate, or its asynchronous counterpart CanActivateChild style via a Promise or Observable return.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "What argument does functional middleware receive immediately after the request object?",
    "options": [
      "response",
      "next",
      "context",
      "metadata"
    ],
    "correctIndex": 0,
    "explanation": "Functional middleware follows the (req, res, next) signature familiar from Express.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Which hook runs before onModuleDestroy during application shutdown?",
    "options": [
      "onModuleInit",
      "beforeApplicationShutdown",
      "onApplicationBootstrap",
      "afterInit"
    ],
    "correctIndex": 1,
    "explanation": "Nest calls beforeApplicationShutdown, then onModuleDestroy, and finally onApplicationShutdown so cleanup can happen in order.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "What does this code register?\\n@Module({\\n  controllers: [AppController],\\n  providers: [AppService]\\n})\\nexport class AppModule {}",
    "options": [
      "Only the controller, because providers are auto-registered",
      "A global middleware chain",
      "A module containing one controller and one provider",
      "An OpenAPI document"
    ],
    "correctIndex": 2,
    "explanation": "The module metadata declares AppController and AppService as members of the module, making the service injectable there.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "controllers"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Which HTTP request does findOne handle?\\n@Controller(\"cats\")\\nexport class CatsController {\\n  @Get(\":id\")\\n  findOne() { return \"one\"; }\\n}",
    "options": [
      "GET /cats",
      "GET /:id",
      "POST /cats/:id",
      "GET /cats/:id"
    ],
    "correctIndex": 3,
    "explanation": "Nest combines the controller prefix with the method path, so GET /cats/:id reaches findOne.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "What happens for GET /files/any/path?\\n@Controller(\"files\")\\nexport class FilesController {\\n  @Get(\"*\")\\n  wildcard() { return \"fallback\"; }\\n}",
    "options": [
      "The wildcard route returns fallback",
      "A 404 is returned because * is invalid",
      "The route only matches /files",
      "A BadRequestException is thrown"
    ],
    "correctIndex": 0,
    "explanation": "A wildcard path matches any remaining segments under the controller prefix, so the handler returns fallback.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "What can other providers in this module inject?\\n@Module({\\n  providers: [{ provide: \"CONFIG\", useValue: { debug: true } }]\\n})\\nexport class AppModule {}",
    "options": [
      "A class named CONFIG",
      "The object value using @Inject(\"CONFIG\")",
      "The string literal CONFIG",
      "Nothing, because useValue is invalid"
    ],
    "correctIndex": 1,
    "explanation": "A value provider is registered under the token CONFIG, and @Inject(\"CONFIG\") resolves that exact object.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "What must be true for this service to be constructed?\\n@Injectable()\\nexport class CatsService {\\n  constructor(private readonly repo: CatRepository) {}\\n}",
    "options": [
      "CatRepository must be a global variable",
      "The constructor must be removed",
      "It must implement OnModuleInit",
      "CatRepository must be registered as a provider in the module"
    ],
    "correctIndex": 3,
    "explanation": "Nest can only satisfy a typed constructor parameter if a matching provider is registered and visible in the module.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "What does a controller receive when it calls add(2, 3) on an injected CalcService?\\n@Injectable()\\nexport class CalcService {\\n  add(a: number, b: number) { return a + b; }\\n}",
    "options": [
      "undefined",
      "The string 23",
      "The number 5",
      "A Promise that never resolves"
    ],
    "correctIndex": 2,
    "explanation": "The method adds its two numeric arguments synchronously and returns 5.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "What is the effect of this bootstrap code?\\nasync function bootstrap() {\\n  const app = await NestFactory.create(AppModule);\\n  await app.listen(3000);\\n}\\nbootstrap();",
    "options": [
      "It creates a Nest application from AppModule and starts listening on port 3000",
      "It only compiles the modules",
      "It starts a TCP microservice on port 3000",
      "It registers a global exception filter"
    ],
    "correctIndex": 0,
    "explanation": "NestFactory.create builds the application container and app.listen starts the HTTP server on the given port.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "When is ready logged by this service?\\n@Injectable()\\nexport class CacheService implements OnModuleInit {\\n  onModuleInit() { console.log(\"ready\"); }\\n}",
    "options": [
      "On every request",
      "Once after the host module and its dependencies are initialized",
      "Only when an exception occurs",
      "At process exit"
    ],
    "correctIndex": 1,
    "explanation": "onModuleInit runs a single time after the module and its imported dependencies have been set up.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "services"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "What happens when this middleware is applied to a route?\\nexport function logger(req: Request, res: Response, next: NextFunction) {\\n  console.log(req.method);\\n  next();\\n}",
    "options": [
      "The request is terminated immediately",
      "The response status becomes 404",
      "The HTTP method is logged and the request proceeds",
      "The request body is validated"
    ],
    "correctIndex": 2,
    "explanation": "The middleware logs the method and calls next, which passes control to the next pipeline stage.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "What is returned for GET /items/42?\\n@Get(\":id\")\\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\\n  return typeof id;\\n}",
    "options": [
      "NaN",
      "42",
      "undefined",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe converts the path parameter to a number, so typeof id is the string number.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "request-objects"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "What happens to requests protected by this guard?\\n@Injectable()\\nexport class AuthGuard implements CanActivate {\\n  canActivate() { return false; }\\n}",
    "options": [
      "They are rejected with a 403 Forbidden response",
      "They reach the handler with undefined data",
      "They are redirected to /login automatically",
      "They cause a 500 error"
    ],
    "correctIndex": 0,
    "explanation": "Returning false from canActivate denies access and Nest responds with 403 Forbidden.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "What does @User() provide to a handler?\\nexport const User = createParamDecorator(\\n  (_data: unknown, ctx: ExecutionContext) => {\\n    const req = ctx.switchToHttp().getRequest();\\n    return req.user;\\n  }\\n);",
    "options": [
      "The response object",
      "The user attached to the request",
      "The current module instance",
      "A new JWT token"
    ],
    "correctIndex": 1,
    "explanation": "The custom decorator reads the request from ExecutionContext and injects its user property.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "What does read return for a request with Host: example.com?\\n@Get(\"headers\")\\nread(@Headers(\"host\") host: string) {\\n  return host;\\n}",
    "options": [
      "The full request object",
      "A JSON map of all headers",
      "undefined",
      "example.com"
    ],
    "correctIndex": 3,
    "explanation": "Passing a name to @Headers extracts that single header value, here the host string.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "routing"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "With a global ValidationPipe active, what happens when email is invalid?\\nexport class CreateUserDto {\\n  @IsEmail()\\n  email: string;\\n}",
    "options": [
      "The value is silently converted",
      "The property is always removed",
      "A 400 Bad Request response is returned",
      "The handler runs with an empty string"
    ],
    "correctIndex": 2,
    "explanation": "ValidationPipe throws a BadRequestException when a decorated DTO property fails validation.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "What does this pipe option do?\\napp.useGlobalPipes(new ValidationPipe({ whitelist: true }));",
    "options": [
      "Strips properties without validation decorators from the DTO",
      "Allows all unknown properties",
      "Disables class-validator entirely",
      "Converts all values to strings"
    ],
    "correctIndex": 0,
    "explanation": "With whitelist enabled, ValidationPipe removes properties that have no validation decorators.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "With ClassSerializerInterceptor enabled, what is serialized?\\nexport class UserDto {\\n  @Exclude()\\n  password: string;\\n  @Expose()\\n  name: string;\\n}",
    "options": [
      "Both password and name",
      "Only name",
      "Only password",
      "An empty object"
    ],
    "correctIndex": 1,
    "explanation": "@Exclude removes password from the serialized output while @Expose keeps name.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "decorators"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "What status code does Nest send by default?\\n@Get()\\nfind() {\\n  throw new NotFoundException(\"missing\");\\n}",
    "options": [
      "200",
      "400",
      "404",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "NotFoundException maps to HTTP 404 with the provided message as the default response body.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "What effect does this interceptor have on the response?\\nexport class TimingInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    return next.handle().pipe(tap((v) => v));\\n  }\\n}",
    "options": [
      "It blocks all responses",
      "It changes the status to 201",
      "It converts the response to a string",
      "It leaves the response value unchanged while observing it"
    ],
    "correctIndex": 3,
    "explanation": "The tap operator observes each emitted value and passes it through without modifying it.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "execution-context"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "What does this module configuration do?\\n@Module({\\n  imports: [TypeOrmModule.forRoot({ type: \"sqlite\", database: \"db.sqlite\", autoLoadEntities: true })]\\n})\\nexport class AppModule {}",
    "options": [
      "It disables the database connection",
      "It registers a TypeORM connection with auto-loaded entities",
      "It creates a REST API for the database",
      "It enables caching for all queries"
    ],
    "correctIndex": 1,
    "explanation": "forRoot registers the TypeORM connection, and autoLoadEntities adds entities referenced by feature modules.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Which provider registration is required for this constructor to resolve?\\n@Injectable()\\nexport class UserService {\\n  constructor(@InjectRepository(User) private repo: Repository<User>) {}\\n}",
    "options": [
      "TypeOrmModule.forFeature([User])",
      "CacheModule.register()",
      "ConfigModule.forRoot()",
      "MulterModule.register()"
    ],
    "correctIndex": 0,
    "explanation": "TypeOrmModule.forFeature registers the User repository provider that @InjectRepository resolves.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "What does this service do at startup?\\n@Injectable()\\nexport class PrismaService extends PrismaClient implements OnModuleInit {\\n  async onModuleInit() { await this.$connect(); }\\n}",
    "options": [
      "It drops the database",
      "It seeds sample users",
      "It opens the Prisma client connection",
      "It generates a GraphQL schema"
    ],
    "correctIndex": 2,
    "explanation": "onModuleInit calls $connect so the Prisma client connection is ready before the application handles requests.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "What does the injected model allow the service to do?\\nconstructor(@InjectModel(Cat.name) private model: Model<Cat>) {}",
    "options": [
      "Send HTTP requests",
      "Read configuration values",
      "Log messages",
      "Query and persist Cat documents in MongoDB"
    ],
    "correctIndex": 3,
    "explanation": "The injected Mongoose model provides methods for querying, creating, and updating documents in the collection.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "What is the most likely type of user?\\nconst user = await this.repo.findOne({ where: { id: 1 } });",
    "options": [
      "A User entity or null",
      "An HttpException",
      "A Promise only",
      "The number of affected rows"
    ],
    "correctIndex": 0,
    "explanation": "Awaiting findOne yields the matching entity or null when no row is found.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "database"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "What happens if the second save throws?\\nawait this.dataSource.manager.transaction(async (manager) => {\\n  await manager.save(a);\\n  await manager.save(b);\\n});",
    "options": [
      "Both saves remain committed",
      "The first save is rolled back with the transaction",
      "Only a is retried",
      "The error is swallowed"
    ],
    "correctIndex": 1,
    "explanation": "An error inside the transaction callback aborts the unit of work, so earlier writes are rolled back.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "What does value contain when the key is absent?\\nconst value = await this.cacheManager.get(\"key\");",
    "options": [
      "An empty string",
      "0",
      "The key itself",
      "undefined or null depending on the store"
    ],
    "correctIndex": 3,
    "explanation": "A cache miss returns no value, typically undefined or null according to the configured store.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Where does ConfigService usually read PORT from?\\nconstructor(private config: ConfigService) {}\\ngetPort() { return this.config.get<string>(\"PORT\"); }",
    "options": [
      "Only from command-line flags",
      "Only from hardcoded values",
      "From environment variables loaded by ConfigModule",
      "From HTTP response headers"
    ],
    "correctIndex": 2,
    "explanation": "ConfigService exposes environment variables and other loaded configuration sources by key.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "What is included in the default log output?\\nprivate readonly logger = new Logger(CatsService.name);\\nthis.logger.log(\"created\");",
    "options": [
      "The context name CatsService and the message",
      "Only the stack trace",
      "The request body",
      "A JSON dump of all providers"
    ],
    "correctIndex": 0,
    "explanation": "The Logger prints the timestamp, log level, context passed to its constructor, and the message.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "In a Passport JWT strategy, where is the returned object placed?\\nasync validate(payload: any) {\\n  return { userId: payload.sub, username: payload.username };\\n}",
    "options": [
      "In the response headers",
      "On the request as req.user",
      "In the global cache",
      "In the database"
    ],
    "correctIndex": 1,
    "explanation": "Passport assigns the value returned by validate to the request user property for downstream guards and handlers.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "What does returning true mean here?\\nconst roles = this.reflector.get<string[]>(\"roles\", context.getHandler());\\nif (!roles) return true;",
    "options": [
      "The route is deleted",
      "The request is logged",
      "Access is granted when no roles metadata is present",
      "A 401 response is sent"
    ],
    "correctIndex": 2,
    "explanation": "CanActivate returning true allows the request, and here unprotected handlers are allowed through.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "execution-context"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "What happens when a client emits chat with hello?\\n@SubscribeMessage(\"chat\")\\nhandleMessage(@MessageBody() data: string) {\\n  return data;\\n}",
    "options": [
      "Nothing, the event is ignored",
      "A 404 error is thrown",
      "The message is stored in a database",
      "The handler replies with hello on the chat event"
    ],
    "correctIndex": 3,
    "explanation": "A gateway handler return value is sent back to the client on the same message pattern by default.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets",
      "decorators"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "What does this resolver define?\\n@Resolver(() => Cat)\\nexport class CatsResolver {\\n  @Query(() => [Cat])\\n  cats() { return []; }\\n}",
    "options": [
      "A GraphQL query named cats that returns a list of Cat",
      "A REST endpoint GET /cats",
      "A WebSocket gateway",
      "A database migration"
    ],
    "correctIndex": 0,
    "explanation": "In code-first GraphQL, @Query declares a root query field whose return type is a list of Cat.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "decorators"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "How often does handleCron run?\\n@Cron(\"0 * * * *\")\\nhandleCron() {\\n  console.log(\"tick\");\\n}",
    "options": [
      "Every second",
      "At the start of every hour",
      "Every minute",
      "Once a day at midnight"
    ],
    "correctIndex": 1,
    "explanation": "The expression 0 * * * * fires at minute zero of every hour.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "What does this call do?\\nawait this.emailQueue.add(\"welcome\", { userId: 42 });",
    "options": [
      "Sends an email immediately",
      "Deletes a queue job",
      "Adds a welcome job with payload for a worker to process",
      "Registers a new cron expression"
    ],
    "correctIndex": 2,
    "explanation": "Queue.add enqueues a named job with data; a registered processor handles it asynchronously.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "What does module.get(CalcService) return?\\nconst module = await Test.createTestingModule({ providers: [CalcService] }).compile();\\nconst service = module.get(CalcService);",
    "options": [
      "A TestingModule builder",
      "undefined until init is called",
      "A mocked HTTP server",
      "An instance of CalcService resolved from the test container"
    ],
    "correctIndex": 3,
    "explanation": "After compile, get resolves the provider instance from the testing module container.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "dependency-injection"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "What does this end-to-end test do?\\nconst res = await request(app.getHttpServer())\\n  .get(\"/cats\")\\n  .expect(200);",
    "options": [
      "Sends GET /cats to the Nest HTTP server and asserts a 200 status",
      "Starts a microservice listener",
      "Compiles the TypeScript source",
      "Registers a global filter"
    ],
    "correctIndex": 0,
    "explanation": "supertest issues a real request against the underlying HTTP server and expect verifies the status code.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Which CLI command created this empty module class?\\n// nest g module users\\n@Module({})\\nexport class UsersModule {}",
    "options": [
      "nest g module users",
      "nest g service users",
      "nest build users",
      "nest start users"
    ],
    "correctIndex": 0,
    "explanation": "nest generate module creates a class decorated with @Module and registers it in the project.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "modules"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Where are the generated docs served?\\nconst document = SwaggerModule.createDocument(app, config);\\nSwaggerModule.setup(\"api\", app, document);",
    "options": [
      "At /docs",
      "At /swagger",
      "At /api",
      "At /openapi.json"
    ],
    "correctIndex": 2,
    "explanation": "The first argument to setup is the path where the Swagger UI and document are exposed.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "What does this microservice handler do?\\n@MessagePattern(\"sum\")\\nsum(@Payload() data: number[]) {\\n  return data.reduce((a, b) => a + b, 0);\\n}",
    "options": [
      "Handles GET /sum",
      "Listens on a WebSocket namespace",
      "Publishes an event to all clients",
      "Responds to the sum message with the total of the payload"
    ],
    "correctIndex": 3,
    "explanation": "A message pattern handler receives the payload and its return value is sent back as the reply.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices",
      "decorators"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "What does this code obtain in an HTTP guard?\\nconst http = context.switchToHttp();\\nconst req = http.getRequest();",
    "options": [
      "The database repository",
      "The underlying HTTP request object",
      "The module container",
      "The response status code"
    ],
    "correctIndex": 1,
    "explanation": "switchToHttp exposes HTTP-specific helpers, and getRequest returns the platform request object.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "What is the effect of this bootstrap line?\\napp.useGlobalFilters(new AllExceptionsFilter());",
    "options": [
      "All unhandled exceptions are processed by AllExceptionsFilter",
      "All routes require authentication",
      "All responses are cached",
      "All pipes are disabled"
    ],
    "correctIndex": 0,
    "explanation": "A global filter is applied to every route registered in the application.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "What is the purpose of this forRoot method?\\nstatic forRoot(options: Options): DynamicModule {\\n  return { module: LibModule, providers: [{ provide: OPTIONS, useValue: options }], exports: [OPTIONS] };\\n}",
    "options": [
      "To register a global exception filter",
      "To bootstrap the HTTP server",
      "To configure and export a provider so importing modules can inject options",
      "To generate OpenAPI metadata"
    ],
    "correctIndex": 2,
    "explanation": "A dynamic module builds providers from caller options and exports them for consumers that import it.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "What does create return for a POST body with name Ana?\\n@Post()\\ncreate(@Body() dto: CreateUserDto) {\\n  return dto;\\n}",
    "options": [
      "An empty object",
      "The string Ana",
      "A 404 response",
      "The parsed request body object"
    ],
    "correctIndex": 3,
    "explanation": "@Body() supplies the parsed request body, which the handler returns directly.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "request-objects"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "What does transform: true enable?\\napp.useGlobalPipes(new ValidationPipe({ transform: true }));",
    "options": [
      "Validation is skipped",
      "Plain request objects are converted to DTO class instances",
      "All routes become POST",
      "Exceptions are converted to 500 errors"
    ],
    "correctIndex": 1,
    "explanation": "With transform enabled, class-transformer converts plain payloads into DTO instances before validation.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "When does AuthGuard run for GET /me?\\n@UseGuards(AuthGuard)\\n@Get(\"me\")\\nme() { return \"ok\"; }",
    "options": [
      "Before the me handler executes",
      "After the response is sent",
      "Only during module initialization",
      "Only when an exception is thrown"
    ],
    "correctIndex": 0,
    "explanation": "Guards run after middleware but before interceptors, pipes, and the route handler.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "What happens to a request without an authorization header?\\nexport function auth(req: any, res: any, next: () => void) {\\n  if (!req.headers.authorization) return res.status(401).send();\\n  next();\\n}",
    "options": [
      "It continues to the handler",
      "It is redirected to /login",
      "It receives a 401 response and does not reach the handler",
      "It throws a 500 error"
    ],
    "correctIndex": 2,
    "explanation": "Ending the response with 401 prevents next from being called, so the request never reaches the handler.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "What does @CurrentUser(\"id\") return?\\nexport const CurrentUser = createParamDecorator(\\n  (data: string, ctx: ExecutionContext) => {\\n    const req = ctx.switchToHttp().getRequest();\\n    return data ? req.user[data] : req.user;\\n  }\\n);",
    "options": [
      "The entire request object",
      "The response body",
      "A new user record",
      "The id property of req.user"
    ],
    "correctIndex": 3,
    "explanation": "Because data is id, the decorator indexes req.user with that key and injects the id value.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Why does Nest not send a return value from this handler?\\n@Get(\"download\")\\ndownload(@Res() res: Response) {\\n  res.download(\"file.txt\");\\n}",
    "options": [
      "Because @Res() hands response control to the handler",
      "Because GET handlers never return values",
      "Because the file is missing",
      "Because res.download is asynchronous"
    ],
    "correctIndex": 0,
    "explanation": "Injecting @Res() without passthrough puts the handler in charge of the response, so Nest sends nothing automatically.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "With ValidationPipe enabled, which payload passes validation?\\nexport class CreateUserDto {\\n  @IsEmail()\\n  @IsNotEmpty()\\n  email: string;\\n}",
    "options": [
      "{ email: 123 }",
      "{ email: \"user@example.com\" }",
      "{ email: \"\" }",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "Only a non-empty string with a valid email format satisfies both decorators.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "When is this hook called?\\nasync beforeApplicationShutdown(signal?: string) {\\n  await this.db.close();\\n}",
    "options": [
      "When a new module is imported",
      "On every request",
      "Immediately after bootstrap",
      "When the application receives a termination signal and begins shutting down"
    ],
    "correctIndex": 3,
    "explanation": "beforeApplicationShutdown runs when termination is requested, before modules are destroyed.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Which URL reaches a handler declared with @Get(\"x\") in the cats controller?\\nconst app = await NestFactory.create(AppModule);\\napp.setGlobalPrefix(\"api\");\\napp.enableCors();\\nawait app.listen(3000);",
    "options": [
      "http://localhost:3000/cats/x",
      "http://localhost:3000/api",
      "http://localhost:3000/api/cats/x",
      "http://localhost:3000/x"
    ],
    "correctIndex": 2,
    "explanation": "The global prefix is prepended to every route, so the controller path becomes /api/cats/x.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "routing"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Which option enables class-validator checks on incoming request bodies in Nest?",
    "options": [
      "Calling app.enableValidation() during bootstrap",
      "Adding @Validate() to the controller class",
      "Registering ValidationPipe globally or on a route with new ValidationPipe()",
      "Setting validation: true in the @Module metadata"
    ],
    "correctIndex": 2,
    "explanation": "ValidationPipe evaluates class-validator decorators on DTOs when a request body is bound. It can be registered globally with useGlobalPipes or scoped with @UsePipes.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "What does ValidationPipe do when whitelist: true is configured?",
    "options": [
      "It strips properties that have no validation decorators from the DTO",
      "It converts all body values to strings",
      "It rejects every request that has a body",
      "It renames all DTO properties to lowercase"
    ],
    "correctIndex": 0,
    "explanation": "With whitelist enabled, validation removes properties that are not decorated in the DTO class. Adding forbidNonWhitelisted makes such properties cause an error instead of being silently removed.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "What is the main purpose of a DTO class in NestJS?",
    "options": [
      "To configure the HTTP server port",
      "To replace the need for providers",
      "To declare GraphQL subscriptions only",
      "To define the shape and validation rules of data sent between layers"
    ],
    "correctIndex": 3,
    "explanation": "DTOs describe the expected shape of request or response data and can carry validation and serialization metadata. They help keep controller boundaries explicit.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Which interceptor applies class-transformer decorators such as @Exclude to outgoing responses?",
    "options": [
      "CacheInterceptor",
      "ClassSerializerInterceptor",
      "LoggingInterceptor",
      "TimeoutInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor calls class-transformer to convert the returned value using the DTO or entity metadata. That is what makes @Exclude and @Expose affect responses.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "What is the effect of @Exclude() on an entity property?",
    "options": [
      "The property is deleted from the database",
      "The column becomes nullable",
      "The property is omitted from serialized output",
      "The property can no longer be read in service code"
    ],
    "correctIndex": 2,
    "explanation": "class-transformer @Exclude marks a property to be skipped when the object is transformed to a plain response. The underlying value still exists inside the application.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Which built-in pipe validates that a route parameter can be converted to a number?",
    "options": [
      "ParseIntPipe",
      "DefaultValuePipe",
      "ParseArrayPipe",
      "ValidationPipe"
    ],
    "correctIndex": 0,
    "explanation": "ParseIntPipe parses the incoming value to a number and throws BadRequestException if conversion fails. It is commonly applied to @Param or @Query values.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Which base class should a custom HTTP exception extend in NestJS?",
    "options": [
      "Error",
      "ExceptionFilter",
      "BadRequestException",
      "HttpException"
    ],
    "correctIndex": 3,
    "explanation": "HttpException is the base for HTTP-aware errors and carries a status code plus response body. Nest built-in exceptions such as NotFoundException derive from it.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "What does @Catch() with no arguments do?",
    "options": [
      "Catches only HttpException instances",
      "Catches all thrown exceptions",
      "Disables exception handling for the controller",
      "Catches only database errors"
    ],
    "correctIndex": 1,
    "explanation": "An empty @Catch() registers a filter for every exception type. Passing specific classes limits the filter to those exceptions.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters",
      "global-filters"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "How are global exception filters typically registered in Nest?",
    "options": [
      "By adding filters to the tsconfig file",
      "With @Global() on the filter class",
      "With app.useGlobalFilters(new MyFilter())",
      "By exporting the filter from AppModule"
    ],
    "correctIndex": 2,
    "explanation": "Global filters are registered on the application instance with useGlobalFilters, or provided as APP_FILTER tokens. They apply to every route in the application.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "At which point does an interceptor run its code after a handler returns?",
    "options": [
      "Through the Observable returned by next.handle()",
      "Never, interceptors only run before handlers",
      "Inside the pipe validation stage",
      "After the response has already been sent to the client"
    ],
    "correctIndex": 0,
    "explanation": "Interceptors wrap the handler call in an RxJS Observable, so operators such as map or tap can transform or observe the result before it reaches the client.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Which RxJS operator transforms the value emitted by a Nest interceptor handler?",
    "options": [
      "filter",
      "delay",
      "take",
      "map"
    ],
    "correctIndex": 3,
    "explanation": "map applies a function to each emitted value, so next.handle().pipe(map(data => data.value)) changes the response body. filter would suppress values instead of changing them.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "What must a class implement to be used as a Nest guard?",
    "options": [
      "OnModuleInit",
      "CanActivate",
      "NestInterceptor",
      "PipeTransform"
    ],
    "correctIndex": 1,
    "explanation": "Guards implement CanActivate and return a boolean or Promise of boolean. Returning false causes Nest to throw ForbiddenException.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "authorization"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "In which order are middleware, guards, and pipes executed for a request?",
    "options": [
      "Pipes, guards, middleware",
      "Guards, middleware, pipes",
      "Middleware, guards, then pipes before the handler",
      "Middleware, pipes, then guards"
    ],
    "correctIndex": 2,
    "explanation": "Middleware runs first in the request chain, then guards decide access, and pipes run just before the handler method is invoked.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "guards",
      "pipes"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Which factory creates a custom parameter decorator in NestJS?",
    "options": [
      "createParamDecorator",
      "createGuard",
      "SetMetadata",
      "Injectable"
    ],
    "correctIndex": 0,
    "explanation": "createParamDecorator builds a decorator that extracts a value from the ExecutionContext and injects it into a handler parameter.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "What is required for a provider from module A to be injected into module B?",
    "options": [
      "Nothing, all providers are global by default",
      "Module B must redeclare the provider as a controller",
      "The provider class must be named with an Injectable suffix",
      "Module A must export the provider and module B must import module A"
    ],
    "correctIndex": 3,
    "explanation": "Nest isolates providers inside modules. Only exported providers are visible to modules that import the owning module.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Which provider syntax creates a value at runtime using a factory function?",
    "options": [
      "useClass",
      "useFactory",
      "useValue",
      "useExisting"
    ],
    "correctIndex": 1,
    "explanation": "useFactory runs a function to produce the provider value and can declare dependencies in its inject array. useValue supplies a static value instead.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "What token does Nest use by default to resolve a constructor dependency?",
    "options": [
      "The class name string",
      "The file path of the class",
      "The parameter type",
      "The order of the parameter"
    ],
    "correctIndex": 2,
    "explanation": "Nest reads design:paramtypes metadata to match constructor parameters against registered providers. For non-class tokens the @Inject decorator supplies an explicit token.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Which decorator marks a class as injectable by Nest?",
    "options": [
      "@Injectable",
      "@Component",
      "@Service",
      "@Bean"
    ],
    "correctIndex": 0,
    "explanation": "@Injectable attaches the metadata Nest needs to instantiate and inject a provider. Classes without it cannot be resolved by the container.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Which decorator combines a path prefix with handler methods in a class?",
    "options": [
      "@Module",
      "@Injectable",
      "@Get",
      "@Controller"
    ],
    "correctIndex": 3,
    "explanation": "@Controller registers a class as a request handler and its argument becomes the route prefix for all method decorators in that class.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Which decorator extracts a named URL segment such as :id from a request?",
    "options": [
      "@Query",
      "@Param",
      "@Body",
      "@Headers"
    ],
    "correctIndex": 1,
    "explanation": "@Param reads route parameters declared in the path, while @Query reads query string values and @Body reads the request payload.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "request-objects"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Which decorator gives a handler access to the underlying platform request object?",
    "options": [
      "@Res",
      "@Next",
      "@Req",
      "@Session"
    ],
    "correctIndex": 2,
    "explanation": "@Req injects the raw request object so headers, cookies, and other low-level details can be read. Framework-specific decorators offer a more portable alternative.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Which factory function creates a Nest application instance?",
    "options": [
      "NestFactory.create",
      "new NestApplication()",
      "createApp()",
      "NestFactory.listen"
    ],
    "correctIndex": 0,
    "explanation": "NestFactory.create builds the application container from a root module. The returned app then exposes listen, useGlobalPipes, and other configuration methods.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Which lifecycle hook runs after all modules have been initialized?",
    "options": [
      "onModuleDestroy",
      "beforeApplicationShutdown",
      "onModuleInit",
      "onApplicationBootstrap"
    ],
    "correctIndex": 3,
    "explanation": "onModuleInit runs once a module dependencies are ready, and onApplicationBootstrap runs after every module has initialized. Shutdown hooks run in a separate order later.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Which package does Nest recommend as an ORM integration for SQL databases?",
    "options": [
      "Express via @nestjs/platform-express",
      "TypeORM via @nestjs/typeorm",
      "Socket.IO via @nestjs/websockets",
      "Jest via @nestjs/testing"
    ],
    "correctIndex": 1,
    "explanation": "The @nestjs/typeorm package wires TypeORM into the dependency injection system. Prisma and Mongoose integrations are also documented for other data layers.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Which function registers the TypeORM connection at the root module?",
    "options": [
      "TypeOrmModule.register",
      "TypeOrmModule.forFeature",
      "TypeOrmModule.forRoot",
      "TypeOrmModule.create"
    ],
    "correctIndex": 2,
    "explanation": "TypeOrmModule.forRoot configures the data source once for the application. Feature modules use forFeature to register entity repositories.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Which decorator marks a class as a TypeORM entity?",
    "options": [
      "@Entity",
      "@Table",
      "@Model",
      "@Collection"
    ],
    "correctIndex": 0,
    "explanation": "@Entity maps a class to a database table and @Column decorators define its columns. Nest can inject repositories for registered entity classes.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "What is the usual role of a PrismaService in a Nest application?",
    "options": [
      "To generate HTTP controllers",
      "To replace the module system",
      "To serialize responses exclusively",
      "To extend PrismaClient and manage the database connection as a provider"
    ],
    "correctIndex": 3,
    "explanation": "A PrismaService extends PrismaClient and is registered as an injectable provider. It commonly connects on module init and disconnects on shutdown.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Which function registers Mongoose models for use in a feature module?",
    "options": [
      "MongooseModule.forRoot",
      "MongooseModule.forFeature",
      "MongooseModule.connect",
      "MongooseModule.registerModel"
    ],
    "correctIndex": 1,
    "explanation": "forRoot sets up the MongoDB connection while forFeature provides injectable model tokens for schemas. Models are then injected with @InjectModel.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "What does @InjectRepository(Cat) provide to a Nest service?",
    "options": [
      "A new database connection",
      "An HTTP client for cats",
      "The TypeORM repository for the Cat entity",
      "A validation pipe"
    ],
    "correctIndex": 2,
    "explanation": "@InjectRepository resolves the repository registered for an entity by TypeOrmModule.forFeature. The repository exposes find, save, and other persistence methods.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "What guarantees does a database transaction provide?",
    "options": [
      "All operations in it commit together or roll back together",
      "Every query runs in parallel",
      "Data is cached permanently",
      "HTTP requests are encrypted"
    ],
    "correctIndex": 0,
    "explanation": "Transactions group multiple writes so they succeed as a unit or are rolled back on failure. TypeORM exposes them through data source or query runner APIs.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Which module provides in-memory caching in NestJS?",
    "options": [
      "HttpModule",
      "ConfigModule",
      "ScheduleModule",
      "CacheModule"
    ],
    "correctIndex": 3,
    "explanation": "CacheModule registers a cache manager that interceptors and services can use. It can be configured with a global default and per-route time to live.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Which decorator overrides the cache lifetime for one controller route?",
    "options": [
      "@CacheKey",
      "@CacheTTL",
      "@Cacheable",
      "@InvalidateCache"
    ],
    "correctIndex": 1,
    "explanation": "@CacheTTL sets a route-specific time to live when CacheInterceptor is active. @CacheKey customizes the generated key instead.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Which module loads .env variables into a Nest application?",
    "options": [
      "EnvModule",
      "DotenvModule",
      "ConfigModule",
      "SettingsModule"
    ],
    "correctIndex": 2,
    "explanation": "ConfigModule.forRoot loads environment variables and exposes them through ConfigService. Setting isGlobal avoids importing it in every feature module.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Which service reads configuration values by key in NestJS?",
    "options": [
      "ConfigService",
      "EnvService",
      "SettingsService",
      "ProcessService"
    ],
    "correctIndex": 0,
    "explanation": "ConfigService.get reads values from loaded environment variables and other configured sources. It can be injected wherever configuration is needed.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Which class is the default logger provided by NestJS?",
    "options": [
      "Console",
      "Log4js",
      "Winston",
      "Logger"
    ],
    "correctIndex": 3,
    "explanation": "Nest ships a built-in Logger class with log, error, warn, debug, and verbose methods. Custom loggers can be passed to app.useLogger.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Which log level is intended for detailed diagnostic output that is usually hidden?",
    "options": [
      "error",
      "debug",
      "warn",
      "fatal"
    ],
    "correctIndex": 1,
    "explanation": "debug messages are typically filtered out unless the log level configuration enables them. Nest also supports verbose as an even more detailed level.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Which Nest package provides Passport integration?",
    "options": [
      "@nestjs/jwt only",
      "@nestjs/websockets",
      "@nestjs/passport",
      "@nestjs/cache-manager"
    ],
    "correctIndex": 2,
    "explanation": "@nestjs/passport wraps Passport strategies as injectable providers and provides the AuthGuard mixin. JWT signing is handled separately by @nestjs/jwt.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Which helper reads metadata attached by a custom decorator such as @Roles?",
    "options": [
      "Reflector",
      "Validator",
      "Serializer",
      "CacheManager"
    ],
    "correctIndex": 0,
    "explanation": "Reflector.getAllAndOverride reads metadata from the current class and handler. Guards commonly use it to compare required roles with the user role.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards",
      "decorators"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Which decorator declares a class as a WebSocket gateway?",
    "options": [
      "@Controller",
      "@Socket",
      "@SubscribeMessage",
      "@WebSocketGateway"
    ],
    "correctIndex": 3,
    "explanation": "@WebSocketGateway marks a provider that handles real-time events, and @SubscribeMessage binds individual message handlers inside it.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Which decorator exposes a query resolver in code-first GraphQL?",
    "options": [
      "@Get",
      "@Query",
      "@Resolve",
      "@GraphQL"
    ],
    "correctIndex": 1,
    "explanation": "In code-first GraphQL, @Query on a resolver method defines a root query field and its return type comes from TypeScript metadata.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Which decorator runs a method on a cron expression?",
    "options": [
      "@Interval",
      "@Timeout",
      "@Cron",
      "@Schedule"
    ],
    "correctIndex": 2,
    "explanation": "@Cron accepts a cron expression or CronExpression constant and invokes the method on that schedule. ScheduleModule.forRoot must be imported first.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Which decorator marks a method as a Bull queue processor?",
    "options": [
      "@Process",
      "@Queue",
      "@Worker",
      "@Job"
    ],
    "correctIndex": 0,
    "explanation": "@Process registers the method as the handler for jobs of a named queue. Jobs are added with a Queue instance or a client proxy.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Which utility builds a testing module from providers and controllers?",
    "options": [
      "ModuleBuilder",
      "NestFactory.createTesting",
      "TestingModule.create",
      "Test.createTestingModule"
    ],
    "correctIndex": 3,
    "explanation": "Test.createTestingModule from @nestjs/testing compiles an isolated module container. The resulting module can resolve providers with get.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Which helper sends HTTP requests to a Nest app in an end-to-end test?",
    "options": [
      "jest.fn",
      "supertest",
      "axios-mock",
      "mockRequest"
    ],
    "correctIndex": 1,
    "explanation": "supertest accepts the HTTP server returned by app.getHttpServer() and chains expectations such as expect(200). It exercises the full routing and middleware stack.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Which CLI command scaffolds a controller named cats?",
    "options": [
      "nest new controller cats",
      "nest build controller cats",
      "nest generate controller cats",
      "nest add controller cats"
    ],
    "correctIndex": 2,
    "explanation": "nest generate controller cats, or nest g co cats, creates a controller file and updates the module. The CLI can also generate services, modules, and pipes.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Which function generates an OpenAPI document from a Nest application?",
    "options": [
      "SwaggerModule.createDocument",
      "SwaggerModule.setup",
      "OpenApiModule.generate",
      "app.createSwagger"
    ],
    "correctIndex": 0,
    "explanation": "SwaggerModule.createDocument builds the document object, and SwaggerModule.setup serves it with Swagger UI at a chosen path.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Which decorator handles a message pattern in a Nest microservice controller?",
    "options": [
      "@EventPattern",
      "@Get",
      "@Payload",
      "@MessagePattern"
    ],
    "correctIndex": 3,
    "explanation": "@MessagePattern binds a handler to request-response messages, while @EventPattern handles fire-and-forget events.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Which method of ExecutionContext returns the HTTP request object?",
    "options": [
      "ctx.getRequest()",
      "ctx.switchToHttp().getRequest()",
      "ctx.getArgs()",
      "ctx.switchToRpc().getRequest()"
    ],
    "correctIndex": 1,
    "explanation": "switchToHttp narrows the generic context to HTTP and getRequest returns the platform request. This keeps guards and interceptors reusable across transports.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "request-objects"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "What does transform: true on ValidationPipe do?",
    "options": [
      "It skips all validation",
      "It encrypts request bodies",
      "It converts payloads into instances of the DTO class",
      "It converts all responses to strings"
    ],
    "correctIndex": 2,
    "explanation": "With transform enabled, class-transformer builds DTO instances so default values and class methods are available. It also affects the value passed to the handler.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "How can different response fields be exposed for different callers?",
    "options": [
      "By using serialization groups with @Expose and @Exclude",
      "By creating two controllers with the same route",
      "By enabling CORS",
      "By using @Body on the response"
    ],
    "correctIndex": 0,
    "explanation": "class-transformer groups let you include or exclude properties per transformation. ClassSerializerInterceptor can be given the active groups for a request.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "What happens when the body contains { name: \"Ann\", role: \"admin\" }?\\nclass CreateDto {\\n  @IsString() name: string;\\n}\\n@Post()\\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: CreateDto) {\\n  return dto;\\n}",
    "options": [
      "Both fields are returned",
      "name is removed from dto",
      "role is removed from dto",
      "A validation error is thrown"
    ],
    "correctIndex": 2,
    "explanation": "whitelist strips properties that have no validation decorator, so role is dropped while the decorated name remains. Without forbidNonWhitelisted no error is raised.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "With ValidationPipe active, which body is accepted?\\nclass UserDto {\\n  @IsEmail() email: string;\\n  @MinLength(6) password: string;\\n}\\n@Post()\\nsignup(@Body() dto: UserDto) { return dto; }",
    "options": [
      "{ email: \"not-an-email\", password: \"123456\" }",
      "{ email: \"a@b.com\", password: \"12345\" }",
      "{ email: \"a@b.com\" }",
      "{ email: \"a@b.com\", password: \"123456\" }"
    ],
    "correctIndex": 3,
    "explanation": "IsEmail accepts a valid address and MinLength(6) requires at least six characters. The other bodies violate at least one decorator.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Which property appears in the response?\\nclass UserEntity {\\n  @Exclude() password: string;\\n  @Expose() name: string;\\n}\\n@UseInterceptors(ClassSerializerInterceptor)\\n@Get()\\nme() { return new UserEntity(); }",
    "options": [
      "Both password and name",
      "Only name",
      "Only password",
      "Neither property"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor applies class-transformer metadata, so password is excluded and name is exposed in the serialized response.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "With ClassSerializerInterceptor enabled, what is the output?\\nclass UserDto {\\n  @Exclude({ toPlainOnly: true }) secret: string;\\n  name: string;\\n}\\n@Get()\\nuser(): UserDto { return Object.assign(new UserDto(), { secret: \"x\", name: \"Ann\" }); }",
    "options": [
      "{ name: \"Ann\" }",
      "{ secret: \"x\", name: \"Ann\" }",
      "{ secret: \"x\" }",
      "An empty object"
    ],
    "correctIndex": 0,
    "explanation": "toPlainOnly removes secret while converting the class instance to a plain response object. The value is still present inside the application.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "What does this filter send for a NotFoundException?\\n@Catch(HttpException)\\nclass MyFilter implements ExceptionFilter {\\n  catch(exception: HttpException, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse()\\n      .status(exception.getStatus()).send({ ok: false });\\n  }\\n}",
    "options": [
      "500 with the default Nest error body",
      "200 with an empty body",
      "404 with body { ok: false }",
      "No response, the request hangs"
    ],
    "correctIndex": 2,
    "explanation": "The filter reads the exception status with getStatus, so NotFoundException maps to 404. It then sends its own JSON body through the HTTP response.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Which exception class produces HTTP 400 by default?\\n@Get()\\nfail() {\\n  throw new BadRequestException(\"bad input\");\\n}",
    "options": [
      "UnauthorizedException",
      "InternalServerErrorException",
      "NotFoundException",
      "BadRequestException"
    ],
    "correctIndex": 3,
    "explanation": "BadRequestException maps to HTTP 400 and its message becomes part of the default response body. Nest handles it automatically without a custom filter.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "How do you activate this filter for the whole application?\\n@Catch()\\nclass AllFilter implements ExceptionFilter {\\n  catch(exception: unknown, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(500).send(\"error\");\\n  }\\n}",
    "options": [
      "app.useGlobalPipes(new AllFilter())",
      "app.useGlobalFilters(new AllFilter())",
      "Add @UseInterceptors(AllFilter) to AppModule",
      "Call AllFilter.register()"
    ],
    "correctIndex": 1,
    "explanation": "useGlobalFilters registers the filter on the application instance so it applies to every route. Alternatively, provide it with the APP_FILTER token.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "What is the response body?\\n@Injectable()\\nclass WrapInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    return next.handle().pipe(map(data => ({ data, ok: true })));\\n  }\\n}\\n@UseInterceptors(WrapInterceptor)\\n@Get()\\nlist() { return [1, 2]; }",
    "options": [
      "{ data: [1, 2], ok: true }",
      "[1, 2]",
      "{ ok: true }",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "map transforms the emitted handler result into a wrapper object before the response is sent. The handler still returns the original array.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "When does the log line run?\\n@Injectable()\\nclass TimingInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    const start = Date.now();\\n    return next.handle().pipe(tap(() => console.log(Date.now() - start)));\\n  }\\n}",
    "options": [
      "Before the handler starts",
      "Only when an exception is thrown",
      "Never, tap is not an RxJS operator",
      "After the handler emits a value"
    ],
    "correctIndex": 3,
    "explanation": "tap runs its callback when the Observable emits, which happens after the handler returns a value. Errors skip the next callback unless a separate error handler is provided.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "logging"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "What happens when this guard is applied and it returns false?\\n@Injectable()\\nclass AuthGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    return !!ctx.switchToHttp().getRequest().headers.token;\\n  }\\n}\\n@UseGuards(AuthGuard)\\n@Get()\\nsecret() { return \"ok\"; }",
    "options": [
      "The handler runs with token undefined",
      "Nest throws BadRequestException",
      "Nest throws ForbiddenException",
      "The request is redirected"
    ],
    "correctIndex": 2,
    "explanation": "Returning false from canActivate denies access and Nest responds with HTTP 403 Forbidden. The handler is not invoked.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "authorization"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "What does the handler receive for GET /items/12?\\n@Get(\":id\")\\nget(@Param(\"id\", ParseIntPipe) id: number) {\\n  return typeof id;\\n}",
    "options": [
      "The string \"12\"",
      "The number 12",
      "undefined",
      "A BadRequestException"
    ],
    "correctIndex": 1,
    "explanation": "ParseIntPipe converts the route parameter to a number before the handler runs. Its return type is number, so typeof produces number.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "What does this middleware do?\\nconst logger = (req: Request, res: Response, next: NextFunction) => {\\n  console.log(req.method);\\n  next();\\n};\\nexport class AppModule implements NestModule {\\n  configure(c: MiddlewareConsumer) { c.apply(logger).forRoutes(\"*\"); }\\n}",
    "options": [
      "Logs the HTTP method for every route",
      "Logs the response body",
      "Blocks all requests",
      "Registers a global filter"
    ],
    "correctIndex": 0,
    "explanation": "The middleware logs req.method and calls next so the request continues. forRoutes(\"*\") applies it to every route.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Which value is injected into userId?\\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\\n  const req = ctx.switchToHttp().getRequest();\\n  return req.user[data];\\n});\\n@Get()\\nme(@User(\"id\") userId: string) { return userId; }",
    "options": [
      "The entire request object",
      "The string \"id\"",
      "undefined always",
      "The value of req.user.id"
    ],
    "correctIndex": 3,
    "explanation": "createParamDecorator passes \"id\" as data and the decorator returns req.user.id. The handler parameter receives that extracted value.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "What does this handler return for a request with header x-trace: abc?\\n@Get()\\ntrace(@Req() req: Request) {\\n  return req.headers[\"x-trace\"];\\n}",
    "options": [
      "The full headers object",
      "undefined",
      "abc",
      "x-trace"
    ],
    "correctIndex": 2,
    "explanation": "@Req injects the raw request, and Node lowercases header names. The value of the x-trace header is abc.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "What does this module allow?\\n@Module({\\n  providers: [ConfigService],\\n  exports: [ConfigService]\\n})\\nexport class ConfigModule {}",
    "options": [
      "Only ConfigModule can use ConfigService",
      "Any module importing ConfigModule can inject ConfigService",
      "ConfigService becomes global automatically",
      "Controllers cannot inject ConfigService"
    ],
    "correctIndex": 1,
    "explanation": "Exported providers are visible to modules that import the exporting module. Without exports, ConfigService would be private to ConfigModule.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "What value is injected as API_URL?\\n@Module({\\n  providers: [{\\n    provide: \"API_URL\",\\n    useFactory: () => process.env.API_URL || \"http://localhost\"\\n  }]\\n})\\nexport class AppModule {}",
    "options": [
      "The value of process.env.API_URL or http://localhost",
      "The string \"API_URL\"",
      "A Promise of a module",
      "undefined in all cases"
    ],
    "correctIndex": 0,
    "explanation": "useFactory returns the provider value at runtime, using the environment variable when present. The fallback string is used otherwise.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "configuration"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "How should a controller inject this provider?\\n@Module({\\n  providers: [{ provide: \"TOKEN\", useValue: { key: \"abc\" } }]\\n})\\nexport class AppModule {}",
    "options": [
      "constructor(token: TOKEN)",
      "constructor(token: string)",
      "It cannot be injected",
      "constructor(@Inject(\"TOKEN\") token: { key: string })"
    ],
    "correctIndex": 3,
    "explanation": "String tokens are resolved with @Inject because there is no class type to use as metadata. The injected value is the exact object registered with useValue.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "In which order do these hooks run on shutdown?\\nexport class AppService implements OnModuleDestroy, OnApplicationShutdown {\\n  onModuleDestroy() { console.log(\"module\"); }\\n  onApplicationShutdown() { console.log(\"app\"); }\\n}",
    "options": [
      "app then module",
      "Only module",
      "module then app",
      "Only app"
    ],
    "correctIndex": 2,
    "explanation": "onModuleDestroy runs before onApplicationShutdown so individual modules can clean up first. beforeApplicationShutdown would run even earlier.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "What does this configuration block do?\\n@Module({\\n  imports: [TypeOrmModule.forRoot({\\n    type: \"postgres\", host: \"localhost\",\\n    entities: [Cat], synchronize: true\\n  })]\\n})\\nexport class AppModule {}",
    "options": [
      "Registers a MongoDB client",
      "Configures the TypeORM data source for PostgreSQL",
      "Creates a GraphQL schema",
      "Enables caching"
    ],
    "correctIndex": 1,
    "explanation": "TypeOrmModule.forRoot creates the application-wide data source from the given options. Entity classes listed in entities become available to feature modules.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Which repository is injected here?\\n@Injectable()\\nexport class CatsService {\\n  constructor(\\n    @InjectRepository(Cat) private repo: Repository<Cat>\\n  ) {}\\n}",
    "options": [
      "The TypeORM repository for Cat",
      "A Mongoose model for Cat",
      "A Prisma client",
      "A raw HTTP client"
    ],
    "correctIndex": 0,
    "explanation": "@InjectRepository resolves the repository provided by TypeOrmModule.forFeature(Cat). The service can call repo.find and repo.save on it.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "What does this query return?\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\\n  find() { return this.repo.find({ where: { age: 3 } }); }\\n}",
    "options": [
      "The first cat only",
      "A single count",
      "All cats regardless of age",
      "All cats with age 3"
    ],
    "correctIndex": 3,
    "explanation": "find with a where clause returns every entity matching the condition. It resolves to an array of Cat entities.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "What does onModuleInit accomplish here?\\n@Injectable()\\nexport class PrismaService extends PrismaClient implements OnModuleInit {\\n  async onModuleInit() { await this.$connect(); }\\n}",
    "options": [
      "It generates the Prisma client",
      "It closes the connection",
      "It opens the database connection when the module initializes",
      "It creates a REST controller"
    ],
    "correctIndex": 2,
    "explanation": "PrismaClient requires an explicit connection, and onModuleInit is the natural Nest hook to open it. A matching onModuleDestroy usually calls $disconnect.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "What does this Prisma call return?\\n@Injectable()\\nexport class UserService {\\n  constructor(private prisma: PrismaService) {}\\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\\n}",
    "options": [
      "A single user",
      "All active users",
      "The number of users",
      "Nothing, Prisma calls are synchronous"
    ],
    "correctIndex": 1,
    "explanation": "findMany returns a Promise of all records matching the where filter, here every active user. It must be awaited by the caller or returned from the handler.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Which token supplies the Cat model?\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectModel(Cat.name) private catModel: Model<CatDocument>) {}\\n  list() { return this.catModel.find().exec(); }\\n}",
    "options": [
      "The token Cat.name provided by forFeature",
      "The Cat class itself",
      "A TypeORM repository",
      "The string \"Model\""
    ],
    "correctIndex": 0,
    "explanation": "MongooseModule.forFeature registers a provider under Cat.name, and @InjectModel injects it. The returned model supports find and other Mongoose operations.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "What does this custom repository expose?\\n@Injectable()\\nexport class CatRepository {\\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\\n  findByName(name: string) { return this.repo.find({ where: { name } }); }\\n}",
    "options": [
      "Only TypeORM built-in methods",
      "A new database connection",
      "An HTTP endpoint",
      "A findByName method wrapping the injected repository"
    ],
    "correctIndex": 3,
    "explanation": "A custom repository encapsulates frequently used queries and delegates to the injected TypeORM repository. Controllers or services can inject it like any provider.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "What happens if the second save fails?\\nasync transfer(dataSource: DataSource) {\\n  await dataSource.transaction(async (manager) => {\\n    await manager.save(new Cat());\\n    await manager.save(new Cat());\\n  });\\n}",
    "options": [
      "Both saves remain committed",
      "Only the second save is retried",
      "The first save is rolled back",
      "The transaction is ignored"
    ],
    "correctIndex": 2,
    "explanation": "dataSource.transaction rolls back every operation in the callback if it throws. Neither save is persisted when the second one fails.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database",
      "typeorm"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "What is the cache lifetime here?\\n@Module({\\n  imports: [CacheModule.register({ ttl: 5, isGlobal: true })]\\n})\\nexport class AppModule {}",
    "options": [
      "5 milliseconds",
      "5 seconds",
      "5 minutes",
      "Unlimited"
    ],
    "correctIndex": 1,
    "explanation": "CacheModule ttl is expressed in seconds, so entries expire after 5 seconds by default. isGlobal makes the cache available without re-importing.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "configuration"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "What does @CacheTTL(60) do?\\n@Controller(\"items\")\\nexport class ItemsController {\\n  @Get()\\n  @UseInterceptors(CacheInterceptor)\\n  @CacheTTL(60)\\n  list() { return []; }\\n}",
    "options": [
      "Sets a 60 second lifetime for this route",
      "Disables caching for this route",
      "Sets a 60 millisecond timeout",
      "Changes the cache key"
    ],
    "correctIndex": 0,
    "explanation": "CacheTTL overrides the module default for the decorated route and uses 60 seconds. CacheInterceptor must be active for the setting to matter.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "How do you read PORT from the environment?\\n@Injectable()\\nexport class AppService {\\n  constructor(private config: ConfigService) {}\\n  port() { return this.config.get<string>(\"PORT\"); }\\n}",
    "options": [
      "process.env.PORT is the only way",
      "ConfigModule.get(\"PORT\")",
      "It is injected automatically as a number",
      "ConfigService.get reads the loaded configuration value"
    ],
    "correctIndex": 3,
    "explanation": "ConfigService.get resolves the key from environment variables and other configured sources. ConfigModule must be imported, often with isGlobal true.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "What does isGlobal: true accomplish?\\n@Module({\\n  imports: [ConfigModule.forRoot({ isGlobal: true })]\\n})\\nexport class AppModule {}",
    "options": [
      "It makes env values available without ConfigService",
      "It starts the app in global mode",
      "It avoids importing ConfigModule in every feature module",
      "It disables .env loading"
    ],
    "correctIndex": 2,
    "explanation": "A global module is registered once and its exported providers are visible everywhere. ConfigService can still be injected normally in any module.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration",
      "modules"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Which text is emitted by this logger?\\n@Injectable()\\nexport class CatsService {\\n  private readonly logger = new Logger(CatsService.name);\\n  find() { this.logger.log(\"finding cats\"); }\\n}",
    "options": [
      "Only finding cats with no context",
      "finding cats with the CatsService context",
      "A debug level message",
      "Nothing, Logger must be injected"
    ],
    "correctIndex": 1,
    "explanation": "new Logger(CatsService.name) sets the context shown in log output. Calling log writes at the log level with the message finding cats.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "services"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Which call writes an error level message?\\n@Injectable()\\nexport class AppService {\\n  private readonly logger = new Logger(AppService.name);\\n  fail() { this.logger.error(\"db down\"); }\\n}",
    "options": [
      "logger.error(\"db down\")",
      "logger.log(\"db down\")",
      "logger.verbose(\"db down\")",
      "logger.debug(\"db down\")"
    ],
    "correctIndex": 0,
    "explanation": "The error method writes at error level and can optionally include a stack trace. The other methods write at their respective levels.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "What does AuthGuard(\"local\") use?\\n@Controller(\"auth\")\\nexport class AuthController {\\n  @UseGuards(AuthGuard(\"local\"))\\n  @Post(\"login\")\\n  login(@Request() req) { return req.user; }\\n}",
    "options": [
      "A JWT secret directly",
      "The ConfigService only",
      "The user database repository automatically",
      "The registered Passport local strategy"
    ],
    "correctIndex": 3,
    "explanation": "AuthGuard is a mixin that delegates to the named Passport strategy, here local. On success Passport attaches the validated user to the request.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "For the decorated route, what does getAllAndOverride(\"roles\", ...) return?\\n@Roles(\"admin\")\\n@Get(\"admin\")\\nadmin() { return \"ok\"; }\\nexport class RolesGuard implements CanActivate {\\n  constructor(private reflector: Reflector) {}\\n  canActivate(ctx: ExecutionContext) {\\n    return this.reflector.getAllAndOverride(\"roles\", [ctx.getHandler(), ctx.getClass()]) === undefined;\\n  }\\n}",
    "options": [
      "undefined",
      "\"admin\"",
      "[\"admin\"]",
      "true"
    ],
    "correctIndex": 2,
    "explanation": "@Roles(\"admin\") sets the roles metadata to [\"admin\"] when implemented with SetMetadata. getAllAndOverride reads it from the handler first, then the class.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "decorators",
      "guards"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Which message does handleEvent process?\\n@WebSocketGateway()\\nexport class EventsGateway {\\n  @SubscribeMessage(\"events\")\\n  handleEvent(@MessageBody() data: string): string {\\n    return data;\\n  }\\n}",
    "options": [
      "Any HTTP GET request",
      "Messages named events",
      "All messages regardless of name",
      "Only messages from the server"
    ],
    "correctIndex": 1,
    "explanation": "@SubscribeMessage(\"events\") registers the handler for that event name. The returned value is sent back to the client as an acknowledgment.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "What kind of field does this resolver define?\\n@Resolver()\\nexport class CatsResolver {\\n  @Query(() => [Cat])\\n  cats() { return []; }\\n}",
    "options": [
      "A query returning a list of Cat",
      "A mutation returning one Cat",
      "A REST GET endpoint",
      "A subscription"
    ],
    "correctIndex": 0,
    "explanation": "@Query declares a root query field, and the () => [Cat] type tells GraphQL it returns a list of Cat objects.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "How often does this task run?\\n@Injectable()\\nexport class TasksService {\\n  @Cron(\"0 */2 * * * *\")\\n  handle() { console.log(\"tick\"); }\\n}",
    "options": [
      "Every 2 seconds",
      "Every hour",
      "Every 2 hours",
      "Every 2 minutes"
    ],
    "correctIndex": 3,
    "explanation": "In a six-field cron expression the first field is seconds, so 0 */2 * * * * fires every two minutes at second zero. ScheduleModule.forRoot must be imported.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Which method processes jobs?\\n@Processor(\"email\")\\nexport class EmailProcessor {\\n  @Process(\"welcome\")\\n  async handle(job: Job) {\\n    await sendMail(job.data);\\n  }\\n}",
    "options": [
      "Any job on any queue",
      "Only HTTP requests",
      "Jobs named welcome on the email queue",
      "Only repeated jobs"
    ],
    "correctIndex": 2,
    "explanation": "@Processor(\"email\") binds the class to the email queue and @Process(\"welcome\") selects jobs with that name. Other job names on the same queue are not handled here.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "What does module.get return?\\nconst module = await Test.createTestingModule({\\n  providers: [CatsService]\\n}).compile();\\nconst service = module.get<CatsService>(CatsService);",
    "options": [
      "A compiled Nest application",
      "An instance of CatsService from the testing module",
      "A mocked HTTP response",
      "undefined until app.listen is called"
    ],
    "correctIndex": 1,
    "explanation": "compile builds the testing container and get resolves a provider instance from it. No HTTP server is started for a plain unit test.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Which assertion does this test make?\\nconst app = moduleFixture.createNestApplication();\\nawait app.init();\\nreturn request(app.getHttpServer())\\n  .get(\"/cats\")\\n  .expect(200);",
    "options": [
      "GET /cats responds with status 200",
      "POST /cats creates a cat",
      "The service returns an array",
      "The app listens on port 3000"
    ],
    "correctIndex": 0,
    "explanation": "supertest sends a GET request through the Nest HTTP server and expect(200) asserts the response status. app.init prepares the application without binding a port.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Which CLI command generates this file?\\n@Controller(\"cats\")\\nexport class CatsController {\\n  @Get()\\n  findAll() { return []; }\\n}",
    "options": [
      "nest g service cats",
      "nest g module cats",
      "nest g pipe cats",
      "nest g controller cats"
    ],
    "correctIndex": 3,
    "explanation": "nest generate controller cats creates CatsController with a basic GET route and registers it in the module. The other commands generate different building blocks.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "controllers"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "What does @ApiOperation add?\\n@Controller(\"cats\")\\nexport class CatsController {\\n  @ApiOperation({ summary: \"List cats\" })\\n  @Get()\\n  findAll() { return []; }\\n}",
    "options": [
      "A validation rule",
      "A cache directive",
      "A summary for the operation in the generated OpenAPI document",
      "A new route prefix"
    ],
    "correctIndex": 2,
    "explanation": "ApiOperation adds metadata such as summary and description to the OpenAPI operation for that route. SwaggerModule.createDocument includes it in the document.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "decorators"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "What kind of handler is sum?\\n@Controller()\\nexport class SumController {\\n  @MessagePattern(\"sum\")\\n  sum(@Payload() data: number[]) {\\n    return data.reduce((a, b) => a + b, 0);\\n  }\\n}",
    "options": [
      "An HTTP GET handler",
      "A message pattern handler for request-response messaging",
      "A cron job",
      "A WebSocket client"
    ],
    "correctIndex": 1,
    "explanation": "@MessagePattern registers sum to answer messages named sum in a connected microservice. Clients using send() receive the returned value.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "What does the log line print?\\n@Injectable()\\nclass AuditInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    console.log(ctx.getClass().name, ctx.getHandler().name);\\n    return next.handle();\\n  }\\n}",
    "options": [
      "The controller class name and handler method name",
      "The request body and headers",
      "The response status only",
      "The module name and port"
    ],
    "correctIndex": 0,
    "explanation": "getClass returns the controller class and getHandler returns the method function, so their names identify the route. ExecutionContext works across HTTP, RPC, and WebSockets.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "interceptors"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "What does this bootstrap enable?\\nasync function bootstrap() {\\n  const app = await NestFactory.create(AppModule);\\n  app.enableCors({ origin: \"https://example.com\" });\\n  await app.listen(3000);\\n}\\nbootstrap();",
    "options": [
      "Global exception filters",
      "HTTPS only",
      "A microservice transport",
      "CORS for the given origin"
    ],
    "correctIndex": 3,
    "explanation": "enableCors configures Cross-Origin Resource Sharing headers for the selected origin. listen then starts the HTTP server on port 3000.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "controllers"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "What is the value of id for GET /cats/7?\\n@Controller(\"cats\")\\nexport class CatsController {\\n  @Get(\":id\")\\n  findOne(@Param(\"id\") id: string) {\\n    return id;\\n  }\\n}",
    "options": [
      "\"cats\"",
      "undefined",
      "\"7\"",
      "The entire path"
    ],
    "correctIndex": 2,
    "explanation": "The route parameter :id captures the segment after cats, and @Param(\"id\") binds it to the handler argument as a string.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "request-objects"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "What is the result of this service call?\\n@Injectable()\\nexport class CalcService {\\n  private total = 0;\\n  add(n: number) { this.total += n; return this.total; }\\n}\\n// injected into a singleton provider scope",
    "options": [
      "Each call starts from zero",
      "Calls accumulate on the shared instance",
      "A new instance is created per call",
      "It throws because total is private"
    ],
    "correctIndex": 1,
    "explanation": "Nest providers are singletons by default, so the same instance is reused and total keeps its value across calls. Private visibility only affects TypeScript access.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Which error results from this DTO with ValidationPipe?\\nclass CreateCatDto {\\n  @IsInt() @Min(1) age: number;\\n}\\n@Post()\\ncreate(@Body() dto: CreateCatDto) { return dto; }\\n// body: { age: 0 }",
    "options": [
      "BadRequestException from validation",
      "No error, 0 is a number",
      "NotFoundException",
      "InternalServerErrorException"
    ],
    "correctIndex": 0,
    "explanation": "Min(1) fails for age 0, and ValidationPipe converts validation failures into BadRequestException with details about the failed constraints.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto",
      "pipes"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Which field is included in the response?\\n@Controller(\"users\")\\nexport class UsersController {\\n  @UseInterceptors(ClassSerializerInterceptor)\\n  @Get()\\n  me() { return Object.assign(new UserDto(), { id: 1, password: \"x\" }); }\\n}\\nclass UserDto { @Expose() id: number; @Exclude() password: string; }",
    "options": [
      "id and password",
      "password only",
      "Neither field",
      "id only"
    ],
    "correctIndex": 3,
    "explanation": "ClassSerializerInterceptor applies @Expose and @Exclude when serializing the returned instance, so id is included and password is removed.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "What does this Prisma call do?\\n@Injectable()\\nexport class TransferService {\\n  constructor(private prisma: PrismaService) {}\\n  run() {\\n    return this.prisma.$transaction([\\n      this.prisma.account.update({ where: { id: 1 }, data: { balance: { decrement: 10 } } }),\\n      this.prisma.account.update({ where: { id: 2 }, data: { balance: { increment: 10 } } })\\n    ]);\\n  }\\n}",
    "options": [
      "Runs only the first update",
      "Runs the updates in parallel outside a transaction",
      "Runs both updates atomically",
      "Creates two accounts"
    ],
    "correctIndex": 2,
    "explanation": "The array form of $transaction executes all operations in a single database transaction and rolls back if any fails.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "transactions",
      "prisma",
      "database"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Which class from @nestjs/passport is used to create a custom JWT or Local strategy?",
    "options": [
      "PassportModule",
      "AuthGuard",
      "PassportStrategy",
      "JwtService"
    ],
    "correctIndex": 2,
    "explanation": "PassportStrategy is a mixin that combines a passport strategy with Nest dependency injection. Subclasses implement validate() to return the authenticated user.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Which built-in guard from @nestjs/passport protects a route using a named Passport strategy?",
    "options": [
      "RolesGuard",
      "AuthGuard(\"jwt\")",
      "ThrottlerGuard",
      "CacheInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "AuthGuard(\"jwt\") returns a guard that delegates to the JWT passport strategy. Unauthenticated requests are rejected before the handler runs.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "In a JWT Passport strategy, what is the decoded payload typically used for?",
    "options": [
      "Generating a new token on every request",
      "Serializing the response body",
      "Registering a new route",
      "Looking up and returning the user that becomes req.user"
    ],
    "correctIndex": 3,
    "explanation": "The validate() method receives the decoded payload and returns a user object that Nest attaches to req.user. Guards and handlers can then read it.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "What is the usual way to restrict a route to specific roles in NestJS?",
    "options": [
      "Combining @Roles() metadata with a guard that reads it via Reflector",
      "Setting status codes in a pipe",
      "Checking roles inside main.ts",
      "Adding roles to the @Module exports array"
    ],
    "correctIndex": 0,
    "explanation": "A custom decorator stores required roles as metadata, and a guard compares that metadata with the current user roles. Reflector reads metadata set by decorators.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Which library is commonly recommended by the Nest docs for fine-grained authorization based on user abilities?",
    "options": [
      "Formidable",
      "Helmet",
      "CASL",
      "Multer"
    ],
    "correctIndex": 2,
    "explanation": "CASL defines abilities that describe what a user can do with a subject, and Nest integrates it with guards and decorators for fine-grained checks.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "What does a custom @Roles(\"admin\") decorator usually do internally?",
    "options": [
      "It creates a new database table",
      "It throws ForbiddenException immediately",
      "It registers a global middleware",
      "It sets metadata on the handler that a guard can read"
    ],
    "correctIndex": 3,
    "explanation": "Custom decorators built with SetMetadata attach key-value metadata to a class or method. A guard uses Reflector to read it and decide access.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "decorators"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Which decorator turns a class into a WebSocket gateway in NestJS?",
    "options": [
      "@Controller()",
      "@WebSocketGateway()",
      "@Socket()",
      "@SubscribeMessage()"
    ],
    "correctIndex": 1,
    "explanation": "@WebSocketGateway() marks a provider as a gateway so Nest can attach it to a socket server. Message handlers inside it use @SubscribeMessage().",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Which decorator binds a method to a specific incoming WebSocket event?",
    "options": [
      "@SubscribeMessage()",
      "@Get()",
      "@OnEvent()",
      "@MessagePattern()"
    ],
    "correctIndex": 0,
    "explanation": "@SubscribeMessage(\"event\") registers the method as the handler for that client event. Its return value is emitted back to the client.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "What does the @ConnectedSocket() parameter decorator inject into a message handler?",
    "options": [
      "The HTTP response object",
      "The parsed message body",
      "The socket instance for the current client",
      "The database connection"
    ],
    "correctIndex": 2,
    "explanation": "@ConnectedSocket() gives the handler the client socket, which supports emit() for pushing events directly to that client.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "How can @WebSocketGateway() share the same HTTP port as the Nest application?",
    "options": [
      "By passing port: 0",
      "By calling app.enableCors()",
      "By using @Global() on the gateway",
      "By omitting the port option so the default adapter attaches to the HTTP server"
    ],
    "correctIndex": 3,
    "explanation": "With no explicit port, the socket server attaches to the same HTTP server Nest listens on. Passing a port creates a separate standalone WebSocket server.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "In code-first GraphQL, which decorator defines an object type from a class?",
    "options": [
      "@Entity()",
      "@ObjectType()",
      "@Schema()",
      "@Resolver()"
    ],
    "correctIndex": 1,
    "explanation": "@ObjectType() registers a class as a GraphQL object type so its fields become part of the schema. Fields can be described with @Field().",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "What does the @Resolver() decorator do in NestJS GraphQL?",
    "options": [
      "Creates a REST controller",
      "Generates a Prisma client",
      "Marks a class as a GraphQL resolver that groups queries and mutations",
      "Configures the cache store"
    ],
    "correctIndex": 2,
    "explanation": "A resolver class contains @Query and @Mutation methods and is registered with the GraphQL schema builder through @Resolver().",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Which decorator defines a GraphQL mutation rather than a query?",
    "options": [
      "@Mutation()",
      "@Query()",
      "@ResolveField()",
      "@Args()"
    ],
    "correctIndex": 0,
    "explanation": "@Mutation() places an operation in the mutation root type, while @Query() places it in the query root. Subscriptions use @Subscription().",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Which decorator extracts GraphQL operation arguments into a handler parameter?",
    "options": [
      "@Param()",
      "@Body()",
      "@Headers()",
      "@Args()"
    ],
    "correctIndex": 3,
    "explanation": "@Args() binds the arguments passed to a GraphQL query or mutation to a method parameter, optionally with a DTO type.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "dto"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Which decorator schedules a method with a cron expression in NestJS?",
    "options": [
      "@Interval()",
      "@Timeout()",
      "@Cron()",
      "@Schedule()"
    ],
    "correctIndex": 2,
    "explanation": "@Cron() accepts a cron expression and runs the decorated method on that schedule. It requires ScheduleModule.forRoot() to be imported.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "What does @Interval(5000) do on a provider method?",
    "options": [
      "Runs the method once after 5 seconds",
      "Runs the method every 5 seconds repeatedly",
      "Pauses the method for 5 seconds",
      "Retries the method 5 times"
    ],
    "correctIndex": 1,
    "explanation": "@Interval(ms) invokes the method repeatedly at the given millisecond interval. @Timeout(ms) runs it only once after the delay.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "What must be imported to enable @Cron, @Interval, and @Timeout decorators?",
    "options": [
      "ScheduleModule.forRoot()",
      "BullModule.forRoot()",
      "TaskModule.register()",
      "CronModule.init()"
    ],
    "correctIndex": 0,
    "explanation": "ScheduleModule.forRoot() registers the scheduler that discovers decorated methods across the application. Missing it means scheduled methods never fire.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling",
      "modules"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Which package and module does Nest recommend for Redis-backed queues?",
    "options": [
      "@nestjs/cache and CacheModule",
      "@nestjs/schedule and ScheduleModule",
      "@nestjs/microservices and ClientsModule",
      "@nestjs/bull and BullModule"
    ],
    "correctIndex": 3,
    "explanation": "@nestjs/bull integrates Bull queue families with Nest providers and workers. Queues are registered with BullModule.registerQueue().",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Which decorator marks a provider method as a queue worker?",
    "options": [
      "@Cron()",
      "@Process()",
      "@SubscribeMessage()",
      "@MessagePattern()"
    ],
    "correctIndex": 1,
    "explanation": "@Process() on a method inside a queue consumer class registers it to process jobs from that queue. The job payload is injected into the method.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "What does calling queue.add(\"email\", { to: \"a@b.com\" }) do?",
    "options": [
      "Deletes the queue",
      "Runs the worker inline immediately",
      "Adds a job named email with the given payload",
      "Starts a new Redis server"
    ],
    "correctIndex": 2,
    "explanation": "add() enqueues a job with a name and data payload for a registered worker to process asynchronously. Bull stores it in Redis until a consumer picks it up.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "What does Test.createTestingModule() from @nestjs/testing return?",
    "options": [
      "A running HTTP server",
      "A TestingModuleBuilder used to compile an isolated module",
      "A supertest agent",
      "A compiled JavaScript bundle"
    ],
    "correctIndex": 1,
    "explanation": "Test.createTestingModule() starts a builder that lets you override providers before compile(). compile() returns a module you can inspect with get().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "In a Nest unit test, what does await module.compile() produce?",
    "options": [
      "A TestingModule instance exposing get()",
      "A list of failed assertions",
      "A fresh HTTP listening port",
      "A mock of every provider"
    ],
    "correctIndex": 0,
    "explanation": "compile() instantiates the testing module and its dependency graph. The resulting module provides get() to retrieve provider instances.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Why use overrideProvider() on a TestingModuleBuilder?",
    "options": [
      "To add a new route at runtime",
      "To change the HTTP port",
      "To delete a module from the graph",
      "To replace a real dependency with a mock or stub before compiling"
    ],
    "correctIndex": 3,
    "explanation": "overrideProvider() swaps the implementation Nest will instantiate for a token, which is how tests inject mocks for databases and external services.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Which library is commonly paired with app.getHttpServer() for Nest e2e tests?",
    "options": [
      "Jest only",
      "supertest",
      "Mocha",
      "TypeORM"
    ],
    "correctIndex": 1,
    "explanation": "supertest sends real HTTP requests to the Nest application through its underlying HTTP server, letting e2e tests exercise the full request pipeline.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Why call app.init() before making requests in an e2e test?",
    "options": [
      "It installs third-party middleware only",
      "It compiles TypeScript",
      "It bootstraps the application and runs lifecycle hooks without binding a port",
      "It clears the database"
    ],
    "correctIndex": 2,
    "explanation": "app.init() initializes the app so hooks such as onModuleInit run and routes are ready, while avoiding a real network listener. app.close() then tears it down.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Which CLI command scaffolds a new NestJS project?",
    "options": [
      "nest new project-name",
      "nest start project-name",
      "nest g module project-name",
      "nest build project-name"
    ],
    "correctIndex": 0,
    "explanation": "nest new creates a starter project with configuration and a root module. It optionally installs dependencies using the selected package manager.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "What does running nest g service cats do by default?",
    "options": [
      "Deletes the cats module",
      "Starts the application with debug enabled",
      "Generates a database migration",
      "Creates a CatsService and registers it in the CatsModule"
    ],
    "correctIndex": 3,
    "explanation": "The generate service schematic creates the provider file and updates the nearest module so the service is registered. A matching spec file is generated too.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "providers"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "What does nest start --watch do?",
    "options": [
      "Runs tests once and exits",
      "Rebuilds and restarts the app when source files change",
      "Disables all logging",
      "Generates OpenAPI documentation"
    ],
    "correctIndex": 1,
    "explanation": "Watch mode monitors source files and recompiles and restarts the server on changes. It relies on incremental TypeScript compilation.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "What does @ApiTags(\"users\") from @nestjs/swagger do?",
    "options": [
      "Creates a new database collection",
      "Validates the request body",
      "Groups controller operations under a tag in the OpenAPI document",
      "Adds a global guard"
    ],
    "correctIndex": 2,
    "explanation": "The Swagger decorators add metadata consumed when the OpenAPI document is built. Tags group related endpoints in generated documentation.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Which package generates OpenAPI documentation from Nest metadata?",
    "options": [
      "@nestjs/swagger",
      "@nestjs/docs",
      "@nestjs/openapi",
      "swagger-ui-express only"
    ],
    "correctIndex": 0,
    "explanation": "@nestjs/swagger provides the decorators and SwaggerModule used to build an OpenAPI document. SwaggerModule.setup() can then serve a UI for it.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "What is a DocumentBuilder used for in NestJS OpenAPI setup?",
    "options": [
      "Creating a validation pipe",
      "Registering WebSocket gateways",
      "Generating CLI schematics",
      "Defining metadata such as title, description, and version for the document"
    ],
    "correctIndex": 3,
    "explanation": "DocumentBuilder collects top-level document metadata and is passed to SwaggerModule.createDocument(). It does not create routes itself.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Which decorator registers a method as a microservice message handler?",
    "options": [
      "@Get()",
      "@MessagePattern()",
      "@EventPattern()",
      "@SubscribeMessage()"
    ],
    "correctIndex": 1,
    "explanation": "@MessagePattern() binds a request-response message pattern to a handler. @EventPattern() is used for event-based communication without a reply.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "What is a ClientProxy in NestJS microservices?",
    "options": [
      "A local HTTP controller",
      "A database repository",
      "An abstraction used to send messages to a microservice",
      "A WebSocket gateway adapter"
    ],
    "correctIndex": 2,
    "explanation": "A ClientProxy, obtained via ClientsModule or ClientProxyFactory, exposes send() for request-response and emit() for events over the chosen transport.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Which enum selects the transport for a Nest microservice client and server?",
    "options": [
      "Transport",
      "Protocol",
      "Pattern",
      "Adapter"
    ],
    "correctIndex": 0,
    "explanation": "The Transport enum from @nestjs/microservices includes TCP, REDIS, NATS, MQTT, AMQP, KAFKA, GRPC, and RMQ. The client and server must agree on it.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "What does ExecutionContext provide to guards and interceptors?",
    "options": [
      "Only the response object",
      "A database transaction handle",
      "The generated OpenAPI schema",
      "Details about the current execution such as class, handler, and context type"
    ],
    "correctIndex": 3,
    "explanation": "ExecutionContext extends ArgumentsHost and adds getClass() and getHandler(). It also offers switchToHttp(), switchToRpc(), and switchToWs().",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Which ExecutionContext method exposes RPC arguments in a microservice handler?",
    "options": [
      "switchToHttp()",
      "getArgs()",
      "switchToRpc()",
      "switchToWs()"
    ],
    "correctIndex": 2,
    "explanation": "switchToRpc() returns an RpcArgumentsHost whose getArgs() returns the data and context for the current microservice message.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "microservices"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Which method gives access to the client and data of a WebSocket message in a guard?",
    "options": [
      "switchToWs()",
      "switchToHttp()",
      "switchToRpc()",
      "getClass()"
    ],
    "correctIndex": 0,
    "explanation": "switchToWs() returns a WsArgumentsHost with getClient() and getData(). Guards work across contexts, so the correct switch method depends on the transport.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "websockets"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Which code registers an exception filter for the entire application?",
    "options": [
      "app.useGlobalFilters(new HttpExceptionFilter())",
      "app.useGlobalPipes(new HttpExceptionFilter())",
      "app.enableGlobalFilters()",
      "@UseGlobalFilters() on main.ts"
    ],
    "correctIndex": 0,
    "explanation": "useGlobalFilters() applies a filter instance to every route. It can also be done with the APP_FILTER token in a module for dependency injection.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "What is the APP_FILTER token used for?",
    "options": [
      "Starting a second HTTP server",
      "Binding a filter to one route only",
      "Registering a filter globally through a provider with dependency injection",
      "Defining a new HTTP status code"
    ],
    "correctIndex": 2,
    "explanation": "Providing a provider with provide set to APP_FILTER and useClass set to MyFilter registers the filter application-wide while allowing constructor injection.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "When several exception filters could handle an error, which one runs?",
    "options": [
      "The one registered last always wins",
      "The most specific one matching the exception, from method level up to global",
      "All of them run simultaneously",
      "Global filters always run first"
    ],
    "correctIndex": 1,
    "explanation": "Nest checks method-level, controller-level, and then global filters, selecting the first whose @Catch() metadata matches the exception type.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "How can a module make an imported module available to its consumers?",
    "options": [
      "By setting @Global() on the provider",
      "By calling useGlobalFilters()",
      "By importing it twice",
      "By listing the imported module in its exports array"
    ],
    "correctIndex": 3,
    "explanation": "A module can re-export modules it imports, so consumers that import the wrapper gain access to the exported providers of the inner module.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Which decorator changes the default 201 status code of a POST handler?",
    "options": [
      "@Status()",
      "@HttpCode()",
      "@Code()",
      "@Res()"
    ],
    "correctIndex": 1,
    "explanation": "@HttpCode(200) overrides the default success status for a route. It only affects successful responses, not errors.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Which provider syntax builds a dependency using a factory function?",
    "options": [
      "useFactory: () => value",
      "useValue: value",
      "useClass: SomeClass",
      "inject: []"
    ],
    "correctIndex": 0,
    "explanation": "useFactory creates a provider from a function result, with optional inject tokens listed in the inject array for dependencies.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "What is the @Inject() decorator used for in constructor parameters?",
    "options": [
      "Creating a new HTTP route",
      "Validating a DTO field",
      "Injecting a provider by an explicit token such as a string or symbol",
      "Starting a cron job"
    ],
    "correctIndex": 2,
    "explanation": "Nest normally infers the token from TypeScript type metadata. @Inject(TOKEN) supplies the token explicitly for custom providers.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Which lifecycle hook runs once after all modules have been initialized?",
    "options": [
      "onApplicationBootstrap",
      "onModuleInit",
      "onModuleDestroy",
      "beforeApplicationShutdown"
    ],
    "correctIndex": 1,
    "explanation": "onModuleInit is called after the host module and its dependencies are resolved. onApplicationBootstrap runs later, after all modules have bootstrapped.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "In middleware configuration, what does forRoutes(\"cats\") specify?",
    "options": [
      "The provider that receives the request",
      "The HTTP status code to return",
      "The module to import",
      "The routes to which the middleware applies"
    ],
    "correctIndex": 3,
    "explanation": "MiddlewareConsumer.apply() defines the middleware and forRoutes() selects the controllers or paths it should run for.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Which ValidationPipe option automatically converts incoming values to the declared DTO type?",
    "options": [
      "transform: true",
      "whitelist: true",
      "skipMissingProperties: true",
      "forbidNonWhitelisted: true"
    ],
    "correctIndex": 0,
    "explanation": "With transform enabled, class-transformer converts plain request objects into instances of the DTO class, so route param strings can become numbers.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "What does the built-in TimeoutInterceptor do?",
    "options": [
      "Retries a failed request",
      "Caches responses for a fixed time",
      "Throws RequestTimeoutException if the handler takes longer than the configured time",
      "Logs every request header"
    ],
    "correctIndex": 2,
    "explanation": "TimeoutInterceptor races the handler Observable against a timer and errors with RequestTimeoutException when the deadline passes.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "What does ConfigModule.forRoot() load by default?",
    "options": [
      "Only process.argv arguments",
      "The .env file and environment variables into ConfigService",
      "A JSON schema for validation",
      "All database migrations"
    ],
    "correctIndex": 1,
    "explanation": "forRoot() loads .env into process.env and configures ConfigService, which reads values with get(). It can also validate the loaded config.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Which module provides caching in NestJS?",
    "options": [
      "MemoryModule",
      "StoreModule",
      "CachingModule",
      "CacheModule"
    ],
    "correctIndex": 3,
    "explanation": "CacheModule.register() configures the cache manager, and CACHE_MANAGER can be injected to call get() and set().",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "What happens to a request without an Authorization header?\\n@Injectable()\\nexport class JwtGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    return !!ctx.switchToHttp().getRequest().headers.authorization;\\n  }\\n}\\n@UseGuards(JwtGuard)\\n@Get()\\nme() { return \"secret\"; }",
    "options": [
      "The handler runs and returns \"secret\"",
      "Nest rejects the request with ForbiddenException (403)",
      "The request hangs indefinitely",
      "The guard is silently ignored"
    ],
    "correctIndex": 1,
    "explanation": "canActivate() returns false when the header is missing, so Nest throws ForbiddenException before invoking the handler.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards",
      "execution-context"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "What does Nest attach to the request after this strategy succeeds?\\n@Injectable()\\nexport class JwtStrategy extends PassportStrategy(Strategy) {\\n  constructor() { super({ secretOrKey: \"key\" }); }\\n  validate(payload: any) { return { id: payload.sub, name: payload.name }; }\\n}",
    "options": [
      "The raw token string as req.user",
      "An empty object as req.user",
      "The decoded payload as req.headers",
      "The object returned by validate() as req.user"
    ],
    "correctIndex": 3,
    "explanation": "Passport strategies attach the value returned from validate() to req.user. Controllers can then read it with a @Request() parameter.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Which role is allowed to call this route?\\nconst ROLES = Reflector.createKey(\"roles\");\\n@SetMetadata(ROLES, [\"admin\"])\\n@UseGuards(RolesGuard)\\n@Get()\\nadminOnly() { return \"ok\"; }\\n// guard reads Reflector.get(ROLES) and compares user roles",
    "options": [
      "Only users with the admin role",
      "Any authenticated user",
      "Only anonymous users",
      "Every user except admins"
    ],
    "correctIndex": 0,
    "explanation": "The metadata declares admin as the required role, and the guard denies access unless the current user has it.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "decorators",
      "guards"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "What response does this guard produce for a non-admin user?\\n@Injectable()\\nclass RolesGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    const user = ctx.switchToHttp().getRequest().user;\\n    if (user.role !== \"admin\") throw new ForbiddenException();\\n    return true;\\n  }\\n}",
    "options": [
      "200 with an ok body",
      "401 Unauthorized",
      "403 Forbidden",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "Throwing ForbiddenException from a guard short-circuits the request with HTTP 403. The route handler is never called.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "What does the client receive after sending a \"chat\" message?\\n@WebSocketGateway()\\nexport class ChatGateway {\\n  @SubscribeMessage(\"chat\")\\n  handle(@MessageBody() text: string): WsResponse<string> {\\n    return { event: \"chatReply\", data: text.toUpperCase() };\\n  }\\n}",
    "options": [
      "An event named chat with lowercased text",
      "An event named chatReply with uppercased text",
      "No response at all",
      "An HTTP response body"
    ],
    "correctIndex": 1,
    "explanation": "Returning a WsResponse tells Nest to emit the specified event name with the transformed data back to the client.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Which client gets the message in this handler?\\n@SubscribeMessage(\"ping\")\\nhandle(@ConnectedSocket() client: Socket, @MessageBody() data: string) {\\n  client.emit(\"pong\", data);\\n  return data;\\n}",
    "options": [
      "Every connected client",
      "Only the server itself",
      "No client, because emit is invalid in a handler",
      "Only the client that sent ping"
    ],
    "correctIndex": 3,
    "explanation": "@ConnectedSocket() injects the socket of the current connection, so emit() targets only that client. Returning data also emits a response event.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "What type does this GraphQL query return for id 1?\\n@Resolver(() => User)\\nexport class UsersResolver {\\n  @Query(() => User)\\n  user(@Args(\"id\", { type: () => Int }) id: number) {\\n    return { id, name: \"Ann\" };\\n  }\\n}",
    "options": [
      "A User object with id 1 and name Ann",
      "A list of users",
      "An Int scalar",
      "Null because no arguments were supplied"
    ],
    "correctIndex": 0,
    "explanation": "@Query(() => User) declares the return type, and @Args() binds the id argument. The resolver returns a plain object shaped like User.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Which GraphQL operation does this method expose?\\n@Resolver()\\nexport class CatsResolver {\\n  @Mutation(() => String)\\n  createCat(@Args(\"name\") name: string) {\\n    return \"Created \" + name;\\n  }\\n}",
    "options": [
      "A query named createCat",
      "A subscription named createCat",
      "A mutation named createCat returning a String",
      "A REST POST route"
    ],
    "correctIndex": 2,
    "explanation": "@Mutation() places the method in the mutation root with the given return type. The method name becomes the field name in the schema.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "When does this method run?\\n@Injectable()\\nexport class ReportsService {\\n  @Cron(\"0 9 * * 1\")\\n  weekly() {\\n    console.log(\"report\");\\n  }\\n}",
    "options": [
      "Every day at 9:00",
      "Every Monday at 09:00",
      "Every hour on the hour",
      "Once at 9:00 on the first of the month"
    ],
    "correctIndex": 1,
    "explanation": "The cron expression 0 9 * * 1 means minute 0, hour 9, any day of month, any month, weekday Monday. ScheduleModule.forRoot() must be imported.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "How often does cleanup run?\\n@Injectable()\\nexport class CleanupService {\\n  @Interval(2000)\\n  cleanup() {\\n    console.log(\"tick\");\\n  }\\n}",
    "options": [
      "Once after 2 seconds",
      "Every 2 minutes",
      "Only when a request arrives",
      "Every 2 seconds"
    ],
    "correctIndex": 3,
    "explanation": "@Interval(2000) registers a repeating task with a two-second period, starting after the application has initialized.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "What handles jobs added to the \"email\" queue?\\n@Processor(\"email\")\\nexport class EmailConsumer {\\n  @Process(\"welcome\")\\n  async send(job: Job<{ to: string }>) {\\n    return job.data.to;\\n  }\\n}",
    "options": [
      "The send method for jobs named welcome on the email queue",
      "Any @Process method in the application",
      "The @Processor decorator itself",
      "Only jobs named email"
    ],
    "correctIndex": 0,
    "explanation": "@Processor(\"email\") binds the class to that queue and @Process(\"welcome\") selects the job name handled by send().",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "What is the effect of this call?\\n@Injectable()\\nexport class Mailer {\\n  constructor(@InjectQueue(\"email\") private queue: Queue) {}\\n  send(to: string) {\\n    return this.queue.add(\"welcome\", { to });\\n  }\\n}",
    "options": [
      "It sends an email immediately and blocks",
      "It deletes all jobs in the queue",
      "It enqueues a welcome job with the to payload",
      "It registers a new processor"
    ],
    "correctIndex": 2,
    "explanation": "InjectQueue provides a client handle, and add() pushes a named job with data onto the queue for asynchronous processing.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Which service does the compiled test module inject into UsersService?\\nconst module = await Test.createTestingModule({\\n  providers: [UsersService, { provide: DB, useValue: realDb }]\\n}).overrideProvider(DB).useValue(fakeDb).compile();",
    "options": [
      "realDb",
      "fakeDb",
      "Undefined, because DB is not a class",
      "A new instance of DB"
    ],
    "correctIndex": 1,
    "explanation": "overrideProvider() replaces the original provider definition before compilation, so the fake database is injected into UsersService.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "dependency-injection"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "What does module.get(UsersService) return?\\nconst module = await Test.createTestingModule({\\n  providers: [UsersService]\\n}).compile();\\nconst service = module.get(UsersService);",
    "options": [
      "A promise that never resolves",
      "The class constructor itself",
      "The testing module builder",
      "The instantiated UsersService instance"
    ],
    "correctIndex": 3,
    "explanation": "get() retrieves a provider instance from the compiled testing module after its dependency graph has been instantiated.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "What does this e2e test assert?\\nconst app = moduleFixture.createNestApplication();\\nawait app.init();\\nawait request(app.getHttpServer()).get(\"/cats\").expect(200);\\nawait app.close();",
    "options": [
      "That GET /cats responds with status 200",
      "That POST /cats returns 201",
      "That the app listens on port 3000",
      "That the database is empty"
    ],
    "correctIndex": 0,
    "explanation": "supertest sends GET /cats to the Nest HTTP server and expects a 200 response. app.init() prepares the app without binding a port.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Why call app.close() at the end of an e2e test?\\nawait request(app.getHttpServer()).get(\"/health\").expect(200);\\nawait app.close();",
    "options": [
      "To delete all test files",
      "To restart the application",
      "To run shutdown hooks and release resources",
      "To clear the HTTP cache"
    ],
    "correctIndex": 2,
    "explanation": "close() triggers onModuleDestroy and beforeApplicationShutdown hooks and releases open handles such as database connections and timers.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Which CLI schematic created this file?\\nimport { Injectable } from \"@nestjs/common\";\\nexport class CatsService {\\n  findAll() { return [\"cat\"]; }\\n}",
    "options": [
      "nest g module cats",
      "nest g service cats",
      "nest g controller cats",
      "nest new cats"
    ],
    "correctIndex": 1,
    "explanation": "The service schematic generates an @Injectable class with a matching spec file and registers it in the module. Other schematics produce different templates.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "providers"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Which command generates a CRUD controller, service, DTOs, and module together?\\n@Controller(\"cats\")\\nexport class CatsController {\\n  constructor(private readonly catsService: CatsService) {}\\n}",
    "options": [
      "nest g controller cats --crud",
      "nest g service cats --full",
      "nest build cats",
      "nest g resource cats"
    ],
    "correctIndex": 3,
    "explanation": "nest g resource scaffolds a complete REST resource with controller, service, DTOs, entity, and module, with options for GraphQL or microservices.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "What metadata does this DTO add to the OpenAPI document?\\nclass CreateUserDto {\\n  @ApiProperty({ example: \"a@b.com\" })\\n  email: string;\\n}\\n@Post()\\ncreate(@Body() dto: CreateUserDto) {}",
    "options": [
      "An email property with an example on the request schema",
      "A route parameter named email",
      "A validation rule rejecting invalid emails",
      "A new global tag"
    ],
    "correctIndex": 0,
    "explanation": "@ApiProperty() describes a DTO field in the generated schema, including type and example. It does not perform runtime validation.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "dto"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "What does SwaggerModule.setup(\"api\", app, document) do?\\nconst doc = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle(\"API\").build());\\nSwaggerModule.setup(\"api\", app, doc);",
    "options": [
      "Registers a validation pipe",
      "Creates a new microservice",
      "Serves the Swagger UI and JSON document at /api",
      "Changes the app port"
    ],
    "correctIndex": 2,
    "explanation": "setup() mounts the Swagger UI at the given path and exposes the OpenAPI JSON document there. createDocument() builds the document from app metadata.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "What pattern does this microservice handler accept?\\n@Controller()\\nexport class MathController {\\n  @MessagePattern(\"sum\")\\n  sum(@Payload() data: number[]) {\\n    return data.reduce((a, b) => a + b, 0);\\n  }\\n}",
    "options": [
      "HTTP GET /sum",
      "\"sum\" messages with an array payload",
      "WebSocket event \"sum\"",
      "Cron schedule named sum"
    ],
    "correctIndex": 1,
    "explanation": "@MessagePattern() matches messages with the pattern \"sum\" and @Payload() injects the transmitted data. The return value is sent back as the reply.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "What does client.send(\"sum\", [1, 2, 3]) return?\\n@Injectable()\\nexport class Gateway {\\n  constructor(@Inject(\"MATH\") private client: ClientProxy) {}\\n  total() {\\n    return this.client.send(\"sum\", [1, 2, 3]);\\n  }\\n}",
    "options": [
      "The number 6 immediately",
      "A Promise of undefined",
      "A new microservice instance",
      "An Observable that emits the handler reply"
    ],
    "correctIndex": 3,
    "explanation": "send() returns an Observable for request-response messaging. Subscribing to it delivers the reply produced by the matching message handler.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Which property does this guard check?\\n@Injectable()\\nclass HeaderGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    const req = ctx.switchToHttp().getRequest();\\n    return req.headers[\"x-api-key\"] === \"secret\";\\n  }\\n}",
    "options": [
      "The x-api-key request header",
      "The response status code",
      "The controller class name",
      "The WebSocket client id"
    ],
    "correctIndex": 0,
    "explanation": "switchToHttp().getRequest() gives access to headers, so the guard allows the request only when the header matches the expected value.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "What does ctx.getHandler() return in an interceptor?\\n@Injectable()\\nclass LogInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    console.log(ctx.getClass().name, ctx.getHandler().name);\\n    return next.handle();\\n  }\\n}",
    "options": [
      "The HTTP request object",
      "A Reflector instance",
      "The controller method reference",
      "The returned Observable"
    ],
    "correctIndex": 2,
    "explanation": "getHandler() returns the route handler function and getClass() returns the controller class, which is useful for metadata-based logic.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "interceptors"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "How is this filter made global?\\n@Catch(HttpException)\\nclass HttpFilter implements ExceptionFilter {\\n  catch(ex: HttpException, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(ex.getStatus()).send();\\n  }\\n}\\n@Module({ providers: [{ provide: APP_FILTER, useClass: HttpFilter }] })",
    "options": [
      "By adding @UseFilters(HttpFilter) to main.ts",
      "The APP_FILTER provider already registers it application-wide",
      "By calling app.useGlobalPipes()",
      "It is global automatically because @Catch is present"
    ],
    "correctIndex": 1,
    "explanation": "APP_FILTER registers the filter for the whole app while still allowing Nest to inject its dependencies. @Catch alone only declares which exceptions it handles.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Which exceptions does this filter handle?\\n@Catch()\\nclass AllFilter implements ExceptionFilter {\\n  catch(exception: unknown, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(500).send(\"error\");\\n  }\\n}",
    "options": [
      "Only HttpException",
      "Only Error instances",
      "Nothing until a status is passed",
      "Every thrown exception"
    ],
    "correctIndex": 3,
    "explanation": "An empty @Catch() matches all exception types, which makes this a catch-all filter. Specific classes can be passed to narrow the match.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "What does this configuration module provide?\\n@Module({})\\nexport class ConfigModule {\\n  static forRoot(name: string): DynamicModule {\\n    return { module: ConfigModule, providers: [{ provide: \"NAME\", useValue: name }], exports: [\"NAME\"] };\\n  }\\n}",
    "options": [
      "Providers created at registration time and exported to importers",
      "A singleton instance of ConfigModule",
      "A new global filter",
      "An HTTP route for configuration"
    ],
    "correctIndex": 0,
    "explanation": "A dynamic module returns a DynamicModule object whose providers and exports are computed from the arguments passed to forRoot().",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "dependency-injection"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Which value is injected as CONNECTION?\\n@Module({\\n  providers: [\\n    { provide: \"CONFIG\", useValue: { url: \"db\" } },\\n    { provide: \"CONNECTION\", inject: [\"CONFIG\"], useFactory: (c) => c.url }\\n  ]\\n})",
    "options": [
      "An instance of CONFIG",
      "undefined",
      "The string \"db\"",
      "The module class"
    ],
    "correctIndex": 2,
    "explanation": "useFactory receives the injected CONFIG value and returns its url property, so the CONNECTION token resolves to the string \"db\".",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "What happens when this service has no CACHE token?\\n@Injectable()\\nexport class Service {\\n  constructor(@Optional() @Inject(\"CACHE\") private cache: any) {}\\n  read() { return this.cache ? this.cache.get(\"k\") : null; }\\n}",
    "options": [
      "The module fails to compile",
      "Nest injects undefined and read() returns null",
      "A default cache is created automatically",
      "The constructor throws TypeError"
    ],
    "correctIndex": 1,
    "explanation": "@Optional() tells Nest not to throw when a dependency is missing, so the parameter is undefined and the guard clause returns null.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "When does this hook run?\\n@Injectable()\\nexport class DbService implements OnApplicationShutdown {\\n  onApplicationShutdown(signal?: string) {\\n    console.log(\"closing\", signal);\\n  }\\n}",
    "options": [
      "Right after onModuleInit",
      "Before each request",
      "When a pipe throws an error",
      "When the application is shutting down"
    ],
    "correctIndex": 3,
    "explanation": "OnApplicationShutdown is invoked during app.close() or a termination signal, after onModuleDestroy and beforeApplicationShutdown hooks.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "What is the type of id in this handler for GET /cats/abc?\\n@Get(\":id\")\\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\\n  return typeof id;\\n}",
    "options": [
      "The handler is not called because a 400 error is thrown",
      "\"number\"",
      "\"string\"",
      "\"undefined\""
    ],
    "correctIndex": 0,
    "explanation": "ParseIntPipe attempts conversion and throws BadRequestException for \"abc\", so the handler never executes and the client gets a 400.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "What does the handler receive for a body of { name: \"Ann\", role: \"admin\" }?\\nclass Dto { @IsString() name: string; }\\n@Post()\\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: Dto) {\\n  return dto;\\n}",
    "options": [
      "Both name and role",
      "Only role",
      "Only name",
      "An empty object"
    ],
    "correctIndex": 2,
    "explanation": "Whitelist strips properties without validation decorators, so role is removed and the handler receives an object containing only name.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto",
      "pipes"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Which fields appear in the response?\\nclass UserDto {\\n  @Exclude() password: string;\\n  @Expose() name: string;\\n}\\n@UseInterceptors(ClassSerializerInterceptor)\\n@Get()\\nme() { return Object.assign(new UserDto(), { password: \"x\", name: \"Ann\" }); }",
    "options": [
      "name and password",
      "name only",
      "password only",
      "Neither field"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor applies class-transformer metadata: password is excluded and name is exposed in the serialized response.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "What status does this filter send for NotFoundException?\\n@Catch(HttpException)\\nclass Filter implements ExceptionFilter {\\n  catch(ex: HttpException, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(ex.getStatus()).send(\"missing\");\\n  }\\n}",
    "options": [
      "200",
      "400",
      "500",
      "404"
    ],
    "correctIndex": 3,
    "explanation": "NotFoundException carries status 404 and getStatus() returns it, so the filter responds with 404 and the body \"missing\".",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters",
      "global-filters"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "What is the response body?\\n@Injectable()\\nclass Wrap implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    return next.handle().pipe(map(data => ({ data, ok: true })));\\n  }\\n}\\n@UseInterceptors(Wrap)\\n@Get()\\nlist() { return [1, 2]; }",
    "options": [
      "{ data: [1, 2], ok: true }",
      "[1, 2]",
      "{ ok: true }",
      "An empty body"
    ],
    "correctIndex": 0,
    "explanation": "The interceptor maps the handler result and wraps it, so the client receives an object with the array in data and ok set to true.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "What is returned to a client without a token?\\n@Injectable()\\nclass TokenGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    return !!ctx.switchToHttp().getRequest().headers.token;\\n  }\\n}\\n@UseGuards(TokenGuard)\\n@Get()\\nsecret() { return \"ok\"; }",
    "options": [
      "200 with \"ok\"",
      "404 Not Found",
      "403 Forbidden",
      "An empty 200 response"
    ],
    "correctIndex": 2,
    "explanation": "A false return value makes Nest throw ForbiddenException, so the handler never runs and the client gets a 403 response.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "execution-context"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Which routes does this middleware run for?\\nexport class AppModule implements NestModule {\\n  configure(c: MiddlewareConsumer) {\\n    c.apply(Logger).forRoutes({ path: \"cats\", method: RequestMethod.GET });\\n  }\\n}",
    "options": [
      "All routes",
      "Only POST /cats",
      "Only GET /cats",
      "No routes"
    ],
    "correctIndex": 2,
    "explanation": "Passing a route object with path and method limits the middleware to that specific HTTP method and path combination.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "What does this handler return for GET /items/12?\\n@Controller(\"items\")\\nexport class ItemsController {\\n  @Get(\":id\")\\n  get(@Param(\"id\", ParseIntPipe) id: number) {\\n    return id + 1;\\n  }\\n}",
    "options": [
      "\"121\"",
      "12",
      "NaN",
      "13"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe converts the route string \"12\" into the number 12, so adding 1 returns the number 13.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "request-objects",
      "pipes"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Which decorator reads the raw Express request?\\n@Get()\\nread(@Req() req: Request, @Res() res: Response) {\\n  res.status(200).json({ agent: req.headers[\"user-agent\"] });\\n}",
    "options": [
      "@Request() or @Req()",
      "@Body()",
      "@Query()",
      "@Session()"
    ],
    "correctIndex": 0,
    "explanation": "@Req() is an alias of @Request() and injects the platform request object, while @Res() gives full control over the response.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "What does the @User() parameter resolve to?\\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\\n  const req = ctx.switchToHttp().getRequest();\\n  return data ? req.user[data] : req.user;\\n});\\n@Get()\\nme(@User(\"name\") name: string) { return name; }",
    "options": [
      "The entire request object",
      "The response object",
      "The name property of req.user",
      "A new user instance"
    ],
    "correctIndex": 2,
    "explanation": "The factory receives data passed to the decorator and the execution context, so @User(\"name\") returns req.user.name.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "What does this bootstrap code do?\\nconst app = await NestFactory.create(AppModule);\\napp.enableCors();\\nawait app.listen(3000);",
    "options": [
      "Creates an application context without HTTP",
      "Creates an HTTP application, enables CORS, and listens on port 3000",
      "Generates a new module",
      "Runs unit tests"
    ],
    "correctIndex": 1,
    "explanation": "NestFactory.create() builds the application from the root module, enableCors() configures CORS headers, and listen() starts the HTTP server.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "modules"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Which messages are emitted by default?\\nconst logger = new Logger(\"MyService\");\\nlogger.log(\"started\");\\nlogger.debug(\"details\");\\nlogger.error(\"failed\");",
    "options": [
      "Only error",
      "Only log and error",
      "Nothing in production",
      "log, debug, and error"
    ],
    "correctIndex": 3,
    "explanation": "The default logger levels include log, error, warn, debug, and verbose, so all three calls produce output unless levels are restricted.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "What does get<string>(\"PORT\", \"3000\") return when PORT is unset?\\n@Injectable()\\nexport class AppService {\\n  constructor(private config: ConfigService) {}\\n  port() { return this.config.get<string>(\"PORT\", \"3000\"); }\\n}",
    "options": [
      "The string \"3000\"",
      "undefined",
      "An error is thrown",
      "The number 3000"
    ],
    "correctIndex": 0,
    "explanation": "ConfigService.get() returns the provided default value when the key is missing, and the generic type does not coerce the string.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "What does this code do after a cache miss?\\nconstructor(@Inject(CACHE_MANAGER) private cache: Cache) {}\\nasync get() {\\n  const hit = await this.cache.get(\"key\");\\n  if (!hit) await this.cache.set(\"key\", \"value\", 1000);\\n  return hit || \"value\";\\n}",
    "options": [
      "Throws on a miss",
      "Deletes the key",
      "Stores \"value\" with a 1000-unit TTL and returns it",
      "Returns undefined"
    ],
    "correctIndex": 2,
    "explanation": "On a miss, set() stores the value with the given TTL and the method returns the fallback value. get() otherwise returns the cached value.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Which repository is injected here?\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\\n  all() { return this.repo.find(); }\\n}",
    "options": [
      "A Mongoose model",
      "The TypeORM repository for the Cat entity",
      "A Prisma client",
      "A raw database connection"
    ],
    "correctIndex": 1,
    "explanation": "@InjectRepository() resolves the TypeORM Repository token registered by TypeOrmModule.forFeature() for the given entity.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "What does this Prisma call return?\\n@Injectable()\\nexport class UsersService {\\n  constructor(private prisma: PrismaService) {}\\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\\n}",
    "options": [
      "All users including inactive ones",
      "A single user",
      "Raw SQL string",
      "Only active users"
    ],
    "correctIndex": 3,
    "explanation": "findMany() returns matching records, and the where filter restricts the result to users whose active field is true.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Which model is injected into this service?\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectModel(Cat.name) private model: Model<Cat>) {}\\n  all() { return this.model.find().exec(); }\\n}",
    "options": [
      "The Mongoose model registered for Cat",
      "A TypeORM repository",
      "A Sequelize instance",
      "A Prisma delegate"
    ],
    "correctIndex": 0,
    "explanation": "@InjectModel(Cat.name) resolves the Mongoose model token created by MongooseModule.forFeature(), allowing document queries.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "What happens if the second operation fails?\\nawait this.dataSource.transaction(async (manager) => {\\n  await manager.save(account1);\\n  await manager.save(account2);\\n});",
    "options": [
      "Only the first save is kept",
      "Both saves are committed",
      "Both saves are rolled back",
      "The error is ignored"
    ],
    "correctIndex": 2,
    "explanation": "A callback transaction rolls back all changes when it rejects, so a failure in the second save undoes the first as well.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "typeorm",
      "database"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "What does this repository call do?\\nasync create() {\\n  const cat = this.repo.create({ name: \"Milo\" });\\n  return this.repo.save(cat);\\n}",
    "options": [
      "Only builds an in-memory entity",
      "Persists a new Cat row and returns it",
      "Deletes existing cats",
      "Starts a transaction manually"
    ],
    "correctIndex": 1,
    "explanation": "create() builds an entity instance and save() persists it, inserting a new row because the entity has no primary key yet.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "database",
      "typeorm"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "What is the effect of this bootstrap code?\\nconst app = await NestFactory.create(AppModule);\\napp.setGlobalPrefix(\"api\");\\nawait app.listen(3000);",
    "options": [
      "Routes are served on port 3000 without a prefix",
      "The application runs tests instead",
      "Only global filters are registered",
      "Routes are served under /api on port 3000"
    ],
    "correctIndex": 3,
    "explanation": "setGlobalPrefix() prepends /api to every route path, and listen() starts the HTTP server on port 3000.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "routing"
    ]
  }
];
