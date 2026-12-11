// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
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
    "question": "What does this code register?\n\n```\n@Module({\n  controllers: [AppController],\n  providers: [AppService]\n})\nexport class AppModule {}\n```",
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
    "question": "Which HTTP request does findOne handle?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get(\":id\")\n  findOne() { return \"one\"; }\n}\n```",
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
    "question": "What happens for GET /files/any/path?\n\n```\n@Controller(\"files\")\nexport class FilesController {\n  @Get(\"*\")\n  wildcard() { return \"fallback\"; }\n}\n```",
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
    "question": "What can other providers in this module inject?\n\n```\n@Module({\n  providers: [{ provide: \"CONFIG\", useValue: { debug: true } }]\n})\nexport class AppModule {}\n```",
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
    "question": "What must be true for this service to be constructed?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(private readonly repo: CatRepository) {}\n}\n```",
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
    "question": "What does a controller receive when it calls add(2, 3) on an injected CalcService?\n\n```\n@Injectable()\nexport class CalcService {\n  add(a: number, b: number) { return a + b; }\n}\n```",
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
    "question": "What is the effect of this bootstrap code?\n\n```\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  await app.listen(3000);\n}\nbootstrap();\n```",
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
    "question": "When is ready logged by this service?\n\n```\n@Injectable()\nexport class CacheService implements OnModuleInit {\n  onModuleInit() { console.log(\"ready\"); }\n}\n```",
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
    "question": "What happens when this middleware is applied to a route?\n\n```\nexport function logger(req: Request, res: Response, next: NextFunction) {\n  console.log(req.method);\n  next();\n}\n```",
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
    "question": "What is returned for GET /items/42?\n\n```\n@Get(\":id\")\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\n  return typeof id;\n}\n```",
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
    "question": "What happens to requests protected by this guard?\n\n```\n@Injectable()\nexport class AuthGuard implements CanActivate {\n  canActivate() { return false; }\n}\n```",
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
    "question": "What does @User() provide to a handler?\n\n```\nexport const User = createParamDecorator(\n  (_data: unknown, ctx: ExecutionContext) => {\n    const req = ctx.switchToHttp().getRequest();\n    return req.user;\n  }\n);\n```",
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
    "question": "What does read return for a request with Host: example.com?\n\n```\n@Get(\"headers\")\nread(@Headers(\"host\") host: string) {\n  return host;\n}\n```",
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
    "question": "With a global ValidationPipe active, what happens when email is invalid?\n\n```\nexport class CreateUserDto {\n  @IsEmail()\n  email: string;\n}\n```",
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
    "question": "What does this pipe option do?\n\n```\napp.useGlobalPipes(new ValidationPipe({ whitelist: true }));\n```",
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
    "question": "With ClassSerializerInterceptor enabled, what is serialized?\n\n```\nexport class UserDto {\n  @Exclude()\n  password: string;\n  @Expose()\n  name: string;\n}\n```",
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
    "question": "What status code does Nest send by default?\n\n```\n@Get()\nfind() {\n  throw new NotFoundException(\"missing\");\n}\n```",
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
    "question": "What effect does this interceptor have on the response?\n\n```\nexport class TimingInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(tap((v) => v));\n  }\n}\n```",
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
    "question": "What does this module configuration do?\n\n```\n@Module({\n  imports: [TypeOrmModule.forRoot({ type: \"sqlite\", database: \"db.sqlite\", autoLoadEntities: true })]\n})\nexport class AppModule {}\n```",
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
    "question": "Which provider registration is required for this constructor to resolve?\n\n```\n@Injectable()\nexport class UserService {\n  constructor(@InjectRepository(User) private repo: Repository<User>) {}\n}\n```",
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
    "question": "What does this service do at startup?\n\n```\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleInit {\n  async onModuleInit() { await this.$connect(); }\n}\n```",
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
    "question": "What does the injected model allow the service to do?\n\n```\nconstructor(@InjectModel(Cat.name) private model: Model<Cat>) {}\n```",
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
    "question": "What is the most likely type of user?\n\n```\nconst user = await this.repo.findOne({ where: { id: 1 } });\n```",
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
    "question": "What happens if the second save throws?\n\n```\nawait this.dataSource.manager.transaction(async (manager) => {\n  await manager.save(a);\n  await manager.save(b);\n});\n```",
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
    "question": "What does value contain when the key is absent?\n\n```\nconst value = await this.cacheManager.get(\"key\");\n```",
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
    "question": "Where does ConfigService usually read PORT from?\n\n```\nconstructor(private config: ConfigService) {}\ngetPort() { return this.config.get<string>(\"PORT\"); }\n```",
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
    "question": "What is included in the default log output?\n\n```\nprivate readonly logger = new Logger(CatsService.name);\nthis.logger.log(\"created\");\n```",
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
    "question": "In a Passport JWT strategy, where is the returned object placed?\n\n```\nasync validate(payload: any) {\n  return { userId: payload.sub, username: payload.username };\n}\n```",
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
    "question": "What does returning true mean here?\n\n```\nconst roles = this.reflector.get<string[]>(\"roles\", context.getHandler());\nif (!roles) return true;\n```",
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
    "question": "What happens when a client emits chat with hello?\n\n```\n@SubscribeMessage(\"chat\")\nhandleMessage(@MessageBody() data: string) {\n  return data;\n}\n```",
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
    "question": "What does this resolver define?\n\n```\n@Resolver(() => Cat)\nexport class CatsResolver {\n  @Query(() => [Cat])\n  cats() { return []; }\n}\n```",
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
    "question": "How often does handleCron run?\n\n```\n@Cron(\"0 * * * *\")\nhandleCron() {\n  console.log(\"tick\");\n}\n```",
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
    "question": "What does this call do?\n\n```\nawait this.emailQueue.add(\"welcome\", { userId: 42 });\n```",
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
    "question": "What does module.get(CalcService) return?\n\n```\nconst module = await Test.createTestingModule({ providers: [CalcService] }).compile();\nconst service = module.get(CalcService);\n```",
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
    "question": "What does this end-to-end test do?\n\n```\nconst res = await request(app.getHttpServer())\n  .get(\"/cats\")\n  .expect(200);\n```",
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
    "question": "Which CLI command created this empty module class?\n\n```\n// nest g module users\n@Module({})\nexport class UsersModule {}\n```",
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
    "question": "Where are the generated docs served?\n\n```\nconst document = SwaggerModule.createDocument(app, config);\nSwaggerModule.setup(\"api\", app, document);\n```",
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
    "question": "What does this microservice handler do?\n\n```\n@MessagePattern(\"sum\")\nsum(@Payload() data: number[]) {\n  return data.reduce((a, b) => a + b, 0);\n}\n```",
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
    "question": "What does this code obtain in an HTTP guard?\n\n```\nconst http = context.switchToHttp();\nconst req = http.getRequest();\n```",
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
    "question": "What is the effect of this bootstrap line?\n\n```\napp.useGlobalFilters(new AllExceptionsFilter());\n```",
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
    "question": "What is the purpose of this forRoot method?\n\n```\nstatic forRoot(options: Options): DynamicModule {\n  return { module: LibModule, providers: [{ provide: OPTIONS, useValue: options }], exports: [OPTIONS] };\n}\n```",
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
    "question": "What does create return for a POST body with name Ana?\n\n```\n@Post()\ncreate(@Body() dto: CreateUserDto) {\n  return dto;\n}\n```",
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
    "question": "What does transform: true enable?\n\n```\napp.useGlobalPipes(new ValidationPipe({ transform: true }));\n```",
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
    "question": "When does AuthGuard run for GET /me?\n\n```\n@UseGuards(AuthGuard)\n@Get(\"me\")\nme() { return \"ok\"; }\n```",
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
    "question": "What happens to a request without an authorization header?\n\n```\nexport function auth(req: any, res: any, next: () => void) {\n  if (!req.headers.authorization) return res.status(401).send();\n  next();\n}\n```",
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
    "question": "What does @CurrentUser(\"id\") return?\n\n```\nexport const CurrentUser = createParamDecorator(\n  (data: string, ctx: ExecutionContext) => {\n    const req = ctx.switchToHttp().getRequest();\n    return data ? req.user[data] : req.user;\n  }\n);\n```",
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
    "question": "Why does Nest not send a return value from this handler?\n\n```\n@Get(\"download\")\ndownload(@Res() res: Response) {\n  res.download(\"file.txt\");\n}\n```",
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
    "question": "With ValidationPipe enabled, which payload passes validation?\n\n```\nexport class CreateUserDto {\n  @IsEmail()\n  @IsNotEmpty()\n  email: string;\n}\n```",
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
    "question": "When is this hook called?\n\n```\nasync beforeApplicationShutdown(signal?: string) {\n  await this.db.close();\n}\n```",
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
    "question": "Which URL reaches a handler declared with @Get(\"x\") in the cats controller?\n\n```\nconst app = await NestFactory.create(AppModule);\napp.setGlobalPrefix(\"api\");\napp.enableCors();\nawait app.listen(3000);\n```",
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
    "question": "What happens when the body contains { name: \"Ann\", role: \"admin\" }?\n\n```\nclass CreateDto {\n  @IsString() name: string;\n}\n@Post()\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: CreateDto) {\n  return dto;\n}\n```",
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
    "question": "With ValidationPipe active, which body is accepted?\n\n```\nclass UserDto {\n  @IsEmail() email: string;\n  @MinLength(6) password: string;\n}\n@Post()\nsignup(@Body() dto: UserDto) { return dto; }\n```",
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
    "question": "Which property appears in the response?\n\n```\nclass UserEntity {\n  @Exclude() password: string;\n  @Expose() name: string;\n}\n@UseInterceptors(ClassSerializerInterceptor)\n@Get()\nme() { return new UserEntity(); }\n```",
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
    "question": "With ClassSerializerInterceptor enabled, what is the output?\n\n```\nclass UserDto {\n  @Exclude({ toPlainOnly: true }) secret: string;\n  name: string;\n}\n@Get()\nuser(): UserDto { return Object.assign(new UserDto(), { secret: \"x\", name: \"Ann\" }); }\n```",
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
    "question": "What does this filter send for a NotFoundException?\n\n```\n@Catch(HttpException)\nclass MyFilter implements ExceptionFilter {\n  catch(exception: HttpException, host: ArgumentsHost) {\n    host.switchToHttp().getResponse()\n      .status(exception.getStatus()).send({ ok: false });\n  }\n}\n```",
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
    "question": "Which exception class produces HTTP 400 by default?\n\n```\n@Get()\nfail() {\n  throw new BadRequestException(\"bad input\");\n}\n```",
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
    "question": "How do you activate this filter for the whole application?\n\n```\n@Catch()\nclass AllFilter implements ExceptionFilter {\n  catch(exception: unknown, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(500).send(\"error\");\n  }\n}\n```",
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
    "question": "What is the response body?\n\n```\n@Injectable()\nclass WrapInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(map(data => ({ data, ok: true })));\n  }\n}\n@UseInterceptors(WrapInterceptor)\n@Get()\nlist() { return [1, 2]; }\n```",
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
    "question": "When does the log line run?\n\n```\n@Injectable()\nclass TimingInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    const start = Date.now();\n    return next.handle().pipe(tap(() => console.log(Date.now() - start)));\n  }\n}\n```",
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
    "question": "What happens when this guard is applied and it returns false?\n\n```\n@Injectable()\nclass AuthGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    return !!ctx.switchToHttp().getRequest().headers.token;\n  }\n}\n@UseGuards(AuthGuard)\n@Get()\nsecret() { return \"ok\"; }\n```",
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
    "question": "What does the handler receive for GET /items/12?\n\n```\n@Get(\":id\")\nget(@Param(\"id\", ParseIntPipe) id: number) {\n  return typeof id;\n}\n```",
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
    "question": "What does this middleware do?\n\n```\nconst logger = (req: Request, res: Response, next: NextFunction) => {\n  console.log(req.method);\n  next();\n};\nexport class AppModule implements NestModule {\n  configure(c: MiddlewareConsumer) { c.apply(logger).forRoutes(\"*\"); }\n}\n```",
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
    "question": "Which value is injected into userId?\n\n```\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\n  const req = ctx.switchToHttp().getRequest();\n  return req.user[data];\n});\n@Get()\nme(@User(\"id\") userId: string) { return userId; }\n```",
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
    "question": "What does this handler return for a request with header x-trace: abc?\n\n```\n@Get()\ntrace(@Req() req: Request) {\n  return req.headers[\"x-trace\"];\n}\n```",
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
    "question": "What does this module allow?\n\n```\n@Module({\n  providers: [ConfigService],\n  exports: [ConfigService]\n})\nexport class ConfigModule {}\n```",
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
    "question": "What value is injected as API_URL?\n\n```\n@Module({\n  providers: [{\n    provide: \"API_URL\",\n    useFactory: () => process.env.API_URL || \"http://localhost\"\n  }]\n})\nexport class AppModule {}\n```",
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
    "question": "How should a controller inject this provider?\n\n```\n@Module({\n  providers: [{ provide: \"TOKEN\", useValue: { key: \"abc\" } }]\n})\nexport class AppModule {}\n```",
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
    "question": "In which order do these hooks run on shutdown?\n\n```\nexport class AppService implements OnModuleDestroy, OnApplicationShutdown {\n  onModuleDestroy() { console.log(\"module\"); }\n  onApplicationShutdown() { console.log(\"app\"); }\n}\n```",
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
    "question": "What does this configuration block do?\n\n```\n@Module({\n  imports: [TypeOrmModule.forRoot({\n    type: \"postgres\", host: \"localhost\",\n    entities: [Cat], synchronize: true\n  })]\n})\nexport class AppModule {}\n```",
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
    "question": "Which repository is injected here?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(\n    @InjectRepository(Cat) private repo: Repository<Cat>\n  ) {}\n}\n```",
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
    "question": "What does this query return?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n  find() { return this.repo.find({ where: { age: 3 } }); }\n}\n```",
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
    "question": "What does onModuleInit accomplish here?\n\n```\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleInit {\n  async onModuleInit() { await this.$connect(); }\n}\n```",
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
    "question": "What does this Prisma call return?\n\n```\n@Injectable()\nexport class UserService {\n  constructor(private prisma: PrismaService) {}\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\n}\n```",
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
    "question": "Which token supplies the Cat model?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectModel(Cat.name) private catModel: Model<CatDocument>) {}\n  list() { return this.catModel.find().exec(); }\n}\n```",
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
    "question": "What does this custom repository expose?\n\n```\n@Injectable()\nexport class CatRepository {\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n  findByName(name: string) { return this.repo.find({ where: { name } }); }\n}\n```",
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
    "question": "What happens if the second save fails?\n\n```\nasync transfer(dataSource: DataSource) {\n  await dataSource.transaction(async (manager) => {\n    await manager.save(new Cat());\n    await manager.save(new Cat());\n  });\n}\n```",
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
    "question": "What is the cache lifetime here?\n\n```\n@Module({\n  imports: [CacheModule.register({ ttl: 5, isGlobal: true })]\n})\nexport class AppModule {}\n```",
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
    "question": "What does @CacheTTL(60) do?\n\n```\n@Controller(\"items\")\nexport class ItemsController {\n  @Get()\n  @UseInterceptors(CacheInterceptor)\n  @CacheTTL(60)\n  list() { return []; }\n}\n```",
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
    "question": "How do you read PORT from the environment?\n\n```\n@Injectable()\nexport class AppService {\n  constructor(private config: ConfigService) {}\n  port() { return this.config.get<string>(\"PORT\"); }\n}\n```",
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
    "question": "What does isGlobal: true accomplish?\n\n```\n@Module({\n  imports: [ConfigModule.forRoot({ isGlobal: true })]\n})\nexport class AppModule {}\n```",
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
    "question": "Which text is emitted by this logger?\n\n```\n@Injectable()\nexport class CatsService {\n  private readonly logger = new Logger(CatsService.name);\n  find() { this.logger.log(\"finding cats\"); }\n}\n```",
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
    "question": "Which call writes an error level message?\n\n```\n@Injectable()\nexport class AppService {\n  private readonly logger = new Logger(AppService.name);\n  fail() { this.logger.error(\"db down\"); }\n}\n```",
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
    "question": "What does AuthGuard(\"local\") use?\n\n```\n@Controller(\"auth\")\nexport class AuthController {\n  @UseGuards(AuthGuard(\"local\"))\n  @Post(\"login\")\n  login(@Request() req) { return req.user; }\n}\n```",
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
    "question": "For the decorated route, what does getAllAndOverride(\"roles\", ...) return?\n\n```\n@Roles(\"admin\")\n@Get(\"admin\")\nadmin() { return \"ok\"; }\nexport class RolesGuard implements CanActivate {\n  constructor(private reflector: Reflector) {}\n  canActivate(ctx: ExecutionContext) {\n    return this.reflector.getAllAndOverride(\"roles\", [ctx.getHandler(), ctx.getClass()]) === undefined;\n  }\n}\n```",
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
    "question": "Which message does handleEvent process?\n\n```\n@WebSocketGateway()\nexport class EventsGateway {\n  @SubscribeMessage(\"events\")\n  handleEvent(@MessageBody() data: string): string {\n    return data;\n  }\n}\n```",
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
    "question": "What kind of field does this resolver define?\n\n```\n@Resolver()\nexport class CatsResolver {\n  @Query(() => [Cat])\n  cats() { return []; }\n}\n```",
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
    "question": "How often does this task run?\n\n```\n@Injectable()\nexport class TasksService {\n  @Cron(\"0 */2 * * * *\")\n  handle() { console.log(\"tick\"); }\n}\n```",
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
    "question": "Which method processes jobs?\n\n```\n@Processor(\"email\")\nexport class EmailProcessor {\n  @Process(\"welcome\")\n  async handle(job: Job) {\n    await sendMail(job.data);\n  }\n}\n```",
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
    "question": "What does module.get return?\n\n```\nconst module = await Test.createTestingModule({\n  providers: [CatsService]\n}).compile();\nconst service = module.get<CatsService>(CatsService);\n```",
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
    "question": "Which assertion does this test make?\n\n```\nconst app = moduleFixture.createNestApplication();\nawait app.init();\nreturn request(app.getHttpServer())\n  .get(\"/cats\")\n  .expect(200);\n```",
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
    "question": "Which CLI command generates this file?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get()\n  findAll() { return []; }\n}\n```",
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
    "question": "What does @ApiOperation add?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @ApiOperation({ summary: \"List cats\" })\n  @Get()\n  findAll() { return []; }\n}\n```",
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
    "question": "What kind of handler is sum?\n\n```\n@Controller()\nexport class SumController {\n  @MessagePattern(\"sum\")\n  sum(@Payload() data: number[]) {\n    return data.reduce((a, b) => a + b, 0);\n  }\n}\n```",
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
    "question": "What does the log line print?\n\n```\n@Injectable()\nclass AuditInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    console.log(ctx.getClass().name, ctx.getHandler().name);\n    return next.handle();\n  }\n}\n```",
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
    "question": "What does this bootstrap enable?\n\n```\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  app.enableCors({ origin: \"https://example.com\" });\n  await app.listen(3000);\n}\nbootstrap();\n```",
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
    "question": "What is the value of id for GET /cats/7?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get(\":id\")\n  findOne(@Param(\"id\") id: string) {\n    return id;\n  }\n}\n```",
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
    "question": "What is the result of this service call?\n\n```\n@Injectable()\nexport class CalcService {\n  private total = 0;\n  add(n: number) { this.total += n; return this.total; }\n}\n// injected into a singleton provider scope\n```",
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
    "question": "Which error results from this DTO with ValidationPipe?\n\n```\nclass CreateCatDto {\n  @IsInt() @Min(1) age: number;\n}\n@Post()\ncreate(@Body() dto: CreateCatDto) { return dto; }\n// body: { age: 0 }\n```",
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
    "question": "Which field is included in the response?\n\n```\n@Controller(\"users\")\nexport class UsersController {\n  @UseInterceptors(ClassSerializerInterceptor)\n  @Get()\n  me() { return Object.assign(new UserDto(), { id: 1, password: \"x\" }); }\n}\nclass UserDto { @Expose() id: number; @Exclude() password: string; }\n```",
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
    "question": "What does this Prisma call do?\n\n```\n@Injectable()\nexport class TransferService {\n  constructor(private prisma: PrismaService) {}\n  run() {\n    return this.prisma.$transaction([\n      this.prisma.account.update({ where: { id: 1 }, data: { balance: { decrement: 10 } } }),\n      this.prisma.account.update({ where: { id: 2 }, data: { balance: { increment: 10 } } })\n    ]);\n  }\n}\n```",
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
    "question": "Which methods does ExecutionContext add beyond ArgumentsHost to inspect the current handler?",
    "options": [
      "getClass() and getHandler(), plus switchToHttp()/switchToRpc()/switchToWs() to reach transport-specific arguments",
      "getRequest() and getResponse() only",
      "getUser() and getRoles()",
      "getSchema() and getModule()"
    ],
    "correctIndex": 0,
    "explanation": "ExecutionContext extends ArgumentsHost with getClass() and getHandler() for the currently executing controller and handler, plus switchToHttp(), switchToRpc() and switchToWs() helpers to access the transport-specific arguments of the current HTTP, RPC or WebSocket context.",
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
    "question": "What happens to a request without an Authorization header?\n\n```\n@Injectable()\nexport class JwtGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    return !!ctx.switchToHttp().getRequest().headers.authorization;\n  }\n}\n@UseGuards(JwtGuard)\n@Get()\nme() { return \"secret\"; }\n```",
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
    "question": "What does Nest attach to the request after this strategy succeeds?\n\n```\n@Injectable()\nexport class JwtStrategy extends PassportStrategy(Strategy) {\n  constructor() { super({ secretOrKey: \"key\" }); }\n  validate(payload: any) { return { id: payload.sub, name: payload.name }; }\n}\n```",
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
    "question": "Which role is allowed to call this route?\n\n```\nconst ROLES = Reflector.createKey(\"roles\");\n@SetMetadata(ROLES, [\"admin\"])\n@UseGuards(RolesGuard)\n@Get()\nadminOnly() { return \"ok\"; }\n// guard reads Reflector.get(ROLES) and compares user roles\n```",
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
    "question": "What response does this guard produce for a non-admin user?\n\n```\n@Injectable()\nclass RolesGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    const user = ctx.switchToHttp().getRequest().user;\n    if (user.role !== \"admin\") throw new ForbiddenException();\n    return true;\n  }\n}\n```",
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
    "question": "What does the client receive after sending a \"chat\" message?\n\n```\n@WebSocketGateway()\nexport class ChatGateway {\n  @SubscribeMessage(\"chat\")\n  handle(@MessageBody() text: string): WsResponse<string> {\n    return { event: \"chatReply\", data: text.toUpperCase() };\n  }\n}\n```",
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
    "question": "Which client gets the message in this handler?\n\n```\n@SubscribeMessage(\"ping\")\nhandle(@ConnectedSocket() client: Socket, @MessageBody() data: string) {\n  client.emit(\"pong\", data);\n  return data;\n}\n```",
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
    "question": "What type does this GraphQL query return for id 1?\n\n```\n@Resolver(() => User)\nexport class UsersResolver {\n  @Query(() => User)\n  user(@Args(\"id\", { type: () => Int }) id: number) {\n    return { id, name: \"Ann\" };\n  }\n}\n```",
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
    "question": "Which GraphQL operation does this method expose?\n\n```\n@Resolver()\nexport class CatsResolver {\n  @Mutation(() => String)\n  createCat(@Args(\"name\") name: string) {\n    return \"Created \" + name;\n  }\n}\n```",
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
    "question": "When does this method run?\n\n```\n@Injectable()\nexport class ReportsService {\n  @Cron(\"0 9 * * 1\")\n  weekly() {\n    console.log(\"report\");\n  }\n}\n```",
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
    "question": "How often does cleanup run?\n\n```\n@Injectable()\nexport class CleanupService {\n  @Interval(2000)\n  cleanup() {\n    console.log(\"tick\");\n  }\n}\n```",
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
    "question": "What handles jobs added to the \"email\" queue?\n\n```\n@Processor(\"email\")\nexport class EmailConsumer {\n  @Process(\"welcome\")\n  async send(job: Job<{ to: string }>) {\n    return job.data.to;\n  }\n}\n```",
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
    "question": "What is the effect of this call?\n\n```\n@Injectable()\nexport class Mailer {\n  constructor(@InjectQueue(\"email\") private queue: Queue) {}\n  send(to: string) {\n    return this.queue.add(\"welcome\", { to });\n  }\n}\n```",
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
    "question": "Which service does the compiled test module inject into UsersService?\n\n```\nconst module = await Test.createTestingModule({\n  providers: [UsersService, { provide: DB, useValue: realDb }]\n}).overrideProvider(DB).useValue(fakeDb).compile();\n```",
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
    "question": "What does module.get(UsersService) return?\n\n```\nconst module = await Test.createTestingModule({\n  providers: [UsersService]\n}).compile();\nconst service = module.get(UsersService);\n```",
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
    "question": "What does this e2e test assert?\n\n```\nconst app = moduleFixture.createNestApplication();\nawait app.init();\nawait request(app.getHttpServer()).get(\"/cats\").expect(200);\nawait app.close();\n```",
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
    "question": "Why call app.close() at the end of an e2e test?\n\n```\nawait request(app.getHttpServer()).get(\"/health\").expect(200);\nawait app.close();\n```",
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
    "question": "Which CLI schematic created this file?\n\n```\nimport { Injectable } from \"@nestjs/common\";\nexport class CatsService {\n  findAll() { return [\"cat\"]; }\n}\n```",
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
    "question": "Which command generates a CRUD controller, service, DTOs, and module together?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  constructor(private readonly catsService: CatsService) {}\n}\n```",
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
    "question": "What metadata does this DTO add to the OpenAPI document?\n\n```\nclass CreateUserDto {\n  @ApiProperty({ example: \"a@b.com\" })\n  email: string;\n}\n@Post()\ncreate(@Body() dto: CreateUserDto) {}\n```",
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
    "question": "What does SwaggerModule.setup(\"api\", app, document) do?\n\n```\nconst doc = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle(\"API\").build());\nSwaggerModule.setup(\"api\", app, doc);\n```",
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
    "question": "What pattern does this microservice handler accept?\n\n```\n@Controller()\nexport class MathController {\n  @MessagePattern(\"sum\")\n  sum(@Payload() data: number[]) {\n    return data.reduce((a, b) => a + b, 0);\n  }\n}\n```",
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
    "question": "What does client.send(\"sum\", [1, 2, 3]) return?\n\n```\n@Injectable()\nexport class Gateway {\n  constructor(@Inject(\"MATH\") private client: ClientProxy) {}\n  total() {\n    return this.client.send(\"sum\", [1, 2, 3]);\n  }\n}\n```",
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
    "question": "Which property does this guard check?\n\n```\n@Injectable()\nclass HeaderGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    const req = ctx.switchToHttp().getRequest();\n    return req.headers[\"x-api-key\"] === \"secret\";\n  }\n}\n```",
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
    "question": "What does ctx.getHandler() return in an interceptor?\n\n```\n@Injectable()\nclass LogInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    console.log(ctx.getClass().name, ctx.getHandler().name);\n    return next.handle();\n  }\n}\n```",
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
    "question": "How is this filter made global?\n\n```\n@Catch(HttpException)\nclass HttpFilter implements ExceptionFilter {\n  catch(ex: HttpException, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(ex.getStatus()).send();\n  }\n}\n@Module({ providers: [{ provide: APP_FILTER, useClass: HttpFilter }] })\n```",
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
    "question": "Which exceptions does this filter handle?\n\n```\n@Catch()\nclass AllFilter implements ExceptionFilter {\n  catch(exception: unknown, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(500).send(\"error\");\n  }\n}\n```",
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
    "question": "What does this configuration module provide?\n\n```\n@Module({})\nexport class ConfigModule {\n  static forRoot(name: string): DynamicModule {\n    return { module: ConfigModule, providers: [{ provide: \"NAME\", useValue: name }], exports: [\"NAME\"] };\n  }\n}\n```",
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
    "question": "Which value is injected as CONNECTION?\n\n```\n@Module({\n  providers: [\n    { provide: \"CONFIG\", useValue: { url: \"db\" } },\n    { provide: \"CONNECTION\", inject: [\"CONFIG\"], useFactory: (c) => c.url }\n  ]\n})\n```",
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
    "question": "What happens when this service has no CACHE token?\n\n```\n@Injectable()\nexport class Service {\n  constructor(@Optional() @Inject(\"CACHE\") private cache: any) {}\n  read() { return this.cache ? this.cache.get(\"k\") : null; }\n}\n```",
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
    "question": "When does this hook run?\n\n```\n@Injectable()\nexport class DbService implements OnApplicationShutdown {\n  onApplicationShutdown(signal?: string) {\n    console.log(\"closing\", signal);\n  }\n}\n```",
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
    "question": "What is the type of id in this handler for GET /cats/abc?\n\n```\n@Get(\":id\")\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\n  return typeof id;\n}\n```",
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
    "question": "What does the handler receive for a body of { name: \"Ann\", role: \"admin\" }?\n\n```\nclass Dto { @IsString() name: string; }\n@Post()\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: Dto) {\n  return dto;\n}\n```",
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
    "question": "Which fields appear in the response?\n\n```\nclass UserDto {\n  @Exclude() password: string;\n  @Expose() name: string;\n}\n@UseInterceptors(ClassSerializerInterceptor)\n@Get()\nme() { return Object.assign(new UserDto(), { password: \"x\", name: \"Ann\" }); }\n```",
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
    "question": "What status does this filter send for NotFoundException?\n\n```\n@Catch(HttpException)\nclass Filter implements ExceptionFilter {\n  catch(ex: HttpException, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(ex.getStatus()).send(\"missing\");\n  }\n}\n```",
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
    "question": "What is the response body?\n\n```\n@Injectable()\nclass Wrap implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(map(data => ({ data, ok: true })));\n  }\n}\n@UseInterceptors(Wrap)\n@Get()\nlist() { return [1, 2]; }\n```",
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
    "question": "What is returned to a client without a token?\n\n```\n@Injectable()\nclass TokenGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    return !!ctx.switchToHttp().getRequest().headers.token;\n  }\n}\n@UseGuards(TokenGuard)\n@Get()\nsecret() { return \"ok\"; }\n```",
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
    "question": "Which routes does this middleware run for?\n\n```\nexport class AppModule implements NestModule {\n  configure(c: MiddlewareConsumer) {\n    c.apply(Logger).forRoutes({ path: \"cats\", method: RequestMethod.GET });\n  }\n}\n```",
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
    "question": "What does this handler return for GET /items/12?\n\n```\n@Controller(\"items\")\nexport class ItemsController {\n  @Get(\":id\")\n  get(@Param(\"id\", ParseIntPipe) id: number) {\n    return id + 1;\n  }\n}\n```",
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
    "question": "Which decorator reads the raw Express request?\n\n```\n@Get()\nread(@Req() req: Request, @Res() res: Response) {\n  res.status(200).json({ agent: req.headers[\"user-agent\"] });\n}\n```",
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
    "question": "What does the @User() parameter resolve to?\n\n```\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\n  const req = ctx.switchToHttp().getRequest();\n  return data ? req.user[data] : req.user;\n});\n@Get()\nme(@User(\"name\") name: string) { return name; }\n```",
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
    "question": "What does this bootstrap code do?\n\n```\nconst app = await NestFactory.create(AppModule);\napp.enableCors();\nawait app.listen(3000);\n```",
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
    "question": "Which messages are emitted by default?\n\n```\nconst logger = new Logger(\"MyService\");\nlogger.log(\"started\");\nlogger.debug(\"details\");\nlogger.error(\"failed\");\n```",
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
    "question": "What does get<string>(\"PORT\", \"3000\") return when PORT is unset?\n\n```\n@Injectable()\nexport class AppService {\n  constructor(private config: ConfigService) {}\n  port() { return this.config.get<string>(\"PORT\", \"3000\"); }\n}\n```",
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
    "question": "What does this code do after a cache miss?\n\n```\nconstructor(@Inject(CACHE_MANAGER) private cache: Cache) {}\nasync get() {\n  const hit = await this.cache.get(\"key\");\n  if (!hit) await this.cache.set(\"key\", \"value\", 1000);\n  return hit || \"value\";\n}\n```",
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
    "question": "Which repository is injected here?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n  all() { return this.repo.find(); }\n}\n```",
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
    "question": "What does this Prisma call return?\n\n```\n@Injectable()\nexport class UsersService {\n  constructor(private prisma: PrismaService) {}\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\n}\n```",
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
    "question": "Which model is injected into this service?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectModel(Cat.name) private model: Model<Cat>) {}\n  all() { return this.model.find().exec(); }\n}\n```",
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
    "question": "What happens if the second operation fails?\n\n```\nawait this.dataSource.transaction(async (manager) => {\n  await manager.save(account1);\n  await manager.save(account2);\n});\n```",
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
    "question": "What does this repository call do?\n\n```\nasync create() {\n  const cat = this.repo.create({ name: \"Milo\" });\n  return this.repo.save(cat);\n}\n```",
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
    "question": "What is the effect of this bootstrap code?\n\n```\nconst app = await NestFactory.create(AppModule);\napp.setGlobalPrefix(\"api\");\nawait app.listen(3000);\n```",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "What distinguishes a dynamic module from a static module in NestJS?",
    "options": [
      "A dynamic module returns its metadata from a method such as forRoot(), built from options supplied by the importing module",
      "A dynamic module is loaded lazily only when its first route is hit",
      "A dynamic module may never export any providers",
      "A dynamic module must also be decorated with @Global()"
    ],
    "correctIndex": 0,
    "explanation": "Static modules declare fixed metadata in the decorator, whereas dynamic modules compute providers and exports from caller options at runtime; lazy loading, an export ban, and a mandatory @Global() are not part of the definition.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "How does URI versioning change the routes exposed by a controller in NestJS?",
    "options": [
      "Versioning only affects OpenAPI tags, never real paths",
      "Versioning removes the controller path prefix entirely",
      "With versioning enabled, routes gain a version segment such as /v1/cats unless a route opts out or uses VERSION_NEUTRAL",
      "Versioning renames every controller class to include the version"
    ],
    "correctIndex": 2,
    "explanation": "URI versioning prefixes routes with the configured version segment, so /v1/cats is served; it does not rename classes or drop prefixes, and the effect is on real routing, not only documentation.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "What does useExisting do in a provider definition?",
    "options": [
      "It deletes the original provider once the alias is registered",
      "It registers an alias token that resolves to the already-registered provider for another token",
      "It creates a second independent instance of the same class",
      "It lazily imports a provider from another module"
    ],
    "correctIndex": 1,
    "explanation": "useExisting makes one token an alias for another provider, so both tokens resolve to the same instance; it neither clones the provider nor imports or removes anything.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Why is constructor injection generally preferred over field or method injection in NestJS services?",
    "options": [
      "Constructor parameters are resolved from environment variables instead",
      "Field injection automatically makes dependencies optional",
      "Constructor injection avoids registering providers in any module",
      "Dependencies are explicit, required at construction, and easy to supply as test doubles"
    ],
    "correctIndex": 3,
    "explanation": "Constructor injection lists every dependency in one place and lets tests pass fakes directly; Nest still resolves providers from modules, and injection style does not by itself make a dependency optional.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "What is the recommended boundary between a service and a repository in a NestJS feature?",
    "options": [
      "Both classes must be controllers internally",
      "The service holds use-case and business rules, while the repository only handles persistence operations",
      "The service is responsible for database connections and the repository for routing",
      "The repository validates HTTP requests and the service stores rows"
    ],
    "correctIndex": 1,
    "explanation": "Services orchestrate business behaviour and repositories encapsulate data access; persistence technology stays behind the repository, and neither layer owns routing or, normally, connection setup.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "repositories"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "What does enableShutdownHooks() change during application shutdown?",
    "options": [
      "It converts SIGTERM into an unhandled exception",
      "It restarts the HTTP server after every request",
      "It enables graceful handling only for WebSocket clients",
      "Nest listens for termination signals and runs lifecycle shutdown hooks before the process exits"
    ],
    "correctIndex": 3,
    "explanation": "With shutdown hooks enabled, signals such as SIGTERM trigger onModuleDestroy and related hooks so cleanup can finish; it does not restart the server or change signal semantics into errors.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "When does onApplicationBootstrap run compared with onModuleInit?",
    "options": [
      "After every module has been initialized, including onModuleInit hooks across the module graph",
      "Before any provider is instantiated",
      "Only when the first HTTP request arrives",
      "Only during tests that call app.init() manually"
    ],
    "correctIndex": 0,
    "explanation": "onModuleInit runs per module during initialization, and onApplicationBootstrap runs once after all modules are initialized; neither waits for requests nor depends on manual test calls.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "bootstrapping"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "What does consumer.exclude(\"cats/create\").forRoutes(...) do for class middleware?",
    "options": [
      "It makes the middleware run only during bootstrap",
      "It moves the middleware after the route handler",
      "It prevents the middleware from running for the excluded route pattern while it still applies elsewhere",
      "It deletes the excluded route from the router"
    ],
    "correctIndex": 2,
    "explanation": "exclude() carves routes out of the middleware application, so matching requests skip it; routes remain registered and ordering is unchanged, and exclusion is not a bootstrap-only feature.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Which arguments does a custom pipe's transform method receive?",
    "options": [
      "The exception filter that will handle failures",
      "Only the full HTTP request and response objects",
      "Only the module instance that owns the controller",
      "The value being processed and metadata describing the argument, such as its type and data name"
    ],
    "correctIndex": 3,
    "explanation": "PipeTransform.transform(value, metadata) receives the bound argument value plus ArgumentMetadata; request/response objects belong to handlers and middleware, not to this signature.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "request-objects"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "What can an async guard return to allow or deny a request?",
    "options": [
      "Only a string naming the allowed role",
      "A boolean, a Promise<boolean>, or an Observable<boolean>",
      "Only an HTTP response object",
      "Only true, never a Promise"
    ],
    "correctIndex": 1,
    "explanation": "CanActivate may return a boolean or an asynchronous equivalent via Promise or Observable; any truthy decision allows the request, while strings and response objects are not the guard contract.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "execution-context"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "What does SetMetadata(key, value) do when applied to a handler or class?",
    "options": [
      "It registers a new provider token automatically",
      "It adds a column to the database schema",
      "It attaches Reflect metadata that enhancers can read with Reflector.get(...)",
      "It writes the value into the request body"
    ],
    "correctIndex": 2,
    "explanation": "SetMetadata stores metadata on the handler or class via reflect-metadata; guards and interceptors read it through Reflector, and it touches neither request bodies nor providers or schemas.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "guards"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "What does @Controller({ host: \"admin.example.com\" }) achieve?",
    "options": [
      "It binds the controller's routes to requests whose Host header matches that host",
      "It registers the controller as a global module",
      "It redirects every request to admin.example.com",
      "It restricts the controller to HTTPS only"
    ],
    "correctIndex": 0,
    "explanation": "Host routing matches the Host header during routing, so only requests for that host reach the handlers; it does not redirect, force a scheme, or register a module.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "What does @Res({ passthrough: true }) change compared with plain @Res()?",
    "options": [
      "Nest ignores the response object completely",
      "The handler must manually send every response",
      "Nest still serializes the returned value, while the handler may also manipulate the response object directly",
      "Nest skips interceptors and exception filters entirely"
    ],
    "correctIndex": 2,
    "explanation": "passthrough lets a handler use the response object yet still have Nest handle the return value normally; plain @Res() puts sending fully in the handler's hands, but passthrough does not disable filters or interceptors.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Why use PartialType(CreateCatDto) from @nestjs/mapped-types?",
    "options": [
      "It generates a DTO where every property of the original is optional, suitable for PATCH bodies",
      "It converts the DTO into a database entity",
      "It strips all validation decorators automatically",
      "It makes every property required and read-only"
    ],
    "correctIndex": 0,
    "explanation": "PartialType derives an update DTO with optional fields, which fits partial payloads; the entity and validation behaviour are separate concerns and are not removed by mapping.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "What does forbidNonWhitelisted: true add to ValidationPipe on top of whitelist: true?",
    "options": [
      "It converts every payload value to a string",
      "It allows unknown properties through unchanged",
      "It disables validation for nested objects",
      "It rejects requests containing undeclared properties with a 400 error instead of silently stripping them"
    ],
    "correctIndex": 3,
    "explanation": "whitelist strips undeclared properties, and forbidNonWhitelisted turns their presence into a validation failure; without it, extra fields would be dropped rather than cause an error.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "How can one property be renamed in serialized output with class-transformer?",
    "options": [
      "By naming the TypeScript property fullName and hoping the key follows",
      "By pairing @Expose({ name: \"fullName\" }) with a class property that uses the new external name",
      "By adding @Column(\"fullName\") to any class",
      "Renaming is impossible and requires a middleware rewrite"
    ],
    "correctIndex": 1,
    "explanation": "@Expose({ name }) controls the external key produced during serialization; ordinary property names, database columns, and middleware are not the serialization mechanism.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "decorators"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "What does @Catch(HttpException) restrict a filter to?",
    "options": [
      "Only exceptions that are instances of HttpException (and its subclasses)",
      "Only exceptions thrown during bootstrap",
      "Only database errors from TypeORM",
      "Every thrown value including strings"
    ],
    "correctIndex": 0,
    "explanation": "The @Catch() argument narrows which exceptions the filter handles; without arguments it catches all, but a typed argument limits matching to that hierarchy.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "How can an interceptor wrap every response in a { data: result } envelope?",
    "options": [
      "By returning the envelope from canActivate()",
      "By mutating the request body before the handler runs",
      "By throwing a special HttpException carrying the value",
      "By mapping over next.handle() and returning an object containing the emitted value"
    ],
    "correctIndex": 3,
    "explanation": "Interceptors observe handler results through the Observable from next.handle(), so map() can reshape the outgoing value; guards decide access and cannot shape responses this way.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Why inject the TypeORM DataSource token instead of creating new connections in services?",
    "options": [
      "Each service must open its own physical connection per query",
      "A single shared connection pool is registered by the module and reused by every consumer",
      "DataSource injection enables automatic migrations on every boot",
      "Injecting DataSource disables repository providers"
    ],
    "correctIndex": 1,
    "explanation": "TypeOrmModule registers one connection, and injecting its DataSource lets services share that pool; creating per-service connections wastes resources, and injection has no automatic migration effect.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Why is synchronize: true dangerous outside local development in TypeORM?",
    "options": [
      "It deletes all rows whenever an entity changes at build time",
      "It makes TypeORM ignore entity definitions entirely",
      "It can alter or drop schema automatically to match entities, risking data loss on production databases",
      "It forces every query to run inside a transaction"
    ],
    "correctIndex": 2,
    "explanation": "synchronize reconciles the live schema with entity metadata at startup, which can destroy production data; migrations are the controlled alternative, and synchronize does not control transactions or ignore entities.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "What should a PrismaService typically do in onModuleDestroy?",
    "options": [
      "Call $disconnect() so the Prisma client connection is closed during shutdown",
      "Reconnect the client for the next request",
      "Run database migrations before exit",
      "Set synchronize to true for Prisma"
    ],
    "correctIndex": 0,
    "explanation": "Closing the client in onModuleDestroy releases connections cleanly at shutdown; Prisma has no synchronize option, and shutdown is not the time to migrate or reconnect.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "What does @Schema() on a class do in a Mongoose-backed Nest app?",
    "options": [
      "It creates a MongoDB database named after the class",
      "It registers an HTTP route for each property",
      "It marks the class as the shape from which a Mongoose schema is built for the model",
      "It injects the model into every provider automatically"
    ],
    "correctIndex": 2,
    "explanation": "@Schema() describes document structure for MongooseModule.forFeature; database creation, routes, and injection are handled by other parts of the setup.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "How is a custom repository commonly built on top of TypeORM in NestJS?",
    "options": [
      "By copying raw SQL into every controller method",
      "By extending Repository<Entity> and registering that class as a provider in the feature module",
      "By making the repository a global exception filter",
      "By decorating a controller with @Repository() instead of a service"
    ],
    "correctIndex": 1,
    "explanation": "A custom repository subclasses the TypeORM repository for extra queries and is provided like any other provider; controllers and filters are the wrong layers for it.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "What does a higher transaction isolation level trade off?",
    "options": [
      "Guaranteed cache invalidation after commit",
      "Faster queries because locks are removed entirely",
      "Automatic retries until every transaction succeeds",
      "Stronger consistency guarantees against concurrent anomalies, at a greater risk of blocks or serialization failures"
    ],
    "correctIndex": 3,
    "explanation": "Stricter isolation prevents more interleaving anomalies but can increase contention and failures under concurrency; it does not remove locking, force retries, or manage caches.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "How does CacheInterceptor decide what to cache for a GET handler?",
    "options": [
      "It caches by controller class name only, shared by all routes",
      "It caches by a key derived from the request, commonly the URL, and serves repeats without re-running the handler",
      "It stores responses only after an exception is thrown",
      "It requires every handler to call cacheManager.set manually"
    ],
    "correctIndex": 1,
    "explanation": "The default interceptor keys entries per request URL, checks the cache before the handler, and stores successful responses; manual cache-manager calls are the lower-level alternative.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "What does a load factory in ConfigModule.forRoot({ load: [...] }) provide?",
    "options": [
      "Automatic validation of the whole process.env object",
      "Lazy creation of database connections",
      "A replacement HTTP adapter chosen from the .env file",
      "Functions returning configuration objects from any source, merged into ConfigService lookups"
    ],
    "correctIndex": 3,
    "explanation": "load factories supply additional configuration sources beyond .env files; they do not choose adapters, create connections, or by themselves validate variables.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "What does app.useLogger(...) during bootstrap control?",
    "options": [
      "Which logger instance Nest uses for framework and application log output",
      "Whether TypeORM entities are synchronized",
      "Only the order of console.log calls in user code",
      "The HTTP status codes returned to clients"
    ],
    "correctIndex": 0,
    "explanation": "useLogger swaps the logger Nest emits through, affecting built-in and Logger-class output; it does not affect status codes, synchronization, or arbitrary user console calls.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "bootstrapping"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "After a LocalAuthGuard succeeds, what does the downstream handler normally find on the request?",
    "options": [
      "A freshly generated password hash",
      "The raw Authorization header value",
      "The user object returned by the strategy's validate method, attached as req.user",
      "An empty object until a decorator is added"
    ],
    "correctIndex": 2,
    "explanation": "Passport attaches validate()'s return value to req.user, which handlers and custom decorators then read; hashing and header parsing happened earlier inside the strategy flow.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "How can a guard enforce ownership beyond a simple role check?",
    "options": [
      "By comparing the request URL path string with the role name",
      "By relying on the database foreign key alone",
      "By checking only that any user is logged in",
      "By loading metadata and comparing the resource owner id with the authenticated user's id before allowing access"
    ],
    "correctIndex": 3,
    "explanation": "Fine-grained authorization inspects the authenticated principal against resource-specific data such as ownership; login state or foreign keys alone do not express that decision.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "What does @WebSocketGateway({ namespace: \"chat\" }) change?",
    "options": [
      "It disables acknowledgements for all handlers",
      "Clients connect to the chat namespace instead of the default root namespace",
      "It assigns the gateway a dedicated HTTP port automatically",
      "It converts every message into an HTTP POST"
    ],
    "correctIndex": 1,
    "explanation": "The namespace option routes socket connections into a named namespace; port sharing and message conversion are separate concerns, and acknowledgements still follow handler return behaviour.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "In schema-first GraphQL with Nest, where does the schema text come from?",
    "options": [
      "Only from decorators placed on controllers",
      "From the OpenAPI document generated at startup",
      "From .graphql type definition files referenced by the GraphQL module configuration",
      "From TypeORM entity metadata automatically"
    ],
    "correctIndex": 2,
    "explanation": "Schema-first development loads SDL from files the module points to; decorators drive code-first instead, and neither OpenAPI nor entity metadata supplies the GraphQL schema.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "What registry lets application code inspect or manage scheduled cron jobs at runtime?",
    "options": [
      "SchedulerRegistry from @nestjs/schedule",
      "CacheManager",
      "DataSource",
      "ConfigService"
    ],
    "correctIndex": 0,
    "explanation": "SchedulerRegistry exposes registered cron jobs, intervals, and timeouts for inspection and control; configuration, caching, and database services have no such role.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "What do attempts and backoff options do when passed to queue.add() in NestJS Bull integration?",
    "options": [
      "They schedule the job on a cron expression",
      "They make the job run synchronously in the request",
      "They configure automatic retries with a delay strategy when the job processor throws",
      "They delete the job after its first failure without retry"
    ],
    "correctIndex": 2,
    "explanation": "Retry options are stored with the job and honoured by the queue when processing fails; jobs still run asynchronously in a worker, not inline or via cron.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "How do you replace a real provider with a mock in a Nest testing module?",
    "options": [
      "With overrideProvider(TOKEN).useValue(mockObject) on the TestingModuleBuilder before compiling",
      "By editing the provider class file temporarily",
      "By calling module.get() before compile()",
      "By registering the mock as a global middleware"
    ],
    "correctIndex": 0,
    "explanation": "overrideProvider swaps the registered provider for a test double during compilation, leaving production code untouched; module.get only retrieves already-compiled providers.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Why is app.init() typically awaited in a Nest e2e test before supertest calls?",
    "options": [
      "It registers the test file with Jest",
      "It compiles TypeScript on the fly for supertest",
      "It starts the production build watcher",
      "It completes initialization (including lifecycle hooks) so the HTTP server can accept requests"
    ],
    "correctIndex": 3,
    "explanation": "await app.init() prepares middleware, routes, and hooks; supertest then talks to the already-initialized server via app.getHttpServer().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "bootstrapping"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "What does nest g service cats --no-spec do?",
    "options": [
      "It generates a controller instead of a service",
      "It generates the service file without the accompanying spec (test) file",
      "It creates a service in plain JavaScript only",
      "It skips registering the service anywhere in a module"
    ],
    "correctIndex": 1,
    "explanation": "The --no-spec flag only omits generated test files; generation type, language, and module registration follow the normal schematic behaviour.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "testing"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "What does @ApiProperty() on a DTO field add in a Nest OpenAPI setup?",
    "options": [
      "Schema metadata for that field in the generated OpenAPI document",
      "Runtime validation rules enforced by ValidationPipe",
      "A database column for the field",
      "A required role check on the route"
    ],
    "correctIndex": 0,
    "explanation": "@ApiProperty describes fields for the generated document; validation comes from class-validator, persistence from entities, and authorization from guards.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "dto"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Which transports can a Nest microservice use out of the box?",
    "options": [
      "Only TCP, because others require raw sockets",
      "Only message queues hosted by Nest itself",
      "Only HTTP and WebSocket",
      "TCP, Redis, NATS, MQTT, RabbitMQ, and Kafka"
    ],
    "correctIndex": 3,
    "explanation": "Nest ships hybrid transports over TCP, Redis, NATS, MQTT, RabbitMQ, and Kafka; HTTP remains the regular application transport and none requires hand-rolled sockets.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "What does context.getType() return in a guard or interceptor?",
    "options": [
      "The HTTP status code the handler will send",
      "The transport type string, such as \"http\", \"rpc\", or \"ws\"",
      "The TypeScript type of the first handler argument",
      "A compiled module reference"
    ],
    "correctIndex": 1,
    "explanation": "getType() identifies the execution context kind so enhancers can branch between HTTP, RPC, and WebSocket accessors; it is unrelated to TS types, modules, or status codes.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "When multiple global APP_FILTER providers are registered, in which order do they run?",
    "options": [
      "In reverse alphabetical order of class names",
      "Only the last registered filter ever runs",
      "In registration order, with the first matching filter that handles the exception producing the response",
      "In the order controllers were declared in modules"
    ],
    "correctIndex": 2,
    "explanation": "Global filters are tried in the order they are bound, and the first whose @Catch matches handles the exception; alphabetical or declaration orders play no role.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Why might two modules use forwardRef() when importing each other?",
    "options": [
      "forwardRef defers resolution of the circular module reference so both modules can be registered",
      "It copies providers between the modules at compile time",
      "It forces TypeScript to erase the circular import",
      "It makes both modules global automatically"
    ],
    "correctIndex": 0,
    "explanation": "Circular module imports need a lazy reference to break the static cycle during registration; forwardRef does not globalize modules or copy providers.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "dependency-injection"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "What does @Controller({ path: \"cats\", version: \"2\" }) do when versioning is enabled?",
    "options": [
      "It disables all other versions of the same routes",
      "It requires clients to send a version header on every request",
      "It mounts the controller under the versioned prefix for version 2, such as /v2/cats with URI versioning",
      "It creates a second controller class for v2"
    ],
    "correctIndex": 2,
    "explanation": "Version metadata combines with the configured versioning strategy to form the effective path; with URI versioning that yields /v2/cats, and no duplicate class is created.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "What does scope: Scope.TRANSIENT on a provider mean?",
    "options": [
      "The provider is recreated after every HTTP response",
      "A new instance is created for every injection point that resolves the provider",
      "Only one instance exists for the whole process",
      "The provider is excluded from dependency injection"
    ],
    "correctIndex": 1,
    "explanation": "Transient scope creates a fresh instance per injection, unlike the default singleton stored once per module; request recreation and exclusion are different behaviours.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "What does @Optional() on a constructor parameter change?",
    "options": [
      "Nest creates the dependency without module registration",
      "The parameter is removed from the constructor signature",
      "The dependency becomes a singleton even if unregistered",
      "Nest injects undefined instead of throwing when no matching provider is registered"
    ],
    "correctIndex": 3,
    "explanation": "@Optional() marks a dependency as allowed to be absent, yielding undefined rather than a resolution error; it neither auto-registers providers nor alters the class shape.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "What must happen before Module B can inject a service exported by Module A?",
    "options": [
      "Module B must re-declare the service in its own providers",
      "Module B must import Module A, and the service must be listed in Module A's exports",
      "The service class file must be copied into Module B",
      "Module A must be decorated with @Global()"
    ],
    "correctIndex": 1,
    "explanation": "Visibility requires an import plus an export; global modules are an alternative shortcut, and duplicating the provider would create a separate instance.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "modules"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "What does NestFactory.createApplicationContext() produce?",
    "options": [
      "A fully listening HTTP application on port 3000",
      "An Express server with only middleware",
      "A testing module for unit tests",
      "An application context with DI and lifecycle support but no HTTP server"
    ],
    "correctIndex": 3,
    "explanation": "createApplicationContext bootstraps providers for non-HTTP workloads such as cron or CLI jobs; listening and HTTP handling require create() instead.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Which hooks run when shutdown hooks are enabled and SIGTERM arrives?",
    "options": [
      "beforeApplicationShutdown, then onModuleDestroy across providers, then onApplicationShutdown",
      "Only beforeApplicationShutdown, with destroy hooks skipped",
      "All hooks including onApplicationBootstrap in reverse",
      "Only onModuleInit in reverse order"
    ],
    "correctIndex": 0,
    "explanation": "Signal-triggered shutdown walks the destroy sequence so providers can release resources; init hooks do not rerun, and destroy hooks are not skipped.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "bootstrapping"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "How is a class-based middleware attached to specific routes in NestJS?",
    "options": [
      "By listing it in module imports",
      "By decorating the controller method with @Middleware()",
      "By implementing NestMiddleware and registering it via configure(consumer) with forRoutes(...)",
      "By adding it to the providers array only"
    ],
    "correctIndex": 2,
    "explanation": "Class middleware implements NestMiddleware and is bound through the module's configure method; providers and imports alone do not route requests through it.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "modules"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "What does ParseBoolPipe accept and reject?",
    "options": [
      "It passes any string through unchanged as a boolean",
      "It converts every non-empty string to true",
      "It returns 500 for invalid input",
      "It converts \"true\"/\"false\" strings to booleans and throws BadRequestException for other values"
    ],
    "correctIndex": 3,
    "explanation": "ParseBoolPipe strictly maps true/false text to booleans and rejects anything else with a 400-class error; lenient truthiness coercion is not its behaviour.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "validation"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Why must authorization logic run in a guard rather than a pipe?",
    "options": [
      "Guards automatically serialize responses",
      "Guards run before pipes and handlers and can deny access based on request metadata and user identity",
      "Pipes execute after the handler has already run",
      "Pipes can throw HttpExceptions but guards cannot"
    ],
    "correctIndex": 1,
    "explanation": "The pipeline places guards before pipes, making them the right gate for access decisions; serialization is an interceptor concern, and pipes still run before handlers.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "pipes"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "What does this custom decorator inject into the handler?\n\n```\nconst Id = createParamDecorator((data, ctx) => ctx.switchToHttp().getRequest().params.id);\n@Get(\":id\")\nfind(@Id() id: string) { return id; }\n```",
    "options": [
      "The current user's roles array",
      "The whole request body object",
      "The value of the :id route parameter as a string",
      "A new database query result"
    ],
    "correctIndex": 2,
    "explanation": "The factory reads params.id from the HTTP request in ExecutionContext, so @Id() supplies that path parameter; body, query results, and roles are not touched.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Which request reaches this handler?\n\n```\n@Controller({ path: \"reports\", host: \"internal.example.com\" })\nexport class ReportsController {\n  @Get(\"daily\")\n  daily() { return \"daily\"; }\n}\n```",
    "options": [
      "GET /reports/daily with Host header internal.example.com",
      "GET /reports/daily on any host",
      "GET internal.example.com/reports/daily as a path",
      "POST /reports/daily only"
    ],
    "correctIndex": 0,
    "explanation": "Host routing requires the matching Host header in addition to the path, so only internal.example.com requests route here; other hosts fall through to no match.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "What is sent to the client by this handler?\n\n```\n@Post(\"login\")\nlogin(@Res({ passthrough: true }) res: Response, @Body() body: any) {\n  res.cookie(\"sid\", \"abc\");\n  return { ok: true };\n}\n```",
    "options": [
      "Nothing, because @Res always suppresses returns",
      "A 201 status with an empty body and no cookie",
      "A JSON body { ok: true } and a sid cookie header",
      "Only the cookie, because passthrough disables the return value"
    ],
    "correctIndex": 2,
    "explanation": "passthrough preserves Nest's normal serialization of the return value while letting the handler set the cookie; contrast plain @Res(), which would require manual sending.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "What payload shape passes this PATCH handler's DTO?\n\n```\n@Patch(\"cats/:id\")\nupdate(@Param(\"id\") id: string, @Body() dto: PartialType(CreateCatDto)) { return dto; }\n```",
    "options": [
      "Any subset of CreateCatDto fields, including an empty object payload",
      "A database entity instance, not a plain body",
      "Only a complete CreateCatDto with every field present",
      "Only fields declared required by @IsOptional on the entity"
    ],
    "correctIndex": 0,
    "explanation": "PartialType makes every DTO property optional, so partial PATCH bodies validate; requiredness from the create DTO no longer applies field by field.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "With ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }), what happens to this body for a DTO declaring only name?\n\n```\n{ \"name\": \"Ann\", \"admin\": true }\n```",
    "options": [
      "The handler receives { name: \"Ann\" } with admin silently removed",
      "The handler receives both fields unchanged",
      "A 500 error from class-validator",
      "400 Bad Request because admin is not whitelisted"
    ],
    "correctIndex": 3,
    "explanation": "forbidNonWhitelisted turns undeclared properties into a validation failure; plain whitelist would strip them quietly instead of returning 400.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "What JSON is produced for this object with ClassSerializerInterceptor?\n\n```\nexport class AccountDto {\n  @Expose({ name: \"user_name\" })\n  username = \"ann\";\n  @Exclude()\n  secret = \"x\";\n}\n```",
    "options": [
      "{ \"secret\": \"x\" }",
      "{ \"user_name\": \"ann\" }",
      "An empty object {}",
      "{ \"username\": \"ann\", \"secret\": \"x\" }"
    ],
    "correctIndex": 1,
    "explanation": "@Expose renames username to user_name in output and @Exclude drops secret entirely; the raw property names are not what the client receives.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "decorators"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Which exceptions does this filter handle?\n\n```\n@Catch(NotFoundException)\nexport class NotFoundFilter implements ExceptionFilter {\n  catch(ex: NotFoundException, host: ArgumentsHost) { /* ... */ }\n}\n```",
    "options": [
      "Only NotFoundException instances",
      "Only exceptions from pipes",
      "Every exception thrown anywhere",
      "Only HTTP 500 errors"
    ],
    "correctIndex": 0,
    "explanation": "The @Catch argument restricts matching to NotFoundException; other exceptions fall through to other filters or the default handler.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "What response body does this interceptor produce?\n\n```\nintercept(ctx, next) {\n  return next.handle().pipe(map((data) => ({ data })));\n}\n```",
    "options": [
      "The handler return value unchanged",
      "An error object with status 500",
      "undefined, because map consumes the value",
      "{ \"data\": <handler return value> }"
    ],
    "correctIndex": 3,
    "explanation": "RxJS map wraps each emitted handler value in a data property; the envelope is the interceptor's transformation, not a default Nest behaviour.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Which providers does this module make available to its own services?\n\n```\n@Module({\n  imports: [TypeOrmModule.forFeature([Cat])],\n})\nexport class CatsModule {}\n```",
    "options": [
      "An HTTP controller for Cat entities",
      "A repository provider for the Cat entity, injectable with @InjectRepository(Cat)",
      "A Mongoose model for Cat documents",
      "A new database connection named Cat"
    ],
    "correctIndex": 1,
    "explanation": "forFeature registers the entity's repository in this module without creating a second connection; the connection itself comes from forRoot in the root module.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "What happens when this app boots against a production database?\n\n```\nTypeOrmModule.forRoot({ type: \"postgres\", synchronize: true, entities: [User] })\n```",
    "options": [
      "Migrations are generated and applied safely instead",
      "The app refuses to start in production automatically",
      "TypeORM may alter the schema to match the User entity, potentially destroying data",
      "All User rows are deleted on every boot"
    ],
    "correctIndex": 2,
    "explanation": "synchronize pushes entity changes directly into the schema at startup, which is exactly the data-loss risk in production; row deletion is not its literal behaviour and it does not run migrations.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "When is the Prisma connection closed by this service?\n\n```\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleDestroy {\n  async onModuleDestroy() { await this.$disconnect(); }\n}\n```",
    "options": [
      "During application shutdown, when onModuleDestroy runs",
      "After every single query completes",
      "When the first request arrives",
      "Only if an exception is thrown in a handler"
    ],
    "correctIndex": 0,
    "explanation": "The lifecycle hook runs at shutdown (and when the context closes in tests), disconnecting the client; per-query disconnects would break subsequent queries.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "What does this registration enable in CatsService?\n\n```\n@Module({ imports: [MongooseModule.forFeature([{ name: Cat.name, schema: CatSchema }])] })\nconstructor(@InjectModel(Cat.name) private catModel: Model<Cat>) {}\n```",
    "options": [
      "catModel is a TypeORM repository for Cat rows",
      "catModel validates HTTP request bodies",
      "catModel queries and writes documents in the cats collection",
      "catModel opens a new MongoDB server connection per call"
    ],
    "correctIndex": 2,
    "explanation": "forFeature builds a Mongoose model provider from the schema, and @InjectModel supplies it; it is MongoDB-specific, not a SQL repository or validator.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "What extra behaviour does this custom repository add?\n\n```\n@Injectable()\nexport class CatsRepository extends Repository<Cat> {\n  findActive() { return this.find({ where: { active: true } }); }\n}\n```",
    "options": [
      "Replacement of DataSource injection everywhere",
      "A findActive() helper querying only active Cat rows, on top of standard repository methods",
      "Automatic creation of a cats table at startup",
      "HTTP routing for /cats/active"
    ],
    "correctIndex": 1,
    "explanation": "Extending Repository inherits CRUD methods and adds domain queries like findActive; schema creation, routing, and connection management stay elsewhere.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "What is committed if this callback succeeds?\n\n```\nawait dataSource.transaction(async (manager) => {\n  await manager.save(Order, order);\n  await manager.save(Stock, stock);\n});\n```",
    "options": [
      "Only the first save, because the transaction commits early",
      "Neither write, because callbacks roll back by default",
      "Only the writes made after the callback returns",
      "Both the order and stock writes, atomically at commit"
    ],
    "correctIndex": 3,
    "explanation": "When the callback resolves, the transaction commits all manager writes together; an error inside would roll both back.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "What happens on the second identical GET with this interceptor and @CacheTTL(60)?\n\n```\n@Get(\"cats\")\n@CacheTTL(60)\nfindAll() { return this.service.findAll(); }\n```",
    "options": [
      "The handler runs once per minute on a cron schedule",
      "The cached response from the first call is returned for 60 seconds without re-running findAll",
      "All routes are cached for 60 seconds regardless of TTL",
      "findAll runs again but its result is appended to the cache"
    ],
    "correctIndex": 1,
    "explanation": "CacheTTL sets the entry lifetime for this route, and CacheInterceptor serves repeats from cache during that window; other routes keep their own TTLs.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Where does this value come from at runtime?\n\n```\nconstructor(private config: ConfigService) {}\nconst host = this.config.get<string>(\"database.host\")\n```",
    "options": [
      "From the TypeORM entity metadata",
      "Only from the HTTP request headers",
      "Only from hard-coded defaults in main.ts",
      "From the loaded configuration sources merged by ConfigModule, such as .env and load factories"
    ],
    "correctIndex": 3,
    "explanation": "ConfigService reads keys across its registered sources (env files, load factories, validated env); headers and entity metadata are unrelated inputs.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "What changes when this line runs during bootstrap?\n\n```\napp.useLogger(new Logger(\"Bootstrap\"));\n```",
    "options": [
      "Framework log lines are emitted through this Logger instance with Bootstrap context",
      "All HTTP traffic is logged to a file named Bootstrap",
      "The log level is forced to error only",
      "TypeORM query logging is disabled"
    ],
    "correctIndex": 0,
    "explanation": "useLogger replaces Nest's logger implementation, so subsequent framework logs use the supplied instance; it does not by itself redirect to files or toggle ORM logging.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "bootstrapping"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "What does this handler receive for valid local credentials?\n\n```\n@UseGuards(AuthGuard(\"local\"))\n@Get(\"profile\")\nprofile(@Req() req) { return req.user; }\n```",
    "options": [
      "A signed JWT access token",
      "undefined until a custom decorator is used",
      "The user object placed on the request by the local strategy's validate method",
      "The raw username and password pair"
    ],
    "correctIndex": 2,
    "explanation": "The local guard runs the Passport local strategy, whose validate() result lands on req.user for handlers to return via @Req().",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Who is allowed through this guard for DELETE /cats/5?\n\n```\n@Injectable()\nexport class OwnerGuard implements CanActivate {\n  async canActivate(ctx: ExecutionContext) {\n    const req = ctx.switchToHttp().getRequest();\n    const cat = await this.cats.findById(req.params.id);\n    return cat.ownerId === req.user.id;\n  }\n}\n```",
    "options": [
      "Any user, because ownership checks happen in pipes",
      "Any authenticated user, because login is enough",
      "Only users with an admin role in metadata",
      "Only the authenticated user who owns cat 5"
    ],
    "correctIndex": 3,
    "explanation": "The guard compares the loaded resource's ownerId with req.user.id, so non-owners are denied with 403 before the handler runs; role metadata is not consulted here.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Which clients receive greetings from this handler?\n\n```\n@WebSocketGateway({ namespace: \"chat\" })\n@SubscribeMessage(\"hello\")\nhandleHello(@ConnectedSocket() client) { client.emit(\"greeting\", \"hi\"); }\n```",
    "options": [
      "Every client connected to the server",
      "Only the connected socket that sent hello, in the chat namespace",
      "All clients in every namespace",
      "No one, because emit needs an HTTP response"
    ],
    "correctIndex": 1,
    "explanation": "client.emit targets the single connected socket; broadcasting to everyone would require server.emit or a rooms/broadcast call.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "With schema-first config autoSchemaFile unset and typePaths set, where does the schema come from?\n\n```\nGraphQLModule.forRoot({ driver: ApolloDriver, typePaths: [\"./**/*.graphql\"] })\n```",
    "options": [
      "From the Swagger/OpenAPI document",
      "From TypeORM entities converted automatically",
      "From the .graphql files matched by typePaths",
      "From @ObjectType classes scanned at boot"
    ],
    "correctIndex": 2,
    "explanation": "Schema-first loads SDL from the files globbed by typePaths; code-first would generate a schema file from decorators instead.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "What does this return at runtime?\n\n```\nexport class TasksService {\n  constructor(private scheduler: SchedulerRegistry) {}\n  names() { return [...this.scheduler.getCronJobs().keys()]; }\n}\n```",
    "options": [
      "The names of all registered cron jobs",
      "All Bull queue names",
      "A list of HTTP route paths",
      "The values of all environment variables"
    ],
    "correctIndex": 0,
    "explanation": "SchedulerRegistry.getCronJobs() returns a map of cron job name to CronJob; spreading its keys lists the registered job names.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "What happens when this job's processor throws on its first attempt?\n\n```\nawait queue.add(\"welcome\", { userId: 1 }, { attempts: 3, backoff: { type: \"exponential\", delay: 1000 } });\n```",
    "options": [
      "The HTTP request that added the job fails immediately",
      "The job is moved to a cron schedule",
      "The job is retried up to 3 attempts with exponentially growing delays",
      "The queue deletes all other jobs"
    ],
    "correctIndex": 2,
    "explanation": "attempts/backoff configure Bull retries handled by the worker asynchronously; adding the job itself still succeeds right away.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "What does this override accomplish before compile()?\n\n```\nconst module = await Test.createTestingModule({\n  providers: [UsersService],\n})\n.overrideProvider(UsersRepository)\n.useValue({ find: jest.fn().mockResolvedValue([]) })\n.compile();\n```",
    "options": [
      "UsersService receives the mock object instead of the real UsersRepository",
      "The testing module registers a real database connection",
      "module.get(UsersService) creates the mock automatically",
      "UsersRepository is deleted from the codebase for tests"
    ],
    "correctIndex": 0,
    "explanation": "overrideProvider replaces the provider token's value in the test container with the supplied double, so the service under test uses the stub.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Why does this spec await app.init() in beforeAll?\n\n```\nbeforeAll(async () => { app = moduleFixture.createNestApplication(); await app.init(); });\n```",
    "options": [
      "It connects to the production database",
      "It starts Jest's watch mode for the suite",
      "It generates the OpenAPI document for assertions",
      "Routes, middleware, and lifecycle hooks are ready before supertest sends requests"
    ],
    "correctIndex": 3,
    "explanation": "createNestApplication only builds the app; init() performs the initialization supertest needs via app.getHttpServer().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "bootstrapping"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Which files does this command generate?\n\n```\n// nest g resource users --no-spec\n```",
    "options": [
      "Only a single users.controller.ts file",
      "Module, controller, and service for users, without spec files",
      "A complete database project with migrations",
      "An OpenAPI document and routes"
    ],
    "correctIndex": 1,
    "explanation": "nest generate resource scaffolds the resource triplet (module, controller, service) and DTOs in CRUD mode; --no-spec merely omits the test files.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "What appears in the generated document for this DTO field?\n\n```\nexport class CreateCatDto {\n  @ApiProperty({ example: \"Tom\", description: \"Cat name\" })\n  name: string;\n}\n```",
    "options": [
      "name as a string property with example Tom and the given description",
      "A route POST /cats accepting name",
      "Runtime enforcement that name equals Tom",
      "A validated required database column"
    ],
    "correctIndex": 0,
    "explanation": "@ApiProperty writes schema metadata into the OpenAPI document; validation, persistence, and routing are handled by other mechanisms.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "dto"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "What transport does this client use?\n\n```\nClientsModule.register([{ name: \"MATH\", transport: Transport.TCP, options: { host: \"127.0.0.1\", port: 8877 } }])\n```",
    "options": [
      "A WebSocket namespace named MATH",
      "Redis pub/sub on the default port",
      "HTTP requests to localhost:3000",
      "TCP to the microservice listening on 127.0.0.1:8877"
    ],
    "correctIndex": 3,
    "explanation": "Transport.TCP with host/port options configures a TCP client proxy; the name MATH is only the injection token for @Inject(\"MATH\").",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices",
      "dependency-injection"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "What does this guard branch on?\n\n```\nconst type = context.getType();\nif (type === \"http\") { /* read HTTP request */ }\n```",
    "options": [
      "The TypeScript type of the handler's first parameter",
      "The transport kind (http, rpc, or ws) of the current execution",
      "The version of the client library",
      "The HTTP status code that will be sent"
    ],
    "correctIndex": 1,
    "explanation": "getType() distinguishes HTTP from RPC and WebSocket contexts so the enhancer can pick the right accessor; it reports transport, not static types or status codes.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Which filter responds when both are registered globally in this order?\n\n```\napp.useGlobalFilters(new HttpExceptionFilter());\napp.useGlobalFilters(new AllExceptionsFilter());\n```",
    "options": [
      "Both filters run and their responses are merged",
      "Neither, because global filters need APP_FILTER tokens",
      "HttpExceptionFilter for HttpExceptions, because it is matched first; others fall through to AllExceptionsFilter",
      "AllExceptionsFilter for every exception, because it was registered last"
    ],
    "correctIndex": 2,
    "explanation": "Filters are consulted in binding order against their @Catch types, so the specific HttpException filter wins for HTTP errors and the catch-all handles the rest.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "What can CatsModule providers inject from this import?\n\n```\n@Module({ imports: [UsersModule] })\nexport class CatsModule {}\n```",
    "options": [
      "Only providers listed in UsersModule's exports",
      "Nothing, because imported modules share no providers",
      "Every provider declared inside UsersModule, exported or not",
      "UsersModule's controllers"
    ],
    "correctIndex": 0,
    "explanation": "Imported modules expose only their exported providers to consumers; unexported providers and controllers stay private to the exporting module.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Which path handles this request with URI versioning enabled?\n\n```\n@Controller({ path: \"cats\", version: \"1\" })\nexport class CatsController {\n  @Get()\n  findAll() { return []; }\n}\n```",
    "options": [
      "GET /cats?version=1",
      "GET /cats/v1",
      "GET /v1/cats",
      "GET /1/cats"
    ],
    "correctIndex": 2,
    "explanation": "URI versioning places the version segment before the controller path, producing /v1/cats; query-version and suffix styles belong to other strategies.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "How many MyService instances exist per module with this registration?\n\n```\n@Module({ providers: [{ provide: MyService, useClass: MyService }] })\nexport class AppModule {}\n```",
    "options": [
      "One instance per HTTP request",
      "One shared instance for the module, because default scope is singleton",
      "Two instances, one for the token and one for the class",
      "One instance per injection point, because useClass implies transient"
    ],
    "correctIndex": 1,
    "explanation": "useClass only says how to build the value for the token; the default scope remains singleton per module unless scope is changed.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "What is injected when no provider matches this parameter?\n\n```\nconstructor(@Optional() private logger?: AuditService) {}\n```",
    "options": [
      "The module class instance",
      "A new AuditService created outside the container",
      "An empty object {}",
      "undefined, without a resolution error"
    ],
    "correctIndex": 3,
    "explanation": "@Optional() makes the dependency \"not required\", so Nest supplies undefined instead of throwing UnknownDependenciesException; it does not fabricate instances.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "What must be added for this injection to compile at startup?\n\n```\n// UsersModule exports: []\n@Module({ imports: [UsersModule] })\nexport class CatsModule {}\n// CatsService constructor: private users: UsersService\n```",
    "options": [
      "CatsService must call new UsersService() in its constructor",
      "UsersService must be added to UsersModule's exports (and provided there)",
      "UsersModule must be decorated with @Global() in all cases",
      "ClsService must be copied into CatsModule providers as a second instance"
    ],
    "correctIndex": 1,
    "explanation": "Cross-module injection requires the provider to be both provided and exported by its module, then imported by the consumer; duplication would create a distinct instance.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "modules",
      "dependency-injection"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "What does this snippet NOT start?\n\n```\nconst ctx = await NestFactory.createApplicationContext(AppModule);\nawait ctx.get(MyService).run();\n```",
    "options": [
      "The module system itself",
      "Any scheduled jobs defined as providers",
      "The lifecycle hooks for providers",
      "An HTTP server; only the DI context and the service call run"
    ],
    "correctIndex": 3,
    "explanation": "An application context bootstraps Nest for non-HTTP work without listening on a port; HTTP serving needs create() plus listen().",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "In what order are these logged during startup?\n\n```\nclass A implements OnModuleInit, OnApplicationBootstrap {\n  onModuleInit() { console.log(\"module\"); }\n  onApplicationBootstrap() { console.log(\"bootstrapped\"); }\n}\n```",
    "options": [
      "module, then bootstrapped",
      "module only, because bootstrap hooks run per request",
      "bootstrapped, then module",
      "bootstrapped only, because init hooks are for shutdown"
    ],
    "correctIndex": 0,
    "explanation": "All onModuleInit hooks run during module initialization, and onApplicationBootstrap fires afterwards once every module is ready.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Which routes pass through this class middleware?\n\n```\nconfigure(consumer: MiddlewareConsumer) {\n  consumer.apply(LoggerMiddleware).exclude(\"cats/(.*)\").forRoutes(CatsController);\n}\n```",
    "options": [
      "Every route in the application",
      "Only cats/(.*) routes",
      "CatsController routes except those matching cats/(.*)",
      "Routes in modules imported after CatsModule"
    ],
    "correctIndex": 2,
    "explanation": "exclude() carves the cats/(.*) pattern out of the middleware application for CatsController routes; forRoutes scopes it rather than globalizing it.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "controllers"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "What values does this handler receive for ?active=yes and ?active=true?\n\n```\n@Get()\nlist(@Query(\"active\", ParseBoolPipe) active: boolean) { return typeof active; }\n```",
    "options": [
      "Both arrive as the strings \"yes\" and \"true\"",
      "yes arrives as false and true as true",
      "Both arrive as boolean true",
      "yes is rejected with 400; true arrives as boolean true"
    ],
    "correctIndex": 3,
    "explanation": "ParseBoolPipe only accepts the literal strings true/false, converting them to booleans and rejecting other inputs such as yes.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "request-objects"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "What response does a client get when this guard returns false?\n\n```\n@Injectable()\nexport class DenyGuard implements CanActivate {\n  canActivate() { return false; }\n}\n@UseGuards(DenyGuard)\n@Get(\"admin\")\nadmin() { return \"secret\"; }\n```",
    "options": [
      "500 Internal Server Error",
      "403 Forbidden, and the handler never runs",
      "401 Unauthorized with a login page",
      "200 with the string secret"
    ],
    "correctIndex": 1,
    "explanation": "Returning false from canActivate denies access; Nest short-circuits with 403 before interceptors, pipes, and the handler execute.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "What metadata does this set on the handler?\n\n```\nconst Roles = (...roles: string[]) => SetMetadata(\"roles\", roles);\n@Roles(\"admin\", \"editor\")\n@Get(\"dashboard\")\ndashboard() {}\n```",
    "options": [
      "An HTTP header sent with every response",
      "A provider token named roles",
      "Metadata key \"roles\" with value [\"admin\", \"editor\"], readable via Reflector",
      "Route parameters named admin and editor"
    ],
    "correctIndex": 2,
    "explanation": "SetMetadata attaches reflective metadata to the handler; guards read it with Reflector.get(\"roles\", handler), and it creates no routes, headers, or providers.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "guards"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Which value does this handler return for GET /users/42/posts/7?\n\n```\n@Get(\"users/:userId/posts/:postId\")\nshow(@Param(\"userId\") userId: string, @Param(\"postId\") postId: string) { return `${userId}:${postId}`; }\n```",
    "options": [
      "\"42:7\"",
      "undefined:undefined",
      "An object { userId: 42, postId: 7 } as numbers",
      "\"7:42\""
    ],
    "correctIndex": 0,
    "explanation": "Named @Param decorators extract the matching path segments as strings, so the template returns 42:7; numeric conversion would need a pipe such as ParseIntPipe.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "request-objects"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "What does this handler return when header x-trace-id: t-9 is sent?\n\n```\n@Get(\"trace\")\ntrace(@Headers(\"x-trace-id\") traceId: string) { return traceId ?? \"missing\"; }\n```",
    "options": [
      "\"missing\", because @Headers only reads body fields",
      "The full headers object map",
      "\"t-9\"",
      "The request object itself"
    ],
    "correctIndex": 2,
    "explanation": "Passing a key to @Headers extracts that single header value; without a key it would return all headers, and the body is read via @Body instead.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "What does this handler return for POST {\"name\":\"Ann\",\"age\":30} with class-validator @IsInt() on age and @IsString() on name?\n\n```\n@Post()\ncreate(@Body() dto: CreateCatDto) { return instanceName(dto); }\n```",
    "options": [
      "The validated DTO instance with name Ann and age 30 (or a 400 if validation fails)",
      "Only the age field, because name is a string",
      "A raw JSON string of the body",
      "undefined, because DTOs are type-only"
    ],
    "correctIndex": 0,
    "explanation": "With ValidationPipe, @Body materializes a DTO instance after validation; invalid payloads never reach the handler, and plain JSON strings are not returned.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\nWith transform: true and @Type(() => Number) on age, what type does the handler see for age \"30\" in JSON?\nclass Dto { @IsInt() @Type(() => Number) age: number; }\n```",
    "options": [
      "undefined, because @Type strips the field",
      "A 400 error, because IsInt rejects strings before transform",
      "The string \"30\", because JSON numbers stay strings",
      "The number 30 after class-transformer conversion before validation"
    ],
    "correctIndex": 3,
    "explanation": "transform runs class-transformer first, so @Type converts \"30\" to the number 30 and @IsInt then passes; without transform the string would fail.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "What is excluded from this response with a class-level @Exclude()?\n\n```\n@Exclude()\nexport class UserDto {\n  @Expose() id: number;\n  @Expose() name: string;\n  password: string;\n}\n```",
    "options": [
      "Only id, because name lacks a decorator",
      "password, because only @Expose() properties are serialized by default",
      "id and name, because class-level Exclude blocks everything",
      "Nothing, because @Exclude on a class is ignored"
    ],
    "correctIndex": 1,
    "explanation": "Class-level @Exclude flips the default to opt-in: only @Expose properties (id, name) are output, while password stays hidden.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "What body does this filter send for a thrown NotFoundException(\"Cat 5 missing\")?\n\n```\n@Catch(NotFoundException)\ncatch(exception: NotFoundException, host: ArgumentsHost) {\n  const res = host.switchToHttp().getResponse();\n  res.status(404).json({ statusCode: 404, message: exception.message });\n}\n```",
    "options": [
      "{ \"statusCode\": 404, \"message\": \"Cat 5 missing\" }",
      "Nest's default { statusCode: 404, message: [\"Cat 5 missing\"], error: \"Not Found\" }",
      "An empty body with status 200",
      "A redirect to /cats/5"
    ],
    "correctIndex": 0,
    "explanation": "The filter hand-writes the response via the platform response object, so the client receives exactly the JSON it sends.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "What does this interceptor do to successful responses?\n\n```\nintercept(ctx, next) {\n  return next.handle().pipe(catchError((err) => { throw err; }));\n}\n```",
    "options": [
      "Logs and swallows all exceptions",
      "Transforms results into empty objects",
      "Converts errors into 200 responses carrying the error",
      "Passes successful values through unchanged; errors are rethrown as-is"
    ],
    "correctIndex": 3,
    "explanation": "catchError only sees failures, and rethrowing leaves error handling to filters; successful emissions flow through untouched.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "exception-filters"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "What does this forRootAsync factory receive?\n\n```\nTypeOrmModule.forRootAsync({\n  imports: [ConfigModule],\n  inject: [ConfigService],\n  useFactory: (config: ConfigService) => ({ type: \"postgres\", host: config.get(\"DB_HOST\") }),\n})\n```",
    "options": [
      "Command-line arguments process.argv",
      "The ConfigService instance, used to build the TypeORM options",
      "The HTTP request object",
      "An already-connected DataSource"
    ],
    "correctIndex": 1,
    "explanation": "forRootAsync resolves its dependencies from imports/inject and passes them to useFactory, enabling options built from configuration services.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "configuration",
      "typeorm"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "What does this call return for an existing id?\n\n```\nconst saved = await this.repo.save(this.repo.create({ name: \"Tom\" }));\n```",
    "options": [
      "The number of affected rows (1)",
      "undefined, because save only inserts silently",
      "The persisted Cat entity including its generated primary key",
      "A Promise that resolves only after manual flush()"
    ],
    "correctIndex": 2,
    "explanation": "create() builds an unsaved instance and save() persists it, resolving to the entity with generated identifiers; row counts come from update/delete result objects instead.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "How does Prisma schema validation differ from Nest's ValidationPipe in a typical stack?",
    "options": [
      "Prisma validates data against the database schema at the client/query layer, while ValidationPipe validates incoming DTOs at the HTTP boundary",
      "ValidationPipe writes Prisma migrations",
      "Prisma schema checks enforce class-validator decorators on DTOs",
      "They are the same mechanism applied twice"
    ],
    "correctIndex": 0,
    "explanation": "The two layers guard different boundaries: DTO validation shapes HTTP input, Prisma checks queries against the data model; neither performs the other's job.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "validation",
      "dto"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "What does MongooseModule.forRootAsync provide that forRoot does not?",
    "options": [
      "Connection pooling disabled by default",
      "Automatic schema migrations on startup",
      "Options built asynchronously from injected providers, such as ConfigService, before connecting",
      "A second independent MongoDB server"
    ],
    "correctIndex": 2,
    "explanation": "The async variant resolves dependencies (imports/inject) and feeds them to useFactory for the connection URI/options, mirroring forRootAsync patterns elsewhere.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "configuration"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Why inject a repository token instead of the DataSource in most Nest services?",
    "options": [
      "DataSource cannot be injected in Nest at all",
      "The repository is scoped to one entity and hides query details behind a collection-like API",
      "Repositories are created per request automatically",
      "Injecting DataSource forces synchronize: true"
    ],
    "correctIndex": 1,
    "explanation": "forFeature registers a per-entity repository so services depend on a narrow API; DataSource injection is possible but broader, and scope/synchronize are unrelated.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "What must hold for two writes to be atomic in a TypeORM transaction?",
    "options": [
      "The HTTP request must carry an idempotency key",
      "Both writes must be GET requests",
      "Either write may use the default repository outside the callback",
      "Both run through the transactional manager/entity manager inside the same callback scope"
    ],
    "correctIndex": 3,
    "explanation": "Atomicity requires all participating operations to use the transaction's manager before commit; writes via the default repository escape the transaction.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "typeorm"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "What happens to a cached entry when its TTL expires?",
    "options": [
      "The handler throws CacheMissException",
      "The next request is a miss, the handler re-runs, and a fresh entry may be stored",
      "The entry is served forever until the app restarts",
      "All cached entries are flushed immediately"
    ],
    "correctIndex": 1,
    "explanation": "TTL expiry makes subsequent lookups miss and repopulate through the handler/interceptor; expiry does not flush unrelated keys or raise exceptions.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Why validate environment variables at startup with a schema?",
    "options": [
      "Validation populates the database schema automatically",
      "Validated values become HTTP response headers",
      "Schema validation replaces ConfigModule entirely",
      "Invalid or missing configuration fails fast before the server accepts traffic, instead of failing obscurely later"
    ],
    "correctIndex": 3,
    "explanation": "Env validation (for example with Joi or zod) crashes boot on bad config, giving operators a clear error; it does not touch persistence, headers, or module loading itself.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration",
      "bootstrapping"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "What does setting a custom log level filter on the Logger achieve?",
    "options": [
      "Messages below the configured level are suppressed while higher-severity ones are emitted",
      "HTTP status codes below 400 become errors",
      "Database queries are logged automatically",
      "Every message is duplicated to all transports"
    ],
    "correctIndex": 0,
    "explanation": "Level filtering gates emission by severity (verbose/debug/log/warn/error), so a warn-level logger drops routine log/debug lines; transports and ORM logging are separate settings.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "What does a JWT strategy's validate(payload) typically return?",
    "options": [
      "The user's password hash",
      "The raw encoded token string",
      "A principal object (such as user id and roles) distilled from the decoded token payload, attached to req.user",
      "A newly signed access token"
    ],
    "correctIndex": 2,
    "explanation": "validate() shapes the authenticated principal downstream code uses; signing happens at login, and sensitive fields such as password hashes are intentionally excluded.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Which pattern combines role checks with resource-level rules?",
    "options": [
      "Middleware that checks only the Authorization header syntax",
      "A pipe that validates the request body shape",
      "An interceptor that caches the response per role",
      "A guard that reads role metadata via Reflector and additionally inspects the loaded resource and current user"
    ],
    "correctIndex": 3,
    "explanation": "Role metadata answers which roles may call this, while ownership/ability checks need the principal and resource inside a guard; pipes and interceptors serve other stages.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards",
      "decorators"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "What does @WebSocketServer() inject into a gateway?",
    "options": [
      "A single connected client socket",
      "The underlying socket server instance for broadcasting to clients",
      "The gateway's module instance",
      "The HTTP server of the Nest application"
    ],
    "correctIndex": 1,
    "explanation": "@WebSocketServer exposes the socket server object so handlers can emit to rooms or all clients; a single client is obtained with @ConnectedSocket instead.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets",
      "decorators"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "In code-first GraphQL, what must a field type class carry for Nest to emit it?",
    "options": [
      "Swagger @ApiProperty metadata",
      "Only a TypeORM @Entity decorator",
      "Decorators such as @ObjectType and @Field describing the type and its fields",
      "An .graphql file entry per class"
    ],
    "correctIndex": 2,
    "explanation": "Code-first derives SDL from GraphQL decorators and reflected types; entity and Swagger decorators belong to other layers.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "decorators"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "What does @Timeout(5000) do on a provider method?",
    "options": [
      "It runs the method once after a 5-second delay when the application starts",
      "It cancels the method if it takes longer than 5 seconds",
      "It repeats the method every 5 seconds indefinitely",
      "It sets a 5-second timeout on HTTP responses"
    ],
    "correctIndex": 0,
    "explanation": "@Timeout schedules a single delayed execution via the scheduler registry; repetition is @Interval/@Cron, and response timeouts are interceptor territory.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "What is the role of a @Processor-decorated class in Bull integration?",
    "options": [
      "It registers cron expressions for the queue",
      "It serializes responses returned to HTTP clients",
      "It consumes jobs from a named queue and processes them asynchronously in workers",
      "It enqueues HTTP requests into the queue"
    ],
    "correctIndex": 2,
    "explanation": "Processors are the worker side of a queue: they pick up named jobs and run handlers outside the request cycle.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "How do you assert that a provider is a singleton within one testing module?",
    "options": [
      "Retrieve it twice with module.get(token) and expect both references to be identical",
      "Assert the constructor ran exactly once per test file",
      "Call compile() twice and compare the builders",
      "Check that the provider class file is imported once"
    ],
    "correctIndex": 0,
    "explanation": "Within one compiled container a default-scoped provider resolves to the same instance, so two get() calls return the same reference; recompiling creates a new container.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "What should an e2e spec do with app.close() in afterAll?",
    "options": [
      "It is optional because Jest kills the process anyway",
      "It deletes the testing module from the file system",
      "It rolls back the test database automatically",
      "Close the application so open servers/handles do not keep Jest running"
    ],
    "correctIndex": 3,
    "explanation": "Closing the app releases the HTTP server and lifecycle resources so the test process can exit cleanly; database cleanup is a separate concern.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "What does nest info report in a Nest project?",
    "options": [
      "The current database schema",
      "Environment and dependency versions useful for bug reports",
      "Generated OpenAPI paths",
      "A list of all registered routes"
    ],
    "correctIndex": 1,
    "explanation": "nest info prints runtime, OS, and package versions to include in issues; routes and schemas come from other tooling.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "What does @ApiBearerAuth() on a controller indicate in the OpenAPI document?",
    "options": [
      "Endpoints require a bearer token, shown with an Authorization scheme in the docs UI",
      "Swagger UI will log users in automatically",
      "Nest automatically validates JWTs on those routes",
      "The controller is only reachable over HTTPS"
    ],
    "correctIndex": 0,
    "explanation": "@ApiBearerAuth documents the security scheme for consumers and the UI; actual enforcement still comes from guards such as AuthGuard.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "authentication"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "What does a hybrid application created with connectMicroservice() enable?",
    "options": [
      "Two separate processes sharing one module",
      "Automatic conversion of HTTP routes into message patterns",
      "A WebSocket gateway without declaring one",
      "One Nest process serving both HTTP routes and microservice message handlers"
    ],
    "correctIndex": 3,
    "explanation": "Hybrid apps attach microservice listeners to an existing HTTP application instance; transports and patterns remain distinct from HTTP routes.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices",
      "bootstrapping"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "How does getHandler() differ from getClass() on ExecutionContext?",
    "options": [
      "Both return the same object in every transport",
      "getHandler() returns the route handler method being executed, while getClass() returns the controller (or gateway/resolver) class",
      "getClass() returns the module class that owns the provider",
      "getHandler() returns the HTTP handler for the server; getClass() returns the DTO class"
    ],
    "correctIndex": 1,
    "explanation": "Enhancers use getHandler()/getClass() to read metadata placed on either the method or its class; the other pairs describe different artefacts entirely.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "decorators"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Where should a global filter live in binding precedence relative to a route-specific @UseFilters filter?",
    "options": [
      "Only one of them can ever be registered",
      "Global filters always override route filters",
      "The route-specific filter is more specific and takes precedence for that route",
      "Registration order alone decides, regardless of scope"
    ],
    "correctIndex": 2,
    "explanation": "Specificity wins: @UseFilters on the handler/controller applies before global filters for that route, while globals catch everything else.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Why bundle related providers, controllers, and imports into one feature module?",
    "options": [
      "It defines a cohesive unit with explicit exports, so other modules depend only on its public surface",
      "Modules exist solely to satisfy the CLI generator",
      "Grouping modules lets Nest skip dependency registration",
      "Feature modules must always be global"
    ],
    "correctIndex": 0,
    "explanation": "A feature module encapsulates its internals and publishes only exported providers, which keeps cross-module dependencies explicit and replaceable.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "What does @HttpCode(204) on a DELETE handler change?",
    "options": [
      "All DELETE handlers in the app return 204",
      "The response body is forced to contain the string 204",
      "The success status becomes 204 No Content instead of Nest's default for that method",
      "The handler is removed from routing"
    ],
    "correctIndex": 2,
    "explanation": "@HttpCode overrides the default status (201 for POST, 200 for most others); 204 responses carry no body by HTTP semantics.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "What does useFactory receive when its inject array lists tokens?",
    "options": [
      "No arguments; factories must call module.get themselves",
      "Resolved values for those tokens, in the listed order, as factory arguments",
      "The module instance that declared the provider",
      "HTTP request and response objects"
    ],
    "correctIndex": 1,
    "explanation": "The inject list is resolved by the container and supplied positionally to useFactory, enabling factories that compose other providers.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "When does Nest throw UnknownDependenciesException?",
    "options": [
      "When a provider is registered twice with the same class",
      "When an HTTP handler returns undefined",
      "When a global filter catches an error",
      "When a constructor dependency has no matching provider visible in the module"
    ],
    "correctIndex": 3,
    "explanation": "Resolution fails at startup if a required parameter type/token is not provided (directly or via exports); duplicate classes and handler behaviour are unrelated.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Why keep controllers thin and delegate to services in Nest applications?",
    "options": [
      "Thin controllers make DTO validation unnecessary",
      "Handlers stay focused on HTTP concerns while reusable, testable business logic lives in injectable services",
      "Services are automatically exposed as routes",
      "Controllers cannot call other providers in Nest"
    ],
    "correctIndex": 1,
    "explanation": "Delegation separates transport from use cases, letting services be reused by gateways, resolvers, and tests without HTTP plumbing.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "controllers"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "What does passing a custom ExpressAdapter to NestFactory.create change?",
    "options": [
      "It forces the application onto port 80",
      "It replaces the DI container with Express middleware",
      "It disables all Nest decorators on handlers",
      "Nest runs on Express through that adapter instance instead of instantiating its default one"
    ],
    "correctIndex": 3,
    "explanation": "The platform adapter abstracts the underlying HTTP engine (Express or Fastify); swapping it changes the server implementation, not DI or routing semantics.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Which hook is appropriate for releasing a database connection pool?",
    "options": [
      "onModuleDestroy (and shutdown hooks during termination signals)",
      "onApplicationBootstrap, because it runs last at startup",
      "onModuleInit, because it runs per request",
      "No hook; pools must be closed manually in handlers"
    ],
    "correctIndex": 0,
    "explanation": "Destroy/shutdown hooks run when the module/context closes, which is when pools should be drained and connections released.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "database"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "What does next() do inside functional middleware?",
    "options": [
      "It resolves the route handler immediately",
      "It sends a 204 response",
      "It hands control to the next middleware or pipeline stage",
      "It starts the next HTTP request"
    ],
    "correctIndex": 2,
    "explanation": "Calling next() continues the chain; omitting it without ending the response stalls the request, and handler invocation happens later in the pipeline.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "How do multiple pipes bound to one parameter compose?",
    "options": [
      "They are sorted alphabetically by class name",
      "They run in parallel and results are merged",
      "Only the first pipe in the array is executed",
      "They run sequentially as a chain, each receiving the previous pipe's output"
    ],
    "correctIndex": 3,
    "explanation": "Pipe chains transform values sequentially: each pipe's output becomes the next pipe's input, so a later pipe sees the already-transformed value rather than the raw parameter.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "What should a guard do when required roles metadata is absent?",
    "options": [
      "Always deny with 403",
      "Allow the request (return true) if the route is intentionally unprotected, after authentication checks",
      "Throw a 500 error asking for metadata",
      "Redirect to a login page automatically"
    ],
    "correctIndex": 1,
    "explanation": "When no roles metadata exists the guard has nothing to enforce beyond authentication, so it allows; routes wanting protection opt in with metadata.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "authorization"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "What does createParamDecorator's factory receive as its second argument?",
    "options": [
      "The HTTP response object alone",
      "A ConfigService instance",
      "The ExecutionContext for the current handler invocation",
      "The module providers array"
    ],
    "correctIndex": 2,
    "explanation": "The factory signature is (data, ctx), where ctx exposes switchToHttp/Rpc/Ws for extracting values such as req.user.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "How are optional route parameters declared in Nest?",
    "options": [
      "With a \"?\" suffix on the parameter name in the path, such as :id?",
      "With a wildcard * segment",
      "By writing :id(optional) in the path",
      "By making the handler argument optional in TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Nest/Express syntax marks optional segments with ?, so /cats/:id? matches both /cats and /cats/5; TypeScript optionality does not change the route pattern.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "What does @Session() inject in an Express-backed Nest app?",
    "options": [
      "The HTTP response session cookie string only",
      "A database session from TypeORM",
      "The session object stored for the current request (when session middleware is configured)",
      "The module-level provider instance"
    ],
    "correctIndex": 2,
    "explanation": "@Session() reads req.session, which exists only if session middleware (for example express-session) was mounted; it is not a database abstraction.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Why define response DTOs separately from entities?",
    "options": [
      "To control exactly which fields are exposed and their shape, independent of storage details",
      "Response DTOs automatically encrypt sensitive fields",
      "Separation lets TypeORM skip serialization entirely",
      "Entities cannot be returned by Nest handlers at all"
    ],
    "correctIndex": 0,
    "explanation": "Response DTOs decouple the API contract from persistence, so internal columns never leak by accident; field filtering is done with mapping/serialization, not encryption magic.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "serialization"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "What does skipMissingProperties: true make ValidationPipe do?",
    "options": [
      "Disable class-validator for nested objects only",
      "Skip validation for the entire request body",
      "Treat missing properties as null database values",
      "Allow DTO properties that are absent (undefined) to pass validation, enabling partial payloads"
    ],
    "correctIndex": 3,
    "explanation": "With skipMissingProperties, undefined fields are not validated, which suits PATCH semantics; present-but-invalid values still fail.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "When is @SerializeOptions type-specific metadata useful?",
    "options": [
      "It enables caching for that endpoint",
      "When one endpoint must serialize a result as a specific DTO class different from its inferred type",
      "It converts the DTO into a database entity",
      "It marks the endpoint as authenticated"
    ],
    "correctIndex": 1,
    "explanation": "@SerializeOptions({ type: SomeDto }) tells ClassSerializerInterceptor which class to instantiate for plain-to-class conversion on that route.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "What does ArgumentsHost give an exception filter beyond the request?",
    "options": [
      "Accessors to the platform-specific objects (getRequest/getResponse for HTTP, getData/getContext for RPC)",
      "The list of registered providers",
      "The compiled OpenAPI document",
      "A promise for the final HTTP response"
    ],
    "correctIndex": 0,
    "explanation": "ArgumentsHost abstracts transport details so one filter API works across HTTP, RPC, and WebSocket contexts.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters",
      "execution-context"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "What RxJS operator is commonly used to log a response after the handler completes?",
    "options": [
      "debounce() on the response stream",
      "filter() on the request headers",
      "scan() over module providers",
      "tap(), placed on the Observable returned by next.handle()"
    ],
    "correctIndex": 3,
    "explanation": "tap observes each emission (logging, timing) without changing it; filtering or scanning would alter/control the stream instead.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "logging"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "What does TypeOrmModule.forFeature register that forRoot does not?",
    "options": [
      "A second database root connection",
      "Per-module repository/entity providers for the listed entities, reusing the root connection",
      "HTTP controllers mirroring the entities",
      "Automatic migrations per feature"
    ],
    "correctIndex": 1,
    "explanation": "forRoot establishes the connection once at the root; forFeature exposes entity repositories inside each feature module.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "How are column defaults and generated values typically declared on a TypeORM entity?",
    "options": [
      "Through controller @Query defaults",
      "Via ConfigService keys named after columns",
      "With decorators such as @PrimaryGeneratedColumn for ids and @Column({ default: ... }) for defaults",
      "By writing SQL only in migrations and never on the class"
    ],
    "correctIndex": 2,
    "explanation": "Entity decorators carry metadata TypeORM uses for schema and value generation; migrations complement this for production schema evolution.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "What does prisma.$transaction([...]) guarantee for a batch of writes?",
    "options": [
      "All operations in the array commit together or none do",
      "The batch is executed lazily on next request only",
      "Each operation commits independently as it finishes",
      "Operations run in parallel without locking"
    ],
    "correctIndex": 0,
    "explanation": "The array form runs the listed operations inside one transaction; interactive transactions use a callback instead.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "transactions"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "What does @Prop() mark on a Mongoose schema class?",
    "options": [
      "An HTTP request property extracted by a decorator",
      "A provider to inject into services",
      "A document property included in the generated Mongoose schema",
      "A field excluded from serialization"
    ],
    "correctIndex": 2,
    "explanation": "@Prop() fields become schema paths when SchemaFactory builds the definition; HTTP extraction and DI use different decorators.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "When is writing a custom repository class preferable to using Repository<T> directly?",
    "options": [
      "Repositories cannot be injected without a subclass",
      "When the entity needs reusable, named queries that would otherwise be duplicated across services",
      "Custom repositories automatically add HTTP routes",
      "When the entity has no database table"
    ],
    "correctIndex": 1,
    "explanation": "A dedicated repository centralizes entity-specific queries behind a domain API; plain Repository injection remains valid for simple CRUD.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "What happens to in-process side effects (emails, cache writes) if a transaction containing them rolls back?",
    "options": [
      "Side effects inside the callback are queued until commit by TypeORM",
      "Nest rolls back emails and cache entries too",
      "The transaction retries side effects after commit",
      "They are NOT undone automatically; only database writes roll back, so side effects must be deferred/outboxed"
    ],
    "correctIndex": 3,
    "explanation": "DB transactions cover DB state only; external effects need patterns such as transactional outbox or publishing after commit.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "How can a handler explicitly invalidate a cache key with CacheManager?",
    "options": [
      "By decorating the mutating handler with @CacheInvalidate()",
      "By calling cacheManager.del(key) (or reset for all keys) when data changes",
      "TTL automatically invalidates on any POST",
      "The interceptor deletes keys whose handler changed"
    ],
    "correctIndex": 1,
    "explanation": "Explicit deletion through the injected cache manager is the mechanism; Nest provides no magic invalidation decorator for arbitrary mutations.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "What does isGlobal: true on ConfigModule.forRoot change?",
    "options": [
      "The .env file becomes optional",
      "All configuration values are exposed publicly over HTTP",
      "Environment variables are loaded twice",
      "ConfigService becomes injectable everywhere without importing ConfigModule in each module"
    ],
    "correctIndex": 3,
    "explanation": "A global config module registers ConfigService application-wide; loading and exposure semantics are unchanged.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration",
      "modules"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "How can Nest's Logger output be redirected to a structured (JSON) logger such as pino/winston?",
    "options": [
      "By supplying a custom logger instance implementing the LoggerService interface via useLogger",
      "Route handlers must call process.stdout.write",
      "By setting an environment flag only",
      "LoggingInterceptor converts all logs to JSON automatically"
    ],
    "correctIndex": 0,
    "explanation": "Any object satisfying LoggerService (log/error/warn/debug/verbose) can replace the built-in logger during bootstrap.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "bootstrapping"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Why store only a hash of refresh tokens rather than the token itself?",
    "options": [
      "Hashes are shorter and save bandwidth",
      "Refresh tokens cannot be hashed technically",
      "A database leak then does not reveal usable refresh tokens, mirroring password hashing",
      "Clients compare hashes during refresh automatically"
    ],
    "correctIndex": 2,
    "explanation": "Storing a hash lets the server verify presented tokens without keeping bearer secrets at rest in usable form.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "What is the difference between authentication and authorization in a Nest request?",
    "options": [
      "Authentication checks roles, authorization checks passwords",
      "Authorization runs in middleware before authentication",
      "They are synonyms; guards handle both identically",
      "Authentication establishes who the user is; authorization decides what that identity may do"
    ],
    "correctIndex": 3,
    "explanation": "401-stage identity verification precedes permission decisions; a route can be authenticated yet still return 403 when unauthorized.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "authentication"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "What does leaving a room mean for a socket client in a Nest gateway?",
    "options": [
      "The socket is moved to the default namespace",
      "client.leave(room) removes that socket from the room so it stops receiving room broadcasts",
      "The client is disconnected from the server entirely",
      "The room is deleted for all members"
    ],
    "correctIndex": 1,
    "explanation": "Room membership is per-socket subscription state; leaving affects only that client and does not tear down its connection or the room.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "What GraphQL operation does this resolver expose?\n\n```\n@Resolver(() => Cat)\nexport class CatsResolver {\n  @Mutation(() => Cat)\n  createCat(@Args(\"input\") input: CreateCatInput) { return this.cats.create(input); }\n}\n```",
    "options": [
      "A query named cats returning a list",
      "A REST POST /cats endpoint",
      "A mutation createCat accepting an input argument and returning a Cat",
      "A subscription streaming new cats"
    ],
    "correctIndex": 2,
    "explanation": "@Mutation makes the field a write operation in the schema; queries and subscriptions use their own decorators, and GraphQL resolvers are not HTTP routes.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "When does cleanup run with this registration?\n\n```\n@Interval(5_000)\ncleanup() { this.cache.clear(); }\n```",
    "options": [
      "Every 5 seconds after the application starts",
      "Every 5 minutes",
      "Only while an HTTP request is in flight",
      "Once, 5 seconds after startup, then never again"
    ],
    "correctIndex": 0,
    "explanation": "@Interval repeats the method on the given millisecond period for the lifetime of the provider.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "What happens when this processor handles the email job?\n\n```\n@Processor(\"mail\")\nexport class MailProcessor {\n  @Process(\"welcome\")\n  handleWelcome(job: Job<{ to: string }>) { return this.mailer.sendWelcome(job.data.to); }\n}\n```",
    "options": [
      "The email is sent synchronously inside queue.add",
      "An HTTP response is sent to the job producer",
      "sendWelcome is called with the job payload's to address, asynchronously in the worker",
      "The job is scheduled as a cron task"
    ],
    "correctIndex": 2,
    "explanation": "@Process binds the handler to the welcome job name on the mail queue; processing happens in the worker, decoupled from the producer's request.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "What does this assertion verify?\n\n```\nconst module = await Test.createTestingModule({ providers: [CatsService] }).compile();\nconst service = module.get<CatsService>(CatsService);\nexpect(service).toBeDefined();\n```",
    "options": [
      "The testing container built CatsService successfully",
      "The CatsService constructor ran zero times",
      "module.get returns a mock by default",
      "compile() registered an HTTP server"
    ],
    "correctIndex": 0,
    "explanation": "compile() instantiates the provider graph, and get() retrieves the resolved service instance for assertions.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "What does this spec assert about POST /cats?\n\n```\nawait request(app.getHttpServer()).post(\"/cats\").send({ name: \"Tom\" }).expect(201);\n```",
    "options": [
      "supertest starts a second server on port 3000",
      "The response body equals the string Tom",
      "The request is rejected because POST is unsafe in tests",
      "Creating a cat returns HTTP 201 Created"
    ],
    "correctIndex": 3,
    "explanation": "expect(201) asserts Nest's default POST success status; the actual server comes from app.getHttpServer().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Which command generates this service and its spec file?\n\n```\n// nest g service cats\ncats.service.ts\ncats.service.spec.ts\n```",
    "options": [
      "nest start --service cats",
      "nest generate service cats (nest g service cats)",
      "nest new service cats",
      "nest build cats"
    ],
    "correctIndex": 1,
    "explanation": "The generate schematic creates the service plus its spec by default; new/start/build perform different project-level actions.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "testing"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "What does this builder configure in the document?\n\n```\nnew DocumentBuilder().setTitle(\"Cats API\").setVersion(\"1.0\").addBearerAuth().build()\n```",
    "options": [
      "Title, version, and a bearer-auth security scheme for the generated OpenAPI document",
      "Runtime JWT validation for all routes",
      "A database connection named Cats API",
      "The HTTP server port and host"
    ],
    "correctIndex": 0,
    "explanation": "DocumentBuilder assembles metadata consumed by SwaggerModule.createDocument; enforcement remains in guards.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "authentication"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "What does this handler return for payload [5, 5]?\n\n```\n@MessagePattern({ cmd: \"sum\" })\nsum(data: number[]): number { return data.reduce((acc, x) => acc + x, 0); }\n```",
    "options": [
      "The array [5, 5] unchanged",
      "An event broadcast to every client",
      "200 with an empty body",
      "10, sent back to the client that sent the sum command"
    ],
    "correctIndex": 3,
    "explanation": "Message-pattern handlers reply to their caller with the computed value; object patterns match on the cmd property in the message.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "What does this interceptor read from the context?\n\n```\nconst handler = context.getHandler();\nconst cls = context.getClass();\n```",
    "options": [
      "DTO classes used by the handler",
      "The controller method function and the controller class it belongs to",
      "The request and response objects",
      "Provider tokens registered in the module"
    ],
    "correctIndex": 1,
    "explanation": "getHandler()/getClass() expose reflective targets for metadata lookup, distinct from transport objects obtained via switchToHttp().",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "interceptors"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Where is this filter applied for every route?\n\n```\n@Module({\n  providers: [{ provide: APP_FILTER, useClass: AllExceptionsFilter }],\n})\nexport class AppModule {}\n```",
    "options": [
      "Only in AppModule's own controllers",
      "As a provider available for injection only",
      "Globally, because APP_FILTER registers it as an application-wide filter",
      "Only during bootstrap, never at runtime"
    ],
    "correctIndex": 2,
    "explanation": "The APP_FILTER token binds the class as a global enhancer through the DI registration, unlike a plain provider entry.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Which providers can OrdersService inject from this setup?\n\n```\n@Module({ imports: [PaymentsModule], providers: [OrdersService] })\n// PaymentsModule exports: [PaymentsService]\n```",
    "options": [
      "PaymentsService, because it is exported by the imported PaymentsModule",
      "PaymentsModule's controllers",
      "Nothing, because imports only load routes",
      "Every provider declared inside PaymentsModule, exported or not"
    ],
    "correctIndex": 0,
    "explanation": "Imported modules contribute exactly their exported providers to the consumer's injection scope.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "dependency-injection"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "What status and body does this POST return by default?\n\n```\n@Post(\"cats\")\ncreate(@Body() dto: CreateCatDto) { return dto; }\n```",
    "options": [
      "400 unless every field is a string",
      "200 OK with an empty body",
      "201 Created with the returned DTO as JSON body",
      "204 No Content with the DTO dropped"
    ],
    "correctIndex": 2,
    "explanation": "Nest defaults POST handlers to 201 and serializes the return value (unless @HttpCode/@Res change that behaviour).",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "What value does this factory inject into users of the TOKEN token?\n\n```\n{ provide: TOKEN, useFactory: () => ({ url: \"db://local\" }), inject: [] }\n```",
    "options": [
      "The class TOKEN instantiated with no arguments",
      "A fresh object { url: \"db://local\" } built by calling the factory",
      "The string \"TOKEN\" itself",
      "undefined, because useFactory needs a class"
    ],
    "correctIndex": 1,
    "explanation": "useFactory's return value becomes the provider instance; dependency tokens listed in inject are passed as arguments.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "What is injected into repo here?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@Inject(\"CAT_REPO\") private repo: CatRepository) {}\n}\n```",
    "options": [
      "The module class CatsModule",
      "Any class whose name contains CAT_REPO",
      "A new CatRepository created with new, bypassing the container",
      "The provider registered under the \"CAT_REPO\" token in the module"
    ],
    "correctIndex": 3,
    "explanation": "@Inject(token) resolves by token, which is how custom/string/symbol providers are consumed.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "What does this service method return for price 100?\n\n```\n@Injectable()\nexport class PricingService {\n  withDiscount(price: number) { return price * 0.9; }\n}\n```",
    "options": [
      "The string \"90.0\"",
      "90",
      "100, because services cannot transform values",
      "A Promise<90> that never resolves"
    ],
    "correctIndex": 1,
    "explanation": "The method multiplies synchronously and returns the number 90.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "What does this line do before listen?\n\n```\nconst app = await NestFactory.create(AppModule);\napp.enableCors();\nawait app.listen(3000);\n```",
    "options": [
      "It only compiles CORS types at build time",
      "It starts a microservice with CORS transport",
      "It registers a global pipe as a side effect",
      "Enables CORS handling on the HTTP adapter, then starts listening on port 3000"
    ],
    "correctIndex": 3,
    "explanation": "enableCors configures response CORS headers/middleware on the adapter before the server starts accepting requests.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "What runs when this app closes via app.close() in code/tests?\n\n```\nclass DbService implements OnModuleDestroy, OnApplicationShutdown {\n  onModuleDestroy() { console.log(\"destroy\"); }\n  onApplicationShutdown() { console.log(\"shutdown\"); }\n}\n```",
    "options": [
      "onModuleDestroy, then onApplicationShutdown, as the context tears down",
      "Neither hook, because close() skips lifecycle",
      "Both hooks in reverse alphabetical order",
      "onApplicationShutdown only, once per file"
    ],
    "correctIndex": 0,
    "explanation": "Closing triggers the shutdown sequence in lifecycle order, letting providers release resources deterministically.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "bootstrapping"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Which requests log through this middleware?\n\n```\nconsumer.apply(LoggerMiddleware).forRoutes({ path: \"cats\", method: RequestMethod.GET });\n```",
    "options": [
      "Requests matching the LoggerMiddleware class name",
      "All methods on every controller",
      "Only GET requests to the cats route",
      "POST /cats only, because logging is write-oriented"
    ],
    "correctIndex": 2,
    "explanation": "forRoutes narrows application to the specified path+method combination registered in configure().",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "What does this handler receive for GET /items/abc?\n\n```\n@Get(\":id\")\nfindOne(@Param(\"id\", ParseIntPipe) id: number) { return id; }\n```",
    "options": [
      "NaN passed to the handler",
      "The string \"abc\" unchanged",
      "0 as a fallback integer",
      "A 400 Bad Request; the handler never runs"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe throws BadRequestException for non-numeric input before the handler executes.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Who reaches this handler?\n\n```\n@UseGuards(JwtAuthGuard, RolesGuard)\n@Roles(\"admin\")\n@Get(\"stats\")\nstats() { return \"stats\"; }\n```",
    "options": [
      "Anyone who passes only RolesGuard, because order is irrelevant",
      "Only authenticated admins: the JWT guard authenticates and the roles guard checks metadata",
      "No one, because two guards cannot be combined",
      "Any authenticated user, because JwtAuthGuard returns true"
    ],
    "correctIndex": 1,
    "explanation": "Guards compose in order: authentication populates req.user, then the roles guard compares Reflector metadata against it.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "authorization",
      "authentication"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "What value lands in userId for GET /users/9 with a valid token whose payload sub is 31?\n\n```\nconst CurrentUserId = createParamDecorator((_d, ctx) => ctx.switchToHttp().getRequest().user?.sub);\n@Get(\":id\")\nshow(@Param(\"id\") _id: string, @CurrentUserId() userId: number) { return userId; }\n```",
    "options": [
      "The whole user object",
      "\"9\", from the route parameter",
      "31, from the authenticated user's token payload stored on req.user",
      "undefined, because sub is not on the request"
    ],
    "correctIndex": 2,
    "explanation": "The decorator reads req.user.sub placed by the auth strategy, independent of the :id route parameter.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "authentication",
      "request-objects"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Which handler runs for GET /cats?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get(\":id\")\n  byId() { return \"byId\"; }\n  @Get()\n  all() { return \"all\"; }\n}\n```",
    "options": [
      "all(), because GET /cats has no id segment for :id to match",
      "byId() with id undefined",
      "Both handlers run and responses merge",
      "Neither; Nest throws an ambiguous-route error at startup"
    ],
    "correctIndex": 0,
    "explanation": "The parameterised route requires a segment, so the bare collection route matches GET /cats.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "What does this handler return for ?q=shoes&page=2?\n\n```\n@Get(\"search\")\nsearch(@Query() query: { q?: string; page?: string }) { return query.q; }\n```",
    "options": [
      "undefined, because @Query reads the body",
      "A number 2 from the page field",
      "\"shoes\"",
      "The full query object { q: \"shoes\", page: \"2\" }"
    ],
    "correctIndex": 2,
    "explanation": "@Query() without a key returns the whole parsed query map, and .q selects the search term as a string.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Which payload is rejected by this DTO with a global ValidationPipe?\n\n```\nclass CreateUserDto {\n  @IsString() name: string;\n  @IsEmail() email: string;\n}\n// POST { \"name\": \"Ann\", \"email\": \"not-an-email\" }\n```",
    "options": [
      "The request fails with 400 because email fails @IsEmail()",
      "ValidationPipe converts the email using @Type automatically",
      "The handler runs and email is coerced to a valid address",
      "Only name is stored and email silently dropped"
    ],
    "correctIndex": 0,
    "explanation": "class-validator checks each decorated property; a failed @IsEmail() produces BadRequestException before the handler.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "With whitelist: true, what does the handler receive for { \"name\": \"Ann\", \"isAdmin\": true } when the DTO declares only name?\n\n```\nclass Dto { @IsString() name: string; }\n```",
    "options": [
      "{ name: \"Ann\", isAdmin: true } unchanged",
      "A 400 error because unknown fields exist",
      "undefined, because the payload is discarded entirely",
      "{ name: \"Ann\" } — isAdmin is stripped before the handler"
    ],
    "correctIndex": 3,
    "explanation": "whitelist removes undeclared properties; rejecting them instead would require forbidNonWhitelisted: true.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "What JSON does this endpoint return with ClassSerializerInterceptor applied globally?\n\n```\n@Get(\"me\")\nme() {\n  const dto = new UserDto(); dto.name = \"Ann\"; dto.password = \"secret\"; return dto;\n}\n// @Exclude() on password, @Expose() on name\n```",
    "options": [
      "{\"name\":\"Ann\",\"password\":\"secret\"} as a string",
      "{ \"name\": \"Ann\" }",
      "An empty object because the DTO is a class instance",
      "{ \"name\": \"Ann\", \"password\": \"secret\" }"
    ],
    "correctIndex": 1,
    "explanation": "The interceptor serializes through class-transformer, so excluded fields never reach the wire even though they exist on the instance.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "What status does the client receive when this filter handles a BadRequestException?\n\n```\n@Catch(BadRequestException)\nfilter() { const res = ...; res.status(400).json({ error: \"bad\" }); }\n```",
    "options": [
      "400 with body { \"error\": \"bad\" }",
      "500, because BadRequestException bypasses filters",
      "Nest's default 400 body, because filters cannot override it",
      "200, because filters always succeed"
    ],
    "correctIndex": 0,
    "explanation": "A matching filter fully controls status and body for exceptions it catches.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "What does this interceptor add to the flow around the handler?\n\n```\nintercept(ctx, next) {\n  console.log(\"before\");\n  return next.handle().pipe(tap(() => console.log(\"after\")));\n}\n```",
    "options": [
      "Logs only during module initialization",
      "Blocks the handler from running",
      "Replaces the handler's return value with the log lines",
      "Logs before the handler runs and after it emits a value"
    ],
    "correctIndex": 3,
    "explanation": "next.handle() invokes the rest of the chain; code before it runs pre-handler and tap observes post-handler emissions.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Which token resolves this repository in CatsService?\n\n```\n@Module({ imports: [TypeOrmModule.forFeature([Cat])] })\n// constructor in CatsService:\nconstructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n```",
    "options": [
      "The DataSource token for the root connection",
      "The repository provider registered by forFeature for the Cat entity",
      "A provider named CatService itself",
      "A global CACHE_MANAGER token"
    ],
    "correctIndex": 1,
    "explanation": "forFeature registers the token @InjectRepository(Cat) resolves; the root connection DataSource is a different injection.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "What does this querybuilder call produce?\n\n```\nawait this.repo.createQueryBuilder(\"cat\")\n  .where(\"cat.active = :active\", { active: true })\n  .getMany();\n```",
    "options": [
      "A raw HTTP response listing cats",
      "A single Cat or null",
      "All Cat entities where active is true, as an array",
      "The number of matching rows"
    ],
    "correctIndex": 2,
    "explanation": "getMany() executes the built SELECT and resolves to an array of entities matching the bound parameter.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "What does this call return when no user matches?\n\n```\nconst user = await this.prisma.user.findUnique({ where: { id: 999 } });\n```",
    "options": [
      "null",
      "undefined, because Prisma never returns null",
      "An empty object {}",
      "A thrown NotFoundException automatically"
    ],
    "correctIndex": 0,
    "explanation": "findUnique resolves to the record or null when absent; throwing on missing records requires explicit handling (or findUniqueOrThrow).",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "What does this service method do with the injected model?\n\n```\nasync read(id: string) { return this.catModel.findById(id).lean().exec(); }\n```",
    "options": [
      "Creates a new Mongoose connection",
      "Validates an HTTP request against CatSchema",
      "Fetches one Cat document by _id as a plain JavaScript object",
      "Deletes the Cat document with that id"
    ],
    "correctIndex": 2,
    "explanation": "findById queries the collection, lean() returns plain objects instead of Mongoose documents, and exec() runs the query.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "What happens when this repository method is awaited?\n\n```\nasync remove(id: number) { return this.repo.delete(id); }\n```",
    "options": [
      "The table is dropped",
      "The row with that primary key is deleted and a DeleteResult with affected count is returned",
      "The entity is soft-deleted and still returned by find()",
      "An HTTP DELETE route is registered dynamically"
    ],
    "correctIndex": 1,
    "explanation": "repo.delete(id) issues a DELETE by primary key and resolves to a DeleteResult; soft delete uses softDelete() instead.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "What is the final state if the second statement inside this transaction fails?\n\n```\nawait manager.transaction(async (m) => {\n  await m.insert(Payment, payment);\n  await m.insert(Order, orderWithBadFk);\n});\n```",
    "options": [
      "Payment commits, order fails independently",
      "Only the order is retried automatically",
      "The transaction commits payment and logs a warning",
      "Neither insert persists: the payment is rolled back with the order"
    ],
    "correctIndex": 3,
    "explanation": "A throw inside the callback aborts and rolls back the whole unit of work, including the earlier payment insert.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "What does this handler code do on every request?\n\n```\nconst cached = await this.cache.get<number>(\"answer\");\nif (cached !== undefined) return cached;\nconst value = computeExpensive();\nawait this.cache.set(\"answer\", value, 60_000);\nreturn value;\n```",
    "options": [
      "Invalidate the answer key after each request",
      "Check-then-compute caching: serve the stored value, otherwise compute, store for 60s, and return it",
      "Force computation on every request regardless of cache state",
      "Register a global CacheInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "Manual cache-manager usage implements read-through behaviour with a millisecond TTL argument here.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "What does this return when DATABASE_URL is present in the environment?\\nthis.config.get<string>(\"DATABASE_URL\")",
    "options": [
      "A TypeORM DataSource built from the URL",
      "undefined permanently, because ConfigService only reads defaults",
      "The whole process.env object",
      "The DATABASE_URL string from the loaded configuration sources"
    ],
    "correctIndex": 3,
    "explanation": "ConfigService.get(key) returns the value for that key across env files and load factories; connection objects are built by modules from such values.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Which line writes at error level?\n\n```\nprivate readonly logger = new Logger(UsersService.name);\nthis.logger.error(\"failed to save user\");\n```",
    "options": [
      "this.logger.error(\"failed to save user\")",
      "new Logger(UsersService.name), because the constructor logs",
      "Logger result object printed by the handler",
      "No line; Nest's Logger has no error method"
    ],
    "correctIndex": 0,
    "explanation": "Logger exposes log/warn/error/debug/verbose methods matching levels; the constructor only binds context.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "What happens on POST /login with a wrong password through the local guard?\n\n```\n@UseGuards(AuthGuard(\"local\"))\n@Post(\"login\")\nlogin(@Request() req) { return req.user; }\n```",
    "options": [
      "500 because Passport throws a non-HTTP error",
      "The handler runs and must compare passwords itself",
      "401 Unauthorized; the handler never runs and req.user is not set",
      "200 with req.user undefined"
    ],
    "correctIndex": 2,
    "explanation": "Failed local authentication short-circuits with 401 before the controller, so credential comparison stays inside the strategy's validate.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Which user may call this route?\n\n```\n@UseGuards(RolesGuard)\n@Roles(\"editor\", \"admin\")\n@Patch(\"articles/:id\")\nupdate() { return \"ok\"; }\n```",
    "options": [
      "Unauthenticated users with the editor header",
      "Any authenticated user, because RolesGuard only checks login",
      "Only admins, because the last role wins",
      "An authenticated editor or admin (assuming role metadata matches)"
    ],
    "correctIndex": 3,
    "explanation": "RolesGuard compares req.user.roles against the @Roles metadata list; editors and admins both pass, others get 403.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "What does this broadcast do?\n\n```\n@SubscribeMessage(\"announce\")\nhandleAnnounce(@MessageBody() msg: string) {\n  this.server.emit(\"announcement\", msg);\n}\n```",
    "options": [
      "Only the sender receives its own message back",
      "Every connected client receives an announcement event with msg",
      "Clients in other namespaces receive it too",
      "An HTTP response is returned to all clients"
    ],
    "correctIndex": 1,
    "explanation": "this.server.emit targets all sockets on the (default) namespace; socket-scoped delivery would use client.emit instead.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "What does this field resolver return for a Cat with ownerId 7?\n\n```\n@ResolveField(() => User, { nullable: true })\nasync owner(@Parent() cat: Cat) { return this.users.findById(cat.ownerId); }\n```",
    "options": [
      "A list of all users",
      "The HTTP request's current user",
      "The User resolved from cat.ownerId, or null if absent (nullable: true)",
      "The Cat object itself"
    ],
    "correctIndex": 2,
    "explanation": "@ResolveField defines the owner field on the Cat type, receiving the parent Cat and returning its associated User.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "How often does this run?\n\n```\n@Cron(\"*/15 * * * * *\")\nreport() { this.sendReport(); }\n```",
    "options": [
      "Every 15 seconds",
      "Once a day at 15:00",
      "Every 15 minutes",
      "At second 15 of every hour"
    ],
    "correctIndex": 0,
    "explanation": "The six-field cron expression with */15 in the seconds field fires every fifteen seconds.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "After this call, when does the summarizer run?\n\n```\nawait this.summaryQueue.add(\"daily\", { date: \"2026-12-10\" });\n```",
    "options": [
      "Immediately inside the HTTP request that called add",
      "On the next cron tick of the queue module",
      "Asynchronously, when a worker on the summary queue processes the daily job",
      "Only after the application restarts"
    ],
    "correctIndex": 2,
    "explanation": "queue.add only enqueues; a registered processor executes the job in a worker process/thread pool independently of the producer.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "What does this mock make UsersService.create return?\n\n```\nconst repo = { save: jest.fn().mockResolvedValue({ id: 1, name: \"Ann\" }) };\n// injected into UsersService during compile()\nawait service.create({ name: \"Ann\" });\n```",
    "options": [
      "{ id: 1, name: \"Ann\" } from the mocked save, assuming create delegates to repo.save",
      "undefined, because mocks return undefined by default",
      "A 201 HTTP response object",
      "A reference to the real database row"
    ],
    "correctIndex": 0,
    "explanation": "mockResolvedValue makes the stubbed save resolve to the given entity, and the service returns what its repository produced.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "services"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "What does this assertion check in the response body?\n\n```\nconst res = await request(app.getHttpServer()).get(\"/cats\").expect(200);\nexpect(Array.isArray(res.body)).toBe(true);\n```",
    "options": [
      "That the database contains no cats",
      "That the route is registered in OpenAPI",
      "That CatsService was instantiated",
      "That GET /cats returns a JSON array"
    ],
    "correctIndex": 3,
    "explanation": "supertest captures the parsed body, and the Jest expectation verifies its shape beyond the 200 status already asserted.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "After running this, what happens on file changes?\n\n```\n// package.json start:dev -> nest start --watch\n```",
    "options": [
      "Only TypeScript type-checking runs, with no restart",
      "The app rebuilds and restarts automatically when source files change",
      "The app compiles once and exits on first change",
      "OpenAPI docs regenerate without recompiling"
    ],
    "correctIndex": 1,
    "explanation": "--watch uses the builder's watch mode to recompile and relaunch the application during development.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "bootstrapping"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Where is the Swagger UI served after this setup?\n\n```\nconst document = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle(\"API\").build());\nSwaggerModule.setup(\"docs\", app, document);\n```",
    "options": [
      "At /docs on the application server",
      "Inside a generated openapi.json file only",
      "On a separate documentation server port",
      "At /swagger-ui permanently, regardless of the first argument"
    ],
    "correctIndex": 0,
    "explanation": "setup's first argument is the mount path for the UI and document endpoints.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "What does this client call return?\n\n```\nconst result$ = this.mathClient.send<number>(\"sum\", [1, 2, 3]);\n```",
    "options": [
      "The ClientProxy instance itself",
      "A Promise that resolves without any subscription",
      "void, because send is fire-and-forget",
      "An Observable that emits the handler's reply (6) when subscribed, or when converted with lastValueFrom(result$)"
    ],
    "correctIndex": 3,
    "explanation": "ClientProxy.send wraps the request-response exchange in an Observable; emit is for events, and the proxy instance is the sender, not the result.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "What does this code obtain in an RPC guard?\n\n```\nconst data = context.switchToRpc().getData();\n```",
    "options": [
      "The HTTP request query string",
      "The incoming message payload from the microservice client",
      "The WebSocket client socket",
      "The route handler function"
    ],
    "correctIndex": 1,
    "explanation": "switchToRpc exposes RPC-specific accessors; getData() returns the message data sent to the handler.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "microservices"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "If this APP_FILTER provider is registered, how do unhandled exceptions without a specific filter behave?\\nproviders: [{ provide: APP_FILTER, useClass: AllExceptionsFilter }]",
    "options": [
      "Only exceptions in AppModule controllers are caught",
      "Nest throws them to the process as uncaught exceptions",
      "They are handled by AllExceptionsFilter on every route, replacing Nest's default response shape",
      "They bypass all filters because APP_FILTER is only a provider"
    ],
    "correctIndex": 2,
    "explanation": "APP_FILTER binds the filter globally through DI, so it participates in exception handling for all routes.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  }
];
