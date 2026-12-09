// NestJS questions (zh), from the standalone question bank.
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
    "question": "这段代码注册了什么？\\n@Module({\\n  controllers: [AppController],\\n  providers: [AppService]\\n})\\nexport class AppModule {}",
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
    "question": "findOne 处理哪个 HTTP 请求？\\n@Controller(\"cats\")\\nexport class CatsController {\\n  @Get(\":id\")\\n  findOne() { return \"one\"; }\\n}",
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
    "question": "GET /files/any/path 会发生什么？\\n@Controller(\"files\")\\nexport class FilesController {\\n  @Get(\"*\")\\n  wildcard() { return \"fallback\"; }\\n}",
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
    "question": "该模块中的其他 providers 可以注入什么？\\n@Module({\\n  providers: [{ provide: \"CONFIG\", useValue: { debug: true } }]\\n})\\nexport class AppModule {}",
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
    "question": "该 service 要能构建，必须满足什么条件？\\n@Injectable()\\nexport class CatsService {\\n  constructor(private readonly repo: CatRepository) {}\\n}",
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
    "question": "controller 对注入的 CalcService 调用 add(2, 3) 时收到什么？\\n@Injectable()\\nexport class CalcService {\\n  add(a: number, b: number) { return a + b; }\\n}",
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
    "question": "这段 bootstrap 代码的效果是什么？\\nasync function bootstrap() {\\n  const app = await NestFactory.create(AppModule);\\n  await app.listen(3000);\\n}\\nbootstrap();",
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
    "question": "该 service 何时记录 ready？\\n@Injectable()\\nexport class CacheService implements OnModuleInit {\\n  onModuleInit() { console.log(\"ready\"); }\\n}",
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
    "question": "该中间件应用于路由时会发生什么？\\nexport function logger(req: Request, res: Response, next: NextFunction) {\\n  console.log(req.method);\\n  next();\\n}",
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
    "question": "GET /items/42 时返回什么？\\n@Get(\":id\")\\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\\n  return typeof id;\\n}",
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
    "question": "受该 guard 保护的请求会怎样？\\n@Injectable()\\nexport class AuthGuard implements CanActivate {\\n  canActivate() { return false; }\\n}",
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
    "question": "@User() 向处理器提供了什么？\\nexport const User = createParamDecorator(\\n  (_data: unknown, ctx: ExecutionContext) => {\\n    const req = ctx.switchToHttp().getRequest();\\n    return req.user;\\n  }\\n);",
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
    "question": "请求带有 Host: example.com 时，read 返回什么？\\n@Get(\"headers\")\\nread(@Headers(\"host\") host: string) {\\n  return host;\\n}",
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
    "question": "全局 ValidationPipe 生效时，email 无效会怎样？\\nexport class CreateUserDto {\\n  @IsEmail()\\n  email: string;\\n}",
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
    "question": "该 pipe 选项有什么作用？\\napp.useGlobalPipes(new ValidationPipe({ whitelist: true }));",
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
    "question": "启用 ClassSerializerInterceptor 时，什么会被序列化？\\nexport class UserDto {\\n  @Exclude()\\n  password: string;\\n  @Expose()\\n  name: string;\\n}",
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
    "question": "Nest 默认发送什么状态码？\\n@Get()\\nfind() {\\n  throw new NotFoundException(\"missing\");\\n}",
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
    "question": "该拦截器对响应的效应是什么？\\nexport class TimingInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    return next.handle().pipe(tap((v) => v));\\n  }\\n}",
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
    "question": "该模块配置做了什么？\\n@Module({\\n  imports: [TypeOrmModule.forRoot({ type: \"sqlite\", database: \"db.sqlite\", autoLoadEntities: true })]\\n})\\nexport class AppModule {}",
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
    "question": "该构造函数能解析需要哪种 provider 注册？\\n@Injectable()\\nexport class UserService {\\n  constructor(@InjectRepository(User) private repo: Repository<User>) {}\\n}",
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
    "question": "该 service 在启动时做了什么？\\n@Injectable()\\nexport class PrismaService extends PrismaClient implements OnModuleInit {\\n  async onModuleInit() { await this.$connect(); }\\n}",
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
    "question": "注入的 model 允许该 service 做什么？\\nconstructor(@InjectModel(Cat.name) private model: Model<Cat>) {}",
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
    "question": "user 最可能的的类型是什么？\\nconst user = await this.repo.findOne({ where: { id: 1 } });",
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
    "question": "如果第二次 save 抛出异常会怎样？\\nawait this.dataSource.manager.transaction(async (manager) => {\\n  await manager.save(a);\\n  await manager.save(b);\\n});",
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
    "question": "键缺失时 value 包含什么？\\nconst value = await this.cacheManager.get(\"key\");",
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
    "question": "ConfigService 通常从哪里读取 PORT？\\nconstructor(private config: ConfigService) {}\\ngetPort() { return this.config.get<string>(\"PORT\"); }",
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
    "question": "默认日志输出包含什么？\\nprivate readonly logger = new Logger(CatsService.name);\\nthis.logger.log(\"created\");",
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
    "question": "在 Passport JWT strategy 中，返回的对象被放在哪里？\\nasync validate(payload: any) {\\n  return { userId: payload.sub, username: payload.username };\\n}",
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
    "question": "此处返回 true 意味着什么？\\nconst roles = this.reflector.get<string[]>(\"roles\", context.getHandler());\\nif (!roles) return true;",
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
    "question": "客户端发送 chat 消息 hello 时会发生什么？\\n@SubscribeMessage(\"chat\")\\nhandleMessage(@MessageBody() data: string) {\\n  return data;\\n}",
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
    "question": "这个 resolver 定义了什么？\\n@Resolver(() => Cat)\\nexport class CatsResolver {\\n  @Query(() => [Cat])\\n  cats() { return []; }\\n}",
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
    "question": "handleCron 多久运行一次？\\n@Cron(\"0 * * * *\")\\nhandleCron() {\\n  console.log(\"tick\");\\n}",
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
    "question": "这次调用做了什么？\\nawait this.emailQueue.add(\"welcome\", { userId: 42 });",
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
    "question": "module.get(CalcService) 返回什么？\\nconst module = await Test.createTestingModule({ providers: [CalcService] }).compile();\\nconst service = module.get(CalcService);",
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
    "question": "这个端到端测试做了什么？\\nconst res = await request(app.getHttpServer())\\n  .get(\"/cats\")\\n  .expect(200);",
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
    "question": "哪个 CLI 命令创建了这个空模块类？\\n// nest g module users\\n@Module({})\\nexport class UsersModule {}",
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
    "question": "生成的文档在哪里提供服务？\\nconst document = SwaggerModule.createDocument(app, config);\\nSwaggerModule.setup(\"api\", app, document);",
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
    "question": "这个微服务处理器做了什么？\\n@MessagePattern(\"sum\")\\nsum(@Payload() data: number[]) {\\n  return data.reduce((a, b) => a + b, 0);\\n}",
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
    "question": "这段代码在 HTTP guard 中获取什么？\\nconst http = context.switchToHttp();\\nconst req = http.getRequest();",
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
    "question": "这行 bootstrap 代码的效果是什么？\\napp.useGlobalFilters(new AllExceptionsFilter());",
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
    "question": "这个 forRoot 方法的用途是什么？\\nstatic forRoot(options: Options): DynamicModule {\\n  return { module: LibModule, providers: [{ provide: OPTIONS, useValue: options }], exports: [OPTIONS] };\\n}",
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
    "question": "POST 请求体 name 为 Ana 时，create 返回什么？\\n@Post()\\ncreate(@Body() dto: CreateUserDto) {\\n  return dto;\\n}",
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
    "question": "transform: true 启用了什么？\\napp.useGlobalPipes(new ValidationPipe({ transform: true }));",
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
    "question": "AuthGuard 何时针对 GET /me 运行？\\n@UseGuards(AuthGuard)\\n@Get(\"me\")\\nme() { return \"ok\"; }",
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
    "question": "没有 authorization 请求头的请求会怎样？\\nexport function auth(req: any, res: any, next: () => void) {\\n  if (!req.headers.authorization) return res.status(401).send();\\n  next();\\n}",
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
    "question": "@CurrentUser(\"id\") 返回什么？\\nexport const CurrentUser = createParamDecorator(\\n  (data: string, ctx: ExecutionContext) => {\\n    const req = ctx.switchToHttp().getRequest();\\n    return data ? req.user[data] : req.user;\\n  }\\n);",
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
    "question": "Nest 为何不发送该处理器的返回值？\\n@Get(\"download\")\\ndownload(@Res() res: Response) {\\n  res.download(\"file.txt\");\\n}",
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
    "question": "启用 ValidationPipe 后，哪个载荷能通过校验？\\nexport class CreateUserDto {\\n  @IsEmail()\\n  @IsNotEmpty()\\n  email: string;\\n}",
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
    "question": "该钩子何时被调用？\\nasync beforeApplicationShutdown(signal?: string) {\\n  await this.db.close();\\n}",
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
    "question": "哪个 URL 能到达 cats controller 中用 @Get(\"x\") 声明的处理器？\\nconst app = await NestFactory.create(AppModule);\\napp.setGlobalPrefix(\"api\");\\napp.enableCors();\\nawait app.listen(3000);",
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
    "question": "类要用为 Nest guard，必须实现什么？",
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
    "question": "当请求体包含 { name: \"Ann\", role: \"admin\" } 时会发生什么？\\nclass CreateDto {\\n  @IsString() name: string;\\n}\\n@Post()\\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: CreateDto) {\\n  return dto;\\n}",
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
    "question": "启用 ValidationPipe 后，哪个请求体可以被接受？\\nclass UserDto {\\n  @IsEmail() email: string;\\n  @MinLength(6) password: string;\\n}\\n@Post()\\nsignup(@Body() dto: UserDto) { return dto; }",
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
    "question": "响应中会出现哪个属性？\\nclass UserEntity {\\n  @Exclude() password: string;\\n  @Expose() name: string;\\n}\\n@UseInterceptors(ClassSerializerInterceptor)\\n@Get()\\nme() { return new UserEntity(); }",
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
    "question": "启用 ClassSerializerInterceptor 后，输出是什么？\\nclass UserDto {\\n  @Exclude({ toPlainOnly: true }) secret: string;\\n  name: string;\\n}\\n@Get()\\nuser(): UserDto { return Object.assign(new UserDto(), { secret: \"x\", name: \"Ann\" }); }",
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
    "question": "这个过滤器对 NotFoundException 响应什么？\\n@Catch(HttpException)\\nclass MyFilter implements ExceptionFilter {\\n  catch(exception: HttpException, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse()\\n      .status(exception.getStatus()).send({ ok: false });\\n  }\\n}",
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
    "question": "哪个异常类默认产生 HTTP 400？\\n@Get()\\nfail() {\\n  throw new BadRequestException(\"bad input\");\\n}",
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
    "question": "如何为整个应用激活这个过滤器？\\n@Catch()\\nclass AllFilter implements ExceptionFilter {\\n  catch(exception: unknown, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(500).send(\"error\");\\n  }\\n}",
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
    "question": "响应体是什么？\\n@Injectable()\\nclass WrapInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    return next.handle().pipe(map(data => ({ data, ok: true })));\\n  }\\n}\\n@UseInterceptors(WrapInterceptor)\\n@Get()\\nlist() { return [1, 2]; }",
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
    "question": "日志行在何时执行？\\n@Injectable()\\nclass TimingInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    const start = Date.now();\\n    return next.handle().pipe(tap(() => console.log(Date.now() - start)));\\n  }\\n}",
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
    "question": "应用这个守卫且它返回 false 时会发生什么？\\n@Injectable()\\nclass AuthGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    return !!ctx.switchToHttp().getRequest().headers.token;\\n  }\\n}\\n@UseGuards(AuthGuard)\\n@Get()\\nsecret() { return \"ok\"; }",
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
    "question": "对于 GET /items/12，处理函数接收到什么？\\n@Get(\":id\")\\nget(@Param(\"id\", ParseIntPipe) id: number) {\\n  return typeof id;\\n}",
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
    "question": "这个中间件做什么？\\nconst logger = (req: Request, res: Response, next: NextFunction) => {\\n  console.log(req.method);\\n  next();\\n};\\nexport class AppModule implements NestModule {\\n  configure(c: MiddlewareConsumer) { c.apply(logger).forRoutes(\"*\"); }\\n}",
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
    "question": "哪个值被注入到 userId？\\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\\n  const req = ctx.switchToHttp().getRequest();\\n  return req.user[data];\\n});\\n@Get()\\nme(@User(\"id\") userId: string) { return userId; }",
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
    "question": "对于带有请求头 x-trace: abc 的请求，这个处理函数返回什么？\\n@Get()\\ntrace(@Req() req: Request) {\\n  return req.headers[\"x-trace\"];\\n}",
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
    "question": "这个模块允许什么？\\n@Module({\\n  providers: [ConfigService],\\n  exports: [ConfigService]\\n})\\nexport class ConfigModule {}",
    "options": [
      "只有 ConfigModule 能使用 ConfigService",
      "任何导入 ConfigModule 的模块都可以注入 ConfigService",
      "ConfigService 会自动变为全局",
      "控制器不能注入 ConfigService"
    ],
    "correctIndex": 1,
    "explanation": "被导出的提供者对导入导出模块的模块可见。没有 exports 时，ConfigService 将是 ConfigModule 的私有成员。",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "作为 API_URL 注入的值是什么？\\n@Module({\\n  providers: [{\\n    provide: \"API_URL\",\\n    useFactory: () => process.env.API_URL || \"http://localhost\"\\n  }]\\n})\\nexport class AppModule {}",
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
    "question": "控制器应如何注入这个提供者？\\n@Module({\\n  providers: [{ provide: \"TOKEN\", useValue: { key: \"abc\" } }]\\n})\\nexport class AppModule {}",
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
    "question": "关闭时这些钩子按什么顺序运行？\\nexport class AppService implements OnModuleDestroy, OnApplicationShutdown {\\n  onModuleDestroy() { console.log(\"module\"); }\\n  onApplicationShutdown() { console.log(\"app\"); }\\n}",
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
    "question": "这个配置块做什么？\\n@Module({\\n  imports: [TypeOrmModule.forRoot({\\n    type: \"postgres\", host: \"localhost\",\\n    entities: [Cat], synchronize: true\\n  })]\\n})\\nexport class AppModule {}",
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
    "question": "这里注入了哪个仓库？\\n@Injectable()\\nexport class CatsService {\\n  constructor(\\n    @InjectRepository(Cat) private repo: Repository<Cat>\\n  ) {}\\n}",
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
    "question": "这个查询返回什么？\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\\n  find() { return this.repo.find({ where: { age: 3 } }); }\\n}",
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
    "question": "这里的 onModuleInit 起什么作用？\\n@Injectable()\\nexport class PrismaService extends PrismaClient implements OnModuleInit {\\n  async onModuleInit() { await this.$connect(); }\\n}",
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
    "question": "这个 Prisma 调用返回什么？\\n@Injectable()\\nexport class UserService {\\n  constructor(private prisma: PrismaService) {}\\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\\n}",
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
    "question": "哪个令牌提供 Cat 模型？\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectModel(Cat.name) private catModel: Model<CatDocument>) {}\\n  list() { return this.catModel.find().exec(); }\\n}",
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
    "question": "这个自定义仓库公开了什么？\\n@Injectable()\\nexport class CatRepository {\\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\\n  findByName(name: string) { return this.repo.find({ where: { name } }); }\\n}",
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
    "question": "如果第二次保存失败，会发生什么？\\nasync transfer(dataSource: DataSource) {\\n  await dataSource.transaction(async (manager) => {\\n    await manager.save(new Cat());\\n    await manager.save(new Cat());\\n  });\\n}",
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
    "question": "这里的缓存生命周期是多少？\\n@Module({\\n  imports: [CacheModule.register({ ttl: 5, isGlobal: true })]\\n})\\nexport class AppModule {}",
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
    "question": "@CacheTTL(60) 做什么？\\n@Controller(\"items\")\\nexport class ItemsController {\\n  @Get()\\n  @UseInterceptors(CacheInterceptor)\\n  @CacheTTL(60)\\n  list() { return []; }\\n}",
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
    "question": "如何从环境中读取 PORT？\\n@Injectable()\\nexport class AppService {\\n  constructor(private config: ConfigService) {}\\n  port() { return this.config.get<string>(\"PORT\"); }\\n}",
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
    "question": "isGlobal: true 起什么作用？\\n@Module({\\n  imports: [ConfigModule.forRoot({ isGlobal: true })]\\n})\\nexport class AppModule {}",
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
    "question": "这个日志记录器会输出哪段文本？\\n@Injectable()\\nexport class CatsService {\\n  private readonly logger = new Logger(CatsService.name);\\n  find() { this.logger.log(\"finding cats\"); }\\n}",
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
    "question": "哪个调用写入 error 级别消息？\\n@Injectable()\\nexport class AppService {\\n  private readonly logger = new Logger(AppService.name);\\n  fail() { this.logger.error(\"db down\"); }\\n}",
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
    "question": "AuthGuard(\"local\") 使用什么？\\n@Controller(\"auth\")\\nexport class AuthController {\\n  @UseGuards(AuthGuard(\"local\"))\\n  @Post(\"login\")\\n  login(@Request() req) { return req.user; }\\n}",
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
    "question": "对于被装饰的路由，getAllAndOverride(\"roles\", ...) 返回什么？\\n@Roles(\"admin\")\\n@Get(\"admin\")\\nadmin() { return \"ok\"; }\\nexport class RolesGuard implements CanActivate {\\n  constructor(private reflector: Reflector) {}\\n  canActivate(ctx: ExecutionContext) {\\n    return this.reflector.getAllAndOverride(\"roles\", [ctx.getHandler(), ctx.getClass()]) === undefined;\\n  }\\n}",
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
    "question": "handleEvent 处理哪种消息？\\n@WebSocketGateway()\\nexport class EventsGateway {\\n  @SubscribeMessage(\"events\")\\n  handleEvent(@MessageBody() data: string): string {\\n    return data;\\n  }\\n}",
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
    "question": "这个解析器定义了什么类型的字段？\\n@Resolver()\\nexport class CatsResolver {\\n  @Query(() => [Cat])\\n  cats() { return []; }\\n}",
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
    "question": "这个任务运行的频率是多少？\\n@Injectable()\\nexport class TasksService {\\n  @Cron(\"0 */2 * * * *\")\\n  handle() { console.log(\"tick\"); }\\n}",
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
    "question": "哪个方法处理作业？\\n@Processor(\"email\")\\nexport class EmailProcessor {\\n  @Process(\"welcome\")\\n  async handle(job: Job) {\\n    await sendMail(job.data);\\n  }\\n}",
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
    "question": "module.get 返回什么？\\nconst module = await Test.createTestingModule({\\n  providers: [CatsService]\\n}).compile();\\nconst service = module.get<CatsService>(CatsService);",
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
    "question": "这个测试做了哪个断言？\\nconst app = moduleFixture.createNestApplication();\\nawait app.init();\\nreturn request(app.getHttpServer())\\n  .get(\"/cats\")\\n  .expect(200);",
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
    "question": "哪个 CLI 命令生成这个文件？\\n@Controller(\"cats\")\\nexport class CatsController {\\n  @Get()\\n  findAll() { return []; }\\n}",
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
    "question": "@ApiOperation 添加了什么？\\n@Controller(\"cats\")\\nexport class CatsController {\\n  @ApiOperation({ summary: \"List cats\" })\\n  @Get()\\n  findAll() { return []; }\\n}",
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
    "question": "sum 是什么类型的处理函数？\\n@Controller()\\nexport class SumController {\\n  @MessagePattern(\"sum\")\\n  sum(@Payload() data: number[]) {\\n    return data.reduce((a, b) => a + b, 0);\\n  }\\n}",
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
    "question": "这行日志打印什么？\\n@Injectable()\\nclass AuditInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    console.log(ctx.getClass().name, ctx.getHandler().name);\\n    return next.handle();\\n  }\\n}",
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
    "question": "这个启动配置启用了什么？\\nasync function bootstrap() {\\n  const app = await NestFactory.create(AppModule);\\n  app.enableCors({ origin: \"https://example.com\" });\\n  await app.listen(3000);\\n}\\nbootstrap();",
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
    "question": "对于 GET /cats/7，id 的值是什么？\\n@Controller(\"cats\")\\nexport class CatsController {\\n  @Get(\":id\")\\n  findOne(@Param(\"id\") id: string) {\\n    return id;\\n  }\\n}",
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
    "question": "这个服务调用的结果是什么？\\n@Injectable()\\nexport class CalcService {\\n  private total = 0;\\n  add(n: number) { this.total += n; return this.total; }\\n}\\n// injected into a singleton provider scope",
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
    "question": "这个 DTO 配合 ValidationPipe 会产生哪个错误？\\nclass CreateCatDto {\\n  @IsInt() @Min(1) age: number;\\n}\\n@Post()\\ncreate(@Body() dto: CreateCatDto) { return dto; }\\n// body: { age: 0 }",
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
    "question": "响应中包含哪个字段？\\n@Controller(\"users\")\\nexport class UsersController {\\n  @UseInterceptors(ClassSerializerInterceptor)\\n  @Get()\\n  me() { return Object.assign(new UserDto(), { id: 1, password: \"x\" }); }\\n}\\nclass UserDto { @Expose() id: number; @Exclude() password: string; }",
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
    "question": "这个 Prisma 调用做什么？\\n@Injectable()\\nexport class TransferService {\\n  constructor(private prisma: PrismaService) {}\\n  run() {\\n    return this.prisma.$transaction([\\n      this.prisma.account.update({ where: { id: 1 }, data: { balance: { decrement: 10 } } }),\\n      this.prisma.account.update({ where: { id: 2 }, data: { balance: { increment: 10 } } })\\n    ]);\\n  }\\n}",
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
    "question": "ExecutionContext 为守卫和拦截器提供哪些信息？",
    "options": [
      "仅响应对象",
      "数据库事务句柄",
      "生成的 OpenAPI 模式",
      "当前执行详情，如类、处理函数和上下文类型"
    ],
    "correctIndex": 3,
    "explanation": "ExecutionContext 继承 ArgumentsHost 并添加 getClass() 和 getHandler()。还提供 switchToHttp()、switchToRpc() 和 switchToWs()。",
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
    "question": "没有 Authorization 请求头的请求会怎样？\\n@Injectable()\\nexport class JwtGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    return !!ctx.switchToHttp().getRequest().headers.authorization;\\n  }\\n}\\n@UseGuards(JwtGuard)\\n@Get()\\nme() { return \"secret\"; }",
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
    "question": "该策略成功后 Nest 将什么挂到请求上？\\n@Injectable()\\nexport class JwtStrategy extends PassportStrategy(Strategy) {\\n  constructor() { super({ secretOrKey: \"key\" }); }\\n  validate(payload: any) { return { id: payload.sub, name: payload.name }; }\\n}",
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
    "question": "哪个角色可以调用这条路由？\\nconst ROLES = Reflector.createKey(\"roles\");\\n@SetMetadata(ROLES, [\"admin\"])\\n@UseGuards(RolesGuard)\\n@Get()\\nadminOnly() { return \"ok\"; }\\n// guard reads Reflector.get(ROLES) and compares user roles",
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
    "question": "这个守卫对非管理员用户产生什么响应？\\n@Injectable()\\nclass RolesGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    const user = ctx.switchToHttp().getRequest().user;\\n    if (user.role !== \"admin\") throw new ForbiddenException();\\n    return true;\\n  }\\n}",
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
    "question": "客户端发送 \"chat\" 消息后会收到什么？\\n@WebSocketGateway()\\nexport class ChatGateway {\\n  @SubscribeMessage(\"chat\")\\n  handle(@MessageBody() text: string): WsResponse<string> {\\n    return { event: \"chatReply\", data: text.toUpperCase() };\\n  }\\n}",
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
    "question": "这个处理函数中哪位客户端收到消息？\\n@SubscribeMessage(\"ping\")\\nhandle(@ConnectedSocket() client: Socket, @MessageBody() data: string) {\\n  client.emit(\"pong\", data);\\n  return data;\\n}",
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
    "question": "这个 GraphQL 查询对 id 1 返回什么类型？\\n@Resolver(() => User)\\nexport class UsersResolver {\\n  @Query(() => User)\\n  user(@Args(\"id\", { type: () => Int }) id: number) {\\n    return { id, name: \"Ann\" };\\n  }\\n}",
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
    "question": "这个方法公开了哪种 GraphQL 操作？\\n@Resolver()\\nexport class CatsResolver {\\n  @Mutation(() => String)\\n  createCat(@Args(\"name\") name: string) {\\n    return \"Created \" + name;\\n  }\\n}",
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
    "question": "这个方法何时运行？\\n@Injectable()\\nexport class ReportsService {\\n  @Cron(\"0 9 * * 1\")\\n  weekly() {\\n    console.log(\"report\");\\n  }\\n}",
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
    "question": "cleanup 运行频率是多少？\\n@Injectable()\\nexport class CleanupService {\\n  @Interval(2000)\\n  cleanup() {\\n    console.log(\"tick\");\\n  }\\n}",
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
    "question": "添加到 \"email\" 队列的作业由谁处理？\\n@Processor(\"email\")\\nexport class EmailConsumer {\\n  @Process(\"welcome\")\\n  async send(job: Job<{ to: string }>) {\\n    return job.data.to;\\n  }\\n}",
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
    "question": "这个调用有什么效果？\\n@Injectable()\\nexport class Mailer {\\n  constructor(@InjectQueue(\"email\") private queue: Queue) {}\\n  send(to: string) {\\n    return this.queue.add(\"welcome\", { to });\\n  }\\n}",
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
    "question": "已编译的测试模块向 UsersService 注入了哪个服务？\\nconst module = await Test.createTestingModule({\\n  providers: [UsersService, { provide: DB, useValue: realDb }]\\n}).overrideProvider(DB).useValue(fakeDb).compile();",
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
    "question": "module.get(UsersService) 返回什么？\\nconst module = await Test.createTestingModule({\\n  providers: [UsersService]\\n}).compile();\\nconst service = module.get(UsersService);",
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
    "question": "这个 e2e 测试断言了什么？\\nconst app = moduleFixture.createNestApplication();\\nawait app.init();\\nawait request(app.getHttpServer()).get(\"/cats\").expect(200);\\nawait app.close();",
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
    "question": "e2e 测试结束时为什么调用 app.close()？\\nawait request(app.getHttpServer()).get(\"/health\").expect(200);\\nawait app.close();",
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
    "question": "哪个 CLI 原理图创建了这个文件？\\nimport { Injectable } from \"@nestjs/common\";\\nexport class CatsService {\\n  findAll() { return [\"cat\"]; }\\n}",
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
    "question": "哪个命令可生成完整的 CRUD 控制器、服务、DTO 和模块？\\n@Controller(\"cats\")\\nexport class CatsController {\\n  constructor(private readonly catsService: CatsService) {}\\n}",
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
    "question": "这个 DTO 向 OpenAPI 文档添加了什么元数据？\\nclass CreateUserDto {\\n  @ApiProperty({ example: \"a@b.com\" })\\n  email: string;\\n}\\n@Post()\\ncreate(@Body() dto: CreateUserDto) {}",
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
    "question": "SwaggerModule.setup(\"api\", app, document) 做什么？\\nconst doc = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle(\"API\").build());\\nSwaggerModule.setup(\"api\", app, doc);",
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
    "question": "这个微服务处理函数接受什么模式？\\n@Controller()\\nexport class MathController {\\n  @MessagePattern(\"sum\")\\n  sum(@Payload() data: number[]) {\\n    return data.reduce((a, b) => a + b, 0);\\n  }\\n}",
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
    "question": "client.send(\"sum\", [1, 2, 3]) 返回什么？\\n@Injectable()\\nexport class Gateway {\\n  constructor(@Inject(\"MATH\") private client: ClientProxy) {}\\n  total() {\\n    return this.client.send(\"sum\", [1, 2, 3]);\\n  }\\n}",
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
    "question": "这个守卫检查哪个属性？\\n@Injectable()\\nclass HeaderGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    const req = ctx.switchToHttp().getRequest();\\n    return req.headers[\"x-api-key\"] === \"secret\";\\n  }\\n}",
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
    "question": "拦截器中 ctx.getHandler() 返回什么？\\n@Injectable()\\nclass LogInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    console.log(ctx.getClass().name, ctx.getHandler().name);\\n    return next.handle();\\n  }\\n}",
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
    "question": "这个过滤器如何变为全局？\\n@Catch(HttpException)\\nclass HttpFilter implements ExceptionFilter {\\n  catch(ex: HttpException, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(ex.getStatus()).send();\\n  }\\n}\\n@Module({ providers: [{ provide: APP_FILTER, useClass: HttpFilter }] })",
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
    "question": "这个过滤器处理哪些异常？\\n@Catch()\\nclass AllFilter implements ExceptionFilter {\\n  catch(exception: unknown, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(500).send(\"error\");\\n  }\\n}",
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
    "question": "这个配置模块提供什么？\\n@Module({})\\nexport class ConfigModule {\\n  static forRoot(name: string): DynamicModule {\\n    return { module: ConfigModule, providers: [{ provide: \"NAME\", useValue: name }], exports: [\"NAME\"] };\\n  }\\n}",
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
    "question": "作为 CONNECTION 注入的值是什么？\\n@Module({\\n  providers: [\\n    { provide: \"CONFIG\", useValue: { url: \"db\" } },\\n    { provide: \"CONNECTION\", inject: [\"CONFIG\"], useFactory: (c) => c.url }\\n  ]\\n})",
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
    "question": "这个服务没有 CACHE 令牌时会怎样？\\n@Injectable()\\nexport class Service {\\n  constructor(@Optional() @Inject(\"CACHE\") private cache: any) {}\\n  read() { return this.cache ? this.cache.get(\"k\") : null; }\\n}",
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
    "question": "这个钩子何时运行？\\n@Injectable()\\nexport class DbService implements OnApplicationShutdown {\\n  onApplicationShutdown(signal?: string) {\\n    console.log(\"closing\", signal);\\n  }\\n}",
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
    "question": "对于 GET /cats/abc，这个处理函数中 id 的类型是什么？\\n@Get(\":id\")\\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\\n  return typeof id;\\n}",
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
    "question": "请求体为 { name: \"Ann\", role: \"admin\" } 时处理函数接收什么？\\nclass Dto { @IsString() name: string; }\\n@Post()\\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: Dto) {\\n  return dto;\\n}",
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
    "question": "响应中会出现哪些字段？\\nclass UserDto {\\n  @Exclude() password: string;\\n  @Expose() name: string;\\n}\\n@UseInterceptors(ClassSerializerInterceptor)\\n@Get()\\nme() { return Object.assign(new UserDto(), { password: \"x\", name: \"Ann\" }); }",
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
    "question": "这个过滤器对 NotFoundException 发送什么状态？\\n@Catch(HttpException)\\nclass Filter implements ExceptionFilter {\\n  catch(ex: HttpException, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(ex.getStatus()).send(\"missing\");\\n  }\\n}",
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
    "question": "响应体是什么？\\n@Injectable()\\nclass Wrap implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    return next.handle().pipe(map(data => ({ data, ok: true })));\\n  }\\n}\\n@UseInterceptors(Wrap)\\n@Get()\\nlist() { return [1, 2]; }",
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
    "question": "没有令牌的客户端会收到什么？\\n@Injectable()\\nclass TokenGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    return !!ctx.switchToHttp().getRequest().headers.token;\\n  }\\n}\\n@UseGuards(TokenGuard)\\n@Get()\\nsecret() { return \"ok\"; }",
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
    "question": "这个中间件为哪些路由运行？\\nexport class AppModule implements NestModule {\\n  configure(c: MiddlewareConsumer) {\\n    c.apply(Logger).forRoutes({ path: \"cats\", method: RequestMethod.GET });\\n  }\\n}",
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
    "question": "对于 GET /items/12，这个处理函数返回什么？\\n@Controller(\"items\")\\nexport class ItemsController {\\n  @Get(\":id\")\\n  get(@Param(\"id\", ParseIntPipe) id: number) {\\n    return id + 1;\\n  }\\n}",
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
    "question": "哪个装饰器读取原始 Express 请求？\\n@Get()\\nread(@Req() req: Request, @Res() res: Response) {\\n  res.status(200).json({ agent: req.headers[\"user-agent\"] });\\n}",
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
    "question": "@User() 参数解析为什么？\\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\\n  const req = ctx.switchToHttp().getRequest();\\n  return data ? req.user[data] : req.user;\\n});\\n@Get()\\nme(@User(\"name\") name: string) { return name; }",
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
    "question": "这段启动代码做什么？\\nconst app = await NestFactory.create(AppModule);\\napp.enableCors();\\nawait app.listen(3000);",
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
    "question": "默认会发出哪些消息？\\nconst logger = new Logger(\"MyService\");\\nlogger.log(\"started\");\\nlogger.debug(\"details\");\\nlogger.error(\"failed\");",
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
    "question": "PORT 未设置时 get<string>(\"PORT\", \"3000\") 返回什么？\\n@Injectable()\\nexport class AppService {\\n  constructor(private config: ConfigService) {}\\n  port() { return this.config.get<string>(\"PORT\", \"3000\"); }\\n}",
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
    "question": "缓存未命中后这段代码做什么？\\nconstructor(@Inject(CACHE_MANAGER) private cache: Cache) {}\\nasync get() {\\n  const hit = await this.cache.get(\"key\");\\n  if (!hit) await this.cache.set(\"key\", \"value\", 1000);\\n  return hit || \"value\";\\n}",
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
    "question": "这里注入了哪个仓库？\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\\n  all() { return this.repo.find(); }\\n}",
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
    "question": "这个 Prisma 调用返回什么？\\n@Injectable()\\nexport class UsersService {\\n  constructor(private prisma: PrismaService) {}\\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\\n}",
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
    "question": "这个服务注入了哪个模型？\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectModel(Cat.name) private model: Model<Cat>) {}\\n  all() { return this.model.find().exec(); }\\n}",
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
    "question": "如果第二个操作失败会发生什么？\\nawait this.dataSource.transaction(async (manager) => {\\n  await manager.save(account1);\\n  await manager.save(account2);\\n});",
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
    "question": "这个仓库调用做什么？\\nasync create() {\\n  const cat = this.repo.create({ name: \"Milo\" });\\n  return this.repo.save(cat);\\n}",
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
    "question": "这段启动代码有什么效果？\\nconst app = await NestFactory.create(AppModule);\\napp.setGlobalPrefix(\"api\");\\nawait app.listen(3000);",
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
  }
];
