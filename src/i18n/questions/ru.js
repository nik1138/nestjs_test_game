// NestJS questions (ru), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Что объявляет декоратор @Module в NestJS?",
    "options": [
      "Метаданные, описывающие провайдеры, контроллеры, импорты и экспорты для класса",
      "Обработчик HTTP-запроса, привязанный к маршруту GET",
      "Обёртку транзакции базы данных вокруг метода сервиса",
      "Глобальное промежуточное ПО, применяемое ко всем маршрутам"
    ],
    "correctIndex": 0,
    "explanation": "Декоратор @Module помечает класс как модуль и передаёт метаданные, которые сообщают Nest, какие контроллеры и провайдеры ему принадлежат и что он импортирует или экспортирует.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Какое свойство модуля делает провайдер доступным модулям, которые его импортируют?",
    "options": [
      "controllers",
      "providers",
      "exports",
      "imports"
    ],
    "correctIndex": 2,
    "explanation": "Только провайдеры, перечисленные в exports, включая повторно экспортируемые модули, могут внедряться потребителями, импортирующими этот модуль.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Что делает декоратор @Global на модуле NestJS?",
    "options": [
      "Делает каждый провайдер публичным для других пакетов",
      "Регистрирует модуль один раз, чтобы он был доступен во всём приложении без повторных импортов",
      "Запускает модуль в отдельном процессе",
      "Преобразует модуль в промежуточное ПО"
    ],
    "correctIndex": 1,
    "explanation": "Модуль, помеченный декоратором @Global, регистрируется один раз, и его экспортируемые провайдеры можно внедрять где угодно без повторного импорта.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Какова основная роль контроллера в NestJS?",
    "options": [
      "Хранить значения конфигурации приложения",
      "Определять миграции схемы базы данных",
      "Реализовывать все бизнес-правила исключительно",
      "Принимать конкретные HTTP-запросы и возвращать ответы клиенту"
    ],
    "correctIndex": 3,
    "explanation": "Контроллеры отвечают за обработку входящих запросов и возврат ответов, а бизнес-логику делегируют провайдерам.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Какой декоратор сопоставляет метод контроллера маршруту HTTP GET?",
    "options": [
      "@Post()",
      "@Get()",
      "@Put()",
      "@Body()"
    ],
    "correctIndex": 1,
    "explanation": "Декоратор HTTP-метода @Get() регистрирует обработчик для запросов GET по пути маршрута, построенному из метаданных контроллера и метода.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Что такое провайдер в NestJS?",
    "options": [
      "Класс или значение, которое можно внедрить как зависимость через контейнер IoC",
      "Функция, завершающая цепочку запросов",
      "Декоратор, извлекающий заголовки запроса",
      "Команда CLI, создающая проект из шаблона"
    ],
    "correctIndex": 0,
    "explanation": "Провайдеры — это классы или значения, зарегистрированные в модуле, которые Nest может создать и внедрить в другие компоненты.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Как Nest разрешает зависимость сервиса в контроллере?",
    "options": [
      "Автоматически читая переменные окружения",
      "Импортируя файл сервиса внутри файла контроллера",
      "Вызывая конструктор сервиса напрямую в обработчике",
      "Сопоставляя тип параметра конструктора с провайдерами, зарегистрированными в модуле"
    ],
    "correctIndex": 3,
    "explanation": "Nest проверяет типы параметров конструктора и разрешает их из реестра провайдеров модуля — это и есть суть внедрения зависимостей.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Где обычно находится бизнес-логика в приложении NestJS?",
    "options": [
      "В файле начальной загрузки",
      "Только в глобальном промежуточном ПО",
      "В классе сервиса, помеченном декоратором @Injectable",
      "В метаданных декоратора модуля"
    ],
    "correctIndex": 2,
    "explanation": "Сервисы, помеченные декоратором @Injectable, содержат повторно используемую бизнес-логику и внедряются в контроллеры или другие провайдеры.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Какая фабричная функция создаёт экземпляр приложения Nest в main.ts?",
    "options": [
      "createServer()",
      "NestFactory.create()",
      "NestFactory.listen()",
      "bootstrap()"
    ],
    "correctIndex": 1,
    "explanation": "Функция NestFactory.create() принимает корневой модуль и необязательный адаптер и возвращает INestApplication, который может слушать запросы.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Какой хук жизненного цикла выполняется после инициализации модуля и готовности его провайдеров?",
    "options": [
      "onModuleInit",
      "onApplicationShutdown",
      "beforeApplicationShutdown",
      "onModuleDestroy"
    ],
    "correctIndex": 0,
    "explanation": "Хук onModuleInit вызывается один раз после инициализации хост-модуля и его импортированных зависимостей.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "В какой точке конвейера запроса выполняется промежуточное ПО?",
    "options": [
      "После того как обработчик маршрута отправит ответ",
      "Только когда выбрасывается исключение",
      "Перед guard-ами, интерсепторами, пайпами и обработчиками маршрутов",
      "Только во время начальной загрузки приложения"
    ],
    "correctIndex": 2,
    "explanation": "Промежуточное ПО выполняется перед остальной частью конвейера запроса и может вызвать next(), чтобы передать управление дальше, или завершить ответ самому.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Для чего в первую очередь используется пайп в NestJS?",
    "options": [
      "Для регистрации глобальных модулей",
      "Для отправки событий WebSocket",
      "Только для измерения длительности запроса",
      "Для преобразования или проверки входящих данных до того, как они достигнут обработчика"
    ],
    "correctIndex": 3,
    "explanation": "Пайпы реализуют PipeTransform и выполняются для аргументов маршрута, чтобы проверить или преобразовать значения до вызова обработчика.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Что решает guard?",
    "options": [
      "Следует ли сериализовать ответ",
      "Разрешён ли запросу достичь обработчика маршрута",
      "Какой драйвер базы данных загружается",
      "Является ли модуль глобальным"
    ],
    "correctIndex": 1,
    "explanation": "Guard-ы реализуют CanActivate и возвращают логическое значение, определяющее, продолжится ли запрос к обработчику.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Для чего нужен пользовательский декоратор параметра в NestJS?",
    "options": [
      "Чтобы извлечь конкретное значение из запроса и внедрить его в параметр обработчика",
      "Чтобы добавить новый HTTP-метод в маршрутизатор",
      "Чтобы автоматически объявить новый токен провайдера",
      "Чтобы заменить адаптер Express"
    ],
    "correctIndex": 0,
    "explanation": "Функция createParamDecorator создаёт декораторы, которые читают данные из ExecutionContext и передают значение для параметра обработчика.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Какой декоратор внедряет базовый платформенный объект запроса в обработчик?",
    "options": [
      "@Body()",
      "@Query()",
      "@Req()",
      "@Headers()"
    ],
    "correctIndex": 2,
    "explanation": "Декоратор параметра @Req() даёт прямой доступ к платформенно-зависимому объекту запроса.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Для чего чаще всего используется DTO в контроллерах NestJS?",
    "options": [
      "Для запуска HTTP-сервера",
      "Для глобальной регистрации промежуточного ПО",
      "Для определения формы и правил проверки данных тела запроса",
      "Для генерации миграций базы данных"
    ],
    "correctIndex": 2,
    "explanation": "Объекты передачи данных описывают структуру полезной нагрузки и, вместе с декораторами class-validator, определяют правила проверки входящих данных.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Какой встроенный пайп проверяет объекты по декораторам class-validator?",
    "options": [
      "ValidationPipe",
      "ParseIntPipe",
      "DefaultValuePipe",
      "HttpExceptionPipe"
    ],
    "correctIndex": 0,
    "explanation": "ValidationPipe использует class-validator и class-transformer для проверки экземпляров DTO и выбрасывает BadRequestException при неудаче.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Какой интерсептор применяет метаданные исключения class-transformer при сериализации ответов?",
    "options": [
      "CacheInterceptor",
      "ClassSerializerInterceptor",
      "LoggingInterceptor",
      "TimeoutInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor преобразует результаты обработчика с помощью class-transformer, чтобы декораторы вроде @Exclude влияли на ответ.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Что предоставляет фильтр исключений?",
    "options": [
      "Способ объявлить маршруты",
      "Контейнер внедрения зависимостей",
      "Парсер тела запроса",
      "Управление ответом, отправляемым при выбрасывании исключения"
    ],
    "correctIndex": 3,
    "explanation": "Фильтры исключений перехватывают исключения в жизненном цикле запроса и могут настраивать код состояния и тело, возвращаемые клиенту.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Какой метод NestInterceptor может преобразовать значение, возвращаемое обработчиком?",
    "options": [
      "handle()",
      "intercept()",
      "tap() на Observable, возвращаемом next.handle()",
      "catch()"
    ],
    "correctIndex": 2,
    "explanation": "Интерсепторы получают Observable от next.handle() и могут использовать операторы RxJS вроде tap или map, чтобы наблюдать или изменять результат.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Какой модуль настраивает подключение к базе данных в типичном приложении NestJS?",
    "options": [
      "Модуль базы данных, например TypeOrmModule.forRoot",
      "RouterModule.forRoot",
      "CacheModule.register",
      "ConfigModule.forRoot"
    ],
    "correctIndex": 0,
    "explanation": "Интеграции с базами данных предоставляют корневой модуль, регистрирующий подключение, и модули функциональности, регистрирующие репозитории или модели.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Какой декоратор внедряет репозиторий TypeORM в сервис?",
    "options": [
      "@Repository()",
      "@InjectRepository()",
      "@Entity()",
      "@InjectModel()"
    ],
    "correctIndex": 1,
    "explanation": "Декоратор @InjectRepository() разрешает провайдер репозитория, зарегистрированный через TypeOrmModule.forFeature.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Как Prisma обычно предоставляется остальной части приложения NestJS?",
    "options": [
      "Через глобальный фильтр исключений",
      "Через WebSocket-шлюз",
      "Через цепочку промежуточного ПО",
      "Через PrismaService, расширяющий PrismaClient и предоставляемый модулем"
    ],
    "correctIndex": 3,
    "explanation": "PrismaService оборачивает PrismaClient, управляет жизненным циклом его подключения и регистрируется как провайдер для внедрения в других местах.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Какой декоратор внедряет модель Mongoose в провайдер?",
    "options": [
      "@InjectRepository()",
      "только @InjectConnection()",
      "@InjectModel()",
      "@Model()"
    ],
    "correctIndex": 2,
    "explanation": "Декоратор @InjectModel() внедряет провайдер модели, созданный через MongooseModule.forFeature для заданной схемы.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Что абстрагирует паттерн репозитория при доступе к данным в NestJS?",
    "options": [
      "Детали запросов и сохранения доменных сущностей",
      "Конфигурацию HTTP-маршрутизации",
      "Цепочку фильтров исключений",
      "Последовательность начальной загрузки приложения"
    ],
    "correctIndex": 0,
    "explanation": "Репозитории предоставляют API, похожий на коллекцию, для сущностей, чтобы сервисы не зависели напрямую от конкретного API базы данных.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "database"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Зачем используется транзакция базы данных?",
    "options": [
      "Чтобы кэшировать результаты запросов в памяти",
      "Чтобы рассматривать несколько операций как одну атомарную единицу работы",
      "Чтобы генерировать документацию API",
      "Чтобы сокращать пути маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Транзакции сохраняют атомарность нескольких записей, чтобы либо все операции зафиксировались вместе, либо вся единица была откачена.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Какой токен обычно внедряется для взаимодействия с менеджером кэша?",
    "options": [
      "CACHE_TOKEN",
      "CACHE_KEY",
      "CACHE_MANAGER",
      "CACHE_STORE"
    ],
    "correctIndex": 2,
    "explanation": "CacheModule регистрирует кэш под токеном внедрения CACHE_MANAGER, используемым вместе с @Inject.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Какой модуль загружает файлы окружения и предоставляет значения конфигурации в NestJS?",
    "options": [
      "HttpModule",
      "RouterModule",
      "ScheduleModule",
      "ConfigModule"
    ],
    "correctIndex": 3,
    "explanation": "ConfigModule загружает источники конфигурации, такие как файлы .env, а ConfigService читает из них значения.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Какой регистратор по умолчанию используется в приложениях на Nest?",
    "options": [
      "Встроенный класс Logger",
      "Исключительно console.log",
      "Автоматически настраиваемый экземпляр Winston",
      "Пользовательский регистратор, который всегда нужно передавать"
    ],
    "correctIndex": 0,
    "explanation": "Nest по умолчанию использует собственный класс Logger и позволяет настраивать пользовательские регистраторы во время начальной загрузки.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "В приложении NestJS на базе Passport, где обычно реализуется проверка пользователя по токену?",
    "options": [
      "В файле начальной загрузки main.ts",
      "В методе validate стратегии Passport",
      "В глобальном пайпе",
      "В конструкторе модуля"
    ],
    "correctIndex": 1,
    "explanation": "Стратегии Passport вызывают validate с извлечёнными учётными данными или полезной нагрузкой, а возвращённый пользователь привязывается к запросу.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Что обычно проверяет guard ролей, чтобы решить вопрос о доступе?",
    "options": [
      "Код состояния ответа",
      "Количество зарегистрированных провайдеров",
      "Метаданные, прикреплённые пользовательским декоратором через Reflector",
      "Строку подключения к базе данных"
    ],
    "correctIndex": 2,
    "explanation": "Guard ролей читает метаданные, установленные декоратором, через Reflector и сравнивает их с ролями текущего пользователя.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Какой декоратор помечает метод как обработчик сообщений WebSocket в шлюзе?",
    "options": [
      "@Get()",
      "@Post()",
      "@Injectable()",
      "@SubscribeMessage()"
    ],
    "correctIndex": 3,
    "explanation": "Декоратор @SubscribeMessage() привязывает метод шлюза к шаблону входящего сообщения от подключённых клиентов.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "В приложениях GraphQL с подходом code-first на NestJS, что генерирует схему?",
    "options": [
      "Декораторы и метаданные типов TypeScript",
      "Только вручную написанный файл .graphql",
      "CLI, читающий маршруты контроллеров",
      "Модуль Swagger"
    ],
    "correctIndex": 0,
    "explanation": "Разработка code-first выводит SDL из декораторов и излучаемых метаданных типов при запуске приложения.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "decorators"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Какой декоратор регистрирует задачу для запуска по расписанию cron?",
    "options": [
      "@Interval()",
      "@Cron()",
      "@Timeout()",
      "@Queue()"
    ],
    "correctIndex": 1,
    "explanation": "Декоратор @Cron() принимает cron-выражение и планирует метод через SchedulerRegistry.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Какая библиотека обычно используется с NestJS для создания очередей фоновых задач?",
    "options": [
      "RxJS",
      "Passport",
      "Bull",
      "class-transformer"
    ],
    "correctIndex": 2,
    "explanation": "Bull предоставляет очереди на базе Redis, которые Nest оборачивает в BullModule для создания и обработки задач.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Какой помощник строит контейнер внедрения зависимостей Nest для модульных тестов?",
    "options": [
      "Test.createApplication()",
      "NestFactory.createTestingApp()",
      "createMockApp()",
      "Test.createTestingModule()"
    ],
    "correctIndex": 3,
    "explanation": "Функция Test.createTestingModule() возвращает TestingModuleBuilder, который компилирует контейнер с тестируемыми провайдерами.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Какая библиотека обычно сочетается с Nest для HTTP сквозных тестов?",
    "options": [
      "supertest",
      "jest-dom",
      "sinon",
      "chai-http"
    ],
    "correctIndex": 0,
    "explanation": "supertest отправляет настоящие HTTP-запросы к экземпляру приложения Nest, возвращаемому методом app.getHttpServer().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Какая команда CLI генерирует ресурс с файлами модуля, контроллера, сервиса и DTO?",
    "options": [
      "nest new resource",
      "nest generate resource",
      "nest build resource",
      "nest start resource"
    ],
    "correctIndex": 1,
    "explanation": "Команда nest generate resource создаёт файлы ресурса, а с флагом --crud также может создать маршруты CRUD.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Какой модуль создаёт документацию OpenAPI из метаданных маршрутов Nest?",
    "options": [
      "ConfigModule",
      "HttpModule",
      "SwaggerModule",
      "DocModule"
    ],
    "correctIndex": 2,
    "explanation": "SwaggerModule.createDocument строит документ OpenAPI, а SwaggerModule.setup отдаёт пользовательский интерфейс документации.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Какой декоратор помечает обработчик, отвечающий на шаблон сообщения в микросервисе?",
    "options": [
      "@Get()",
      "@EventPattern() только для событий",
      "@Controller()",
      "@MessagePattern()"
    ],
    "correctIndex": 3,
    "explanation": "Декоратор @MessagePattern() регистрирует обработчик сообщений запрос-ответ, а @EventPattern() обрабатывает события без ответа.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Что ExecutionContext предоставляет guard-ам и интерсепторам?",
    "options": [
      "Только объект ответа",
      "Единый API для доступа к текущему контексту выполнения, например к HTTP-запросу",
      "Пул подключений к базе данных",
      "Скомпилированные метаданные модуля"
    ],
    "correctIndex": 1,
    "explanation": "ExecutionContext абстрагирует транспорт, чтобы расширители могли проверять обработчик, класс и платформенно-зависимый запрос.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Как зарегистрировать фильтр исключений для всего приложения?",
    "options": [
      "app.useGlobalFilters(new MyFilter())",
      "app.useGlobalPipes(new MyFilter())",
      "app.enableCors(new MyFilter())",
      "app.setGlobalPrefix(new MyFilter())"
    ],
    "correctIndex": 0,
    "explanation": "Метод useGlobalFilters на экземпляре приложения применяет фильтр ко всем зарегистрированным маршрутам контроллеров.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Можно ли импортировать один и тот же модуль в несколько других модулей?",
    "options": [
      "Нет, Nest позволяет импортировать модуль только один раз",
      "Только если он помечен декоратором @Injectable",
      "Да, и Nest повторно использует тот же экземпляр модуля",
      "Только если он ничего не экспортирует"
    ],
    "correctIndex": 2,
    "explanation": "Nest регистрирует модуль один раз в контейнере и повторно использует этот экземпляр везде, где он импортируется.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Для @Controller(\"cats\") с методом, помеченным @Get(\":id\"), какой путь обрабатывается?",
    "options": [
      "/id",
      "/cats",
      "/cats/id",
      "/cats/:id"
    ],
    "correctIndex": 3,
    "explanation": "Nest конкатенирует префикс пути контроллера с путём метода, сохраняя токен параметра маршрута в итоговом пути.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Какой синтаксис провайдера создаёт значение с помощью фабричной функции?",
    "options": [
      "{ provide: TOKEN, useFactory: () => value }",
      "{ provide: TOKEN, useClass: value }",
      "{ TOKEN: value }",
      "useFactory(TOKEN)"
    ],
    "correctIndex": 0,
    "explanation": "Провайдер-фабрика использует useFactory для вычисления внедряемого значения и может перечислять свои зависимости в inject.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Какой декоратор внедряет провайдер, зарегистрированный под пользовательским токеном?",
    "options": [
      "@Injectable()",
      "@Inject(TOKEN)",
      "@Token(TOKEN)",
      "@Provide(TOKEN)"
    ],
    "correctIndex": 1,
    "explanation": "Декоратор @Inject(TOKEN) сообщает Nest, какой пользовательский токен провайдера использовать для этого параметра конструктора.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Что делает ParseIntPipe, получив нечисловой параметр пути?",
    "options": [
      "Возвращает 0",
      "Возвращает undefined",
      "Передаёт NaN в обработчик",
      "Выбрасывает BadRequestException"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe выбрасывает BadRequestException, когда значение нельзя разобрать как целое число.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Какой интерфейс должен реализовать класс, чтобы использоваться как guard?",
    "options": [
      "NestInterceptor",
      "PipeTransform",
      "CanActivate",
      "OnModuleInit"
    ],
    "correctIndex": 2,
    "explanation": "Guard-ы реализуют CanActivate либо его асинхронный аналог через возврат Promise или Observable.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Какой аргумент функциональное промежуточное ПО получает сразу после объекта запроса?",
    "options": [
      "response",
      "next",
      "context",
      "metadata"
    ],
    "correctIndex": 0,
    "explanation": "Функциональное промежуточное ПО следует сигнатуре (req, res, next), знакомой по Express.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Какой хук выполняется перед onModuleDestroy при завершении работы приложения?",
    "options": [
      "onModuleInit",
      "beforeApplicationShutdown",
      "onApplicationBootstrap",
      "afterInit"
    ],
    "correctIndex": 1,
    "explanation": "Nest вызывает beforeApplicationShutdown, затем onModuleDestroy и наконец onApplicationShutdown, чтобы очистка происходила по порядку.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Что регистрирует этот код?\n@Module({\n  controllers: [AppController],\n  providers: [AppService]\n})\nexport class AppModule {}",
    "options": [
      "Только контроллер, потому что провайдеры регистрируются автоматически",
      "Глобальную цепочку промежуточного ПО",
      "Модуль, содержащий один контроллер и один провайдер",
      "Документ OpenAPI"
    ],
    "correctIndex": 2,
    "explanation": "Метаданные модуля объявляют AppController и AppService участниками модуля, делая сервис внедряемым в нём.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "controllers"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Какой HTTP-запрос обрабатывает findOne?\n@Controller(\"cats\")\nexport class CatsController {\n  @Get(\":id\")\n  findOne() { return \"one\"; }\n}",
    "options": [
      "GET /cats",
      "GET /:id",
      "POST /cats/:id",
      "GET /cats/:id"
    ],
    "correctIndex": 3,
    "explanation": "Nest объединяет префикс контроллера с путём метода, поэтому GET /cats/:id достигает findOne.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Что происходит для GET /files/any/path?\n@Controller(\"files\")\nexport class FilesController {\n  @Get(\"*\")\n  wildcard() { return \"fallback\"; }\n}",
    "options": [
      "Маршрут с подстановочным знаком возвращает fallback",
      "Возвращается 404, потому что * недопустим",
      "Маршрут соответствует только /files",
      "Выбрасывается BadRequestException"
    ],
    "correctIndex": 0,
    "explanation": "Путь с подстановочным знаком соответствует любым оставшимся сегментам под префиксом контроллера, поэтому обработчик возвращает fallback.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Что могут внедрить другие провайдеры в этом модуле?\n@Module({\n  providers: [{ provide: \"CONFIG\", useValue: { debug: true } }]\n})\nexport class AppModule {}",
    "options": [
      "Класс с именем CONFIG",
      "Объект-значение через @Inject(\"CONFIG\")",
      "Строковый литерал CONFIG",
      "Ничего, потому что useValue недопустим"
    ],
    "correctIndex": 1,
    "explanation": "Провайдер значения регистрируется под токеном CONFIG, и @Inject(\"CONFIG\") разрешает именно этот объект.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Что должно быть истинным, чтобы этот сервис можно было создать?\n@Injectable()\nexport class CatsService {\n  constructor(private readonly repo: CatRepository) {}\n}",
    "options": [
      "CatRepository должен быть глобальной переменной",
      "Конструктор нужно удалить",
      "Он должен реализовать OnModuleInit",
      "CatRepository должен быть зарегистрирован как провайдер в модуле"
    ],
    "correctIndex": 3,
    "explanation": "Nest может удовлетворить типизированный параметр конструктора только если соответствующий провайдер зарегистрирован и виден в модуле.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Что получит контроллер, вызвав add(2, 3) на внедренном CalcService?\n@Injectable()\nexport class CalcService {\n  add(a: number, b: number) { return a + b; }\n}",
    "options": [
      "undefined",
      "Строку 23",
      "Число 5",
      "Promise, который никогда не разрешится"
    ],
    "correctIndex": 2,
    "explanation": "Метод синхронно складывает два числовых аргумента и возвращает 5.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Каков эффект этого кода начальной загрузки?\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  await app.listen(3000);\n}\nbootstrap();",
    "options": [
      "Он создаёт приложение Nest из AppModule и начинает слушать порт 3000",
      "Он только компилирует модули",
      "Он запускает TCP-микросервис на порту 3000",
      "Он регистрирует глобальный фильтр исключений"
    ],
    "correctIndex": 0,
    "explanation": "NestFactory.create строит контейнер приложения, а app.listen запускает HTTP-сервер на заданном порту.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Когда этот сервис выводит ready в лог?\n@Injectable()\nexport class CacheService implements OnModuleInit {\n  onModuleInit() { console.log(\"ready\"); }\n}",
    "options": [
      "На каждый запрос",
      "Один раз после инициализации хост-модуля и его зависимостей",
      "Только когда происходит исключение",
      "При завершении процесса"
    ],
    "correctIndex": 1,
    "explanation": "onModuleInit выполняется один раз после того, как модуль и его импортированные зависимости настроены.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "services"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Что происходит, когда это промежуточное ПО применяется к маршруту?\nexport function logger(req: Request, res: Response, next: NextFunction) {\n  console.log(req.method);\n  next();\n}",
    "options": [
      "Запрос немедленно завершается",
      "Статус ответа становится 404",
      "HTTP-метод записывается в лог, и запрос продолжается",
      "Тело запроса проверяется"
    ],
    "correctIndex": 2,
    "explanation": "Промежуточное ПО записывает метод в лог и вызывает next, что передаёт управление следующему этапу конвейера.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Что возвращается для GET /items/42?\n@Get(\":id\")\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\n  return typeof id;\n}",
    "options": [
      "NaN",
      "42",
      "undefined",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe преобразует параметр пути в число, поэтому typeof id — строка number.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "request-objects"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Что происходит с запросами, защищёнными этим guard-ом?\n@Injectable()\nexport class AuthGuard implements CanActivate {\n  canActivate() { return false; }\n}",
    "options": [
      "Они отклоняются с ответом 403 Forbidden",
      "Они достигают обработчика с неопределёнными данными",
      "Они автоматически перенаправляются на /login",
      "Они вызывают ошибку 500"
    ],
    "correctIndex": 0,
    "explanation": "Возврат false из canActivate запрещает доступ, и Nest отвечает 403 Forbidden.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Что @User() предоставляет обработчику?\nexport const User = createParamDecorator(\n  (_data: unknown, ctx: ExecutionContext) => {\n    const req = ctx.switchToHttp().getRequest();\n    return req.user;\n  }\n);",
    "options": [
      "Объект ответа",
      "Пользователя, прикреплённого к запросу",
      "Текущий экземпляр модуля",
      "Новый JWT-токен"
    ],
    "correctIndex": 1,
    "explanation": "Пользовательский декоратор читает запрос из ExecutionContext и внедряет его свойство user.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Что возвращает read для запроса с Host: example.com?\n@Get(\"headers\")\nread(@Headers(\"host\") host: string) {\n  return host;\n}",
    "options": [
      "Полный объект запроса",
      "JSON-карту всех заголовков",
      "undefined",
      "example.com"
    ],
    "correctIndex": 3,
    "explanation": "Передача имени в @Headers извлекает именно это единственное значение заголовка, здесь — строку хоста.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "routing"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "При активном глобальном ValidationPipe что происходит, когда email недопустим?\nexport class CreateUserDto {\n  @IsEmail()\n  email: string;\n}",
    "options": [
      "Значение молча преобразуется",
      "Свойство всегда удаляется",
      "Возвращается ответ 400 Bad Request",
      "Обработчик выполняется с пустой строкой"
    ],
    "correctIndex": 2,
    "explanation": "ValidationPipe выбрасывает BadRequestException, когда помеченное декоратором свойство DTO не проходит проверку.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Что делает эта опция пайпа?\napp.useGlobalPipes(new ValidationPipe({ whitelist: true }));",
    "options": [
      "Удаляет из DTO свойства без декораторов проверки",
      "Разрешает все неизвестные свойства",
      "Полностью отключает class-validator",
      "Преобразует все значения в строки"
    ],
    "correctIndex": 0,
    "explanation": "При включённом whitelist ValidationPipe удаляет свойства, не имеющие декораторов проверки.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "При включённом ClassSerializerInterceptor что сериализуется?\nexport class UserDto {\n  @Exclude()\n  password: string;\n  @Expose()\n  name: string;\n}",
    "options": [
      "И password, и name",
      "Только name",
      "Только password",
      "Пустой объект"
    ],
    "correctIndex": 1,
    "explanation": "@Exclude удаляет password из сериализованного вывода, а @Expose сохраняет name.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "decorators"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Какой код состояния Nest отправляет по умолчанию?\n@Get()\nfind() {\n  throw new NotFoundException(\"missing\");\n}",
    "options": [
      "200",
      "400",
      "404",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "NotFoundException сопоставляется с HTTP 404, а переданное сообщение становится телом ответа по умолчанию.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Какое влияние этот интерсептор оказывает на ответ?\nexport class TimingInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(tap((v) => v));\n  }\n}",
    "options": [
      "Он блокирует все ответы",
      "Он меняет статус на 201",
      "Он преобразует ответ в строку",
      "Он оставляет значение ответа без изменений, наблюдая за ним"
    ],
    "correctIndex": 3,
    "explanation": "Оператор tap наблюдает за каждым выданным значением и пропускает его дальше без изменения.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "execution-context"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Что делает эта конфигурация модуля?\n@Module({\n  imports: [TypeOrmModule.forRoot({ type: \"sqlite\", database: \"db.sqlite\", autoLoadEntities: true })]\n})\nexport class AppModule {}",
    "options": [
      "Отключает подключение к базе данных",
      "Регистрирует подключение TypeORM с автоматически загружаемыми сущностями",
      "Создаёт REST API для базы данных",
      "Включает кэширование для всех запросов"
    ],
    "correctIndex": 1,
    "explanation": "forRoot регистрирует подключение TypeORM, а autoLoadEntities добавляет сущности, на которые ссылаются модули функциональности.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Какая регистрация провайдера требуется, чтобы этот конструктор разрешился?\n@Injectable()\nexport class UserService {\n  constructor(@InjectRepository(User) private repo: Repository<User>) {}\n}",
    "options": [
      "TypeOrmModule.forFeature([User])",
      "CacheModule.register()",
      "ConfigModule.forRoot()",
      "MulterModule.register()"
    ],
    "correctIndex": 0,
    "explanation": "TypeOrmModule.forFeature регистрирует провайдер репозитория User, который разрешает @InjectRepository.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Что делает этот сервис при запуске?\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleInit {\n  async onModuleInit() { await this.$connect(); }\n}",
    "options": [
      "Удаляет базу данных",
      "Заполняет примеры пользователей",
      "Открывает подключение клиента Prisma",
      "Генерирует схему GraphQL"
    ],
    "correctIndex": 2,
    "explanation": "onModuleInit вызывает $connect, чтобы подключение клиента Prisma было готово до обработки приложением запросов.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Что внедрённая модель позволяет делать сервису?\nconstructor(@InjectModel(Cat.name) private model: Model<Cat>) {}",
    "options": [
      "Отправлять HTTP-запросы",
      "Читать значения конфигурации",
      "Записывать сообщения в лог",
      "Запрашивать и сохранять документы Cat в MongoDB"
    ],
    "correctIndex": 3,
    "explanation": "Внедрённая модель Mongoose предоставляет методы для запроса, создания и обновления документов в коллекции.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Каков наиболее вероятный тип user?\nconst user = await this.repo.findOne({ where: { id: 1 } });",
    "options": [
      "Сущность User или null",
      "HttpException",
      "Только Promise",
      "Количество затронутых строк"
    ],
    "correctIndex": 0,
    "explanation": "Ожидание findOne даёт подходящую сущность или null, когда строка не найдена.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "database"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Что происходит, если второй вызов save выбрасывает исключение?\nawait this.dataSource.manager.transaction(async (manager) => {\n  await manager.save(a);\n  await manager.save(b);\n});",
    "options": [
      "Оба вызова save остаются зафиксированными",
      "Первый вызов save откатывается вместе с транзакцией",
      "Повторяется только a",
      "Ошибка проглатывается"
    ],
    "correctIndex": 1,
    "explanation": "Ошибка внутри обратного вызова транзакции прерывает единицу работы, поэтому более ранние записи откатываются.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Что содержит value, когда ключ отсутствует?\nconst value = await this.cacheManager.get(\"key\");",
    "options": [
      "Пустую строку",
      "0",
      "Сам ключ",
      "undefined или null в зависимости от хранилища"
    ],
    "correctIndex": 3,
    "explanation": "При промахе кэша возвращается отсутствие значения — обычно undefined или null согласно настроенному хранилищу.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Откуда ConfigService обычно читает PORT?\nconstructor(private config: ConfigService) {}\ngetPort() { return this.config.get<string>(\"PORT\"); }",
    "options": [
      "Только из флагов командной строки",
      "Только из жёстко прописанных значений",
      "Из переменных окружения, загруженных ConfigModule",
      "Из заголовков HTTP-ответа"
    ],
    "correctIndex": 2,
    "explanation": "ConfigService предоставляет переменные окружения и другие загруженные источники конфигурации по ключу.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Что включается в вывод регистратора по умолчанию?\nprivate readonly logger = new Logger(CatsService.name);\nthis.logger.log(\"created\");",
    "options": [
      "Имя контекста CatsService и сообщение",
      "Только стек вызовов",
      "Тело запроса",
      "JSON-дамп всех провайдеров"
    ],
    "correctIndex": 0,
    "explanation": "Logger печатает метку времени, уровень лога, контекст, переданный в его конструктор, и сообщение.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "В JWT-стратегии Passport куда помещается возвращаемый объект?\nasync validate(payload: any) {\n  return { userId: payload.sub, username: payload.username };\n}",
    "options": [
      "В заголовки ответа",
      "В запрос как req.user",
      "В глобальный кэш",
      "В базу данных"
    ],
    "correctIndex": 1,
    "explanation": "Passport присваивает значение, возвращённое validate, свойству user запроса для последующих guard-ов и обработчиков.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Что здесь означает возврат true?\nconst roles = this.reflector.get<string[]>(\"roles\", context.getHandler());\nif (!roles) return true;",
    "options": [
      "Маршрут удаляется",
      "Запрос записывается в лог",
      "Доступ разрешён при отсутствии метаданных ролей",
      "Отправляется ответ 401"
    ],
    "correctIndex": 2,
    "explanation": "Возврат true из CanActivate разрешает запрос, и здесь незащищённые обработчики пропускаются дальше.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "execution-context"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Что происходит, когда клиент отправляет chat с hello?\n@SubscribeMessage(\"chat\")\nhandleMessage(@MessageBody() data: string) {\n  return data;\n}",
    "options": [
      "Ничего, событие игнорируется",
      "Выбрасывается ошибка 404",
      "Сообщение сохраняется в базу данных",
      "Обработчик отвечает hello по событию chat"
    ],
    "correctIndex": 3,
    "explanation": "Возвращаемое обработчиком шлюза значение по умолчанию отправляется клиенту обратно по тому же шаблону сообщения.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets",
      "decorators"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Что определяет этот резолвер?\n@Resolver(() => Cat)\nexport class CatsResolver {\n  @Query(() => [Cat])\n  cats() { return []; }\n}",
    "options": [
      "GraphQL-запрос с именем cats, возвращающий список Cat",
      "REST-эндпоинт GET /cats",
      "WebSocket-шлюз",
      "Миграцию базы данных"
    ],
    "correctIndex": 0,
    "explanation": "В GraphQL с подходом code-first @Query объявляет корневое поле запроса, типом возврата которого является список Cat.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "decorators"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Как часто выполняется handleCron?\n@Cron(\"0 * * * *\")\nhandleCron() {\n  console.log(\"tick\");\n}",
    "options": [
      "Каждую секунду",
      "В начале каждого часа",
      "Каждую минуту",
      "Один раз в день в полночь"
    ],
    "correctIndex": 1,
    "explanation": "Выражение 0 * * * * срабатывает в нулевую минуту каждого часа.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Что делает этот вызов?\nawait this.emailQueue.add(\"welcome\", { userId: 42 });",
    "options": [
      "Немедленно отправляет письмо",
      "Удаляет задачу из очереди",
      "Добавляет задачу welcome с полезной нагрузкой для обработки воркером",
      "Регистрирует новое cron-выражение"
    ],
    "correctIndex": 2,
    "explanation": "Queue.add ставит именованную задачу с данными в очередь; зарегистрированный процессор обрабатывает её асинхронно.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Что возвращает module.get(CalcService)?\nconst module = await Test.createTestingModule({ providers: [CalcService] }).compile();\nconst service = module.get(CalcService);",
    "options": [
      "Конструктор TestingModule",
      "undefined до вызова init",
      "Поддельный HTTP-сервер",
      "Экземпляр CalcService, разрешённый из тестового контейнера"
    ],
    "correctIndex": 3,
    "explanation": "После compile метод get разрешает экземпляр провайдера из контейнера тестового модуля.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "dependency-injection"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Что делает этот сквозной тест?\nconst res = await request(app.getHttpServer())\n  .get(\"/cats\")\n  .expect(200);",
    "options": [
      "Отправляет GET /cats на HTTP-сервер Nest и проверяет статус 200",
      "Запускает слушатель микросервиса",
      "Компилирует исходный код TypeScript",
      "Регистрирует глобальный фильтр"
    ],
    "correctIndex": 0,
    "explanation": "supertest отправляет настоящий запрос к базовому HTTP-серверу, а expect проверяет код состояния.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Какая команда CLI создала этот пустой класс модуля?\n// nest g module users\n@Module({})\nexport class UsersModule {}",
    "options": [
      "nest g module users",
      "nest g service users",
      "nest build users",
      "nest start users"
    ],
    "correctIndex": 0,
    "explanation": "Команда nest generate module создаёт класс, помеченный декоратором @Module, и регистрирует его в проекте.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "modules"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Где отдаётся сгенерированная документация?\nconst document = SwaggerModule.createDocument(app, config);\nSwaggerModule.setup(\"api\", app, document);",
    "options": [
      "На /docs",
      "На /swagger",
      "На /api",
      "На /openapi.json"
    ],
    "correctIndex": 2,
    "explanation": "Первый аргумент setup — это путь, по которому предоставляются Swagger UI и документ.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Что делает этот обработчик микросервиса?\n@MessagePattern(\"sum\")\nsum(@Payload() data: number[]) {\n  return data.reduce((a, b) => a + b, 0);\n}",
    "options": [
      "Обрабатывает GET /sum",
      "Слушает пространство имён WebSocket",
      "Публикует событие всем клиентам",
      "Отвечает на сообщение sum суммой полезной нагрузки"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик шаблона сообщения получает полезную нагрузку, а его возвращаемое значение отправляется обратно как ответ.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices",
      "decorators"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Что этот код получает в HTTP guard-е?\nconst http = context.switchToHttp();\nconst req = http.getRequest();",
    "options": [
      "Репозиторий базы данных",
      "Базовый объект HTTP-запроса",
      "Контейнер модулей",
      "Код состояния ответа"
    ],
    "correctIndex": 1,
    "explanation": "switchToHttp предоставляет специфичные для HTTP помощники, а getRequest возвращает платформенный объект запроса.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Каков эффект этой строки начальной загрузки?\napp.useGlobalFilters(new AllExceptionsFilter());",
    "options": [
      "Все необработанные исключения обрабатывает AllExceptionsFilter",
      "Все маршруты требуют аутентификации",
      "Все ответы кэшируются",
      "Все пайпы отключаются"
    ],
    "correctIndex": 0,
    "explanation": "Глобальный фильтр применяется к каждому маршруту, зарегистрированному в приложении.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Для чего нужен этот метод forRoot?\nstatic forRoot(options: Options): DynamicModule {\n  return { module: LibModule, providers: [{ provide: OPTIONS, useValue: options }], exports: [OPTIONS] };\n}",
    "options": [
      "Чтобы зарегистрировать глобальный фильтр исключений",
      "Чтобы выполнить начальную загрузку HTTP-сервера",
      "Чтобы настроить и экспортировать провайдер, чтобы импортирующие модули могли внедрять опции",
      "Чтобы сгенерировать метаданные OpenAPI"
    ],
    "correctIndex": 2,
    "explanation": "Динамический модуль строит провайдеры из опций вызывающего кода и экспортирует их потребителям, которые его импортируют.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Что возвращает create для POST-тела с именем Ana?\n@Post()\ncreate(@Body() dto: CreateUserDto) {\n  return dto;\n}",
    "options": [
      "Пустой объект",
      "Строку Ana",
      "Ответ 404",
      "Разобранный объект тела запроса"
    ],
    "correctIndex": 3,
    "explanation": "@Body() передаёт разобранное тело запроса, которое обработчик возвращает напрямую.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "request-objects"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Что включает опция transform: true?\napp.useGlobalPipes(new ValidationPipe({ transform: true }));",
    "options": [
      "Проверка пропускается",
      "Обычные объекты запроса преобразуются в экземпляры классов DTO",
      "Все маршруты становятся POST",
      "Исключения преобразуются в ошибки 500"
    ],
    "correctIndex": 1,
    "explanation": "При включённом transform class-transformer преобразует обычные полезные нагрузки в экземпляры DTO перед проверкой.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Когда AuthGuard выполняется для GET /me?\n@UseGuards(AuthGuard)\n@Get(\"me\")\nme() { return \"ok\"; }",
    "options": [
      "Перед выполнением обработчика me",
      "После отправки ответа",
      "Только во время инициализации модуля",
      "Только когда выбрасывается исключение"
    ],
    "correctIndex": 0,
    "explanation": "Guard-ы выполняются после промежуточного ПО, но перед интерсепторами, пайпами и обработчиком маршрута.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Что происходит с запросом без заголовка authorization?\nexport function auth(req: any, res: any, next: () => void) {\n  if (!req.headers.authorization) return res.status(401).send();\n  next();\n}",
    "options": [
      "Он продолжается к обработчику",
      "Он перенаправляется на /login",
      "Он получает ответ 401 и не достигает обработчика",
      "Он выбрасывает ошибку 500"
    ],
    "correctIndex": 2,
    "explanation": "Завершение ответа кодом 401 не даёт вызвать next, поэтому запрос никогда не достигает обработчика.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Что возвращает @CurrentUser(\"id\")?\nexport const CurrentUser = createParamDecorator(\n  (data: string, ctx: ExecutionContext) => {\n    const req = ctx.switchToHttp().getRequest();\n    return data ? req.user[data] : req.user;\n  }\n);",
    "options": [
      "Весь объект запроса",
      "Тело ответа",
      "Новую запись пользователя",
      "Свойство id объекта req.user"
    ],
    "correctIndex": 3,
    "explanation": "Поскольку data равно id, декоратор индексирует req.user этим ключом и внедряет значение id.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Почему Nest не отправляет возвращаемое значение из этого обработчика?\n@Get(\"download\")\ndownload(@Res() res: Response) {\n  res.download(\"file.txt\");\n}",
    "options": [
      "Потому что @Res() передаёт управление ответом обработчику",
      "Потому что обработчики GET никогда не возвращают значения",
      "Потому что файл отсутствует",
      "Потому что res.download асинхронен"
    ],
    "correctIndex": 0,
    "explanation": "Внедрение @Res() без passthrough делает обработчик ответственным за ответ, поэтому Nest автоматически ничего не отправляет.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "При включённом ValidationPipe какая полезная нагрузка проходит проверку?\nexport class CreateUserDto {\n  @IsEmail()\n  @IsNotEmpty()\n  email: string;\n}",
    "options": [
      "{ email: 123 }",
      "{ email: \"user@example.com\" }",
      "{ email: \"\" }",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "Только непустая строка с допустимым форматом email удовлетворяет обоим декораторам.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Когда вызывается этот хук?\nasync beforeApplicationShutdown(signal?: string) {\n  await this.db.close();\n}",
    "options": [
      "Когда импортируется новый модуль",
      "На каждый запрос",
      "Сразу после начальной загрузки",
      "Когда приложение получает сигнал завершения и начинает останавливаться"
    ],
    "correctIndex": 3,
    "explanation": "beforeApplicationShutdown выполняется при запросе завершения, до уничтожения модулей.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Какой URL достигает обработчика, объявленного с @Get(\"x\") в контроллере cats?\nconst app = await NestFactory.create(AppModule);\napp.setGlobalPrefix(\"api\");\napp.enableCors();\nawait app.listen(3000);",
    "options": [
      "http://localhost:3000/cats/x",
      "http://localhost:3000/api",
      "http://localhost:3000/api/cats/x",
      "http://localhost:3000/x"
    ],
    "correctIndex": 2,
    "explanation": "Глобальный префикс добавляется в начало каждого маршрута, поэтому путь контроллера становится /api/cats/x.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "routing"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Какая опция включает проверки class-validator для входящих тел запросов в Nest?",
    "options": [
      "Вызов app.enableValidation() во время начальной загрузки",
      "Добавление @Validate() к классу контроллера",
      "Глобальная регистрация ValidationPipe или его регистрация на маршруте через new ValidationPipe()",
      "Установка validation: true в метаданных @Module"
    ],
    "correctIndex": 2,
    "explanation": "ValidationPipe оценивает декораторы class-validator на DTO при привязке тела запроса. Его можно зарегистрировать глобально через useGlobalPipes или локально через @UsePipes.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Что делает ValidationPipe при настроенном whitelist: true?",
    "options": [
      "Удаляет из DTO свойства, не имеющие декораторов проверки",
      "Преобразует все значения тела в строки",
      "Отклоняет каждый запрос, имеющий тело",
      "Переименовывает все свойства DTO в нижний регистр"
    ],
    "correctIndex": 0,
    "explanation": "При включённом whitelist проверка удаляет свойства, не помеченные декораторами в классе DTO. Добавление forbidNonWhitelisted приводит к тому, что такие свойства вызывают ошибку вместо молчаливого удаления.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Какова основная цель класса DTO в NestJS?",
    "options": [
      "Настраивать порт HTTP-сервера",
      "Заменять необходимость в провайдерах",
      "Объявлять только подписки GraphQL",
      "Определять форму и правила проверки данных, передаваемых между слоями"
    ],
    "correctIndex": 3,
    "explanation": "DTO описывают ожидаемую форму данных запроса или ответа и могут нести метаданные проверки и сериализации. Они помогают явно обозначать границы контроллеров.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Какой интерсептор применяет декораторы class-transformer, такие как @Exclude, к исходящим ответам?",
    "options": [
      "CacheInterceptor",
      "ClassSerializerInterceptor",
      "LoggingInterceptor",
      "TimeoutInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor вызывает class-transformer, чтобы преобразовать возвращаемое значение с использованием метаданных DTO или сущности. Именно благодаря этому @Exclude и @Expose влияют на ответы.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Каков эффект @Exclude() на свойстве сущности?",
    "options": [
      "Свойство удаляется из базы данных",
      "Столбец становится допускающим null",
      "Свойство опускается в сериализованном выводе",
      "Свойство больше нельзя прочитать в коде сервиса"
    ],
    "correctIndex": 2,
    "explanation": "Декоратор @Exclude из class-transformer помечает свойство, которое нужно пропустить при преобразовании объекта в обычный ответ. Само значение при этом продолжает существовать внутри приложения.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Какой встроенный пайп проверяет, что параметр маршрута можно преобразовать в число?",
    "options": [
      "ParseIntPipe",
      "DefaultValuePipe",
      "ParseArrayPipe",
      "ValidationPipe"
    ],
    "correctIndex": 0,
    "explanation": "ParseIntPipe разбирает входящее значение в число и выбрасывает BadRequestException при неудачном преобразовании. Его обычно применяют к значениям @Param или @Query.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Какой базовый класс должно расширять пользовательское HTTP-исключение в NestJS?",
    "options": [
      "Error",
      "ExceptionFilter",
      "BadRequestException",
      "HttpException"
    ],
    "correctIndex": 3,
    "explanation": "HttpException является базой для ошибок с учётом HTTP и несёт код состояния и тело ответа. Встроенные исключения Nest, такие как NotFoundException, происходят от него.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Что делает @Catch() без аргументов?",
    "options": [
      "Перехватывает только экземпляры HttpException",
      "Перехватывает все выбрасываемые исключения",
      "Отключает обработку исключений для контроллера",
      "Перехватывает только ошибки базы данных"
    ],
    "correctIndex": 1,
    "explanation": "Пустой @Catch() регистрирует фильтр для каждого типа исключений. Передача конкретных классов ограничивает фильтр этими исключениями.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters",
      "global-filters"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Как обычно регистрируются глобальные фильтры исключений в Nest?",
    "options": [
      "Добавлением фильтров в файл tsconfig",
      "Через @Global() на классе фильтра",
      "Через app.useGlobalFilters(new MyFilter())",
      "Экспортом фильтра из AppModule"
    ],
    "correctIndex": 2,
    "explanation": "Глобальные фильтры регистрируются на экземпляре приложения через useGlobalFilters или предоставляются как токены APP_FILTER. Они применяются к каждому маршруту в приложении.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "В какой момент интерсептор выполняет свой код после возврата обработчика?",
    "options": [
      "Через Observable, возвращаемый next.handle()",
      "Никогда, интерсепторы выполняются только перед обработчиками",
      "На этапе проверки пайпов",
      "После того как ответ уже отправлен клиенту"
    ],
    "correctIndex": 0,
    "explanation": "Интерсепторы оборачивают вызов обработчика в Observable RxJS, поэтому операторы вроде map или tap могут преобразовать или наблюдать результат до того, как он достигнет клиента.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Какой оператор RxJS преобразует значение, выданное обработчиком интерсептора Nest?",
    "options": [
      "filter",
      "delay",
      "take",
      "map"
    ],
    "correctIndex": 3,
    "explanation": "map применяет функцию к каждому выданному значению, поэтому next.handle().pipe(map(data => data.value)) меняет тело ответа. filter подавлял бы значения вместо их изменения.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Что должен реализовать класс, чтобы использоваться как guard в Nest?",
    "options": [
      "OnModuleInit",
      "CanActivate",
      "NestInterceptor",
      "PipeTransform"
    ],
    "correctIndex": 1,
    "explanation": "Guard-ы реализуют CanActivate и возвращают логическое значение или Promise логического значения. Возврат false заставляет Nest выбросить ForbiddenException.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "authorization"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "В каком порядке выполняются middleware, guard-ы и пайпы для запроса?",
    "options": [
      "Пайпы, guard-ы, middleware",
      "Guard-ы, middleware, пайпы",
      "Middleware, затем guard-ы, затем пайпы перед обработчиком",
      "Middleware, затем пайпы, затем guard-ы"
    ],
    "correctIndex": 2,
    "explanation": "Middleware выполняется первым в цепочке запроса, затем guard-ы решают вопрос о доступе, а пайпы выполняются непосредственно перед вызовом метода обработчика.",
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
    "question": "Какая фабрика создаёт пользовательский декоратор параметра в NestJS?",
    "options": [
      "createParamDecorator",
      "createGuard",
      "SetMetadata",
      "Injectable"
    ],
    "correctIndex": 0,
    "explanation": "createParamDecorator строит декоратор, который извлекает значение из ExecutionContext и внедряет его в параметр обработчика.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Что требуется, чтобы провайдер из модуля A можно было внедрить в модуль B?",
    "options": [
      "Ничего, все провайдеры по умолчанию глобальны",
      "Модуль B должен повторно объявить провайдер как контроллер",
      "Класс провайдера должен называться с суффиксом Injectable",
      "Модуль A должен экспортировать провайдер, а модуль B должен импортировать модуль A"
    ],
    "correctIndex": 3,
    "explanation": "Nest изолирует провайдеры внутри модулей. Только экспортируемые провайдеры видны модулям, импортирующим владеющий модуль.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Какой синтаксис провайдера создаёт значение во время выполнения с помощью фабричной функции?",
    "options": [
      "useClass",
      "useFactory",
      "useValue",
      "useExisting"
    ],
    "correctIndex": 1,
    "explanation": "useFactory запускает функцию для создания значения провайдера и может объявлять зависимости в массиве inject. useValue вместо этого передаёт статическое значение.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Какой токен Nest по умолчанию использует для разрешения зависимости конструктора?",
    "options": [
      "Строку имени класса",
      "Путь к файлу класса",
      "Тип параметра",
      "Порядок параметра"
    ],
    "correctIndex": 2,
    "explanation": "Nest читает метаданные design:paramtypes, чтобы сопоставить параметры конструктора с зарегистрированными провайдерами. Для токенов, не являющихся классами, декоратор @Inject задаёт явный токен.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Какой декоратор помечает класс как внедряемый в Nest?",
    "options": [
      "@Injectable",
      "@Component",
      "@Service",
      "@Bean"
    ],
    "correctIndex": 0,
    "explanation": "@Injectable прикрепляет метаданные, необходимые Nest для создания и внедрения провайдера. Классы без него не могут быть разрешены контейнером.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Какой декоратор объединяет префикс пути с методами обработчиков в классе?",
    "options": [
      "@Module",
      "@Injectable",
      "@Get",
      "@Controller"
    ],
    "correctIndex": 3,
    "explanation": "@Controller регистрирует класс как обработчик запросов, а его аргумент становится префиксом маршрута для всех декораторов методов в этом классе.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Какой декоратор извлекает именованный сегмент URL, такой как :id, из запроса?",
    "options": [
      "@Query",
      "@Param",
      "@Body",
      "@Headers"
    ],
    "correctIndex": 1,
    "explanation": "@Param читает параметры маршрута, объявленные в пути, а @Query читает значения строки запроса, и @Body читает полезную нагрузку запроса.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "request-objects"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Какой декоратор даёт обработчику доступ к базовому платформенному объекту запроса?",
    "options": [
      "@Res",
      "@Next",
      "@Req",
      "@Session"
    ],
    "correctIndex": 2,
    "explanation": "@Req внедряет исходный объект запроса, чтобы можно было читать заголовки, cookie и другие низкоуровневые детали. Декораторы, специфичные для фреймворка, предлагают более переносимую альтернативу.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Какая фабричная функция создаёт экземпляр приложения Nest?",
    "options": [
      "NestFactory.create",
      "new NestApplication()",
      "createApp()",
      "NestFactory.listen"
    ],
    "correctIndex": 0,
    "explanation": "NestFactory.create строит контейнер приложения из корневого модуля. Возвращённое приложение затем предоставляет listen, useGlobalPipes и другие методы настройки.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Какой хук жизненного цикла выполняется после инициализации всех модулей?",
    "options": [
      "onModuleDestroy",
      "beforeApplicationShutdown",
      "onModuleInit",
      "onApplicationBootstrap"
    ],
    "correctIndex": 3,
    "explanation": "onModuleInit выполняется, когда зависимости модуля готовы, а onApplicationBootstrap — после инициализации каждого модуля. Хуки завершения выполняются позже в отдельном порядке.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Какой пакет Nest рекомендует как ORM-интеграцию для SQL-баз данных?",
    "options": [
      "Express через @nestjs/platform-express",
      "TypeORM через @nestjs/typeorm",
      "Socket.IO через @nestjs/websockets",
      "Jest через @nestjs/testing"
    ],
    "correctIndex": 1,
    "explanation": "Пакет @nestjs/typeorm подключает TypeORM к системе внедрения зависимостей. Для других слоёв данных также задокументированы интеграции Prisma и Mongoose.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Какая функция регистрирует подключение TypeORM в корневом модуле?",
    "options": [
      "TypeOrmModule.register",
      "TypeOrmModule.forFeature",
      "TypeOrmModule.forRoot",
      "TypeOrmModule.create"
    ],
    "correctIndex": 2,
    "explanation": "TypeOrmModule.forRoot настраивает источник данных один раз для приложения. Модули функциональности используют forFeature для регистрации репозиториев сущностей.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Какой декоратор помечает класс как сущность TypeORM?",
    "options": [
      "@Entity",
      "@Table",
      "@Model",
      "@Collection"
    ],
    "correctIndex": 0,
    "explanation": "@Entity сопоставляет класс таблице базы данных, а декораторы @Column определяют его столбцы. Nest может внедрять репозитории для зарегистрированных классов сущностей.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Какова обычная роль PrismaService в приложении Nest?",
    "options": [
      "Генерировать HTTP-контроллеры",
      "Заменять систему модулей",
      "Исключительно сериализовать ответы",
      "Расширять PrismaClient и управлять подключением к базе данных как провайдер"
    ],
    "correctIndex": 3,
    "explanation": "PrismaService расширяет PrismaClient и регистрируется как внедряемый провайдер. Он обычно подключается при инициализации модуля и отключается при завершении работы.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Какая функция регистрирует модели Mongoose для использования в модуле функциональности?",
    "options": [
      "MongooseModule.forRoot",
      "MongooseModule.forFeature",
      "MongooseModule.connect",
      "MongooseModule.registerModel"
    ],
    "correctIndex": 1,
    "explanation": "forRoot настраивает подключение к MongoDB, а forFeature предоставляет внедряемые токены моделей для схем. Затем модели внедряются через @InjectModel.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Что @InjectRepository(Cat) предоставляет сервису Nest?",
    "options": [
      "Новое подключение к базе данных",
      "HTTP-клиент для кошек",
      "Репозиторий TypeORM для сущности Cat",
      "Пайп проверки"
    ],
    "correctIndex": 2,
    "explanation": "@InjectRepository разрешает репозиторий, зарегистрированный для сущности через TypeOrmModule.forFeature. Репозиторий предоставляет методы find, save и другие методы сохранения.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Какие гарантии предоставляет транзакция базы данных?",
    "options": [
      "Все операции в ней фиксируются вместе или откатываются вместе",
      "Каждый запрос выполняется параллельно",
      "Данные кэшируются навсегда",
      "HTTP-запросы шифруются"
    ],
    "correctIndex": 0,
    "explanation": "Транзакции группируют несколько записей, чтобы они либо успешно завершились как единое целое, либо были откачены при неудаче. TypeORM предоставляет их через API источника данных или query runner.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Какой модуль предоставляет кэширование в памяти в NestJS?",
    "options": [
      "HttpModule",
      "ConfigModule",
      "ScheduleModule",
      "CacheModule"
    ],
    "correctIndex": 3,
    "explanation": "CacheModule регистрирует менеджер кэша, который могут использовать интерсепторы и сервисы. Его можно настроить с глобальным значением по умолчанию и временем жизни для каждого маршрута.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Какой декоратор переопределяет время жизни кэша для одного маршрута контроллера?",
    "options": [
      "@CacheKey",
      "@CacheTTL",
      "@Cacheable",
      "@InvalidateCache"
    ],
    "correctIndex": 1,
    "explanation": "@CacheTTL задаёт время жизни, специфичное для маршрута, когда активен CacheInterceptor. @CacheKey вместо этого настраивает сгенерированный ключ.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Какой модуль загружает переменные .env в приложение Nest?",
    "options": [
      "EnvModule",
      "DotenvModule",
      "ConfigModule",
      "SettingsModule"
    ],
    "correctIndex": 2,
    "explanation": "ConfigModule.forRoot загружает переменные окружения и предоставляет их через ConfigService. Установка isGlobal позволяет не импортировать его в каждый модуль функциональности.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Какой сервис читает значения конфигурации по ключу в NestJS?",
    "options": [
      "ConfigService",
      "EnvService",
      "SettingsService",
      "ProcessService"
    ],
    "correctIndex": 0,
    "explanation": "ConfigService.get читает значения из загруженных переменных окружения и других настроенных источников. Его можно внедрять везде, где нужна конфигурация.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Какой класс является регистратором по умолчанию, предоставляемым NestJS?",
    "options": [
      "Console",
      "Log4js",
      "Winston",
      "Logger"
    ],
    "correctIndex": 3,
    "explanation": "Nest поставляется со встроенным классом Logger с методами log, error, warn, debug и verbose. Пользовательские регистраторы можно передавать в app.useLogger.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Какой уровень лога предназначен для подробного диагностического вывода, который обычно скрыт?",
    "options": [
      "error",
      "debug",
      "warn",
      "fatal"
    ],
    "correctIndex": 1,
    "explanation": "Сообщения debug обычно отфильтровываются, если конфигурация уровня лога не включает их. Nest также поддерживает verbose как ещё более подробный уровень.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Какой пакет Nest предоставляет интеграцию с Passport?",
    "options": [
      "только @nestjs/jwt",
      "@nestjs/websockets",
      "@nestjs/passport",
      "@nestjs/cache-manager"
    ],
    "correctIndex": 2,
    "explanation": "@nestjs/passport оборачивает стратегии Passport как внедряемые провайдеры и предоставляет миксин AuthGuard. Подписание JWT обрабатывается отдельно пакетом @nestjs/jwt.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Какой помощник читает метаданные, прикреплённые пользовательским декоратором, таким как @Roles?",
    "options": [
      "Reflector",
      "Validator",
      "Serializer",
      "CacheManager"
    ],
    "correctIndex": 0,
    "explanation": "Reflector.getAllAndOverride читает метаданные текущего класса и обработчика. Guard-ы обычно используют его, чтобы сравнить требуемые роли с ролью пользователя.",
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
    "question": "Какой декоратор объявляет класс как WebSocket-шлюз?",
    "options": [
      "@Controller",
      "@Socket",
      "@SubscribeMessage",
      "@WebSocketGateway"
    ],
    "correctIndex": 3,
    "explanation": "@WebSocketGateway помечает провайдер, обрабатывающий события в реальном времени, а @SubscribeMessage привязывает отдельные обработчики сообщений внутри него.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Какой декоратор открывает резолвер запроса в GraphQL с подходом code-first?",
    "options": [
      "@Get",
      "@Query",
      "@Resolve",
      "@GraphQL"
    ],
    "correctIndex": 1,
    "explanation": "В GraphQL с подходом code-first @Query на методе резолвера определяет корневое поле запроса, а его тип возврата берётся из метаданных TypeScript.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Какой декоратор запускает метод по cron-выражению?",
    "options": [
      "@Interval",
      "@Timeout",
      "@Cron",
      "@Schedule"
    ],
    "correctIndex": 2,
    "explanation": "@Cron принимает cron-выражение или константу CronExpression и вызывает метод по этому расписанию. Сначала нужно импортировать ScheduleModule.forRoot.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Какой декоратор помечает метод как процессор очереди Bull?",
    "options": [
      "@Process",
      "@Queue",
      "@Worker",
      "@Job"
    ],
    "correctIndex": 0,
    "explanation": "@Process регистрирует метод как обработчик задач именованной очереди. Задачи добавляются через экземпляр Queue или клиентский прокси.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Какая утилита строит тестовый модуль из провайдеров и контроллеров?",
    "options": [
      "ModuleBuilder",
      "NestFactory.createTesting",
      "TestingModule.create",
      "Test.createTestingModule"
    ],
    "correctIndex": 3,
    "explanation": "Test.createTestingModule из @nestjs/testing компилирует изолированный контейнер модуля. Полученный модуль может разрешать провайдеры через get.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Какой помощник отправляет HTTP-запросы к приложению Nest в сквозном тесте?",
    "options": [
      "jest.fn",
      "supertest",
      "axios-mock",
      "mockRequest"
    ],
    "correctIndex": 1,
    "explanation": "supertest принимает HTTP-сервер, возвращаемый app.getHttpServer(), и позволяет выстраивать цепочки ожиданий, такие как expect(200). Он задействует полный стек маршрутизации и промежуточного ПО.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Какая команда CLI создаёт контроллер с именем cats из шаблона?",
    "options": [
      "nest new controller cats",
      "nest build controller cats",
      "nest generate controller cats",
      "nest add controller cats"
    ],
    "correctIndex": 2,
    "explanation": "Команда nest generate controller cats, или nest g co cats, создаёт файл контроллера и обновляет модуль. CLI также может генерировать сервисы, модули и пайпы.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Какая функция генерирует документ OpenAPI из приложения Nest?",
    "options": [
      "SwaggerModule.createDocument",
      "SwaggerModule.setup",
      "OpenApiModule.generate",
      "app.createSwagger"
    ],
    "correctIndex": 0,
    "explanation": "SwaggerModule.createDocument строит объект документа, а SwaggerModule.setup отдаёт его через Swagger UI по выбранному пути.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Какой декоратор обрабатывает шаблон сообщения в контроллере микросервиса Nest?",
    "options": [
      "@EventPattern",
      "@Get",
      "@Payload",
      "@MessagePattern"
    ],
    "correctIndex": 3,
    "explanation": "@MessagePattern привязывает обработчик к сообщениям запрос-ответ, а @EventPattern обрабатывает события без ответа (fire-and-forget).",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Какой метод ExecutionContext возвращает объект HTTP-запроса?",
    "options": [
      "ctx.getRequest()",
      "ctx.switchToHttp().getRequest()",
      "ctx.getArgs()",
      "ctx.switchToRpc().getRequest()"
    ],
    "correctIndex": 1,
    "explanation": "switchToHttp сужает общий контекст до HTTP, а getRequest возвращает платформенный запрос. Это сохраняет переиспользуемость guard-ов и интерсепторов между транспортами.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "request-objects"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Что делает transform: true в ValidationPipe?",
    "options": [
      "Пропускает всю проверку",
      "Шифрует тела запросов",
      "Преобразует полезные нагрузки в экземпляры класса DTO",
      "Преобразует все ответы в строки"
    ],
    "correctIndex": 2,
    "explanation": "При включённом transform class-transformer строит экземпляры DTO, чтобы были доступны значения по умолчанию и методы класса. Это также влияет на значение, передаваемое обработчику.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Как можно предоставлять разные поля ответа для разных вызывающих?",
    "options": [
      "Используя группы сериализации с @Expose и @Exclude",
      "Создав два контроллера с одним и тем же маршрутом",
      "Включив CORS",
      "Используя @Body на ответе"
    ],
    "correctIndex": 0,
    "explanation": "Группы class-transformer позволяют включать или исключать свойства при каждом преобразовании. ClassSerializerInterceptor можно передать активные группы для запроса.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Что происходит, когда тело содержит { name: \"Ann\", role: \"admin\" }?\\nclass CreateDto {\\n  @IsString() name: string;\\n}\\n@Post()\\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: CreateDto) {\\n  return dto;\\n}",
    "options": [
      "Возвращаются оба поля",
      "name удаляется из dto",
      "role удаляется из dto",
      "Выбрасывается ошибка валидации"
    ],
    "correctIndex": 2,
    "explanation": "whitelist вырезает свойства без декоратора валидации, поэтому role отбрасывается, а помеченное декоратором name остаётся. Без forbidNonWhitelisted ошибка не возникает.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "При активном ValidationPipe какое тело будет принято?\\nclass UserDto {\\n  @IsEmail() email: string;\\n  @MinLength(6) password: string;\\n}\\n@Post()\\nsignup(@Body() dto: UserDto) { return dto; }",
    "options": [
      "{ email: \"not-an-email\", password: \"123456\" }",
      "{ email: \"a@b.com\", password: \"12345\" }",
      "{ email: \"a@b.com\" }",
      "{ email: \"a@b.com\", password: \"123456\" }"
    ],
    "correctIndex": 3,
    "explanation": "IsEmail принимает допустимый адрес, а MinLength(6) требует не менее шести символов. Остальные тела нарушают хотя бы один декоратор.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Какое свойство появится в ответе?\\nclass UserEntity {\\n  @Exclude() password: string;\\n  @Expose() name: string;\\n}\\n@UseInterceptors(ClassSerializerInterceptor)\\n@Get()\\nme() { return new UserEntity(); }",
    "options": [
      "И password, и name",
      "Только name",
      "Только password",
      "Ни одно свойство"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor применяет метаданные class-transformer, поэтому password исключается, а name включается в сериализованный ответ.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "При включённом ClassSerializerInterceptor какой будет результат?\\nclass UserDto {\\n  @Exclude({ toPlainOnly: true }) secret: string;\\n  name: string;\\n}\\n@Get()\\nuser(): UserDto { return Object.assign(new UserDto(), { secret: \"x\", name: \"Ann\" }); }",
    "options": [
      "{ name: \"Ann\" }",
      "{ secret: \"x\", name: \"Ann\" }",
      "{ secret: \"x\" }",
      "Пустой объект"
    ],
    "correctIndex": 0,
    "explanation": "toPlainOnly убирает secret при преобразовании экземпляра класса в обычный объект ответа. Внутри приложения значение по-прежнему присутствует.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Что этот фильтр отправляет при NotFoundException?\\n@Catch(HttpException)\\nclass MyFilter implements ExceptionFilter {\\n  catch(exception: HttpException, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse()\\n      .status(exception.getStatus()).send({ ok: false });\\n  }\\n}",
    "options": [
      "500 с телом ошибки Nest по умолчанию",
      "200 с пустым телом",
      "404 с телом { ok: false }",
      "Ничего, запрос зависает"
    ],
    "correctIndex": 2,
    "explanation": "Фильтр читает статус исключения через getStatus, поэтому NotFoundException отображается в 404. Затем он отправляет собственное JSON-тело через HTTP-ответ.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Какой класс исключения по умолчанию даёт HTTP 400?\\n@Get()\\nfail() {\\n  throw new BadRequestException(\"bad input\");\\n}",
    "options": [
      "UnauthorizedException",
      "InternalServerErrorException",
      "NotFoundException",
      "BadRequestException"
    ],
    "correctIndex": 3,
    "explanation": "BadRequestException отображается в HTTP 400, а его сообщение становится частью тела ответа по умолчанию. Nest обрабатывает его автоматически без пользовательского фильтра.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Как активировать этот фильтр для всего приложения?\\n@Catch()\\nclass AllFilter implements ExceptionFilter {\\n  catch(exception: unknown, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(500).send(\"error\");\\n  }\\n}",
    "options": [
      "app.useGlobalPipes(new AllFilter())",
      "app.useGlobalFilters(new AllFilter())",
      "Добавить @UseInterceptors(AllFilter) в AppModule",
      "Вызвать AllFilter.register()"
    ],
    "correctIndex": 1,
    "explanation": "useGlobalFilters регистрирует фильтр на экземпляре приложения, и он применяется к каждому маршруту. В качестве альтернативы его можно предоставить через токен APP_FILTER.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Какое тело ответа вернётся?\\n@Injectable()\\nclass WrapInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    return next.handle().pipe(map(data => ({ data, ok: true })));\\n  }\\n}\\n@UseInterceptors(WrapInterceptor)\\n@Get()\\nlist() { return [1, 2]; }",
    "options": [
      "{ data: [1, 2], ok: true }",
      "[1, 2]",
      "{ ok: true }",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "map преобразует выданный обработчиком результат в объект-обёртку перед отправкой ответа. Обработчик при этом по-прежнему возвращает исходный массив.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Когда выполняется строка логирования?\\n@Injectable()\\nclass TimingInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    const start = Date.now();\\n    return next.handle().pipe(tap(() => console.log(Date.now() - start)));\\n  }\\n}",
    "options": [
      "До запуска обработчика",
      "Только при выбросе исключения",
      "Никогда, tap не является оператором RxJS",
      "После того как обработчик выдаст значение"
    ],
    "correctIndex": 3,
    "explanation": "tap выполняет свой колбэк, когда Observable выдаёт значение, что происходит после возврата значения обработчиком. Ошибки пропускают колбэк next, если не предоставлен отдельный обработчик ошибок.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "logging"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Что происходит, если этот guard применён и возвращает false?\\n@Injectable()\\nclass AuthGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    return !!ctx.switchToHttp().getRequest().headers.token;\\n  }\\n}\\n@UseGuards(AuthGuard)\\n@Get()\\nsecret() { return \"ok\"; }",
    "options": [
      "Обработчик выполняется при token равном undefined",
      "Nest выбрасывает BadRequestException",
      "Nest выбрасывает ForbiddenException",
      "Запрос перенаправляется"
    ],
    "correctIndex": 2,
    "explanation": "Возврат false из canActivate запрещает доступ, и Nest отвечает HTTP 403 Forbidden. Обработчик не вызывается.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "authorization"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Что получит обработчик при GET /items/12?\\n@Get(\":id\")\\nget(@Param(\"id\", ParseIntPipe) id: number) {\\n  return typeof id;\\n}",
    "options": [
      "Строку \"12\"",
      "Число 12",
      "undefined",
      "BadRequestException"
    ],
    "correctIndex": 1,
    "explanation": "ParseIntPipe преобразует параметр маршрута в число до запуска обработчика. Его тип возвращаемого значения — number, поэтому typeof даёт number.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Что делает это middleware?\\nconst logger = (req: Request, res: Response, next: NextFunction) => {\\n  console.log(req.method);\\n  next();\\n};\\nexport class AppModule implements NestModule {\\n  configure(c: MiddlewareConsumer) { c.apply(logger).forRoutes(\"*\"); }\\n}",
    "options": [
      "Логирует HTTP-метод для каждого маршрута",
      "Логирует тело ответа",
      "Блокирует все запросы",
      "Регистрирует глобальный фильтр"
    ],
    "correctIndex": 0,
    "explanation": "Middleware логирует req.method и вызывает next, чтобы запрос продолжился. forRoutes(\"*\") применяет его к каждому маршруту.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Какое значение внедряется в userId?\\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\\n  const req = ctx.switchToHttp().getRequest();\\n  return req.user[data];\\n});\\n@Get()\\nme(@User(\"id\") userId: string) { return userId; }",
    "options": [
      "Весь объект запроса",
      "Строку \"id\"",
      "Всегда undefined",
      "Значение req.user.id"
    ],
    "correctIndex": 3,
    "explanation": "createParamDecorator передаёт \"id\" как data, а декоратор возвращает req.user.id. Параметр обработчика получает это извлечённое значение.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Что вернёт этот обработчик при запросе с заголовком x-trace: abc?\\n@Get()\\ntrace(@Req() req: Request) {\\n  return req.headers[\"x-trace\"];\\n}",
    "options": [
      "Весь объект заголовков",
      "undefined",
      "abc",
      "x-trace"
    ],
    "correctIndex": 2,
    "explanation": "@Req внедряет исходный запрос, а Node приводит имена заголовков к нижнему регистру. Значение заголовка x-trace равно abc.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Что позволяет этот модуль?\\n@Module({\\n  providers: [ConfigService],\\n  exports: [ConfigService]\\n})\\nexport class ConfigModule {}",
    "options": [
      "Только ConfigModule может использовать ConfigService",
      "Любой модуль, импортирующий ConfigModule, может внедрить ConfigService",
      "ConfigService становится глобальным автоматически",
      "Контроллеры не могут внедрить ConfigService"
    ],
    "correctIndex": 1,
    "explanation": "Экспортированные провайдеры видны модулям, импортирующим экспортирующий модуль. Без exports ConfigService был бы приватным для ConfigModule.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Какое значение внедряется как API_URL?\\n@Module({\\n  providers: [{\\n    provide: \"API_URL\",\\n    useFactory: () => process.env.API_URL || \"http://localhost\"\\n  }]\\n})\\nexport class AppModule {}",
    "options": [
      "Значение process.env.API_URL или http://localhost",
      "Строку \"API_URL\"",
      "Promise модуля",
      "undefined во всех случаях"
    ],
    "correctIndex": 0,
    "explanation": "useFactory возвращает значение провайдера во время выполнения, используя переменную окружения, если она присутствует. Иначе используется запасная строка.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "configuration"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Как контроллер должен внедрить этот провайдер?\\n@Module({\\n  providers: [{ provide: \"TOKEN\", useValue: { key: \"abc\" } }]\\n})\\nexport class AppModule {}",
    "options": [
      "constructor(token: TOKEN)",
      "constructor(token: string)",
      "Его нельзя внедрить",
      "constructor(@Inject(\"TOKEN\") token: { key: string })"
    ],
    "correctIndex": 3,
    "explanation": "Строковые токены разрешаются через @Inject, поскольку нет типа класса для использования в качестве метаданных. Внедряется ровно тот объект, который зарегистрирован через useValue.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "В каком порядке выполняются эти хуки при завершении работы?\\nexport class AppService implements OnModuleDestroy, OnApplicationShutdown {\\n  onModuleDestroy() { console.log(\"module\"); }\\n  onApplicationShutdown() { console.log(\"app\"); }\\n}",
    "options": [
      "сначала app, затем module",
      "Только module",
      "сначала module, затем app",
      "Только app"
    ],
    "correctIndex": 2,
    "explanation": "onModuleDestroy выполняется перед onApplicationShutdown, чтобы отдельные модули могли сначала выполнить очистку. beforeApplicationShutdown выполнился бы ещё раньше.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Что делает этот блок конфигурации?\\n@Module({\\n  imports: [TypeOrmModule.forRoot({\\n    type: \"postgres\", host: \"localhost\",\\n    entities: [Cat], synchronize: true\\n  })]\\n})\\nexport class AppModule {}",
    "options": [
      "Регистрирует клиент MongoDB",
      "Настраивает источник данных TypeORM для PostgreSQL",
      "Создаёт схему GraphQL",
      "Включает кэширование"
    ],
    "correctIndex": 1,
    "explanation": "TypeOrmModule.forRoot создаёт общеприложенческий источник данных из заданных опций. Классы сущностей из entities становятся доступны функциональным модулям.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Какой репозиторий внедряется здесь?\\n@Injectable()\\nexport class CatsService {\\n  constructor(\\n    @InjectRepository(Cat) private repo: Repository<Cat>\\n  ) {}\\n}",
    "options": [
      "Репозиторий TypeORM для Cat",
      "Модель Mongoose для Cat",
      "Клиент Prisma",
      "Исходный HTTP-клиент"
    ],
    "correctIndex": 0,
    "explanation": "@InjectRepository разрешает репозиторий, предоставленный TypeOrmModule.forFeature(Cat). Сервис может вызывать у него repo.find и repo.save.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Что возвращает этот запрос?\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\\n  find() { return this.repo.find({ where: { age: 3 } }); }\\n}",
    "options": [
      "Только первого кота",
      "Одно число",
      "Всех котов независимо от возраста",
      "Всех котов с возрастом 3"
    ],
    "correctIndex": 3,
    "explanation": "find с условием where возвращает каждую сущность, соответствующую условию. Он разрешается в массив сущностей Cat.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Что делает onModuleInit здесь?\\n@Injectable()\\nexport class PrismaService extends PrismaClient implements OnModuleInit {\\n  async onModuleInit() { await this.$connect(); }\\n}",
    "options": [
      "Генерирует клиент Prisma",
      "Закрывает соединение",
      "Открывает соединение с базой данных при инициализации модуля",
      "Создаёт REST-контроллер"
    ],
    "correctIndex": 2,
    "explanation": "PrismaClient требует явного соединения, и onModuleInit — естественный хук Nest для его открытия. Соответствующий onModuleDestroy обычно вызывает $disconnect.",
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
    "question": "Что возвращает этот вызов Prisma?\\n@Injectable()\\nexport class UserService {\\n  constructor(private prisma: PrismaService) {}\\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\\n}",
    "options": [
      "Одного пользователя",
      "Всех активных пользователей",
      "Количество пользователей",
      "Ничего, вызовы Prisma синхронны"
    ],
    "correctIndex": 1,
    "explanation": "findMany возвращает Promise со всеми записями, соответствующими фильтру where, здесь — с каждым активным пользователем. Вызывающий код должен дождаться его или вернуть из обработчика.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Какой токен предоставляет модель Cat?\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectModel(Cat.name) private catModel: Model<CatDocument>) {}\\n  list() { return this.catModel.find().exec(); }\\n}",
    "options": [
      "Токен Cat.name, предоставленный forFeature",
      "Сам класс Cat",
      "Репозиторий TypeORM",
      "Строку \"Model\""
    ],
    "correctIndex": 0,
    "explanation": "MongooseModule.forFeature регистрирует провайдер под Cat.name, а @InjectModel внедряет его. Возвращённая модель поддерживает find и другие операции Mongoose.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Что предоставляет этот пользовательский репозиторий?\\n@Injectable()\\nexport class CatRepository {\\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\\n  findByName(name: string) { return this.repo.find({ where: { name } }); }\\n}",
    "options": [
      "Только встроенные методы TypeORM",
      "Новое соединение с базой данных",
      "HTTP-эндпоинт",
      "Метод findByName, оборачивающий внедрённый репозиторий"
    ],
    "correctIndex": 3,
    "explanation": "Пользовательский репозиторий инкапсулирует часто используемые запросы и делегирует работу внедрённому TypeORM-репозиторию. Контроллеры или сервисы могут внедрить его как любой провайдер.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Что произойдёт, если второй save завершится с ошибкой?\\nasync transfer(dataSource: DataSource) {\\n  await dataSource.transaction(async (manager) => {\\n    await manager.save(new Cat());\\n    await manager.save(new Cat());\\n  });\\n}",
    "options": [
      "Оба save останутся зафиксированы",
      "Будет повторён только второй save",
      "Первый save будет откачен",
      "Транзакция будет проигнорирована"
    ],
    "correctIndex": 2,
    "explanation": "dataSource.transaction откатывает все операции внутри колбэка, если он выбрасывает ошибку. Если второй save не удастся, ни один из них не сохранится.",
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
    "question": "Каков срок жизни кэша здесь?\\n@Module({\\n  imports: [CacheModule.register({ ttl: 5, isGlobal: true })]\\n})\\nexport class AppModule {}",
    "options": [
      "5 миллисекунд",
      "5 секунд",
      "5 минут",
      "Бесконечный"
    ],
    "correctIndex": 1,
    "explanation": "CacheModule ttl выражается в секундах, поэтому записи по умолчанию истекают через 5 секунд. isGlobal делает кэш доступным без повторного импорта.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "configuration"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Что делает @CacheTTL(60)?\\n@Controller(\"items\")\\nexport class ItemsController {\\n  @Get()\\n  @UseInterceptors(CacheInterceptor)\\n  @CacheTTL(60)\\n  list() { return []; }\\n}",
    "options": [
      "Устанавливает срок жизни 60 секунд для этого маршрута",
      "Отключает кэширование для этого маршрута",
      "Устанавливает тайм-аут 60 миллисекунд",
      "Изменяет ключ кэша"
    ],
    "correctIndex": 0,
    "explanation": "CacheTTL переопределяет значение по умолчанию модуля для помеченного маршрута и использует 60 секунд. Чтобы настройка имела значение, CacheInterceptor должен быть активен.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Как прочитать PORT из окружения?\\n@Injectable()\\nexport class AppService {\\n  constructor(private config: ConfigService) {}\\n  port() { return this.config.get<string>(\"PORT\"); }\\n}",
    "options": [
      "process.env.PORT — единственный способ",
      "ConfigModule.get(\"PORT\")",
      "Он внедряется автоматически как число",
      "ConfigService.get читает загруженное значение конфигурации"
    ],
    "correctIndex": 3,
    "explanation": "ConfigService.get разрешает ключ из переменных окружения и других настроенных источников. ConfigModule должен быть импортирован, часто с isGlobal равным true.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Что даёт isGlobal: true?\\n@Module({\\n  imports: [ConfigModule.forRoot({ isGlobal: true })]\\n})\\nexport class AppModule {}",
    "options": [
      "Делает значения окружения доступными без ConfigService",
      "Запускает приложение в глобальном режиме",
      "Позволяет не импортировать ConfigModule в каждый функциональный модуль",
      "Отключает загрузку .env"
    ],
    "correctIndex": 2,
    "explanation": "Глобальный модуль регистрируется один раз, и его экспортированные провайдеры видны везде. ConfigService при этом по-прежнему можно внедрять обычным способом в любом модуле.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration",
      "modules"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Какой текст выдаёт этот логгер?\\n@Injectable()\\nexport class CatsService {\\n  private readonly logger = new Logger(CatsService.name);\\n  find() { this.logger.log(\"finding cats\"); }\\n}",
    "options": [
      "Только finding cats без контекста",
      "finding cats с контекстом CatsService",
      "Сообщение уровня debug",
      "Ничего, Logger должен внедряться"
    ],
    "correctIndex": 1,
    "explanation": "new Logger(CatsService.name) задаёт контекст, показываемый в выводе лога. Вызов log пишет на уровне log сообщение finding cats.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "services"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Какой вызов пишет сообщение уровня error?\\n@Injectable()\\nexport class AppService {\\n  private readonly logger = new Logger(AppService.name);\\n  fail() { this.logger.error(\"db down\"); }\\n}",
    "options": [
      "logger.error(\"db down\")",
      "logger.log(\"db down\")",
      "logger.verbose(\"db down\")",
      "logger.debug(\"db down\")"
    ],
    "correctIndex": 0,
    "explanation": "Метод error пишет на уровне error и при желании может включать трассировку стека. Остальные методы пишут на своих уровнях.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Что использует AuthGuard(\"local\")?\\n@Controller(\"auth\")\\nexport class AuthController {\\n  @UseGuards(AuthGuard(\"local\"))\\n  @Post(\"login\")\\n  login(@Request() req) { return req.user; }\\n}",
    "options": [
      "Секрет JWT напрямую",
      "Только ConfigService",
      "Репозиторий базы пользователей автоматически",
      "Зарегистрированную локальную стратегию Passport"
    ],
    "correctIndex": 3,
    "explanation": "AuthGuard — это примесь, делегирующая названной стратегии Passport, здесь local. При успехе Passport прикрепляет проверенного пользователя к запросу.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Для помеченного маршрута что возвращает getAllAndOverride(\"roles\", ...)?\\n@Roles(\"admin\")\\n@Get(\"admin\")\\nadmin() { return \"ok\"; }\\nexport class RolesGuard implements CanActivate {\\n  constructor(private reflector: Reflector) {}\\n  canActivate(ctx: ExecutionContext) {\\n    return this.reflector.getAllAndOverride(\"roles\", [ctx.getHandler(), ctx.getClass()]) === undefined;\\n  }\\n}",
    "options": [
      "undefined",
      "\"admin\"",
      "[\"admin\"]",
      "true"
    ],
    "correctIndex": 2,
    "explanation": "@Roles(\"admin\") задаёт метаданные ролей как [\"admin\"], если реализован через SetMetadata. getAllAndOverride сначала читает их из обработчика, затем из класса.",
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
    "question": "Какое сообщение обрабатывает handleEvent?\\n@WebSocketGateway()\\nexport class EventsGateway {\\n  @SubscribeMessage(\"events\")\\n  handleEvent(@MessageBody() data: string): string {\\n    return data;\\n  }\\n}",
    "options": [
      "Любой HTTP GET-запрос",
      "Сообщения с именем events",
      "Все сообщения независимо от имени",
      "Только сообщения от сервера"
    ],
    "correctIndex": 1,
    "explanation": "@SubscribeMessage(\"events\") регистрирует обработчик для этого имени события. Возвращённое значение отправляется клиенту обратно как подтверждение.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Какой вид поля определяет этот resolver?\\n@Resolver()\\nexport class CatsResolver {\\n  @Query(() => [Cat])\\n  cats() { return []; }\\n}",
    "options": [
      "Запрос, возвращающий список Cat",
      "Мутацию, возвращающую один Cat",
      "REST GET-эндпоинт",
      "Подписку"
    ],
    "correctIndex": 0,
    "explanation": "@Query объявляет корневое поле запроса, а тип () => [Cat] говорит GraphQL, что оно возвращает список объектов Cat.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Как часто выполняется эта задача?\\n@Injectable()\\nexport class TasksService {\\n  @Cron(\"0 */2 * * * *\")\\n  handle() { console.log(\"tick\"); }\\n}",
    "options": [
      "Каждые 2 секунды",
      "Каждый час",
      "Каждые 2 часа",
      "Каждые 2 минуты"
    ],
    "correctIndex": 3,
    "explanation": "В cron-выражении из шести полей первое поле — это секунды, поэтому 0 */2 * * * * срабатывает каждые две минуты на нулевой секунде. ScheduleModule.forRoot должен быть импортирован.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Какой метод обрабатывает задачи?\\n@Processor(\"email\")\\nexport class EmailProcessor {\\n  @Process(\"welcome\")\\n  async handle(job: Job) {\\n    await sendMail(job.data);\\n  }\\n}",
    "options": [
      "Любую задачу в любой очереди",
      "Только HTTP-запросы",
      "Задачи с именем welcome в очереди email",
      "Только повторяющиеся задачи"
    ],
    "correctIndex": 2,
    "explanation": "@Processor(\"email\") привязывает класс к очереди email, а @Process(\"welcome\") выбирает задачи с этим именем. Другие имена задач в той же очереди здесь не обрабатываются.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Что возвращает module.get?\\nconst module = await Test.createTestingModule({\\n  providers: [CatsService]\\n}).compile();\\nconst service = module.get<CatsService>(CatsService);",
    "options": [
      "Скомпилированное приложение Nest",
      "Экземпляр CatsService из тестового модуля",
      "Подменённый HTTP-ответ",
      "undefined до вызова app.listen"
    ],
    "correctIndex": 1,
    "explanation": "compile собирает тестовый контейнер, а get разрешает из него экземпляр провайдера. HTTP-сервер для обычного модульного теста не запускается.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Какую проверку делает этот тест?\\nconst app = moduleFixture.createNestApplication();\\nawait app.init();\\nreturn request(app.getHttpServer())\\n  .get(\"/cats\")\\n  .expect(200);",
    "options": [
      "GET /cats отвечает со статусом 200",
      "POST /cats создаёт кота",
      "Сервис возвращает массив",
      "Приложение слушает порт 3000"
    ],
    "correctIndex": 0,
    "explanation": "supertest отправляет GET-запрос через HTTP-сервер Nest, а expect(200) проверяет статус ответа. app.init готовит приложение без привязки порта.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Какая CLI-команда генерирует этот файл?\\n@Controller(\"cats\")\\nexport class CatsController {\\n  @Get()\\n  findAll() { return []; }\\n}",
    "options": [
      "nest g service cats",
      "nest g module cats",
      "nest g pipe cats",
      "nest g controller cats"
    ],
    "correctIndex": 3,
    "explanation": "nest generate controller cats создаёт CatsController с базовым GET-маршрутом и регистрирует его в модуле. Остальные команды генерируют другие строительные блоки.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "controllers"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Что добавляет @ApiOperation?\\n@Controller(\"cats\")\\nexport class CatsController {\\n  @ApiOperation({ summary: \"List cats\" })\\n  @Get()\\n  findAll() { return []; }\\n}",
    "options": [
      "Правило валидации",
      "Директиву кэширования",
      "Краткое описание операции в сгенерированном документе OpenAPI",
      "Новый префикс маршрута"
    ],
    "correctIndex": 2,
    "explanation": "ApiOperation добавляет метаданные, такие как summary и description, к OpenAPI-операции для этого маршрута. SwaggerModule.createDocument включает их в документ.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "decorators"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Что за обработчик sum?\\n@Controller()\\nexport class SumController {\\n  @MessagePattern(\"sum\")\\n  sum(@Payload() data: number[]) {\\n    return data.reduce((a, b) => a + b, 0);\\n  }\\n}",
    "options": [
      "HTTP GET-обработчик",
      "Обработчик шаблона сообщений для обмена запрос-ответ",
      "Cron-задача",
      "WebSocket-клиент"
    ],
    "correctIndex": 1,
    "explanation": "@MessagePattern регистрирует sum для ответов на сообщения с именем sum в подключённом микросервисе. Клиенты, использующие send(), получают возвращённое значение.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Что печатает строка логирования?\\n@Injectable()\\nclass AuditInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    console.log(ctx.getClass().name, ctx.getHandler().name);\\n    return next.handle();\\n  }\\n}",
    "options": [
      "Имя класса контроллера и имя метода-обработчика",
      "Тело запроса и заголовки",
      "Только статус ответа",
      "Имя модуля и порт"
    ],
    "correctIndex": 0,
    "explanation": "getClass возвращает класс контроллера, а getHandler — функцию метода, поэтому их имена идентифицируют маршрут. ExecutionContext работает в HTTP, RPC и WebSocket.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "interceptors"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Что включает этот bootstrap?\\nasync function bootstrap() {\\n  const app = await NestFactory.create(AppModule);\\n  app.enableCors({ origin: \"https://example.com\" });\\n  await app.listen(3000);\\n}\\nbootstrap();",
    "options": [
      "Глобальные фильтры исключений",
      "Только HTTPS",
      "Транспорт микросервиса",
      "CORS для заданного origin"
    ],
    "correctIndex": 3,
    "explanation": "enableCors настраивает заголовки Cross-Origin Resource Sharing для выбранного origin. Затем listen запускает HTTP-сервер на порту 3000.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "controllers"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Какое значение у id при GET /cats/7?\\n@Controller(\"cats\")\\nexport class CatsController {\\n  @Get(\":id\")\\n  findOne(@Param(\"id\") id: string) {\\n    return id;\\n  }\\n}",
    "options": [
      "\"cats\"",
      "undefined",
      "\"7\"",
      "Весь путь"
    ],
    "correctIndex": 2,
    "explanation": "Параметр маршрута :id захватывает сегмент после cats, а @Param(\"id\") привязывает его к аргументу обработчика как строку.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "request-objects"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Какой результат у этого вызова сервиса?\\n@Injectable()\\nexport class CalcService {\\n  private total = 0;\\n  add(n: number) { this.total += n; return this.total; }\\n}\\n// injected into a singleton provider scope",
    "options": [
      "Каждый вызов начинается с нуля",
      "Вызовы накапливаются на общем экземпляре",
      "При каждом вызове создаётся новый экземпляр",
      "Он выбрасывает ошибку, потому что total приватный"
    ],
    "correctIndex": 1,
    "explanation": "Провайдеры Nest по умолчанию являются синглтонами, поэтому повторно используется тот же экземпляр, и total сохраняет значение между вызовами. Приватная видимость влияет только на доступ в TypeScript.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Какая ошибка возникнет из этого DTO при ValidationPipe?\\nclass CreateCatDto {\\n  @IsInt() @Min(1) age: number;\\n}\\n@Post()\\ncreate(@Body() dto: CreateCatDto) { return dto; }\\n// body: { age: 0 }",
    "options": [
      "BadRequestException от валидации",
      "Без ошибок, 0 — это число",
      "NotFoundException",
      "InternalServerErrorException"
    ],
    "correctIndex": 0,
    "explanation": "Min(1) не выполняется для age, равного 0, а ValidationPipe преобразует ошибки валидации в BadRequestException с деталями о нарушенных ограничениях.",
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
    "question": "Какое поле включается в ответ?\\n@Controller(\"users\")\\nexport class UsersController {\\n  @UseInterceptors(ClassSerializerInterceptor)\\n  @Get()\\n  me() { return Object.assign(new UserDto(), { id: 1, password: \"x\" }); }\\n}\\nclass UserDto { @Expose() id: number; @Exclude() password: string; }",
    "options": [
      "id и password",
      "Только password",
      "Ни одно поле",
      "Только id"
    ],
    "correctIndex": 3,
    "explanation": "ClassSerializerInterceptor применяет @Expose и @Exclude при сериализации возвращённого экземпляра, поэтому id включается, а password удаляется.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Что делает этот вызов Prisma?\\n@Injectable()\\nexport class TransferService {\\n  constructor(private prisma: PrismaService) {}\\n  run() {\\n    return this.prisma.$transaction([\\n      this.prisma.account.update({ where: { id: 1 }, data: { balance: { decrement: 10 } } }),\\n      this.prisma.account.update({ where: { id: 2 }, data: { balance: { increment: 10 } } })\\n    ]);\\n  }\\n}",
    "options": [
      "Выполняет только первое обновление",
      "Выполняет обновления параллельно вне транзакции",
      "Выполняет оба обновления атомарно",
      "Создаёт два аккаунта"
    ],
    "correctIndex": 2,
    "explanation": "Форма $transaction с массивом выполняет все операции в одной транзакции базы данных и откатывает их, если какая-либо не удастся.",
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
    "question": "Какой класс из @nestjs/passport используется для создания пользовательской стратегии JWT или Local?",
    "options": [
      "PassportModule",
      "AuthGuard",
      "PassportStrategy",
      "JwtService"
    ],
    "correctIndex": 2,
    "explanation": "PassportStrategy — это примесь, которая сочетает стратегию passport с внедрением зависимостей Nest. Подклассы реализуют validate(), чтобы вернуть аутентифицированного пользователя.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Какой встроенный guard из @nestjs/passport защищает маршрут с использованием названной стратегии Passport?",
    "options": [
      "RolesGuard",
      "AuthGuard(\"jwt\")",
      "ThrottlerGuard",
      "CacheInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "AuthGuard(\"jwt\") возвращает guard, делегирующий стратегии JWT в passport. Неаутентифицированные запросы отклоняются до запуска обработчика.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "В стратегии JWT в Passport для чего обычно используется декодированная полезная нагрузка?",
    "options": [
      "Для генерации нового токена при каждом запросе",
      "Для сериализации тела ответа",
      "Для регистрации нового маршрута",
      "Для поиска и возврата пользователя, который становится req.user"
    ],
    "correctIndex": 3,
    "explanation": "Метод validate() получает декодированную полезную нагрузку и возвращает объект пользователя, который Nest прикрепляет к req.user. Затем его могут прочитать guards и обработчики.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Как обычно ограничить маршрут определёнными ролями в NestJS?",
    "options": [
      "Сочетанием метаданных @Roles() с guard, который читает их через Reflector",
      "Установкой кодов статуса в pipe",
      "Проверкой ролей внутри main.ts",
      "Добавлением ролей в массив exports модуля @Module"
    ],
    "correctIndex": 0,
    "explanation": "Пользовательский декоратор сохраняет требуемые роли как метаданные, а guard сравнивает эти метаданные с ролями текущего пользователя. Reflector читает метаданные, заданные декораторами.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Какая библиотека обычно рекомендуется в документации Nest для детальной авторизации на основе возможностей пользователя?",
    "options": [
      "Formidable",
      "Helmet",
      "CASL",
      "Multer"
    ],
    "correctIndex": 2,
    "explanation": "CASL определяет возможности, описывающие, что пользователь может делать с субъектом, а Nest интегрирует её с guards и декораторами для детальных проверок.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Что обычно делает внутри пользовательский декоратор @Roles(\"admin\")?",
    "options": [
      "Создаёт новую таблицу базы данных",
      "Немедленно выбрасывает ForbiddenException",
      "Регистрирует глобальное middleware",
      "Задаёт метаданные на обработчике, которые может прочитать guard"
    ],
    "correctIndex": 3,
    "explanation": "Пользовательские декораторы, построенные через SetMetadata, прикрепляют метаданные в формате ключ-значение к классу или методу. Guard использует Reflector, чтобы прочитать их и принять решение о доступе.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "decorators"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Какой декоратор превращает класс в WebSocket-шлюз в NestJS?",
    "options": [
      "@Controller()",
      "@WebSocketGateway()",
      "@Socket()",
      "@SubscribeMessage()"
    ],
    "correctIndex": 1,
    "explanation": "@WebSocketGateway() помечает провайдер как шлюз, чтобы Nest мог прикрепить его к сокетному серверу. Обработчики сообщений внутри него используют @SubscribeMessage().",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Какой декоратор привязывает метод к конкретному входящему WebSocket-событию?",
    "options": [
      "@SubscribeMessage()",
      "@Get()",
      "@OnEvent()",
      "@MessagePattern()"
    ],
    "correctIndex": 0,
    "explanation": "@SubscribeMessage(\"event\") регистрирует метод как обработчик этого клиентского события. Его возвращённое значение отправляется обратно клиенту.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Что внедряет декоратор параметра @ConnectedSocket() в обработчик сообщений?",
    "options": [
      "Объект HTTP-ответа",
      "Разобранное тело сообщения",
      "Экземпляр сокета для текущего клиента",
      "Соединение с базой данных"
    ],
    "correctIndex": 2,
    "explanation": "@ConnectedSocket() даёт обработчику сокет клиента, который поддерживает emit() для прямой отправки событий этому клиенту.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Как @WebSocketGateway() может использовать тот же HTTP-порт, что и приложение Nest?",
    "options": [
      "Передачей port: 0",
      "Вызовом app.enableCors()",
      "Использованием @Global() на шлюзе",
      "Пропуском опции порта, чтобы адаптер по умолчанию прикрепился к HTTP-серверу"
    ],
    "correctIndex": 3,
    "explanation": "Без явного порта сокетный сервер прикрепляется к тому же HTTP-серверу, который слушает Nest. Передача порта создаёт отдельный автономный WebSocket-сервер.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "В GraphQL с подходом code-first какой декоратор определяет объектный тип из класса?",
    "options": [
      "@Entity()",
      "@ObjectType()",
      "@Schema()",
      "@Resolver()"
    ],
    "correctIndex": 1,
    "explanation": "@ObjectType() регистрирует класс как GraphQL-объектный тип, чтобы его поля стали частью схемы. Поля можно описывать через @Field().",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Что делает декоратор @Resolver() в GraphQL в NestJS?",
    "options": [
      "Создаёт REST-контроллер",
      "Генерирует клиент Prisma",
      "Помечает класс как GraphQL-resolver, группирующий запросы и мутации",
      "Настраивает хранилище кэша"
    ],
    "correctIndex": 2,
    "explanation": "Класс resolver содержит методы @Query и @Mutation и регистрируется в построителе схемы GraphQL через @Resolver().",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Какой декоратор определяет мутацию GraphQL, а не запрос?",
    "options": [
      "@Mutation()",
      "@Query()",
      "@ResolveField()",
      "@Args()"
    ],
    "correctIndex": 0,
    "explanation": "@Mutation() помещает операцию в корневой тип мутаций, а @Query() — в корневой тип запросов. Подписки используют @Subscription().",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Какой декоратор извлекает аргументы GraphQL-операции в параметр обработчика?",
    "options": [
      "@Param()",
      "@Body()",
      "@Headers()",
      "@Args()"
    ],
    "correctIndex": 3,
    "explanation": "@Args() привязывает аргументы, переданные GraphQL-запросу или мутации, к параметру метода, при желании — с типом DTO.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "dto"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Какой декоратор планирует метод по cron-выражению в NestJS?",
    "options": [
      "@Interval()",
      "@Timeout()",
      "@Cron()",
      "@Schedule()"
    ],
    "correctIndex": 2,
    "explanation": "@Cron() принимает cron-выражение и запускает помеченный метод по этому расписанию. Для него требуется импортировать ScheduleModule.forRoot().",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Что делает @Interval(5000) на методе провайдера?",
    "options": [
      "Запускает метод один раз через 5 секунд",
      "Запускает метод каждые 5 секунд повторно",
      "Ставит метод на паузу на 5 секунд",
      "Повторяет метод 5 раз"
    ],
    "correctIndex": 1,
    "explanation": "@Interval(ms) вызывает метод повторно с заданным интервалом в миллисекундах. @Timeout(ms) запускает его только один раз после задержки.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Что нужно импортировать, чтобы включить декораторы @Cron, @Interval и @Timeout?",
    "options": [
      "ScheduleModule.forRoot()",
      "BullModule.forRoot()",
      "TaskModule.register()",
      "CronModule.init()"
    ],
    "correctIndex": 0,
    "explanation": "ScheduleModule.forRoot() регистрирует планировщик, который находит помеченные методы по всему приложению. Без него запланированные методы никогда не сработают.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling",
      "modules"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Какой пакет и модуль Nest рекомендует для очередей на Redis?",
    "options": [
      "@nestjs/cache и CacheModule",
      "@nestjs/schedule и ScheduleModule",
      "@nestjs/microservices и ClientsModule",
      "@nestjs/bull и BullModule"
    ],
    "correctIndex": 3,
    "explanation": "@nestjs/bull интегрирует семейства очередей Bull с провайдерами и воркерами Nest. Очереди регистрируются через BullModule.registerQueue().",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Какой декоратор помечает метод провайдера как воркер очереди?",
    "options": [
      "@Cron()",
      "@Process()",
      "@SubscribeMessage()",
      "@MessagePattern()"
    ],
    "correctIndex": 1,
    "explanation": "@Process() на методе внутри класса-потребителя очереди регистрирует его для обработки задач из этой очереди. Полезная нагрузка задачи внедряется в метод.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Что делает вызов queue.add(\"email\", { to: \"a@b.com\" })?",
    "options": [
      "Удаляет очередь",
      "Немедленно запускает воркер в том же потоке",
      "Добавляет задачу с именем email и заданной полезной нагрузкой",
      "Запускает новый сервер Redis"
    ],
    "correctIndex": 2,
    "explanation": "add() ставит в очередь задачу с именем и полезной нагрузкой данных для асинхронной обработки зарегистрированным воркером. Bull хранит её в Redis до тех пор, пока потребитель её не заберёт.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Что возвращает Test.createTestingModule() из @nestjs/testing?",
    "options": [
      "Запущенный HTTP-сервер",
      "TestingModuleBuilder, используемый для компиляции изолированного модуля",
      "Агент supertest",
      "Скомпилированный набор JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "Test.createTestingModule() запускает построитель, который позволяет переопределять провайдеры перед compile(). compile() возвращает модуль, который можно проверить через get().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "В модульном тесте Nest что даёт await module.compile()?",
    "options": [
      "Экземпляр TestingModule с методом get()",
      "Список проваленных утверждений",
      "Свежий порт прослушивания HTTP",
      "Мок каждого провайдера"
    ],
    "correctIndex": 0,
    "explanation": "compile() создаёт экземпляр тестового модуля и его графа зависимостей. Полученный модуль предоставляет get() для извлечения экземпляров провайдеров.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Зачем использовать overrideProvider() на TestingModuleBuilder?",
    "options": [
      "Чтобы добавить новый маршрут во время выполнения",
      "Чтобы изменить HTTP-порт",
      "Чтобы удалить модуль из графа",
      "Чтобы заменить настоящую зависимость моком или заглушкой перед компиляцией"
    ],
    "correctIndex": 3,
    "explanation": "overrideProvider() меняет реализацию, которую Nest создаст для токена, именно так тесты внедряют моки для баз данных и внешних сервисов.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Какая библиотека обычно используется с app.getHttpServer() для e2e-тестов Nest?",
    "options": [
      "Только Jest",
      "supertest",
      "Mocha",
      "TypeORM"
    ],
    "correctIndex": 1,
    "explanation": "supertest отправляет настоящие HTTP-запросы в приложение Nest через его базовый HTTP-сервер, позволяя e2e-тестам проходить весь конвейер запросов.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Зачем вызывать app.init() перед запросами в e2e-тесте?",
    "options": [
      "Он устанавливает только стороннее middleware",
      "Он компилирует TypeScript",
      "Он загружает приложение и запускает хуки жизненного цикла без привязки порта",
      "Он очищает базу данных"
    ],
    "correctIndex": 2,
    "explanation": "app.init() инициализирует приложение, чтобы хуки вроде onModuleInit выполнились и маршруты были готовы, при этом избегая настоящего сетевого слушателя. Затем app.close() завершает его работу.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Какая CLI-команда создаёт каркас нового проекта NestJS?",
    "options": [
      "nest new project-name",
      "nest start project-name",
      "nest g module project-name",
      "nest build project-name"
    ],
    "correctIndex": 0,
    "explanation": "nest new создаёт стартовый проект с конфигурацией и корневым модулем. При желании он устанавливает зависимости выбранным пакетным менеджером.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Что по умолчанию делает выполнение nest g service cats?",
    "options": [
      "Удаляет модуль cats",
      "Запускает приложение с включённой отладкой",
      "Генерирует миграцию базы данных",
      "Создаёт CatsService и регистрирует его в CatsModule"
    ],
    "correctIndex": 3,
    "explanation": "Схема generate service создаёт файл провайдера и обновляет ближайший модуль, чтобы сервис был зарегистрирован. Также генерируется соответствующий spec-файл.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "providers"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Что делает nest start --watch?",
    "options": [
      "Запускает тесты один раз и завершается",
      "Пересобирает и перезапускает приложение при изменении исходных файлов",
      "Отключает всё логирование",
      "Генерирует документацию OpenAPI"
    ],
    "correctIndex": 1,
    "explanation": "Режим наблюдения отслеживает исходные файлы и при изменениях перекомпилирует и перезапускает сервер. Он опирается на инкрементную компиляцию TypeScript.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Что делает @ApiTags(\"users\") из @nestjs/swagger?",
    "options": [
      "Создаёт новую коллекцию базы данных",
      "Проверяет тело запроса",
      "Группирует операции контроллера под тегом в документе OpenAPI",
      "Добавляет глобальный guard"
    ],
    "correctIndex": 2,
    "explanation": "Декораторы Swagger добавляют метаданные, используемые при построении документа OpenAPI. Теги группируют связанные эндпоинты в сгенерированной документации.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Какой пакет генерирует документацию OpenAPI из метаданных Nest?",
    "options": [
      "@nestjs/swagger",
      "@nestjs/docs",
      "@nestjs/openapi",
      "Только swagger-ui-express"
    ],
    "correctIndex": 0,
    "explanation": "@nestjs/swagger предоставляет декораторы и SwaggerModule, используемые для построения документа OpenAPI. Затем SwaggerModule.setup() может отдавать для него интерфейс.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Для чего в настройке OpenAPI в NestJS используется DocumentBuilder?",
    "options": [
      "Для создания pipe валидации",
      "Для регистрации WebSocket-шлюзов",
      "Для генерации схем CLI",
      "Для определения метаданных документа, таких как title, description и version"
    ],
    "correctIndex": 3,
    "explanation": "DocumentBuilder собирает метаданные документа верхнего уровня и передаётся в SwaggerModule.createDocument(). Сам маршруты он не создаёт.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Какой декоратор регистрирует метод как обработчик сообщений микросервиса?",
    "options": [
      "@Get()",
      "@MessagePattern()",
      "@EventPattern()",
      "@SubscribeMessage()"
    ],
    "correctIndex": 1,
    "explanation": "@MessagePattern() привязывает шаблон сообщений запрос-ответ к обработчику. @EventPattern() используется для событийной коммуникации без ответа.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Что такое ClientProxy в микросервисах NestJS?",
    "options": [
      "Локальный HTTP-контроллер",
      "Репозиторий базы данных",
      "Абстракция, используемая для отправки сообщений микросервису",
      "Адаптер WebSocket-шлюза"
    ],
    "correctIndex": 2,
    "explanation": "ClientProxy, получаемый через ClientsModule или ClientProxyFactory, предоставляет send() для запрос-ответа и emit() для событий по выбранному транспорту.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Какое перечисление выбирает транспорт для клиента и сервера микросервиса Nest?",
    "options": [
      "Transport",
      "Protocol",
      "Pattern",
      "Adapter"
    ],
    "correctIndex": 0,
    "explanation": "Перечисление Transport из @nestjs/microservices включает TCP, REDIS, NATS, MQTT, AMQP, KAFKA, GRPC и RMQ. Клиент и сервер должны договориться о нём.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Что предоставляет ExecutionContext guards и перехватчикам?",
    "options": [
      "Только объект ответа",
      "Дескриптор транзакции базы данных",
      "Сгенерированную схему OpenAPI",
      "Сведения о текущем выполнении, такие как класс, обработчик и тип контекста"
    ],
    "correctIndex": 3,
    "explanation": "ExecutionContext расширяет ArgumentsHost и добавляет getClass() и getHandler(). Он также предлагает switchToHttp(), switchToRpc() и switchToWs().",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Какой метод ExecutionContext открывает доступ к RPC-аргументам в обработчике микросервиса?",
    "options": [
      "switchToHttp()",
      "getArgs()",
      "switchToRpc()",
      "switchToWs()"
    ],
    "correctIndex": 2,
    "explanation": "switchToRpc() возвращает RpcArgumentsHost, чей getArgs() возвращает данные и контекст текущего сообщения микросервиса.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "microservices"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Какой метод даёт доступ к клиенту и данным WebSocket-сообщения в guard?",
    "options": [
      "switchToWs()",
      "switchToHttp()",
      "switchToRpc()",
      "getClass()"
    ],
    "correctIndex": 0,
    "explanation": "switchToWs() возвращает WsArgumentsHost с getClient() и getData(). Guards работают в разных контекстах, поэтому правильный метод переключения зависит от транспорта.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "websockets"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Какой код регистрирует фильтр исключений для всего приложения?",
    "options": [
      "app.useGlobalFilters(new HttpExceptionFilter())",
      "app.useGlobalPipes(new HttpExceptionFilter())",
      "app.enableGlobalFilters()",
      "@UseGlobalFilters() в main.ts"
    ],
    "correctIndex": 0,
    "explanation": "useGlobalFilters() применяет экземпляр фильтра к каждому маршруту. Это также можно сделать через токен APP_FILTER в модуле для внедрения зависимостей.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Для чего используется токен APP_FILTER?",
    "options": [
      "Для запуска второго HTTP-сервера",
      "Для привязки фильтра только к одному маршруту",
      "Для глобальной регистрации фильтра через провайдер с внедрением зависимостей",
      "Для определения нового кода состояния HTTP"
    ],
    "correctIndex": 2,
    "explanation": "Предоставление провайдера с provide, равным APP_FILTER, и useClass, равным MyFilter, регистрирует фильтр для всего приложения и при этом разрешает внедрение через конструктор.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Когда ошибку могли бы обработать несколько фильтров исключений, какой из них выполняется?",
    "options": [
      "Всегда побеждает последний зарегистрированный",
      "Самый конкретный, подходящий под исключение, от уровня метода до глобального",
      "Все они выполняются одновременно",
      "Глобальные фильтры всегда выполняются первыми"
    ],
    "correctIndex": 1,
    "explanation": "Nest проверяет фильтры уровня метода, уровня контроллера, а затем глобальные, выбирая первый, чьи метаданные @Catch() соответствуют типу исключения.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Как модуль может сделать импортированный модуль доступным своим потребителям?",
    "options": [
      "Установка @Global() на провайдере",
      "Вызов useGlobalFilters()",
      "Импортирование его дважды",
      "Включение импортированного модуля в свой массив exports"
    ],
    "correctIndex": 3,
    "explanation": "Модуль может повторно экспортировать модули, которые импортирует, поэтому потребители, импортирующие обёртку, получают доступ к экспортированным провайдерам внутреннего модуля.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Какой декоратор меняет код состояния 201 по умолчанию у POST-обработчика?",
    "options": [
      "@Status()",
      "@HttpCode()",
      "@Code()",
      "@Res()"
    ],
    "correctIndex": 1,
    "explanation": "@HttpCode(200) переопределяет код успеха по умолчанию для маршрута. Он влияет только на успешные ответы, а не на ошибки.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Какой синтаксис провайдера строит зависимость с помощью фабричной функции?",
    "options": [
      "useFactory: () => value",
      "useValue: value",
      "useClass: SomeClass",
      "inject: []"
    ],
    "correctIndex": 0,
    "explanation": "useFactory создаёт провайдер из результата функции, при желании — с опциональными токенами inject в массиве inject для зависимостей.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Для чего в параметрах конструктора используется декоратор @Inject()?",
    "options": [
      "Для создания нового HTTP-маршрута",
      "Для валидации поля DTO",
      "Для внедрения провайдера по явному токену, например строке или символу",
      "Для запуска cron-задачи"
    ],
    "correctIndex": 2,
    "explanation": "Nest обычно выводит токен из метаданных типов TypeScript. @Inject(TOKEN) явно задаёт токен для пользовательских провайдеров.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Какой хук жизненного цикла выполняется один раз после инициализации всех модулей?",
    "options": [
      "onApplicationBootstrap",
      "onModuleInit",
      "onModuleDestroy",
      "beforeApplicationShutdown"
    ],
    "correctIndex": 1,
    "explanation": "onModuleInit вызывается после разрешения хост-модуля и его зависимостей. onApplicationBootstrap выполняется позже, после загрузки всех модулей.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "В конфигурации middleware что указывает forRoutes(\"cats\")?",
    "options": [
      "Провайдер, получающий запрос",
      "Код состояния HTTP, который нужно вернуть",
      "Модуль для импорта",
      "Маршруты, к которым применяется middleware"
    ],
    "correctIndex": 3,
    "explanation": "MiddlewareConsumer.apply() определяет middleware, а forRoutes() выбирает контроллеры или пути, для которых оно должно выполняться.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Какая опция ValidationPipe автоматически преобразует входящие значения к объявленному типу DTO?",
    "options": [
      "transform: true",
      "whitelist: true",
      "skipMissingProperties: true",
      "forbidNonWhitelisted: true"
    ],
    "correctIndex": 0,
    "explanation": "При включённом transform class-transformer преобразует обычные объекты запроса в экземпляры класса DTO, поэтому строки параметров маршрута могут стать числами.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Что делает встроенный TimeoutInterceptor?",
    "options": [
      "Повторяет неудачный запрос",
      "Кэширует ответы на фиксированное время",
      "Выбрасывает RequestTimeoutException, если обработчик работает дольше настроенного времени",
      "Логирует каждый заголовок запроса"
    ],
    "correctIndex": 2,
    "explanation": "TimeoutInterceptor соревнует Observable обработчика с таймером и завершается с ошибкой RequestTimeoutException, когда срок истекает.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Что ConfigModule.forRoot() загружает по умолчанию?",
    "options": [
      "Только аргументы process.argv",
      "Файл .env и переменные окружения в ConfigService",
      "JSON-схему для валидации",
      "Все миграции базы данных"
    ],
    "correctIndex": 1,
    "explanation": "forRoot() загружает .env в process.env и настраивает ConfigService, который читает значения через get(). Он также может валидировать загруженную конфигурацию.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Какой модуль предоставляет кэширование в NestJS?",
    "options": [
      "MemoryModule",
      "StoreModule",
      "CachingModule",
      "CacheModule"
    ],
    "correctIndex": 3,
    "explanation": "CacheModule.register() настраивает менеджер кэша, а CACHE_MANAGER можно внедрить, чтобы вызывать get() и set().",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Что происходит с запросом без заголовка Authorization?\\n@Injectable()\\nexport class JwtGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    return !!ctx.switchToHttp().getRequest().headers.authorization;\\n  }\\n}\\n@UseGuards(JwtGuard)\\n@Get()\\nme() { return \"secret\"; }",
    "options": [
      "Обработчик выполняется и возвращает \"secret\"",
      "Nest отклоняет запрос с ForbiddenException (403)",
      "Запрос зависает навсегда",
      "Guard молча игнорируется"
    ],
    "correctIndex": 1,
    "explanation": "canActivate() возвращает false при отсутствии заголовка, поэтому Nest выбрасывает ForbiddenException до вызова обработчика.",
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
    "question": "Что Nest прикрепляет к запросу после успеха этой стратегии?\\n@Injectable()\\nexport class JwtStrategy extends PassportStrategy(Strategy) {\\n  constructor() { super({ secretOrKey: \"key\" }); }\\n  validate(payload: any) { return { id: payload.sub, name: payload.name }; }\\n}",
    "options": [
      "Исходную строку токена как req.user",
      "Пустой объект как req.user",
      "Декодированную полезную нагрузку как req.headers",
      "Объект, возвращённый validate(), как req.user"
    ],
    "correctIndex": 3,
    "explanation": "Стратегии Passport прикрепляют значение, возвращённое из validate(), к req.user. Затем контроллеры могут прочитать его через параметр @Request().",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Какой роли разрешено вызывать этот маршрут?\\nconst ROLES = Reflector.createKey(\"roles\");\\n@SetMetadata(ROLES, [\"admin\"])\\n@UseGuards(RolesGuard)\\n@Get()\\nadminOnly() { return \"ok\"; }\\n// guard reads Reflector.get(ROLES) and compares user roles",
    "options": [
      "Только пользователям с ролью admin",
      "Любому аутентифицированному пользователю",
      "Только анонимным пользователям",
      "Каждому пользователю, кроме админов"
    ],
    "correctIndex": 0,
    "explanation": "Метаданные объявляют admin требуемой ролью, и guard запрещает доступ, если у текущего пользователя её нет.",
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
    "question": "Какой ответ этот guard даёт пользователю без роли admin?\\n@Injectable()\\nclass RolesGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    const user = ctx.switchToHttp().getRequest().user;\\n    if (user.role !== \"admin\") throw new ForbiddenException();\\n    return true;\\n  }\\n}",
    "options": [
      "200 с телом ok",
      "401 Unauthorized",
      "403 Forbidden",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "Выброс ForbiddenException из guard прерывает запрос с HTTP 403. Обработчик маршрута никогда не вызывается.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Что получит клиент после отправки сообщения \"chat\"?\\n@WebSocketGateway()\\nexport class ChatGateway {\\n  @SubscribeMessage(\"chat\")\\n  handle(@MessageBody() text: string): WsResponse<string> {\\n    return { event: \"chatReply\", data: text.toUpperCase() };\\n  }\\n}",
    "options": [
      "Событие с именем chat с текстом в нижнем регистре",
      "Событие с именем chatReply с текстом в верхнем регистре",
      "Никакого ответа",
      "Тело HTTP-ответа"
    ],
    "correctIndex": 1,
    "explanation": "Возврат WsResponse говорит Nest отправить указанное имя события с преобразованными данными обратно клиенту.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Какой клиент получает сообщение в этом обработчике?\\n@SubscribeMessage(\"ping\")\\nhandle(@ConnectedSocket() client: Socket, @MessageBody() data: string) {\\n  client.emit(\"pong\", data);\\n  return data;\\n}",
    "options": [
      "Каждый подключённый клиент",
      "Только сам сервер",
      "Никто, потому что emit недопустим в обработчике",
      "Только клиент, отправивший ping"
    ],
    "correctIndex": 3,
    "explanation": "@ConnectedSocket() внедряет сокет текущего соединения, поэтому emit() адресован только этому клиенту. Возврат data также отправляет событие ответа.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Какой тип возвращает этот GraphQL-запрос для id 1?\\n@Resolver(() => User)\\nexport class UsersResolver {\\n  @Query(() => User)\\n  user(@Args(\"id\", { type: () => Int }) id: number) {\\n    return { id, name: \"Ann\" };\\n  }\\n}",
    "options": [
      "Объект User с id 1 и именем Ann",
      "Список пользователей",
      "Скаляр Int",
      "Null, потому что аргументы не переданы"
    ],
    "correctIndex": 0,
    "explanation": "@Query(() => User) объявляет тип возвращаемого значения, а @Args() привязывает аргумент id. Resolver возвращает обычный объект формы User.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Какую GraphQL-операцию предоставляет этот метод?\\n@Resolver()\\nexport class CatsResolver {\\n  @Mutation(() => String)\\n  createCat(@Args(\"name\") name: string) {\\n    return \"Created \" + name;\\n  }\\n}",
    "options": [
      "Запрос с именем createCat",
      "Подписку с именем createCat",
      "Мутацию с именем createCat, возвращающую String",
      "REST POST-маршрут"
    ],
    "correctIndex": 2,
    "explanation": "@Mutation() помещает метод в корень мутаций с заданным типом возвращаемого значения. Имя метода становится именем поля в схеме.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Когда выполняется этот метод?\\n@Injectable()\\nexport class ReportsService {\\n  @Cron(\"0 9 * * 1\")\\n  weekly() {\\n    console.log(\"report\");\\n  }\\n}",
    "options": [
      "Каждый день в 9:00",
      "Каждый понедельник в 09:00",
      "Каждый час ровно",
      "Один раз в 9:00 первого числа месяца"
    ],
    "correctIndex": 1,
    "explanation": "Cron-выражение 0 9 * * 1 означает минуту 0, час 9, любой день месяца, любой месяц, день недели — понедельник. ScheduleModule.forRoot() должен быть импортирован.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Как часто выполняется cleanup?\\n@Injectable()\\nexport class CleanupService {\\n  @Interval(2000)\\n  cleanup() {\\n    console.log(\"tick\");\\n  }\\n}",
    "options": [
      "Один раз через 2 секунды",
      "Каждые 2 минуты",
      "Только при поступлении запроса",
      "Каждые 2 секунды"
    ],
    "correctIndex": 3,
    "explanation": "@Interval(2000) регистрирует повторяющуюся задачу с периодом в две секунды, начинающуюся после инициализации приложения.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Что обрабатывает задачи, добавленные в очередь \"email\"?\\n@Processor(\"email\")\\nexport class EmailConsumer {\\n  @Process(\"welcome\")\\n  async send(job: Job<{ to: string }>) {\\n    return job.data.to;\\n  }\\n}",
    "options": [
      "Метод send для задач с именем welcome в очереди email",
      "Любой метод @Process в приложении",
      "Сам декоратор @Processor",
      "Только задачи с именем email"
    ],
    "correctIndex": 0,
    "explanation": "@Processor(\"email\") привязывает класс к этой очереди, а @Process(\"welcome\") выбирает имя задачи, обрабатываемой send().",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Каков эффект этого вызова?\\n@Injectable()\\nexport class Mailer {\\n  constructor(@InjectQueue(\"email\") private queue: Queue) {}\\n  send(to: string) {\\n    return this.queue.add(\"welcome\", { to });\\n  }\\n}",
    "options": [
      "Он немедленно отправляет письмо и блокируется",
      "Он удаляет все задачи в очереди",
      "Он ставит в очередь задачу welcome с полезной нагрузкой to",
      "Он регистрирует новый процессор"
    ],
    "correctIndex": 2,
    "explanation": "InjectQueue предоставляет дескриптор клиента, а add() помещает именованную задачу с данными в очередь для асинхронной обработки.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Какой сервис скомпилированный тестовый модуль внедряет в UsersService?\\nconst module = await Test.createTestingModule({\\n  providers: [UsersService, { provide: DB, useValue: realDb }]\\n}).overrideProvider(DB).useValue(fakeDb).compile();",
    "options": [
      "realDb",
      "fakeDb",
      "Undefined, потому что DB не является классом",
      "Новый экземпляр DB"
    ],
    "correctIndex": 1,
    "explanation": "overrideProvider() заменяет исходное определение провайдера до компиляции, поэтому в UsersService внедряется поддельная база данных.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "dependency-injection"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Что возвращает module.get(UsersService)?\\nconst module = await Test.createTestingModule({\\n  providers: [UsersService]\\n}).compile();\\nconst service = module.get(UsersService);",
    "options": [
      "Promise, который никогда не разрешается",
      "Сам конструктор класса",
      "Построитель тестового модуля",
      "Созданный экземпляр UsersService"
    ],
    "correctIndex": 3,
    "explanation": "get() извлекает экземпляр провайдера из скомпилированного тестового модуля после создания его графа зависимостей.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Что утверждает этот e2e-тест?\\nconst app = moduleFixture.createNestApplication();\\nawait app.init();\\nawait request(app.getHttpServer()).get(\"/cats\").expect(200);\\nawait app.close();",
    "options": [
      "Что GET /cats отвечает со статусом 200",
      "Что POST /cats возвращает 201",
      "Что приложение слушает порт 3000",
      "Что база данных пуста"
    ],
    "correctIndex": 0,
    "explanation": "supertest отправляет GET /cats на HTTP-сервер Nest и ожидает ответ 200. app.init() готовит приложение без привязки порта.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Зачем вызывать app.close() в конце e2e-теста?\\nawait request(app.getHttpServer()).get(\"/health\").expect(200);\\nawait app.close();",
    "options": [
      "Чтобы удалить все тестовые файлы",
      "Чтобы перезапустить приложение",
      "Чтобы выполнить хуки завершения и освободить ресурсы",
      "Чтобы очистить HTTP-кэш"
    ],
    "correctIndex": 2,
    "explanation": "close() запускает хуки onModuleDestroy и beforeApplicationShutdown и освобождает открытые дескрипторы, такие как соединения с базой данных и таймеры.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Какая схема CLI создала этот файл?\\nimport { Injectable } from \"@nestjs/common\";\\nexport class CatsService {\\n  findAll() { return [\"cat\"]; }\\n}",
    "options": [
      "nest g module cats",
      "nest g service cats",
      "nest g controller cats",
      "nest new cats"
    ],
    "correctIndex": 1,
    "explanation": "Схема service генерирует класс @Injectable с соответствующим spec-файлом и регистрирует его в модуле. Другие схемы производят другие шаблоны.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "providers"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Какая команда вместе генерирует CRUD-контроллер, сервис, DTO и модуль?\\n@Controller(\"cats\")\\nexport class CatsController {\\n  constructor(private readonly catsService: CatsService) {}\\n}",
    "options": [
      "nest g controller cats --crud",
      "nest g service cats --full",
      "nest build cats",
      "nest g resource cats"
    ],
    "correctIndex": 3,
    "explanation": "nest g resource создаёт каркас полного REST-ресурса с контроллером, сервисом, DTO, сущностью и модулем, с опциями для GraphQL или микросервисов.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Какие метаданные этот DTO добавляет в документ OpenAPI?\\nclass CreateUserDto {\\n  @ApiProperty({ example: \"a@b.com\" })\\n  email: string;\\n}\\n@Post()\\ncreate(@Body() dto: CreateUserDto) {}",
    "options": [
      "Свойство email с примером в схеме запроса",
      "Параметр маршрута с именем email",
      "Правило валидации, отклоняющее недопустимые адреса электронной почты",
      "Новый глобальный тег"
    ],
    "correctIndex": 0,
    "explanation": "@ApiProperty() описывает поле DTO в сгенерированной схеме, включая тип и пример. Проверку во время выполнения он не выполняет.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "dto"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Что делает SwaggerModule.setup(\"api\", app, document)?\\nconst doc = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle(\"API\").build());\\nSwaggerModule.setup(\"api\", app, doc);",
    "options": [
      "Регистрирует pipe валидации",
      "Создаёт новый микросервис",
      "Отдаёт Swagger UI и JSON-документ на /api",
      "Меняет порт приложения"
    ],
    "correctIndex": 2,
    "explanation": "setup() монтирует Swagger UI по заданному пути и отдаёт там JSON-документ OpenAPI. createDocument() строит документ из метаданных приложения.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Какой шаблон принимает этот обработчик микросервиса?\\n@Controller()\\nexport class MathController {\\n  @MessagePattern(\"sum\")\\n  sum(@Payload() data: number[]) {\\n    return data.reduce((a, b) => a + b, 0);\\n  }\\n}",
    "options": [
      "HTTP GET /sum",
      "Сообщения \"sum\" с полезной нагрузкой в виде массива",
      "WebSocket-событие \"sum\"",
      "Cron-расписание с именем sum"
    ],
    "correctIndex": 1,
    "explanation": "@MessagePattern() сопоставляет сообщения с шаблоном \"sum\", а @Payload() внедряет переданные данные. Возвращённое значение отправляется обратно как ответ.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Что возвращает client.send(\"sum\", [1, 2, 3])?\\n@Injectable()\\nexport class Gateway {\\n  constructor(@Inject(\"MATH\") private client: ClientProxy) {}\\n  total() {\\n    return this.client.send(\"sum\", [1, 2, 3]);\\n  }\\n}",
    "options": [
      "Число 6 немедленно",
      "Promise с undefined",
      "Новый экземпляр микросервиса",
      "Observable, выдающий ответ обработчика"
    ],
    "correctIndex": 3,
    "explanation": "send() возвращает Observable для обмена запрос-ответ. Подписка на него доставляет ответ, созданный подходящим обработчиком сообщений.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Какое свойство проверяет этот guard?\\n@Injectable()\\nclass HeaderGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    const req = ctx.switchToHttp().getRequest();\\n    return req.headers[\"x-api-key\"] === \"secret\";\\n  }\\n}",
    "options": [
      "Заголовок запроса x-api-key",
      "Код состояния ответа",
      "Имя класса контроллера",
      "Id WebSocket-клиента"
    ],
    "correctIndex": 0,
    "explanation": "switchToHttp().getRequest() даёт доступ к заголовкам, поэтому guard разрешает запрос только когда заголовок совпадает с ожидаемым значением.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Что ctx.getHandler() возвращает в перехватчике?\\n@Injectable()\\nclass LogInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    console.log(ctx.getClass().name, ctx.getHandler().name);\\n    return next.handle();\\n  }\\n}",
    "options": [
      "Объект HTTP-запроса",
      "Экземпляр Reflector",
      "Ссылку на метод контроллера",
      "Возвращённый Observable"
    ],
    "correctIndex": 2,
    "explanation": "getHandler() возвращает функцию обработчика маршрута, а getClass() — класс контроллера, что полезно для логики на основе метаданных.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "interceptors"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Как этот фильтр делается глобальным?\\n@Catch(HttpException)\\nclass HttpFilter implements ExceptionFilter {\\n  catch(ex: HttpException, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(ex.getStatus()).send();\\n  }\\n}\\n@Module({ providers: [{ provide: APP_FILTER, useClass: HttpFilter }] })",
    "options": [
      "Добавлением @UseFilters(HttpFilter) в main.ts",
      "Провайдер APP_FILTER уже регистрирует его для всего приложения",
      "Вызовом app.useGlobalPipes()",
      "Он глобален автоматически, потому что присутствует @Catch"
    ],
    "correctIndex": 1,
    "explanation": "APP_FILTER регистрирует фильтр для всего приложения, при этом по-прежнему позволяя Nest внедрять его зависимости. @Catch сам по себе лишь объявляет, какие исключения он обрабатывает.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Какие исключения обрабатывает этот фильтр?\\n@Catch()\\nclass AllFilter implements ExceptionFilter {\\n  catch(exception: unknown, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(500).send(\"error\");\\n  }\\n}",
    "options": [
      "Только HttpException",
      "Только экземпляры Error",
      "Ничего, пока не передан статус",
      "Каждое брошенное исключение"
    ],
    "correctIndex": 3,
    "explanation": "Пустой @Catch() соответствует всем типам исключений, что делает этот фильтр универсальным перехватчиком. Чтобы сузить сопоставление, можно передать конкретные классы.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Что предоставляет этот конфигурационный модуль?\\n@Module({})\\nexport class ConfigModule {\\n  static forRoot(name: string): DynamicModule {\\n    return { module: ConfigModule, providers: [{ provide: \"NAME\", useValue: name }], exports: [\"NAME\"] };\\n  }\\n}",
    "options": [
      "Провайдеры, созданные при регистрации и экспортированные импортирующим модулям",
      "Экземпляр-синглтон ConfigModule",
      "Новый глобальный фильтр",
      "HTTP-маршрут для конфигурации"
    ],
    "correctIndex": 0,
    "explanation": "Динамический модуль возвращает объект DynamicModule, чьи провайдеры и exports вычисляются из аргументов, переданных в forRoot().",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "dependency-injection"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Какое значение внедряется как CONNECTION?\\n@Module({\\n  providers: [\\n    { provide: \"CONFIG\", useValue: { url: \"db\" } },\\n    { provide: \"CONNECTION\", inject: [\"CONFIG\"], useFactory: (c) => c.url }\\n  ]\\n})",
    "options": [
      "Экземпляр CONFIG",
      "undefined",
      "Строку \"db\"",
      "Класс модуля"
    ],
    "correctIndex": 2,
    "explanation": "useFactory получает внедрённое значение CONFIG и возвращает его свойство url, поэтому токен CONNECTION разрешается в строку \"db\".",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Что происходит, если у этого сервиса нет токена CACHE?\\n@Injectable()\\nexport class Service {\\n  constructor(@Optional() @Inject(\"CACHE\") private cache: any) {}\\n  read() { return this.cache ? this.cache.get(\"k\") : null; }\\n}",
    "options": [
      "Модуль не скомпилируется",
      "Nest внедрит undefined, и read() вернёт null",
      "Автоматически создастся кэш по умолчанию",
      "Конструктор выбросит TypeError"
    ],
    "correctIndex": 1,
    "explanation": "@Optional() говорит Nest не выбрасывать ошибку при отсутствии зависимости, поэтому параметр равен undefined, а защитное условие возвращает null.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Когда выполняется этот хук?\\n@Injectable()\\nexport class DbService implements OnApplicationShutdown {\\n  onApplicationShutdown(signal?: string) {\\n    console.log(\"closing\", signal);\\n  }\\n}",
    "options": [
      "Сразу после onModuleInit",
      "Перед каждым запросом",
      "Когда pipe выбрасывает ошибку",
      "Когда приложение завершает работу"
    ],
    "correctIndex": 3,
    "explanation": "OnApplicationShutdown вызывается во время app.close() или при сигнале завершения, после хуков onModuleDestroy и beforeApplicationShutdown.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Каков тип id в этом обработчике при GET /cats/abc?\\n@Get(\":id\")\\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\\n  return typeof id;\\n}",
    "options": [
      "Обработчик не вызовется, потому что будет брошена ошибка 400",
      "\"number\"",
      "\"string\"",
      "\"undefined\""
    ],
    "correctIndex": 0,
    "explanation": "ParseIntPipe пытается выполнить преобразование и выбрасывает BadRequestException для \"abc\", поэтому обработчик никогда не выполняется, а клиент получает 400.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Что получит обработчик при теле { name: \"Ann\", role: \"admin\" }?\\nclass Dto { @IsString() name: string; }\\n@Post()\\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: Dto) {\\n  return dto;\\n}",
    "options": [
      "И name, и role",
      "Только role",
      "Только name",
      "Пустой объект"
    ],
    "correctIndex": 2,
    "explanation": "Whitelist вырезает свойства без декораторов валидации, поэтому role удаляется, и обработчик получает объект, содержащий только name.",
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
    "question": "Какие поля появятся в ответе?\\nclass UserDto {\\n  @Exclude() password: string;\\n  @Expose() name: string;\\n}\\n@UseInterceptors(ClassSerializerInterceptor)\\n@Get()\\nme() { return Object.assign(new UserDto(), { password: \"x\", name: \"Ann\" }); }",
    "options": [
      "name и password",
      "Только name",
      "Только password",
      "Ни одно поле"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor применяет метаданные class-transformer: password исключается, а name включается в сериализованный ответ.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Какой статус этот фильтр отправляет при NotFoundException?\\n@Catch(HttpException)\\nclass Filter implements ExceptionFilter {\\n  catch(ex: HttpException, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(ex.getStatus()).send(\"missing\");\\n  }\\n}",
    "options": [
      "200",
      "400",
      "500",
      "404"
    ],
    "correctIndex": 3,
    "explanation": "NotFoundException несёт статус 404, и getStatus() возвращает его, поэтому фильтр отвечает 404 с телом \"missing\".",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters",
      "global-filters"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Какое тело ответа будет возвращено?\\n@Injectable()\\nclass Wrap implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    return next.handle().pipe(map(data => ({ data, ok: true })));\\n  }\\n}\\n@UseInterceptors(Wrap)\\n@Get()\\nlist() { return [1, 2]; }",
    "options": [
      "{ data: [1, 2], ok: true }",
      "[1, 2]",
      "{ ok: true }",
      "Пустое тело"
    ],
    "correctIndex": 0,
    "explanation": "Перехватчик отображает результат обработчика и оборачивает его, поэтому клиент получает объект с массивом в data и ok, равным true.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Что возвращается клиенту без токена?\\n@Injectable()\\nclass TokenGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    return !!ctx.switchToHttp().getRequest().headers.token;\\n  }\\n}\\n@UseGuards(TokenGuard)\\n@Get()\\nsecret() { return \"ok\"; }",
    "options": [
      "200 с \"ok\"",
      "404 Not Found",
      "403 Forbidden",
      "Пустой ответ 200"
    ],
    "correctIndex": 2,
    "explanation": "Возвращённое значение false заставляет Nest выбросить ForbiddenException, поэтому обработчик никогда не запускается, а клиент получает ответ 403.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "execution-context"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Для каких маршрутов выполняется это middleware?\\nexport class AppModule implements NestModule {\\n  configure(c: MiddlewareConsumer) {\\n    c.apply(Logger).forRoutes({ path: \"cats\", method: RequestMethod.GET });\\n  }\\n}",
    "options": [
      "Для всех маршрутов",
      "Только для POST /cats",
      "Только для GET /cats",
      "Ни для каких маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Передача объекта маршрута с path и method ограничивает middleware именно этой комбинацией HTTP-метода и пути.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Что вернёт этот обработчик при GET /items/12?\\n@Controller(\"items\")\\nexport class ItemsController {\\n  @Get(\":id\")\\n  get(@Param(\"id\", ParseIntPipe) id: number) {\\n    return id + 1;\\n  }\\n}",
    "options": [
      "\"121\"",
      "12",
      "NaN",
      "13"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe преобразует строку маршрута \"12\" в число 12, поэтому прибавление 1 возвращает число 13.",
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
    "question": "Какой декоратор читает исходный запрос Express?\\n@Get()\\nread(@Req() req: Request, @Res() res: Response) {\\n  res.status(200).json({ agent: req.headers[\"user-agent\"] });\\n}",
    "options": [
      "@Request() или @Req()",
      "@Body()",
      "@Query()",
      "@Session()"
    ],
    "correctIndex": 0,
    "explanation": "@Req() — это псевдоним @Request() и внедряет объектный запрос платформы, а @Res() даёт полный контроль над ответом.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Во что разрешается параметр @User()?\\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\\n  const req = ctx.switchToHttp().getRequest();\\n  return data ? req.user[data] : req.user;\\n});\\n@Get()\\nme(@User(\"name\") name: string) { return name; }",
    "options": [
      "Весь объект запроса",
      "Объект ответа",
      "Свойство name из req.user",
      "Новый экземпляр пользователя"
    ],
    "correctIndex": 2,
    "explanation": "Фабрика получает data, переданные декоратору, и контекст выполнения, поэтому @User(\"name\") возвращает req.user.name.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Что делает этот код bootstrap?\\nconst app = await NestFactory.create(AppModule);\\napp.enableCors();\\nawait app.listen(3000);",
    "options": [
      "Создаёт контекст приложения без HTTP",
      "Создаёт HTTP-приложение, включает CORS и слушает порт 3000",
      "Генерирует новый модуль",
      "Запускает модульные тесты"
    ],
    "correctIndex": 1,
    "explanation": "NestFactory.create() строит приложение из корневого модуля, enableCors() настраивает заголовки CORS, а listen() запускает HTTP-сервер.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "modules"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Какие сообщения выводятся по умолчанию?\\nconst logger = new Logger(\"MyService\");\\nlogger.log(\"started\");\\nlogger.debug(\"details\");\\nlogger.error(\"failed\");",
    "options": [
      "Только error",
      "Только log и error",
      "Ничего в продакшене",
      "log, debug и error"
    ],
    "correctIndex": 3,
    "explanation": "Уровни логгера по умолчанию включают log, error, warn, debug и verbose, поэтому все три вызова дают вывод, если уровни не ограничены.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Что возвращает get<string>(\"PORT\", \"3000\"), когда PORT не задан?\\n@Injectable()\\nexport class AppService {\\n  constructor(private config: ConfigService) {}\\n  port() { return this.config.get<string>(\"PORT\", \"3000\"); }\\n}",
    "options": [
      "Строку \"3000\"",
      "undefined",
      "Выбрасывается ошибка",
      "Число 3000"
    ],
    "correctIndex": 0,
    "explanation": "ConfigService.get() возвращает заданное значение по умолчанию, когда ключ отсутствует, а шаблонный тип не преобразует строку.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Что делает этот код после промаха кэша?\\nconstructor(@Inject(CACHE_MANAGER) private cache: Cache) {}\\nasync get() {\\n  const hit = await this.cache.get(\"key\");\\n  if (!hit) await this.cache.set(\"key\", \"value\", 1000);\\n  return hit || \"value\";\\n}",
    "options": [
      "Выбрасывает ошибку при промахе",
      "Удаляет ключ",
      "Сохраняет \"value\" с TTL 1000 единиц и возвращает его",
      "Возвращает undefined"
    ],
    "correctIndex": 2,
    "explanation": "При промахе set() сохраняет значение с заданным TTL, а метод возвращает запасное значение. В противном случае get() возвращает закэшированное значение.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Какой репозиторий внедряется здесь?\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\\n  all() { return this.repo.find(); }\\n}",
    "options": [
      "Модель Mongoose",
      "Репозиторий TypeORM для сущности Cat",
      "Клиент Prisma",
      "Исходное соединение с базой данных"
    ],
    "correctIndex": 1,
    "explanation": "@InjectRepository() разрешает токен Repository из TypeORM, зарегистрированный TypeOrmModule.forFeature() для заданной сущности.",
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
    "question": "Что возвращает этот вызов Prisma?\\n@Injectable()\\nexport class UsersService {\\n  constructor(private prisma: PrismaService) {}\\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\\n}",
    "options": [
      "Всех пользователей, включая неактивных",
      "Одного пользователя",
      "Строку исходного SQL",
      "Только активных пользователей"
    ],
    "correctIndex": 3,
    "explanation": "findMany() возвращает подходящие записи, а фильтр where ограничивает результат пользователями, у которых поле active равно true.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Какая модель внедряется в этот сервис?\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectModel(Cat.name) private model: Model<Cat>) {}\\n  all() { return this.model.find().exec(); }\\n}",
    "options": [
      "Модель Mongoose, зарегистрированная для Cat",
      "Репозиторий TypeORM",
      "Экземпляр Sequelize",
      "Делегат Prisma"
    ],
    "correctIndex": 0,
    "explanation": "@InjectModel(Cat.name) разрешает токен модели Mongoose, созданный MongooseModule.forFeature(), позволяя выполнять запросы к документам.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Что произойдёт, если вторая операция завершится с ошибкой?\\nawait this.dataSource.transaction(async (manager) => {\\n  await manager.save(account1);\\n  await manager.save(account2);\\n});",
    "options": [
      "Сохранится только первый save",
      "Оба save будут зафиксированы",
      "Оба save будут откачены",
      "Ошибка будет проигнорирована"
    ],
    "correctIndex": 2,
    "explanation": "Транзакция-колбэк откатывает все изменения при отклонении, поэтому ошибка во втором save отменяет и первый.",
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
    "question": "Что делает этот вызов репозитория?\\nasync create() {\\n  const cat = this.repo.create({ name: \"Milo\" });\\n  return this.repo.save(cat);\\n}",
    "options": [
      "Только строит сущность в памяти",
      "Сохраняет новую строку Cat и возвращает её",
      "Удаляет существующих котов",
      "Запускает транзакцию вручную"
    ],
    "correctIndex": 1,
    "explanation": "create() строит экземпляр сущности, а save() сохраняет его, вставляя новую строку, поскольку у сущности ещё нет первичного ключа.",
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
    "question": "Каков эффект этого кода bootstrap?\\nconst app = await NestFactory.create(AppModule);\\napp.setGlobalPrefix(\"api\");\\nawait app.listen(3000);",
    "options": [
      "Маршруты отдаются на порту 3000 без префикса",
      "Приложение вместо этого запускает тесты",
      "Регистрируются только глобальные фильтры",
      "Маршруты отдаются под /api на порту 3000"
    ],
    "correctIndex": 3,
    "explanation": "setGlobalPrefix() добавляет /api в начало каждого пути маршрута, а listen() запускает HTTP-сервер на порту 3000.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "routing"
    ]
  }
];
