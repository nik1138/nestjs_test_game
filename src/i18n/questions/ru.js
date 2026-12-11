// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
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
      "Способ объявить маршруты",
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
    "explanation": "ExecutionContext абстрагирует транспорт, чтобы enhancers могли проверять обработчик, класс и платформенно-зависимый запрос.",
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
    "question": "Что регистрирует этот код?\n\n```\n@Module({\n  controllers: [AppController],\n  providers: [AppService]\n})\nexport class AppModule {}\n```",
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
    "question": "Какой HTTP-запрос обрабатывает findOne?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get(\":id\")\n  findOne() { return \"one\"; }\n}\n```",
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
    "question": "Что происходит для GET /files/any/path?\n\n```\n@Controller(\"files\")\nexport class FilesController {\n  @Get(\"*\")\n  wildcard() { return \"fallback\"; }\n}\n```",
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
    "question": "Что могут внедрить другие провайдеры в этом модуле?\n\n```\n@Module({\n  providers: [{ provide: \"CONFIG\", useValue: { debug: true } }]\n})\nexport class AppModule {}\n```",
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
    "question": "Что должно быть истинным, чтобы этот сервис можно было создать?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(private readonly repo: CatRepository) {}\n}\n```",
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
    "question": "Что получит контроллер, вызвав add(2, 3) на внедренном CalcService?\n\n```\n@Injectable()\nexport class CalcService {\n  add(a: number, b: number) { return a + b; }\n}\n```",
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
    "question": "Каков эффект этого кода начальной загрузки?\n\n```\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  await app.listen(3000);\n}\nbootstrap();\n```",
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
    "question": "Когда этот сервис выводит ready в лог?\n\n```\n@Injectable()\nexport class CacheService implements OnModuleInit {\n  onModuleInit() { console.log(\"ready\"); }\n}\n```",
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
    "question": "Что происходит, когда это промежуточное ПО применяется к маршруту?\n\n```\nexport function logger(req: Request, res: Response, next: NextFunction) {\n  console.log(req.method);\n  next();\n}\n```",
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
    "question": "Что возвращается для GET /items/42?\n\n```\n@Get(\":id\")\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\n  return typeof id;\n}\n```",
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
    "question": "Что происходит с запросами, защищёнными этим guard-ом?\n\n```\n@Injectable()\nexport class AuthGuard implements CanActivate {\n  canActivate() { return false; }\n}\n```",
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
    "question": "Что @User() предоставляет обработчику?\n\n```\nexport const User = createParamDecorator(\n  (_data: unknown, ctx: ExecutionContext) => {\n    const req = ctx.switchToHttp().getRequest();\n    return req.user;\n  }\n);\n```",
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
    "question": "Что возвращает read для запроса с Host: example.com?\n\n```\n@Get(\"headers\")\nread(@Headers(\"host\") host: string) {\n  return host;\n}\n```",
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
    "question": "При активном глобальном ValidationPipe что происходит, когда email недопустим?\n\n```\nexport class CreateUserDto {\n  @IsEmail()\n  email: string;\n}\n```",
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
    "question": "Что делает эта опция пайпа?\n\n```\napp.useGlobalPipes(new ValidationPipe({ whitelist: true }));\n```",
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
    "question": "При включённом ClassSerializerInterceptor что сериализуется?\n\n```\nexport class UserDto {\n  @Exclude()\n  password: string;\n  @Expose()\n  name: string;\n}\n```",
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
    "question": "Какой код состояния Nest отправляет по умолчанию?\n\n```\n@Get()\nfind() {\n  throw new NotFoundException(\"missing\");\n}\n```",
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
    "question": "Какое влияние этот интерсептор оказывает на ответ?\n\n```\nexport class TimingInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(tap((v) => v));\n  }\n}\n```",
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
    "question": "Что делает эта конфигурация модуля?\n\n```\n@Module({\n  imports: [TypeOrmModule.forRoot({ type: \"sqlite\", database: \"db.sqlite\", autoLoadEntities: true })]\n})\nexport class AppModule {}\n```",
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
    "question": "Какая регистрация провайдера требуется, чтобы этот конструктор разрешился?\n\n```\n@Injectable()\nexport class UserService {\n  constructor(@InjectRepository(User) private repo: Repository<User>) {}\n}\n```",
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
    "question": "Что делает этот сервис при запуске?\n\n```\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleInit {\n  async onModuleInit() { await this.$connect(); }\n}\n```",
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
    "question": "Что внедрённая модель позволяет делать сервису?\n\n```\nconstructor(@InjectModel(Cat.name) private model: Model<Cat>) {}\n```",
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
    "question": "Каков наиболее вероятный тип user?\n\n```\nconst user = await this.repo.findOne({ where: { id: 1 } });\n```",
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
    "question": "Что происходит, если второй вызов save выбрасывает исключение?\n\n```\nawait this.dataSource.manager.transaction(async (manager) => {\n  await manager.save(a);\n  await manager.save(b);\n});\n```",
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
    "question": "Что содержит value, когда ключ отсутствует?\n\n```\nconst value = await this.cacheManager.get(\"key\");\n```",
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
    "question": "Откуда ConfigService обычно читает PORT?\n\n```\nconstructor(private config: ConfigService) {}\ngetPort() { return this.config.get<string>(\"PORT\"); }\n```",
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
    "question": "Что включается в вывод регистратора по умолчанию?\n\n```\nprivate readonly logger = new Logger(CatsService.name);\nthis.logger.log(\"created\");\n```",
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
    "question": "В JWT-стратегии Passport куда помещается возвращаемый объект?\n\n```\nasync validate(payload: any) {\n  return { userId: payload.sub, username: payload.username };\n}\n```",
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
    "question": "Что здесь означает возврат true?\n\n```\nconst roles = this.reflector.get<string[]>(\"roles\", context.getHandler());\nif (!roles) return true;\n```",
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
    "question": "Что происходит, когда клиент отправляет chat с hello?\n\n```\n@SubscribeMessage(\"chat\")\nhandleMessage(@MessageBody() data: string) {\n  return data;\n}\n```",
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
    "question": "Что определяет этот резолвер?\n\n```\n@Resolver(() => Cat)\nexport class CatsResolver {\n  @Query(() => [Cat])\n  cats() { return []; }\n}\n```",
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
    "question": "Как часто выполняется handleCron?\n\n```\n@Cron(\"0 * * * *\")\nhandleCron() {\n  console.log(\"tick\");\n}\n```",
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
    "question": "Что делает этот вызов?\n\n```\nawait this.emailQueue.add(\"welcome\", { userId: 42 });\n```",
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
    "question": "Что возвращает module.get(CalcService)?\n\n```\nconst module = await Test.createTestingModule({ providers: [CalcService] }).compile();\nconst service = module.get(CalcService);\n```",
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
    "question": "Что делает этот сквозной тест?\n\n```\nconst res = await request(app.getHttpServer())\n  .get(\"/cats\")\n  .expect(200);\n```",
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
    "question": "Какая команда CLI создала этот пустой класс модуля?\n\n```\n// nest g module users\n@Module({})\nexport class UsersModule {}\n```",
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
    "question": "Где отдаётся сгенерированная документация?\n\n```\nconst document = SwaggerModule.createDocument(app, config);\nSwaggerModule.setup(\"api\", app, document);\n```",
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
    "question": "Что делает этот обработчик микросервиса?\n\n```\n@MessagePattern(\"sum\")\nsum(@Payload() data: number[]) {\n  return data.reduce((a, b) => a + b, 0);\n}\n```",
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
    "question": "Что этот код получает в HTTP guard-е?\n\n```\nconst http = context.switchToHttp();\nconst req = http.getRequest();\n```",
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
    "question": "Каков эффект этой строки начальной загрузки?\n\n```\napp.useGlobalFilters(new AllExceptionsFilter());\n```",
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
    "question": "Для чего нужен этот метод forRoot?\n\n```\nstatic forRoot(options: Options): DynamicModule {\n  return { module: LibModule, providers: [{ provide: OPTIONS, useValue: options }], exports: [OPTIONS] };\n}\n```",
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
    "question": "Что возвращает create для POST-тела с именем Ana?\n\n```\n@Post()\ncreate(@Body() dto: CreateUserDto) {\n  return dto;\n}\n```",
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
    "question": "Что включает опция transform: true?\n\n```\napp.useGlobalPipes(new ValidationPipe({ transform: true }));\n```",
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
    "question": "Когда AuthGuard выполняется для GET /me?\n\n```\n@UseGuards(AuthGuard)\n@Get(\"me\")\nme() { return \"ok\"; }\n```",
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
    "question": "Что происходит с запросом без заголовка authorization?\n\n```\nexport function auth(req: any, res: any, next: () => void) {\n  if (!req.headers.authorization) return res.status(401).send();\n  next();\n}\n```",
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
    "question": "Что возвращает @CurrentUser(\"id\")?\n\n```\nexport const CurrentUser = createParamDecorator(\n  (data: string, ctx: ExecutionContext) => {\n    const req = ctx.switchToHttp().getRequest();\n    return data ? req.user[data] : req.user;\n  }\n);\n```",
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
    "question": "Почему Nest не отправляет возвращаемое значение из этого обработчика?\n\n```\n@Get(\"download\")\ndownload(@Res() res: Response) {\n  res.download(\"file.txt\");\n}\n```",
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
    "question": "При включённом ValidationPipe какая полезная нагрузка проходит проверку?\n\n```\nexport class CreateUserDto {\n  @IsEmail()\n  @IsNotEmpty()\n  email: string;\n}\n```",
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
    "question": "Когда вызывается этот хук?\n\n```\nasync beforeApplicationShutdown(signal?: string) {\n  await this.db.close();\n}\n```",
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
    "question": "Какой URL достигает обработчика, объявленного с @Get(\"x\") в контроллере cats?\n\n```\nconst app = await NestFactory.create(AppModule);\napp.setGlobalPrefix(\"api\");\napp.enableCors();\nawait app.listen(3000);\n```",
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
    "question": "Что происходит, когда тело содержит { name: \"Ann\", role: \"admin\" }?\n\n```\nclass CreateDto {\n  @IsString() name: string;\n}\n@Post()\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: CreateDto) {\n  return dto;\n}\n```",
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
    "question": "При активном ValidationPipe какое тело будет принято?\n\n```\nclass UserDto {\n  @IsEmail() email: string;\n  @MinLength(6) password: string;\n}\n@Post()\nsignup(@Body() dto: UserDto) { return dto; }\n```",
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
    "question": "Какое свойство появится в ответе?\n\n```\nclass UserEntity {\n  @Exclude() password: string;\n  @Expose() name: string;\n}\n@UseInterceptors(ClassSerializerInterceptor)\n@Get()\nme() { return new UserEntity(); }\n```",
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
    "question": "При включённом ClassSerializerInterceptor какой будет результат?\n\n```\nclass UserDto {\n  @Exclude({ toPlainOnly: true }) secret: string;\n  name: string;\n}\n@Get()\nuser(): UserDto { return Object.assign(new UserDto(), { secret: \"x\", name: \"Ann\" }); }\n```",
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
    "question": "Что этот фильтр отправляет при NotFoundException?\n\n```\n@Catch(HttpException)\nclass MyFilter implements ExceptionFilter {\n  catch(exception: HttpException, host: ArgumentsHost) {\n    host.switchToHttp().getResponse()\n      .status(exception.getStatus()).send({ ok: false });\n  }\n}\n```",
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
    "question": "Какой класс исключения по умолчанию даёт HTTP 400?\n\n```\n@Get()\nfail() {\n  throw new BadRequestException(\"bad input\");\n}\n```",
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
    "question": "Как активировать этот фильтр для всего приложения?\n\n```\n@Catch()\nclass AllFilter implements ExceptionFilter {\n  catch(exception: unknown, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(500).send(\"error\");\n  }\n}\n```",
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
    "question": "Какое тело ответа вернётся?\n\n```\n@Injectable()\nclass WrapInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(map(data => ({ data, ok: true })));\n  }\n}\n@UseInterceptors(WrapInterceptor)\n@Get()\nlist() { return [1, 2]; }\n```",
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
    "question": "Когда выполняется строка логирования?\n\n```\n@Injectable()\nclass TimingInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    const start = Date.now();\n    return next.handle().pipe(tap(() => console.log(Date.now() - start)));\n  }\n}\n```",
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
    "question": "Что происходит, если этот guard применён и возвращает false?\n\n```\n@Injectable()\nclass AuthGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    return !!ctx.switchToHttp().getRequest().headers.token;\n  }\n}\n@UseGuards(AuthGuard)\n@Get()\nsecret() { return \"ok\"; }\n```",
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
    "question": "Что получит обработчик при GET /items/12?\n\n```\n@Get(\":id\")\nget(@Param(\"id\", ParseIntPipe) id: number) {\n  return typeof id;\n}\n```",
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
    "question": "Что делает это middleware?\n\n```\nconst logger = (req: Request, res: Response, next: NextFunction) => {\n  console.log(req.method);\n  next();\n};\nexport class AppModule implements NestModule {\n  configure(c: MiddlewareConsumer) { c.apply(logger).forRoutes(\"*\"); }\n}\n```",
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
    "question": "Какое значение внедряется в userId?\n\n```\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\n  const req = ctx.switchToHttp().getRequest();\n  return req.user[data];\n});\n@Get()\nme(@User(\"id\") userId: string) { return userId; }\n```",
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
    "question": "Что вернёт этот обработчик при запросе с заголовком x-trace: abc?\n\n```\n@Get()\ntrace(@Req() req: Request) {\n  return req.headers[\"x-trace\"];\n}\n```",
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
    "question": "Что позволяет этот модуль?\n\n```\n@Module({\n  providers: [ConfigService],\n  exports: [ConfigService]\n})\nexport class ConfigModule {}\n```",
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
    "question": "Какое значение внедряется как API_URL?\n\n```\n@Module({\n  providers: [{\n    provide: \"API_URL\",\n    useFactory: () => process.env.API_URL || \"http://localhost\"\n  }]\n})\nexport class AppModule {}\n```",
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
    "question": "Как контроллер должен внедрить этот провайдер?\n\n```\n@Module({\n  providers: [{ provide: \"TOKEN\", useValue: { key: \"abc\" } }]\n})\nexport class AppModule {}\n```",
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
    "question": "В каком порядке выполняются эти хуки при завершении работы?\n\n```\nexport class AppService implements OnModuleDestroy, OnApplicationShutdown {\n  onModuleDestroy() { console.log(\"module\"); }\n  onApplicationShutdown() { console.log(\"app\"); }\n}\n```",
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
    "question": "Что делает этот блок конфигурации?\n\n```\n@Module({\n  imports: [TypeOrmModule.forRoot({\n    type: \"postgres\", host: \"localhost\",\n    entities: [Cat], synchronize: true\n  })]\n})\nexport class AppModule {}\n```",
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
    "question": "Какой репозиторий внедряется здесь?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(\n    @InjectRepository(Cat) private repo: Repository<Cat>\n  ) {}\n}\n```",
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
    "question": "Что возвращает этот запрос?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n  find() { return this.repo.find({ where: { age: 3 } }); }\n}\n```",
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
    "question": "Что делает onModuleInit здесь?\n\n```\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleInit {\n  async onModuleInit() { await this.$connect(); }\n}\n```",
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
    "question": "Что возвращает этот вызов Prisma?\n\n```\n@Injectable()\nexport class UserService {\n  constructor(private prisma: PrismaService) {}\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\n}\n```",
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
    "question": "Какой токен предоставляет модель Cat?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectModel(Cat.name) private catModel: Model<CatDocument>) {}\n  list() { return this.catModel.find().exec(); }\n}\n```",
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
    "question": "Что предоставляет этот пользовательский репозиторий?\n\n```\n@Injectable()\nexport class CatRepository {\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n  findByName(name: string) { return this.repo.find({ where: { name } }); }\n}\n```",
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
    "question": "Что произойдёт, если второй save завершится с ошибкой?\n\n```\nasync transfer(dataSource: DataSource) {\n  await dataSource.transaction(async (manager) => {\n    await manager.save(new Cat());\n    await manager.save(new Cat());\n  });\n}\n```",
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
    "question": "Каков срок жизни кэша здесь?\n\n```\n@Module({\n  imports: [CacheModule.register({ ttl: 5, isGlobal: true })]\n})\nexport class AppModule {}\n```",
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
    "question": "Что делает @CacheTTL(60)?\n\n```\n@Controller(\"items\")\nexport class ItemsController {\n  @Get()\n  @UseInterceptors(CacheInterceptor)\n  @CacheTTL(60)\n  list() { return []; }\n}\n```",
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
    "question": "Как прочитать PORT из окружения?\n\n```\n@Injectable()\nexport class AppService {\n  constructor(private config: ConfigService) {}\n  port() { return this.config.get<string>(\"PORT\"); }\n}\n```",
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
    "question": "Что даёт isGlobal: true?\n\n```\n@Module({\n  imports: [ConfigModule.forRoot({ isGlobal: true })]\n})\nexport class AppModule {}\n```",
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
    "question": "Какой текст выдаёт этот логгер?\n\n```\n@Injectable()\nexport class CatsService {\n  private readonly logger = new Logger(CatsService.name);\n  find() { this.logger.log(\"finding cats\"); }\n}\n```",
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
    "question": "Какой вызов пишет сообщение уровня error?\n\n```\n@Injectable()\nexport class AppService {\n  private readonly logger = new Logger(AppService.name);\n  fail() { this.logger.error(\"db down\"); }\n}\n```",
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
    "question": "Что использует AuthGuard(\"local\")?\n\n```\n@Controller(\"auth\")\nexport class AuthController {\n  @UseGuards(AuthGuard(\"local\"))\n  @Post(\"login\")\n  login(@Request() req) { return req.user; }\n}\n```",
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
    "question": "Для помеченного маршрута что возвращает getAllAndOverride(\"roles\", ...)?\n\n```\n@Roles(\"admin\")\n@Get(\"admin\")\nadmin() { return \"ok\"; }\nexport class RolesGuard implements CanActivate {\n  constructor(private reflector: Reflector) {}\n  canActivate(ctx: ExecutionContext) {\n    return this.reflector.getAllAndOverride(\"roles\", [ctx.getHandler(), ctx.getClass()]) === undefined;\n  }\n}\n```",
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
    "question": "Какое сообщение обрабатывает handleEvent?\n\n```\n@WebSocketGateway()\nexport class EventsGateway {\n  @SubscribeMessage(\"events\")\n  handleEvent(@MessageBody() data: string): string {\n    return data;\n  }\n}\n```",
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
    "question": "Какой вид поля определяет этот resolver?\n\n```\n@Resolver()\nexport class CatsResolver {\n  @Query(() => [Cat])\n  cats() { return []; }\n}\n```",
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
    "question": "Как часто выполняется эта задача?\n\n```\n@Injectable()\nexport class TasksService {\n  @Cron(\"0 */2 * * * *\")\n  handle() { console.log(\"tick\"); }\n}\n```",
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
    "question": "Какой метод обрабатывает задачи?\n\n```\n@Processor(\"email\")\nexport class EmailProcessor {\n  @Process(\"welcome\")\n  async handle(job: Job) {\n    await sendMail(job.data);\n  }\n}\n```",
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
    "question": "Что возвращает module.get?\n\n```\nconst module = await Test.createTestingModule({\n  providers: [CatsService]\n}).compile();\nconst service = module.get<CatsService>(CatsService);\n```",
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
    "question": "Какую проверку делает этот тест?\n\n```\nconst app = moduleFixture.createNestApplication();\nawait app.init();\nreturn request(app.getHttpServer())\n  .get(\"/cats\")\n  .expect(200);\n```",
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
    "question": "Какая CLI-команда генерирует этот файл?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get()\n  findAll() { return []; }\n}\n```",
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
    "question": "Что добавляет @ApiOperation?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @ApiOperation({ summary: \"List cats\" })\n  @Get()\n  findAll() { return []; }\n}\n```",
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
    "question": "Что за обработчик sum?\n\n```\n@Controller()\nexport class SumController {\n  @MessagePattern(\"sum\")\n  sum(@Payload() data: number[]) {\n    return data.reduce((a, b) => a + b, 0);\n  }\n}\n```",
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
    "question": "Что печатает строка логирования?\n\n```\n@Injectable()\nclass AuditInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    console.log(ctx.getClass().name, ctx.getHandler().name);\n    return next.handle();\n  }\n}\n```",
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
    "question": "Что включает этот bootstrap?\n\n```\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  app.enableCors({ origin: \"https://example.com\" });\n  await app.listen(3000);\n}\nbootstrap();\n```",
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
    "question": "Какое значение у id при GET /cats/7?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get(\":id\")\n  findOne(@Param(\"id\") id: string) {\n    return id;\n  }\n}\n```",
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
    "question": "Какой результат у этого вызова сервиса?\n\n```\n@Injectable()\nexport class CalcService {\n  private total = 0;\n  add(n: number) { this.total += n; return this.total; }\n}\n// injected into a singleton provider scope\n```",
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
    "question": "Какая ошибка возникнет из этого DTO при ValidationPipe?\n\n```\nclass CreateCatDto {\n  @IsInt() @Min(1) age: number;\n}\n@Post()\ncreate(@Body() dto: CreateCatDto) { return dto; }\n// body: { age: 0 }\n```",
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
    "question": "Какое поле включается в ответ?\n\n```\n@Controller(\"users\")\nexport class UsersController {\n  @UseInterceptors(ClassSerializerInterceptor)\n  @Get()\n  me() { return Object.assign(new UserDto(), { id: 1, password: \"x\" }); }\n}\nclass UserDto { @Expose() id: number; @Exclude() password: string; }\n```",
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
    "question": "Что делает этот вызов Prisma?\n\n```\n@Injectable()\nexport class TransferService {\n  constructor(private prisma: PrismaService) {}\n  run() {\n    return this.prisma.$transaction([\n      this.prisma.account.update({ where: { id: 1 }, data: { balance: { decrement: 10 } } }),\n      this.prisma.account.update({ where: { id: 2 }, data: { balance: { increment: 10 } } })\n    ]);\n  }\n}\n```",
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
    "question": "Какие методы ExecutionContext добавляет поверх ArgumentsHost для проверки текущего обработчика?",
    "options": [
      "getClass() и getHandler(), а также switchToHttp()/switchToRpc()/switchToWs() для доступа к аргументам конкретного транспорта",
      "Только getRequest() и getResponse()",
      "getUser() и getRoles()",
      "getSchema() и getModule()"
    ],
    "correctIndex": 0,
    "explanation": "ExecutionContext расширяет ArgumentsHost методами getClass() и getHandler() для текущего контроллера и обработчика, а также вспомогательными switchToHttp(), switchToRpc() и switchToWs() для доступа к аргументам конкретного транспорта текущего контекста HTTP, RPC или WebSocket.",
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
    "question": "Что происходит с запросом без заголовка Authorization?\n\n```\n@Injectable()\nexport class JwtGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    return !!ctx.switchToHttp().getRequest().headers.authorization;\n  }\n}\n@UseGuards(JwtGuard)\n@Get()\nme() { return \"secret\"; }\n```",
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
    "question": "Что Nest прикрепляет к запросу после успеха этой стратегии?\n\n```\n@Injectable()\nexport class JwtStrategy extends PassportStrategy(Strategy) {\n  constructor() { super({ secretOrKey: \"key\" }); }\n  validate(payload: any) { return { id: payload.sub, name: payload.name }; }\n}\n```",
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
    "question": "Какой роли разрешено вызывать этот маршрут?\n\n```\nconst ROLES = Reflector.createKey(\"roles\");\n@SetMetadata(ROLES, [\"admin\"])\n@UseGuards(RolesGuard)\n@Get()\nadminOnly() { return \"ok\"; }\n// guard reads Reflector.get(ROLES) and compares user roles\n```",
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
    "question": "Какой ответ этот guard даёт пользователю без роли admin?\n\n```\n@Injectable()\nclass RolesGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    const user = ctx.switchToHttp().getRequest().user;\n    if (user.role !== \"admin\") throw new ForbiddenException();\n    return true;\n  }\n}\n```",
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
    "question": "Что получит клиент после отправки сообщения \"chat\"?\n\n```\n@WebSocketGateway()\nexport class ChatGateway {\n  @SubscribeMessage(\"chat\")\n  handle(@MessageBody() text: string): WsResponse<string> {\n    return { event: \"chatReply\", data: text.toUpperCase() };\n  }\n}\n```",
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
    "question": "Какой клиент получает сообщение в этом обработчике?\n\n```\n@SubscribeMessage(\"ping\")\nhandle(@ConnectedSocket() client: Socket, @MessageBody() data: string) {\n  client.emit(\"pong\", data);\n  return data;\n}\n```",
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
    "question": "Какой тип возвращает этот GraphQL-запрос для id 1?\n\n```\n@Resolver(() => User)\nexport class UsersResolver {\n  @Query(() => User)\n  user(@Args(\"id\", { type: () => Int }) id: number) {\n    return { id, name: \"Ann\" };\n  }\n}\n```",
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
    "question": "Какую GraphQL-операцию предоставляет этот метод?\n\n```\n@Resolver()\nexport class CatsResolver {\n  @Mutation(() => String)\n  createCat(@Args(\"name\") name: string) {\n    return \"Created \" + name;\n  }\n}\n```",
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
    "question": "Когда выполняется этот метод?\n\n```\n@Injectable()\nexport class ReportsService {\n  @Cron(\"0 9 * * 1\")\n  weekly() {\n    console.log(\"report\");\n  }\n}\n```",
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
    "question": "Как часто выполняется cleanup?\n\n```\n@Injectable()\nexport class CleanupService {\n  @Interval(2000)\n  cleanup() {\n    console.log(\"tick\");\n  }\n}\n```",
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
    "question": "Что обрабатывает задачи, добавленные в очередь \"email\"?\n\n```\n@Processor(\"email\")\nexport class EmailConsumer {\n  @Process(\"welcome\")\n  async send(job: Job<{ to: string }>) {\n    return job.data.to;\n  }\n}\n```",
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
    "question": "Каков эффект этого вызова?\n\n```\n@Injectable()\nexport class Mailer {\n  constructor(@InjectQueue(\"email\") private queue: Queue) {}\n  send(to: string) {\n    return this.queue.add(\"welcome\", { to });\n  }\n}\n```",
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
    "question": "Какой сервис скомпилированный тестовый модуль внедряет в UsersService?\n\n```\nconst module = await Test.createTestingModule({\n  providers: [UsersService, { provide: DB, useValue: realDb }]\n}).overrideProvider(DB).useValue(fakeDb).compile();\n```",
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
    "question": "Что возвращает module.get(UsersService)?\n\n```\nconst module = await Test.createTestingModule({\n  providers: [UsersService]\n}).compile();\nconst service = module.get(UsersService);\n```",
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
    "question": "Что утверждает этот e2e-тест?\n\n```\nconst app = moduleFixture.createNestApplication();\nawait app.init();\nawait request(app.getHttpServer()).get(\"/cats\").expect(200);\nawait app.close();\n```",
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
    "question": "Зачем вызывать app.close() в конце e2e-теста?\n\n```\nawait request(app.getHttpServer()).get(\"/health\").expect(200);\nawait app.close();\n```",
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
    "question": "Какая схема CLI создала этот файл?\n\n```\nimport { Injectable } from \"@nestjs/common\";\nexport class CatsService {\n  findAll() { return [\"cat\"]; }\n}\n```",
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
    "question": "Какая команда вместе генерирует CRUD-контроллер, сервис, DTO и модуль?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  constructor(private readonly catsService: CatsService) {}\n}\n```",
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
    "question": "Какие метаданные этот DTO добавляет в документ OpenAPI?\n\n```\nclass CreateUserDto {\n  @ApiProperty({ example: \"a@b.com\" })\n  email: string;\n}\n@Post()\ncreate(@Body() dto: CreateUserDto) {}\n```",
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
    "question": "Что делает SwaggerModule.setup(\"api\", app, document)?\n\n```\nconst doc = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle(\"API\").build());\nSwaggerModule.setup(\"api\", app, doc);\n```",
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
    "question": "Какой шаблон принимает этот обработчик микросервиса?\n\n```\n@Controller()\nexport class MathController {\n  @MessagePattern(\"sum\")\n  sum(@Payload() data: number[]) {\n    return data.reduce((a, b) => a + b, 0);\n  }\n}\n```",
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
    "question": "Что возвращает client.send(\"sum\", [1, 2, 3])?\n\n```\n@Injectable()\nexport class Gateway {\n  constructor(@Inject(\"MATH\") private client: ClientProxy) {}\n  total() {\n    return this.client.send(\"sum\", [1, 2, 3]);\n  }\n}\n```",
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
    "question": "Какое свойство проверяет этот guard?\n\n```\n@Injectable()\nclass HeaderGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    const req = ctx.switchToHttp().getRequest();\n    return req.headers[\"x-api-key\"] === \"secret\";\n  }\n}\n```",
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
    "question": "Что ctx.getHandler() возвращает в перехватчике?\n\n```\n@Injectable()\nclass LogInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    console.log(ctx.getClass().name, ctx.getHandler().name);\n    return next.handle();\n  }\n}\n```",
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
    "question": "Как этот фильтр делается глобальным?\n\n```\n@Catch(HttpException)\nclass HttpFilter implements ExceptionFilter {\n  catch(ex: HttpException, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(ex.getStatus()).send();\n  }\n}\n@Module({ providers: [{ provide: APP_FILTER, useClass: HttpFilter }] })\n```",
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
    "question": "Какие исключения обрабатывает этот фильтр?\n\n```\n@Catch()\nclass AllFilter implements ExceptionFilter {\n  catch(exception: unknown, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(500).send(\"error\");\n  }\n}\n```",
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
    "question": "Что предоставляет этот конфигурационный модуль?\n\n```\n@Module({})\nexport class ConfigModule {\n  static forRoot(name: string): DynamicModule {\n    return { module: ConfigModule, providers: [{ provide: \"NAME\", useValue: name }], exports: [\"NAME\"] };\n  }\n}\n```",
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
    "question": "Какое значение внедряется как CONNECTION?\n\n```\n@Module({\n  providers: [\n    { provide: \"CONFIG\", useValue: { url: \"db\" } },\n    { provide: \"CONNECTION\", inject: [\"CONFIG\"], useFactory: (c) => c.url }\n  ]\n})\n```",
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
    "question": "Что происходит, если у этого сервиса нет токена CACHE?\n\n```\n@Injectable()\nexport class Service {\n  constructor(@Optional() @Inject(\"CACHE\") private cache: any) {}\n  read() { return this.cache ? this.cache.get(\"k\") : null; }\n}\n```",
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
    "question": "Когда выполняется этот хук?\n\n```\n@Injectable()\nexport class DbService implements OnApplicationShutdown {\n  onApplicationShutdown(signal?: string) {\n    console.log(\"closing\", signal);\n  }\n}\n```",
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
    "question": "Каков тип id в этом обработчике при GET /cats/abc?\n\n```\n@Get(\":id\")\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\n  return typeof id;\n}\n```",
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
    "question": "Что получит обработчик при теле { name: \"Ann\", role: \"admin\" }?\n\n```\nclass Dto { @IsString() name: string; }\n@Post()\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: Dto) {\n  return dto;\n}\n```",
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
    "question": "Какие поля появятся в ответе?\n\n```\nclass UserDto {\n  @Exclude() password: string;\n  @Expose() name: string;\n}\n@UseInterceptors(ClassSerializerInterceptor)\n@Get()\nme() { return Object.assign(new UserDto(), { password: \"x\", name: \"Ann\" }); }\n```",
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
    "question": "Какой статус этот фильтр отправляет при NotFoundException?\n\n```\n@Catch(HttpException)\nclass Filter implements ExceptionFilter {\n  catch(ex: HttpException, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(ex.getStatus()).send(\"missing\");\n  }\n}\n```",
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
    "question": "Какое тело ответа будет возвращено?\n\n```\n@Injectable()\nclass Wrap implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(map(data => ({ data, ok: true })));\n  }\n}\n@UseInterceptors(Wrap)\n@Get()\nlist() { return [1, 2]; }\n```",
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
    "question": "Что возвращается клиенту без токена?\n\n```\n@Injectable()\nclass TokenGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    return !!ctx.switchToHttp().getRequest().headers.token;\n  }\n}\n@UseGuards(TokenGuard)\n@Get()\nsecret() { return \"ok\"; }\n```",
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
    "question": "Для каких маршрутов выполняется это middleware?\n\n```\nexport class AppModule implements NestModule {\n  configure(c: MiddlewareConsumer) {\n    c.apply(Logger).forRoutes({ path: \"cats\", method: RequestMethod.GET });\n  }\n}\n```",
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
    "question": "Что вернёт этот обработчик при GET /items/12?\n\n```\n@Controller(\"items\")\nexport class ItemsController {\n  @Get(\":id\")\n  get(@Param(\"id\", ParseIntPipe) id: number) {\n    return id + 1;\n  }\n}\n```",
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
    "question": "Какой декоратор читает исходный запрос Express?\n\n```\n@Get()\nread(@Req() req: Request, @Res() res: Response) {\n  res.status(200).json({ agent: req.headers[\"user-agent\"] });\n}\n```",
    "options": [
      "@Request() или @Req()",
      "@Body()",
      "@Query()",
      "@Session()"
    ],
    "correctIndex": 0,
    "explanation": "@Req() — это псевдоним @Request() и внедряет объект запроса платформы, а @Res() даёт полный контроль над ответом.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Во что разрешается параметр @User()?\n\n```\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\n  const req = ctx.switchToHttp().getRequest();\n  return data ? req.user[data] : req.user;\n});\n@Get()\nme(@User(\"name\") name: string) { return name; }\n```",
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
    "question": "Что делает этот код bootstrap?\n\n```\nconst app = await NestFactory.create(AppModule);\napp.enableCors();\nawait app.listen(3000);\n```",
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
    "question": "Какие сообщения выводятся по умолчанию?\n\n```\nconst logger = new Logger(\"MyService\");\nlogger.log(\"started\");\nlogger.debug(\"details\");\nlogger.error(\"failed\");\n```",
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
    "question": "Что возвращает get<string>(\"PORT\", \"3000\"), когда PORT не задан?\n\n```\n@Injectable()\nexport class AppService {\n  constructor(private config: ConfigService) {}\n  port() { return this.config.get<string>(\"PORT\", \"3000\"); }\n}\n```",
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
    "question": "Что делает этот код после промаха кэша?\n\n```\nconstructor(@Inject(CACHE_MANAGER) private cache: Cache) {}\nasync get() {\n  const hit = await this.cache.get(\"key\");\n  if (!hit) await this.cache.set(\"key\", \"value\", 1000);\n  return hit || \"value\";\n}\n```",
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
    "question": "Какой репозиторий внедряется здесь?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n  all() { return this.repo.find(); }\n}\n```",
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
    "question": "Что возвращает этот вызов Prisma?\n\n```\n@Injectable()\nexport class UsersService {\n  constructor(private prisma: PrismaService) {}\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\n}\n```",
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
    "question": "Какая модель внедряется в этот сервис?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectModel(Cat.name) private model: Model<Cat>) {}\n  all() { return this.model.find().exec(); }\n}\n```",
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
    "question": "Что произойдёт, если вторая операция завершится с ошибкой?\n\n```\nawait this.dataSource.transaction(async (manager) => {\n  await manager.save(account1);\n  await manager.save(account2);\n});\n```",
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
    "question": "Что делает этот вызов репозитория?\n\n```\nasync create() {\n  const cat = this.repo.create({ name: \"Milo\" });\n  return this.repo.save(cat);\n}\n```",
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
    "question": "Каков эффект этого кода bootstrap?\n\n```\nconst app = await NestFactory.create(AppModule);\napp.setGlobalPrefix(\"api\");\nawait app.listen(3000);\n```",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Чем динамический модуль отличается от статического модуля в NestJS?",
    "options": [
      "Динамический модуль возвращает свои метаданные из метода, такого как forRoot(), построенные из опций, переданных импортирующим модулем",
      "Динамический модуль загружается лениво, только когда будет обращён к его первому маршруту",
      "Динамический модуль никогда не может экспортировать провайдеры",
      "Динамический модуль также должен быть помечен декоратором @Global()"
    ],
    "correctIndex": 0,
    "explanation": "Статические модули объявляют фиксированные метаданные в декораторе, а динамические вычисляют провайдеры и экспорты из опций вызывающей стороны во время выполнения; ленивая загрузка, запрет экспортов и обязательный @Global() не являются частью определения.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Как URI-версионирование меняет маршруты, выставляемые контроллером в NestJS?",
    "options": [
      "Версионирование влияет только на теги OpenAPI, но никогда на реальные пути",
      "Версионирование полностью убирает префикс пути контроллера",
      "При включённом версионировании маршруты получают сегмент версии, например /v1/cats, если маршрут не отключил его или не использует VERSION_NEUTRAL",
      "Версионирование переименовывает каждый класс контроллера, добавляя в него версию"
    ],
    "correctIndex": 2,
    "explanation": "URI-версионирование добавляет к маршрутам настроенный сегмент версии, поэтому обслуживается /v1/cats; оно не переименовывает классы и не убирает префиксы, а его действие касается реальной маршрутизации, а не только документации.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Что делает useExisting в определении провайдера?",
    "options": [
      "Удаляет исходный провайдер после регистрации псевдонима",
      "Регистрирует токен-псевдоним, который разрешается в уже зарегистрированный провайдер для другого токена",
      "Создаёт второй независимый экземпляр того же класса",
      "Лениво импортирует провайдер из другого модуля"
    ],
    "correctIndex": 1,
    "explanation": "useExisting делает один токен псевдонимом другого провайдера, так что оба токена разрешаются в один и тот же экземпляр; он не клонирует провайдер и ничего не импортирует и не удаляет.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Почему внедрение через конструктор обычно предпочтительнее внедрения через поле или метод в сервисах NestJS?",
    "options": [
      "Параметры конструктора вместо этого разрешаются из переменных окружения",
      "Внедрение через поле автоматически делает зависимости необязательными",
      "Внедрение через конструктор позволяет не регистрировать провайдеры ни в каком модуле",
      "Зависимости явны, обязательны при создании и легко подставляются тестовыми двойниками"
    ],
    "correctIndex": 3,
    "explanation": "Внедрение через конструктор перечисляет каждую зависимость в одном месте и позволяет тестам напрямую передавать подделки; Nest по-прежнему разрешает провайдеры из модулей, а стиль внедрения сам по себе не делает зависимость необязательной.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Какова рекомендуемая граница между сервисом и репозиторием в функциональности NestJS?",
    "options": [
      "Оба класса внутри должны быть контроллерами",
      "Сервис содержит сценарии использования и бизнес-правила, а репозиторий занимается только операциями персистентности",
      "Сервис отвечает за подключения к базе данных, а репозиторий — за маршрутизацию",
      "Репозиторий проверяет HTTP-запросы, а сервис хранит строки"
    ],
    "correctIndex": 1,
    "explanation": "Сервисы оркестрируют бизнес-поведение, а репозитории инкапсулируют доступ к данным; технология персистентности остаётся за репозиторием, и ни один из слоёв обычно не владеет маршрутизацией или настройкой подключения.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "repositories"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Что меняет enableShutdownHooks() во время завершения работы приложения?",
    "options": [
      "Превращает SIGTERM в необработанное исключение",
      "Перезапускает HTTP-сервер после каждого запроса",
      "Включает корректное завершение только для WebSocket-клиентов",
      "Nest начинает слушать сигналы завершения и запускает хуки жизненного цикла завершения перед выходом процесса"
    ],
    "correctIndex": 3,
    "explanation": "При включённых хуках завершения сигналы, такие как SIGTERM, запускают onModuleDestroy и связанные хуки, чтобы очистка успела завершиться; это не перезапускает сервер и не превращает семантику сигналов в ошибки.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Когда выполняется onApplicationBootstrap по сравнению с onModuleInit?",
    "options": [
      "После инициализации каждого модуля, включая хуки onModuleInit по всему графу модулей",
      "Перед созданием любого провайдера",
      "Только когда поступит первый HTTP-запрос",
      "Только во время тестов, вручную вызывающих app.init()"
    ],
    "correctIndex": 0,
    "explanation": "onModuleInit выполняется для каждого модуля во время инициализации, а onApplicationBootstrap выполняется один раз после инициализации всех модулей; ни один из них не ждёт запросов и не зависит от ручных вызовов в тестах.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "bootstrapping"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Что делает consumer.exclude(\"cats/create\").forRoutes(...) для классового промежуточного ПО?",
    "options": [
      "Заставляет промежуточное ПО выполняться только во время начальной загрузки",
      "Перемещает промежуточное ПО после обработчика маршрута",
      "Не даёт промежуточному ПО выполняться для исключённого шаблона маршрута, хотя оно по-прежнему применяется в остальных местах",
      "Удаляет исключённый маршрут из маршрутизатора"
    ],
    "correctIndex": 2,
    "explanation": "exclude() вырезает маршруты из применения промежуточного ПО, поэтому соответствующие запросы его пропускают; маршруты остаются зарегистрированными, порядок не меняется, а исключение не является функцией, работающей только при начальной загрузке.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Какие аргументы получает метод transform пользовательского пайпа?",
    "options": [
      "Фильтр исключений, который будет обрабатывать сбои",
      "Только полные объекты HTTP-запроса и ответа",
      "Только экземпляр модуля, владеющего контроллером",
      "Обрабатываемое значение и метаданные, описывающие аргумент, например его тип и имя данных"
    ],
    "correctIndex": 3,
    "explanation": "PipeTransform.transform(value, metadata) получает значение привязанного аргумента плюс ArgumentMetadata; объекты запроса и ответа относятся к обработчикам и промежуточному ПО, а не к этой сигнатуре.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "request-objects"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Что может возвращать асинхронный guard, чтобы разрешить или запретить запрос?",
    "options": [
      "Только строку с именем разрешённой роли",
      "Boolean, Promise<boolean> или Observable<boolean>",
      "Только объект HTTP-ответа",
      "Только true, но никогда Promise"
    ],
    "correctIndex": 1,
    "explanation": "CanActivate может возвращать логическое значение или его асинхронный эквивалент через Promise или Observable; любое истинное решение разрешает запрос, а строки и объекты ответа не являются контрактом guard-а.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "execution-context"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Что делает SetMetadata(key, value) при применении к обработчику или классу?",
    "options": [
      "Автоматически регистрирует новый токен провайдера",
      "Добавляет колонку в схему базы данных",
      "Прикрепляет метаданные Reflect, которые enhancer-ы могут прочитать через Reflector.get(...)",
      "Записывает значение в тело запроса"
    ],
    "correctIndex": 2,
    "explanation": "SetMetadata хранит метаданные на обработчике или классе через reflect-metadata; guard-ы и интерсепторы читают их через Reflector и это не затрагивает ни тела запросов, ни провайдеры, ни схемы.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "guards"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Чего достигает @Controller({ host: \"admin.example.com\" })?",
    "options": [
      "Привязывает маршруты контроллера к запросам, чей заголовок Host совпадает с этим хостом",
      "Регистрирует контроллер как глобальный модуль",
      "Перенаправляет каждый запрос на admin.example.com",
      "Ограничивает контроллер только HTTPS"
    ],
    "correctIndex": 0,
    "explanation": "Маршрутизация по хосту сопоставляет заголовок Host во время маршрутизации, поэтому только запросы к этому хосту достигают обработчиков; она не перенаправляет, не форсирует схему и не регистрирует модуль.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Что меняет @Res({ passthrough: true }) по сравнению с обычным @Res()?",
    "options": [
      "Nest полностью игнорирует объект ответа",
      "Обработчик должен вручную отправлять каждый ответ",
      "Nest по-прежнему сериализует возвращаемое значение, а обработчик также может напрямую манипулировать объектом ответа",
      "Nest полностью пропускает интерсепторы и фильтры исключений"
    ],
    "correctIndex": 2,
    "explanation": "passthrough позволяет обработчику использовать объект ответа и при этом по-прежнему обрабатывать возвращаемое значение в Nest обычным образом; обычный @Res() полностью отдаёт отправку в руки обработчика, но passthrough не отключает фильтры и интерсепторы.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Зачем использовать PartialType(CreateCatDto) из @nestjs/mapped-types?",
    "options": [
      "Он генерирует DTO, где каждое свойство оригинала необязательно, что подходит для тел PATCH",
      "Он преобразует DTO в сущность базы данных",
      "Он автоматически убирает все декораторы проверки",
      "Он делает каждое свойство обязательным и только для чтения"
    ],
    "correctIndex": 0,
    "explanation": "PartialType выводит DTO обновления с необязательными полями, что подходит для частичных полезных нагрузок; сущность и поведение проверки — отдельные заботы и не убираются маппингом.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Что добавляет forbidNonWhitelisted: true к ValidationPipe поверх whitelist: true?",
    "options": [
      "Преобразует каждое значение полезной нагрузки в строку",
      "Пропускает неизвестные свойства без изменений",
      "Отключает проверку вложенных объектов",
      "Отклоняет запросы с необъявленными свойствами ошибкой 400 вместо их молчаливого удаления"
    ],
    "correctIndex": 3,
    "explanation": "whitelist удаляет необъявленные свойства, а forbidNonWhitelisted превращает их наличие в сбой проверки; без него лишние поля были бы отброшены, а не вызвали ошибку.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Как можно переименовать одно свойство в сериализованном выводе с помощью class-transformer?",
    "options": [
      "Назвав свойство TypeScript fullName и надеясь, что ключ последует",
      "Сочетая @Expose({ name: \"fullName\" }) со свойством класса, использующим новое внешнее имя",
      "Добавив @Column(\"fullName\") в любой класс",
      "Переименование невозможно и требует переписывания через промежуточное ПО"
    ],
    "correctIndex": 1,
    "explanation": "@Expose({ name }) контролирует внешний ключ, создаваемый при сериализации; обычные имена свойств, колонки базы данных и промежуточное ПО не являются механизмом сериализации.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "decorators"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "К каким исключениям ограничивает @Catch(HttpException) фильтр?",
    "options": [
      "Только к исключениям, являющимся экземплярами HttpException (и его подклассов)",
      "Только к исключениям, выбрасываемым во время начальной загрузки",
      "Только к ошибкам базы данных из TypeORM",
      "К каждому выбрасываемому значению, включая строки"
    ],
    "correctIndex": 0,
    "explanation": "Аргумент @Catch() сужает круг исключений, обрабатываемых фильтром; без аргументов он ловит все, а типизированный аргумент ограничивает совпадение этой иерархией.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Как интерсептор может оборачивать каждый ответ в конверт { data: result }?",
    "options": [
      "Возвращая конверт из canActivate()",
      "Изменяя тело запроса до запуска обработчика",
      "Выбрасывая особое HttpException с этим значением",
      "Сопоставляя (mapping) результат next.handle() и возвращая объект, содержащий испущенное значение"
    ],
    "correctIndex": 3,
    "explanation": "Интерсепторы наблюдают результаты обработчика через Observable от next.handle(), поэтому map() может изменить исходящее значение; guard-ы решают вопрос о доступе и не могут таким образом формировать ответы.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Зачем внедрять токен DataSource от TypeORM, а не создавать новые подключения в сервисах?",
    "options": [
      "Каждый сервис должен открывать собственное физическое подключение на каждый запрос",
      "Один общий пул подключений регистрируется модулем и повторно используется каждым потребителем",
      "Внедрение DataSource включает автоматические миграции при каждой загрузке",
      "Внедрение DataSource отключает провайдеры репозиториев"
    ],
    "correctIndex": 1,
    "explanation": "TypeOrmModule регистрирует одно подключение, и внедрение его DataSource позволяет сервисам разделять этот пул; создание подключений на каждый сервис растрачивает ресурсы, а внедрение не имеет эффекта автоматических миграций.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Почему synchronize: true опасен в TypeORM вне локальной разработки?",
    "options": [
      "Он удаляет все строки всякий раз, когда сущность меняется во время сборки",
      "Он заставляет TypeORM полностью игнорировать определения сущностей",
      "Он может автоматически изменять или удалять схему, чтобы она соответствовала сущностям, рискуя потерей данных на продакшн-базах",
      "Он заставляет каждый запрос выполняться внутри транзакции"
    ],
    "correctIndex": 2,
    "explanation": "synchronize приводит живую схему в соответствие с метаданными сущностей при запуске, что может уничтожить продакшн-данные; миграции — контролируемая альтернатива, а synchronize не управляет транзакциями и не игнорирует сущности.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Что PrismaService обычно должен делать в onModuleDestroy?",
    "options": [
      "Вызывать $disconnect(), чтобы подключение клиента Prisma закрылось при завершении работы",
      "Переподключать клиент для следующего запроса",
      "Запускать миграции базы данных перед выходом",
      "Устанавливать synchronize в true для Prisma"
    ],
    "correctIndex": 0,
    "explanation": "Закрытие клиента в onModuleDestroy корректно освобождает подключения при завершении; у Prisma нет опции synchronize, а время завершения не подходит для миграций или переподключения.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Что делает @Schema() на классе в приложении Nest на Mongoose?",
    "options": [
      "Создаёт базу данных MongoDB с именем класса",
      "Регистрирует HTTP-маршрут для каждого свойства",
      "Отмечает класс как форму, из которой строится схема Mongoose для модели",
      "Автоматически внедряет модель в каждый провайдер"
    ],
    "correctIndex": 2,
    "explanation": "@Schema() описывает структуру документов для MongooseModule.forFeature; создание базы данных, маршруты и внедрение обрабатываются другими частями настройки.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Как обычно строится пользовательский репозиторий поверх TypeORM в NestJS?",
    "options": [
      "Копируя сырой SQL в каждый метод контроллера",
      "Расширяя Repository<Entity> и регистрируя этот класс как провайдер в модуле функциональности",
      "Сделав репозиторий глобальным фильтром исключений",
      "Помечая контроллер декоратором @Repository() вместо сервиса"
    ],
    "correctIndex": 1,
    "explanation": "Пользовательский репозиторий наследует репозиторий TypeORM для дополнительных запросов и предоставляется как любой другой провайдер; контроллеры и фильтры — неподходящие слои для него.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Что теряется и что приобретается при более высоком уровне изоляции транзакции?",
    "options": [
      "Гарантированная инвалидация кэша после фиксации",
      "Более быстрые запросы, потому что блокировки полностью убираются",
      "Автоматические повторы, пока каждая транзакция не выполнится успешно",
      "Более сильные гарантии согласованности против параллельных аномалий — ценой большего риска блокировок или сбоев сериализации"
    ],
    "correctIndex": 3,
    "explanation": "Более строгая изоляция предотвращает больше чередующихся аномалий, но может увеличить конкуренцию и сбои при параллельной работе; она не убирает блокировки, не форсирует повторы и не управляет кэшами.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Как CacheInterceptor решает, что кэшировать для GET-обработчика?",
    "options": [
      "Он кэширует только по имени класса контроллера, совместно для всех маршрутов",
      "Он кэширует по ключу, выведенному из запроса, обычно URL, и отдаёт повторы без повторного запуска обработчика",
      "Он сохраняет ответы только после того, как выброшено исключение",
      "Он требует, чтобы каждый обработчик вручную вызывал cacheManager.set"
    ],
    "correctIndex": 1,
    "explanation": "Интерсептор по умолчанию ключует записи по URL запроса, проверяет кэш перед обработчиком и сохраняет успешные ответы; ручные вызовы кэш-менеджера — альтернатива более низкого уровня.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Что предоставляет фабрика загрузки (load factory) в ConfigModule.forRoot({ load: [...] })?",
    "options": [
      "Автоматическую проверку всего объекта process.env",
      "Ленивое создание подключений к базе данных",
      "Заменяющий HTTP-адаптер, выбираемый из файла .env",
      "Функции, возвращающие объекты конфигурации из любого источника, объединяемые в поиски ConfigService"
    ],
    "correctIndex": 3,
    "explanation": "Фабрики загрузки поставляют дополнительные источники конфигурации помимо файлов .env; они не выбирают адаптеры, не создают подключения и сами по себе не проверяют переменные.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Что контролирует app.useLogger(...) во время начальной загрузки?",
    "options": [
      "Какой экземпляр регистратора Nest использует для вывода логов фреймворка и приложения",
      "Синхронизируются ли сущности TypeORM",
      "Только порядок вызовов console.log в пользовательском коде",
      "Какие HTTP-статусы возвращаются клиентам"
    ],
    "correctIndex": 0,
    "explanation": "useLogger меняет регистратор, через который Nest выводит логи, влияя и на встроенный вывод, и на вывод класса Logger; это не влияет на статусы, синхронизацию или произвольные пользовательские вызовы console.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "bootstrapping"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "После успешной работы LocalAuthGuard что обработчик ниже по конвейеру обычно находит в запросе?",
    "options": [
      "Свежесгенерированный хэш пароля",
      "Сырое значение заголовка Authorization",
      "Объект пользователя, возвращённый методом validate стратегии и прикреплённый как req.user",
      "Пустой объект, пока не добавят декоратор"
    ],
    "correctIndex": 2,
    "explanation": "Passport прикрепляет возвращаемое значение validate() к req.user, откуда его читают обработчики и пользовательские декораторы; хэширование и разбор заголовков произошли раньше внутри потока стратегии.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Как guard может проверять владение помимо простой проверки роли?",
    "options": [
      "Сравнивая строковый путь URL запроса с именем роли",
      "Полагаясь только на внешний ключ базы данных",
      "Проверяя только то, что какой-либо пользователь вошёл в систему",
      "Загрузив метаданные и сравнив id владельца ресурса с id аутентифицированного пользователя перед разрешением доступа"
    ],
    "correctIndex": 3,
    "explanation": "Тонкая авторизация проверяет аутентифицированного субъекта по данным, специфичным для ресурса, таким как владение; одного состояния входа или внешних ключей недостаточно, чтобы выразить это решение.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Что меняет @WebSocketGateway({ namespace: \"chat\" })?",
    "options": [
      "Отключает подтверждения (acknowledgements) для всех обработчиков",
      "Клиенты подключаются к пространству имён chat вместо пространства имён по умолчанию (root)",
      "Автоматически назначает шлюзу выделенный HTTP-порт",
      "Преобразует каждое сообщение в HTTP POST"
    ],
    "correctIndex": 1,
    "explanation": "Опция namespace направляет сокетные подключения в именованное пространство имён; разделение портов и преобразование сообщений — отдельные заботы, а подтверждения по-прежнему следуют поведению возврата обработчика.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "В schema-first GraphQL с Nest откуда берётся текст схемы?",
    "options": [
      "Только из декораторов на контроллерах",
      "Из документа OpenAPI, сгенерированного при запуске",
      "Из файлов определений типов .graphql, на которые ссылается конфигурация модуля GraphQL",
      "Автоматически из метаданных сущностей TypeORM"
    ],
    "correctIndex": 2,
    "explanation": "Разработка schema-first загружает SDL из файлов, на которые указывает модуль; декораторы вместо этого управляют code-first, а ни OpenAPI, ни метаданные сущностей не поставляют схему GraphQL.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Какой реестр позволяет коду приложения во время выполнения инспектировать или управлять запланированными cron-задачами?",
    "options": [
      "SchedulerRegistry из @nestjs/schedule",
      "CacheManager",
      "DataSource",
      "ConfigService"
    ],
    "correctIndex": 0,
    "explanation": "SchedulerRegistry выставляет зарегистрированные cron-задачи, интервалы и таймауты для инспекции и управления; сервисы конфигурации, кэширования и базы данных такой роли не имеют.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Что делают опции attempts и backoff при передаче в queue.add() в интеграции Bull с NestJS?",
    "options": [
      "Планируют задачу по cron-выражению",
      "Заставляют задачу выполняться синхронно внутри запроса",
      "Настраивают автоматические повторы со стратегией задержки, когда обработчик задачи выбрасывает исключение",
      "Удаляют задачу после её первой неудачи без повтора"
    ],
    "correctIndex": 2,
    "explanation": "Опции повторов сохраняются вместе с задачей и учитываются очередью при сбое обработки; задачи по-прежнему выполняются асинхронно в воркере, а не инлайн или по cron.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Как заменить реальный провайдер мок-объектом в тестовом модуле Nest?",
    "options": [
      "Через overrideProvider(TOKEN).useValue(mockObject) на TestingModuleBuilder перед компиляцией",
      "Временно отредактировав файл класса провайдера",
      "Вызвав module.get() до compile()",
      "Зарегистрировав мок как глобальное промежуточное ПО"
    ],
    "correctIndex": 0,
    "explanation": "overrideProvider меняет зарегистрированный провайдер на тестовый двойник во время компиляции, не трогая продакшн-код; module.get только извлекает уже скомпилированные провайдеры.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Почему в Nest e2e-тесте app.init() обычно ожидают перед вызовами supertest?",
    "options": [
      "Он регистрирует тестовый файл в Jest",
      "Он компилирует TypeScript на лету для supertest",
      "Он запускает вотчер продакшн-сборки",
      "Он завершает инициализацию (включая хуки жизненного цикла), чтобы HTTP-сервер мог принимать запросы"
    ],
    "correctIndex": 3,
    "explanation": "await app.init() готовит промежуточное ПО, маршруты и хуки; затем supertest обращается к уже инициализированному серверу через app.getHttpServer().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "bootstrapping"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Что делает nest g service cats --no-spec?",
    "options": [
      "Генерирует контроллер вместо сервиса",
      "Генерирует файл сервиса без сопутствующего файла спецификации (теста)",
      "Создаёт сервис только на чистом JavaScript",
      "Пропускает регистрацию сервиса где-либо в модуле"
    ],
    "correctIndex": 1,
    "explanation": "Флаг --no-spec только опускает сгенерированные тестовые файлы; тип генерации, язык и регистрация в модуле следуют обычному поведению схематика.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "testing"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Что добавляет @ApiProperty() к полю DTO в настройке OpenAPI в Nest?",
    "options": [
      "Метаданные схемы для этого поля в сгенерированном документе OpenAPI",
      "Правила проверки во время выполнения, принудительно применяемые ValidationPipe",
      "Колонку базы данных для поля",
      "Обязательную проверку роли на маршруте"
    ],
    "correctIndex": 0,
    "explanation": "@ApiProperty описывает поля для сгенерированного документа; проверка исходит от class-validator, персистентность — от сущностей, а авторизация — от guard-ов.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "dto"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Какие транспорты микросервис Nest может использовать из коробки?",
    "options": [
      "Только TCP, потому что остальные требуют сырых сокетов",
      "Только очереди сообщений, размещаемые самим Nest",
      "Только HTTP и WebSocket",
      "TCP, Redis, NATS, MQTT, RabbitMQ и Kafka"
    ],
    "correctIndex": 3,
    "explanation": "Nest поставляется с гибридными транспортами поверх TCP, Redis, NATS, MQTT, RabbitMQ и Kafka; HTTP остаётся обычным транспортом приложения, и ни один не требует рукописных сокетов.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Что возвращает context.getType() в guard-е или интерсепторе?",
    "options": [
      "HTTP-статус, который отправит обработчик",
      "Строку типа транспорта, например \"http\", \"rpc\" или \"ws\"",
      "Тип TypeScript первого аргумента обработчика",
      "Ссылку на скомпилированный модуль"
    ],
    "correctIndex": 1,
    "explanation": "getType() определяет вид контекста выполнения, чтобы enhancer-ы могли ветвиться между HTTP-, RPC- и WebSocket-акцессорами; это не связано с типами TS, модулями или статусами.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Когда зарегистрировано несколько глобальных провайдеров APP_FILTER, в каком порядке они выполняются?",
    "options": [
      "В обратном алфавитном порядке имён классов",
      "Выполняется всегда только последний зарегистрированный фильтр",
      "В порядке регистрации, при этом первый подходящий фильтр, обрабатывающий исключение, создаёт ответ",
      "В порядке объявления контроллеров в модулях"
    ],
    "correctIndex": 2,
    "explanation": "Глобальные фильтры пробуются в порядке их привязки, и первый, чей @Catch совпал, обрабатывает исключение; алфавитный порядок и порядок объявления не играют роли.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Зачем двум модулям может понадобиться forwardRef() при взаимном импорте?",
    "options": [
      "forwardRef откладывает разрешение циклической ссылки модуля, чтобы оба модуля можно было зарегистрировать",
      "Он копирует провайдеры между модулями во время компиляции",
      "Он заставляет TypeScript стирать циклический импорт",
      "Он автоматически делает оба модуля глобальными"
    ],
    "correctIndex": 0,
    "explanation": "Циклическим импортам модулей нужна ленивая ссылка, чтобы разорвать статический цикл во время регистрации; forwardRef не делает модули глобальными и не копирует провайдеры.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "dependency-injection"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Что делает @Controller({ path: \"cats\", version: \"2\" }) при включённом версионировании?",
    "options": [
      "Отключает все другие версии тех же маршрутов",
      "Требует, чтобы клиенты отправляли заголовок версии в каждом запросе",
      "Монтирует контроллер под версионированным префиксом для версии 2, например /v2/cats при URI-версионировании",
      "Создаёт второй класс контроллера для v2"
    ],
    "correctIndex": 2,
    "explanation": "Метаданные версии соединяются с настроенной стратегией версионирования, образуя эффективный путь; при URI-версионировании это даёт /v2/cats, и дублирующий класс не создаётся.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Что означает scope: Scope.TRANSIENT на провайдере?",
    "options": [
      "Провайдер пересоздаётся после каждого HTTP-ответа",
      "Новый экземпляр создаётся для каждой точки внедрения, разрешающей провайдер",
      "Существует только один экземпляр на весь процесс",
      "Провайдер исключён из внедрения зависимостей"
    ],
    "correctIndex": 1,
    "explanation": "Transient-скоуп создаёт свежий экземпляр на каждое внедрение, в отличие от синглтона по умолчанию, хранящегося один раз на модуль; пересоздание на запрос и исключение — другое поведение.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Что меняет @Optional() на параметре конструктора?",
    "options": [
      "Nest создаёт зависимость без регистрации в модуле",
      "Параметр убирается из сигнатуры конструктора",
      "Зависимость становится синглтоном, даже если не зарегистрирована",
      "Nest внедряет undefined вместо выбрасывания ошибки, когда совпадающий провайдер не зарегистрирован"
    ],
    "correctIndex": 3,
    "explanation": "@Optional() помечает зависимость как допустимую при отсутствии, давая undefined вместо ошибки разрешения; он не авторегистрирует провайдеры и не меняет форму класса.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Что должно произойти прежде, чем Module B сможет внедрить сервис, экспортированный Module A?",
    "options": [
      "Module B должен повторно объявить сервис в своих providers",
      "Module B должен импортировать Module A, а сервис должен быть перечислен в exports модуля A",
      "Файл класса сервиса должен быть скопирован в Module B",
      "Module A должен быть помечен декоратором @Global()"
    ],
    "correctIndex": 1,
    "explanation": "Видимость требует импорта плюс экспорта; глобальные модули — альтернативный ярлык, а дублирование провайдера создало бы отдельный экземпляр.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "modules"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Что создаёт NestFactory.createApplicationContext()?",
    "options": [
      "Полностью слушающее HTTP-приложение на порту 3000",
      "Сервер Express только с промежуточным ПО",
      "Тестовый модуль для модульных тестов",
      "Контекст приложения с поддержкой DI и жизненного цикла, но без HTTP-сервера"
    ],
    "correctIndex": 3,
    "explanation": "createApplicationContext загружает провайдеры для не-HTTP нагрузок, таких как cron- или CLI-задачи; слушание и обработка HTTP требуют вместо этого create().",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Какие хуки выполняются, когда включены хуки завершения и поступает SIGTERM?",
    "options": [
      "beforeApplicationShutdown, затем onModuleDestroy по провайдерам, затем onApplicationShutdown",
      "Только beforeApplicationShutdown, а хуки уничтожения пропускаются",
      "Все хуки, включая onApplicationBootstrap, в обратном порядке",
      "Только onModuleInit в обратном порядке"
    ],
    "correctIndex": 0,
    "explanation": "Завершение, запущенное сигналом, проходит последовательность уничтожения, чтобы провайдеры могли освободить ресурсы; хуки инициализации не запускаются повторно, а хуки уничтожения не пропускаются.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "bootstrapping"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Как классовое промежуточное ПО прикрепляется к конкретным маршрутам в NestJS?",
    "options": [
      "Перечислением его в imports модуля",
      "Помечая метод контроллера декоратором @Middleware()",
      "Реализацией NestMiddleware и регистрацией через configure(consumer) с forRoutes(...)",
      "Только добавлением его в массив providers"
    ],
    "correctIndex": 2,
    "explanation": "Классовое промежуточное ПО реализует NestMiddleware и привязывается через метод configure модуля; одни только providers и imports не направляют через него запросы.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "modules"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Что принимает и что отклоняет ParseBoolPipe?",
    "options": [
      "Он пропускает любую строку без изменений как логическое значение",
      "Он преобразует каждую непустую строку в true",
      "Он возвращает 500 при недопустимом входе",
      "Он преобразует строки \"true\"/\"false\" в логические значения и выбрасывает BadRequestException для других значений"
    ],
    "correctIndex": 3,
    "explanation": "ParseBoolPipe строго отображает текст true/false в логические значения и отклоняет всё остальное ошибкой класса 400; снисходительное приведение по истинности — не его поведение.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "validation"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Почему логика авторизации должна выполняться в guard-е, а не в пайпе?",
    "options": [
      "Guard-ы автоматически сериализуют ответы",
      "Guard-ы выполняются перед пайпами и обработчиками и могут запретить доступ на основании метаданных запроса и личности пользователя",
      "Пайпы выполняются после того, как обработчик уже отработал",
      "Пайпы могут выбрасывать HttpException, а guard-ы — нет"
    ],
    "correctIndex": 1,
    "explanation": "Конвейер ставит guard-ы перед пайпами, делая их правильным гейтом для решений о доступе; сериализация — забота интерсепторов, а пайпы по-прежнему выполняются перед обработчиками.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "pipes"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Что внедряет этот пользовательский декоратор в обработчик?\n\n```\nconst Id = createParamDecorator((data, ctx) => ctx.switchToHttp().getRequest().params.id);\n@Get(\":id\")\nfind(@Id() id: string) { return id; }\n```",
    "options": [
      "Массив ролей текущего пользователя",
      "Весь объект тела запроса",
      "Значение параметра маршрута :id как строку",
      "Новый результат запроса к базе данных"
    ],
    "correctIndex": 2,
    "explanation": "Фабрика читает params.id из HTTP-запроса в ExecutionContext, поэтому @Id() поставляет именно этот параметр пути; тело, результаты запросов и роли не затрагиваются.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Какой запрос достигает этого обработчика?\n\n```\n@Controller({ path: \"reports\", host: \"internal.example.com\" })\nexport class ReportsController {\n  @Get(\"daily\")\n  daily() { return \"daily\"; }\n}\n```",
    "options": [
      "GET /reports/daily с заголовком Host internal.example.com",
      "GET /reports/daily на любом хосте",
      "GET internal.example.com/reports/daily как путь",
      "Только POST /reports/daily"
    ],
    "correctIndex": 0,
    "explanation": "Маршрутизация по хосту требует совпадения заголовка Host в дополнение к пути, поэтому сюда маршрутизируются только запросы internal.example.com; другие хосты проваливаются в отсутствие совпадения.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Что отправляется клиенту этим обработчиком?\n\n```\n@Post(\"login\")\nlogin(@Res({ passthrough: true }) res: Response, @Body() body: any) {\n  res.cookie(\"sid\", \"abc\");\n  return { ok: true };\n}\n```",
    "options": [
      "Ничего, потому что @Res всегда подавляет возвращаемые значения",
      "Статус 201 с пустым телом и без cookie",
      "Тело JSON { ok: true } и заголовок cookie sid",
      "Только cookie, потому что passthrough отключает возвращаемое значение"
    ],
    "correctIndex": 2,
    "explanation": "passthrough сохраняет обычную сериализацию возвращаемого значения в Nest и одновременно позволяет обработчику установить cookie; в отличие от обычного @Res(), который потребовал бы ручной отправки.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Какая форма полезной нагрузки проходит DTO этого PATCH-обработчика?\n\n```\n@Patch(\"cats/:id\")\nupdate(@Param(\"id\") id: string, @Body() dto: PartialType(CreateCatDto)) { return dto; }\n```",
    "options": [
      "Любое подмножество полей CreateCatDto, включая пустой объект полезной нагрузки",
      "Экземпляр сущности базы данных, а не обычное тело",
      "Только полный CreateCatDto с присутствием каждого поля",
      "Только поля, объявленные обязательными через @IsOptional на сущности"
    ],
    "correctIndex": 0,
    "explanation": "PartialType делает каждое свойство DTO необязательным, поэтому частичные тела PATCH проходят проверку; обязательность из DTO создания больше не применяется по полям.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "При ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }) что происходит с этим телом для DTO, объявляющего только name?\n\n```\n{ \"name\": \"Ann\", \"admin\": true }\n```",
    "options": [
      "Обработчик получает { name: \"Ann\" }, а admin молча удалён",
      "Обработчик получает оба поля без изменений",
      "Ошибка 500 от class-validator",
      "400 Bad Request, потому что admin не входит в белый список"
    ],
    "correctIndex": 3,
    "explanation": "forbidNonWhitelisted превращает необъявленные свойства в сбой проверки; обычный whitelist удалил бы их тихо вместо возврата 400.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Какой JSON производится для этого объекта с ClassSerializerInterceptor?\n\n```\nexport class AccountDto {\n  @Expose({ name: \"user_name\" })\n  username = \"ann\";\n  @Exclude()\n  secret = \"x\";\n}\n```",
    "options": [
      "{ \"secret\": \"x\" }",
      "{ \"user_name\": \"ann\" }",
      "Пустой объект {}",
      "{ \"username\": \"ann\", \"secret\": \"x\" }"
    ],
    "correctIndex": 1,
    "explanation": "@Expose переименовывает username в user_name в выводе, а @Exclude полностью отбрасывает secret; именно сырые имена свойств клиент не получает.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "decorators"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Какие исключения обрабатывает этот фильтр?\n\n```\n@Catch(NotFoundException)\nexport class NotFoundFilter implements ExceptionFilter {\n  catch(ex: NotFoundException, host: ArgumentsHost) { /* ... */ }\n}\n```",
    "options": [
      "Только экземпляры NotFoundException",
      "Только исключения из пайпов",
      "Каждое исключение, выбрасываемое где угодно",
      "Только ошибки HTTP 500"
    ],
    "correctIndex": 0,
    "explanation": "Аргумент @Catch ограничивает совпадение NotFoundException; другие исключения уходят другим фильтрам или обработчику по умолчанию.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Какое тело ответа производит этот интерсептор?\n\n```\nintercept(ctx, next) {\n  return next.handle().pipe(map((data) => ({ data })));\n}\n```",
    "options": [
      "Возвращаемое значение обработчика без изменений",
      "Объект ошибки со статусом 500",
      "undefined, потому что map поглощает значение",
      "{ \"data\": <значение, возвращённое обработчиком> }"
    ],
    "correctIndex": 3,
    "explanation": "RxJS map оборачивает каждое испущенное обработчиком значение в свойство data; конверт — это преобразование интерсептора, а не поведение Nest по умолчанию.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Какие провайдеры этот модуль делает доступными его собственным сервисам?\n\n```\n@Module({\n  imports: [TypeOrmModule.forFeature([Cat])],\n})\nexport class CatsModule {}\n```",
    "options": [
      "HTTP-контроллер для сущностей Cat",
      "Провайдер репозитория для сущности Cat, внедряемый через @InjectRepository(Cat)",
      "Модель Mongoose для документов Cat",
      "Новое подключение к базе данных с именем Cat"
    ],
    "correctIndex": 1,
    "explanation": "forFeature регистрирует репозиторий сущности в этом модуле без создания второго подключения; само подключение исходит от forRoot в корневом модуле.",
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
    "question": "Что происходит, когда это приложение загружается против продакшн-базы данных?\n\n```\nTypeOrmModule.forRoot({ type: \"postgres\", synchronize: true, entities: [User] })\n```",
    "options": [
      "Миграции генерируются и безопасно применяются вместо этого",
      "Приложение автоматически отказывается запускаться в продакшн",
      "TypeORM может изменить схему, чтобы она соответствовала сущности User, потенциально уничтожив данные",
      "Все строки User удаляются при каждой загрузке"
    ],
    "correctIndex": 2,
    "explanation": "synchronize напрямую вносит изменения сущностей в схему при запуске — именно риск потери данных в продакшн; удаление строк не является его буквальным поведением, и миграции оно не запускает.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Когда это подключение Prisma закрывается этим сервисом?\n\n```\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleDestroy {\n  async onModuleDestroy() { await this.$disconnect(); }\n}\n```",
    "options": [
      "Во время завершения приложения, когда выполняется onModuleDestroy",
      "После завершения каждого отдельного запроса",
      "Когда поступит первый запрос",
      "Только если в обработчике выброшено исключение"
    ],
    "correctIndex": 0,
    "explanation": "Хук жизненного цикла выполняется при завершении (и при закрытии контекста в тестах), отключая клиент; отключения после каждого запроса сломали бы последующие запросы.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Что включает эта регистрация в CatsService?\n\n```\n@Module({ imports: [MongooseModule.forFeature([{ name: Cat.name, schema: CatSchema }])] })\nconstructor(@InjectModel(Cat.name) private catModel: Model<Cat>) {}\n```",
    "options": [
      "catModel — это репозиторий TypeORM для строк Cat",
      "catModel проверяет тела HTTP-запросов",
      "catModel запрашивает и записывает документы в коллекции cats",
      "catModel открывает новое подключение к серверу MongoDB на каждый вызов"
    ],
    "correctIndex": 2,
    "explanation": "forFeature строит провайдер модели Mongoose из схемы, и @InjectModel его поставляет; это специфично для MongoDB, а не SQL-репозиторий или валидатор.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Какое дополнительное поведение добавляет этот пользовательский репозиторий?\n\n```\n@Injectable()\nexport class CatsRepository extends Repository<Cat> {\n  findActive() { return this.find({ where: { active: true } }); }\n}\n```",
    "options": [
      "Замена внедрения DataSource везде",
      "Вспомогательный findActive(), запрашивающий только активные строки Cat, поверх стандартных методов репозитория",
      "Автоматическое создание таблицы cats при запуске",
      "HTTP-маршрутизацию для /cats/active"
    ],
    "correctIndex": 1,
    "explanation": "Расширение Repository наследует методы CRUD и добавляет доменные запросы, такие как findActive; создание схемы, маршрутизация и управление подключением остаются в других местах.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Что будет зафиксировано, если этот колбэк выполнится успешно?\n\n```\nawait dataSource.transaction(async (manager) => {\n  await manager.save(Order, order);\n  await manager.save(Stock, stock);\n});\n```",
    "options": [
      "Только первое сохранение, потому что транзакция фиксируется рано",
      "Ни одна запись, потому что колбэки по умолчанию откатываются",
      "Только записи, сделанные после возврата колбэка",
      "Обе записи — order и stock — атомарно при фиксации"
    ],
    "correctIndex": 3,
    "explanation": "Когда колбэк разрешается, транзакция фиксирует все записи менеджера вместе; ошибка внутри откатила бы обе.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Что происходит при втором идентичном GET с этим интерсептором и @CacheTTL(60)?\n\n```\n@Get(\"cats\")\n@CacheTTL(60)\nfindAll() { return this.service.findAll(); }\n```",
    "options": [
      "Обработчик выполняется раз в минуту по cron-расписанию",
      "Кэшированный ответ первого вызова возвращается в течение 60 секунд без повторного запуска findAll",
      "Все маршруты кэшируются на 60 секунд независимо от TTL",
      "findAll выполняется снова, но его результат добавляется к кэшу"
    ],
    "correctIndex": 1,
    "explanation": "CacheTTL задаёт время жизни записи для этого маршрута, а CacheInterceptor отдаёт повторы из кэша в этом окне; у других маршрутов свои TTL.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Откуда это значение берётся во время выполнения?\n\n```\nconstructor(private config: ConfigService) {}\nconst host = this.config.get<string>(\"database.host\")\n```",
    "options": [
      "Из метаданных сущности TypeORM",
      "Только из заголовков HTTP-запроса",
      "Только из захардкоженных значений по умолчанию в main.ts",
      "Из загруженных источников конфигурации, объединённых ConfigModule, таких как .env и фабрики загрузки"
    ],
    "correctIndex": 3,
    "explanation": "ConfigService читает ключи по всем зарегистрированным источникам (файлы env, фабрики загрузки, провалидированный env); заголовки и метаданные сущностей — не связанные входы.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Что меняется, когда эта строка выполняется во время начальной загрузки?\n\n```\napp.useLogger(new Logger(\"Bootstrap\"));\n```",
    "options": [
      "Строки логов фреймворка выводятся через этот экземпляр Logger с контекстом Bootstrap",
      "Весь HTTP-трафик пишется в файл с именем Bootstrap",
      "Уровень логов принудительно ограничивается только error",
      "Отключается логирование запросов TypeORM"
    ],
    "correctIndex": 0,
    "explanation": "useLogger заменяет реализацию регистратора Nest, поэтому последующие логи фреймворка используют переданный экземпляр; сам по себе он не перенаправляет в файлы и не переключает логирование ORM.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "bootstrapping"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Что получает этот обработчик при допустимых локальных учётных данных?\n\n```\n@UseGuards(AuthGuard(\"local\"))\n@Get(\"profile\")\nprofile(@Req() req) { return req.user; }\n```",
    "options": [
      "Подписанный JWT-токен доступа",
      "undefined, пока не используется пользовательский декоратор",
      "Объект пользователя, помещённый в запрос методом validate локальной стратегии",
      "Сырая пара имя пользователя и пароль"
    ],
    "correctIndex": 2,
    "explanation": "Локальный guard запускает локальную стратегию Passport, чей результат validate попадает в req.user, откуда обработчики возвращают его через @Req().",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Кто проходит через этот guard для DELETE /cats/5?\n\n```\n@Injectable()\nexport class OwnerGuard implements CanActivate {\n  async canActivate(ctx: ExecutionContext) {\n    const req = ctx.switchToHttp().getRequest();\n    const cat = await this.cats.findById(req.params.id);\n    return cat.ownerId === req.user.id;\n  }\n}\n```",
    "options": [
      "Любой пользователь, потому что проверки владения происходят в пайпах",
      "Любой аутентифицированный пользователь, потому что входа достаточно",
      "Только пользователи с ролью admin в метаданных",
      "Только аутентифицированный пользователь, владеющий котом 5"
    ],
    "correctIndex": 3,
    "explanation": "Guard сравнивает ownerId загруженного ресурса с req.user.id, поэтому не владельцам отказывается с 403 до запуска обработчика; метаданные ролей здесь не консультируются.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Какие клиенты получают приветствия от этого обработчика?\n\n```\n@WebSocketGateway({ namespace: \"chat\" })\n@SubscribeMessage(\"hello\")\nhandleHello(@ConnectedSocket() client) { client.emit(\"greeting\", \"hi\"); }\n```",
    "options": [
      "Каждый клиент, подключённый к серверу",
      "Только подключённый сокет, отправивший hello, в пространстве имён chat",
      "Все клиенты во всех пространствах имён",
      "Никто, потому что emit нужен HTTP-ответ"
    ],
    "correctIndex": 1,
    "explanation": "client.emit адресует отдельный подключённый сокет; рассылка всем потребовала бы server.emit или вызова рассылки по комнатам.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "При schema-first конфигурации с неуказанным autoSchemaFile и установленным typePaths откуда берётся схема?\n\n```\nGraphQLModule.forRoot({ driver: ApolloDriver, typePaths: [\"./**/*.graphql\"] })\n```",
    "options": [
      "Из документа Swagger/OpenAPI",
      "Из автоматически преобразованных сущностей TypeORM",
      "Из файлов .graphql, сопоставленных typePaths",
      "Из классов @ObjectType, сканируемых при загрузке"
    ],
    "correctIndex": 2,
    "explanation": "Schema-first загружает SDL из файлов, glob-шаблоном которых является typePaths; code-first вместо этого сгенерировал бы файл схемы из декораторов.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Что это возвращает во время выполнения?\n\n```\nexport class TasksService {\n  constructor(private scheduler: SchedulerRegistry) {}\n  names() { return [...this.scheduler.getCronJobs().keys()]; }\n}\n```",
    "options": [
      "Имена всех зарегистрированных cron-задач",
      "Все имена очередей Bull",
      "Список путей HTTP-маршрутов",
      "Значения всех переменных окружения"
    ],
    "correctIndex": 0,
    "explanation": "SchedulerRegistry.getCronJobs() возвращает карту имя cron-задачи → CronJob; разворот её ключей перечисляет зарегистрированные имена задач.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Что происходит, когда процессор этой задачи выбрасывает исключение при первой попытке?\n\n```\nawait queue.add(\"welcome\", { userId: 1 }, { attempts: 3, backoff: { type: \"exponential\", delay: 1000 } });\n```",
    "options": [
      "HTTP-запрос, добавивший задачу, немедленно терпит неудачу",
      "Задача перемещается в cron-расписание",
      "Задача повторяется до 3 попыток с экспоненциально растущими задержками",
      "Очередь удаляет все остальные задачи"
    ],
    "correctIndex": 2,
    "explanation": "attempts/backoff настраивают повторы Bull, обрабатываемые воркером асинхронно; само добавление задачи по-прежнему сразу успешно.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Чего достигает этот override до compile()?\n\n```\nconst module = await Test.createTestingModule({\n  providers: [UsersService],\n})\n.overrideProvider(UsersRepository)\n.useValue({ find: jest.fn().mockResolvedValue([]) })\n.compile();\n```",
    "options": [
      "UsersService получает мок-объект вместо реального UsersRepository",
      "Тестовый модуль регистрирует реальное подключение к базе данных",
      "module.get(UsersService) автоматически создаёт мок",
      "UsersRepository удаляется из кодовой базы для тестов"
    ],
    "correctIndex": 0,
    "explanation": "overrideProvider заменяет значение токена провайдера в тестовом контейнере переданным двойником, поэтому тестируемый сервис использует заглушку.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Почему эта спецификация ожидает app.init() в beforeAll?\n\n```\nbeforeAll(async () => { app = moduleFixture.createNestApplication(); await app.init(); });\n```",
    "options": [
      "Он подключается к продакшн-базе данных",
      "Он запускает вотч-мод Jest для набора",
      "Он генерирует документ OpenAPI для утверждений",
      "Маршруты, промежуточное ПО и хуки жизненного цикла готовы до отправки запросов supertest"
    ],
    "correctIndex": 3,
    "explanation": "createNestApplication только строит приложение; init() выполняет инициализацию, нужную supertest через app.getHttpServer().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "bootstrapping"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Какие файлы генерирует эта команда?\n\n```\n// nest g resource users --no-spec\n```",
    "options": [
      "Только один файл users.controller.ts",
      "Модуль, контроллер и сервис для users, без файлов спецификаций",
      "Полный проект базы данных с миграциями",
      "Документ OpenAPI и маршруты"
    ],
    "correctIndex": 1,
    "explanation": "nest generate resource создаёт тройку ресурса (модуль, контроллер, сервис) и DTO в CRUD-режиме; --no-spec лишь опускает тестовые файлы.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Что появляется в сгенерированном документе для этого поля DTO?\n\n```\nexport class CreateCatDto {\n  @ApiProperty({ example: \"Tom\", description: \"Cat name\" })\n  name: string;\n}\n```",
    "options": [
      "name как строковое свойство с примером Tom и указанным описанием",
      "Маршрут POST /cats, принимающий name",
      "Принудительное требование во время выполнения, чтобы name равнялся Tom",
      "Провалидированная обязательная колонка базы данных"
    ],
    "correctIndex": 0,
    "explanation": "@ApiProperty записывает метаданные схемы в документ OpenAPI; проверка, персистентность и маршрутизация обрабатываются другими механизмами.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "dto"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Какой транспорт использует этот клиент?\n\n```\nClientsModule.register([{ name: \"MATH\", transport: Transport.TCP, options: { host: \"127.0.0.1\", port: 8877 } }])\n```",
    "options": [
      "Пространство имён WebSocket с именем MATH",
      "Redis pub/sub на порту по умолчанию",
      "HTTP-запросы на localhost:3000",
      "TCP на микросервис, слушающий 127.0.0.1:8877"
    ],
    "correctIndex": 3,
    "explanation": "Transport.TCP с опциями host/port настраивает TCP-клиентский прокси; имя MATH — только токен внедрения для @Inject(\"MATH\").",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices",
      "dependency-injection"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "На чём ветвятся этот guard?\n\n```\nconst type = context.getType();\nif (type === \"http\") { /* read HTTP request */ }\n```",
    "options": [
      "На типе TypeScript первого параметра обработчика",
      "На виде транспорта (http, rpc или ws) текущего выполнения",
      "На версии клиентской библиотеки",
      "На HTTP-статусе, который будет отправлен"
    ],
    "correctIndex": 1,
    "explanation": "getType() различает контексты HTTP, RPC и WebSocket, чтобы enhancer мог выбрать правильный акцессор; он сообщает о транспорте, а не о статических типах или статусах.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Какой фильтр отвечает, когда оба зарегистрированы глобально в этом порядке?\n\n```\napp.useGlobalFilters(new HttpExceptionFilter());\napp.useGlobalFilters(new AllExceptionsFilter());\n```",
    "options": [
      "Оба фильтра выполняются, и их ответы объединяются",
      "Ни один, потому что глобальным фильтрам нужны токены APP_FILTER",
      "HttpExceptionFilter для HttpException, потому что он совпал первым; остальные уходят AllExceptionsFilter",
      "AllExceptionsFilter для каждого исключения, потому что он зарегистрирован последним"
    ],
    "correctIndex": 2,
    "explanation": "Фильтры консультируются в порядке привязки по их типам @Catch, поэтому специфический фильтр HttpException побеждает для HTTP-ошибок, а универсальный обрабатывает остальные.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Что могут внедрить провайдеры CatsModule из этого импорта?\n\n```\n@Module({ imports: [UsersModule] })\nexport class CatsModule {}\n```",
    "options": [
      "Только провайдеры, перечисленные в exports модуля UsersModule",
      "Ничего, потому что импортированные модули не разделяют провайдеры",
      "Каждый провайдер, объявленный внутри UsersModule, экспортирован ли он или нет",
      "Контроллеры модуля UsersModule"
    ],
    "correctIndex": 0,
    "explanation": "Импортированные модули выставляют потребителям только свои экспортированные провайдеры; неэкспортированные провайдеры и контроллеры остаются приватными для экспортирующего модуля.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Какой путь обрабатывает этот запрос при включённом URI-версионировании?\n\n```\n@Controller({ path: \"cats\", version: \"1\" })\nexport class CatsController {\n  @Get()\n  findAll() { return []; }\n}\n```",
    "options": [
      "GET /cats?version=1",
      "GET /cats/v1",
      "GET /v1/cats",
      "GET /1/cats"
    ],
    "correctIndex": 2,
    "explanation": "URI-версионирование ставит сегмент версии перед путём контроллера, производя /v1/cats; стили query-версии и суффикса относятся к другим стратегиям.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Сколько экземпляров MyService существует на модуль при этой регистрации?\n\n```\n@Module({ providers: [{ provide: MyService, useClass: MyService }] })\nexport class AppModule {}\n```",
    "options": [
      "Один экземпляр на HTTP-запрос",
      "Один общий экземпляр для модуля, потому что скоуп по умолчанию — синглтон",
      "Два экземпляра: один для токена и один для класса",
      "Один экземпляр на точку внедрения, потому что useClass подразумевает transient"
    ],
    "correctIndex": 1,
    "explanation": "useClass лишь говорит, как построить значение для токена; скоуп по умолчанию остаётся синглтоном на модуль, пока скоуп не изменят.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Что внедряется, когда этому параметру не соответствует ни один провайдер?\n\n```\nconstructor(@Optional() private logger?: AuditService) {}\n```",
    "options": [
      "Экземпляр класса модуля",
      "Новый AuditService, созданный вне контейнера",
      "Пустой объект {}",
      "undefined, без ошибки разрешения"
    ],
    "correctIndex": 3,
    "explanation": "@Optional() делает зависимость «не обязательной», поэтому Nest поставляет undefined вместо выбрасывания UnknownDependenciesException; экземпляры он не фабрикует.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Что нужно добавить, чтобы это внедрение компилировалось при запуске?\n\n```\n// UsersModule exports: []\n@Module({ imports: [UsersModule] })\nexport class CatsModule {}\n// CatsService constructor: private users: UsersService\n```",
    "options": [
      "CatsService должен вызывать new UsersService() в конструкторе",
      "UsersService должен быть добавлен в exports модуля UsersModule (и предоставляться там)",
      "UsersModule во всех случаях должен быть помечен декоратором @Global()",
      "ClsService должен быть скопирован в providers CatsModule как второй экземпляр"
    ],
    "correctIndex": 1,
    "explanation": "Межмодульное внедрение требует, чтобы провайдер был и предоставлен, и экспортирован своим модулем, а затем импортирован потребителем; дублирование создало бы отдельный экземпляр.",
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
    "question": "Что этот фрагмент НЕ запускает?\n\n```\nconst ctx = await NestFactory.createApplicationContext(AppModule);\nawait ctx.get(MyService).run();\n```",
    "options": [
      "Саму систему модулей",
      "Любые запланированные задачи, определённые как провайдеры",
      "Хуки жизненного цикла для провайдеров",
      "HTTP-сервер; выполняются только контекст DI и вызов сервиса"
    ],
    "correctIndex": 3,
    "explanation": "Контекст приложения загружает Nest для не-HTTP работы без слушания порта; обслуживание HTTP требует create() плюс listen().",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "В каком порядке они выводятся в лог во время запуска?\n\n```\nclass A implements OnModuleInit, OnApplicationBootstrap {\n  onModuleInit() { console.log(\"module\"); }\n  onApplicationBootstrap() { console.log(\"bootstrapped\"); }\n}\n```",
    "options": [
      "module, затем bootstrapped",
      "Только module, потому что bootstrap-хуки выполняются на каждый запрос",
      "bootstrapped, затем module",
      "Только bootstrapped, потому что init-хуки нужны для завершения"
    ],
    "correctIndex": 0,
    "explanation": "Все хуки onModuleInit выполняются во время инициализации модуля, а onApplicationBootstrap срабатывает после, когда каждый модуль готов.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Какие маршруты проходят через это классовое промежуточное ПО?\n\n```\nconfigure(consumer: MiddlewareConsumer) {\n  consumer.apply(LoggerMiddleware).exclude(\"cats/(.*)\").forRoutes(CatsController);\n}\n```",
    "options": [
      "Каждый маршрут в приложении",
      "Только маршруты cats/(.*)",
      "Маршруты CatsController, кроме тех, что соответствуют cats/(.*)",
      "Маршруты в модулях, импортированных после CatsModule"
    ],
    "correctIndex": 2,
    "explanation": "exclude() вырезает шаблон cats/(.*) из применения промежуточного ПО для маршрутов CatsController; forRoutes ограничивает его область вместо глобализации.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "controllers"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Какие значения этот обработчик получает для ?active=yes и ?active=true?\n\n```\n@Get()\nlist(@Query(\"active\", ParseBoolPipe) active: boolean) { return typeof active; }\n```",
    "options": [
      "Оба приходят как строки \"yes\" и \"true\"",
      "yes приходит как false, а true — как true",
      "Оба приходят как логическое true",
      "yes отклоняется с 400; true приходит как логическое true"
    ],
    "correctIndex": 3,
    "explanation": "ParseBoolPipe принимает только литеральные строки true/false, преобразуя их в логические значения и отклоняя другие входы, такие как yes.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "request-objects"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Какой ответ получит клиент, когда этот guard возвращает false?\n\n```\n@Injectable()\nexport class DenyGuard implements CanActivate {\n  canActivate() { return false; }\n}\n@UseGuards(DenyGuard)\n@Get(\"admin\")\nadmin() { return \"secret\"; }\n```",
    "options": [
      "500 Internal Server Error",
      "403 Forbidden, и обработчик никогда не выполняется",
      "401 Unauthorized со страницей входа",
      "200 со строкой secret"
    ],
    "correctIndex": 1,
    "explanation": "Возврат false из canActivate запрещает доступ; Nest коротко замыкается с 403, прежде чем выполнятся интерсепторы, пайпы и обработчик.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Какие метаданные это устанавливает на обработчике?\n\n```\nconst Roles = (...roles: string[]) => SetMetadata(\"roles\", roles);\n@Roles(\"admin\", \"editor\")\n@Get(\"dashboard\")\ndashboard() {}\n```",
    "options": [
      "HTTP-заголовок, отправляемый с каждым ответом",
      "Токен провайдера с именем roles",
      "Ключ метаданных \"roles\" со значением [\"admin\", \"editor\"], читаемый через Reflector",
      "Параметры маршрута с именами admin и editor"
    ],
    "correctIndex": 2,
    "explanation": "SetMetadata прикрепляет рефлексивные метаданные к обработчику; guard-ы читают их через Reflector.get(\"roles\", handler), и маршрутов, заголовков или провайдеров это не создаёт.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "guards"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Какое значение этот обработчик возвращает для GET /users/42/posts/7?\n\n```\n@Get(\"users/:userId/posts/:postId\")\nshow(@Param(\"userId\") userId: string, @Param(\"postId\") postId: string) { return `${userId}:${postId}`; }\n```",
    "options": [
      "\"42:7\"",
      "undefined:undefined",
      "Объект { userId: 42, postId: 7 } как числа",
      "\"7:42\""
    ],
    "correctIndex": 0,
    "explanation": "Именованные декораторы @Param извлекают совпадающие сегменты пути как строки, поэтому шаблон возвращает 42:7; числовое преобразование потребовало бы пайпа, такого как ParseIntPipe.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "request-objects"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Что этот обработчик возвращает, когда отправлен заголовок x-trace-id: t-9?\n\n```\n@Get(\"trace\")\ntrace(@Headers(\"x-trace-id\") traceId: string) { return traceId ?? \"missing\"; }\n```",
    "options": [
      "\"missing\", потому что @Headers читает только поля тела",
      "Полную карту объектов заголовков",
      "\"t-9\"",
      "Сам объект запроса"
    ],
    "correctIndex": 2,
    "explanation": "Передача ключа в @Headers извлекает именно это единственное значение заголовка; без ключа он вернул бы все заголовки, а тело читается через @Body.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Что этот обработчик возвращает для POST {\"name\":\"Ann\",\"age\":30} при class-validator @IsInt() на age и @IsString() на name?\n\n```\n@Post()\ncreate(@Body() dto: CreateCatDto) { return instanceName(dto); }\n```",
    "options": [
      "Провалидированный экземпляр DTO с name Ann и age 30 (или 400 при неудаче проверки)",
      "Только поле age, потому что name — строка",
      "Сырая JSON-строка тела",
      "undefined, потому что DTO существуют только на уровне типов"
    ],
    "correctIndex": 0,
    "explanation": "При ValidationPipe @Body материализует экземпляр DTO после проверки; недопустимые полезные нагрузки никогда не достигают обработчика, а сырые JSON-строки не возвращаются.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\nПри transform: true и @Type(() => Number) на age какой тип обработчик видит для age \"30\" в JSON?\nclass Dto { @IsInt() @Type(() => Number) age: number; }\n```",
    "options": [
      "undefined, потому что @Type удаляет поле",
      "Ошибку 400, потому что @IsInt отклоняет строки до преобразования",
      "Строку \"30\", потому что числа JSON остаются строками",
      "Число 30 после преобразования class-transformer перед проверкой"
    ],
    "correctIndex": 3,
    "explanation": "transform сначала запускает class-transformer, поэтому @Type преобразует \"30\" в число 30, и @IsInt затем проходит; без transform строка не прошла бы.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Что исключается из этого ответа при классовом @Exclude()?\n\n```\n@Exclude()\nexport class UserDto {\n  @Expose() id: number;\n  @Expose() name: string;\n  password: string;\n}\n```",
    "options": [
      "Только id, потому что у name нет декоратора",
      "password, потому что по умолчанию сериализуются только свойства @Expose()",
      "id и name, потому что классовый Exclude блокирует всё",
      "Ничего, потому что @Exclude на классе игнорируется"
    ],
    "correctIndex": 1,
    "explanation": "Классовый @Exclude переключает умолчание на opt-in: в вывод попадают только свойства @Expose (id, name), а password остаётся скрытым.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Какое тело этот фильтр отправляет для брошенного NotFoundException(\"Cat 5 missing\")?\n\n```\n@Catch(NotFoundException)\ncatch(exception: NotFoundException, host: ArgumentsHost) {\n  const res = host.switchToHttp().getResponse();\n  res.status(404).json({ statusCode: 404, message: exception.message });\n}\n```",
    "options": [
      "{ \"statusCode\": 404, \"message\": \"Cat 5 missing\" }",
      "Значение Nest по умолчанию { statusCode: 404, message: [\"Cat 5 missing\"], error: \"Not Found\" }",
      "Пустое тело со статусом 200",
      "Редирект на /cats/5"
    ],
    "correctIndex": 0,
    "explanation": "Фильтр вручную пишет ответ через платформенный объект ответа, поэтому клиент получает ровно отправленный им JSON.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Что этот интерсептор делает с успешными ответами?\n\n```\nintercept(ctx, next) {\n  return next.handle().pipe(catchError((err) => { throw err; }));\n}\n```",
    "options": [
      "Логирует и проглатывает все исключения",
      "Преобразует результаты в пустые объекты",
      "Преобразует ошибки в ответы 200 с ошибкой",
      "Пропускает успешные значения без изменений; ошибки перевыбрасываются как есть"
    ],
    "correctIndex": 3,
    "explanation": "catchError видит только сбои, а перевыбрасывание оставляет обработку ошибок фильтрам; успешные испускания проходят без изменений.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "exception-filters"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Что получает эта фабрика forRootAsync?\n\n```\nTypeOrmModule.forRootAsync({\n  imports: [ConfigModule],\n  inject: [ConfigService],\n  useFactory: (config: ConfigService) => ({ type: \"postgres\", host: config.get(\"DB_HOST\") }),\n})\n```",
    "options": [
      "Аргументы командной строки process.argv",
      "Экземпляр ConfigService, используемый для построения опций TypeORM",
      "Объект HTTP-запроса",
      "Уже подключённый DataSource"
    ],
    "correctIndex": 1,
    "explanation": "forRootAsync разрешает свои зависимости из imports/inject и передаёт их в useFactory, что позволяет строить опции из сервисов конфигурации.",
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
    "question": "Что возвращает этот вызов для существующего id?\n\n```\nconst saved = await this.repo.save(this.repo.create({ name: \"Tom\" }));\n```",
    "options": [
      "Число затронутых строк (1)",
      "undefined, потому что save только молча вставляет",
      "Сохранённая сущность Cat, включая сгенерированный первичный ключ",
      "Promise, который разрешается только после ручного flush()"
    ],
    "correctIndex": 2,
    "explanation": "create() строит несохранённый экземпляр, а save() его персистит, разрешаясь в сущность со сгенерированными идентификаторами; счётчики строк вместо этого исходят от объектов результатов update/delete.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Чем проверка схемы Prisma отличается от ValidationPipe в Nest в типичном стеке?",
    "options": [
      "Prisma проверяет данные по схеме базы данных на слое клиента/запроса, а ValidationPipe проверяет входящие DTO на HTTP-границе",
      "ValidationPipe пишет миграции Prisma",
      "Проверки схемы Prisma принудительно применяют декораторы class-validator на DTO",
      "Это один и тот же механизм, применённый дважды"
    ],
    "correctIndex": 0,
    "explanation": "Два слоя охраняют разные границы: проверка DTO формирует HTTP-вход, Prisma проверяет запросы по модели данных; ни один не выполняет работу другого.",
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
    "question": "Что предоставляет MongooseModule.forRootAsync такого, чего нет у forRoot?",
    "options": [
      "Отключённый по умолчанию пул подключений",
      "Автоматические миграции схемы при запуске",
      "Опции, построенные асинхронно из внедрённых провайдеров, таких как ConfigService, перед подключением",
      "Второй независимый сервер MongoDB"
    ],
    "correctIndex": 2,
    "explanation": "Асинхронный вариант разрешает зависимости (imports/inject) и подаёт их в useFactory для URI/опций подключения, повторяя паттерны forRootAsync в других местах.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "configuration"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Зачем в большинстве сервисов Nest внедрять токен репозитория, а не DataSource?",
    "options": [
      "DataSource вообще нельзя внедрить в Nest",
      "Репозиторий ограничен одной сущностью и скрывает детали запросов за API, похожим на коллекцию",
      "Репозитории автоматически создаются на каждый запрос",
      "Внедрение DataSource заставляет synchronize: true"
    ],
    "correctIndex": 1,
    "explanation": "forFeature регистрирует репозиторий на сущность, чтобы сервисы зависели от узкого API; внедрение DataSource возможно, но шире, а скоуп/synchronize не связаны.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Что должно выполняться, чтобы две записи были атомарны в транзакции TypeORM?",
    "options": [
      "HTTP-запрос должен нести ключ идемпотентности",
      "Обе записи должны быть GET-запросами",
      "Любая запись может использовать репозиторий по умолчанию вне колбэка",
      "Обе выполняются через транзакционный менеджер/entity manager внутри одной области колбэка"
    ],
    "correctIndex": 3,
    "explanation": "Атомарность требует, чтобы все участвующие операции использовали менеджер транзакции до фиксации; записи через репозиторий по умолчанию ускользают от транзакции.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "typeorm"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Что происходит с кэшированной записью, когда её TTL истекает?",
    "options": [
      "Обработчик выбрасывает CacheMissException",
      "Следующий запрос оказывается промахом, обработчик перезапускается, и может сохраниться свежая запись",
      "Запись отдаётся навсегда, пока приложение не перезапустится",
      "Все кэшированные записи немедленно сбрасываются"
    ],
    "correctIndex": 1,
    "explanation": "Истечение TTL делает последующие поиски промахом с повторным заполнением через обработчик/интерсептор; истечение не сбрасывает несвязанные ключи и не выбрасывает исключений.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Зачем проверять переменные окружения при запуске по схеме?",
    "options": [
      "Проверка автоматически заполняет схему базы данных",
      "Проверенные значения становятся заголовками HTTP-ответов",
      "Проверка по схеме полностью заменяет ConfigModule",
      "Недопустимая или отсутствующая конфигурация терпит неудачу быстро, прежде чем сервер начнёт принимать трафик, а не загадочно позже"
    ],
    "correctIndex": 3,
    "explanation": "Проверка env (например, с Joi или zod) роняет загрузку при плохой конфигурации, давая операторам ясную ошибку; персистентности, заголовков или самой загрузки модулей она не затрагивает.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration",
      "bootstrapping"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Чего достигает установка пользовательского фильтра уровней лога на Logger?",
    "options": [
      "Сообщения ниже настроенного уровня подавляются, а сообщения более высокой серьёзности выводятся",
      "HTTP-статусы ниже 400 становятся ошибками",
      "Запросы к базе данных логируются автоматически",
      "Каждое сообщение дублируется во все транспорты"
    ],
    "correctIndex": 0,
    "explanation": "Фильтрация по уровню гейтит вывод по серьёзности (verbose/debug/log/warn/error), поэтому регистратор уровня warn отбрасывает рутинные строки log/debug; транспорты и логирование ORM — отдельные настройки.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Что обычно возвращает validate(payload) JWT-стратегии?",
    "options": [
      "Хэш пароля пользователя",
      "Сырую закодированную строку токена",
      "Объект субъекта (например, id пользователя и роли), выделенный из декодированной полезной нагрузки токена и прикреплённый к req.user",
      "Новый подписанный токен доступа"
    ],
    "correctIndex": 2,
    "explanation": "validate() формирует аутентифицированного субъекта, используемого нижестоящим кодом; подписание происходит при входе, а чувствительные поля, такие как хэши паролей, намеренно исключены.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Какой паттерн сочетает проверки ролей с правилами уровня ресурса?",
    "options": [
      "Промежуточное ПО, проверяющее только синтаксис заголовка Authorization",
      "Пайп, проверяющий форму тела запроса",
      "Интерсептор, кэширующий ответ по ролям",
      "Guard, читающий метаданные ролей через Reflector и дополнительно проверяющий загруженный ресурс и текущего пользователя"
    ],
    "correctIndex": 3,
    "explanation": "Метаданные ролей отвечают, каким ролям можно сюда вызывать, а проверки владения/способностей требуют субъекта и ресурса внутри guard-а; пайпы и интерсепторы служат другим этапам.",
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
    "question": "Что @WebSocketServer() внедряет в шлюз?",
    "options": [
      "Один подключённый клиентский сокет",
      "Базовый экземпляр сокетного сервера для рассылки клиентам",
      "Экземпляр модуля шлюза",
      "HTTP-сервер приложения Nest"
    ],
    "correctIndex": 1,
    "explanation": "@WebSocketServer выставляет объект сокетного сервера, чтобы обработчики могли испускать в комнаты или всем клиентам; один клиент получается вместо этого через @ConnectedSocket.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets",
      "decorators"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "В code-first GraphQL что класс типа поля должен нести, чтобы Nest его испустил?",
    "options": [
      "Метаданные Swagger @ApiProperty",
      "Только декоратор TypeORM @Entity",
      "Декораторы, такие как @ObjectType и @Field, описывающие тип и его поля",
      "Запись в файле .graphql на каждый класс"
    ],
    "correctIndex": 2,
    "explanation": "Code-first выводит SDL из декораторов GraphQL и отражённых типов; декораторы сущностей и Swagger принадлежат другим слоям.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "decorators"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Что делает @Timeout(5000) на методе провайдера?",
    "options": [
      "Выполняет метод один раз после задержки в 5 секунд при старте приложения",
      "Отменяет метод, если он занимает дольше 5 секунд",
      "Повторяет метод каждые 5 секунд бесконечно",
      "Ставит таймаут в 5 секунд на HTTP-ответы"
    ],
    "correctIndex": 0,
    "explanation": "@Timeout планирует одно задержанное выполнение через реестр планировщика; повторение — это @Interval/@Cron, а таймауты ответов — территория интерсепторов.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Какова роль класса с декоратором @Processor в интеграции Bull?",
    "options": [
      "Он регистрирует cron-выражения для очереди",
      "Он сериализует ответы, возвращаемые HTTP-клиентам",
      "Он потребляет задачи из именованной очереди и обрабатывает их асинхронно в воркерах",
      "Он ставит HTTP-запросы в очередь"
    ],
    "correctIndex": 2,
    "explanation": "Процессоры — воркерная сторона очереди: они подбирают именованные задачи и запускают обработчики вне цикла запроса.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Как проверить, что провайдер является синглтоном внутри одного тестового модуля?",
    "options": [
      "Извлечь его дважды через module.get(token) и ожидать, что обе ссылки идентичны",
      "Утверждать, что конструктор выполнился ровно один раз на тестовый файл",
      "Вызвать compile() дважды и сравнить билдеры",
      "Проверить, что файл класса провайдера импортирован один раз"
    ],
    "correctIndex": 0,
    "explanation": "Внутри одного скомпилированного контейнера провайдер со скоупом по умолчанию разрешается в один и тот же экземпляр, поэтому два вызова get() возвращают одну ссылку; перекомпиляция создаёт новый контейнер.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Что e2e-спецификация должна делать с app.close() в afterAll?",
    "options": [
      "Это необязательно, потому что Jest в любом случае убивает процесс",
      "Он удаляет тестовый модуль из файловой системы",
      "Он автоматически откатывает тестовую базу данных",
      "Закрыть приложение, чтобы открытые серверы/дескрипторы не удерживали Jest запущенным"
    ],
    "correctIndex": 3,
    "explanation": "Закрытие приложения освобождает HTTP-сервер и ресурсы жизненного цикла, чтобы тестовый процесс мог чисто завершиться; очистка базы данных — отдельная забота.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Что сообщает nest info в проекте Nest?",
    "options": [
      "Текущую схему базы данных",
      "Версии окружения и зависимостей, полезные для баг-репортов",
      "Сгенерированные пути OpenAPI",
      "Список всех зарегистрированных маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "nest info печатает версии среды выполнения, ОС и пакетов для включения в обращения; маршруты и схемы исходят от других инструментов.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Что @ApiBearerAuth() на контроллере указывает в документе OpenAPI?",
    "options": [
      "Эндпоинты требуют bearer-токен, показанный схемой Authorization в UI документации",
      "Swagger UI автоматически войдёт пользователей в систему",
      "Nest автоматически проверяет JWT на этих маршрутах",
      "Контроллер доступен только по HTTPS"
    ],
    "correctIndex": 0,
    "explanation": "@ApiBearerAuth документирует схему безопасности для потребителей и UI; реальное принуждение по-прежнему исходит от guard-ов, таких как AuthGuard.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "authentication"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Что включает гибридное приложение, созданное через connectMicroservice()?",
    "options": [
      "Два отдельных процесса с общим модулем",
      "Автоматическое преобразование HTTP-маршрутов в шаблоны сообщений",
      "WebSocket-шлюз без его объявления",
      "Один процесс Nest, отдающий и HTTP-маршруты, и обработчики сообщений микросервиса"
    ],
    "correctIndex": 3,
    "explanation": "Гибридные приложения прикрепляют слушатели микросервиса к существующему экземпляру HTTP-приложения; транспорты и паттерны остаются отличны от HTTP-маршрутов.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices",
      "bootstrapping"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Чем getHandler() отличается от getClass() на ExecutionContext?",
    "options": [
      "Оба возвращают один и тот же объект при каждом транспорте",
      "getHandler() возвращает выполняемый метод обработчика маршрута, а getClass() — класс контроллера (или шлюза/резолвера)",
      "getClass() возвращает класс модуля, владеющего провайдером",
      "getHandler() возвращает HTTP-обработчик сервера; getClass() возвращает класс DTO"
    ],
    "correctIndex": 1,
    "explanation": "Enhancer-ы используют getHandler()/getClass(), чтобы читать метаданные, помещённые на метод или его класс; другие пары описывают совершенно другие артефакты.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "decorators"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Где глобальный фильтр должен находиться в приоритете привязки относительно маршрутно-специфичного фильтра @UseFilters?",
    "options": [
      "Зарегистрировать можно только один из них",
      "Глобальные фильтры всегда перекрывают маршрутные фильтры",
      "Маршрутно-специфичный фильтр более специфичен и имеет приоритет для этого маршрута",
      "Решает только порядок регистрации, независимо от области"
    ],
    "correctIndex": 2,
    "explanation": "Специфичность побеждает: @UseFilters на обработчике/контроллере применяется перед глобальными фильтрами для этого маршрута, а глобальные ловят всё остальное.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Зачем объединять связанные провайдеры, контроллеры и импорты в один модуль функциональности?",
    "options": [
      "Он определяет связную единицу с явными экспортами, поэтому другие модули зависят только от её публичной поверхности",
      "Модули существуют исключительно чтобы удовлетворять генератор CLI",
      "Группирование модулей позволяет Nest пропускать регистрацию зависимостей",
      "Модули функциональности всегда должны быть глобальными"
    ],
    "correctIndex": 0,
    "explanation": "Модуль функциональности инкапсулирует внутренности и публикует только экспортированные провайдеры, что сохраняет межмодульные зависимости явными и заменяемыми.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Что меняет @HttpCode(204) на DELETE-обработчике?",
    "options": [
      "Все DELETE-обработчики в приложении возвращают 204",
      "Тело ответа принудительно содержит строку 204",
      "Успешный статус становится 204 No Content вместо значения Nest по умолчанию для этого метода",
      "Обработчик убирается из маршрутизации"
    ],
    "correctIndex": 2,
    "explanation": "@HttpCode перекрывает статус по умолчанию (201 для POST, 200 для большинства остальных); ответы 204 по семантике HTTP не несут тела.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Что useFactory получает, когда его массив inject перечисляет токены?",
    "options": [
      "Никаких аргументов; фабрики должны сами вызывать module.get",
      "Разрешённые значения этих токенов в перечисленном порядке в качестве аргументов фабрики",
      "Экземпляр модуля, объявившего провайдер",
      "Объекты HTTP-запроса и ответа"
    ],
    "correctIndex": 1,
    "explanation": "Список inject разрешается контейнером и поставляется позиционно в useFactory, что позволяет фабрикам компоновать другие провайдеры.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Когда Nest выбрасывает UnknownDependenciesException?",
    "options": [
      "Когда провайдер регистрируется дважды одним и тем же классом",
      "Когда HTTP-обработчик возвращает undefined",
      "Когда глобальный фильтр ловит ошибку",
      "Когда зависимости конструктора нет совпадающего провайдера, видимого в модуле"
    ],
    "correctIndex": 3,
    "explanation": "Разрешение терпит неудачу при запуске, если тип/токен обязательного параметра не предоставлен (прямо или через exports); дубли классов и поведение обработчиков не связаны.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Зачем держать контроллеры тонкими и делегировать сервисам в приложениях Nest?",
    "options": [
      "Тонкие контроллеры делают проверку DTO ненужной",
      "Обработчики остаются сфокусированы на HTTP-задачах, а повторно используемая тестируемая бизнес-логика живёт во внедряемых сервисах",
      "Сервисы автоматически выставляются как маршруты",
      "Контроллеры в Nest не могут вызывать другие провайдеры"
    ],
    "correctIndex": 1,
    "explanation": "Делегирование отделяет транспорт от сценариев использования, позволяя повторно использовать сервисы шлюзами, резолверами и тестами без HTTP-инфраструктуры.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "controllers"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Что меняет передача пользовательского ExpressAdapter в NestFactory.create?",
    "options": [
      "Заставляет приложение перейти на порт 80",
      "Заменяет контейнер DI промежуточным ПО Express",
      "Отключает все декораторы Nest на обработчиках",
      "Nest работает поверх Express через этот экземпляр адаптера вместо создания своего адаптера по умолчанию"
    ],
    "correctIndex": 3,
    "explanation": "Платформенный адаптер абстрагирует нижележащий HTTP-движок (Express или Fastify); его замена меняет реализацию сервера, а не семантику DI или маршрутизации.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Какой хук подходит для освобождения пула подключений к базе данных?",
    "options": [
      "onModuleDestroy (и хуки завершения при сигналах завершения)",
      "onApplicationBootstrap, потому что он выполняется последним при запуске",
      "onModuleInit, потому что он выполняется на каждый запрос",
      "Никакой; пулы должны закрываться вручную в обработчиках"
    ],
    "correctIndex": 0,
    "explanation": "Хуки уничтожения/завершения выполняются, когда модуль/контекст закрывается, — тогда пулы следует дренировать, а подключения освобождать.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "database"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Что делает next() внутри функционального промежуточного ПО?",
    "options": [
      "Немедленно разрешает обработчик маршрута",
      "Отправляет ответ 204",
      "Передаёт управление следующему промежуточному ПО или этапу конвейера",
      "Запускает следующий HTTP-запрос"
    ],
    "correctIndex": 2,
    "explanation": "Вызов next() продолжает цепочку; его пропуск без завершения ответа стопорит запрос, а вызов обработчика происходит позже в конвейере.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Как компонуются несколько пайпов, привязанных к одному параметру?",
    "options": [
      "Они сортируются по алфавиту по имени класса",
      "Они выполняются параллельно, и результаты объединяются",
      "Выполняется только первый пайп в массиве",
      "Они выполняются последовательно как цепочка, каждый получает вывод предыдущего пайпа"
    ],
    "correctIndex": 3,
    "explanation": "Цепочки пайпов последовательно преобразуют значения: вывод каждого пайпа становится входом следующего, поэтому поздний пайп видит уже преобразованное значение, а не сырой параметр.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Что должен делать guard, когда отсутствуют обязательные метаданные ролей?",
    "options": [
      "Всегда отказывать с 403",
      "Разрешить запрос (вернуть true), если маршрут намеренно не защищён, после проверок аутентификации",
      "Выбросить ошибку 500 с просьбой о метаданных",
      "Автоматически перенаправлять на страницу входа"
    ],
    "correctIndex": 1,
    "explanation": "Когда метаданных ролей нет, guard-у нечего принуждать помимо аутентификации, поэтому он разрешает; маршруты, желающие защиты, подключаются метаданными.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "authorization"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Что фабрика createParamDecorator получает вторым аргументом?",
    "options": [
      "Только объект HTTP-ответа",
      "Экземпляр ConfigService",
      "ExecutionContext для текущего вызова обработчика",
      "Массив провайдеров модуля"
    ],
    "correctIndex": 2,
    "explanation": "Сигнатура фабрики — (data, ctx), где ctx выставляет switchToHttp/Rpc/Ws для извлечения значений, таких как req.user.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Как в Nest объявляются необязательные параметры маршрута?",
    "options": [
      "Суффиксом \"?\" к имени параметра в пути, например :id?",
      "Сегментом подстановочного знака *",
      "Записью :id(optional) в пути",
      "Деланием аргумента обработчика необязательным в TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Синтаксис Nest/Express отмечает необязательные сегменты знаком ?, поэтому /cats/:id? совпадает и с /cats, и с /cats/5; необязательность в TypeScript шаблон маршрута не меняет.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Что @Session() внедряет в приложении Nest на Express?",
    "options": [
      "Только строку cookie сессии HTTP-ответа",
      "Сессию базы данных из TypeORM",
      "Объект сессии, сохранённый для текущего запроса (при настроенном промежуточном ПО сессии)",
      "Экземпляр провайдера уровня модуля"
    ],
    "correctIndex": 2,
    "explanation": "@Session() читает req.session, который существует только если было смонтировано промежуточное ПО сессии (например, express-session); абстракцией базы данных это не является.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Зачем определять DTO ответов отдельно от сущностей?",
    "options": [
      "Чтобы точно контролировать, какие поля выставляются и их форму, независимо от деталей хранения",
      "DTO ответов автоматически шифруют чувствительные поля",
      "Разделение позволяет TypeORM полностью пропустить сериализацию",
      "Сущности вообще нельзя возвращать обработчиками Nest"
    ],
    "correctIndex": 0,
    "explanation": "DTO ответов отделяют API-контракт от персистентности, поэтому внутренние колонки никогда случайно не утекут; фильтрация полей делается маппингом/сериализацией, а не магией шифрования.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "serialization"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Что заставляет делать ValidationPipe опция skipMissingProperties: true?",
    "options": [
      "Отключить class-validator только для вложенных объектов",
      "Пропустить проверку всего тела запроса",
      "Считать отсутствующие свойства значениями базы данных null",
      "Позволить отсутствующим (undefined) свойствам DTO проходить проверку, что включает частичные полезные нагрузки"
    ],
    "correctIndex": 3,
    "explanation": "При skipMissingProperties поля undefined не проверяются, что подходит семантике PATCH; присутствующие, но недопустимые значения по-прежнему терпят неудачу.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Когда полезны тип-специфичные метаданные @SerializeOptions?",
    "options": [
      "Он включает кэширование для этого эндпоинта",
      "Когда один эндпоинт должен сериализовать результат как специфичный класс DTO, отличный от выведенного типа",
      "Он преобразует DTO в сущность базы данных",
      "Он помечает эндпоинт как аутентифицированный"
    ],
    "correctIndex": 1,
    "explanation": "@SerializeOptions({ type: SomeDto }) говорит ClassSerializerInterceptor, какой класс инстанцировать для преобразования обычного объекта в класс на этом маршруте.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Что ArgumentsHost даёт фильтру исключений помимо запроса?",
    "options": [
      "Акцессоры к платформенно-специфичным объектам (getRequest/getResponse для HTTP, getData/getContext для RPC)",
      "Список зарегистрированных провайдеров",
      "Скомпилированный документ OpenAPI",
      "Промис на финальный HTTP-ответ"
    ],
    "correctIndex": 0,
    "explanation": "ArgumentsHost абстрагирует детали транспорта, чтобы один API фильтра работал в контекстах HTTP, RPC и WebSocket.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters",
      "execution-context"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Какой оператор RxJS обычно используется для логирования ответа после завершения обработчика?",
    "options": [
      "debounce() на потоке ответа",
      "filter() на заголовках запроса",
      "scan() по провайдерам модуля",
      "tap(), помещённый на Observable, возвращаемый next.handle()"
    ],
    "correctIndex": 3,
    "explanation": "tap наблюдает каждое испускание (логирование, измерение времени), не меняя его; фильтрация или сканирование вместо этого изменяли бы/контролировали поток.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "logging"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Что TypeOrmModule.forFeature регистрирует такого, чего не регистрирует forRoot?",
    "options": [
      "Второе корневое подключение к базе данных",
      "Провайдеры репозиториев/сущностей на модуль для перечисленных сущностей с повторным использованием корневого подключения",
      "HTTP-контроллеры, зеркалящие сущности",
      "Автоматические миграции на функциональность"
    ],
    "correctIndex": 1,
    "explanation": "forRoot один раз устанавливает подключение в корне; forFeature выставляет репозитории сущностей внутри каждого модуля функциональности.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Как обычно объявляются значения по умолчанию колонок и сгенерированные значения на сущности TypeORM?",
    "options": [
      "Через умолчания @Query контроллера",
      "Через ключи ConfigService с именами колонок",
      "Декораторами, такими как @PrimaryGeneratedColumn для id и @Column({ default: ... }) для умолчаний",
      "Писанием SQL только в миграциях и никогда на классе"
    ],
    "correctIndex": 2,
    "explanation": "Декораторы сущностей несут метаданные, которые TypeORM использует для схемы и генерации значений; миграции дополняют это для развития продакшн-схемы.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Что prisma.$transaction([...]) гарантирует для пакета записей?",
    "options": [
      "Все операции в массиве фиксируются вместе или ни одна",
      "Пакет выполняется лениво только при следующем запросе",
      "Каждая операция фиксируется независимо по завершении",
      "Операции выполняются параллельно без блокировок"
    ],
    "correctIndex": 0,
    "explanation": "Форма массива выполняет перечисленные операции внутри одной транзакции; интерактивные транзакции вместо этого используют колбэк.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "transactions"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Что @Prop() отмечает на классе схемы Mongoose?",
    "options": [
      "Свойство HTTP-запроса, извлекаемое декоратором",
      "Провайдер для внедрения в сервисы",
      "Свойство документа, включённое в сгенерированную схему Mongoose",
      "Поле, исключённое из сериализации"
    ],
    "correctIndex": 2,
    "explanation": "Поля @Prop() становятся путями схемы, когда SchemaFactory строит определение; извлечение HTTP и DI используют другие декораторы.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Когда написание пользовательского класса репозитория предпочтительнее прямого использования Repository<T>?",
    "options": [
      "Репозитории нельзя внедрить без подкласса",
      "Когда сущности нужны повторно используемые именованные запросы, которые иначе дублировались бы по сервисам",
      "Пользовательские репозитории автоматически добавляют HTTP-маршруты",
      "Когда у сущности нет таблицы базы данных"
    ],
    "correctIndex": 1,
    "explanation": "Выделенный репозиторий централизует запросы, специфичные для сущности, за доменным API; обычное внедрение Repository остаётся допустимым для простого CRUD.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Что происходит с внутрипроцессными побочными эффектами (письма, записи в кэш), если содержащая их транзакция откатывается?",
    "options": [
      "Побочные эффекты внутри колбэка ставятся в очередь до фиксации TypeORM",
      "Nest откатывает также письма и записи кэша",
      "Транзакция повторяет побочные эффекты после фиксации",
      "Они НЕ отменяются автоматически; откатываются только записи базы данных, поэтому побочные эффекты нужно откладывать или выносить в отдельную таблицу исходящих сообщений (outbox)"
    ],
    "correctIndex": 3,
    "explanation": "Транзакции базы данных покрывают только состояние базы данных; внешним эффектам нужны паттерны, такие как транзакционная таблица исходящих сообщений (outbox) или публикация после фиксации.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Как обработчик может явно инвалидировать ключ кэша через CacheManager?",
    "options": [
      "Помечая изменяющий обработчик декоратором @CacheInvalidate()",
      "Вызывая cacheManager.del(key) (или reset для всех ключей) при изменении данных",
      "TTL автоматически инвалидирует при любом POST",
      "Интерсептор удаляет ключи, чьи обработчики изменились"
    ],
    "correctIndex": 1,
    "explanation": "Механизм — явное удаление через внедрённый менеджер кэша; декоратора магической инвалидации для произвольных мутаций Nest не предоставляет.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Что меняет isGlobal: true на ConfigModule.forRoot?",
    "options": [
      "Файл .env становится необязательным",
      "Все значения конфигурации выставляются публично по HTTP",
      "Переменные окружения загружаются дважды",
      "ConfigService становится внедряемым везде без импорта ConfigModule в каждый модуль"
    ],
    "correctIndex": 3,
    "explanation": "Глобальный модуль конфигурации регистрирует ConfigService на всё приложение; семантика загрузки и выставления не меняется.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration",
      "modules"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Как вывод Logger в Nest можно перенаправить в структурированный (JSON) регистратор, такой как pino/winston?",
    "options": [
      "Поставив пользовательский экземпляр регистратора, реализующий интерфейс LoggerService, через useLogger",
      "Обработчики маршрутов должны вызывать process.stdout.write",
      "Только установив флаг окружения",
      "LoggingInterceptor автоматически преобразует все логи в JSON"
    ],
    "correctIndex": 0,
    "explanation": "Любой объект, удовлетворяющий LoggerService (log/error/warn/debug/verbose), может заменить встроенный регистратор во время начальной загрузки.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "bootstrapping"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Зачем хранить только хэш refresh-токенов, а не сам токен?",
    "options": [
      "Хэши короче и экономят полосу пропускания",
      "Refresh-токены технически нельзя хэшировать",
      "Тогда утечка базы данных не раскрывает пригодные к использованию refresh-токены, подобно хэшированию паролей",
      "Клиенты автоматически сравнивают хэши при обновлении"
    ],
    "correctIndex": 2,
    "explanation": "Хранение хэша позволяет серверу проверять предъявляемые токены, не держа bearer-секреты в пригодной форме в покое.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "В чём разница между аутентификацией и авторизацией в запросе Nest?",
    "options": [
      "Аутентификация проверяет роли, авторизация — пароли",
      "Авторизация выполняется в промежуточном ПО до аутентификации",
      "Это синонимы; guard-ы обрабатывают оба одинаково",
      "Аутентификация устанавливает, кто пользователь; авторизация решает, что эта личность может делать"
    ],
    "correctIndex": 3,
    "explanation": "Проверка личности на стадии 401 предшествует решениям о разрешениях; маршрут может быть аутентифицирован, но всё равно вернуть 403 при отсутствии авторизации.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "authentication"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Что означает выход из комнаты для сокетного клиента в шлюзе Nest?",
    "options": [
      "Сокет перемещается в пространство имён по умолчанию",
      "client.leave(room) убирает этот сокет из комнаты, так что он перестаёт получать рассылки комнаты",
      "Клиент полностью отключается от сервера",
      "Комната удаляется для всех участников"
    ],
    "correctIndex": 1,
    "explanation": "Членство в комнате — это состояние подписки на сокет; выход затрагивает только этого клиента и не разрушает ни его подключение, ни комнату.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Какую операцию GraphQL выставляет этот резолвер?\n\n```\n@Resolver(() => Cat)\nexport class CatsResolver {\n  @Mutation(() => Cat)\n  createCat(@Args(\"input\") input: CreateCatInput) { return this.cats.create(input); }\n}\n```",
    "options": [
      "Запрос с именем cats, возвращающий список",
      "REST-эндпоинт POST /cats",
      "Мутация createCat, принимающая аргумент input и возвращающая Cat",
      "Подписку, транслирующую новых котов"
    ],
    "correctIndex": 2,
    "explanation": "@Mutation делает поле операцией записи в схеме; запросы и подписки используют собственные декораторы, а резолверы GraphQL — не HTTP-маршруты.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Когда выполняется очистка при этой регистрации?\n\n```\n@Interval(5_000)\ncleanup() { this.cache.clear(); }\n```",
    "options": [
      "Каждые 5 секунд после старта приложения",
      "Каждые 5 минут",
      "Только пока выполняется HTTP-запрос",
      "Один раз, через 5 секунд после запуска, и больше никогда"
    ],
    "correctIndex": 0,
    "explanation": "@Interval повторяет метод с заданным периодом в миллисекундах на время жизни провайдера.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Что происходит, когда этот процессор обрабатывает задачу email?\n\n```\n@Processor(\"mail\")\nexport class MailProcessor {\n  @Process(\"welcome\")\n  handleWelcome(job: Job<{ to: string }>) { return this.mailer.sendWelcome(job.data.to); }\n}\n```",
    "options": [
      "Письмо отправляется синхронно внутри queue.add",
      "HTTP-ответ отправляется производителю задачи",
      "sendWelcome вызывается с адресом to из полезной нагрузки задачи, асинхронно в воркере",
      "Задача планируется как cron-задача"
    ],
    "correctIndex": 2,
    "explanation": "@Process привязывает обработчик к имени задачи welcome в очереди mail; обработка происходит в воркере, отдельно от запроса производителя.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Что проверяет это утверждение?\n\n```\nconst module = await Test.createTestingModule({ providers: [CatsService] }).compile();\nconst service = module.get<CatsService>(CatsService);\nexpect(service).toBeDefined();\n```",
    "options": [
      "Тестовый контейнер успешно построил CatsService",
      "Конструктор CatsService выполнялся ноль раз",
      "module.get возвращает мок по умолчанию",
      "compile() зарегистрировал HTTP-сервер"
    ],
    "correctIndex": 0,
    "explanation": "compile() инстанцирует граф провайдеров, а get() извлекает разрешённый экземпляр сервиса для утверждений.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Что утверждает эта спецификация о POST /cats?\n\n```\nawait request(app.getHttpServer()).post(\"/cats\").send({ name: \"Tom\" }).expect(201);\n```",
    "options": [
      "supertest запускает второй сервер на порту 3000",
      "Тело ответа равно строке Tom",
      "Запрос отклоняется, потому что POST небезопасен в тестах",
      "Создание кота возвращает HTTP 201 Created"
    ],
    "correctIndex": 3,
    "explanation": "expect(201) утверждает успешный статус POST по умолчанию в Nest; сам сервер исходит от app.getHttpServer().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Какая команда генерирует этот сервис и его файл спецификации?\n\n```\n// nest g service cats\ncats.service.ts\ncats.service.spec.ts\n```",
    "options": [
      "nest start --service cats",
      "nest generate service cats (nest g service cats)",
      "nest new service cats",
      "nest build cats"
    ],
    "correctIndex": 1,
    "explanation": "Схематик generate по умолчанию создаёт сервис плюс его спецификацию; new/start/build выполняют другие проектные действия.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "testing"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Что этот билдер настраивает в документе?\n\n```\nnew DocumentBuilder().setTitle(\"Cats API\").setVersion(\"1.0\").addBearerAuth().build()\n```",
    "options": [
      "Заголовок, версию и схему безопасности bearer-auth для сгенерированного документа OpenAPI",
      "Проверку JWT во время выполнения для всех маршрутов",
      "Подключение к базе данных с именем Cats API",
      "Порт и хост HTTP-сервера"
    ],
    "correctIndex": 0,
    "explanation": "DocumentBuilder собирает метаданные, потребляемые SwaggerModule.createDocument; принуждение остаётся в guard-ах.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "authentication"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Что этот обработчик возвращает для полезной нагрузки [5, 5]?\n\n```\n@MessagePattern({ cmd: \"sum\" })\nsum(data: number[]): number { return data.reduce((acc, x) => acc + x, 0); }\n```",
    "options": [
      "Массив [5, 5] без изменений",
      "Событие, рассылаемое каждому клиенту",
      "200 с пустым телом",
      "10, отправленное обратно клиенту, отправившему команду sum"
    ],
    "correctIndex": 3,
    "explanation": "Обработчики паттернов сообщений отвечают вызывающей стороне вычисленным значением; объектные паттерны совпадают по свойству cmd в сообщении.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Что этот интерсептор читает из контекста?\n\n```\nconst handler = context.getHandler();\nconst cls = context.getClass();\n```",
    "options": [
      "Классы DTO, используемые обработчиком",
      "Функцию метода контроллера и класс контроллера, которому он принадлежит",
      "Объекты запроса и ответа",
      "Токены провайдеров, зарегистрированные в модуле"
    ],
    "correctIndex": 1,
    "explanation": "getHandler()/getClass() выставляют рефлексивные цели для поиска метаданных, отличные от транспортных объектов, получаемых через switchToHttp().",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "interceptors"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Где этот фильтр применяется для каждого маршрута?\n\n```\n@Module({\n  providers: [{ provide: APP_FILTER, useClass: AllExceptionsFilter }],\n})\nexport class AppModule {}\n```",
    "options": [
      "Только в собственных контроллерах AppModule",
      "Как провайдер, доступный только для внедрения",
      "Глобально, потому что APP_FILTER регистрирует его как фильтр на всё приложение",
      "Только во время начальной загрузки, никогда во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Токен APP_FILTER привязывает класс как глобальный enhancer через регистрацию DI, в отличие от обычной записи провайдера.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Какие провайдеры OrdersService может внедрить из этой настройки?\n\n```\n@Module({ imports: [PaymentsModule], providers: [OrdersService] })\n// PaymentsModule exports: [PaymentsService]\n```",
    "options": [
      "PaymentsService, потому что он экспортируется импортированным модулем PaymentsModule",
      "Контроллеры модуля PaymentsModule",
      "Ничего, потому что imports загружают только маршруты",
      "Каждый провайдер, объявленный внутри PaymentsModule, экспортирован ли он или нет"
    ],
    "correctIndex": 0,
    "explanation": "Импортированные модули вносят в область внедрения потребителя ровно свои экспортированные провайдеры.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "dependency-injection"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Какой статус и тело этот POST возвращает по умолчанию?\n\n```\n@Post(\"cats\")\ncreate(@Body() dto: CreateCatDto) { return dto; }\n```",
    "options": [
      "400, если только каждое поле не является строкой",
      "200 OK с пустым телом",
      "201 Created с возвращённым DTO в качестве тела JSON",
      "204 No Content с отброшенным DTO"
    ],
    "correctIndex": 2,
    "explanation": "Nest по умолчанию даёт POST-обработчикам 201 и сериализует возвращаемое значение (если @HttpCode/@Res это поведение не меняют).",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Какое значение эта фабрика внедряет пользователям токена TOKEN?\n\n```\n{ provide: TOKEN, useFactory: () => ({ url: \"db://local\" }), inject: [] }\n```",
    "options": [
      "Класс TOKEN, инстанцированный без аргументов",
      "Свежий объект { url: \"db://local\" }, построенный вызовом фабрики",
      "Сама строка \"TOKEN\"",
      "undefined, потому что useFactory нужен класс"
    ],
    "correctIndex": 1,
    "explanation": "Возвращаемое значение useFactory становится экземпляром провайдера; токены зависимостей из inject передаются как аргументы.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Что внедряется здесь в repo?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@Inject(\"CAT_REPO\") private repo: CatRepository) {}\n}\n```",
    "options": [
      "Класс модуля CatsModule",
      "Любой класс, чьё имя содержит CAT_REPO",
      "Новый CatRepository, созданный через new в обход контейнера",
      "Провайдер, зарегистрированный под токеном \"CAT_REPO\" в модуле"
    ],
    "correctIndex": 3,
    "explanation": "@Inject(token) разрешает по токену — так потребляются пользовательские/строковые/символьные провайдеры.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Что этот метод сервиса возвращает для цены price 100?\n\n```\n@Injectable()\nexport class PricingService {\n  withDiscount(price: number) { return price * 0.9; }\n}\n```",
    "options": [
      "Строку \"90.0\"",
      "90",
      "100, потому что сервисы не могут преобразовывать значения",
      "Promise<90>, который никогда не разрешится"
    ],
    "correctIndex": 1,
    "explanation": "Метод синхронно умножает и возвращает число 90.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Что эта строка делает до listen?\n\n```\nconst app = await NestFactory.create(AppModule);\napp.enableCors();\nawait app.listen(3000);\n```",
    "options": [
      "Она только компилирует типы CORS во время сборки",
      "Она запускает микросервис с транспортом CORS",
      "Она регистрирует глобальный пайп как побочный эффект",
      "Включает обработку CORS на HTTP-адаптере, затем начинает слушать порт 3000"
    ],
    "correctIndex": 3,
    "explanation": "enableCors настраивает заголовки/промежуточное ПО CORS на адаптере до того, как сервер начнёт принимать запросы.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Что выполняется, когда это приложение закрывается через app.close() в коде/тестах?\n\n```\nclass DbService implements OnModuleDestroy, OnApplicationShutdown {\n  onModuleDestroy() { console.log(\"destroy\"); }\n  onApplicationShutdown() { console.log(\"shutdown\"); }\n}\n```",
    "options": [
      "onModuleDestroy, затем onApplicationShutdown, по мере разрушения контекста",
      "Ни один хук, потому что close() пропускает жизненный цикл",
      "Оба хука в обратном алфавитном порядке",
      "Только onApplicationShutdown, один раз на файл"
    ],
    "correctIndex": 0,
    "explanation": "Закрытие запускает последовательность завершения в порядке жизненного цикла, позволяя провайдерам детерминированно освобождать ресурсы.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "bootstrapping"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Какие запросы логируются через это промежуточное ПО?\n\n```\nconsumer.apply(LoggerMiddleware).forRoutes({ path: \"cats\", method: RequestMethod.GET });\n```",
    "options": [
      "Запросы, совпадающие с именем класса LoggerMiddleware",
      "Все методы на каждом контроллере",
      "Только GET-запросы на маршрут cats",
      "Только POST /cats, потому что логирование ориентировано на запись"
    ],
    "correctIndex": 2,
    "explanation": "forRoutes сужает применение до зарегистрированной в configure() комбинации путь+метод.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Что этот обработчик получает для GET /items/abc?\n\n```\n@Get(\":id\")\nfindOne(@Param(\"id\", ParseIntPipe) id: number) { return id; }\n```",
    "options": [
      "NaN, переданный обработчику",
      "Строку \"abc\" без изменений",
      "0 как запасное целое",
      "400 Bad Request; обработчик никогда не выполняется"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe выбрасывает BadRequestException для нечислового входа до выполнения обработчика.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Кто достигает этого обработчика?\n\n```\n@UseGuards(JwtAuthGuard, RolesGuard)\n@Roles(\"admin\")\n@Get(\"stats\")\nstats() { return \"stats\"; }\n```",
    "options": [
      "Любой, кто проходит только RolesGuard, потому что порядок не важен",
      "Только аутентифицированные администраторы: JWT-guard аутентифицирует, а guard ролей проверяет метаданные",
      "Никто, потому что два guard-а нельзя сочетать",
      "Любой аутентифицированный пользователь, потому что JwtAuthGuard возвращает true"
    ],
    "correctIndex": 1,
    "explanation": "Guard-ы компонуются по порядку: аутентификация заполняет req.user, затем guard ролей сравнивает с ним метаданные Reflector.",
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
    "question": "Какое значение попадает в userId для GET /users/9 при действительном токене, чья полезная нагрузка sub равна 31?\n\n```\nconst CurrentUserId = createParamDecorator((_d, ctx) => ctx.switchToHttp().getRequest().user?.sub);\n@Get(\":id\")\nshow(@Param(\"id\") _id: string, @CurrentUserId() userId: number) { return userId; }\n```",
    "options": [
      "Весь объект пользователя",
      "\"9\" из параметра маршрута",
      "31 из полезной нагрузки токена аутентифицированного пользователя, сохранённой в req.user",
      "undefined, потому что sub нет в запросе"
    ],
    "correctIndex": 2,
    "explanation": "Декоратор читает req.user.sub, помещённый стратегией аутентификации, независимо от параметра маршрута :id.",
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
    "question": "Какой обработчик выполняется для GET /cats?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get(\":id\")\n  byId() { return \"byId\"; }\n  @Get()\n  all() { return \"all\"; }\n}\n```",
    "options": [
      "all(), потому что у GET /cats нет сегмента id, который мог бы совпасть с :id",
      "byId() с id undefined",
      "Оба обработчика выполняются, и ответы объединяются",
      "Ни один; Nest выбрасывает ошибку неоднозначного маршрута при запуске"
    ],
    "correctIndex": 0,
    "explanation": "Параметризованный маршрут требует сегмента, поэтому голый коллекционный маршрут совпадает с GET /cats.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Что этот обработчик возвращает для ?q=shoes&page=2?\n\n```\n@Get(\"search\")\nsearch(@Query() query: { q?: string; page?: string }) { return query.q; }\n```",
    "options": [
      "undefined, потому что @Query читает тело",
      "Число 2 из поля page",
      "\"shoes\"",
      "Полный объект запроса { q: \"shoes\", page: \"2\" }"
    ],
    "correctIndex": 2,
    "explanation": "@Query() без ключа возвращает всю разобранную карту запроса, а .q выбирает поисковый термин как строку.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Какая полезная нагрузка отклоняется этим DTO при глобальном ValidationPipe?\n\n```\nclass CreateUserDto {\n  @IsString() name: string;\n  @IsEmail() email: string;\n}\n// POST { \"name\": \"Ann\", \"email\": \"not-an-email\" }\n```",
    "options": [
      "Запрос терпит неудачу с 400, потому что email не проходит @IsEmail()",
      "ValidationPipe автоматически преобразует email через @Type",
      "Обработчик выполняется, и email приводится к действительному адресу",
      "Сохраняется только name, а email молча отбрасывается"
    ],
    "correctIndex": 0,
    "explanation": "class-validator проверяет каждое помеченное декоратором свойство; неудачный @IsEmail() даёт BadRequestException до обработчика.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "При whitelist: true что обработчик получает для { \"name\": \"Ann\", \"isAdmin\": true }, когда DTO объявляет только name?\n\n```\nclass Dto { @IsString() name: string; }\n```",
    "options": [
      "{ name: \"Ann\", isAdmin: true } без изменений",
      "Ошибку 400, потому что существуют неизвестные поля",
      "undefined, потому что полезная нагрузка полностью отбрасывается",
      "{ name: \"Ann\" } — isAdmin удалён до обработчика"
    ],
    "correctIndex": 3,
    "explanation": "whitelist убирает необъявленные свойства; чтобы вместо этого отклонять их, потребовался бы forbidNonWhitelisted: true.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Какой JSON этот эндпоинт возвращает при глобально применённом ClassSerializerInterceptor?\n\n```\n@Get(\"me\")\nme() {\n  const dto = new UserDto(); dto.name = \"Ann\"; dto.password = \"secret\"; return dto;\n}\n// @Exclude() on password, @Expose() on name\n```",
    "options": [
      "{\"name\":\"Ann\",\"password\":\"secret\"} как строка",
      "{ \"name\": \"Ann\" }",
      "Пустой объект, потому что DTO — экземпляр класса",
      "{ \"name\": \"Ann\", \"password\": \"secret\" }"
    ],
    "correctIndex": 1,
    "explanation": "Интерсептор сериализует через class-transformer, поэтому исключённые поля никогда не достигают провода, хотя и существуют на экземпляре.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Какой статус клиент получает, когда этот фильтр обрабатывает BadRequestException?\n\n```\n@Catch(BadRequestException)\nfilter() { const res = ...; res.status(400).json({ error: \"bad\" }); }\n```",
    "options": [
      "400 с телом { \"error\": \"bad\" }",
      "500, потому что BadRequestException обходит фильтры",
      "Тело 400 по умолчанию от Nest, потому что фильтры не могут его перекрыть",
      "200, потому что фильтры всегда успешны"
    ],
    "correctIndex": 0,
    "explanation": "Совпадающий фильтр полностью контролирует статус и тело для перехватываемых им исключений.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Что этот интерсептор добавляет в поток вокруг обработчика?\n\n```\nintercept(ctx, next) {\n  console.log(\"before\");\n  return next.handle().pipe(tap(() => console.log(\"after\")));\n}\n```",
    "options": [
      "Логи только во время инициализации модуля",
      "Блокирует выполнение обработчика",
      "Заменяет возвращаемое значение обработчика строками лога",
      "Логирует до запуска обработчика и после того, как он испускает значение"
    ],
    "correctIndex": 3,
    "explanation": "next.handle() вызывает остаток цепочки; код перед ним выполняется до обработчика, а tap наблюдает испускания после обработчика.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Какой токен разрешает этот репозиторий в CatsService?\n\n```\n@Module({ imports: [TypeOrmModule.forFeature([Cat])] })\n// constructor in CatsService:\nconstructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n```",
    "options": [
      "Токен DataSource корневого подключения",
      "Провайдер репозитория, зарегистрированный forFeature для сущности Cat",
      "Провайдер с именем CatService сам по себе",
      "Глобальный токен CACHE_MANAGER"
    ],
    "correctIndex": 1,
    "explanation": "forFeature регистрирует токен, разрешаемый @InjectRepository(Cat); DataSource корневого подключения — другое внедрение.",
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
    "question": "Что производит этот вызов querybuilder?\n\n```\nawait this.repo.createQueryBuilder(\"cat\")\n  .where(\"cat.active = :active\", { active: true })\n  .getMany();\n```",
    "options": [
      "Сырой HTTP-ответ со списком котов",
      "Один Cat или null",
      "Все сущности Cat, где active равно true, как массив",
      "Число совпадающих строк"
    ],
    "correctIndex": 2,
    "explanation": "getMany() выполняет построенный SELECT и разрешается в массив сущностей, совпадающих со связанным параметром.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Что этот вызов возвращает, когда ни один пользователь не совпадает?\n\n```\nconst user = await this.prisma.user.findUnique({ where: { id: 999 } });\n```",
    "options": [
      "null",
      "undefined, потому что Prisma никогда не возвращает null",
      "Пустой объект {}",
      "Автоматически выбрасываемый NotFoundException"
    ],
    "correctIndex": 0,
    "explanation": "findUnique разрешается в запись или в null при отсутствии; выбрасывание при отсутствующих записях требует явной обработки (или findUniqueOrThrow).",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Что этот метод сервиса делает с внедрённой моделью?\n\n```\nasync read(id: string) { return this.catModel.findById(id).lean().exec(); }\n```",
    "options": [
      "Создаёт новое подключение Mongoose",
      "Проверяет HTTP-запрос по CatSchema",
      "Извлекает один документ Cat по _id как обычный объект JavaScript",
      "Удаляет документ Cat с этим id"
    ],
    "correctIndex": 2,
    "explanation": "findById запрашивает коллекцию, lean() возвращает обычные объекты вместо документов Mongoose, а exec() запускает запрос.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Что происходит, когда этот метод репозитория ожидается (await)?\n\n```\nasync remove(id: number) { return this.repo.delete(id); }\n```",
    "options": [
      "Таблица удаляется",
      "Строка с этим первичным ключом удаляется, и возвращается DeleteResult со счётчиком затронутых строк",
      "Сущность мягко удаляется и по-прежнему возвращается find()",
      "Динамически регистрируется HTTP-маршрут DELETE"
    ],
    "correctIndex": 1,
    "explanation": "repo.delete(id) выдаёт DELETE по первичному ключу и разрешается в DeleteResult; мягкое удаление вместо этого использует softDelete().",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Каково финальное состояние, если второе выражение внутри этой транзакции терпит неудачу?\n\n```\nawait manager.transaction(async (m) => {\n  await m.insert(Payment, payment);\n  await m.insert(Order, orderWithBadFk);\n});\n```",
    "options": [
      "Payment фиксируется, order терпит неудачу независимо",
      "Только order повторяется автоматически",
      "Транзакция фиксирует payment и пишет предупреждение",
      "Ни одна вставка не персистит: payment откатывается вместе с order"
    ],
    "correctIndex": 3,
    "explanation": "Выбрасывание внутри колбэка прерывает и откатывает всю единицу работы, включая более раннюю вставку payment.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Что этот код обработчика делает на каждый запрос?\n\n```\nconst cached = await this.cache.get<number>(\"answer\");\nif (cached !== undefined) return cached;\nconst value = computeExpensive();\nawait this.cache.set(\"answer\", value, 60_000);\nreturn value;\n```",
    "options": [
      "Инвалидирует ключ answer после каждого запроса",
      "Кэширование по схеме «проверь и вычисли»: отдаёт сохранённое значение, иначе вычисляет, сохраняет на 60 с и возвращает его",
      "Форсирует вычисление на каждый запрос независимо от состояния кэша",
      "Регистрирует глобальный CacheInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "Ручное использование менеджера кэша реализует поведение «чтение с заполнением» (read-through) с аргументом TTL в миллисекундах здесь.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Что это возвращает, когда DATABASE_URL присутствует в окружении?\nthis.config.get<string>(\"DATABASE_URL\")",
    "options": [
      "DataSource TypeORM, построенный из URL",
      "undefined навсегда, потому что ConfigService читает только умолчания",
      "Весь объект process.env",
      "Строку DATABASE_URL из загруженных источников конфигурации"
    ],
    "correctIndex": 3,
    "explanation": "ConfigService.get(key) возвращает значение этого ключа по файлам env и фабрикам загрузки; объекты подключений модули строят из таких значений.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Какая строка пишет на уровне error?\n\n```\nprivate readonly logger = new Logger(UsersService.name);\nthis.logger.error(\"failed to save user\");\n```",
    "options": [
      "this.logger.error(\"failed to save user\")",
      "new Logger(UsersService.name), потому что конструктор логирует",
      "Объект результата Logger, напечатанный обработчиком",
      "Никакая; у Logger в Nest нет метода error"
    ],
    "correctIndex": 0,
    "explanation": "Logger выставляет методы log/warn/error/debug/verbose, соответствующие уровням; конструктор только привязывает контекст.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Что происходит при POST /login с неверным паролем через локальный guard?\n\n```\n@UseGuards(AuthGuard(\"local\"))\n@Post(\"login\")\nlogin(@Request() req) { return req.user; }\n```",
    "options": [
      "500, потому что Passport выбрасывает не-HTTP ошибку",
      "Обработчик выполняется и должен сам сравнивать пароли",
      "401 Unauthorized; обработчик никогда не выполняется, и req.user не установлен",
      "200 с req.user undefined"
    ],
    "correctIndex": 2,
    "explanation": "Неудачная локальная аутентификация коротко замыкается с 401 до контроллера, поэтому сравнение учётных данных остаётся внутри validate стратегии.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Какой пользователь может вызывать этот маршрут?\n\n```\n@UseGuards(RolesGuard)\n@Roles(\"editor\", \"admin\")\n@Patch(\"articles/:id\")\nupdate() { return \"ok\"; }\n```",
    "options": [
      "Неаутентифицированные пользователи с заголовком editor",
      "Любой аутентифицированный пользователь, потому что RolesGuard проверяет только вход",
      "Только администраторы, потому что побеждает последняя роль",
      "Аутентифицированный редактор или администратор (при совпадении метаданных ролей)"
    ],
    "correctIndex": 3,
    "explanation": "RolesGuard сравнивает req.user.roles со списком метаданных @Roles; редакторы и администраторы оба проходят, остальные получают 403.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Что делает эта рассылка?\n\n```\n@SubscribeMessage(\"announce\")\nhandleAnnounce(@MessageBody() msg: string) {\n  this.server.emit(\"announcement\", msg);\n}\n```",
    "options": [
      "Только отправитель получает своё сообщение обратно",
      "Каждый подключённый клиент получает событие announcement с msg",
      "Клиенты в других пространствах имён тоже его получают",
      "HTTP-ответ возвращается всем клиентам"
    ],
    "correctIndex": 1,
    "explanation": "this.server.emit адресует все сокеты пространства имён (по умолчанию); доставка по сокету вместо этого использовала бы client.emit.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Что это поле-резолвер возвращает для Cat с ownerId 7?\n\n```\n@ResolveField(() => User, { nullable: true })\nasync owner(@Parent() cat: Cat) { return this.users.findById(cat.ownerId); }\n```",
    "options": [
      "Список всех пользователей",
      "Текущего пользователя HTTP-запроса",
      "Пользователя User, разрешённого из cat.ownerId, или null при отсутствии (nullable: true)",
      "Сам объект Cat"
    ],
    "correctIndex": 2,
    "explanation": "@ResolveField определяет поле owner на типе Cat, получая родительского Cat и возвращая связанного с ним User.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Как часто это выполняется?\n\n```\n@Cron(\"*/15 * * * * *\")\nreport() { this.sendReport(); }\n```",
    "options": [
      "Каждые 15 секунд",
      "Один раз в день в 15:00",
      "Каждые 15 минут",
      "На секунде 15 каждого часа"
    ],
    "correctIndex": 0,
    "explanation": "Шестипольное cron-выражение с */15 в поле секунд срабатывает каждые пятнадцать секунд.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "После этого вызова когда запускается суммировщик?\n\n```\nawait this.summaryQueue.add(\"daily\", { date: \"2026-12-10\" });\n```",
    "options": [
      "Немедленно внутри HTTP-запроса, вызвавшего add",
      "На следующем cron-тике модуля очереди",
      "Асинхронно, когда воркер очереди summary обрабатывает задачу daily",
      "Только после перезапуска приложения"
    ],
    "correctIndex": 2,
    "explanation": "queue.add только ставит в очередь; зарегистрированный процессор выполняет задачу в воркерном процессе/пуле потоков независимо от производителя.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Что этот мок заставляет возвращать UsersService.create?\n\n```\nconst repo = { save: jest.fn().mockResolvedValue({ id: 1, name: \"Ann\" }) };\n// injected into UsersService during compile()\nawait service.create({ name: \"Ann\" });\n```",
    "options": [
      "{ id: 1, name: \"Ann\" } от замокированного save, при условии что create делегирует repo.save",
      "undefined, потому что моки по умолчанию возвращают undefined",
      "Объект HTTP-ответа 201",
      "Ссылку на реальную строку базы данных"
    ],
    "correctIndex": 0,
    "explanation": "mockResolvedValue заставляет заглушённый save разрешаться в данную сущность, и сервис возвращает то, что произвёл его репозиторий.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "services"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Что это утверждение проверяет в теле ответа?\n\n```\nconst res = await request(app.getHttpServer()).get(\"/cats\").expect(200);\nexpect(Array.isArray(res.body)).toBe(true);\n```",
    "options": [
      "Что база данных не содержит котов",
      "Что маршрут зарегистрирован в OpenAPI",
      "Что CatsService был инстанцирован",
      "Что GET /cats возвращает JSON-массив"
    ],
    "correctIndex": 3,
    "explanation": "supertest захватывает разобранное тело, и ожидание Jest проверяет его форму сверх уже утверждённого статуса 200.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "После запуска этого что происходит при изменениях файлов?\n\n```\n// package.json start:dev -> nest start --watch\n```",
    "options": [
      "Выполняется только проверка типов TypeScript, без перезапуска",
      "Приложение пересобирается и перезапускается автоматически при изменении исходных файлов",
      "Приложение компилируется один раз и завершается при первом изменении",
      "Документация OpenAPI перегенерируется без перекомпиляции"
    ],
    "correctIndex": 1,
    "explanation": "--watch использует вотч-режим билдера, чтобы перекомпилировать и перезапускать приложение во время разработки.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "bootstrapping"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Где Swagger UI отдаётся после этой настройки?\n\n```\nconst document = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle(\"API\").build());\nSwaggerModule.setup(\"docs\", app, document);\n```",
    "options": [
      "На /docs на сервере приложения",
      "Только внутри сгенерированного файла openapi.json",
      "На отдельном порту сервера документации",
      "На /swagger-ui навсегда, независимо от первого аргумента"
    ],
    "correctIndex": 0,
    "explanation": "Первый аргумент setup — это путь монтирования для UI и эндпоинтов документа.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Что возвращает этот вызов клиента?\n\n```\nconst result$ = this.mathClient.send<number>(\"sum\", [1, 2, 3]);\n```",
    "options": [
      "Сам экземпляр ClientProxy",
      "Promise, который разрешается без какой-либо подписки",
      "void, потому что send работает без ожидания ответа",
      "Observable, который испускает ответ обработчика (6) при подписке или при преобразовании через lastValueFrom(result$)"
    ],
    "correctIndex": 3,
    "explanation": "ClientProxy.send оборачивает обмен запрос-ответ в Observable; emit предназначен для событий, а прокси-экземпляр — отправитель, а не результат.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Что этот код получает в RPC guard-е?\n\n```\nconst data = context.switchToRpc().getData();\n```",
    "options": [
      "Строку запроса HTTP",
      "Входящую полезную нагрузку сообщения от клиента микросервиса",
      "WebSocket-сокет клиента",
      "Функцию обработчика маршрута"
    ],
    "correctIndex": 1,
    "explanation": "switchToRpc выставляет RPC-специфичные акцессоры; getData() возвращает данные сообщения, отправленные обработчику.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "microservices"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Если зарегистрирован этот провайдер APP_FILTER, как ведут себя необработанные исключения без специфичного фильтра?\nproviders: [{ provide: APP_FILTER, useClass: AllExceptionsFilter }]",
    "options": [
      "Ловятся только исключения в контроллерах AppModule",
      "Nest выбрасывает их процессу как необработанные исключения",
      "Они обрабатываются AllExceptionsFilter на каждом маршруте, заменяя форму ответа Nest по умолчанию",
      "Они обходят все фильтры, потому что APP_FILTER — только провайдер"
    ],
    "correctIndex": 2,
    "explanation": "APP_FILTER привязывает фильтр глобально через DI, поэтому он участвует в обработке исключений на всех маршрутах.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  }
];
