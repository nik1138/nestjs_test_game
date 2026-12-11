// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "@Module 装饰器在 NestJS 中声明了什么？",
    "options": [
      "描述类所包含的 providers、controllers、imports 和 exports 的元数据",
      "绑定到 GET 路由的 HTTP 请求处理器",
      "围绕 service 方法的数据库事务包装器",
      "应用于每条路由的全局中间件"
    ],
    "correctIndex": 0,
    "explanation": "@Module 装饰器将类标记为模块，并提供元数据，告诉 Nest 应归属该模块的 controllers 和 providers，以及它导入或导出什么。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "哪个模块属性会使 provider 可供导入它的模块使用？",
    "options": [
      "controllers",
      "providers",
      "exports",
      "imports"
    ],
    "correctIndex": 2,
    "explanation": "只有列入 exports 的 providers（包括被重新导出的模块）才能被导入该模块的使用方注入。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "@Global 装饰器对 NestJS 模块有什么作用？",
    "options": [
      "使每个 provider 都对其他包公开",
      "只注册一次该模块，使其在全应用范围内无需重复导入即可使用",
      "在单独的进程中运行该模块",
      "将该模块转换为中间件"
    ],
    "correctIndex": 1,
    "explanation": "带有 @Global 的模块只注册一次，其导出的 providers 无需再次导入即可在任何地方注入。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "NestJS 中 controller 的首要职责是什么？",
    "options": [
      "存储应用配置值",
      "定义数据库 schema 迁移",
      "独立实现全部业务规则",
      "接收特定的 HTTP 请求并向客户端返回响应"
    ],
    "correctIndex": 3,
    "explanation": "Controller 负责处理传入请求并返回响应，同时将业务工作委托给 providers。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "哪个装饰器将 controller 方法映射到 HTTP GET 路由？",
    "options": [
      "@Post()",
      "@Get()",
      "@Put()",
      "@Body()"
    ],
    "correctIndex": 1,
    "explanation": "@Get() HTTP 方法装饰器会根据 controller 和方法元数据构建出的路由路径，为 GET 请求注册处理器。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "NestJS 中的 provider 是什么？",
    "options": [
      "可通过 IoC 容器以依赖形式注入的类或值",
      "会终止请求链处理的函数",
      "用于提取请求头的装饰器",
      "用于脚手架生成项目的 CLI 命令"
    ],
    "correctIndex": 0,
    "explanation": "Provider 是向模块注册的类或值，Nest 可以实例化它们并注入到其他组件中。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Nest 如何将 service 依赖解析到 controller 中？",
    "options": [
      "自动读取环境变量",
      "在 controller 文件中导入 service 文件",
      "在处理器中直接调用 service 构造函数",
      "将构造函数参数类型与模块中注册的 providers 匹配"
    ],
    "correctIndex": 3,
    "explanation": "Nest 会检查构造函数参数类型，并从模块 provider 注册表中进行解析，这正是依赖注入的核心。",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "NestJS 应用中业务逻辑通常位于哪里？",
    "options": [
      "bootstrap 文件中",
      "仅位于全局中间件中",
      "带有 @Injectable 注释的 service 类中",
      "module 装饰器的元数据中"
    ],
    "correctIndex": 2,
    "explanation": "带有 @Injectable 的 service 保存可复用的业务逻辑，并被注入到 controllers 或其他 providers 中。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "哪个工厂函数在 main.ts 中创建 Nest 应用实例？",
    "options": [
      "createServer()",
      "NestFactory.create()",
      "NestFactory.listen()",
      "bootstrap()"
    ],
    "correctIndex": 1,
    "explanation": "NestFactory.create() 接收根模块和可选的适配器，并返回可监听请求的 INestApplication。",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "模块已初始化且其 providers 就绪后，哪个生命周期钩子运行？",
    "options": [
      "onModuleInit",
      "onApplicationShutdown",
      "beforeApplicationShutdown",
      "onModuleDestroy"
    ],
    "correctIndex": 0,
    "explanation": "onModuleInit 在宿主模块及其导入的依赖完成初始化后调用一次。",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "中间件在请求管道的哪个阶段执行？",
    "options": [
      "在路由处理器发送响应之后",
      "仅在抛出异常时",
      "在 guards、interceptors、pipes 和路由处理器之前",
      "仅在应用 bootstrap 期间"
    ],
    "correctIndex": 2,
    "explanation": "中间件运行于请求管道其余部分之前，它可调用 next() 将控制权向下传递，或自行结束响应。",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "NestJS 中 pipe 的主要用途是什么？",
    "options": [
      "注册全局模块",
      "发出 WebSocket 事件",
      "仅衡量请求耗时",
      "在传入数据到达处理器前对其进行转换或校验"
    ],
    "correctIndex": 3,
    "explanation": "Pipe 实现 PipeTransform，并作用于路由参数，在处理器被调用前对值进行校验或转换。",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "guard 决定什么？",
    "options": [
      "响应是否应被序列化",
      "请求是否允许到达路由处理器",
      "加载哪个数据库驱动",
      "模块是否为全局模块"
    ],
    "correctIndex": 1,
    "explanation": "Guard 实现 CanActivate 并返回布尔值，决定请求是否继续到达处理器。",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "NestJS 里自定义参数装饰器的用途是什么？",
    "options": [
      "从请求中提取某个值并注入处理器参数",
      "为路由器添加新的 HTTP 方法",
      "自动声明新的 provider token",
      "替换 Express 适配器"
    ],
    "correctIndex": 0,
    "explanation": "createParamDecorator 构建出的装饰器会从 ExecutionContext 读取数据，并为处理器参数提供一个值。",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "哪个装饰器将底层平台的请求对象注入到处理器中？",
    "options": [
      "@Body()",
      "@Query()",
      "@Req()",
      "@Headers()"
    ],
    "correctIndex": 2,
    "explanation": "@Req() 参数装饰器提供对平台特定请求对象的直接访问。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "DTO 在 NestJS controller 中最常用于什么？",
    "options": [
      "启动 HTTP 服务器",
      "全局注册中间件",
      "定义请求体数据的结构与校验规则",
      "生成数据库迁移"
    ],
    "correctIndex": 2,
    "explanation": "数据传输对象描述载荷结构，并配合 class-validator 装饰器为传入数据定义校验规则。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "哪个内置 pipe 根据 class-validator 装饰器校验对象？",
    "options": [
      "ValidationPipe",
      "ParseIntPipe",
      "DefaultValuePipe",
      "HttpExceptionPipe"
    ],
    "correctIndex": 0,
    "explanation": "ValidationPipe 使用 class-validator 和 class-transformer 检查 DTO 实例，校验失败时抛出 BadRequestException。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "哪个拦截器在序列化响应时应用 class-transformer 的排除元数据？",
    "options": [
      "CacheInterceptor",
      "ClassSerializerInterceptor",
      "LoggingInterceptor",
      "TimeoutInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor 用 class-transformer 转换处理器结果，使 @Exclude 等装饰器影响响应。",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "异常过滤器提供了什么能力？",
    "options": [
      "声明路由的方式",
      "依赖注入容器",
      "请求体解析器",
      "抛出异常时对发送响应的控制权"
    ],
    "correctIndex": 3,
    "explanation": "异常过滤器捕获请求生命周期中的异常，并可自定义返回给客户端的状态码和响应体。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "NestInterceptor 的哪个方法可以转换处理器返回的值？",
    "options": [
      "handle()",
      "intercept()",
      "next.handle() 返回的 Observable 上的 tap()",
      "catch()"
    ],
    "correctIndex": 2,
    "explanation": "拦截器从 next.handle() 接收 Observable，并可使用 tap 或 map 等 RxJS 操作符观察或改变结果。",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "在典型的 NestJS 应用中，哪种模块配置数据库连接？",
    "options": [
      "数据库模块，如 TypeOrmModule.forRoot",
      "RouterModule.forRoot",
      "CacheModule.register",
      "ConfigModule.forRoot"
    ],
    "correctIndex": 0,
    "explanation": "数据库集成提供根模块来注册连接，并提供功能模块来注册 repositories 或 models。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "哪个装饰器将 TypeORM repository 注入到 service 中？",
    "options": [
      "@Repository()",
      "@InjectRepository()",
      "@Entity()",
      "@InjectModel()"
    ],
    "correctIndex": 1,
    "explanation": "@InjectRepository() 解析由 TypeOrmModule.forFeature 注册的 repository provider。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Prisma 通常如何向 NestJS 应用的其余部分公开？",
    "options": [
      "通过全局异常过滤器",
      "通过 WebSocket 网关",
      "通过中间件链",
      "通过继承 PrismaClient 并由模块提供服务的 PrismaService"
    ],
    "correctIndex": 3,
    "explanation": "PrismaService 包装 PrismaClient，管理其连接生命周期，并注册为 provider 供他处注入。",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "哪个装饰器将 Mongoose model 注入到 provider 中？",
    "options": [
      "@InjectRepository()",
      "仅 @InjectConnection()",
      "@InjectModel()",
      "@Model()"
    ],
    "correctIndex": 2,
    "explanation": "@InjectModel() 注入由 MongooseModule.forFeature 为某个 schema 创建的 model provider。",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "在 NestJS 数据访问中，repository 模式抽象了什么？",
    "options": [
      "查询和持久化领域实体的细节",
      "HTTP 路由配置",
      "异常过滤器链",
      "应用 bootstrap 顺序"
    ],
    "correctIndex": 0,
    "explanation": "Repository 为实体提供类似集合的 API，使 services 不必直接依赖特定的数据库 API。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "database"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "为什么要使用数据库事务？",
    "options": [
      "将查询结果缓存在内存中",
      "将多个操作视为一个原子工作单元",
      "生成 API 文档",
      "缩短路由路径"
    ],
    "correctIndex": 1,
    "explanation": "事务保持多次写入的原子性：所有操作要么一起提交，要么整个单元被回滚。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "哪个 token 常被注入以与 cache manager 交互？",
    "options": [
      "CACHE_TOKEN",
      "CACHE_KEY",
      "CACHE_MANAGER",
      "CACHE_STORE"
    ],
    "correctIndex": 2,
    "explanation": "CacheModule 在 CACHE_MANAGER 注入 token 下注册缓存，与 @Inject 一起使用。",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "哪个模块加载环境文件并公开配置值？",
    "options": [
      "HttpModule",
      "RouterModule",
      "ScheduleModule",
      "ConfigModule"
    ],
    "correctIndex": 3,
    "explanation": "ConfigModule 加载 .env 文件等配置来源，ConfigService 从中读取值。",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Nest 应用的默认 logger 是什么？",
    "options": [
      "内置的 Logger 类",
      "仅 console.log",
      "自动配置的 Winston 实例",
      "必须总是提供的自定义 logger"
    ],
    "correctIndex": 0,
    "explanation": "Nest 默认使用自身的 Logger 类，也允许在 bootstrap 时配置自定义 logger。",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "在基于 Passport 的 NestJS 应用中，token 的用户校验通常实现在哪里？",
    "options": [
      "main.ts bootstrap 文件中",
      "Passport strategy 的 validate 方法中",
      "全局 pipe 中",
      "模块构造函数中"
    ],
    "correctIndex": 1,
    "explanation": "Passport strategy 会用提取出的凭据或载荷调用 validate，返回的用户会附加到请求上。",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "roles guard 通常检查什么来决定访问权限？",
    "options": [
      "响应状态码",
      "已注册 providers 的数量",
      "自定义装饰器通过 Reflector 附上的元数据",
      "数据库连接字符串"
    ],
    "correctIndex": 2,
    "explanation": "roles guard 用 Reflector 读取装饰器设置的元数据，并与当前用户角色进行比较。",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "哪个装饰器将网关中的方法标记为 WebSocket 消息处理器？",
    "options": [
      "@Get()",
      "@Post()",
      "@Injectable()",
      "@SubscribeMessage()"
    ],
    "correctIndex": 3,
    "explanation": "@SubscribeMessage() 将网关方法绑定到已连接客户端传入的消息模式。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "在 code-first GraphQL NestJS 应用中，schema 由什么生成？",
    "options": [
      "装饰器和 TypeScript 类型元数据",
      "仅由手写 .graphql 文件",
      "CLI 读取 controller 路由",
      "Swagger 模块"
    ],
    "correctIndex": 0,
    "explanation": "code-first 开发在应用启动时从装饰器和输出的类型元数据派生 SDL。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "decorators"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "哪个装饰器注册按 cron 计划运行的任务？",
    "options": [
      "@Interval()",
      "@Cron()",
      "@Timeout()",
      "@Queue()"
    ],
    "correctIndex": 1,
    "explanation": "@Cron() 接受 cron 表达式，并通过 SchedulerRegistry 调度该方法。",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "哪个库常与 NestJS 一起用于创建后台作业队列？",
    "options": [
      "RxJS",
      "Passport",
      "Bull",
      "class-transformer"
    ],
    "correctIndex": 2,
    "explanation": "Bull 提供基于 Redis 的队列，Nest 用 BullModule 包装它以便生产和消费作业。",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "哪个辅助函数为单元测试构建 Nest 依赖注入容器？",
    "options": [
      "Test.createApplication()",
      "NestFactory.createTestingApp()",
      "createMockApp()",
      "Test.createTestingModule()"
    ],
    "correctIndex": 3,
    "explanation": "Test.createTestingModule() 返回 TestingModuleBuilder，用待测 providers 编译出容器。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "HTTP 端到端测试通常与 Nest 搭配哪个库？",
    "options": [
      "supertest",
      "jest-dom",
      "sinon",
      "chai-http"
    ],
    "correctIndex": 0,
    "explanation": "supertest 向 app.getHttpServer() 返回的 Nest 应用实例发送真实 HTTP 请求。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "哪个 CLI 命令生成包含 module、controller、service 和 DTO 文件的 resource？",
    "options": [
      "nest new resource",
      "nest generate resource",
      "nest build resource",
      "nest start resource"
    ],
    "correctIndex": 1,
    "explanation": "nest generate resource 为 resource 生成脚手架文件，还可通过 --crud 标志创建 CRUD 路由。",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "哪个模块根据 Nest 路由元数据创建 OpenAPI 文档？",
    "options": [
      "ConfigModule",
      "HttpModule",
      "SwaggerModule",
      "DocModule"
    ],
    "correctIndex": 2,
    "explanation": "SwaggerModule.createDocument 构建 OpenAPI 文档，SwaggerModule.setup 提供文档 UI。",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "哪个装饰器标记微服务中响应消息模式的处理器？",
    "options": [
      "@Get()",
      "仅供事件使用的 @EventPattern()",
      "@Controller()",
      "@MessagePattern()"
    ],
    "correctIndex": 3,
    "explanation": "@MessagePattern() 注册请求-响应消息处理器，而 @EventPattern() 处理无回复的事件。",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "ExecutionContext 向 guards 和 interceptors 提供了什么？",
    "options": [
      "仅响应对象",
      "访问当前执行上下文（如 HTTP 请求）的统一 API",
      "数据库连接池",
      "已编译的模块元数据"
    ],
    "correctIndex": 1,
    "explanation": "ExecutionContext 屏蔽传输层，使增强器可检查处理器、类和平台特定的请求。",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "如何为整个应用注册异常过滤器？",
    "options": [
      "app.useGlobalFilters(new MyFilter())",
      "app.useGlobalPipes(new MyFilter())",
      "app.enableCors(new MyFilter())",
      "app.setGlobalPrefix(new MyFilter())"
    ],
    "correctIndex": 0,
    "explanation": "应用实例上的 useGlobalFilters 会将过滤器应用于每个已注册的 controller 路由。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "同一个模块能否被多个其他模块导入？",
    "options": [
      "不能，Nest 只允许模块被导入一次",
      "仅当它带有 @Injectable 时才可以",
      "可以，且 Nest 会复用同一模块实例",
      "仅当它不导出任何内容时才可以"
    ],
    "correctIndex": 2,
    "explanation": "Nest 在容器中只注册一次模块，并在它被导入的任意位置复用该实例。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "对于带有 @Get(\":id\") 方法的 @Controller(\"cats\")，它处理哪个路径？",
    "options": [
      "/id",
      "/cats",
      "/cats/id",
      "/cats/:id"
    ],
    "correctIndex": 3,
    "explanation": "Nest 将 controller 路径前缀与方法路径拼接，并在最终路径中保留路由参数 token。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "哪种 provider 语法使用工厂函数创建值？",
    "options": [
      "{ provide: TOKEN, useFactory: () => value }",
      "{ provide: TOKEN, useClass: value }",
      "{ TOKEN: value }",
      "useFactory(TOKEN)"
    ],
    "correctIndex": 0,
    "explanation": "工厂 provider 使用 useFactory 计算注入值，并可在 inject 中列出其自身依赖。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "哪个装饰器注入以自定义 token 注册的 provider？",
    "options": [
      "@Injectable()",
      "@Inject(TOKEN)",
      "@Token(TOKEN)",
      "@Provide(TOKEN)"
    ],
    "correctIndex": 1,
    "explanation": "@Inject(TOKEN) 告诉 Nest 该构造函数参数应使用哪个自定义 provider token。",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "ParseIntPipe 收到非数字路径参数时会做什么？",
    "options": [
      "返回 0",
      "返回 undefined",
      "将 NaN 传给处理器",
      "抛出 BadRequestException"
    ],
    "correctIndex": 3,
    "explanation": "当值无法解析为整数时，ParseIntPipe 抛出 BadRequestException。",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "类要用作 guard，必须实现哪个接口？",
    "options": [
      "NestInterceptor",
      "PipeTransform",
      "CanActivate",
      "OnModuleInit"
    ],
    "correctIndex": 2,
    "explanation": "Guard 实现 CanActivate，并通过返回 Promise 或 Observable 提供其异步对应形式。",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "函数式中间件在请求对象之后立即接收哪个参数？",
    "options": [
      "response",
      "next",
      "context",
      "metadata"
    ],
    "correctIndex": 0,
    "explanation": "函数式中间件遵循 Express 中熟悉的 (req, res, next) 签名。",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "应用关闭时，在 onModuleDestroy 之前运行哪个钩子？",
    "options": [
      "onModuleInit",
      "beforeApplicationShutdown",
      "onApplicationBootstrap",
      "afterInit"
    ],
    "correctIndex": 1,
    "explanation": "Nest 先调用 beforeApplicationShutdown，再调用 onModuleDestroy，最后调用 onApplicationShutdown，以便按顺序清理。",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "这段代码注册了什么？\n\n```\n@Module({\n  controllers: [AppController],\n  providers: [AppService]\n})\nexport class AppModule {}\n```",
    "options": [
      "仅 controller，因为 providers 会自动注册",
      "全局中间件链",
      "包含一个 controller 和一个 provider 的模块",
      "OpenAPI 文档"
    ],
    "correctIndex": 2,
    "explanation": "模块元数据声明 AppController 和 AppService 为该模块成员，使 service 可在其中注入。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "controllers"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "findOne 处理哪个 HTTP 请求？\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get(\":id\")\n  findOne() { return \"one\"; }\n}\n```",
    "options": [
      "GET /cats",
      "GET /:id",
      "POST /cats/:id",
      "GET /cats/:id"
    ],
    "correctIndex": 3,
    "explanation": "Nest 将 controller 前缀与方法路径组合，因此 GET /cats/:id 会到达 findOne。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "GET /files/any/path 会发生什么？\n\n```\n@Controller(\"files\")\nexport class FilesController {\n  @Get(\"*\")\n  wildcard() { return \"fallback\"; }\n}\n```",
    "options": [
      "通配路由返回 fallback",
      "因 * 无效而返回 404",
      "该路由仅匹配 /files",
      "抛出 BadRequestException"
    ],
    "correctIndex": 0,
    "explanation": "通配路径匹配 controller 前缀下任何剩余路径段，因此处理器返回 fallback。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "该模块中的其他 providers 可以注入什么？\n\n```\n@Module({\n  providers: [{ provide: \"CONFIG\", useValue: { debug: true } }]\n})\nexport class AppModule {}\n```",
    "options": [
      "名为 CONFIG 的类",
      "使用 @Inject(\"CONFIG\") 注入的对象值",
      "字符串字面量 CONFIG",
      "不能注入任何内容，因为 useValue 无效"
    ],
    "correctIndex": 1,
    "explanation": "值 provider 在 token CONFIG 下注册，@Inject(\"CONFIG\") 解析正是该对象。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "该 service 要能构建，必须满足什么条件？\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(private readonly repo: CatRepository) {}\n}\n```",
    "options": [
      "CatRepository 必须是全局变量",
      "必须移除构造函数",
      "必须实现 OnModuleInit",
      "CatRepository 必须在模块中注册为 provider"
    ],
    "correctIndex": 3,
    "explanation": "只有当存在已注册且在模块中可见的匹配 provider 时，Nest 才能满足带类型的构造函数参数。",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "controller 对注入的 CalcService 调用 add(2, 3) 时收到什么？\n\n```\n@Injectable()\nexport class CalcService {\n  add(a: number, b: number) { return a + b; }\n}\n```",
    "options": [
      "undefined",
      "字符串 23",
      "数字 5",
      "永不 resolve 的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "该方法同步相加两个数值参数并返回 5。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "这段 bootstrap 代码的效果是什么？\n\n```\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  await app.listen(3000);\n}\nbootstrap();\n```",
    "options": [
      "从 AppModule 创建 Nest 应用并在端口 3000 上开始监听",
      "仅编译模块",
      "在端口 3000 上启动 TCP 微服务",
      "注册全局异常过滤器"
    ],
    "correctIndex": 0,
    "explanation": "NestFactory.create 构建应用容器，app.listen 在指定端口启动 HTTP 服务器。",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "该 service 何时记录 ready？\n\n```\n@Injectable()\nexport class CacheService implements OnModuleInit {\n  onModuleInit() { console.log(\"ready\"); }\n}\n```",
    "options": [
      "每次请求时",
      "宿主模块及其依赖初始化后一次",
      "仅发生异常时",
      "进程退出时"
    ],
    "correctIndex": 1,
    "explanation": "onModuleInit 在模块及其导入的依赖完成配置后仅运行一次。",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "services"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "该中间件应用于路由时会发生什么？\n\n```\nexport function logger(req: Request, res: Response, next: NextFunction) {\n  console.log(req.method);\n  next();\n}\n```",
    "options": [
      "请求立即被终止",
      "响应状态变为 404",
      "记录 HTTP 方法且请求继续向下",
      "校验请求体"
    ],
    "correctIndex": 2,
    "explanation": "中间件记录方法并调用 next，将控制权传给管道的下一阶段。",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "GET /items/42 时返回什么？\n\n```\n@Get(\":id\")\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\n  return typeof id;\n}\n```",
    "options": [
      "NaN",
      "42",
      "undefined",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe 将路径参数转换为数字，因此 typeof id 是字符串 number。",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "request-objects"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "受该 guard 保护的请求会怎样？\n\n```\n@Injectable()\nexport class AuthGuard implements CanActivate {\n  canActivate() { return false; }\n}\n```",
    "options": [
      "以 403 Forbidden 响应被拒绝",
      "带着 undefined 数据到达处理器",
      "自动重定向到 /login",
      "导致 500 错误"
    ],
    "correctIndex": 0,
    "explanation": "canActivate 返回 false 会拒绝访问，Nest 以 403 Forbidden 响应。",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "```\n@User() 向处理器提供了什么？\nexport const User = createParamDecorator(\n  (_data: unknown, ctx: ExecutionContext) => {\n    const req = ctx.switchToHttp().getRequest();\n    return req.user;\n  }\n);\n```",
    "options": [
      "响应对象",
      "附加在请求上的用户",
      "当前模块实例",
      "新的 JWT token"
    ],
    "correctIndex": 1,
    "explanation": "自定义装饰器从 ExecutionContext 读取请求，并注入其 user 属性。",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "请求带有 Host: example.com 时，read 返回什么？\n\n```\n@Get(\"headers\")\nread(@Headers(\"host\") host: string) {\n  return host;\n}\n```",
    "options": [
      "完整的请求对象",
      "所有请求头的 JSON 映射",
      "undefined",
      "example.com"
    ],
    "correctIndex": 3,
    "explanation": "向 @Headers 传入名称可提取该单个请求头的值，这里是 host 字符串。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "routing"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "全局 ValidationPipe 生效时，email 无效会怎样？\n\n```\nexport class CreateUserDto {\n  @IsEmail()\n  email: string;\n}\n```",
    "options": [
      "值会被静默转换",
      "该属性总会被移除",
      "返回 400 Bad Request 响应",
      "处理器以空字符串运行"
    ],
    "correctIndex": 2,
    "explanation": "当带装饰器的 DTO 属性校验失败时，ValidationPipe 抛出 BadRequestException。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "该 pipe 选项有什么作用？\n\n```\napp.useGlobalPipes(new ValidationPipe({ whitelist: true }));\n```",
    "options": [
      "从 DTO 中剔除没有校验装饰器的属性",
      "允许所有未知属性",
      "完全禁用 class-validator",
      "将所有值转换为字符串"
    ],
    "correctIndex": 0,
    "explanation": "开启 whitelist 后，ValidationPipe 移除没有校验装饰器的属性。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "启用 ClassSerializerInterceptor 时，什么会被序列化？\n\n```\nexport class UserDto {\n  @Exclude()\n  password: string;\n  @Expose()\n  name: string;\n}\n```",
    "options": [
      "password 和 name 两者",
      "仅 name",
      "仅 password",
      "空对象"
    ],
    "correctIndex": 1,
    "explanation": "@Exclude 将 password 从序列化输出中移除，而 @Expose 保留 name。",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "decorators"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Nest 默认发送什么状态码？\n\n```\n@Get()\nfind() {\n  throw new NotFoundException(\"missing\");\n}\n```",
    "options": [
      "200",
      "400",
      "404",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "NotFoundException 映射为 HTTP 404，并以所提供的消息作为默认响应体。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "该拦截器对响应的效应是什么？\n\n```\nexport class TimingInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(tap((v) => v));\n  }\n}\n```",
    "options": [
      "阻止所有响应",
      "更改状态为 201",
      "将响应转换为字符串",
      "在观察响应的同时保持其值不变"
    ],
    "correctIndex": 3,
    "explanation": "tap 操作符观察每个发出的值并原样传递，不作修改。",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "execution-context"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "该模块配置做了什么？\n\n```\n@Module({\n  imports: [TypeOrmModule.forRoot({ type: \"sqlite\", database: \"db.sqlite\", autoLoadEntities: true })]\n})\nexport class AppModule {}\n```",
    "options": [
      "禁用数据库连接",
      "注册带自动加载实体的 TypeORM 连接",
      "为数据库创建 REST API",
      "为所有查询启用缓存"
    ],
    "correctIndex": 1,
    "explanation": "forRoot 注册 TypeORM 连接，autoLoadEntities 加入功能模块引用的实体。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "该构造函数能解析需要哪种 provider 注册？\n\n```\n@Injectable()\nexport class UserService {\n  constructor(@InjectRepository(User) private repo: Repository<User>) {}\n}\n```",
    "options": [
      "TypeOrmModule.forFeature([User])",
      "CacheModule.register()",
      "ConfigModule.forRoot()",
      "MulterModule.register()"
    ],
    "correctIndex": 0,
    "explanation": "TypeOrmModule.forFeature 注册 @InjectRepository 解析的 User repository provider。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "该 service 在启动时做了什么？\n\n```\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleInit {\n  async onModuleInit() { await this.$connect(); }\n}\n```",
    "options": [
      "删除数据库",
      "填充示例用户",
      "打开 Prisma client 连接",
      "生成 GraphQL schema"
    ],
    "correctIndex": 2,
    "explanation": "onModuleInit 调用 $connect，使 Prisma client 连接在应用处理请求前就绪。",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "注入的 model 允许该 service 做什么？\n\n```\nconstructor(@InjectModel(Cat.name) private model: Model<Cat>) {}\n```",
    "options": [
      "发送 HTTP 请求",
      "读取配置值",
      "记录日志消息",
      "在 MongoDB 中查询和持久化 Cat 文档"
    ],
    "correctIndex": 3,
    "explanation": "注入的 Mongoose model 提供查询、创建和更新集合文档的方法。",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "user 最可能的类型是什么？",
    "options": [
      "User 实体或 null",
      "HttpException",
      "仅 Promise",
      "受影响的行数"
    ],
    "correctIndex": 0,
    "explanation": "await findOne 得到匹配实体，未找到行时得到 null。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "database"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "如果第二次 save 抛出异常会怎样？\n\n```\nawait this.dataSource.manager.transaction(async (manager) => {\n  await manager.save(a);\n  await manager.save(b);\n});\n```",
    "options": [
      "两次保存都保持已提交",
      "第一次保存随事务回滚",
      "仅重试 a",
      "错误被吞掉"
    ],
    "correctIndex": 1,
    "explanation": "事务回调内的错误会中止工作单元，因而先前的写入被回滚。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "键缺失时 value 包含什么？\n\n```\nconst value = await this.cacheManager.get(\"key\");\n```",
    "options": [
      "空字符串",
      "0",
      "键本身",
      "取决于存储的 undefined 或 null"
    ],
    "correctIndex": 3,
    "explanation": "缓存未命中时不返回任何值，通常按所配置存储返回 undefined 或 null。",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "ConfigService 通常从哪里读取 PORT？\n\n```\nconstructor(private config: ConfigService) {}\ngetPort() { return this.config.get<string>(\"PORT\"); }\n```",
    "options": [
      "仅从命令行标志",
      "仅从硬编码值",
      "从 ConfigModule 加载的环境变量",
      "从 HTTP 响应头"
    ],
    "correctIndex": 2,
    "explanation": "ConfigService 按键公开环境变量和其他已加载的配置来源。",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "默认日志输出包含什么？\n\n```\nprivate readonly logger = new Logger(CatsService.name);\nthis.logger.log(\"created\");\n```",
    "options": [
      "上下文名称 CatsService 和消息",
      "仅堆栈跟踪",
      "请求体",
      "所有 providers 的 JSON 转储"
    ],
    "correctIndex": 0,
    "explanation": "Logger 打印时间戳、日志级别、传给其构造函数的上下文和消息。",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "在 Passport JWT strategy 中，返回的对象被放在哪里？\n\n```\nasync validate(payload: any) {\n  return { userId: payload.sub, username: payload.username };\n}\n```",
    "options": [
      "响应头中",
      "请求上作为 req.user",
      "全局缓存中",
      "数据库中"
    ],
    "correctIndex": 1,
    "explanation": "Passport 将 validate 返回的值赋给请求的用户属性，供下游 guards 和处理器使用。",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "此处返回 true 意味着什么？\n\n```\nconst roles = this.reflector.get<string[]>(\"roles\", context.getHandler());\nif (!roles) return true;\n```",
    "options": [
      "路由被删除",
      "请求被记录",
      "无 roles 元数据时授予访问",
      "发送 401 响应"
    ],
    "correctIndex": 2,
    "explanation": "CanActivate 返回 true 允许请求通过，这里无保护的处理器被放行。",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "execution-context"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "客户端发送 chat 消息 hello 时会发生什么？\n\n```\n@SubscribeMessage(\"chat\")\nhandleMessage(@MessageBody() data: string) {\n  return data;\n}\n```",
    "options": [
      "什么也不发生，事件被忽略",
      "抛出 404 错误",
      "消息被存入数据库",
      "处理器在 chat 事件上以 hello 回复"
    ],
    "correctIndex": 3,
    "explanation": "默认情况下，网关处理器的返回值会通过同一消息模式发回客户端。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets",
      "decorators"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "这个 resolver 定义了什么？\n\n```\n@Resolver(() => Cat)\nexport class CatsResolver {\n  @Query(() => [Cat])\n  cats() { return []; }\n}\n```",
    "options": [
      "名为 cats 的 GraphQL 查询，返回 Cat 列表",
      "REST 端点 GET /cats",
      "WebSocket 网关",
      "数据库迁移"
    ],
    "correctIndex": 0,
    "explanation": "在 code-first GraphQL 中，@Query 声明根查询字段，其返回类型是 Cat 列表。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "decorators"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "handleCron 多久运行一次？\n\n```\n@Cron(\"0 * * * *\")\nhandleCron() {\n  console.log(\"tick\");\n}\n```",
    "options": [
      "每秒",
      "每小时开始时",
      "每分钟",
      "每天午夜一次"
    ],
    "correctIndex": 1,
    "explanation": "表达式 0 * * * * 在每小时第 0 分钟触发。",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "这次调用做了什么？\n\n```\nawait this.emailQueue.add(\"welcome\", { userId: 42 });\n```",
    "options": [
      "立即发送邮件",
      "删除队列作业",
      "添加带载荷的 welcome 作业供 worker 处理",
      "注册新的 cron 表达式"
    ],
    "correctIndex": 2,
    "explanation": "Queue.add 将带数据的命名作业入队；已注册的处理器异步处理它。",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "```\nmodule.get(CalcService) 返回什么？\nconst module = await Test.createTestingModule({ providers: [CalcService] }).compile();\nconst service = module.get(CalcService);\n```",
    "options": [
      "TestingModule builder",
      "调用 init 前为 undefined",
      "模拟的 HTTP 服务器",
      "从测试容器解析得到的 CalcService 实例"
    ],
    "correctIndex": 3,
    "explanation": "compile 后，get 从测试模块容器解析 provider 实例。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "dependency-injection"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "这个端到端测试做了什么？\n\n```\nconst res = await request(app.getHttpServer())\n  .get(\"/cats\")\n  .expect(200);\n```",
    "options": [
      "向 Nest HTTP 服务器发送 GET /cats 并断言状态为 200",
      "启动微服务监听器",
      "编译 TypeScript 源码",
      "注册全局过滤器"
    ],
    "correctIndex": 0,
    "explanation": "supertest 向底层 HTTP 服务器发出真实请求，expect 校验状态码。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "哪个 CLI 命令创建了这个空模块类？\n\n```\n// nest g module users\n@Module({})\nexport class UsersModule {}\n```",
    "options": [
      "nest g module users",
      "nest g service users",
      "nest build users",
      "nest start users"
    ],
    "correctIndex": 0,
    "explanation": "nest generate module 创建带 @Module 装饰的类并将其注册到项目中。",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "modules"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "生成的文档在哪里提供服务？\n\n```\nconst document = SwaggerModule.createDocument(app, config);\nSwaggerModule.setup(\"api\", app, document);\n```",
    "options": [
      "/docs 处",
      "/swagger 处",
      "/api 处",
      "/openapi.json 处"
    ],
    "correctIndex": 2,
    "explanation": "setup 的第一个参数是公开 Swagger UI 和文档的路径。",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "这个微服务处理器做了什么？\n\n```\n@MessagePattern(\"sum\")\nsum(@Payload() data: number[]) {\n  return data.reduce((a, b) => a + b, 0);\n}\n```",
    "options": [
      "处理 GET /sum",
      "监听 WebSocket 命名空间",
      "向所有客户端发布事件",
      "响应 sum 消息，返回载荷总和"
    ],
    "correctIndex": 3,
    "explanation": "消息模式处理器接收载荷，其返回值作为回复发回。",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices",
      "decorators"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "这段代码在 HTTP guard 中获取什么？\n\n```\nconst http = context.switchToHttp();\nconst req = http.getRequest();\n```",
    "options": [
      "数据库 repository",
      "底层 HTTP 请求对象",
      "模块容器",
      "响应状态码"
    ],
    "correctIndex": 1,
    "explanation": "switchToHttp 公开 HTTP 特定辅助方法，getRequest 返回平台请求对象。",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "这行 bootstrap 代码的效果是什么？\n\n```\napp.useGlobalFilters(new AllExceptionsFilter());\n```",
    "options": [
      "所有未处理异常都由 AllExceptionsFilter 处理",
      "所有路由都需要认证",
      "所有响应都被缓存",
      "所有 pipes 被禁用"
    ],
    "correctIndex": 0,
    "explanation": "全局过滤器应用于应用中注册的每条路由。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "这个 forRoot 方法的用途是什么？\n\n```\nstatic forRoot(options: Options): DynamicModule {\n  return { module: LibModule, providers: [{ provide: OPTIONS, useValue: options }], exports: [OPTIONS] };\n}\n```",
    "options": [
      "注册全局异常过滤器",
      "bootstrap HTTP 服务器",
      "配置并导出 provider，使导入模块能注入 options",
      "生成 OpenAPI 元数据"
    ],
    "correctIndex": 2,
    "explanation": "动态模块从调用方选项构建 providers，并将其导出给导入它的使用方。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "POST 请求体 name 为 Ana 时，create 返回什么？\n\n```\n@Post()\ncreate(@Body() dto: CreateUserDto) {\n  return dto;\n}\n```",
    "options": [
      "空对象",
      "字符串 Ana",
      "404 响应",
      "已解析的请求体对象"
    ],
    "correctIndex": 3,
    "explanation": "@Body() 提供已解析的请求体，处理器直接将其返回。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "request-objects"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "transform: true 启用了什么？\n\n```\napp.useGlobalPipes(new ValidationPipe({ transform: true }));\n```",
    "options": [
      "跳过校验",
      "将普通请求对象转换为 DTO 类实例",
      "所有路由变为 POST",
      "将异常转换为 500 错误"
    ],
    "correctIndex": 1,
    "explanation": "启用 transform 后，class-transformer 在校验前将普通载荷转换为 DTO 实例。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "AuthGuard 何时针对 GET /me 运行？\n\n```\n@UseGuards(AuthGuard)\n@Get(\"me\")\nme() { return \"ok\"; }\n```",
    "options": [
      "me 处理器执行之前",
      "响应发送之后",
      "仅模块初始化期间",
      "仅抛出异常时"
    ],
    "correctIndex": 0,
    "explanation": "Guards 在中间件之后、interceptors、pipes 和路由处理器之前运行。",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "没有 authorization 请求头的请求会怎样？\n\n```\nexport function auth(req: any, res: any, next: () => void) {\n  if (!req.headers.authorization) return res.status(401).send();\n  next();\n}\n```",
    "options": [
      "继续到达处理器",
      "重定向到 /login",
      "收到 401 响应且不会到达处理器",
      "抛出 500 错误"
    ],
    "correctIndex": 2,
    "explanation": "以 401 结束响应会阻止调用 next，因此请求永不到达处理器。",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "```\n@CurrentUser(\"id\") 返回什么？\nexport const CurrentUser = createParamDecorator(\n  (data: string, ctx: ExecutionContext) => {\n    const req = ctx.switchToHttp().getRequest();\n    return data ? req.user[data] : req.user;\n  }\n);\n```",
    "options": [
      "完整的请求对象",
      "响应体",
      "新的用户记录",
      "req.user 的 id 属性"
    ],
    "correctIndex": 3,
    "explanation": "由于 data 为 id，装饰器以该键索引 req.user 并注入 id 值。",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Nest 为何不发送该处理器的返回值？\n\n```\n@Get(\"download\")\ndownload(@Res() res: Response) {\n  res.download(\"file.txt\");\n}\n```",
    "options": [
      "因为 @Res() 将响应控制权交给处理器",
      "因为 GET 处理器从不返回值",
      "因为文件缺失",
      "因为 res.download 是异步的"
    ],
    "correctIndex": 0,
    "explanation": "未使用 passthrough 注入 @Res() 后，处理器负责响应，因此 Nest 不会自动发送任何内容。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "启用 ValidationPipe 后，哪个载荷能通过校验？\n\n```\nexport class CreateUserDto {\n  @IsEmail()\n  @IsNotEmpty()\n  email: string;\n}\n```",
    "options": [
      "{ email: 123 }",
      "{ email: \"user@example.com\" }",
      "{ email: \"\" }",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "只有非空且格式为有效邮箱的字符串才能满足两个装饰器。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "该钩子何时被调用？\n\n```\nasync beforeApplicationShutdown(signal?: string) {\n  await this.db.close();\n}\n```",
    "options": [
      "导入新模块时",
      "每次请求时",
      "bootstrap 之后立即",
      "应用收到终止信号并开始关闭时"
    ],
    "correctIndex": 3,
    "explanation": "beforeApplicationShutdown 在请求终止时、模块销毁前运行。",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "哪个 URL 能到达 cats controller 中用 @Get(\"x\") 声明的处理器？\n\n```\nconst app = await NestFactory.create(AppModule);\napp.setGlobalPrefix(\"api\");\napp.enableCors();\nawait app.listen(3000);\n```",
    "options": [
      "http://localhost:3000/cats/x",
      "http://localhost:3000/api",
      "http://localhost:3000/api/cats/x",
      "http://localhost:3000/x"
    ],
    "correctIndex": 2,
    "explanation": "全局前缀会被加在每条路由之前，因此 controller 路径变为 /api/cats/x。",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "routing"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "哪个选项能对 Nest 中传入的请求体启用 class-validator 检查？",
    "options": [
      "bootstrap 时调用 app.enableValidation()",
      "给 controller 类添加 @Validate()",
      "全局或在路由上用 new ValidationPipe() 注册 ValidationPipe",
      "在 @Module 元数据中设置 validation: true"
    ],
    "correctIndex": 2,
    "explanation": "绑定请求体时，ValidationPipe 会评估 DTO 上的 class-validator 装饰器。它可用 useGlobalPipes 全局注册，也可用 @UsePipes 局部限定。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "配置 whitelist: true 时，ValidationPipe 会做什么？",
    "options": [
      "从 DTO 中剔除没有校验装饰器的属性",
      "将所有请求体值转换为字符串",
      "拒绝每一个带请求体的请求",
      "将所有 DTO 属性重命名为小写"
    ],
    "correctIndex": 0,
    "explanation": "开启 whitelist 后，校验会移除 DTO 类中未加装饰器的属性。添加 forbidNonWhitelisted 后，此类属性会报错而非被静默移除。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "NestJS 中 DTO 类的主要用途是什么？",
    "options": [
      "配置 HTTP 服务器端口",
      "替代 providers 的需要",
      "仅声明 GraphQL subscriptions",
      "定义层间传输数据的结构与校验规则"
    ],
    "correctIndex": 3,
    "explanation": "DTO 描述请求或响应数据的预期结构，并可携带校验与序列化元数据，有助于明确 controller 边界。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "哪个拦截器将 @Exclude 等 class-transformer 装饰器应用于传出响应？",
    "options": [
      "CacheInterceptor",
      "ClassSerializerInterceptor",
      "LoggingInterceptor",
      "TimeoutInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor 调用 class-transformer，依据 DTO 或实体元数据转换返回值，正是它使 @Exclude 和 @Expose 影响响应。",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "@Exclude() 对实体属性有何效果？",
    "options": [
      "该属性从数据库删除",
      "该列变为可空",
      "该属性从序列化输出中省略",
      "服务代码中再也读不到该属性"
    ],
    "correctIndex": 2,
    "explanation": "class-transformer 的 @Exclude 标记属性在对象转换为普通响应时跳过，该值在应用内部仍然存在。",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "哪个内置 pipe 校验路由参数能否转换为数字？",
    "options": [
      "ParseIntPipe",
      "DefaultValuePipe",
      "ParseArrayPipe",
      "ValidationPipe"
    ],
    "correctIndex": 0,
    "explanation": "ParseIntPipe 将传入值解析为数字，转换失败时抛出 BadRequestException，常用于 @Param 或 @Query 值。",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "NestJS 中自定义 HTTP 异常应继承哪个基类？",
    "options": [
      "Error",
      "ExceptionFilter",
      "BadRequestException",
      "HttpException"
    ],
    "correctIndex": 3,
    "explanation": "HttpException 是感知 HTTP 的错误的基类，携带状态码和响应体。NotFoundException 等 Nest 内置异常都源自它。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "不带参数的 @Catch() 做什么？",
    "options": [
      "仅捕获 HttpException 实例",
      "捕获所有抛出的异常",
      "禁用该 controller 的异常处理",
      "仅捕获数据库错误"
    ],
    "correctIndex": 1,
    "explanation": "空的 @Catch() 为每种异常类型注册过滤器，传入具体类则将过滤器限定于那些异常。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters",
      "global-filters"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "全局异常过滤器在 Nest 中通常如何注册？",
    "options": [
      "把过滤器加入 tsconfig 文件",
      "给过滤器类加 @Global()",
      "用 app.useGlobalFilters(new MyFilter())",
      "从 AppModule 导出该过滤器"
    ],
    "correctIndex": 2,
    "explanation": "全局过滤器通过 useGlobalFilters 注册到应用实例，或以 APP_FILTER token 提供，它们作用于应用每条路由。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "拦截器在处理器返回后于哪个环节运行其代码？",
    "options": [
      "通过 next.handle() 返回的 Observable",
      "从不，拦截器仅在处理器前运行",
      "在 pipe 校验阶段内部",
      "响应已发送客户端之后"
    ],
    "correctIndex": 0,
    "explanation": "拦截器用 RxJS Observable 包裹处理器调用，因此 map 或 tap 等操作符可在结果到达客户端前转换或观察它。",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "哪个 RxJS 操作符转换 Nest 拦截器处理器发出的值？",
    "options": [
      "filter",
      "delay",
      "take",
      "map"
    ],
    "correctIndex": 3,
    "explanation": "map 对每个发出的值应用函数，因此 next.handle().pipe(map(data => data.value)) 会改变响应体。filter 会抑制值而非改变它们。",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "类要用作 Nest guard，必须实现什么？",
    "options": [
      "OnModuleInit",
      "CanActivate",
      "NestInterceptor",
      "PipeTransform"
    ],
    "correctIndex": 1,
    "explanation": "Guard 实现 CanActivate 并返回布尔值或布尔值的 Promise，返回 false 会使 Nest 抛出 ForbiddenException。",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "authorization"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "请求中 middleware、guards 和 pipes 按什么顺序执行？",
    "options": [
      "Pipes、guards、middleware",
      "Guards、middleware、pipes",
      "Middleware、guards，然后在处理器前执行 pipes",
      "Middleware、pipes，然后 guards"
    ],
    "correctIndex": 2,
    "explanation": "Middleware 在请求链中先运行，接着 guards 决定访问权限，pipes 紧邻处理器方法调用之前运行。",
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
    "question": "哪个工厂函数创建 NestJS 的自定义参数装饰器？",
    "options": [
      "createParamDecorator",
      "createGuard",
      "SetMetadata",
      "Injectable"
    ],
    "correctIndex": 0,
    "explanation": "createParamDecorator 构建从 ExecutionContext 提取值并注入处理器参数的装饰器。",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "模块 A 的 provider 要注入模块 B 需要满足什么？",
    "options": [
      "什么都不需要，所有 providers 默认全局",
      "模块 B 必须将该 provider 重新声明为 controller",
      "provider 类名须带 Injectable 后缀",
      "模块 A 必须导出该 provider，模块 B 必须导入模块 A"
    ],
    "correctIndex": 3,
    "explanation": "Nest 将 providers 隔离在模块内，只有导出的 providers 对导入所属模块的模块可见。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "哪种 provider 语法在运行时用工厂函数创建值？",
    "options": [
      "useClass",
      "useFactory",
      "useValue",
      "useExisting"
    ],
    "correctIndex": 1,
    "explanation": "useFactory 运行函数生成 provider 值，并可在其 inject 数组声明依赖，useValue 则提供静态值。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Nest 默认用什么 token 解析构造函数依赖？",
    "options": [
      "类名字符串",
      "类的文件路径",
      "参数类型",
      "参数顺序"
    ],
    "correctIndex": 2,
    "explanation": "Nest 读取 design:paramtypes 元数据，将构造函数参数与已注册 providers 匹配，非类 token 由 @Inject 装饰器提供显式 token。",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "哪个装饰器标记类可被 Nest 注入？",
    "options": [
      "@Injectable",
      "@Component",
      "@Service",
      "@Bean"
    ],
    "correctIndex": 0,
    "explanation": "@Injectable 附上 Nest 实例化和注入 provider 所需的元数据，没有它的类无法被容器解析。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "哪个装饰器在类中组合路径前缀与处理器方法？",
    "options": [
      "@Module",
      "@Injectable",
      "@Get",
      "@Controller"
    ],
    "correctIndex": 3,
    "explanation": "@Controller 将类注册为请求处理器，其参数成为该类所有方法装饰器的路由前缀。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "哪个装饰器提取请求中如 :id 的命名 URL 段？",
    "options": [
      "@Query",
      "@Param",
      "@Body",
      "@Headers"
    ],
    "correctIndex": 1,
    "explanation": "@Param 读取路径中声明的路由参数，@Query 读查询字符串值，@Body 读请求载荷。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "request-objects"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "哪个装饰器让处理器访问底层平台请求对象？",
    "options": [
      "@Res",
      "@Next",
      "@Req",
      "@Session"
    ],
    "correctIndex": 2,
    "explanation": "@Req 注入原始请求对象，可读取请求头、cookie 等底层细节，框架专用装饰器提供更可移植的替代。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "哪个工厂函数创建 Nest 应用实例？",
    "options": [
      "NestFactory.create",
      "new NestApplication()",
      "createApp()",
      "NestFactory.listen"
    ],
    "correctIndex": 0,
    "explanation": "NestFactory.create 从根模块构建应用容器，返回的应用随即公开 listen、useGlobalPipes 等配置方法。",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "所有模块初始化完成后运行哪个生命周期钩子？",
    "options": [
      "onModuleDestroy",
      "beforeApplicationShutdown",
      "onModuleInit",
      "onApplicationBootstrap"
    ],
    "correctIndex": 3,
    "explanation": "模块依赖就绪后运行 onModuleInit，每个模块初始化完成后运行 onApplicationBootstrap，关闭钩子随后以另一顺序在更晚运行。",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Nest 推荐用哪个包作为 SQL 数据库的 ORM 集成？",
    "options": [
      "经 @nestjs/platform-express 的 Express",
      "经 @nestjs/typeorm 的 TypeORM",
      "经 @nestjs/websockets 的 Socket.IO",
      "经 @nestjs/testing 的 Jest"
    ],
    "correctIndex": 1,
    "explanation": "@nestjs/typeorm 包将 TypeORM 接入依赖注入系统，其他数据层也记录了 Prisma 和 Mongoose 集成。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "哪个函数在根模块注册 TypeORM 连接？",
    "options": [
      "TypeOrmModule.register",
      "TypeOrmModule.forFeature",
      "TypeOrmModule.forRoot",
      "TypeOrmModule.create"
    ],
    "correctIndex": 2,
    "explanation": "TypeOrmModule.forRoot 为应用配置一次数据源，功能模块用 forFeature 注册实体 repositories。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "哪个装饰器将类标记为 TypeORM 实体？",
    "options": [
      "@Entity",
      "@Table",
      "@Model",
      "@Collection"
    ],
    "correctIndex": 0,
    "explanation": "@Entity 将类映射到数据库表，@Column 装饰器定义其列，Nest 可为已注册实体类注入 repositories。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Nest 应用中 PrismaService 的通常作用是什么？",
    "options": [
      "生成 HTTP controllers",
      "替代模块系统",
      "专门序列化响应",
      "继承 PrismaClient，并以 provider 形式管理数据库连接"
    ],
    "correctIndex": 3,
    "explanation": "PrismaService 继承 PrismaClient 并注册为可注入 provider，通常在模块初始化时连接、关闭时断开。",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "哪个函数为功能模块注册 Mongoose models？",
    "options": [
      "MongooseModule.forRoot",
      "MongooseModule.forFeature",
      "MongooseModule.connect",
      "MongooseModule.registerModel"
    ],
    "correctIndex": 1,
    "explanation": "forRoot 设置 MongoDB 连接，forFeature 为 schemas 提供可注入的 model token，随后用 @InjectModel 注入 models。",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "@InjectRepository(Cat) 向 Nest service 提供了什么？",
    "options": [
      "新的数据库连接",
      "用于 cats 的 HTTP 客户端",
      "Cat 实体的 TypeORM repository",
      "校验 pipe"
    ],
    "correctIndex": 2,
    "explanation": "@InjectRepository 解析 TypeOrmModule.forFeature 为实体注册的 repository，它公开 find、save 等持久化方法。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "数据库事务提供了什么保证？",
    "options": [
      "其中所有操作一起提交或一起回滚",
      "每条查询并行运行",
      "数据永久缓存",
      "HTTP 请求被加密"
    ],
    "correctIndex": 0,
    "explanation": "事务将多次写入分组，要么作为整体成功，要么失败时回滚，TypeORM 通过数据源或查询运行器 API 公开它们。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "哪个模块在 NestJS 中提供内存缓存？",
    "options": [
      "HttpModule",
      "ConfigModule",
      "ScheduleModule",
      "CacheModule"
    ],
    "correctIndex": 3,
    "explanation": "CacheModule 注册 cache manager 供 interceptors 和 services 使用，可配全局默认和逐路由存活时间。",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "哪个装饰器覆盖单个 controller 路由的缓存存活时间？",
    "options": [
      "@CacheKey",
      "@CacheTTL",
      "@Cacheable",
      "@InvalidateCache"
    ],
    "correctIndex": 1,
    "explanation": "CacheInterceptor 生效时 @CacheTTL 设置路由级存活时间，@CacheKey 则自定义生成的键。",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "哪个模块将 .env 变量加载进 Nest 应用？",
    "options": [
      "EnvModule",
      "DotenvModule",
      "ConfigModule",
      "SettingsModule"
    ],
    "correctIndex": 2,
    "explanation": "ConfigModule.forRoot 加载环境变量并通过 ConfigService 公开，设置 isGlobal 可避免在每个功能模块中导入。",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "NestJS 中哪个 service 按键读取配置值？",
    "options": [
      "ConfigService",
      "EnvService",
      "SettingsService",
      "ProcessService"
    ],
    "correctIndex": 0,
    "explanation": "ConfigService.get 从已加载的环境变量和其它配置来源读取值，可在任何需要配置处注入。",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "NestJS 提供的默认 logger 是哪个类？",
    "options": [
      "Console",
      "Log4js",
      "Winston",
      "Logger"
    ],
    "correctIndex": 3,
    "explanation": "Nest 自带 Logger 类，含 log、error、warn、debug、verbose 方法，自定义 logger 可传给 app.useLogger。",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "哪种日志级别供通常隐藏的详细诊断输出使用？",
    "options": [
      "error",
      "debug",
      "warn",
      "fatal"
    ],
    "correctIndex": 1,
    "explanation": "除非日志级别配置启用，debug 消息通常被过滤，Nest 还支持更详细的 verbose 级别。",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "哪个 Nest 包提供 Passport 集成？",
    "options": [
      "仅 @nestjs/jwt",
      "@nestjs/websockets",
      "@nestjs/passport",
      "@nestjs/cache-manager"
    ],
    "correctIndex": 2,
    "explanation": "@nestjs/passport 将 Passport strategies 包装为可注入 providers 并提供 AuthGuard 混入，JWT 签名由 @nestjs/jwt 单独处理。",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "哪个辅助类读取如 @Roles 等自定义装饰器附上的元数据？",
    "options": [
      "Reflector",
      "Validator",
      "Serializer",
      "CacheManager"
    ],
    "correctIndex": 0,
    "explanation": "Reflector.getAllAndOverride 读取当前类和处理器的元数据，guards 常用它比较所需角色与用户角色。",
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
    "question": "哪个装饰器声明类为 WebSocket 网关？",
    "options": [
      "@Controller",
      "@Socket",
      "@SubscribeMessage",
      "@WebSocketGateway"
    ],
    "correctIndex": 3,
    "explanation": "@WebSocketGateway 标记处理实时事件的 provider，@SubscribeMessage 在其中绑定单个消息处理器。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "哪个装饰器在 code-first GraphQL 中公开查询 resolver？",
    "options": [
      "@Get",
      "@Query",
      "@Resolve",
      "@GraphQL"
    ],
    "correctIndex": 1,
    "explanation": "在 code-first GraphQL 中，resolver 方法上的 @Query 定义根查询字段，返回类型来自 TypeScript 元数据。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "哪个装饰器按 cron 表达式运行方法？",
    "options": [
      "@Interval",
      "@Timeout",
      "@Cron",
      "@Schedule"
    ],
    "correctIndex": 2,
    "explanation": "@Cron 接受 cron 表达式或 CronExpression 常量并按该计划调用方法，必须先导入 ScheduleModule.forRoot。",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "哪个装饰器将方法标记为 Bull 队列处理器？",
    "options": [
      "@Process",
      "@Queue",
      "@Worker",
      "@Job"
    ],
    "correctIndex": 0,
    "explanation": "@Process 将方法注册为命名队列作业的处理器，作业经 Queue 实例或客户端代理添加。",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "哪个工具根据 providers 和 controllers 构建测试模块？",
    "options": [
      "ModuleBuilder",
      "NestFactory.createTesting",
      "TestingModule.create",
      "Test.createTestingModule"
    ],
    "correctIndex": 3,
    "explanation": "@nestjs/testing 的 Test.createTestingModule 编译隔离的模块容器，结果模块可用 get 解析 providers。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "端到端测试中哪个辅助工具向 Nest 应用发送 HTTP 请求？",
    "options": [
      "jest.fn",
      "supertest",
      "axios-mock",
      "mockRequest"
    ],
    "correctIndex": 1,
    "explanation": "supertest 接受 app.getHttpServer() 返回的 HTTP 服务器，并链式使用 expect(200) 等断言，覆盖完整路由与中间件栈。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "哪个 CLI 命令脚手架生成名为 cats 的 controller？",
    "options": [
      "nest new controller cats",
      "nest build controller cats",
      "nest generate controller cats",
      "nest add controller cats"
    ],
    "correctIndex": 2,
    "explanation": "nest generate controller cats（或 nest g co cats）创建 controller 文件并更新模块，CLI 也可生成 services、modules 和 pipes。",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "哪个函数从 Nest 应用生成 OpenAPI 文档？",
    "options": [
      "SwaggerModule.createDocument",
      "SwaggerModule.setup",
      "OpenApiModule.generate",
      "app.createSwagger"
    ],
    "correctIndex": 0,
    "explanation": "SwaggerModule.createDocument 构建文档对象，SwaggerModule.setup 在选定路径以 Swagger UI 提供服务。",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Nest 微服务 controller 中哪个装饰器处理消息模式？",
    "options": [
      "@EventPattern",
      "@Get",
      "@Payload",
      "@MessagePattern"
    ],
    "correctIndex": 3,
    "explanation": "@MessagePattern 将处理器绑定到请求-响应消息，@EventPattern 处理即发即弃事件。",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "ExecutionContext 的哪个方法返回 HTTP 请求对象？",
    "options": [
      "ctx.getRequest()",
      "ctx.switchToHttp().getRequest()",
      "ctx.getArgs()",
      "ctx.switchToRpc().getRequest()"
    ],
    "correctIndex": 1,
    "explanation": "switchToHttp 将通用上下文收窄到 HTTP，getRequest 返回平台请求，使 guards 和 interceptors 可跨传输复用。",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "request-objects"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "ValidationPipe 的 transform: true 有什么作用？",
    "options": [
      "跳过所有校验",
      "加密请求体",
      "将载荷转换为 DTO 类实例",
      "将所有响应转为字符串"
    ],
    "correctIndex": 2,
    "explanation": "开启 transform 后，class-transformer 构建 DTO 实例，使默认值和类方法可用，也影响传给处理器的值。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "如何针对不同调用方公开不同响应字段？",
    "options": [
      "用 @Expose 和 @Exclude 结合序列化分组",
      "创建两个同路由的 controllers",
      "启用 CORS",
      "在响应上使用 @Body"
    ],
    "correctIndex": 0,
    "explanation": "class-transformer 分组允许每次转换包含或排除属性，ClassSerializerInterceptor 可接收请求的当前分组。",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "当请求体包含 { name: \"Ann\", role: \"admin\" } 时会发生什么？\n\n```\nclass CreateDto {\n  @IsString() name: string;\n}\n@Post()\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: CreateDto) {\n  return dto;\n}\n```",
    "options": [
      "两个字段都返回",
      "name 从 dto 中被移除",
      "role 从 dto 中被移除",
      "抛出验证错误"
    ],
    "correctIndex": 2,
    "explanation": "whitelist 会剥离没有验证装饰器的属性，因此 role 被丢弃而带有装饰器的 name 保留。未设置 forbidNonWhitelisted 时不会抛出错误。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "启用 ValidationPipe 后，哪个请求体可以被接受？\n\n```\nclass UserDto {\n  @IsEmail() email: string;\n  @MinLength(6) password: string;\n}\n@Post()\nsignup(@Body() dto: UserDto) { return dto; }\n```",
    "options": [
      "{ email: \"not-an-email\", password: \"123456\" }",
      "{ email: \"a@b.com\", password: \"12345\" }",
      "{ email: \"a@b.com\" }",
      "{ email: \"a@b.com\", password: \"123456\" }"
    ],
    "correctIndex": 3,
    "explanation": "IsEmail 接受有效的邮箱地址，MinLength(6) 要求至少六个字符。其他请求体都至少违反了一个装饰器规则。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "响应中会出现哪个属性？\n\n```\nclass UserEntity {\n  @Exclude() password: string;\n  @Expose() name: string;\n}\n@UseInterceptors(ClassSerializerInterceptor)\n@Get()\nme() { return new UserEntity(); }\n```",
    "options": [
      "password 和 name 都会出现",
      "只有 name",
      "只有 password",
      "两个属性都不会出现"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor 应用 class-transformer 元数据，因此 password 被排除，name 在序列化响应中公开。",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "启用 ClassSerializerInterceptor 后，输出是什么？\n\n```\nclass UserDto {\n  @Exclude({ toPlainOnly: true }) secret: string;\n  name: string;\n}\n@Get()\nuser(): UserDto { return Object.assign(new UserDto(), { secret: \"x\", name: \"Ann\" }); }\n```",
    "options": [
      "{ name: \"Ann\" }",
      "{ secret: \"x\", name: \"Ann\" }",
      "{ secret: \"x\" }",
      "一个空对象"
    ],
    "correctIndex": 0,
    "explanation": "toPlainOnly 在将类实例转换为普通响应对象时移除 secret。该值在应用内部仍然存在。",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "这个过滤器对 NotFoundException 响应什么？\n\n```\n@Catch(HttpException)\nclass MyFilter implements ExceptionFilter {\n  catch(exception: HttpException, host: ArgumentsHost) {\n    host.switchToHttp().getResponse()\n      .status(exception.getStatus()).send({ ok: false });\n  }\n}\n```",
    "options": [
      "500 并附带 Nest 默认错误响应体",
      "200 并附带空响应体",
      "404 并附带响应体 { ok: false }",
      "不响应，请求一直挂起"
    ],
    "correctIndex": 2,
    "explanation": "该过滤器通过 getStatus 读取异常状态码，因此 NotFoundException 映射为 404。然后它通过 HTTP 响应发送自己的 JSON 响应体。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "哪个异常类默认产生 HTTP 400？\n\n```\n@Get()\nfail() {\n  throw new BadRequestException(\"bad input\");\n}\n```",
    "options": [
      "UnauthorizedException",
      "InternalServerErrorException",
      "NotFoundException",
      "BadRequestException"
    ],
    "correctIndex": 3,
    "explanation": "BadRequestException 映射为 HTTP 400，其消息成为默认响应体的一部分。Nest 无需自定义过滤器即可自动处理它。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "如何为整个应用激活这个过滤器？\n\n```\n@Catch()\nclass AllFilter implements ExceptionFilter {\n  catch(exception: unknown, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(500).send(\"error\");\n  }\n}\n```",
    "options": [
      "app.useGlobalPipes(new AllFilter())",
      "app.useGlobalFilters(new AllFilter())",
      "将 @UseInterceptors(AllFilter) 添加到 AppModule",
      "调用 AllFilter.register()"
    ],
    "correctIndex": 1,
    "explanation": "useGlobalFilters 将过滤器注册到应用实例上，使其适用于每条路由。或者也可以使用 APP_FILTER 令牌提供它。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "响应体是什么？\n\n```\n@Injectable()\nclass WrapInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(map(data => ({ data, ok: true })));\n  }\n}\n@UseInterceptors(WrapInterceptor)\n@Get()\nlist() { return [1, 2]; }\n```",
    "options": [
      "{ data: [1, 2], ok: true }",
      "[1, 2]",
      "{ ok: true }",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "map 在发送响应之前将处理函数发出的结果转换为一个包装对象。处理函数本身仍返回原始数组。",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "日志行在何时执行？\n\n```\n@Injectable()\nclass TimingInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    const start = Date.now();\n    return next.handle().pipe(tap(() => console.log(Date.now() - start)));\n  }\n}\n```",
    "options": [
      "处理函数开始之前",
      "仅当抛出异常时",
      "永远不执行，tap 不是 RxJS 操作符",
      "处理函数发出值之后"
    ],
    "correctIndex": 3,
    "explanation": "tap 在 Observable 发出值时运行回调，这发生在处理函数返回值之后。除非提供了单独的错误处理函数，否则错误会跳过 next 回调。",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "logging"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "应用这个守卫且它返回 false 时会发生什么？\n\n```\n@Injectable()\nclass AuthGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    return !!ctx.switchToHttp().getRequest().headers.token;\n  }\n}\n@UseGuards(AuthGuard)\n@Get()\nsecret() { return \"ok\"; }\n```",
    "options": [
      "处理函数在 token 为 undefined 的情况下运行",
      "Nest 抛出 BadRequestException",
      "Nest 抛出 ForbiddenException",
      "请求被重定向"
    ],
    "correctIndex": 2,
    "explanation": "从 canActivate 返回 false 会拒绝访问，Nest 响应 HTTP 403 Forbidden。处理函数不会被调用。",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "authorization"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "对于 GET /items/12，处理函数接收到什么？\n\n```\n@Get(\":id\")\nget(@Param(\"id\", ParseIntPipe) id: number) {\n  return typeof id;\n}\n```",
    "options": [
      "字符串 \"12\"",
      "数字 12",
      "undefined",
      "一个 BadRequestException"
    ],
    "correctIndex": 1,
    "explanation": "ParseIntPipe 在处理函数运行前将路由参数转换为数字。其返回类型为 number，因此 typeof 得到的是 number。",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "这个中间件做什么？\n\n```\nconst logger = (req: Request, res: Response, next: NextFunction) => {\n  console.log(req.method);\n  next();\n};\nexport class AppModule implements NestModule {\n  configure(c: MiddlewareConsumer) { c.apply(logger).forRoutes(\"*\"); }\n}\n```",
    "options": [
      "记录每条路由的 HTTP 方法",
      "记录响应体",
      "阻止所有请求",
      "注册一个全局过滤器"
    ],
    "correctIndex": 0,
    "explanation": "该中间件记录 req.method 并调用 next() 让请求继续。forRoutes(\"*\") 将其应用到每条路由。",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "哪个值被注入到 userId？\n\n```\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\n  const req = ctx.switchToHttp().getRequest();\n  return req.user[data];\n});\n@Get()\nme(@User(\"id\") userId: string) { return userId; }\n```",
    "options": [
      "整个请求对象",
      "字符串 \"id\"",
      "始终为 undefined",
      "req.user.id 的值"
    ],
    "correctIndex": 3,
    "explanation": "createParamDecorator 将 \"id\" 作为 data 传入，装饰器返回 req.user.id。处理函数参数接收到提取出的这个值。",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "对于带有请求头 x-trace: abc 的请求，这个处理函数返回什么？\n\n```\n@Get()\ntrace(@Req() req: Request) {\n  return req.headers[\"x-trace\"];\n}\n```",
    "options": [
      "完整的请求头对象",
      "undefined",
      "abc",
      "x-trace"
    ],
    "correctIndex": 2,
    "explanation": "@Req 注入原始请求，Node 会将请求头名称转为小写。x-trace 请求头的值是 abc。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "这个模块允许什么？\n\n```\n@Module({\n  providers: [ConfigService],\n  exports: [ConfigService]\n})\nexport class ConfigModule {}\n```",
    "options": [
      "只有 ConfigModule 能使用 ConfigService",
      "任何导入 ConfigModule 的模块都可以注入 ConfigService",
      "ConfigService 会自动变为全局",
      "控制器不能注入 ConfigService"
    ],
    "correctIndex": 1,
    "explanation": "被导出的提供者对导入该导出模块的模块可见。没有 exports 时，ConfigService 将是 ConfigModule 的私有成员。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "作为 API_URL 注入的值是什么？\n\n```\n@Module({\n  providers: [{\n    provide: \"API_URL\",\n    useFactory: () => process.env.API_URL || \"http://localhost\"\n  }]\n})\nexport class AppModule {}\n```",
    "options": [
      "process.env.API_URL 的值或 http://localhost",
      "字符串 \"API_URL\"",
      "一个模块的 Promise",
      "在所有情况下都是 undefined"
    ],
    "correctIndex": 0,
    "explanation": "useFactory 在运行时返回提供者值，存在环境变量时使用该变量。否则使用备用字符串。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "configuration"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "控制器应如何注入这个提供者？\n\n```\n@Module({\n  providers: [{ provide: \"TOKEN\", useValue: { key: \"abc\" } }]\n})\nexport class AppModule {}\n```",
    "options": [
      "constructor(token: TOKEN)",
      "constructor(token: string)",
      "无法注入它",
      "constructor(@Inject(\"TOKEN\") token: { key: string })"
    ],
    "correctIndex": 3,
    "explanation": "字符串令牌没有可作元数据的类类型，必须用 @Inject 解析。被注入的值正是 useValue 注册的那个对象。",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "关闭时这些钩子按什么顺序运行？\n\n```\nexport class AppService implements OnModuleDestroy, OnApplicationShutdown {\n  onModuleDestroy() { console.log(\"module\"); }\n  onApplicationShutdown() { console.log(\"app\"); }\n}\n```",
    "options": [
      "先 app 后 module",
      "只有 module",
      "先 module 后 app",
      "只有 app"
    ],
    "correctIndex": 2,
    "explanation": "onModuleDestroy 在 onApplicationShutdown 之前运行，让各个模块先做清理。beforeApplicationShutdown 会运行得更早。",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "这个配置块做什么？\n\n```\n@Module({\n  imports: [TypeOrmModule.forRoot({\n    type: \"postgres\", host: \"localhost\",\n    entities: [Cat], synchronize: true\n  })]\n})\nexport class AppModule {}\n```",
    "options": [
      "注册一个 MongoDB 客户端",
      "为 PostgreSQL 配置 TypeORM 数据源",
      "创建一个 GraphQL 模式",
      "启用缓存"
    ],
    "correctIndex": 1,
    "explanation": "TypeOrmModule.forRoot 根据给定选项创建应用范围的数据源。entities 中列出的实体类会被功能模块使用。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "这里注入了哪个仓库？\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(\n    @InjectRepository(Cat) private repo: Repository<Cat>\n  ) {}\n}\n```",
    "options": [
      "Cat 的 TypeORM 仓库",
      "Cat 的 Mongoose 模型",
      "一个 Prisma 客户端",
      "一个原始 HTTP 客户端"
    ],
    "correctIndex": 0,
    "explanation": "@InjectRepository 解析 TypeOrmModule.forFeature(Cat) 提供的仓库。该服务可以对它调用 repo.find 和 repo.save。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "这个查询返回什么？\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n  find() { return this.repo.find({ where: { age: 3 } }); }\n}\n```",
    "options": [
      "只有第一只猫",
      "一个计数",
      "不论年龄的所有猫",
      "所有 age 为 3 的猫"
    ],
    "correctIndex": 3,
    "explanation": "带 where 子句的 find 返回符合条件的所有实体。它解析为 Cat 实体组成的数组。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "这里的 onModuleInit 起什么作用？\n\n```\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleInit {\n  async onModuleInit() { await this.$connect(); }\n}\n```",
    "options": [
      "生成 Prisma 客户端",
      "关闭连接",
      "模块初始化时打开数据库连接",
      "创建一个 REST 控制器"
    ],
    "correctIndex": 2,
    "explanation": "PrismaClient 需要显式建立连接，onModuleInit 是打开连接的自然 Nest 钩子。通常配套的 onModuleDestroy 会调用 $disconnect。",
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
    "question": "这个 Prisma 调用返回什么？\n\n```\n@Injectable()\nexport class UserService {\n  constructor(private prisma: PrismaService) {}\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\n}\n```",
    "options": [
      "单个用户",
      "所有活跃用户",
      "用户数量",
      "什么都不返回，Prisma 调用是同步的"
    ],
    "correctIndex": 1,
    "explanation": "findMany 返回一个 Promise，解析为符合 where 过滤条件的所有记录，这里是每个活跃用户。调用方必须 await 它或从处理函数中返回它。",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "哪个令牌提供 Cat 模型？\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectModel(Cat.name) private catModel: Model<CatDocument>) {}\n  list() { return this.catModel.find().exec(); }\n}\n```",
    "options": [
      "forFeature 提供的令牌 Cat.name",
      "Cat 类本身",
      "一个 TypeORM 仓库",
      "字符串 \"Model\""
    ],
    "correctIndex": 0,
    "explanation": "MongooseModule.forFeature 在 Cat.name 下注册提供者，@InjectModel 将其注入。返回的模型支持 find 以及其他 Mongoose 操作。",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "这个自定义仓库公开了什么？\n\n```\n@Injectable()\nexport class CatRepository {\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n  findByName(name: string) { return this.repo.find({ where: { name } }); }\n}\n```",
    "options": [
      "只有 TypeORM 内置方法",
      "一个新的数据库连接",
      "一个 HTTP 端点",
      "一个包装了注入仓库的 findByName 方法"
    ],
    "correctIndex": 3,
    "explanation": "自定义仓库封装常用查询，并委托给注入的 TypeORM 仓库。控制器或服务可以像注入任何提供者一样注入它。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "如果第二次保存失败，会发生什么？\n\n```\nasync transfer(dataSource: DataSource) {\n  await dataSource.transaction(async (manager) => {\n    await manager.save(new Cat());\n    await manager.save(new Cat());\n  });\n}\n```",
    "options": [
      "两次保存都保留并提交",
      "只重试第二次保存",
      "第一次保存被回滚",
      "事务被忽略"
    ],
    "correctIndex": 2,
    "explanation": "dataSource.transaction 在回调抛出错误时回滚其中的所有操作。第二次保存失败时，两次保存都不会被持久化。",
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
    "question": "这里的缓存生命周期是多少？\n\n```\n@Module({\n  imports: [CacheModule.register({ ttl: 5, isGlobal: true })]\n})\nexport class AppModule {}\n```",
    "options": [
      "5 毫秒",
      "5 秒",
      "5 分钟",
      "无限制"
    ],
    "correctIndex": 1,
    "explanation": "CacheModule 的 ttl 以秒为单位，因此缓存项默认在 5 秒后过期。isGlobal 使缓存无需重复导入即可使用。",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "configuration"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "```\n@CacheTTL(60) 做什么？\n@Controller(\"items\")\nexport class ItemsController {\n  @Get()\n  @UseInterceptors(CacheInterceptor)\n  @CacheTTL(60)\n  list() { return []; }\n}\n```",
    "options": [
      "为该路由设置 60 秒的生命周期",
      "为该路由禁用缓存",
      "设置 60 毫秒的超时",
      "更改缓存键"
    ],
    "correctIndex": 0,
    "explanation": "CacheTTL 覆盖被装饰路由的模块默认 TTL，使用 60 秒。该设置需要 CacheInterceptor 生效才有意义。",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "如何从环境中读取 PORT？\n\n```\n@Injectable()\nexport class AppService {\n  constructor(private config: ConfigService) {}\n  port() { return this.config.get<string>(\"PORT\"); }\n}\n```",
    "options": [
      "只能用 process.env.PORT",
      "ConfigModule.get(\"PORT\")",
      "它会自动以数字形式注入",
      "ConfigService.get 读取已加载的配置值"
    ],
    "correctIndex": 3,
    "explanation": "ConfigService.get 从环境变量和其他已配置来源中解析该键。必须导入 ConfigModule，通常设置 isGlobal 为 true。",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "isGlobal: true 起什么作用？\n\n```\n@Module({\n  imports: [ConfigModule.forRoot({ isGlobal: true })]\n})\nexport class AppModule {}\n```",
    "options": [
      "无需 ConfigService 就能使用环境值",
      "以全局模式启动应用",
      "避免在每个功能模块中导入 ConfigModule",
      "禁用 .env 加载"
    ],
    "correctIndex": 2,
    "explanation": "全局模块只注册一次，其导出的提供者随处可见。ConfigService 仍可以在任何模块中正常注入。",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration",
      "modules"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "这个日志记录器会输出哪段文本？\n\n```\n@Injectable()\nexport class CatsService {\n  private readonly logger = new Logger(CatsService.name);\n  find() { this.logger.log(\"finding cats\"); }\n}\n```",
    "options": [
      "只有 finding cats，没有上下文",
      "带有 CatsService 上下文的 finding cats",
      "一条 debug 级别消息",
      "什么都不输出，Logger 必须被注入"
    ],
    "correctIndex": 1,
    "explanation": "new Logger(CatsService.name) 设置了日志输出中显示的上下文。调用 log 以 log 级别写入消息 finding cats。",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "services"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "哪个调用写入 error 级别消息？\n\n```\n@Injectable()\nexport class AppService {\n  private readonly logger = new Logger(AppService.name);\n  fail() { this.logger.error(\"db down\"); }\n}\n```",
    "options": [
      "logger.error(\"db down\")",
      "logger.log(\"db down\")",
      "logger.verbose(\"db down\")",
      "logger.debug(\"db down\")"
    ],
    "correctIndex": 0,
    "explanation": "error 方法以 error 级别写入，并可选择附带堆栈跟踪。其他方法分别以各自的级别写入。",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "```\nAuthGuard(\"local\") 使用什么？\n@Controller(\"auth\")\nexport class AuthController {\n  @UseGuards(AuthGuard(\"local\"))\n  @Post(\"login\")\n  login(@Request() req) { return req.user; }\n}\n```",
    "options": [
      "直接使用 JWT 密钥",
      "仅使用 ConfigService",
      "自动使用用户数据库仓库",
      "已注册的 Passport local 策略"
    ],
    "correctIndex": 3,
    "explanation": "AuthGuard 是一个混入类，委托给命名的 Passport 策略，这里是 local。成功后 Passport 会将验证后的用户挂到请求上。",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "对于被装饰的路由，getAllAndOverride(\"roles\", ...) 返回什么？\n\n```\n@Roles(\"admin\")\n@Get(\"admin\")\nadmin() { return \"ok\"; }\nexport class RolesGuard implements CanActivate {\n  constructor(private reflector: Reflector) {}\n  canActivate(ctx: ExecutionContext) {\n    return this.reflector.getAllAndOverride(\"roles\", [ctx.getHandler(), ctx.getClass()]) === undefined;\n  }\n}\n```",
    "options": [
      "undefined",
      "\"admin\"",
      "[\"admin\"]",
      "true"
    ],
    "correctIndex": 2,
    "explanation": "@Roles(\"admin\") 在用 SetMetadata 实现时将 roles 元数据设为 [\"admin\"]。getAllAndOverride 先从处理函数读取，再读取类。",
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
    "question": "handleEvent 处理哪种消息？\n\n```\n@WebSocketGateway()\nexport class EventsGateway {\n  @SubscribeMessage(\"events\")\n  handleEvent(@MessageBody() data: string): string {\n    return data;\n  }\n}\n```",
    "options": [
      "任何 HTTP GET 请求",
      "名为 events 的消息",
      "不论名称的所有消息",
      "仅来自服务器的消息"
    ],
    "correctIndex": 1,
    "explanation": "@SubscribeMessage(\"events\") 为该事件名称注册处理函数。返回值会作为确认发回客户端。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "这个解析器定义了什么类型的字段？\n\n```\n@Resolver()\nexport class CatsResolver {\n  @Query(() => [Cat])\n  cats() { return []; }\n}\n```",
    "options": [
      "返回 Cat 列表的查询",
      "返回单个 Cat 的变更",
      "一个 REST GET 端点",
      "一个订阅"
    ],
    "correctIndex": 0,
    "explanation": "@Query 声明根查询字段，() => [Cat] 类型告诉 GraphQL 它返回 Cat 对象列表。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "这个任务运行的频率是多少？\n\n```\n@Injectable()\nexport class TasksService {\n  @Cron(\"0 */2 * * * *\")\n  handle() { console.log(\"tick\"); }\n}\n```",
    "options": [
      "每 2 秒",
      "每小时",
      "每 2 小时",
      "每 2 分钟"
    ],
    "correctIndex": 3,
    "explanation": "在六字段 cron 表达式中，第一个字段是秒，因此 0 */2 * * * * 在每两分钟的第 0 秒触发。必须导入 ScheduleModule.forRoot。",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "哪个方法处理作业？\n\n```\n@Processor(\"email\")\nexport class EmailProcessor {\n  @Process(\"welcome\")\n  async handle(job: Job) {\n    await sendMail(job.data);\n  }\n}\n```",
    "options": [
      "任何队列上的任何作业",
      "仅 HTTP 请求",
      "email 队列上名为 welcome 的作业",
      "仅重复作业"
    ],
    "correctIndex": 2,
    "explanation": "@Processor(\"email\") 将类绑定到 email 队列，@Process(\"welcome\") 选择同名作业。同一队列上其他名称的作业不在这里处理。",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "module.get 返回什么？\n\n```\nconst module = await Test.createTestingModule({\n  providers: [CatsService]\n}).compile();\nconst service = module.get<CatsService>(CatsService);\n```",
    "options": [
      "一个已编译的 Nest 应用",
      "来自测试模块的 CatsService 实例",
      "一个模拟的 HTTP 响应",
      "在调用 app.listen 之前为 undefined"
    ],
    "correctIndex": 1,
    "explanation": "compile 构建测试容器，get 从中解析提供者实例。普通单元测试不会启动 HTTP 服务器。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "这个测试做了哪个断言？\n\n```\nconst app = moduleFixture.createNestApplication();\nawait app.init();\nreturn request(app.getHttpServer())\n  .get(\"/cats\")\n  .expect(200);\n```",
    "options": [
      "GET /cats 以状态 200 响应",
      "POST /cats 创建一只猫",
      "服务返回一个数组",
      "应用在 3000 端口监听"
    ],
    "correctIndex": 0,
    "explanation": "supertest 通过 Nest HTTP 服务器发送 GET 请求，expect(200) 断言响应状态。app.init 准备应用但不绑定端口。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "哪个 CLI 命令生成这个文件？\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get()\n  findAll() { return []; }\n}\n```",
    "options": [
      "nest g service cats",
      "nest g module cats",
      "nest g pipe cats",
      "nest g controller cats"
    ],
    "correctIndex": 3,
    "explanation": "nest generate controller cats 创建带有基本 GET 路由的 CatsController，并将其注册到模块中。其他命令生成不同的构建块。",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "controllers"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "@ApiOperation 添加了什么？\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @ApiOperation({ summary: \"List cats\" })\n  @Get()\n  findAll() { return []; }\n}\n```",
    "options": [
      "一条验证规则",
      "一条缓存指令",
      "在生成的 OpenAPI 文档中为该操作添加摘要",
      "一个新的路由前缀"
    ],
    "correctIndex": 2,
    "explanation": "ApiOperation 为该路由的 OpenAPI 操作添加 summary 和 description 等元数据。SwaggerModule.createDocument 会将其包含在文档中。",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "decorators"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "sum 是什么类型的处理函数？\n\n```\n@Controller()\nexport class SumController {\n  @MessagePattern(\"sum\")\n  sum(@Payload() data: number[]) {\n    return data.reduce((a, b) => a + b, 0);\n  }\n}\n```",
    "options": [
      "一个 HTTP GET 处理函数",
      "用于请求-响应消息传递的消息模式处理函数",
      "一个 cron 作业",
      "一个 WebSocket 客户端"
    ],
    "correctIndex": 1,
    "explanation": "@MessagePattern 将 sum 注册为响应已连接微服务中名为 sum 的消息。使用 send() 的客户端会收到返回值。",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "这行日志打印什么？\n\n```\n@Injectable()\nclass AuditInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    console.log(ctx.getClass().name, ctx.getHandler().name);\n    return next.handle();\n  }\n}\n```",
    "options": [
      "控制器类名和处理函数方法名",
      "请求体和请求头",
      "仅响应状态",
      "模块名和端口"
    ],
    "correctIndex": 0,
    "explanation": "getClass 返回控制器类，getHandler 返回方法函数，因此两者的名称标识了路由。ExecutionContext 适用于 HTTP、RPC 和 WebSocket。",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "interceptors"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "这个启动配置启用了什么？\n\n```\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  app.enableCors({ origin: \"https://example.com\" });\n  await app.listen(3000);\n}\nbootstrap();\n```",
    "options": [
      "全局异常过滤器",
      "仅 HTTPS",
      "一个微服务传输层",
      "针对给定来源的 CORS"
    ],
    "correctIndex": 3,
    "explanation": "enableCors 为选定来源配置跨域资源共享（CORS）响应头。随后 listen 在 3000 端口启动 HTTP 服务器。",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "controllers"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "对于 GET /cats/7，id 的值是什么？\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get(\":id\")\n  findOne(@Param(\"id\") id: string) {\n    return id;\n  }\n}\n```",
    "options": [
      "\"cats\"",
      "undefined",
      "\"7\"",
      "整个路径"
    ],
    "correctIndex": 2,
    "explanation": "路由参数 :id 捕获 cats 之后的路径段，@Param(\"id\") 将其作为字符串绑定到处理函数参数。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "request-objects"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "这个服务调用的结果是什么？\n\n```\n@Injectable()\nexport class CalcService {\n  private total = 0;\n  add(n: number) { this.total += n; return this.total; }\n}\n// injected into a singleton provider scope\n```",
    "options": [
      "每次调用都从零开始",
      "调用在共享实例上累积",
      "每次调用都创建一个新实例",
      "因为 total 是私有的而抛出错误"
    ],
    "correctIndex": 1,
    "explanation": "Nest 提供者默认是单例，因此复用同一实例，total 在多次调用之间保留值。private 可见性仅影响 TypeScript 访问。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "这个 DTO 配合 ValidationPipe 会产生哪个错误？\n\n```\nclass CreateCatDto {\n  @IsInt() @Min(1) age: number;\n}\n@Post()\ncreate(@Body() dto: CreateCatDto) { return dto; }\n// body: { age: 0 }\n```",
    "options": [
      "来自验证的 BadRequestException",
      "没有错误，0 是数字",
      "NotFoundException",
      "InternalServerErrorException"
    ],
    "correctIndex": 0,
    "explanation": "age 为 0 时 Min(1) 验证失败，ValidationPipe 将验证失败转换为 BadRequestException，并附带失败约束的详细信息。",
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
    "question": "响应中包含哪个字段？\n\n```\n@Controller(\"users\")\nexport class UsersController {\n  @UseInterceptors(ClassSerializerInterceptor)\n  @Get()\n  me() { return Object.assign(new UserDto(), { id: 1, password: \"x\" }); }\n}\nclass UserDto { @Expose() id: number; @Exclude() password: string; }\n```",
    "options": [
      "id 和 password",
      "仅 password",
      "两个字段都不包含",
      "仅 id"
    ],
    "correctIndex": 3,
    "explanation": "ClassSerializerInterceptor 在序列化返回的实例时应用 @Expose 和 @Exclude，因此包含 id 并移除 password。",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "这个 Prisma 调用做什么？\n\n```\n@Injectable()\nexport class TransferService {\n  constructor(private prisma: PrismaService) {}\n  run() {\n    return this.prisma.$transaction([\n      this.prisma.account.update({ where: { id: 1 }, data: { balance: { decrement: 10 } } }),\n      this.prisma.account.update({ where: { id: 2 }, data: { balance: { increment: 10 } } })\n    ]);\n  }\n}\n```",
    "options": [
      "只运行第一次更新",
      "在事务外并行运行这些更新",
      "原子地运行两次更新",
      "创建两个账户"
    ],
    "correctIndex": 2,
    "explanation": "$transaction 的数组形式在单个数据库事务中执行所有操作，任一失败都会回滚。",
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
    "question": "用 @nestjs/passport 的哪个类创建自定义 JWT 或 Local 策略？",
    "options": [
      "PassportModule",
      "AuthGuard",
      "PassportStrategy",
      "JwtService"
    ],
    "correctIndex": 2,
    "explanation": "PassportStrategy 是将 passport 策略与 Nest 依赖注入结合的混入类。子类实现 validate() 返回已认证的用户。",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "@nestjs/passport 的哪个内置守卫使用命名的 Passport 策略保护路由？",
    "options": [
      "RolesGuard",
      "AuthGuard(\"jwt\")",
      "ThrottlerGuard",
      "CacheInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "AuthGuard(\"jwt\") 返回委托给 JWT passport 策略的守卫。未认证的请求会在处理函数运行前被拒绝。",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "在 JWT Passport 策略中，解码后的载荷通常用于什么？",
    "options": [
      "在每次请求时生成新令牌",
      "序列化响应体",
      "注册新路由",
      "查找并返回成为 req.user 的用户"
    ],
    "correctIndex": 3,
    "explanation": "validate() 方法接收解码后的载荷并返回用户对象，Nest 将其挂到 req.user 上。守卫和处理函数随后可以读取它。",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "在 NestJS 中将路由限制为特定角色的常用方式是什么？",
    "options": [
      "将 @Roles() 元数据与通过 Reflector 读取它的守卫结合",
      "在管道中设置状态码",
      "在 main.ts 中检查角色",
      "将角色添加到 @Module 的 exports 数组"
    ],
    "correctIndex": 0,
    "explanation": "自定义装饰器将所需角色存为元数据，守卫将该元数据与当前用户角色比较。Reflector 读取装饰器设置的元数据。",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Nest 文档常推荐哪个库进行基于用户能力的细粒度授权？",
    "options": [
      "Formidable",
      "Helmet",
      "CASL",
      "Multer"
    ],
    "correctIndex": 2,
    "explanation": "CASL 定义描述用户能对某主题做什么的能力，Nest 通过守卫和装饰器集成它进行细粒度检查。",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "自定义的 @Roles(\"admin\") 装饰器内部通常做什么？",
    "options": [
      "创建一张新的数据库表",
      "立即抛出 ForbiddenException",
      "注册全局中间件",
      "在处理函数上设置可供守卫读取的元数据"
    ],
    "correctIndex": 3,
    "explanation": "用 SetMetadata 构建的自定义装饰器将键值元数据挂到类或方法上。守卫用 Reflector 读取它并决定访问权限。",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "decorators"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "哪个装饰器将类变为 NestJS 中的 WebSocket 网关？",
    "options": [
      "@Controller()",
      "@WebSocketGateway()",
      "@Socket()",
      "@SubscribeMessage()"
    ],
    "correctIndex": 1,
    "explanation": "@WebSocketGateway() 将提供者标记为网关，使 Nest 可以将其挂到 socket 服务器上。其中的消息处理函数使用 @SubscribeMessage()。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "哪个装饰器将方法绑定到特定的入站 WebSocket 事件？",
    "options": [
      "@SubscribeMessage()",
      "@Get()",
      "@OnEvent()",
      "@MessagePattern()"
    ],
    "correctIndex": 0,
    "explanation": "@SubscribeMessage(\"event\") 将方法注册为该客户端事件的处理函数。其返回值会发回客户端。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "@ConnectedSocket() 参数装饰器向消息处理函数注入什么？",
    "options": [
      "HTTP 响应对象",
      "已解析的消息体",
      "当前客户端的 socket 实例",
      "数据库连接"
    ],
    "correctIndex": 2,
    "explanation": "@ConnectedSocket() 为处理函数提供客户端 socket，可用 emit() 直接向该客户端推送事件。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "@WebSocketGateway() 如何与 Nest 应用共享同一 HTTP 端口？",
    "options": [
      "传入 port: 0",
      "调用 app.enableCors()",
      "在网关上使用 @Global()",
      "省略 port 选项，使默认适配器挂到 HTTP 服务器上"
    ],
    "correctIndex": 3,
    "explanation": "不显式指定端口时，socket 服务器会挂到 Nest 监听的同一 HTTP 服务器上。传入端口则创建一个单独的 WebSocket 服务器。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "在代码优先的 GraphQL 中，哪个装饰器从类定义对象类型？",
    "options": [
      "@Entity()",
      "@ObjectType()",
      "@Schema()",
      "@Resolver()"
    ],
    "correctIndex": 1,
    "explanation": "@ObjectType() 将类注册为 GraphQL 对象类型，使其字段成为模式的一部分。字段可用 @Field() 描述。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "NestJS GraphQL 中的 @Resolver() 装饰器做什么？",
    "options": [
      "创建 REST 控制器",
      "生成 Prisma 客户端",
      "将类标记为分组查询和变更的 GraphQL 解析器",
      "配置缓存存储"
    ],
    "correctIndex": 2,
    "explanation": "解析器类包含 @Query 和 @Mutation 方法，通过 @Resolver() 注册到 GraphQL 模式构建器。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "哪个装饰器定义 GraphQL 变更而非查询？",
    "options": [
      "@Mutation()",
      "@Query()",
      "@ResolveField()",
      "@Args()"
    ],
    "correctIndex": 0,
    "explanation": "@Mutation() 将操作放入变更根类型，@Query() 放入查询根。订阅使用 @Subscription()。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "哪个装饰器将 GraphQL 操作参数提取到处理函数参数中？",
    "options": [
      "@Param()",
      "@Body()",
      "@Headers()",
      "@Args()"
    ],
    "correctIndex": 3,
    "explanation": "@Args() 将传递给 GraphQL 查询或变更的参数绑定到方法参数，可选地使用 DTO 类型。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "dto"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "NestJS 中哪个装饰器按 cron 表达式调度方法？",
    "options": [
      "@Interval()",
      "@Timeout()",
      "@Cron()",
      "@Schedule()"
    ],
    "correctIndex": 2,
    "explanation": "@Cron() 接受 cron 表达式并按该调度运行被装饰方法。需要导入 ScheduleModule.forRoot()。",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "提供者方法上的 @Interval(5000) 做什么？",
    "options": [
      "在 5 秒后运行方法一次",
      "每 5 秒重复运行方法",
      "暂停方法 5 秒",
      "重试方法 5 次"
    ],
    "correctIndex": 1,
    "explanation": "@Interval(ms) 按给定的毫秒间隔重复调用方法。@Timeout(ms) 只在延迟后运行一次。",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "启用 @Cron、@Interval 和 @Timeout 装饰器必须导入什么？",
    "options": [
      "ScheduleModule.forRoot()",
      "BullModule.forRoot()",
      "TaskModule.register()",
      "CronModule.init()"
    ],
    "correctIndex": 0,
    "explanation": "ScheduleModule.forRoot() 注册调度器，在整个应用中发现被装饰的方法。缺少它时计划方法永远不会触发。",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling",
      "modules"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Nest 推荐哪个包和模块实现 Redis 支持的队列？",
    "options": [
      "@nestjs/cache 和 CacheModule",
      "@nestjs/schedule 和 ScheduleModule",
      "@nestjs/microservices 和 ClientsModule",
      "@nestjs/bull 和 BullModule"
    ],
    "correctIndex": 3,
    "explanation": "@nestjs/bull 将 Bull 队列族与 Nest 提供者和工作者集成。队列用 BullModule.registerQueue() 注册。",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "哪个装饰器将提供者方法标记为队列工作者？",
    "options": [
      "@Cron()",
      "@Process()",
      "@SubscribeMessage()",
      "@MessagePattern()"
    ],
    "correctIndex": 1,
    "explanation": "队列消费者类中方法上的 @Process() 将其注册为处理该队列作业的方法。作业载荷被注入该方法。",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "调用 queue.add(\"email\", { to: \"a@b.com\" }) 做什么？",
    "options": [
      "删除队列",
      "立即内联运行工作者",
      "以给定载荷添加名为 email 的作业",
      "启动新的 Redis 服务器"
    ],
    "correctIndex": 2,
    "explanation": "add() 将带名称和数据载荷的作业入队，供已注册的工作者异步处理。Bull 将其存入 Redis 直至被消费者取走。",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "@nestjs/testing 的 Test.createTestingModule() 返回什么？",
    "options": [
      "正在运行的 HTTP 服务器",
      "用于编译隔离模块的 TestingModuleBuilder",
      "一个 supertest 代理",
      "一个已编译的 JavaScript 包"
    ],
    "correctIndex": 1,
    "explanation": "Test.createTestingModule() 启动一个构建器，可在 compile() 前覆盖提供者。compile() 返回可用 get() 检查的模块。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "在 Nest 单元测试中，await module.compile() 产生什么？",
    "options": [
      "一个公开 get() 的 TestingModule 实例",
      "一列失败的断言",
      "一个新的 HTTP 监听端口",
      "每个提供者的模拟对象"
    ],
    "correctIndex": 0,
    "explanation": "compile() 实例化测试模块及其依赖图。所得模块提供 get() 来获取提供者实例。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "为什么在 TestingModuleBuilder 上使用 overrideProvider()？",
    "options": [
      "在运行时添加新路由",
      "更改 HTTP 端口",
      "从依赖图中删除模块",
      "在编译前用模拟对象或存根替换真实依赖"
    ],
    "correctIndex": 3,
    "explanation": "overrideProvider() 替换 Nest 对某令牌将要实例化的实现，测试用此为数据库和外部服务注入模拟对象。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Nest e2e 测试中常与 app.getHttpServer() 搭配使用哪个库？",
    "options": [
      "仅 Jest",
      "supertest",
      "Mocha",
      "TypeORM"
    ],
    "correctIndex": 1,
    "explanation": "supertest 通过底层 HTTP 服务器向 Nest 应用发送真实 HTTP 请求，让 e2e 测试能演练完整的请求管线。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "e2e 测试中发出请求前为什么调用 app.init()？",
    "options": [
      "仅安装第三方中间件",
      "编译 TypeScript",
      "在不绑定端口的情况下引导应用并运行生命周期钩子",
      "清空数据库"
    ],
    "correctIndex": 2,
    "explanation": "app.init() 初始化应用，使 onModuleInit 等钩子运行且路由就绪，同时避免真实网络监听。之后 app.close() 将其拆除。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "哪个 CLI 命令搭建一个新的 NestJS 项目？",
    "options": [
      "nest new project-name",
      "nest start project-name",
      "nest g module project-name",
      "nest build project-name"
    ],
    "correctIndex": 0,
    "explanation": "nest new 创建带配置和根模块的入门项目。它可选用所选包管理器安装依赖。",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "运行 nest g service cats 默认做什么？",
    "options": [
      "删除 cats 模块",
      "启用调试模式启动应用",
      "生成数据库迁移",
      "创建 CatsService 并将其注册到 CatsModule"
    ],
    "correctIndex": 3,
    "explanation": "generate service 原理图创建提供者文件并更新最近的模块以注册该服务。同时还会生成配套的 spec 文件。",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "providers"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "nest start --watch 做什么？",
    "options": [
      "运行一次测试后退出",
      "源文件变化时重新构建并重启应用",
      "禁用所有日志",
      "生成 OpenAPI 文档"
    ],
    "correctIndex": 1,
    "explanation": "监听模式监视源文件，变化时重新编译并重启服务器。它依赖 TypeScript 增量编译。",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "@nestjs/swagger 的 @ApiTags(\"users\") 做什么？",
    "options": [
      "创建新的数据库集合",
      "验证请求体",
      "在 OpenAPI 文档中将控制器操作分组到某个标签下",
      "添加全局守卫"
    ],
    "correctIndex": 2,
    "explanation": "Swagger 装饰器添加构建 OpenAPI 文档时消费的元数据。标签在生成的文档中分组相关端点。",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "哪个包从 Nest 元数据生成 OpenAPI 文档？",
    "options": [
      "@nestjs/swagger",
      "@nestjs/docs",
      "@nestjs/openapi",
      "仅 swagger-ui-express"
    ],
    "correctIndex": 0,
    "explanation": "@nestjs/swagger 提供用于构建 OpenAPI 文档的装饰器和 SwaggerModule。之后 SwaggerModule.setup() 可为其提供 UI。",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "NestJS OpenAPI 配置中 DocumentBuilder 用于什么？",
    "options": [
      "创建验证管道",
      "注册 WebSocket 网关",
      "生成 CLI 原理图",
      "定义文档的标题、描述和版本等元数据"
    ],
    "correctIndex": 3,
    "explanation": "DocumentBuilder 收集顶层文档元数据并传给 SwaggerModule.createDocument()。它本身不创建路由。",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "哪个装饰器将方法注册为微服务消息处理函数？",
    "options": [
      "@Get()",
      "@MessagePattern()",
      "@EventPattern()",
      "@SubscribeMessage()"
    ],
    "correctIndex": 1,
    "explanation": "@MessagePattern() 将请求-响应消息模式绑定到处理函数。@EventPattern() 用于无回复的事件式通信。",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "NestJS 微服务中的 ClientProxy 是什么？",
    "options": [
      "本地 HTTP 控制器",
      "数据库仓库",
      "用于向微服务发送消息的抽象",
      "WebSocket 网关适配器"
    ],
    "correctIndex": 2,
    "explanation": "ClientProxy 通过 ClientsModule 或 ClientProxyFactory 获得，提供 send()（请求-响应）和 emit()（事件），走所选传输层。",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "哪个枚举为 Nest 微服务客户端和服务端选择传输层？",
    "options": [
      "Transport",
      "Protocol",
      "Pattern",
      "Adapter"
    ],
    "correctIndex": 0,
    "explanation": "@nestjs/microservices 的 Transport 枚举包括 TCP、REDIS、NATS、MQTT、AMQP、KAFKA、GRPC 和 RMQ。客户端和服务端必须就此一致。",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "ExecutionContext 在 ArgumentsHost 之外还添加了哪些方法来检查当前处理函数？",
    "options": [
      "getClass() 和 getHandler()，外加用于访问传输专属参数的 switchToHttp()/switchToRpc()/switchToWs()",
      "仅 getRequest() 和 getResponse()",
      "getUser() 和 getRoles()",
      "getSchema() 和 getModule()"
    ],
    "correctIndex": 0,
    "explanation": "ExecutionContext 继承 ArgumentsHost，并添加 getClass() 和 getHandler() 来获取当前执行的控制器和处理函数，另外提供 switchToHttp()、switchToRpc() 和 switchToWs() 辅助方法来访问当前 HTTP、RPC 或 WebSocket 上下文的传输专属参数。",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "哪个 ExecutionContext 方法公开微服务处理函数中的 RPC 参数？",
    "options": [
      "switchToHttp()",
      "getArgs()",
      "switchToRpc()",
      "switchToWs()"
    ],
    "correctIndex": 2,
    "explanation": "switchToRpc() 返回 RpcArgumentsHost，其 getArgs() 返回当前微服务消息的数据和上下文。",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "microservices"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "守卫中哪个方法可以访问 WebSocket 消息的客户端和数据？",
    "options": [
      "switchToWs()",
      "switchToHttp()",
      "switchToRpc()",
      "getClass()"
    ],
    "correctIndex": 0,
    "explanation": "switchToWs() 返回带 getClient() 和 getData() 的 WsArgumentsHost。守卫跨上下文工作，应根据传输层选择正确的 switch 方法。",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "websockets"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "哪段代码为整个应用注册异常过滤器？",
    "options": [
      "app.useGlobalFilters(new HttpExceptionFilter())",
      "app.useGlobalPipes(new HttpExceptionFilter())",
      "app.enableGlobalFilters()",
      "main.ts 中的 @UseGlobalFilters()"
    ],
    "correctIndex": 0,
    "explanation": "useGlobalFilters() 将过滤器实例应用到每条路由。也可在模块中使用 APP_FILTER 令牌以支持依赖注入。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "APP_FILTER 令牌用于什么？",
    "options": [
      "启动第二个 HTTP 服务器",
      "仅将过滤器绑定到一条路由",
      "通过带依赖注入的提供者全局注册过滤器",
      "定义新的 HTTP 状态码"
    ],
    "correctIndex": 2,
    "explanation": "提供一个 provide 为 APP_FILTER、useClass 为 MyFilter 的提供者，可在允许构造注入的同时在整个应用范围内注册该过滤器。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "当多个异常过滤器都能处理错误时，哪个会运行？",
    "options": [
      "最后注册的总是胜出",
      "最匹配该异常的、从方法级到全局级的那个过滤器",
      "全部同时运行",
      "全局过滤器总是先运行"
    ],
    "correctIndex": 1,
    "explanation": "Nest 按方法级、控制器级再到全局级检查，选出第一个 @Catch() 元数据与异常类型匹配的过滤器。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "模块如何让其消费者使用某个被导入的模块？",
    "options": [
      "在提供者上设置 @Global()",
      "调用 useGlobalFilters()",
      "导入两次",
      "将该被导入模块列入其 exports 数组"
    ],
    "correctIndex": 3,
    "explanation": "模块可以重新导出它导入的模块，使导入包装模块的消费者能访问内部模块导出的提供者。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "哪个装饰器改变 POST 处理函数默认的 201 状态码？",
    "options": [
      "@Status()",
      "@HttpCode()",
      "@Code()",
      "@Res()"
    ],
    "correctIndex": 1,
    "explanation": "@HttpCode(200) 覆盖路由的默认成功状态。它仅影响成功响应，不影响错误。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "哪种提供者语法用工厂函数构建依赖？",
    "options": [
      "useFactory: () => value",
      "useValue: value",
      "useClass: SomeClass",
      "inject: []"
    ],
    "correctIndex": 0,
    "explanation": "useFactory 从函数结果创建提供者，inject 数组可列出依赖令牌。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "构造参数上的 @Inject() 装饰器用于什么？",
    "options": [
      "创建新的 HTTP 路由",
      "验证 DTO 字段",
      "按显式令牌（如字符串或符号）注入提供者",
      "启动 cron 作业"
    ],
    "correctIndex": 2,
    "explanation": "Nest 通常从 TypeScript 类型元数据推断令牌。@Inject(TOKEN) 为自定义提供者显式提供令牌。",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "哪个生命周期钩子在所有模块初始化后运行一次？",
    "options": [
      "onApplicationBootstrap",
      "onModuleInit",
      "onModuleDestroy",
      "beforeApplicationShutdown"
    ],
    "correctIndex": 1,
    "explanation": "onModuleInit 在宿主模块及其依赖解析后被调用。onApplicationBootstrap 更晚，在所有模块引导完成后运行。",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "中间件配置中，forRoutes(\"cats\") 指定什么？",
    "options": [
      "接收请求的提供者",
      "要返回的 HTTP 状态码",
      "要导入的模块",
      "中间件适用的路由"
    ],
    "correctIndex": 3,
    "explanation": "MiddlewareConsumer.apply() 定义中间件，forRoutes() 选择其应运行的控制器或路径。",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "ValidationPipe 的哪个选项自动将传入值转换为声明的 DTO 类型？",
    "options": [
      "transform: true",
      "whitelist: true",
      "skipMissingProperties: true",
      "forbidNonWhitelisted: true"
    ],
    "correctIndex": 0,
    "explanation": "启用 transform 后，class-transformer 将普通请求对象转换为 DTO 类实例，路由参数字符串可变为数字。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "内置的 TimeoutInterceptor 做什么？",
    "options": [
      "重试失败的请求",
      "固定时间缓存响应",
      "处理函数耗时超过配置时间时抛出 RequestTimeoutException",
      "记录每个请求头"
    ],
    "correctIndex": 2,
    "explanation": "TimeoutInterceptor 将处理函数的 Observable 与计时器竞速，超过截止时间时以 RequestTimeoutException 报错。",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "ConfigModule.forRoot() 默认加载什么？",
    "options": [
      "仅 process.argv 参数",
      "将 .env 文件和环境变量加载到 ConfigService",
      "用于验证的 JSON 模式",
      "所有数据库迁移"
    ],
    "correctIndex": 1,
    "explanation": "forRoot() 将 .env 加载到 process.env 并配置 ConfigService，后者用 get() 读取值。还可验证已加载配置。",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "NestJS 中哪个模块提供缓存功能？",
    "options": [
      "MemoryModule",
      "StoreModule",
      "CachingModule",
      "CacheModule"
    ],
    "correctIndex": 3,
    "explanation": "CacheModule.register() 配置缓存管理器，可注入 CACHE_MANAGER 调用 get() 和 set()。",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "没有 Authorization 请求头的请求会怎样？\n\n```\n@Injectable()\nexport class JwtGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    return !!ctx.switchToHttp().getRequest().headers.authorization;\n  }\n}\n@UseGuards(JwtGuard)\n@Get()\nme() { return \"secret\"; }\n```",
    "options": [
      "处理函数运行并返回 \"secret\"",
      "Nest 以 ForbiddenException (403) 拒绝请求",
      "请求无限挂起",
      "守卫被悄悄忽略"
    ],
    "correctIndex": 1,
    "explanation": "缺少请求头时 canActivate() 返回 false，因此 Nest 在调用处理函数前抛出 ForbiddenException。",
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
    "question": "该策略成功后 Nest 将什么挂到请求上？\n\n```\n@Injectable()\nexport class JwtStrategy extends PassportStrategy(Strategy) {\n  constructor() { super({ secretOrKey: \"key\" }); }\n  validate(payload: any) { return { id: payload.sub, name: payload.name }; }\n}\n```",
    "options": [
      "作为 req.user 的原始令牌字符串",
      "作为 req.user 的空对象",
      "作为 req.headers 的解码载荷",
      "作为 req.user 的 validate() 返回对象"
    ],
    "correctIndex": 3,
    "explanation": "Passport 策略将 validate() 返回的值挂到 req.user 上。控制器可用 @Request() 参数读取它。",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "哪个角色可以调用这条路由？\n\n```\nconst ROLES = Reflector.createKey(\"roles\");\n@SetMetadata(ROLES, [\"admin\"])\n@UseGuards(RolesGuard)\n@Get()\nadminOnly() { return \"ok\"; }\n// guard reads Reflector.get(ROLES) and compares user roles\n```",
    "options": [
      "仅具有 admin 角色的用户",
      "任何已认证用户",
      "仅匿名用户",
      "除管理员外的每个用户"
    ],
    "correctIndex": 0,
    "explanation": "元数据声明 admin 为所需角色，除非当前用户拥有该角色，守卫都会拒绝访问。",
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
    "question": "这个守卫对非管理员用户产生什么响应？\n\n```\n@Injectable()\nclass RolesGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    const user = ctx.switchToHttp().getRequest().user;\n    if (user.role !== \"admin\") throw new ForbiddenException();\n    return true;\n  }\n}\n```",
    "options": [
      "200 并附带 ok 响应体",
      "401 Unauthorized",
      "403 Forbidden",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "从守卫抛出 ForbiddenException 会以 HTTP 403 短路请求。路由处理函数永远不会被调用。",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "客户端发送 \"chat\" 消息后会收到什么？\n\n```\n@WebSocketGateway()\nexport class ChatGateway {\n  @SubscribeMessage(\"chat\")\n  handle(@MessageBody() text: string): WsResponse<string> {\n    return { event: \"chatReply\", data: text.toUpperCase() };\n  }\n}\n```",
    "options": [
      "名为 chat 的事件（文本为小写）",
      "名为 chatReply 的事件（文本为大写）",
      "完全不响应",
      "HTTP 响应体"
    ],
    "correctIndex": 1,
    "explanation": "返回 WsResponse 会告诉 Nest 以指定事件名和转换后的数据向客户端发出响应。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "这个处理函数中哪位客户端收到消息？\n\n```\n@SubscribeMessage(\"ping\")\nhandle(@ConnectedSocket() client: Socket, @MessageBody() data: string) {\n  client.emit(\"pong\", data);\n  return data;\n}\n```",
    "options": [
      "每个已连接客户端",
      "仅服务器本身",
      "没有客户端，emit 在处理函数中无效",
      "仅发送 ping 的那个客户端"
    ],
    "correctIndex": 3,
    "explanation": "@ConnectedSocket() 注入当前连接的 socket，因此 emit() 只针对该客户端。返回 data 还会发出响应事件。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "这个 GraphQL 查询对 id 1 返回什么类型？\n\n```\n@Resolver(() => User)\nexport class UsersResolver {\n  @Query(() => User)\n  user(@Args(\"id\", { type: () => Int }) id: number) {\n    return { id, name: \"Ann\" };\n  }\n}\n```",
    "options": [
      "含 id 1 和 name Ann 的 User 对象",
      "用户列表",
      "Int 标量",
      "因未提供参数而返回 Null"
    ],
    "correctIndex": 0,
    "explanation": "@Query(() => User) 声明返回类型，@Args() 绑定 id 参数。解析器返回形状像 User 的普通对象。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "这个方法公开了哪种 GraphQL 操作？\n\n```\n@Resolver()\nexport class CatsResolver {\n  @Mutation(() => String)\n  createCat(@Args(\"name\") name: string) {\n    return \"Created \" + name;\n  }\n}\n```",
    "options": [
      "名为 createCat 的查询",
      "名为 createCat 的订阅",
      "名为 createCat 且返回 String 的变更",
      "REST POST 路由"
    ],
    "correctIndex": 2,
    "explanation": "@Mutation() 以给定返回类型将方法放入变更根类型。方法名成为模式中的字段名。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "这个方法何时运行？\n\n```\n@Injectable()\nexport class ReportsService {\n  @Cron(\"0 9 * * 1\")\n  weekly() {\n    console.log(\"report\");\n  }\n}\n```",
    "options": [
      "每天 9:00",
      "每周一 09:00",
      "每小时整点",
      "每月 1 日 9:00 一次"
    ],
    "correctIndex": 1,
    "explanation": "cron 表达式 0 9 * * 1 表示分钟 0、小时 9、任意每月日期、任意月份、星期一。必须导入 ScheduleModule.forRoot()。",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "cleanup 运行频率是多少？\n\n```\n@Injectable()\nexport class CleanupService {\n  @Interval(2000)\n  cleanup() {\n    console.log(\"tick\");\n  }\n}\n```",
    "options": [
      "2 秒后运行一次",
      "每 2 分钟",
      "仅当请求到达时",
      "每 2 秒"
    ],
    "correctIndex": 3,
    "explanation": "@Interval(2000) 注册一个两秒周期的重复任务，在应用初始化后开始。",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "添加到 \"email\" 队列的作业由谁处理？\n\n```\n@Processor(\"email\")\nexport class EmailConsumer {\n  @Process(\"welcome\")\n  async send(job: Job<{ to: string }>) {\n    return job.data.to;\n  }\n}\n```",
    "options": [
      "处理 email 队列上名为 welcome 的作业的 send 方法",
      "应用中任何 @Process 方法",
      "@Processor 装饰器本身",
      "仅名为 email 的作业"
    ],
    "correctIndex": 0,
    "explanation": "@Processor(\"email\") 将类绑定到该队列，@Process(\"welcome\") 选择 send() 处理的作业名称。",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "这个调用有什么效果？\n\n```\n@Injectable()\nexport class Mailer {\n  constructor(@InjectQueue(\"email\") private queue: Queue) {}\n  send(to: string) {\n    return this.queue.add(\"welcome\", { to });\n  }\n}\n```",
    "options": [
      "立即发送邮件并阻塞",
      "删除队列中的所有作业",
      "以 to 载荷入队一个 welcome 作业",
      "注册一个新的处理器"
    ],
    "correctIndex": 2,
    "explanation": "InjectQueue 提供客户端句柄，add() 将带数据的命名作业推入队列供异步处理。",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "已编译的测试模块向 UsersService 注入了哪个服务？\n\n```\nconst module = await Test.createTestingModule({\n  providers: [UsersService, { provide: DB, useValue: realDb }]\n}).overrideProvider(DB).useValue(fakeDb).compile();\n```",
    "options": [
      "realDb",
      "fakeDb",
      "undefined，因为 DB 不是类",
      "DB 的新实例"
    ],
    "correctIndex": 1,
    "explanation": "overrideProvider() 在编译前替换原始提供者定义，因此注入 UsersService 的是假数据库。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "dependency-injection"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "```\nmodule.get(UsersService) 返回什么？\nconst module = await Test.createTestingModule({\n  providers: [UsersService]\n}).compile();\nconst service = module.get(UsersService);\n```",
    "options": [
      "一个永不解析的 Promise",
      "类构造函数本身",
      "测试模块构建器",
      "已实例化的 UsersService 实例"
    ],
    "correctIndex": 3,
    "explanation": "get() 从已编译的测试模块中获取提供者实例，此时其依赖图已经实例化。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "这个 e2e 测试断言了什么？\n\n```\nconst app = moduleFixture.createNestApplication();\nawait app.init();\nawait request(app.getHttpServer()).get(\"/cats\").expect(200);\nawait app.close();\n```",
    "options": [
      "GET /cats 以状态 200 响应",
      "POST /cats 返回 201",
      "应用在 3000 端口监听",
      "数据库为空"
    ],
    "correctIndex": 0,
    "explanation": "supertest 向 Nest HTTP 服务器发送 GET /cats 并期望 200 响应。app.init() 准备应用但不绑定端口。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "e2e 测试结束时为什么调用 app.close()？\n\n```\nawait request(app.getHttpServer()).get(\"/health\").expect(200);\nawait app.close();\n```",
    "options": [
      "删除所有测试文件",
      "重启应用",
      "运行关闭钩子并释放资源",
      "清除 HTTP 缓存"
    ],
    "correctIndex": 2,
    "explanation": "close() 触发 onModuleDestroy 和 beforeApplicationShutdown 钩子，并释放数据库连接和定时器等打开的句柄。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "哪个 CLI 原理图创建了这个文件？\n\n```\nimport { Injectable } from \"@nestjs/common\";\nexport class CatsService {\n  findAll() { return [\"cat\"]; }\n}\n```",
    "options": [
      "nest g module cats",
      "nest g service cats",
      "nest g controller cats",
      "nest new cats"
    ],
    "correctIndex": 1,
    "explanation": "service 原理图生成带 @Injectable 的类和配套 spec 文件，并将其注册到模块中。其他原理图产生不同的模板。",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "providers"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "哪个命令可生成完整的 CRUD 控制器、服务、DTO 和模块？\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  constructor(private readonly catsService: CatsService) {}\n}\n```",
    "options": [
      "nest g controller cats --crud",
      "nest g service cats --full",
      "nest build cats",
      "nest g resource cats"
    ],
    "correctIndex": 3,
    "explanation": "nest g resource 搭建完整的 REST 资源，含控制器、服务、DTO、实体和模块，可选 GraphQL 或微服务。",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "这个 DTO 向 OpenAPI 文档添加了什么元数据？\n\n```\nclass CreateUserDto {\n  @ApiProperty({ example: \"a@b.com\" })\n  email: string;\n}\n@Post()\ncreate(@Body() dto: CreateUserDto) {}\n```",
    "options": [
      "请求模式中带示例的 email 属性",
      "名为 email 的路由参数",
      "拒绝无效邮箱的验证规则",
      "新的全局标签"
    ],
    "correctIndex": 0,
    "explanation": "@ApiProperty() 在生成的模式中描述 DTO 字段，含类型和示例。它不执行运行时验证。",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "dto"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "```\nSwaggerModule.setup(\"api\", app, document) 做什么？\nconst doc = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle(\"API\").build());\nSwaggerModule.setup(\"api\", app, doc);\n```",
    "options": [
      "注册验证管道",
      "创建新的微服务",
      "在 /api 提供 Swagger UI 和 JSON 文档",
      "更改应用端口"
    ],
    "correctIndex": 2,
    "explanation": "setup() 在给定路径挂载 Swagger UI 并在此公开 OpenAPI JSON 文档。createDocument() 从应用元数据构建文档。",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "这个微服务处理函数接受什么模式？\n\n```\n@Controller()\nexport class MathController {\n  @MessagePattern(\"sum\")\n  sum(@Payload() data: number[]) {\n    return data.reduce((a, b) => a + b, 0);\n  }\n}\n```",
    "options": [
      "HTTP GET /sum",
      "带数组载荷的 \"sum\" 消息",
      "WebSocket 事件 \"sum\"",
      "名为 sum 的 cron 调度"
    ],
    "correctIndex": 1,
    "explanation": "@MessagePattern() 匹配模式为 \"sum\" 的消息，@Payload() 注入传输的数据。返回值作为回复发回。",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "```\nclient.send(\"sum\", [1, 2, 3]) 返回什么？\n@Injectable()\nexport class Gateway {\n  constructor(@Inject(\"MATH\") private client: ClientProxy) {}\n  total() {\n    return this.client.send(\"sum\", [1, 2, 3]);\n  }\n}\n```",
    "options": [
      "立即返回数字 6",
      "解析为 undefined 的 Promise",
      "一个新的微服务实例",
      "发出处理函数回复的 Observable"
    ],
    "correctIndex": 3,
    "explanation": "send() 返回用于请求-响应消息的 Observable。订阅它可得到匹配消息处理函数产生的回复。",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "这个守卫检查哪个属性？\n\n```\n@Injectable()\nclass HeaderGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    const req = ctx.switchToHttp().getRequest();\n    return req.headers[\"x-api-key\"] === \"secret\";\n  }\n}\n```",
    "options": [
      "x-api-key 请求头",
      "响应状态码",
      "控制器类名",
      "WebSocket 客户 id"
    ],
    "correctIndex": 0,
    "explanation": "switchToHttp().getRequest() 提供对请求头的访问，因此仅当请求头等于预期值时守卫才允许请求。",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "拦截器中 ctx.getHandler() 返回什么？\n\n```\n@Injectable()\nclass LogInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    console.log(ctx.getClass().name, ctx.getHandler().name);\n    return next.handle();\n  }\n}\n```",
    "options": [
      "HTTP 请求对象",
      "Reflector 实例",
      "控制器方法引用",
      "返回的 Observable"
    ],
    "correctIndex": 2,
    "explanation": "getHandler() 返回路由处理函数，getClass() 返回控制器类，对基于元数据的逻辑很有用。",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "interceptors"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "这个过滤器如何变为全局？\n\n```\n@Catch(HttpException)\nclass HttpFilter implements ExceptionFilter {\n  catch(ex: HttpException, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(ex.getStatus()).send();\n  }\n}\n@Module({ providers: [{ provide: APP_FILTER, useClass: HttpFilter }] })\n```",
    "options": [
      "将 @UseFilters(HttpFilter) 添加到 main.ts",
      "APP_FILTER 提供者已在整个应用范围内注册它",
      "调用 app.useGlobalPipes()",
      "仅因存在 @Catch 就自动全局"
    ],
    "correctIndex": 1,
    "explanation": "APP_FILTER 在整个应用范围内注册过滤器，同时仍允许 Nest 注入其依赖。@Catch 本身只声明它处理哪些异常。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "这个过滤器处理哪些异常？\n\n```\n@Catch()\nclass AllFilter implements ExceptionFilter {\n  catch(exception: unknown, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(500).send(\"error\");\n  }\n}\n```",
    "options": [
      "仅 HttpException",
      "仅 Error 实例",
      "在传入状态前不处理任何异常",
      "所有抛出的异常"
    ],
    "correctIndex": 3,
    "explanation": "空的 @Catch() 匹配所有异常类型，故这是兜底过滤器。传入具体类可收窄匹配范围。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "这个配置模块提供什么？\n\n```\n@Module({})\nexport class ConfigModule {\n  static forRoot(name: string): DynamicModule {\n    return { module: ConfigModule, providers: [{ provide: \"NAME\", useValue: name }], exports: [\"NAME\"] };\n  }\n}\n```",
    "options": [
      "注册时创建并导出给导入者的提供者",
      "ConfigModule 的单例实例",
      "新的全局过滤器",
      "用于配置的 HTTP 路由"
    ],
    "correctIndex": 0,
    "explanation": "动态模块返回 DynamicModule 对象，其提供者和导出根据传入 forRoot() 的参数计算得出。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "dependency-injection"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "作为 CONNECTION 注入的值是什么？\n\n```\n@Module({\n  providers: [\n    { provide: \"CONFIG\", useValue: { url: \"db\" } },\n    { provide: \"CONNECTION\", inject: [\"CONFIG\"], useFactory: (c) => c.url }\n  ]\n})\n```",
    "options": [
      "CONFIG 的实例",
      "undefined",
      "字符串 \"db\"",
      "模块类"
    ],
    "correctIndex": 2,
    "explanation": "useFactory 接收注入的 CONFIG 值并返回其 url 属性，因此 CONNECTION 令牌解析为字符串 \"db\"。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "这个服务没有 CACHE 令牌时会怎样？\n\n```\n@Injectable()\nexport class Service {\n  constructor(@Optional() @Inject(\"CACHE\") private cache: any) {}\n  read() { return this.cache ? this.cache.get(\"k\") : null; }\n}\n```",
    "options": [
      "模块无法编译",
      "Nest 注入 undefined，read() 返回 null",
      "自动创建默认缓存",
      "构造函数抛出 TypeError"
    ],
    "correctIndex": 1,
    "explanation": "@Optional() 告诉 Nest 依赖缺失时不抛错，因此参数为 undefined，守卫子句返回 null。",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "这个钩子何时运行？\n\n```\n@Injectable()\nexport class DbService implements OnApplicationShutdown {\n  onApplicationShutdown(signal?: string) {\n    console.log(\"closing\", signal);\n  }\n}\n```",
    "options": [
      "紧跟在 onModuleInit 之后",
      "每次请求之前",
      "当管道抛出错误时",
      "应用关闭时"
    ],
    "correctIndex": 3,
    "explanation": "OnApplicationShutdown 在 app.close() 或终止信号时被调用，在 onModuleDestroy 和 beforeApplicationShutdown 钩子之后。",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "对于 GET /cats/abc，这个处理函数中 id 的类型是什么？\n\n```\n@Get(\":id\")\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\n  return typeof id;\n}\n```",
    "options": [
      "处理函数不会被调用，因为抛出了 400 错误",
      "\"number\"",
      "\"string\"",
      "\"undefined\""
    ],
    "correctIndex": 0,
    "explanation": "ParseIntPipe 尝试转换，对 \"abc\" 抛出 BadRequestException，因此处理函数从未执行，客户端得到 400。",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "请求体为 { name: \"Ann\", role: \"admin\" } 时处理函数接收什么？\n\n```\nclass Dto { @IsString() name: string; }\n@Post()\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: Dto) {\n  return dto;\n}\n```",
    "options": [
      "name 和 role 都有",
      "只有 role",
      "只有 name",
      "一个空对象"
    ],
    "correctIndex": 2,
    "explanation": "白名单剥离没有验证装饰器的属性，因此 role 被移除，处理函数只得到包含 name 的对象。",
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
    "question": "响应中会出现哪些字段？\n\n```\nclass UserDto {\n  @Exclude() password: string;\n  @Expose() name: string;\n}\n@UseInterceptors(ClassSerializerInterceptor)\n@Get()\nme() { return Object.assign(new UserDto(), { password: \"x\", name: \"Ann\" }); }\n```",
    "options": [
      "name 和 password",
      "仅 name",
      "仅 password",
      "两个字段都不出现"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor 应用 class-transformer 元数据：password 被排除，name 在序列化响应中公开。",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "这个过滤器对 NotFoundException 发送什么状态？\n\n```\n@Catch(HttpException)\nclass Filter implements ExceptionFilter {\n  catch(ex: HttpException, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(ex.getStatus()).send(\"missing\");\n  }\n}\n```",
    "options": [
      "200",
      "400",
      "500",
      "404"
    ],
    "correctIndex": 3,
    "explanation": "NotFoundException 携带状态 404，getStatus() 返回它，因此过滤器以 404 和响应体 \"missing\" 响应。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters",
      "global-filters"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "响应体是什么？\n\n```\n@Injectable()\nclass Wrap implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(map(data => ({ data, ok: true })));\n  }\n}\n@UseInterceptors(Wrap)\n@Get()\nlist() { return [1, 2]; }\n```",
    "options": [
      "{ data: [1, 2], ok: true }",
      "[1, 2]",
      "{ ok: true }",
      "一个空响应体"
    ],
    "correctIndex": 0,
    "explanation": "拦截器映射处理函数结果并将其包装，客户端收到一个对象，data 为数组、ok 为 true。",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "没有令牌的客户端会收到什么？\n\n```\n@Injectable()\nclass TokenGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    return !!ctx.switchToHttp().getRequest().headers.token;\n  }\n}\n@UseGuards(TokenGuard)\n@Get()\nsecret() { return \"ok\"; }\n```",
    "options": [
      "200 并附带 \"ok\"",
      "404 Not Found",
      "403 Forbidden",
      "一个空的 200 响应"
    ],
    "correctIndex": 2,
    "explanation": "返回 false 会使 Nest 抛出 ForbiddenException，因此处理函数从不运行，客户端得到 403 响应。",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "execution-context"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "这个中间件为哪些路由运行？\n\n```\nexport class AppModule implements NestModule {\n  configure(c: MiddlewareConsumer) {\n    c.apply(Logger).forRoutes({ path: \"cats\", method: RequestMethod.GET });\n  }\n}\n```",
    "options": [
      "所有路由",
      "仅 POST /cats",
      "仅 GET /cats",
      "不运行于任何路由"
    ],
    "correctIndex": 2,
    "explanation": "传入带 path 和 method 的路由对象，会将中间件限定到该特定 HTTP 方法与路径组合。",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "对于 GET /items/12，这个处理函数返回什么？\n\n```\n@Controller(\"items\")\nexport class ItemsController {\n  @Get(\":id\")\n  get(@Param(\"id\", ParseIntPipe) id: number) {\n    return id + 1;\n  }\n}\n```",
    "options": [
      "\"121\"",
      "12",
      "NaN",
      "13"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe 将路由字符串 \"12\" 转换为数字 12，因此加 1 返回数字 13。",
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
    "question": "哪个装饰器读取原始 Express 请求？\n\n```\n@Get()\nread(@Req() req: Request, @Res() res: Response) {\n  res.status(200).json({ agent: req.headers[\"user-agent\"] });\n}\n```",
    "options": [
      "@Request() 或 @Req()",
      "@Body()",
      "@Query()",
      "@Session()"
    ],
    "correctIndex": 0,
    "explanation": "@Req() 是 @Request() 的别名，注入平台请求对象；@Res() 则完全控制响应。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "```\n@User() 参数解析为什么？\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\n  const req = ctx.switchToHttp().getRequest();\n  return data ? req.user[data] : req.user;\n});\n@Get()\nme(@User(\"name\") name: string) { return name; }\n```",
    "options": [
      "整个请求对象",
      "响应对象",
      "req.user 的 name 属性",
      "一个新的用户实例"
    ],
    "correctIndex": 2,
    "explanation": "工厂接收传给装饰器的 data 和执行上下文，因此 @User(\"name\") 返回 req.user.name。",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "这段启动代码做什么？\n\n```\nconst app = await NestFactory.create(AppModule);\napp.enableCors();\nawait app.listen(3000);\n```",
    "options": [
      "创建不带 HTTP 的应用上下文",
      "创建 HTTP 应用、启用 CORS 并在 3000 端口监听",
      "生成新模块",
      "运行单元测试"
    ],
    "correctIndex": 1,
    "explanation": "NestFactory.create() 从根模块构建应用，enableCors() 配置 CORS 响应头，listen() 启动 HTTP 服务器。",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "modules"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "默认会发出哪些消息？\n\n```\nconst logger = new Logger(\"MyService\");\nlogger.log(\"started\");\nlogger.debug(\"details\");\nlogger.error(\"failed\");\n```",
    "options": [
      "仅 error",
      "仅 log 和 error",
      "生产环境中什么都不发出",
      "log、debug 和 error"
    ],
    "correctIndex": 3,
    "explanation": "默认日志级别包括 log、error、warn、debug 和 verbose，因此除非限制级别，三个调用都会产生输出。",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "PORT 未设置时 get<string>(\"PORT\", \"3000\") 返回什么？\n\n```\n@Injectable()\nexport class AppService {\n  constructor(private config: ConfigService) {}\n  port() { return this.config.get<string>(\"PORT\", \"3000\"); }\n}\n```",
    "options": [
      "字符串 \"3000\"",
      "undefined",
      "抛出错误",
      "数字 3000"
    ],
    "correctIndex": 0,
    "explanation": "键缺失时 ConfigService.get() 返回提供的默认值，泛型类型不会强制转换该字符串。",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "缓存未命中后这段代码做什么？\n\n```\nconstructor(@Inject(CACHE_MANAGER) private cache: Cache) {}\nasync get() {\n  const hit = await this.cache.get(\"key\");\n  if (!hit) await this.cache.set(\"key\", \"value\", 1000);\n  return hit || \"value\";\n}\n```",
    "options": [
      "未命中时抛出错误",
      "删除该键",
      "以 1000 个单位的 TTL 存储 \"value\" 并返回它",
      "返回 undefined"
    ],
    "correctIndex": 2,
    "explanation": "未命中时 set() 以给定 TTL 存储值，该方法返回兜底值。否则 get() 返回缓存值。",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "这里注入了哪个仓库？\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n  all() { return this.repo.find(); }\n}\n```",
    "options": [
      "Mongoose 模型",
      "Cat 实体的 TypeORM 仓库",
      "Prisma 客户端",
      "原始数据库连接"
    ],
    "correctIndex": 1,
    "explanation": "@InjectRepository() 解析 TypeOrmModule.forFeature() 为该实体注册的 TypeORM Repository 令牌。",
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
    "question": "这个 Prisma 调用返回什么？\n\n```\n@Injectable()\nexport class UsersService {\n  constructor(private prisma: PrismaService) {}\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\n}\n```",
    "options": [
      "包括非活跃用户的所有用户",
      "单个用户",
      "原始 SQL 字符串",
      "仅活跃用户"
    ],
    "correctIndex": 3,
    "explanation": "findMany() 返回匹配记录，where 过滤将结果限制为 active 字段为 true 的用户。",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "这个服务注入了哪个模型？\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectModel(Cat.name) private model: Model<Cat>) {}\n  all() { return this.model.find().exec(); }\n}\n```",
    "options": [
      "为 Cat 注册的 Mongoose 模型",
      "TypeORM 仓库",
      "Sequelize 实例",
      "Prisma 委托"
    ],
    "correctIndex": 0,
    "explanation": "@InjectModel(Cat.name) 解析 MongooseModule.forFeature() 创建的 Mongoose 模型令牌，可进行文档查询。",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "如果第二个操作失败会发生什么？\n\n```\nawait this.dataSource.transaction(async (manager) => {\n  await manager.save(account1);\n  await manager.save(account2);\n});\n```",
    "options": [
      "只有第一次保存保留",
      "两次保存都提交",
      "两次保存都被回滚",
      "错误被忽略"
    ],
    "correctIndex": 2,
    "explanation": "回调事务在被拒绝时回滚所有变更，因此第二次保存失败也会撤销第一次保存。",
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
    "question": "这个仓库调用做什么？\n\n```\nasync create() {\n  const cat = this.repo.create({ name: \"Milo\" });\n  return this.repo.save(cat);\n}\n```",
    "options": [
      "仅构建内存中的实体",
      "持久化一条新的 Cat 记录并返回它",
      "删除现有猫",
      "手动启动事务"
    ],
    "correctIndex": 1,
    "explanation": "create() 构建实体实例，save() 将其持久化，因实体尚无主键而插入新行。",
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
    "question": "这段启动代码有什么效果？\n\n```\nconst app = await NestFactory.create(AppModule);\napp.setGlobalPrefix(\"api\");\nawait app.listen(3000);\n```",
    "options": [
      "路由在 3000 端口无前缀提供服务",
      "应用改为运行测试",
      "仅注册全局过滤器",
      "路由在 3000 端口的 /api 下提供服务"
    ],
    "correctIndex": 3,
    "explanation": "setGlobalPrefix() 在每条路由路径前加上 /api，listen() 在 3000 端口启动 HTTP 服务器。",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "routing"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "NestJS 中动态模块与静态模块的区别是什么？",
    "options": [
      "动态模块通过 forRoot() 等方法返回元数据，该元数据由导入模块提供的选项构建",
      "动态模块仅在第一条路由被命中时才懒加载",
      "动态模块永远不能导出任何 providers",
      "动态模块还必须装饰 @Global()"
    ],
    "correctIndex": 0,
    "explanation": "静态模块在装饰器中声明固定元数据，而动态模块在运行时根据调用方选项计算 providers 和 exports；懒加载、禁止导出以及必须使用 @Global() 都不是其定义的一部分。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "URI 版本控制如何改变 NestJS controller 公开的路由？",
    "options": [
      "版本控制只影响 OpenAPI 标签，从不影响真实路径",
      "版本控制会完全去掉 controller 路径前缀",
      "启用版本控制后，路由会获得版本段，例如 /v1/cats，除非某条路由选择退出或使用 VERSION_NEUTRAL",
      "版本控制会把每个 controller 类名改成包含版本"
    ],
    "correctIndex": 2,
    "explanation": "URI 版本控制会给路由加上配置的版本段，因此提供 /v1/cats；它不会重命名类或去掉前缀，其作用针对真实路由，而不只是文档。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "provider 定义中的 useExisting 有什么作用？",
    "options": [
      "注册别名后它会删除原始 provider",
      "它注册一个别名 token，该 token 解析为已为另一个 token 注册的 provider",
      "它为同一个类创建第二个独立实例",
      "它从另一个模块懒加载一个 provider"
    ],
    "correctIndex": 1,
    "explanation": "useExisting 使一个 token 成为另一个 provider 的别名，因此两个 token 解析为同一个实例；它既不克隆 provider，也不导入或删除任何东西。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "为什么 NestJS service 中通常优先使用构造器注入，而不是字段注入或方法注入？",
    "options": [
      "构造器参数改为从环境变量解析",
      "字段注入会自动让依赖成为可选",
      "构造器注入无需在任何模块中注册 providers",
      "依赖显式列出、在构造时必需，并且易于以测试替身形式传入"
    ],
    "correctIndex": 3,
    "explanation": "构造器注入把每个依赖集中列在一处，并让测试可直接传入替身；Nest 仍从模块解析 providers，注入方式本身也不会使依赖变为可选。",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "NestJS 功能中 service 与 repository 之间推荐的边界是什么？",
    "options": [
      "两个类内部都必须是 controllers",
      "service 保存用例和业务规则，而 repository 只处理持久化操作",
      "service 负责数据库连接，repository 负责路由",
      "repository 验证 HTTP 请求，service 存储行"
    ],
    "correctIndex": 1,
    "explanation": "service 编排业务行为，repository 封装数据访问；持久化技术留在 repository 之后，两层通常都不负责路由或连接建立。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "repositories"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "enableShutdownHooks() 在应用关闭期间改变了什么？",
    "options": [
      "它把 SIGTERM 转为未处理异常",
      "它在每个请求后重启 HTTP 服务器",
      "它只为 WebSocket 客户端启用优雅处理",
      "Nest 监听终止信号，并在进程退出前运行生命周期关闭钩子"
    ],
    "correctIndex": 3,
    "explanation": "启用关闭钩子后，SIGTERM 等信号会触发 onModuleDestroy 等相关钩子，使清理工作得以完成；它不会重启服务器，也不会把信号语义改变为错误。",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "onApplicationBootstrap 与 onModuleInit 相比何时运行？",
    "options": [
      "在每个模块完成初始化之后，包括模块图上各处的 onModuleInit 钩子",
      "在任何 provider 实例化之前",
      "仅在第一条 HTTP 请求到达时",
      "仅在测试手动调用 app.init() 时"
    ],
    "correctIndex": 0,
    "explanation": "onModuleInit 在初始化期间按模块运行，onApplicationBootstrap 在所有模块初始化完成后运行一次；两者都不会等待请求，也不会依赖测试手动调用。",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "bootstrapping"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "对类中间件使用 consumer.exclude(\"cats/create\").forRoutes(...) 有什么作用？",
    "options": [
      "它使中间件仅在 bootstrap 期间运行",
      "它把中间件移到路由处理器之后运行",
      "它阻止中间件对被排除的路由模式运行，而它在其他地方仍适用",
      "它从路由器中删除被排除的路由"
    ],
    "correctIndex": 2,
    "explanation": "exclude() 把路由从中间件应用范围中排除，因此匹配的请求会跳过它；路由仍会注册，顺序不变，排除也不是仅 bootstrap 期间的功能。",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "自定义 pipe 的 transform 方法接收哪些参数？",
    "options": [
      "将处理失败的异常过滤器",
      "仅完整的 HTTP 请求和响应对象",
      "仅拥有该 controller 的模块实例",
      "正在处理的值，以及描述该参数的元数据，例如其类型和数据名称"
    ],
    "correctIndex": 3,
    "explanation": "PipeTransform.transform(value, metadata) 接收绑定的参数值和 ArgumentMetadata；请求/响应对象属于处理器和中间件，而不是这个签名。",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "request-objects"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "异步 guard 可以返回什么来允许或拒绝请求？",
    "options": [
      "仅返回命名允许角色的字符串",
      "boolean、Promise<boolean> 或 Observable<boolean>",
      "仅 HTTP 响应对象",
      "仅 true，绝不能返回 Promise"
    ],
    "correctIndex": 1,
    "explanation": "CanActivate 可以返回 boolean，或通过 Promise 或 Observable 返回异步等价形式；任何表示允许的判定都会放行请求，而字符串和响应对象都不是 guard 的约定。",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "execution-context"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "将 SetMetadata(key, value) 应用于处理器或类时，它有什么作用？",
    "options": [
      "它会自动注册新的 provider token",
      "它向数据库 schema 添加一列",
      "它附加 Reflect 元数据，增强器可通过 Reflector.get(...) 读取",
      "它把值写入请求体"
    ],
    "correctIndex": 2,
    "explanation": "SetMetadata 通过 reflect-metadata 把元数据存到处理器或类上；guards 和 interceptors 通过 Reflector 读取它，它不触及请求体、providers 或 schema。",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "guards"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "@Controller({ host: \"admin.example.com\" }) 实现了什么？",
    "options": [
      "它把 controller 的路由绑定到 Host 头与该主机匹配的请求",
      "它把 controller 注册为全局模块",
      "它把每个请求都重定向到 admin.example.com",
      "它把 controller 限制为仅 HTTPS"
    ],
    "correctIndex": 0,
    "explanation": "主机路由在路由期间匹配 Host 头，因此只有针对该主机的请求才能到达处理器；它不会重定向、强制协议，也不会注册模块。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "@Res({ passthrough: true }) 与普通 @Res() 相比改变了什么？",
    "options": [
      "Nest 完全忽略响应对象",
      "处理器必须手动发送每个响应",
      "Nest 仍序列化返回的值，同时处理器也可直接操作响应对象",
      "Nest 完全跳过 interceptors 和异常过滤器"
    ],
    "correctIndex": 2,
    "explanation": "passthrough 让处理器使用响应对象，同时 Nest 仍正常处理返回值；普通 @Res() 把发送完全交给处理器，但 passthrough 不会禁用过滤器或 interceptors。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "为什么要从 @nestjs/mapped-types 使用 PartialType(CreateCatDto)？",
    "options": [
      "它生成一个 DTO，其中原 DTO 的每个属性都是可选的，适合 PATCH 请求体",
      "它把 DTO 转换为数据库实体",
      "它自动去除所有验证装饰器",
      "它使每个属性都成为必需且只读"
    ],
    "correctIndex": 0,
    "explanation": "PartialType 派生出字段可选的更新 DTO，适合部分载荷；实体与验证行为是独立的关注点，不会被映射去除。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "forbidNonWhitelisted: true 在 whitelist: true 之外给 ValidationPipe 增加了什么？",
    "options": [
      "它把每个载荷值都转换为字符串",
      "它允许未知属性原样通过",
      "它禁用嵌套对象的验证",
      "它以 400 错误拒绝包含未声明属性的请求，而不是静默剥离它们"
    ],
    "correctIndex": 3,
    "explanation": "whitelist 会剥离未声明属性，forbidNonWhitelisted 则把它们的存在变成验证失败；没有它，多余字段会被丢弃，而不会导致错误。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "使用 class-transformer 时，如何重命名序列化输出中的某个属性？",
    "options": [
      "把 TypeScript 属性命名为 fullName 并希望键随之跟随",
      "把 @Expose({ name: \"fullName\" }) 与使用新外部名称的类属性配对",
      "给任何类添加 @Column(\"fullName\")",
      "重命名不可能，必须用中间件重写"
    ],
    "correctIndex": 1,
    "explanation": "@Expose({ name }) 控制序列化时生成的外部键；普通属性名、数据库列和中间件都不是序列化机制。",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "decorators"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "@Catch(HttpException) 把过滤器限制到什么范围？",
    "options": [
      "仅 HttpException（及其子类）的实例才是异常",
      "仅 bootstrap 期间抛出的异常",
      "仅 TypeORM 的数据库错误",
      "包括字符串在内的每个抛出的值"
    ],
    "correctIndex": 0,
    "explanation": "@Catch() 的参数收窄了过滤器处理的异常范围；无参数时它捕获全部，而有类型的参数把匹配限制在该层级内。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "interceptor 如何把每个响应都包装进 { data: result } 信封？",
    "options": [
      "从 canActivate() 返回该信封",
      "在处理器运行前修改请求体",
      "抛出携带该值的特殊 HttpException",
      "对 next.handle() 做映射，并返回包含发出值的对象"
    ],
    "correctIndex": 3,
    "explanation": "Interceptors 通过 next.handle() 返回的 Observable 观察处理器结果，因此 map() 可以重塑输出值；guards 决定访问权限，不能以这种方式塑造响应。",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "为什么注入 TypeORM DataSource token，而不是在 services 中创建新连接？",
    "options": [
      "每个 service 必须对每次查询打开自己的物理连接",
      "模块注册了单个共享连接池，由每个使用方复用",
      "注入 DataSource 会在每次启动时启用自动迁移",
      "注入 DataSource 会禁用 repository providers"
    ],
    "correctIndex": 1,
    "explanation": "TypeOrmModule 注册一个连接，注入其 DataSource 让 services 共享该连接池；为每个 service 创建连接会浪费资源，注入也不会自动触发迁移。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "为什么在 TypeORM 中，本地开发之外使用 synchronize: true 是危险的？",
    "options": [
      "构建时实体每次变化都会删除所有行",
      "它使 TypeORM 完全忽略实体定义",
      "它可能自动更改或删除 schema 以匹配实体，使生产数据库面临数据丢失风险",
      "它强制每次查询都在事务中运行"
    ],
    "correctIndex": 2,
    "explanation": "synchronize 在启动时把现存 schema 与实体元数据对齐，可能毁掉生产数据；migrations 是受控的替代方案，synchronize 既不控制事务，也不忽略实体。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "PrismaService 在 onModuleDestroy 中通常应做什么？",
    "options": [
      "调用 $disconnect()，使 Prisma client 连接在关闭期间被关闭",
      "为下一个请求重新连接 client",
      "在退出前运行数据库迁移",
      "为 Prisma 设置 synchronize 为 true"
    ],
    "correctIndex": 0,
    "explanation": "在 onModuleDestroy 中关闭 client 可在关闭时干净地释放连接；Prisma 没有 synchronize 选项，关闭时也不该迁移或重连。",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "在由 Mongoose 支撑的 Nest 应用中，类上的 @Schema() 有什么作用？",
    "options": [
      "它按类名创建一个 MongoDB 数据库",
      "它为每个属性注册一条 HTTP 路由",
      "它把类标记为据以构建模型 Mongoose schema 的形状",
      "它自动把模型注入每个 provider"
    ],
    "correctIndex": 2,
    "explanation": "@Schema() 为 MongooseModule.forFeature 描述文档结构；数据库创建、路由和注入由配置的其他部分处理。",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "在 NestJS 中，如何在 TypeORM 之上构建自定义 repository？",
    "options": [
      "把原始 SQL 复制到每个 controller 方法中",
      "继承 Repository<Entity>，并把该类在功能模块中注册为 provider",
      "把 repository 做成全局异常过滤器",
      "用 @Repository() 装饰 controller 而不是 service"
    ],
    "correctIndex": 1,
    "explanation": "自定义 repository 继承 TypeORM repository 以添加额外查询，并像其他 provider 一样被提供；controllers 和 filters 不是它的正确层次。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "更高的事务隔离级别以什么为代价？",
    "options": [
      "提交后保证缓存失效",
      "去掉锁后查询更快",
      "在每个事务成功前自动重试",
      "针对并发异常的更强一致性保证，代价是阻塞或序列化失败风险更高"
    ],
    "correctIndex": 3,
    "explanation": "更严格的隔离可防止更多交错异常，但并发时可能增加竞争和失败；它不会去掉锁、强制重试或管理缓存。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "CacheInterceptor 如何决定为 GET 处理器缓存什么？",
    "options": [
      "仅按 controller 类名缓存，所有路由共享",
      "按从请求派生的键（通常是 URL）缓存，重复请求不再重新运行处理器",
      "仅在抛出异常之后才存储响应",
      "要求每个处理器手动调用 cacheManager.set"
    ],
    "correctIndex": 1,
    "explanation": "默认 interceptor 按请求 URL 为条目设键，在处理器之前查缓存，并存储成功的响应；手动调用 cache-manager 是更底层的替代方案。",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "ConfigModule.forRoot({ load: [...] }) 中的 load 工厂提供了什么？",
    "options": [
      "自动验证整个 process.env 对象",
      "懒创建数据库连接",
      "从 .env 文件选择替代的 HTTP adapter",
      "返回配置对象的函数，可从任意来源提供，并合并进 ConfigService 查找"
    ],
    "correctIndex": 3,
    "explanation": "load 工厂提供 .env 文件之外的额外配置来源；它们不会选择 adapter、创建连接，也不会单独验证变量。",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "bootstrap 期间的 app.useLogger(...) 控制什么？",
    "options": [
      "Nest 用于框架和应用日志输出的 logging 实例",
      "TypeORM entities 是否同步",
      "仅用户代码中 console.log 调用顺序",
      "返回客户端的 HTTP 状态码"
    ],
    "correctIndex": 0,
    "explanation": "useLogger 替换 Nest 输出日志所用的 logger，影响内置输出和 Logger 类输出；它不影响状态码、同步，也不影响任意的用户 console 调用。",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "bootstrapping"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "LocalAuthGuard 成功后，下游处理器通常会在请求上找到什么？",
    "options": [
      "新生成的密码哈希",
      "原始 Authorization 头的值",
      "策略 validate 方法返回的用户对象，挂在 req.user 上",
      "在添加装饰器之前为空对象"
    ],
    "correctIndex": 2,
    "explanation": "Passport 把 validate() 的返回值挂到 req.user，处理器和自定义装饰器随后读取它；哈希和请求头解析已在策略流程的更早阶段完成。",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "guard 如何在简单角色检查之外强制执行所有权？",
    "options": [
      "比较请求 URL 路径字符串与角色名",
      "仅依赖数据库外键",
      "仅检查是否有任意用户已登录",
      "加载元数据，并把资源所有者 id 与已认证用户 id 比较后再允许访问"
    ],
    "correctIndex": 3,
    "explanation": "细粒度授权会把已认证主体与资源相关的所有权数据对比；仅登录状态或外键无法表达这一决定。",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "@WebSocketGateway({ namespace: \"chat\" }) 改变了什么？",
    "options": [
      "它禁用所有处理器的确认",
      "客户端连接到 chat 命名空间，而不是默认的根命名空间",
      "它自动为网关分配专用 HTTP 端口",
      "它把每条消息转换成 HTTP POST"
    ],
    "correctIndex": 1,
    "explanation": "namespace 选项把 socket 连接路由到一个命名命名空间；端口共享和消息转换是独立的关注点，确认仍遵循处理器返回行为。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "在 Nest 的 schema-first GraphQL 中，schema 文本从哪里来？",
    "options": [
      "仅从放在 controllers 上的装饰器",
      "从启动时生成的 OpenAPI 文档",
      "从 GraphQL 模块配置引用的 .graphql 类型定义文件",
      "从 TypeORM entity 元数据自动获得"
    ],
    "correctIndex": 2,
    "explanation": "Schema-first 开发从模块指向的文件加载 SDL；装饰器驱动的是 code-first，OpenAPI 和 entity 元数据都不是 GraphQL schema 的来源。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "哪个注册表让应用代码在运行时检查或管理已调度的 cron jobs？",
    "options": [
      "@nestjs/schedule 中的 SchedulerRegistry",
      "CacheManager",
      "DataSource",
      "ConfigService"
    ],
    "correctIndex": 0,
    "explanation": "SchedulerRegistry 公开已注册的 cron jobs、intervals 和 timeouts，供检查和控制；配置、缓存和数据库服务都没有这种作用。",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "传给 NestJS Bull 集成中 queue.add() 的 attempts 和 backoff 选项有什么作用？",
    "options": [
      "它们用 cron 表达式调度 job",
      "它们使 job 在请求中同步运行",
      "当 job 处理器抛出异常时，它们配置带延迟策略的自动重试",
      "它们使 job 在第一次失败后被删除且不重试"
    ],
    "correctIndex": 2,
    "explanation": "重试选项随 job 一起存储，处理失败时由队列遵循；jobs 仍在 worker 中异步运行，而不是内联运行或通过 cron 运行。",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "如何在 Nest 测试模块中用 mock 替换真实 provider？",
    "options": [
      "在编译前于 TestingModuleBuilder 上调用 overrideProvider(TOKEN).useValue(mockObject)",
      "临时编辑 provider 类文件",
      "在 compile() 之前调用 module.get()",
      "把 mock 注册为全局中间件"
    ],
    "correctIndex": 0,
    "explanation": "overrideProvider 在编译期间把已注册 provider 换成测试替身，不触及生产代码；module.get 只检索已编译的 providers。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "为什么 Nest e2e 测试在 supertest 调用前通常要 await app.init()？",
    "options": [
      "它把测试文件注册到 Jest",
      "它为 supertest 即时编译 TypeScript",
      "它启动生产构建监视器",
      "它完成初始化（包括生命周期钩子），使 HTTP 服务器能接受请求"
    ],
    "correctIndex": 3,
    "explanation": "await app.init() 准备好中间件、路由和钩子；随后 supertest 通过 app.getHttpServer() 与已初始化的服务器通信。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "bootstrapping"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "nest g service cats --no-spec 做什么？",
    "options": [
      "它生成 controller 而不是 service",
      "它生成 service 文件，但不生成配套的 spec（测试）文件",
      "它仅用纯 JavaScript 创建 service",
      "它跳过在任何模块中注册该 service"
    ],
    "correctIndex": 1,
    "explanation": "--no-spec 标志仅省略生成的测试文件；生成类型、语言和模块注册遵循正常的 schematic 行为。",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "testing"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "在 Nest OpenAPI 配置中，DTO 字段上的 @ApiProperty() 增加了什么？",
    "options": [
      "该字段在生成的 OpenAPI 文档中的 schema 元数据",
      "ValidationPipe 强制执行的运行时验证规则",
      "该字段的数据库列",
      "路由上必需的角色检查"
    ],
    "correctIndex": 0,
    "explanation": "@ApiProperty 为生成的文档描述字段；验证来自 class-validator，持久化来自 entities，授权来自 guards。",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "dto"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Nest microservice 开箱可用哪些 transports？",
    "options": [
      "仅 TCP，因为其他方式需要原始 sockets",
      "仅 Nest 自己托管的消息队列",
      "仅 HTTP 和 WebSocket",
      "TCP、Redis、NATS、MQTT、RabbitMQ 和 Kafka"
    ],
    "correctIndex": 3,
    "explanation": "Nest 提供基于 TCP、Redis、NATS、MQTT、RabbitMQ 和 Kafka 的混合 transports；HTTP 仍是常规应用传输方式，它们都不需要手写 sockets。",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "guard 或 interceptor 中的 context.getType() 返回什么？",
    "options": [
      "处理器将发送的 HTTP 状态码",
      "传输类型字符串，例如 \"http\"、\"rpc\" 或 \"ws\"",
      "第一个处理器参数的 TypeScript 类型",
      "已编译的模块引用"
    ],
    "correctIndex": 1,
    "explanation": "getType() 标识执行上下文种类，使增强器能在 HTTP、RPC 和 WebSocket 访问器之间分支；它与 TS 类型、模块或状态码无关。",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "注册多个全局 APP_FILTER providers 时，它们按什么顺序运行？",
    "options": [
      "按类名的逆字母顺序",
      "仅最后注册的过滤器会运行",
      "按注册顺序，由第一个匹配并处理该异常的过滤器生成响应",
      "按 controllers 在模块中声明的顺序"
    ],
    "correctIndex": 2,
    "explanation": "全局过滤器按绑定的顺序尝试，第一个 @Catch 匹配的过滤器处理异常；字母顺序或声明顺序不起作用。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "为什么两个模块在互相导入时可能要使用 forwardRef()？",
    "options": [
      "forwardRef 推迟解析循环模块引用，使两个模块都能注册",
      "它在编译时在模块之间复制 providers",
      "它强制 TypeScript 擦除循环导入",
      "它使两个模块都自动成为全局模块"
    ],
    "correctIndex": 0,
    "explanation": "循环模块导入需要懒引用来打破注册期间的静态循环；forwardRef 不会把模块全局化，也不会复制 providers。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "dependency-injection"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "启用版本控制时，@Controller({ path: \"cats\", version: \"2\" }) 有什么作用？",
    "options": [
      "它禁用同一路由的所有其他版本",
      "它要求客户端在每个请求中发送版本头",
      "它把 controller 挂在版本 2 的版本化前缀下，例如在使用 URI 版本控制时为 /v2/cats",
      "它为 v2 创建第二个 controller 类"
    ],
    "correctIndex": 2,
    "explanation": "版本元数据与配置的版本控制策略结合形成有效路径；使用 URI 版本控制时结果为 /v2/cats，且不会创建重复的类。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "provider 上的 scope: Scope.TRANSIENT 是什么意思？",
    "options": [
      "provider 在每个 HTTP 响应后重建",
      "解析该 provider 的每个注入点都会创建新实例",
      "整个进程只存在一个实例",
      "该 provider 被排除在依赖注入之外"
    ],
    "correctIndex": 1,
    "explanation": "瞬态作用域为每次注入创建新实例，不同于每个模块只存储一次的默认单例；按请求重建和排除是不同的行为。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "构造器参数上的 @Optional() 改变了什么？",
    "options": [
      "Nest 无需模块注册就能创建该依赖",
      "该参数从构造器签名中被去掉",
      "即使未注册，该依赖也成为单例",
      "未注册匹配 provider 时，Nest 注入 undefined 而不是抛出错误"
    ],
    "correctIndex": 3,
    "explanation": "@Optional() 把依赖标记为允许不存在，得到 undefined 而不是解析错误；它不会自动注册 providers，也不会改变类形状。",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Module B 能注入 Module A 导出的 service 之前，必须发生什么？",
    "options": [
      "Module B 必须在自己的 providers 中重新声明该 service",
      "Module B 必须导入 Module A，且该 service 必须列在 Module A 的 exports 中",
      "该 service 类文件必须复制到 Module B",
      "Module A 必须装饰 @Global()"
    ],
    "correctIndex": 1,
    "explanation": "可见性需要导入加导出；全局模块是另一种捷径，复制 provider 会创建单独实例。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "modules"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "NestFactory.createApplicationContext() 产生什么？",
    "options": [
      "在 3000 端口完全监听的 HTTP 应用",
      "仅含中间件的 Express 服务器",
      "单元测试用的测试模块",
      "支持 DI 和生命周期、但没有 HTTP 服务器的应用上下文"
    ],
    "correctIndex": 3,
    "explanation": "createApplicationContext 为 cron 或 CLI 任务等非 HTTP 工作负载 bootstrap providers；监听和 HTTP 处理需要改用 create()。",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "启用关闭钩子且 SIGTERM 到达时，哪些钩子会运行？",
    "options": [
      "先 beforeApplicationShutdown，然后在各 providers 上运行 onModuleDestroy，最后 onApplicationShutdown",
      "仅 beforeApplicationShutdown，destroy 钩子被跳过",
      "包括 onApplicationBootstrap 在内的所有钩子逆序运行",
      "仅 onModuleInit 逆序运行"
    ],
    "correctIndex": 0,
    "explanation": "信号触发的关闭会走销毁序列，使 providers 能释放资源；init 钩子不会重跑，destroy 钩子也不会被跳过。",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "bootstrapping"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "NestJS 中如何把类式中间件附到特定路由？",
    "options": [
      "把它列在 module imports 中",
      "用 @Middleware() 装饰 controller 方法",
      "实现 NestMiddleware，并通过 configure(consumer) 用 forRoutes(...) 注册",
      "仅把它加入 providers 数组"
    ],
    "correctIndex": 2,
    "explanation": "类中间件实现 NestMiddleware，并通过模块的 configure 方法绑定；仅 providers 和 imports 不会让请求流经它。",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "modules"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "ParseBoolPipe 接受和拒绝什么？",
    "options": [
      "它把任意字符串原样当作 boolean 通过",
      "它把每个非空字符串都转换为 true",
      "无效输入时它返回 500",
      "它把 \"true\"/\"false\" 字符串转换为 booleans，对其他值抛出 BadRequestException"
    ],
    "correctIndex": 3,
    "explanation": "ParseBoolPipe 严格把 true/false 文本映射为 booleans，并对其他内容以 400 级错误拒绝；宽容的真值转换不是其行为。",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "validation"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "为什么授权逻辑必须在 guard 中运行，而不是 pipe 中？",
    "options": [
      "Guards 会自动序列化响应",
      "Guards 在 pipes 和处理器之前运行，并能根据请求元数据和用户身份拒绝访问",
      "Pipes 在处理器已经运行之后执行",
      "Pipes 能抛出 HttpExceptions，但 guards 不能"
    ],
    "correctIndex": 1,
    "explanation": "流水线把 guards 放在 pipes 之前，使其成为访问决策的正确门卫；序列化是 interceptor 的关注点，pipes 仍在处理器之前运行。",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "pipes"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "这个自定义装饰器向处理器注入了什么？\n\n```\nconst Id = createParamDecorator((data, ctx) => ctx.switchToHttp().getRequest().params.id);\n@Get(\":id\")\nfind(@Id() id: string) { return id; }\n```",
    "options": [
      "当前用户的角色数组",
      "整个请求体对象",
      ":id 路由参数的值（字符串）",
      "新的数据库查询结果"
    ],
    "correctIndex": 2,
    "explanation": "工厂从 ExecutionContext 中的 HTTP 请求读取 params.id，因此 @Id() 提供该路径参数；请求体、查询结果和角色都不受影响。",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "哪个请求会到达这个处理器？\n\n```\n@Controller({ path: \"reports\", host: \"internal.example.com\" })\nexport class ReportsController {\n  @Get(\"daily\")\n  daily() { return \"daily\"; }\n}\n```",
    "options": [
      "Host 头为 internal.example.com 的 GET /reports/daily",
      "任意主机上的 GET /reports/daily",
      "把 internal.example.com/reports/daily 当作路径的 GET",
      "仅 POST /reports/daily"
    ],
    "correctIndex": 0,
    "explanation": "主机路由除路径外还要求匹配的 Host 头，因此只有 internal.example.com 的请求才会路由到这里；其他主机无匹配。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "这个处理器向客户端发送什么？\n\n```\n@Post(\"login\")\nlogin(@Res({ passthrough: true }) res: Response, @Body() body: any) {\n  res.cookie(\"sid\", \"abc\");\n  return { ok: true };\n}\n```",
    "options": [
      "什么都不发，因为 @Res 总会抑制返回值",
      "201 状态、空响应体且没有 cookie",
      "JSON 响应体 { ok: true } 和 sid cookie 头",
      "只有 cookie，因为 passthrough 禁用了返回值"
    ],
    "correctIndex": 2,
    "explanation": "passthrough 在让处理器设置 cookie 的同时保留 Nest 对返回值的正常序列化；普通 @Res() 则要求手动发送。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "什么载荷形状能通过这个 PATCH 处理器的 DTO？\n\n```\n@Patch(\"cats/:id\")\nupdate(@Param(\"id\") id: string, @Body() dto: PartialType(CreateCatDto)) { return dto; }\n```",
    "options": [
      "CreateCatDto 字段的任意子集，包括空对象载荷",
      "数据库实体实例，而非普通请求体",
      "只有包含每个字段的完整 CreateCatDto",
      "只有 entity 上由 @IsOptional 声明为必需的字段"
    ],
    "correctIndex": 0,
    "explanation": "PartialType 使 DTO 的每个属性都可选，因此部分 PATCH 请求体可通过验证；创建 DTO 的必需性不再逐字段适用。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "使用 ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }) 时，对于只声明 name 的 DTO，这个请求体会怎样？\n\n```\n{ \"name\": \"Ann\", \"admin\": true }\n```",
    "options": [
      "处理器收到 { name: \"Ann\" }，admin 被静默移除",
      "处理器原样收到两个字段",
      "class-validator 返回 500 错误",
      "admin 不在白名单内，返回 400 Bad Request"
    ],
    "correctIndex": 3,
    "explanation": "forbidNonWhitelisted 把未声明属性变成验证失败；普通 whitelist 只会静默剥离它们，而不会返回 400。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "ClassSerializerInterceptor 下，这个对象会产生什么 JSON？\n\n```\nexport class AccountDto {\n  @Expose({ name: \"user_name\" })\n  username = \"ann\";\n  @Exclude()\n  secret = \"x\";\n}\n```",
    "options": [
      "{ \"secret\": \"x\" }",
      "{ \"user_name\": \"ann\" }",
      "空对象 {}",
      "{ \"username\": \"ann\", \"secret\": \"x\" }"
    ],
    "correctIndex": 1,
    "explanation": "@Expose 把 username 在输出中重命名为 user_name，@Exclude 完全去掉 secret；客户端收到的不是原始属性名。",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "decorators"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "这个过滤器处理哪些异常？\n\n```\n@Catch(NotFoundException)\nexport class NotFoundFilter implements ExceptionFilter {\n  catch(ex: NotFoundException, host: ArgumentsHost) { /* ... */ }\n}\n```",
    "options": [
      "仅 NotFoundException 实例",
      "仅来自 pipes 的异常",
      "任意地方抛出的每个异常",
      "仅 HTTP 500 错误"
    ],
    "correctIndex": 0,
    "explanation": "@Catch 参数把匹配限制到 NotFoundException；其他异常会落入其他过滤器或默认处理器。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "这个 interceptor 产生什么响应体？\n\n```\nintercept(ctx, next) {\n  return next.handle().pipe(map((data) => ({ data })));\n}\n```",
    "options": [
      "处理器返回值不变",
      "带状态 500 的错误对象",
      "undefined，因为 map 消费了值",
      "{ \"data\": <处理器返回值> }"
    ],
    "correctIndex": 3,
    "explanation": "RxJS 的 map 把处理器发出的每个值都包装进 data 属性；这个信封是 interceptor 的转换，不是 Nest 的默认行为。",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "这个模块让自己的 services 能使用哪些 providers？\n\n```\n@Module({\n  imports: [TypeOrmModule.forFeature([Cat])],\n})\nexport class CatsModule {}\n```",
    "options": [
      "Cat entities 的 HTTP controller",
      "Cat entity 的 repository provider，可用 @InjectRepository(Cat) 注入",
      "Cat 文档的 Mongoose model",
      "名为 Cat 的新数据库连接"
    ],
    "correctIndex": 1,
    "explanation": "forFeature 在本模块注册该 entity 的 repository，不创建第二个连接；连接本身来自根模块的 forRoot。",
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
    "question": "这个应用针对生产数据库启动时会发生什么？\n\n```\nTypeOrmModule.forRoot({ type: \"postgres\", synchronize: true, entities: [User] })\n```",
    "options": [
      "改为安全地生成并应用 migrations",
      "应用自动拒绝在生产环境启动",
      "TypeORM 可能更改 schema 以匹配 User entity，可能毁掉数据",
      "每次启动都删除所有 User 行"
    ],
    "correctIndex": 2,
    "explanation": "synchronize 在启动时把 entity 变化直接推到 schema，这正是生产环境的数据丢失风险；删行不是其字面行为，它也不会运行 migrations。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "这个 service 何时关闭 Prisma 连接？\n\n```\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleDestroy {\n  async onModuleDestroy() { await this.$disconnect(); }\n}\n```",
    "options": [
      "应用关闭期间，onModuleDestroy 运行时",
      "每次查询完成后",
      "第一条请求到达时",
      "仅处理器抛出异常时"
    ],
    "correctIndex": 0,
    "explanation": "生命周期钩子在关闭时（以及测试中上下文关闭时）运行，断开 client；每次查询后断开会破坏后续查询。",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "这个注册在 CatsService 中启用了什么？\n\n```\n@Module({ imports: [MongooseModule.forFeature([{ name: Cat.name, schema: CatSchema }])] })\nconstructor(@InjectModel(Cat.name) private catModel: Model<Cat>) {}\n```",
    "options": [
      "catModel 是 Cat 行的 TypeORM repository",
      "catModel 验证 HTTP 请求体",
      "catModel 查询并写入 cats 集合中的文档",
      "catModel 每次调用都打开新的 MongoDB 服务器连接"
    ],
    "correctIndex": 2,
    "explanation": "forFeature 从 schema 构建 Mongoose model provider，@InjectModel 注入它；它特定于 MongoDB，不是 SQL repository 或验证器。",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "这个自定义 repository 额外增加了什么行为？\n\n```\n@Injectable()\nexport class CatsRepository extends Repository<Cat> {\n  findActive() { return this.find({ where: { active: true } }); }\n}\n```",
    "options": [
      "在所有地方替换 DataSource 注入",
      "在标准 repository 方法之外，提供只查询激活 Cat 行的 findActive() 辅助方法",
      "启动时自动创建 cats 表",
      "为 /cats/active 提供 HTTP 路由"
    ],
    "correctIndex": 1,
    "explanation": "继承 Repository 可继承 CRUD 方法并添加 findActive 这类领域查询；schema 创建、路由和连接管理仍在别处。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "如果这个回调成功，会提交什么？\n\n```\nawait dataSource.transaction(async (manager) => {\n  await manager.save(Order, order);\n  await manager.save(Stock, stock);\n});\n```",
    "options": [
      "仅第一次 save，因为事务提前提交",
      "两者都不提交，因为回调默认回滚",
      "仅回调返回后做出的写入",
      "order 和 stock 两次写入，在提交时原子性地一起提交"
    ],
    "correctIndex": 3,
    "explanation": "回调解析后，事务一起提交 manager 的所有写入；其中出错会回滚两者。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "使用这个 interceptor 和 @CacheTTL(60) 时，第二次相同的 GET 会怎样？\n\n```\n@Get(\"cats\")\n@CacheTTL(60)\nfindAll() { return this.service.findAll(); }\n```",
    "options": [
      "处理器按 cron 计划每分钟运行一次",
      "60 秒内返回第一次调用的缓存响应，不再重新运行 findAll",
      "所有路由都缓存 60 秒，与 TTL 无关",
      "findAll 再次运行，但结果被追加到缓存"
    ],
    "correctIndex": 1,
    "explanation": "CacheTTL 设置该路由条目的生存期，CacheInterceptor 在该窗口内从缓存返回重复请求；其他路由保留各自 TTL。",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "运行时这个值从哪里来？\n\n```\nconstructor(private config: ConfigService) {}\nconst host = this.config.get<string>(\"database.host\")\n```",
    "options": [
      "来自 TypeORM entity 元数据",
      "仅来自 HTTP 请求头",
      "仅来自 main.ts 中硬编码的默认值",
      "来自 ConfigModule 合并的已加载配置来源，例如 .env 和 load 工厂"
    ],
    "correctIndex": 3,
    "explanation": "ConfigService 跨已注册来源（env 文件、load 工厂、已验证的 env）读取键；请求头和 entity 元数据是无关输入。",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "bootstrap 期间运行这一行会改变什么？\n\n```\napp.useLogger(new Logger(\"Bootstrap\"));\n```",
    "options": [
      "框架日志通过带 Bootstrap 上下文的这个 Logger 实例输出",
      "所有 HTTP 流量都记到名为 Bootstrap 的文件",
      "日志级别被强制为仅 error",
      "TypeORM 查询日志被禁用"
    ],
    "correctIndex": 0,
    "explanation": "useLogger 替换 Nest 的 logger 实现，后续框架日志改用所提供的实例；它本身不会重定向到文件或切换 ORM 日志。",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "bootstrapping"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "凭据合法的本地登录时，这个处理器接收什么？\n\n```\n@UseGuards(AuthGuard(\"local\"))\n@Get(\"profile\")\nprofile(@Req() req) { return req.user; }\n```",
    "options": [
      "已签名的 JWT 访问 token",
      "使用自定义装饰器前为 undefined",
      "本地策略 validate 方法放到请求上的用户对象",
      "原始用户名和密码对"
    ],
    "correctIndex": 2,
    "explanation": "本地 guard 运行 Passport local 策略，其 validate() 结果落到 req.user，处理器通过 @Req() 返回它。",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "DELETE /cats/5 时谁能通过这个 guard？\n\n```\n@Injectable()\nexport class OwnerGuard implements CanActivate {\n  async canActivate(ctx: ExecutionContext) {\n    const req = ctx.switchToHttp().getRequest();\n    const cat = await this.cats.findById(req.params.id);\n    return cat.ownerId === req.user.id;\n  }\n}\n```",
    "options": [
      "任意用户，因为所有权检查在 pipes 中进行",
      "任意已认证用户，因为登录就够了",
      "仅元数据中有 admin 角色的用户",
      "仅拥有 cat 5 的已认证用户"
    ],
    "correctIndex": 3,
    "explanation": "guard 把已加载资源的 ownerId 与 req.user.id 比较，非所有者在处理器运行前以 403 被拒绝；这里不查角色元数据。",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "哪些客户端会收到这个处理器的问候？\n\n```\n@WebSocketGateway({ namespace: \"chat\" })\n@SubscribeMessage(\"hello\")\nhandleHello(@ConnectedSocket() client) { client.emit(\"greeting\", \"hi\"); }\n```",
    "options": [
      "连接到服务器的每个客户端",
      "仅在 chat 命名空间发送了 hello 的那个已连接 socket",
      "每个命名空间中的所有客户端",
      "无人收到，因为 emit 需要 HTTP 响应"
    ],
    "correctIndex": 1,
    "explanation": "client.emit 只针对单个已连接 socket；向所有人广播需要 server.emit 或 rooms/broadcast 调用。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "schema-first 配置未设 autoSchemaFile 且设了 typePaths 时，schema 从哪里来？\n\n```\nGraphQLModule.forRoot({ driver: ApolloDriver, typePaths: [\"./**/*.graphql\"] })\n```",
    "options": [
      "来自 Swagger/OpenAPI 文档",
      "来自自动转换的 TypeORM entities",
      "来自 typePaths 匹配的 .graphql 文件",
      "来自启动时扫描的 @ObjectType 类"
    ],
    "correctIndex": 2,
    "explanation": "Schema-first 从 typePaths glob 到的文件加载 SDL；code-first 则从装饰器生成 schema 文件。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "这在运行时返回什么？\n\n```\nexport class TasksService {\n  constructor(private scheduler: SchedulerRegistry) {}\n  names() { return [...this.scheduler.getCronJobs().keys()]; }\n}\n```",
    "options": [
      "所有已注册 cron jobs 的名称",
      "所有 Bull 队列名",
      "HTTP 路由路径列表",
      "所有环境变量的值"
    ],
    "correctIndex": 0,
    "explanation": "SchedulerRegistry.getCronJobs() 返回 cron job 名到 CronJob 的映射；展开其 keys 即列出已注册的 job 名。",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "这个 job 的处理器第一次尝试抛出异常时会怎样？\n\n```\nawait queue.add(\"welcome\", { userId: 1 }, { attempts: 3, backoff: { type: \"exponential\", delay: 1000 } });\n```",
    "options": [
      "添加该 job 的 HTTP 请求立即失败",
      "该 job 被移到 cron 计划",
      "该 job 最多重试 3 次尝试，延迟指数增长",
      "队列删除所有其他 jobs"
    ],
    "correctIndex": 2,
    "explanation": "attempts/backoff 配置由 worker 异步处理的 Bull 重试；添加 job 本身仍会立即成功。",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "```\ncompile() 之前这个 override 完成了什么？\nconst module = await Test.createTestingModule({\n  providers: [UsersService],\n})\n.overrideProvider(UsersRepository)\n.useValue({ find: jest.fn().mockResolvedValue([]) })\n.compile();\n```",
    "options": [
      "UsersService 收到 mock 对象，而不是真实的 UsersRepository",
      "测试模块注册了真实数据库连接",
      "module.get(UsersService) 自动创建 mock",
      "测试期间从代码库删除 UsersRepository"
    ],
    "correctIndex": 0,
    "explanation": "overrideProvider 用所提供的替身替换测试容器中该 provider token 的值，被测 service 因此使用这个 stub。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "这个 spec 为什么在 beforeAll 中 await app.init()？\n\n```\nbeforeAll(async () => { app = moduleFixture.createNestApplication(); await app.init(); });\n```",
    "options": [
      "它连接生产数据库",
      "它启动该套件的 Jest watch 模式",
      "它生成 OpenAPI 文档用于断言",
      "在 supertest 发送请求前，路由、中间件和生命周期钩子已就绪"
    ],
    "correctIndex": 3,
    "explanation": "createNestApplication 只构建应用；init() 执行 supertest 通过 app.getHttpServer() 所需的初始化。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "bootstrapping"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "这个命令生成哪些文件？\n\n```\n// nest g resource users --no-spec\n```",
    "options": [
      "仅单个 users.controller.ts 文件",
      "users 的 module、controller 和 service，不含 spec 文件",
      "含 migrations 的完整数据库项目",
      "OpenAPI 文档和路由"
    ],
    "correctIndex": 1,
    "explanation": "nest generate resource 脚手架生成资源三件套（module、controller、service）和 CRUD 模式的 DTOs；--no-spec 仅省略测试文件。",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "这个 DTO 字段在生成的文档中出现什么？\n\n```\nexport class CreateCatDto {\n  @ApiProperty({ example: \"Tom\", description: \"Cat name\" })\n  name: string;\n}\n```",
    "options": [
      "name 为字符串属性，示例 Tom，并带给定描述",
      "一条接受 name 的路由 POST /cats",
      "运行时强制 name 等于 Tom",
      "经过验证的必需数据库列"
    ],
    "correctIndex": 0,
    "explanation": "@ApiProperty 把 schema 元数据写入 OpenAPI 文档；验证、持久化和路由由其他机制处理。",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "dto"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "这个 client 使用什么传输？\n\n```\nClientsModule.register([{ name: \"MATH\", transport: Transport.TCP, options: { host: \"127.0.0.1\", port: 8877 } }])\n```",
    "options": [
      "名为 MATH 的 WebSocket 命名空间",
      "默认端口上的 Redis pub/sub",
      "到 localhost:3000 的 HTTP 请求",
      "到监听在 127.0.0.1:8877 的 microservice 的 TCP"
    ],
    "correctIndex": 3,
    "explanation": "Transport.TCP 加 host/port 选项配置了 TCP client proxy；名称 MATH 只是 @Inject(\"MATH\") 的注入 token。",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices",
      "dependency-injection"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "这个 guard 按什么分支？\n\n```\nconst type = context.getType();\nif (type === \"http\") { /* read HTTP request */ }\n```",
    "options": [
      "处理器的第一个参数的 TypeScript 类型",
      "当前执行的传输种类（http、rpc 或 ws）",
      "客户端库的版本",
      "将发送的 HTTP 状态码"
    ],
    "correctIndex": 1,
    "explanation": "getType() 区分 HTTP 与 RPC、WebSocket 上下文，使增强器能选对访问器；它报告传输，而不是静态类型或状态码。",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "按这个顺序全局注册两者时，哪个过滤器响应？\n\n```\napp.useGlobalFilters(new HttpExceptionFilter());\napp.useGlobalFilters(new AllExceptionsFilter());\n```",
    "options": [
      "两个过滤器都运行且响应合并",
      "都不响应，因为全局过滤器需要 APP_FILTER tokens",
      "HttpExceptionFilter 响应 HttpExceptions，因为它先被匹配；其余落到 AllExceptionsFilter",
      "AllExceptionsFilter 响应每个异常，因为它最后注册"
    ],
    "correctIndex": 2,
    "explanation": "过滤器按绑定顺序对照其 @Catch 类型被咨询，因此特定的 HttpException 过滤器在 HTTP 错误时胜出，catch-all 处理其余。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "这个导入让 CatsModule 的 providers 能注入什么？\n\n```\n@Module({ imports: [UsersModule] })\nexport class CatsModule {}\n```",
    "options": [
      "仅 UsersModule exports 中列出的 providers",
      "什么都不能，因为导入的模块不共享 providers",
      "UsersModule 内声明的每个 provider，无论是否导出",
      "UsersModule 的 controllers"
    ],
    "correctIndex": 0,
    "explanation": "被导入模块只向使用方公开已导出的 providers；未导出的 providers 和 controllers 仍是导出模块私有的。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "启用 URI 版本控制时，哪个路径处理这个请求？\n\n```\n@Controller({ path: \"cats\", version: \"1\" })\nexport class CatsController {\n  @Get()\n  findAll() { return []; }\n}\n```",
    "options": [
      "GET /cats?version=1",
      "GET /cats/v1",
      "GET /v1/cats",
      "GET /1/cats"
    ],
    "correctIndex": 2,
    "explanation": "URI 版本控制把版本段放在 controller 路径之前，得到 /v1/cats；查询版本和后缀风格属于其他策略。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "这个注册下每个模块有多少个 MyService 实例？\n\n```\n@Module({ providers: [{ provide: MyService, useClass: MyService }] })\nexport class AppModule {}\n```",
    "options": [
      "每个 HTTP 请求一个实例",
      "模块共享一个实例，因为默认作用域是单例",
      "两个实例，一个给 token，一个给类",
      "每个注入点一个实例，因为 useClass 意味着瞬态"
    ],
    "correctIndex": 1,
    "explanation": "useClass 只说明如何为 token 构建值；默认作用域仍是每模块单例，除非改 scope。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "没有 provider 匹配这个参数时注入什么？\n\n```\nconstructor(@Optional() private logger?: AuditService) {}\n```",
    "options": [
      "module 类实例",
      "在容器外创建的新 AuditService",
      "空对象 {}",
      "undefined，且没有解析错误"
    ],
    "correctIndex": 3,
    "explanation": "@Optional() 使依赖成为“非必需”，Nest 供给 undefined 而非抛出 UnknownDependenciesException；它不会伪造实例。",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "启动时要让这个注入能编译，必须补什么？\n\n```\n// UsersModule exports: []\n@Module({ imports: [UsersModule] })\nexport class CatsModule {}\n// CatsService constructor: private users: UsersService\n```",
    "options": [
      "CatsService 必须在构造器中调用 new UsersService()",
      "UsersService 必须加入 UsersModule 的 exports（并在那里被提供）",
      "所有情况下 UsersModule 都必须装饰 @Global()",
      "ClsService 必须被复制到 CatsModule providers 作为第二个实例"
    ],
    "correctIndex": 1,
    "explanation": "跨模块注入要求 provider 先在其模块中被提供并导出，再被使用方导入；复制会创建不同实例。",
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
    "question": "这段代码没有启动什么？\n\n```\nconst ctx = await NestFactory.createApplicationContext(AppModule);\nawait ctx.get(MyService).run();\n```",
    "options": [
      "module 系统本身",
      "定义为 providers 的任何已调度 jobs",
      "providers 的生命周期钩子",
      "HTTP 服务器；仅运行 DI 上下文和 service 调用"
    ],
    "correctIndex": 3,
    "explanation": "应用上下文为非 HTTP 工作 bootstrap Nest，不监听端口；HTTP 服务需要 create() 加 listen()。",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "启动期间这些钩子按什么顺序记录？\n\n```\nclass A implements OnModuleInit, OnApplicationBootstrap {\n  onModuleInit() { console.log(\"module\"); }\n  onApplicationBootstrap() { console.log(\"bootstrapped\"); }\n}\n```",
    "options": [
      "先 module，然后 bootstrapped",
      "仅 module，因为 bootstrap 钩子按请求运行",
      "先 bootstrapped，然后 module",
      "仅 bootstrapped，因为 init 钩子用于关闭"
    ],
    "correctIndex": 0,
    "explanation": "所有 onModuleInit 钩子在模块初始化期间运行，每个模块就绪后才触发 onApplicationBootstrap。",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "哪些路由会经过这个类中间件？\n\n```\nconfigure(consumer: MiddlewareConsumer) {\n  consumer.apply(LoggerMiddleware).exclude(\"cats/(.*)\").forRoutes(CatsController);\n}\n```",
    "options": [
      "应用中的每条路由",
      "仅 cats/(.*) 路由",
      "CatsController 路由中不匹配 cats/(.*) 的那些",
      "CatsModule 之后导入的模块中的路由"
    ],
    "correctIndex": 2,
    "explanation": "exclude() 把 cats/(.*) 模式从 CatsController 路由的中间件应用中挖掉；forRoutes 限定范围，而不是把它全局化。",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "controllers"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "?active=yes 和 ?active=true 时这个处理器收到什么值？\n\n```\n@Get()\nlist(@Query(\"active\", ParseBoolPipe) active: boolean) { return typeof active; }\n```",
    "options": [
      "两者都以字符串 \"yes\" 和 \"true\" 到达",
      "yes 到达为 false，true 到达为 true",
      "两者都以 boolean true 到达",
      "yes 以 400 被拒绝；true 以 boolean true 到达"
    ],
    "correctIndex": 3,
    "explanation": "ParseBoolPipe 只接受字面字符串 true/false，转换为 booleans，并拒绝 yes 等其他输入。",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "request-objects"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "这个 guard 返回 false 时客户端收到什么响应？\n\n```\n@Injectable()\nexport class DenyGuard implements CanActivate {\n  canActivate() { return false; }\n}\n@UseGuards(DenyGuard)\n@Get(\"admin\")\nadmin() { return \"secret\"; }\n```",
    "options": [
      "500 Internal Server Error",
      "403 Forbidden，且处理器从不运行",
      "401 Unauthorized 并带登录页",
      "200 并返回字符串 secret"
    ],
    "correctIndex": 1,
    "explanation": "canActivate 返回 false 即拒绝访问；Nest 在 interceptors、pipes 和处理器执行前以 403 短路。",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "这个装饰在处理器上设置了什么元数据？\n\n```\nconst Roles = (...roles: string[]) => SetMetadata(\"roles\", roles);\n@Roles(\"admin\", \"editor\")\n@Get(\"dashboard\")\ndashboard() {}\n```",
    "options": [
      "每个响应都发送的 HTTP 头",
      "名为 roles 的 provider token",
      "元数据键 \"roles\"，值为 [\"admin\", \"editor\"]，可通过 Reflector 读取",
      "名为 admin 和 editor 的路由参数"
    ],
    "correctIndex": 2,
    "explanation": "SetMetadata 把反射元数据附加到处理器；guards 用 Reflector.get(\"roles\", handler) 读取它，它不创建路由、头或 providers。",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "guards"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "GET /users/42/posts/7 时这个处理器返回哪个值？\n\n```\n@Get(\"users/:userId/posts/:postId\")\nshow(@Param(\"userId\") userId: string, @Param(\"postId\") postId: string) { return `${userId}:${postId}`; }\n```",
    "options": [
      "\"42:7\"",
      "undefined:undefined",
      "数字形式的对象 { userId: 42, postId: 7 }",
      "\"7:42\""
    ],
    "correctIndex": 0,
    "explanation": "具名 @Param 装饰器把匹配的路径段提取为字符串，因此模板返回 42:7；数值转换需要 ParseIntPipe 等 pipe。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "request-objects"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "发送头 x-trace-id: t-9 时这个处理器返回什么？\n\n```\n@Get(\"trace\")\ntrace(@Headers(\"x-trace-id\") traceId: string) { return traceId ?? \"missing\"; }\n```",
    "options": [
      "\"missing\"，因为 @Headers 只读请求体字段",
      "完整的 headers 对象映射",
      "\"t-9\"",
      "请求对象本身"
    ],
    "correctIndex": 2,
    "explanation": "给 @Headers 传键可提取单个头值；不传键会返回全部头，请求体则通过 @Body 读取。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "请求体为 {\"name\":\"Ann\",\"age\":30}、age 上有 class-validator @IsInt() 且 name 上有 @IsString() 时，这个处理器返回什么？\n\n```\n@Post()\ncreate(@Body() dto: CreateCatDto) { return instanceName(dto); }\n```",
    "options": [
      "验证后的 DTO 实例，name 为 Ann、age 为 30（验证失败则为 400）",
      "仅 age 字段，因为 name 是字符串",
      "请求体的原始 JSON 字符串",
      "undefined，因为 DTOs 只是类型"
    ],
    "correctIndex": 0,
    "explanation": "有了 ValidationPipe，@Body 在验证后实例化 DTO；无效载荷到不了处理器，不会返回纯 JSON 字符串。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\ntransform: true 且 age 上有 @Type(() => Number) 时，JSON 中 age \"30\" 到处理器时是什么类型？\nclass Dto { @IsInt() @Type(() => Number) age: number; }\n```",
    "options": [
      "undefined，因为 @Type 剥掉了该字段",
      "400 错误，因为 IsInt 在转换前拒绝字符串",
      "字符串 \"30\"，因为 JSON 数字仍是字符串",
      "class-transformer 在验证前转换后得到的数字 30"
    ],
    "correctIndex": 3,
    "explanation": "transform 先跑 class-transformer，所以 @Type 把 \"30\" 转为数字 30，@IsInt 随之通过；没有 transform 该字符串会失败。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "类级 @Exclude() 下，这个响应中排除什么？\n\n```\n@Exclude()\nexport class UserDto {\n  @Expose() id: number;\n  @Expose() name: string;\n  password: string;\n}\n```",
    "options": [
      "仅 id，因为 name 没有装饰器",
      "password，因为默认只序列化 @Expose() 属性",
      "id 和 name，因为类级 Exclude 阻挡一切",
      "什么都不排除，因为类上的 @Exclude 被忽略"
    ],
    "correctIndex": 1,
    "explanation": "类级 @Exclude 把默认改为 opt-in：只有 @Expose 属性（id、name）被输出，password 被隐藏。",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "抛出 NotFoundException(\"Cat 5 missing\") 时这个过滤器发送什么响应体？\n\n```\n@Catch(NotFoundException)\ncatch(exception: NotFoundException, host: ArgumentsHost) {\n  const res = host.switchToHttp().getResponse();\n  res.status(404).json({ statusCode: 404, message: exception.message });\n}\n```",
    "options": [
      "{ \"statusCode\": 404, \"message\": \"Cat 5 missing\" }",
      "Nest 默认的 { statusCode: 404, message: [\"Cat 5 missing\"], error: \"Not Found\" }",
      "状态 200 的空响应体",
      "重定向到 /cats/5"
    ],
    "correctIndex": 0,
    "explanation": "过滤器通过平台响应对象亲手写响应，客户端收到的正是它发送的 JSON。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "这个 interceptor 对成功响应的处理是什么？\n\n```\nintercept(ctx, next) {\n  return next.handle().pipe(catchError((err) => { throw err; }));\n}\n```",
    "options": [
      "记录并吞掉所有异常",
      "把结果转换为对象",
      "把错误转成携带错误的 200 响应",
      "成功值原样通过；错误原样重新抛出"
    ],
    "correctIndex": 3,
    "explanation": "catchError 只看到失败，重新抛出把错误处理留给 filters；成功值不受触动地流过。",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "exception-filters"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "这个 forRootAsync 工厂接收什么？\n\n```\nTypeOrmModule.forRootAsync({\n  imports: [ConfigModule],\n  inject: [ConfigService],\n  useFactory: (config: ConfigService) => ({ type: \"postgres\", host: config.get(\"DB_HOST\") }),\n})\n```",
    "options": [
      "命令行参数 process.argv",
      "ConfigService 实例，用来构建 TypeORM 选项",
      "HTTP 请求对象",
      "已连接好的 DataSource"
    ],
    "correctIndex": 1,
    "explanation": "forRootAsync 从 imports/inject 解析依赖并传入 useFactory，使选项能基于配置服务构建。",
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
    "question": "对已存在的 id，这个调用返回什么？\n\n```\nconst saved = await this.repo.save(this.repo.create({ name: \"Tom\" }));\n```",
    "options": [
      "受影响行数（1）",
      "undefined，因为 save 只静默插入",
      "持久化的 Cat 实体，包括其生成的 primary key",
      "只有手动 flush() 后才解析的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "create() 构建未保存实例，save() 持久化它，返回带生成标识符的实体；行数来自 update/delete 的结果对象。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "典型技术栈中，Prisma schema 验证与 Nest 的 ValidationPipe 有何不同？",
    "options": [
      "Prisma 在 client/query 层对照数据库 schema 验证数据，而 ValidationPipe 在 HTTP 边界验证传入的 DTOs",
      "ValidationPipe 编写 Prisma migrations",
      "Prisma schema 检查强制 DTO 上的 class-validator 装饰器",
      "两者是同一机制应用两次"
    ],
    "correctIndex": 0,
    "explanation": "两层守护不同边界：DTO 验证塑造 HTTP 输入，Prisma 对照数据模型检查查询；两者互不代行对方职责。",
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
    "question": "MongooseModule.forRootAsync 提供了 forRoot 没有的什么？",
    "options": [
      "默认禁用连接池",
      "启动时自动迁移 schema",
      "在连接前从注入的 providers（如 ConfigService）异步构建选项",
      "第二个独立的 MongoDB 服务器"
    ],
    "correctIndex": 2,
    "explanation": "async 变体解析依赖（imports/inject）并把它们传给 useFactory，用于连接 URI/选项，与其他地方的 forRootAsync 模式一致。",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "configuration"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "为什么大多数 Nest services 注入 repository token 而不是 DataSource？",
    "options": [
      "DataSource 在 Nest 中根本不能注入",
      "repository 只针对单个 entity，并以类似集合的 API 隐藏查询细节",
      "Repositories 会自动按请求创建",
      "注入 DataSource 会强制 synchronize: true"
    ],
    "correctIndex": 1,
    "explanation": "forFeature 注册按 entity 划分的 repository，使 services 依赖窄 API；注入 DataSource 虽可，但更宽泛，scope/synchronize 无关。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "TypeORM 事务中两次写入要原子，必须满足什么？",
    "options": [
      "HTTP 请求必须携带幂等键",
      "两次写入都必须是 GET 请求",
      "任一次写入都可使用回调外默认的 repository",
      "两次都通过同一回调作用域内的事务 manager/entity manager 运行"
    ],
    "correctIndex": 3,
    "explanation": "原子性要求所有参与操作在提交前使用事务的 manager；通过默认 repository 的写入会逃出事务。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "typeorm"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "某个缓存条目的 TTL 过期后会怎样？",
    "options": [
      "处理器抛出 CacheMissException",
      "下一次请求未命中，处理器重新运行，并可存储新条目",
      "条目在应用重启前永远被提供",
      "所有缓存条目立即被清空"
    ],
    "correctIndex": 1,
    "explanation": "TTL 过期使后续查找未命中，并经处理器/interceptor 重新填充；过期既不清空无关键，也不抛异常。",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "为什么要用 schema 在启动时验证环境变量？",
    "options": [
      "验证会自动填充数据库 schema",
      "验证过的值会成为 HTTP 响应头",
      "Schema 验证完全替代 ConfigModule",
      "无效或缺失的配置会在服务器接受流量前快速失败，而非稍后不明地失败"
    ],
    "correctIndex": 3,
    "explanation": "环境验证（例如用 Joi 或 zod）会在配置错误时使启动崩溃，给运维者明确的错误；它不触及持久化、头或模块加载本身。",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration",
      "bootstrapping"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "给 Logger 设置自定义日志级别过滤有什么作用？",
    "options": [
      "低于配置级别的消息被抑制，高严重程度的继续输出",
      "低于 400 的 HTTP 状态码变成错误",
      "数据库查询被自动记录",
      "每条消息都复制到所有 transports"
    ],
    "correctIndex": 0,
    "explanation": "级别过滤按严重程度（verbose/debug/log/warn/error）控制输出，因此 warn 级 logger 会丢弃常规 log/debug 行；transports 和 ORM 日志是独立设置。",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "JWT 策略的 validate(payload) 通常返回什么？",
    "options": [
      "用户的密码哈希",
      "原始编码 token 字符串",
      "从已解码 token 载荷提炼出的主体对象（例如用户 id 和角色），挂到 req.user",
      "新签发的访问 token"
    ],
    "correctIndex": 2,
    "explanation": "validate() 塑造下游代码使用的已认证主体；签名在登录时完成，密码哈希等敏感字段有意排除。",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "哪种模式把角色检查与资源级规则结合起来？",
    "options": [
      "只检查 Authorization 头语法的中间件",
      "验证请求体形状的 pipe",
      "按角色缓存响应的 interceptor",
      "通过 Reflector 读取角色元数据，并进一步检查已加载资源与当前用户的 guard"
    ],
    "correctIndex": 3,
    "explanation": "角色元数据回答哪些角色可调用，归属/能力检查则需要在 guard 内拿到主体和资源；pipes 和 interceptors 服务于其他阶段。",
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
    "question": "@WebSocketServer() 向 gateway 注入什么？",
    "options": [
      "单个已连接的 client socket",
      "用于向客户端广播的底层 socket 服务器实例",
      "gateway 的模块实例",
      "Nest 应用的 HTTP 服务器"
    ],
    "correctIndex": 1,
    "explanation": "@WebSocketServer 公开 socket 服务器对象，使处理器能向 rooms 或所有客户端发送；单个 client 通过 @ConnectedSocket 获取。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets",
      "decorators"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "code-first GraphQL 中，字段类型类必须带什么 Nest 才能输出它？",
    "options": [
      "Swagger 的 @ApiProperty 元数据",
      "仅 TypeORM 的 @Entity 装饰器",
      "描述类型及其字段的 @ObjectType 和 @Field 等装饰器",
      "每个类对应一项 .graphql 文件条目"
    ],
    "correctIndex": 2,
    "explanation": "Code-first 从 GraphQL 装饰器和反射类型派生 SDL；entity 和 Swagger 装饰器属于其他层。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "decorators"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "provider 方法上的 @Timeout(5000) 做什么？",
    "options": [
      "应用启动时该方法在延迟 5 秒后运行一次",
      "该方法超过 5 秒就被取消",
      "该方法每 5 秒无限重复运行",
      "它给 HTTP 响应设置 5 秒超时"
    ],
    "correctIndex": 0,
    "explanation": "@Timeout 通过调度注册表安排一次性延迟执行；重复是 @Interval/@Cron，响应超时属于 interceptor 领域。",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Bull 集成中，@Processor 装饰的类起什么作用？",
    "options": [
      "为队列注册 cron 表达式",
      "序列化返回 HTTP 客户端的响应",
      "从命名队列消费 jobs，并在 workers 中异步处理它们",
      "把 HTTP 请求入队"
    ],
    "correctIndex": 2,
    "explanation": "Processors 是队列的 worker 侧：拾起命名 jobs，在请求周期之外运行处理器。",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "如何在单个 testing module 内断言 provider 是单例？",
    "options": [
      "用 module.get(token) 取两次，期望两个引用相同",
      "断言构造器在每个测试文件恰好运行一次",
      "调用 compile() 两次并比较 builders",
      "检查该 provider 类文件只被导入一次"
    ],
    "correctIndex": 0,
    "explanation": "在已编译的同一容器内，默认作用域的 provider 解析为同一实例，因此两次 get() 返回同一引用；重新编译会创建新容器。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "e2e spec 在 afterAll 中如何处理 app.close()？",
    "options": [
      "它可选项，因为 Jest 反正会杀掉进程",
      "它从文件系统删除 testing module",
      "它自动回滚测试数据库",
      "关闭应用，以免未关的服务器/句柄让 Jest 继续运行"
    ],
    "correctIndex": 3,
    "explanation": "关闭应用会释放 HTTP 服务器和生命周期资源，使测试进程能干净退出；数据库清理是独立关注点。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "nest info 在 Nest 项目中报告什么？",
    "options": [
      "当前数据库 schema",
      "适合 bug 报告的环境和依赖版本",
      "生成的 OpenAPI 路径",
      "所有已注册路由的列表"
    ],
    "correctIndex": 1,
    "explanation": "nest info 打印 runtime、OS 和包版本以便附在问题中；路由和 schema 来自其他工具。",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "controller 上的 @ApiBearerAuth() 在 OpenAPI 文档中表示什么？",
    "options": [
      "端点需要 bearer token，文档 UI 中以 Authorization scheme 显示",
      "Swagger UI 会自动为用户登录",
      "Nest 会自动在那些路由上验证 JWTs",
      "该 controller 只能通过 HTTPS 访问"
    ],
    "correctIndex": 0,
    "explanation": "@ApiBearerAuth 为使用方和 UI 记录安全 scheme；实际强制仍来自 AuthGuard 等 guards。",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "authentication"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "用 connectMicroservice() 创建的 hybrid 应用启用了什么？",
    "options": [
      "共享同一模块的两个独立进程",
      "把 HTTP 路由自动转换为消息模式",
      "不声明也能用的 WebSocket gateway",
      "一个 Nest 进程同时提供 HTTP 路由和 microservice 消息处理器"
    ],
    "correctIndex": 3,
    "explanation": "Hybrid 应用把 microservice 监听器附加到现有 HTTP 应用实例；transports 与模式仍与 HTTP 路由不同。",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices",
      "bootstrapping"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "ExecutionContext 上 getHandler() 与 getClass() 有何区别？",
    "options": [
      "每种传输中两者都返回同一对象",
      "getHandler() 返回正在执行的路由处理器方法，getClass() 返回 controller（或 gateway/resolver）类",
      "getClass() 返回拥有该 provider 的模块类",
      "getHandler() 返回服务器的 HTTP 处理器；getClass() 返回 DTO 类"
    ],
    "correctIndex": 1,
    "explanation": "增强器用 getHandler()/getClass() 读取放在方法或其类上的元数据；其他组合描述的是完全不同的产物。",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "decorators"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "全局过滤器相对路由专属的 @UseFilters 过滤器，绑定优先级应如何放？",
    "options": [
      "两者只能注册其一",
      "全局过滤器总是覆盖路由过滤器",
      "路由专属过滤器更具体，对该路由优先",
      "仅注册顺序决定，与作用域无关"
    ],
    "correctIndex": 2,
    "explanation": "具体者胜出：处理器/controller 上的 @UseFilters 在该路由先于全局过滤器应用，全局过滤器处理其余一切。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "为什么把相关的 providers、controllers 和 imports 打包进一个功能模块？",
    "options": [
      "它定义了带显式 exports 的内聚单元，其他模块只依赖其公共面",
      "模块仅为满足 CLI 生成器而存在",
      "模块分组让 Nest 可跳过依赖注册",
      "功能模块必须始终是全局的"
    ],
    "correctIndex": 0,
    "explanation": "功能模块封装其内部，只发布已导出的 providers，使跨模块依赖显式且可替换。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "DELETE 处理器上的 @HttpCode(204) 改变了什么？",
    "options": [
      "应用中所有 DELETE 处理器都返回 204",
      "响应体被强制包含字符串 204",
      "成功状态变为 204 No Content，而非该方法的 Nest 默认状态",
      "该处理器从路由中被移除"
    ],
    "correctIndex": 2,
    "explanation": "@HttpCode 覆盖默认状态（POST 为 201、大多其他为 200）；204 响应按 HTTP 语义不带响应体。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "inject 数组列出 tokens 时，useFactory 接收什么？",
    "options": [
      "不接收参数；工厂必须自己调用 module.get",
      "按列出顺序作为工厂参数的那些 tokens 的已解析值",
      "声明该 provider 的模块实例",
      "HTTP 请求和响应对象"
    ],
    "correctIndex": 1,
    "explanation": "inject 列表由容器解析，并按位置传给 useFactory，使工厂可组合其他 providers。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Nest 何时抛出 UnknownDependenciesException？",
    "options": [
      "同一类重复注册 provider 时",
      "HTTP 处理器返回 undefined 时",
      "全局过滤器捕获错误时",
      "构造器依赖在模块中没有可见的匹配 provider 时"
    ],
    "correctIndex": 3,
    "explanation": "启动时若必需参数类型/token 未被提供（直接或经 exports），解析失败；重复类和处理器行为无关。",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Nest 应用中为什么保持 controllers 薄、委托给 services？",
    "options": [
      "薄 controllers 使 DTO 验证变得不必要",
      "处理器专注于 HTTP 关注点，可复用且可测试的业务逻辑放在可注入的 services 中",
      "Services 会自动公开为路由",
      "Nest 中 controllers 不能调用其他 providers"
    ],
    "correctIndex": 1,
    "explanation": "委托把传输与用例分离，使 services 可被 gateways、resolvers 和测试复用，而无需 HTTP 管道。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "controllers"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "给 NestFactory.create 传自定义 ExpressAdapter 改变了什么？",
    "options": [
      "它强制应用使用 80 端口",
      "它用 Express 中间件替换 DI 容器",
      "它禁用处理器上的所有 Nest 装饰器",
      "Nest 通过该 adapter 实例运行于 Express，而非实例化默认 adapter"
    ],
    "correctIndex": 3,
    "explanation": "平台 adapter 抽象底层 HTTP 引擎（Express 或 Fastify）；替换它改变服务器实现，而非 DI 或路由语义。",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "哪个钩子适合释放数据库连接池？",
    "options": [
      "onModuleDestroy（以及终止信号期间的关闭钩子）",
      "onApplicationBootstrap，因为它在启动时最后运行",
      "onModuleInit，因为它按请求运行",
      "无钩子；连接池必须在处理器中手动关闭"
    ],
    "correctIndex": 0,
    "explanation": "销毁/关闭钩子在模块/上下文关闭时运行，那时应排空连接池并释放连接。",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "database"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "函数式中间件中 next() 做什么？",
    "options": [
      "立即解析路由处理器",
      "发送 204 响应",
      "把控制权交给下一个中间件或流水线阶段",
      "启动下一个 HTTP 请求"
    ],
    "correctIndex": 2,
    "explanation": "调用 next() 继续链；不调用又不结束响应会使请求停滞，处理器调用在流水线更晚阶段发生。",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "绑定到同一参数的多个 pipes 如何组合？",
    "options": [
      "按类名前字母顺序排序",
      "并行运行并合并结果",
      "仅执行数组中第一个 pipe",
      "作为链顺序运行，每个接收上一个 pipe 的输出"
    ],
    "correctIndex": 3,
    "explanation": "Pipe 链顺序变换值：每个 pipe 的输出成为下一个 pipe 的输入，后面的 pipe 看到的是已变换值而非原始参数。",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "缺少必需 roles 元数据时，guard 应怎么做？",
    "options": [
      "总是以 403 拒绝",
      "若路由有意不设保护，在认证检查后允许请求（返回 true）",
      "抛出 500 错误要求补元数据",
      "自动重定向登录页"
    ],
    "correctIndex": 1,
    "explanation": "没有 roles 元数据时 guard 除认证外无可强制，因此放行；需要保护的路由用元数据显式选择加入。",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "authorization"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "createParamDecorator 的工厂第二个参数接收什么？",
    "options": [
      "仅 HTTP 响应对象",
      "ConfigService 实例",
      "当前处理器调用的 ExecutionContext",
      "module providers 数组"
    ],
    "correctIndex": 2,
    "explanation": "工厂签名为 (data, ctx)，ctx 提供 switchToHttp/Rpc/Ws 以提取 req.user 等值。",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Nest 中可选路由参数如何声明？",
    "options": [
      "在路径中参数名后加 \"?\" 后缀，例如 :id?",
      "用通配符 * 段",
      "在路径中写 :id(optional)",
      "让处理器参数在 TypeScript 中可选"
    ],
    "correctIndex": 0,
    "explanation": "Nest/Express 语法用 ? 标记可选段，所以 /cats/:id? 同时匹配 /cats 和 /cats/5；TypeScript 可选性不改变路由模式。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Express 支撑的 Nest 应用中 @Session() 注入什么？",
    "options": [
      "仅 HTTP 响应 session cookie 字符串",
      "TypeORM 的数据库 session",
      "当前请求存储的 session 对象（已配置 session 中间件时）",
      "模块级 provider 实例"
    ],
    "correctIndex": 2,
    "explanation": "@Session() 读取 req.session，它仅在挂载 session 中间件（如 express-session）后存在；它不是数据库抽象。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "为什么把响应 DTOs 与 entities 分开定义？",
    "options": [
      "独立于存储细节，精确控制公开哪些字段及其形状",
      "响应 DTOs 会自动加密敏感字段",
      "分离使 TypeORM 可完全跳过序列化",
      "Nest 处理器根本不能返回 entities"
    ],
    "correctIndex": 0,
    "explanation": "响应 DTOs 把 API 契约与持久化解耦，内部列不会意外泄漏；字段过滤用映射/序列化完成，而非加密魔法。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "serialization"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "skipMissingProperties: true 使 ValidationPipe 做什么？",
    "options": [
      "仅禁用嵌套对象的 class-validator",
      "跳过整个请求体的验证",
      "把缺失属性当作 null 数据库值",
      "允许缺失（undefined）的 DTO 属性通过验证，从而支持部分载荷"
    ],
    "correctIndex": 3,
    "explanation": "启用 skipMissingProperties 后，undefined 字段不被验证，适合 PATCH 语义；存在但无效的值仍会失败。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "@SerializeOptions 的类型专属元数据何时有用？",
    "options": [
      "它为该端点启用缓存",
      "当端点必须把结果序列化为与其推断类型不同的特定 DTO 类时",
      "它把 DTO 转为数据库实体",
      "它把端点标记为已认证"
    ],
    "correctIndex": 1,
    "explanation": "@SerializeOptions({ type: SomeDto }) 告诉 ClassSerializerInterceptor 在该路由 plain-to-class 转换时实例化哪个类。",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "ArgumentsHost 给异常过滤器提供了请求之外的什么？",
    "options": [
      "平台专属对象的访问器（HTTP 的 getRequest/getResponse，RPC 的 getData/getContext）",
      "已注册 providers 列表",
      "已编译的 OpenAPI 文档",
      "最终 HTTP 响应的 Promise"
    ],
    "correctIndex": 0,
    "explanation": "ArgumentsHost 抽象传输细节，使同一过滤器 API 能跨 HTTP、RPC 和 WebSocket 上下文工作。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters",
      "execution-context"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "处理器完成后记录响应常用哪个 RxJS 操作符？",
    "options": [
      "响应流上的 debounce()",
      "请求头上的 filter()",
      "模块 providers 上的 scan()",
      "放在 next.handle() 返回的 Observable 上的 tap()"
    ],
    "correctIndex": 3,
    "explanation": "tap 观察每个发射（记录、计时）而不改变它；filter 或 scan 则会改变/控制流。",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "logging"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "TypeOrmModule.forFeature 注册了 forRoot 没有的什么？",
    "options": [
      "第二个数据库根连接",
      "列出 entities 的按模块 repository/entity providers，复用根连接",
      "镜像 entities 的 HTTP controllers",
      "每个功能自动迁移"
    ],
    "correctIndex": 1,
    "explanation": "forRoot 在根建立一次连接；forFeature 在每个功能模块内公开 entity repositories。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "TypeORM entity 上列默认值和生成值通常如何声明？",
    "options": [
      "通过 controller 的 @Query 默认值",
      "用以列命名的 ConfigService 键",
      "用 @PrimaryGeneratedColumn 定义 id、@Column({ default: ... }) 定义默认值等装饰器",
      "仅在 migrations 中写 SQL，从不在类上写"
    ],
    "correctIndex": 2,
    "explanation": "Entity 装饰器携带 TypeORM 用于 schema 与值生成的元数据；migrations 补充生产 schema 演进。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "prisma.$transaction([...]) 对一批写入保证什么？",
    "options": [
      "数组中所有操作一起提交或都不提交",
      "该批只在下一次请求时懒执行",
      "每个操作完成即独立提交",
      "操作无锁并行运行"
    ],
    "correctIndex": 0,
    "explanation": "数组形式把列出的操作放在单个事务内运行；交互式事务改用回调。",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "transactions"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "@Prop() 在 Mongoose schema 类上标记什么？",
    "options": [
      "由装饰器提取的 HTTP 请求属性",
      "注入 services 的 provider",
      "纳入生成的 Mongoose schema 的文档属性",
      "序列化时排除的字段"
    ],
    "correctIndex": 2,
    "explanation": "SchemaFactory 构建定义时，@Prop() 字段成为 schema 路径；HTTP 提取和 DI 使用不同装饰器。",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "何时编写自定义 repository 类比直接使用 Repository<T> 更可取？",
    "options": [
      "不写子类就不能注入 repositories",
      "entity 需要可复用的具名查询，否则要在多个 services 中重复",
      "自定义 repositories 会自动添加 HTTP 路由",
      "entity 没有数据库表时"
    ],
    "correctIndex": 1,
    "explanation": "专用 repository 把 entity 专属查询集中在领域 API 后；简单 CRUD 仍可直接注入 Repository。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "包含进程内副作用（邮件、缓存写入）的事务回滚时，这些副作用会怎样？",
    "options": [
      "回调内的副作用由 TypeORM 排队到提交才执行",
      "Nest 也会回滚邮件和缓存条目",
      "事务在提交后重试副作用",
      "它们不会被自动撤销；只有数据库写入回滚，因此副作用必须延迟/用 outbox"
    ],
    "correctIndex": 3,
    "explanation": "DB 事务只覆盖 DB 状态；外部效应需要事务 outbox 或提交后发布等模式。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "处理器如何用 CacheManager 显式使缓存键失效？",
    "options": [
      "给变更处理器加 @CacheInvalidate() 装饰器",
      "数据变化时调用 cacheManager.del(key)（或 reset 清全部键）",
      "TTL 会在任意 POST 时自动失效",
      "interceptor 删除处理器已变化的键"
    ],
    "correctIndex": 1,
    "explanation": "通过注入的 cache manager 显式删除是机制；Nest 不为任意变更提供魔法失效装饰器。",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "ConfigModule.forRoot 上的 isGlobal: true 改变什么？",
    "options": [
      ".env 文件变为可选",
      "所有配置值都通过 HTTP 公开暴露",
      "环境变量被加载两次",
      "ConfigService 无需每个模块都导入 ConfigModule 即可随处注入"
    ],
    "correctIndex": 3,
    "explanation": "全局配置模块把 ConfigService 注册到全应用范围；加载和公开语义不变。",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration",
      "modules"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "如何把 Nest 的 Logger 输出重定向到结构化（JSON）logger（如 pino/winston）？",
    "options": [
      "通过 useLogger 传入实现 LoggerService 接口的自定义 logger 实例",
      "路由处理器必须调用 process.stdout.write",
      "仅设置环境标志",
      "LoggingInterceptor 自动把所有日志转 JSON"
    ],
    "correctIndex": 0,
    "explanation": "任何满足 LoggerService（log/error/warn/debug/verbose）的对象都可在 bootstrap 时替换内置 logger。",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "bootstrapping"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "为什么只存储 refresh tokens 的哈希，而非 token 本身？",
    "options": [
      "哈希更短、省带宽",
      "Refresh tokens 技术上不能哈希",
      "这样数据库泄漏不会暴露可用的 refresh tokens，与密码哈希同理",
      "客户端刷新时自动比较哈希"
    ],
    "correctIndex": 2,
    "explanation": "存储哈希使服务器能验证提交的 token，而不在静止状态以可用形式保留 bearer 机密。",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Nest 请求中认证与授权的区别是什么？",
    "options": [
      "认证检查角色，授权检查密码",
      "授权在认证之前以中间件运行",
      "它们同义；guards 以相同方式处理两者",
      "认证确立用户身份；授权决定该身份可做什么"
    ],
    "correctIndex": 3,
    "explanation": "401 阶段的身份验证先于权限决定；路由可已认证却仍因未授权返回 403。",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "authentication"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Nest gateway 中 socket 客户端离开房间意味着什么？",
    "options": [
      "该 socket 被移到默认命名空间",
      "client.leave(room) 把该 socket 从房间移除，不再接收房间广播",
      "该客户端与服务器完全断开",
      "该房间对所有成员被删除"
    ],
    "correctIndex": 1,
    "explanation": "房间成员是按 socket 的订阅状态；离开仅影响该客户端，不会拆其连接或房间。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "这个 resolver 公开什么 GraphQL 操作？\n\n```\n@Resolver(() => Cat)\nexport class CatsResolver {\n  @Mutation(() => Cat)\n  createCat(@Args(\"input\") input: CreateCatInput) { return this.cats.create(input); }\n}\n```",
    "options": [
      "名为 cats、返回列表的 query",
      "REST POST /cats 端点",
      "接受 input 参数并返回 Cat 的 mutation createCat",
      "流式传输新 cats 的 subscription"
    ],
    "correctIndex": 2,
    "explanation": "@Mutation 使该字段在 schema 中成为写操作；queries 和 subscriptions 用各自装饰器，GraphQL resolvers 不是 HTTP 路由。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "这个注册下清理何时运行？\n\n```\n@Interval(5_000)\ncleanup() { this.cache.clear(); }\n```",
    "options": [
      "应用启动后每 5 秒",
      "每 5 分钟",
      "仅 HTTP 请求在途时",
      "启动 5 秒后一次，此后再不运行"
    ],
    "correctIndex": 0,
    "explanation": "@Interval 在 provider 生命周期内按给定的毫秒周期重复运行该方法。",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "这个 processor 处理邮件 job 时会发生什么？\n\n```\n@Processor(\"mail\")\nexport class MailProcessor {\n  @Process(\"welcome\")\n  handleWelcome(job: Job<{ to: string }>) { return this.mailer.sendWelcome(job.data.to); }\n}\n```",
    "options": [
      "邮件在 queue.add 内同步发送",
      "HTTP 响应发给 job 生产者",
      "以 job 载荷的 to 地址调用 sendWelcome，在 worker 中异步运行",
      "该 job 被调度为 cron 任务"
    ],
    "correctIndex": 2,
    "explanation": "@Process 把处理器绑定到 mail 队列的 welcome job 名；处理在 worker 中进行，与生产者的请求解耦。",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "这个断言验证什么？\n\n```\nconst module = await Test.createTestingModule({ providers: [CatsService] }).compile();\nconst service = module.get<CatsService>(CatsService);\nexpect(service).toBeDefined();\n```",
    "options": [
      "测试容器成功构建了 CatsService",
      "CatsService 构造器运行了零次",
      "module.get 默认返回 mock",
      "compile() 注册了 HTTP 服务器"
    ],
    "correctIndex": 0,
    "explanation": "compile() 实例化 provider 图，get() 取回已解析的 service 实例供断言。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "这个 spec 对 POST /cats 断言什么？\n\n```\nawait request(app.getHttpServer()).post(\"/cats\").send({ name: \"Tom\" }).expect(201);\n```",
    "options": [
      "supertest 在 3000 端口启动第二个服务器",
      "响应体等于字符串 Tom",
      "因 POST 在测试中不安全，请求被拒绝",
      "创建 cat 返回 HTTP 201 Created"
    ],
    "correctIndex": 3,
    "explanation": "expect(201) 断言 Nest 的 POST 默认成功状态；实际服务器来自 app.getHttpServer()。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "哪个命令生成这个 service 及其 spec 文件？\n\n```\n// nest g service cats\ncats.service.ts\ncats.service.spec.ts\n```",
    "options": [
      "nest start --service cats",
      "nest generate service cats（nest g service cats）",
      "nest new service cats",
      "nest build cats"
    ],
    "correctIndex": 1,
    "explanation": "generate schematic 默认创建 service 及其 spec；new/start/build 执行不同的项目级动作。",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "testing"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "这个 builder 在文档中配置了什么？\n\n```\nnew DocumentBuilder().setTitle(\"Cats API\").setVersion(\"1.0\").addBearerAuth().build()\n```",
    "options": [
      "生成 OpenAPI 文档的标题、版本和 bearer-auth 安全 scheme",
      "所有路由的运行时 JWT 验证",
      "名为 Cats API 的数据库连接",
      "HTTP 服务器端口和主机"
    ],
    "correctIndex": 0,
    "explanation": "DocumentBuilder 组装供 SwaggerModule.createDocument 使用的元数据；强制仍在 guards 中。",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "authentication"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "载荷为 [5, 5] 时这个处理器返回什么？\n\n```\n@MessagePattern({ cmd: \"sum\" })\nsum(data: number[]): number { return data.reduce((acc, x) => acc + x, 0); }\n```",
    "options": [
      "数组 [5, 5] 不变",
      "向每个客户端广播的事件",
      "空响应体的 200",
      "10，返回给发送 sum 命令的客户端"
    ],
    "correctIndex": 3,
    "explanation": "消息模式处理器以计算值回复调用方；对象模式按消息的 cmd 属性匹配。",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "这个 interceptor 从上下文读取什么？\n\n```\nconst handler = context.getHandler();\nconst cls = context.getClass();\n```",
    "options": [
      "处理器使用的 DTO 类",
      "controller 方法函数及其所属 controller 类",
      "请求和响应对象",
      "模块中注册的 provider tokens"
    ],
    "correctIndex": 1,
    "explanation": "getHandler()/getClass() 公开供元数据查找的反射目标，不同于 switchToHttp() 获得的传输对象。",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "interceptors"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "这个过滤器在哪里对每条路由生效？\n\n```\n@Module({\n  providers: [{ provide: APP_FILTER, useClass: AllExceptionsFilter }],\n})\nexport class AppModule {}\n```",
    "options": [
      "仅在 AppModule 自有 controllers 中",
      "仅作为可注入的 provider",
      "全局地，因为 APP_FILTER 把它注册为全应用过滤器",
      "仅 bootstrap 期间，运行时从不"
    ],
    "correctIndex": 2,
    "explanation": "APP_FILTER token 通过 DI 注册把该类绑为全局增强器，不同于普通 provider 条目。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "这个配置下 OrdersService 能注入哪些 providers？\n\n```\n@Module({ imports: [PaymentsModule], providers: [OrdersService] })\n// PaymentsModule exports: [PaymentsService]\n```",
    "options": [
      "PaymentsService，因为它由导入的 PaymentsModule 导出",
      "PaymentsModule 的 controllers",
      "什么都不能，因为 imports 只加载路由",
      "PaymentsModule 内声明的每个 provider，无论是否导出"
    ],
    "correctIndex": 0,
    "explanation": "被导入模块恰好把其已导出的 providers 贡献到使用方的注入作用域。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "dependency-injection"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "这个 POST 默认返回什么状态和响应体？\n\n```\n@Post(\"cats\")\ncreate(@Body() dto: CreateCatDto) { return dto; }\n```",
    "options": [
      "每个字段都是字符串时才不是 400",
      "200 OK 空响应体",
      "201 Created，返回的 DTO 作 JSON 响应体",
      "204 No Content，DTO 被丢弃"
    ],
    "correctIndex": 2,
    "explanation": "Nest 默认 POST 处理器为 201，并序列化返回值（除非 @HttpCode/@Res 改变行为）。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "这个工厂向 TOKEN token 的使用方注入什么值？\n\n```\n{ provide: TOKEN, useFactory: () => ({ url: \"db://local\" }), inject: [] }\n```",
    "options": [
      "无参数实例化的类 TOKEN",
      "调用工厂构建的新对象 { url: \"db://local\" }",
      "字符串 \"TOKEN\" 本身",
      "undefined，因为 useFactory 需要类"
    ],
    "correctIndex": 1,
    "explanation": "useFactory 的返回值成为 provider 实例；inject 列出的依赖 tokens 作为参数传入。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "这里向 repo 注入什么？\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@Inject(\"CAT_REPO\") private repo: CatRepository) {}\n}\n```",
    "options": [
      "module 类 CatsModule",
      "名称含 CAT_REPO 的任意类",
      "绕开容器用 new 创建的新 CatRepository",
      "模块中在 \"CAT_REPO\" token 下注册的 provider"
    ],
    "correctIndex": 3,
    "explanation": "@Inject(token) 按 token 解析，这正是消费自定义/字符串/symbol providers 的方式。",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "price 为 100 时这个 service 方法返回什么？\n\n```\n@Injectable()\nexport class PricingService {\n  withDiscount(price: number) { return price * 0.9; }\n}\n```",
    "options": [
      "字符串 \"90.0\"",
      "90",
      "100，因为 services 不能变换值",
      "永不解析的 Promise<90>"
    ],
    "correctIndex": 1,
    "explanation": "该方法同步相乘并返回数字 90。",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "listen 之前这一行做什么？\n\n```\nconst app = await NestFactory.create(AppModule);\napp.enableCors();\nawait app.listen(3000);\n```",
    "options": [
      "仅在构建时编译 CORS 类型",
      "启动带 CORS 传输的 microservice",
      "副作用注册全局 pipe",
      "在 HTTP adapter 上启用 CORS 处理，然后在 3000 端口开始监听"
    ],
    "correctIndex": 3,
    "explanation": "enableCors 在服务器开始接受请求前于 adapter 上配置响应 CORS 头/中间件。",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "代码/测试中通过 app.close() 关闭此应用时运行什么？\n\n```\nclass DbService implements OnModuleDestroy, OnApplicationShutdown {\n  onModuleDestroy() { console.log(\"destroy\"); }\n  onApplicationShutdown() { console.log(\"shutdown\"); }\n}\n```",
    "options": [
      "上下文拆除时先 onModuleDestroy，然后 onApplicationShutdown",
      "都不运行，因为 close() 跳过生命周期",
      "两钩子按逆字母顺序运行",
      "仅 onApplicationShutdown，每文件一次"
    ],
    "correctIndex": 0,
    "explanation": "关闭按生命周期顺序触发关闭序列，使 providers 能确定性地释放资源。",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "bootstrapping"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "哪些请求会经这个中间件记录？\n\n```\nconsumer.apply(LoggerMiddleware).forRoutes({ path: \"cats\", method: RequestMethod.GET });\n```",
    "options": [
      "匹配 LoggerMiddleware 类名的请求",
      "每个 controller 上的所有方法",
      "仅 cats 路由的 GET 请求",
      "仅 POST /cats，因为日志面向写入"
    ],
    "correctIndex": 2,
    "explanation": "forRoutes 把应用收窄到 configure() 中注册的指定路径+方法组合。",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "GET /items/abc 时这个处理器接收什么？\n\n```\n@Get(\":id\")\nfindOne(@Param(\"id\", ParseIntPipe) id: number) { return id; }\n```",
    "options": [
      "传给处理器的 NaN",
      "原样字符串 \"abc\"",
      "兜底整数 0",
      "400 Bad Request；处理器从不运行"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe 在处理器执行前对非数值输入抛出 BadRequestException。",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "谁能到达这个处理器？\n\n```\n@UseGuards(JwtAuthGuard, RolesGuard)\n@Roles(\"admin\")\n@Get(\"stats\")\nstats() { return \"stats\"; }\n```",
    "options": [
      "任何仅通过 RolesGuard 的人，因为顺序无关",
      "仅已认证 admins：JWT guard 认证，roles guard 检查元数据",
      "无人，因为两个 guards 不能组合",
      "任何已认证用户，因为 JwtAuthGuard 返回 true"
    ],
    "correctIndex": 1,
    "explanation": "Guards 按顺序组合：认证填充 req.user，然后 roles guard 将 Reflector 元数据与其比较。",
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
    "question": "携带有效 token（载荷 sub 为 31）请求 GET /users/9 时，userId 得到什么值？\n\n```\nconst CurrentUserId = createParamDecorator((_d, ctx) => ctx.switchToHttp().getRequest().user?.sub);\n@Get(\":id\")\nshow(@Param(\"id\") _id: string, @CurrentUserId() userId: number) { return userId; }\n```",
    "options": [
      "整个 user 对象",
      "\"9\"，来自路由参数",
      "31，来自已认证用户 token 载荷中存于 req.user 的值",
      "undefined，因为 sub 不在请求上"
    ],
    "correctIndex": 2,
    "explanation": "装饰器读取 auth 策略放到 req.user 的 req.user.sub，与 :id 路由参数无关。",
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
    "question": "GET /cats 时哪个处理器运行？\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get(\":id\")\n  byId() { return \"byId\"; }\n  @Get()\n  all() { return \"all\"; }\n}\n```",
    "options": [
      "all()，因为 GET /cats 没有供 :id 匹配的 id 段",
      "id 为 undefined 的 byId()",
      "两处理器都运行且响应合并",
      "都不运行；Nest 启动时抛出歧义路由错误"
    ],
    "correctIndex": 0,
    "explanation": "参数化路由要求一段，因此裸集合路由匹配 GET /cats。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "?q=shoes&page=2 时这个处理器返回什么？\n\n```\n@Get(\"search\")\nsearch(@Query() query: { q?: string; page?: string }) { return query.q; }\n```",
    "options": [
      "undefined，因为 @Query 读请求体",
      "page 字段的数字 2",
      "\"shoes\"",
      "完整 query 对象 { q: \"shoes\", page: \"2\" }"
    ],
    "correctIndex": 2,
    "explanation": "无键的 @Query() 返回整个已解析 query map，.q 选出搜索词字符串。",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "全局 ValidationPipe 下，这个 DTO 拒绝哪个载荷？\n\n```\nclass CreateUserDto {\n  @IsString() name: string;\n  @IsEmail() email: string;\n}\n// POST { \"name\": \"Ann\", \"email\": \"not-an-email\" }\n```",
    "options": [
      "email 未通过 @IsEmail()，请求以 400 失败",
      "ValidationPipe 用 @Type 自动转换 email",
      "处理器运行，email 被强制为合法地址",
      "只存 name，email 被静默丢弃"
    ],
    "correctIndex": 0,
    "explanation": "class-validator 检查每个已装饰属性；@IsEmail() 失败在处理器前产生 BadRequestException。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "```\nwhitelist: true 时，DTO 只声明 name，handler 对 { \"name\": \"Ann\", \"isAdmin\": true } 收到什么？\nclass Dto { @IsString() name: string; }\n```",
    "options": [
      "原样 { name: \"Ann\", isAdmin: true }",
      "存在未知字段而 400",
      "undefined，因为载荷完全被丢弃",
      "{ name: \"Ann\" }——isAdmin 在处理器前被剥离"
    ],
    "correctIndex": 3,
    "explanation": "whitelist 移除未声明属性；要拒绝它们需 forbidNonWhitelisted: true。",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "全局应用 ClassSerializerInterceptor 时，这个端点返回什么 JSON？\n\n```\n@Get(\"me\")\nme() {\n  const dto = new UserDto(); dto.name = \"Ann\"; dto.password = \"secret\"; return dto;\n}\n// @Exclude() on password, @Expose() on name\n```",
    "options": [
      "字符串形式的 {\"name\":\"Ann\",\"password\":\"secret\"}",
      "{ \"name\": \"Ann\" }",
      "空对象，因为 DTO 是类实例",
      "{ \"name\": \"Ann\", \"password\": \"secret\" }"
    ],
    "correctIndex": 1,
    "explanation": "interceptor 经 class-transformer 序列化，因此被排除字段即便存在于实例也不会到达线上传输。",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "这个过滤器处理 BadRequestException 时客户端收到什么状态？\n\n```\n@Catch(BadRequestException)\nfilter() { const res = ...; res.status(400).json({ error: \"bad\" }); }\n```",
    "options": [
      "400，响应体 { \"error\": \"bad\" }",
      "500，因为 BadRequestException 绕过过滤器",
      "Nest 默认 400 响应体，因为过滤器不能覆盖它",
      "200，因为过滤器总是成功"
    ],
    "correctIndex": 0,
    "explanation": "匹配的过滤器完全控制其捕获异常的状态和响应体。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "这个 interceptor 给处理器周围流程加了什么？\n\n```\nintercept(ctx, next) {\n  console.log(\"before\");\n  return next.handle().pipe(tap(() => console.log(\"after\")));\n}\n```",
    "options": [
      "仅模块初始化期间记录",
      "阻止处理器运行",
      "用日志行替换处理器返回值",
      "处理器运行前以及发出值后记录"
    ],
    "correctIndex": 3,
    "explanation": "next.handle() 调用链其余部分；其前代码在处理器前运行，tap 观察处理器后的发射。",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "CatsService 中哪个 token 解析这个 repository？\n\n```\n@Module({ imports: [TypeOrmModule.forFeature([Cat])] })\n// constructor in CatsService:\nconstructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n```",
    "options": [
      "根连接的 DataSource token",
      "forFeature 为 Cat entity 注册的 repository provider",
      "名为 CatService 本身的 provider",
      "全局 CACHE_MANAGER token"
    ],
    "correctIndex": 1,
    "explanation": "forFeature 注册 @InjectRepository(Cat) 解析的 token；根连接 DataSource 是不同的注入。",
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
    "question": "这个 querybuilder 调用产生什么？\n\n```\nawait this.repo.createQueryBuilder(\"cat\")\n  .where(\"cat.active = :active\", { active: true })\n  .getMany();\n```",
    "options": [
      "列出 cats 的原始 HTTP 响应",
      "单个 Cat 或 null",
      "active 为 true 的所有 Cat entities（数组）",
      "匹配行数"
    ],
    "correctIndex": 2,
    "explanation": "getMany() 执行构建的 SELECT，解析为符合绑定参数的 entities 数组。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "没有用户匹配时这个调用返回什么？\n\n```\nconst user = await this.prisma.user.findUnique({ where: { id: 999 } });\n```",
    "options": [
      "null",
      "undefined，因为 Prisma 从不返回 null",
      "空对象 {}",
      "自动抛出的 NotFoundException"
    ],
    "correctIndex": 0,
    "explanation": "findUnique 在有记录时解析为该记录，不存在时为 null；缺失记录要抛错需显式处理（或用 findUniqueOrThrow）。",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "这个 service 方法对注入的 model 做了什么？\n\n```\nasync read(id: string) { return this.catModel.findById(id).lean().exec(); }\n```",
    "options": [
      "创建新的 Mongoose 连接",
      "用 CatSchema 验证 HTTP 请求",
      "按 _id 取一个 Cat 文档为普通 JavaScript 对象",
      "删除该 id 的 Cat 文档"
    ],
    "correctIndex": 2,
    "explanation": "findById 查询集合，lean() 返回普通对象而非 Mongoose 文档，exec() 执行查询。",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "等待这个 repository 方法时发生什么？\n\n```\nasync remove(id: number) { return this.repo.delete(id); }\n```",
    "options": [
      "表被删除",
      "该 primary key 的行被删除，返回带受影响计数的 DeleteResult",
      "entity 被软删除，find() 仍能返回它",
      "动态注册 HTTP DELETE 路由"
    ],
    "correctIndex": 1,
    "explanation": "repo.delete(id) 按 primary key 发 DELETE 并解析为 DeleteResult；软删除改用 softDelete()。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "这个事务第二条语句失败时最终状态如何？\n\n```\nawait manager.transaction(async (m) => {\n  await m.insert(Payment, payment);\n  await m.insert(Order, orderWithBadFk);\n});\n```",
    "options": [
      "Payment 提交，order 独立失败",
      "仅 order 自动重试",
      "事务提交 payment 并记录警告",
      "两次 insert 都不持久化：payment 与 order 一起回滚"
    ],
    "correctIndex": 3,
    "explanation": "回调内抛错会中止并回滚整个工作单元，包括先前的 payment insert。",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "这段处理器代码在每个请求上做了什么？\n\n```\nconst cached = await this.cache.get<number>(\"answer\");\nif (cached !== undefined) return cached;\nconst value = computeExpensive();\nawait this.cache.set(\"answer\", value, 60_000);\nreturn value;\n```",
    "options": [
      "每个请求后使 answer 键失效",
      "先查后算的缓存：提供已存值，否则计算、存 60 秒并返回",
      "无视缓存状态强制每次计算",
      "注册全局 CacheInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "手动使用 cache-manager 实现了 read-through 行为，这里 TTL 参数以毫秒计。",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "环境中存在 DATABASE_URL 时这个返回什么？\nthis.config.get<string>(\"DATABASE_URL\")",
    "options": [
      "由该 URL 构建的 TypeORM DataSource",
      "永久 undefined，因为 ConfigService 只读默认值",
      "整个 process.env 对象",
      "已加载配置来源中的 DATABASE_URL 字符串"
    ],
    "correctIndex": 3,
    "explanation": "ConfigService.get(key) 跨 env 文件和 load 工厂返回该键的值；连接对象由模块从这些值构建。",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "哪一行以 error 级别写入？\n\n```\nprivate readonly logger = new Logger(UsersService.name);\nthis.logger.error(\"failed to save user\");\n```",
    "options": [
      "this.logger.error(\"failed to save user\")",
      "new Logger(UsersService.name)，因为构造器会记录",
      "处理器打印的 Logger 结果对象",
      "无此行；Nest 的 Logger 没有 error 方法"
    ],
    "correctIndex": 0,
    "explanation": "Logger 提供与级别对应的 log/warn/error/debug/verbose 方法；构造器仅绑定上下文。",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "经 local guard 通过 POST /login 提交错误密码时发生什么？\n\n```\n@UseGuards(AuthGuard(\"local\"))\n@Post(\"login\")\nlogin(@Request() req) { return req.user; }\n```",
    "options": [
      "500，因为 Passport 抛出非 HTTP 错误",
      "处理器运行，必须自行比较密码",
      "401 Unauthorized；处理器从不运行，req.user 未设置",
      "200 且 req.user 为 undefined"
    ],
    "correctIndex": 2,
    "explanation": "本地认证失败在 controller 前以 401 短路，凭据比较留在策略的 validate 内。",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "哪个用户可调用此路由？\n\n```\n@UseGuards(RolesGuard)\n@Roles(\"editor\", \"admin\")\n@Patch(\"articles/:id\")\nupdate() { return \"ok\"; }\n```",
    "options": [
      "带 editor 头的未认证用户",
      "任何已认证用户，因为 RolesGuard 只检查登录",
      "仅 admins，因为最后一个角色胜出",
      "已认证 editor 或 admin（假设角色元数据匹配）"
    ],
    "correctIndex": 3,
    "explanation": "RolesGuard 把 req.user.roles 与 @Roles 元数据列表比较；editors 和 admins 都通过，其他人得 403。",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "这个广播做了什么？\n\n```\n@SubscribeMessage(\"announce\")\nhandleAnnounce(@MessageBody() msg: string) {\n  this.server.emit(\"announcement\", msg);\n}\n```",
    "options": [
      "仅发送者收到自己消息的回送",
      "每个已连接客户端都收到带 msg 的 announcement 事件",
      "其他命名空间的客户端也收到",
      "向所有客户端返回 HTTP 响应"
    ],
    "correctIndex": 1,
    "explanation": "this.server.emit 针对（默认）命名空间所有 sockets；单 socket 投递应用 client.emit。",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "ownerId 为 7 的 Cat，这个字段 resolver 返回什么？\n\n```\n@ResolveField(() => User, { nullable: true })\nasync owner(@Parent() cat: Cat) { return this.users.findById(cat.ownerId); }\n```",
    "options": [
      "所有 users 的列表",
      "HTTP 请求的当前用户",
      "由 cat.ownerId 解析的 User，不存在时为 null（nullable: true）",
      "Cat 对象本身"
    ],
    "correctIndex": 2,
    "explanation": "@ResolveField 在 Cat 类型上定义 owner 字段，接收父 Cat 并返回其关联 User。",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "这个每隔多久运行？\n\n```\n@Cron(\"*/15 * * * * *\")\nreport() { this.sendReport(); }\n```",
    "options": [
      "每 15 秒",
      "每天 15:00 一次",
      "每 15 分钟",
      "每小时第 15 秒"
    ],
    "correctIndex": 0,
    "explanation": "秒字段为 */15 的六段 cron 表达式每十五秒触发一次。",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "调用后，summarizer 何时运行？\n\n```\nawait this.summaryQueue.add(\"daily\", { date: \"2026-12-10\" });\n```",
    "options": [
      "在调用 add 的 HTTP 请求内立即运行",
      "在队列模块下一次 cron  tick 时",
      "异步地，当 summary 队列的 worker 处理 daily job 时",
      "仅应用重启后"
    ],
    "correctIndex": 2,
    "explanation": "queue.add 只入队；已注册的 processor 在独立于生产者的 worker 进程/线程池中执行 job。",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "这个 mock 使 UsersService.create 返回什么？\n\n```\nconst repo = { save: jest.fn().mockResolvedValue({ id: 1, name: \"Ann\" }) };\n// injected into UsersService during compile()\nawait service.create({ name: \"Ann\" });\n```",
    "options": [
      "{ id: 1, name: \"Ann\" }，来自 mock 的 save（假设 create 委托给 repo.save）",
      "undefined，因为 mocks 默认返回 undefined",
      "201 HTTP 响应对象",
      "真实数据库行的引用"
    ],
    "correctIndex": 0,
    "explanation": "mockResolvedValue 使 stubbed save 解析为给定 entity，service 返回其 repository 产生的值。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "services"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "这个断言检查响应体的什么？\n\n```\nconst res = await request(app.getHttpServer()).get(\"/cats\").expect(200);\nexpect(Array.isArray(res.body)).toBe(true);\n```",
    "options": [
      "数据库中没有 cats",
      "该路由已在 OpenAPI 注册",
      "CatsService 已实例化",
      "GET /cats 返回 JSON 数组"
    ],
    "correctIndex": 3,
    "explanation": "supertest 捕获解析后的响应体，Jest 期望在已断言的 200 状态之外验证其形状。",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "运行这个后，文件变化时发生什么？\n\n```\n// package.json start:dev -> nest start --watch\n```",
    "options": [
      "仅运行 TypeScript 类型检查，不重启",
      "源文件变化时应用自动重构建并重启",
      "应用编译一次，首次变化即退出",
      "不重编译地重新生成 OpenAPI 文档"
    ],
    "correctIndex": 1,
    "explanation": "--watch 使用 builder 的 watch 模式在开发期间重编译并重启应用。",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "bootstrapping"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "这个配置后 Swagger UI 在哪里提供服务？\n\n```\nconst document = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle(\"API\").build());\nSwaggerModule.setup(\"docs\", app, document);\n```",
    "options": [
      "在应用服务器的 /docs 处",
      "仅在生成的 openapi.json 文件内",
      "在独立的文档服务器端口上",
      "永久位于 /swagger-ui，与第一个参数无关"
    ],
    "correctIndex": 0,
    "explanation": "setup 的第一个参数是 UI 和文档端点的挂载路径。",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "这个 client 调用返回什么？\n\n```\nconst result$ = this.mathClient.send<number>(\"sum\", [1, 2, 3]);\n```",
    "options": [
      "ClientProxy 实例本身",
      "无需订阅即解析的 Promise",
      "void，因为 send 是 fire-and-forget",
      "订阅时（或用 lastValueFrom(result$) 转换时）发出处理器回复（6）的 Observable"
    ],
    "correctIndex": 3,
    "explanation": "ClientProxy.send 把请求-响应交换包装为 Observable；emit 用于事件，proxy 实例是发送方而非结果。",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "RPC guard 中这段代码取得什么？\n\n```\nconst data = context.switchToRpc().getData();\n```",
    "options": [
      "HTTP 请求 query 字符串",
      "microservice client 传来的消息载荷",
      "WebSocket 客户端 socket",
      "路由处理器函数"
    ],
    "correctIndex": 1,
    "explanation": "switchToRpc 公开 RPC 专属访问器；getData() 返回发送给处理器的消息数据。",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "microservices"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "注册这个 APP_FILTER provider 后，没有专属过滤器的未处理异常如何表现？\nproviders: [{ provide: APP_FILTER, useClass: AllExceptionsFilter }]",
    "options": [
      "仅捕获 AppModule controllers 中的异常",
      "Nest 把它们作为未捕获异常抛给进程",
      "每条路由都由 AllExceptionsFilter 处理，替换 Nest 默认响应形状",
      "它们绕过所有过滤器，因为 APP_FILTER 只是 provider"
    ],
    "correctIndex": 2,
    "explanation": "APP_FILTER 通过 DI 全局绑定该过滤器，使其参与所有路由的异常处理。",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  }
];
