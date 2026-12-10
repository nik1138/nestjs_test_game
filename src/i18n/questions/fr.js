// NestJS questions (fr), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Que déclare le décorateur @Module dans NestJS ?",
    "options": [
      "Les métadonnées décrivant les providers, controllers, imports et exports d'une classe",
      "Un gestionnaire de requête HTTP lié à une route GET",
      "Un wrapper de transaction de base de données autour d'une méthode de service",
      "Un middleware global appliqué à chaque route"
    ],
    "correctIndex": 0,
    "explanation": "Le décorateur @Module marque une classe comme un module et fournit les métadonnées qui indiquent à Nest quels controllers et providers lui appartiennent et ce qu'il importe ou exporte.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Quelle propriété du module rend un provider disponible aux modules qui l'importent ?",
    "options": [
      "controllers",
      "providers",
      "exports",
      "imports"
    ],
    "correctIndex": 2,
    "explanation": "Seuls les providers répertoriés dans exports, y compris les modules réexportés, peuvent être injectés par les consommateurs qui importent le module.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Que fait le décorateur @Global sur un module NestJS ?",
    "options": [
      "Il rend chaque provider public pour les autres packages",
      "Il enregistre le module une seule fois afin qu'il soit disponible dans toute l'application sans imports répétés",
      "Il exécute le module dans un processus séparé",
      "Il convertit le module en middleware"
    ],
    "correctIndex": 1,
    "explanation": "Un module décoré avec @Global est enregistré une seule fois, et ses providers exportés peuvent être injectés partout sans l'importer à nouveau.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Quel est le rôle principal d'un controller dans NestJS ?",
    "options": [
      "Il stocke les valeurs de configuration de l'application",
      "Il définit les migrations du schéma de base de données",
      "Il implémente exclusivement toutes les règles métier",
      "Il reçoit des requêtes HTTP spécifiques et renvoie des réponses au client"
    ],
    "correctIndex": 3,
    "explanation": "Les controllers gèrent les requêtes entrantes et renvoient des réponses, tout en déléguant le travail métier aux providers.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Quel décorateur associe une méthode de controller à une route HTTP GET ?",
    "options": [
      "@Post()",
      "@Get()",
      "@Put()",
      "@Body()"
    ],
    "correctIndex": 1,
    "explanation": "Le décorateur de méthode HTTP @Get() enregistre le gestionnaire pour les requêtes GET sur le chemin de route construit à partir des métadonnées du controller et de la méthode.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un provider dans NestJS ?",
    "options": [
      "Une classe ou une valeur pouvant être injectée comme dépendance via le conteneur IoC",
      "Une fonction qui termine la chaîne de requêtes",
      "Un décorateur qui extrait les en-têtes de la requête",
      "Une commande CLI qui génère un projet"
    ],
    "correctIndex": 0,
    "explanation": "Les providers sont des classes ou des valeurs enregistrées dans un module que Nest peut instancier et injecter dans d'autres composants.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Comment Nest résout-il une dépendance de service dans un controller ?",
    "options": [
      "En lisant automatiquement les variables d'environnement",
      "En important le fichier du service dans le fichier du controller",
      "En appelant directement le constructeur du service dans le gestionnaire",
      "En associant le type du paramètre du constructeur aux providers enregistrés dans le module"
    ],
    "correctIndex": 3,
    "explanation": "Nest inspecte les types des paramètres du constructeur et les résout à partir du registre des providers du module, ce qui est au cœur de l'injection de dépendances.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Où se trouve généralement la logique métier dans une application NestJS ?",
    "options": [
      "Dans le fichier d'amorçage",
      "Uniquement dans le middleware global",
      "Dans une classe de service annotée avec @Injectable",
      "Dans les métadonnées du décorateur de module"
    ],
    "correctIndex": 2,
    "explanation": "Les services annotés avec @Injectable contiennent la logique métier réutilisable et sont injectés dans les controllers ou d'autres providers.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Quelle fonction factory crée une instance d'application Nest dans main.ts ?",
    "options": [
      "createServer()",
      "NestFactory.create()",
      "NestFactory.listen()",
      "bootstrap()"
    ],
    "correctIndex": 1,
    "explanation": "NestFactory.create() prend le module racine et un adaptateur optionnel et renvoie une INestApplication capable d'écouter les requêtes.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Quel hook du cycle de vie s'exécute après l'initialisation d'un module et la disponibilité de ses providers ?",
    "options": [
      "onModuleInit",
      "onApplicationShutdown",
      "beforeApplicationShutdown",
      "onModuleDestroy"
    ],
    "correctIndex": 0,
    "explanation": "onModuleInit est appelé une fois après l'initialisation du module hôte et de ses dépendances importées.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "À quel moment du pipeline de requête le middleware s'exécute-t-il ?",
    "options": [
      "Après l'envoi de la réponse par le gestionnaire de route",
      "Uniquement lorsqu'une exception est levée",
      "Avant les guards, interceptors, pipes et gestionnaires de route",
      "Uniquement pendant l'amorçage de l'application"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware s'exécute avant le reste du pipeline de requête et peut appeler next() pour passer le contrôle ou terminer lui-même la réponse.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Quelle est l'utilisation principale d'un pipe dans NestJS ?",
    "options": [
      "Enregistrer des modules globaux",
      "Émettre des événements WebSocket",
      "Mesurer uniquement la durée des requêtes",
      "Transformer ou valider les données entrantes avant qu'elles n'atteignent un gestionnaire"
    ],
    "correctIndex": 3,
    "explanation": "Les pipes implémentent PipeTransform et s'exécutent sur les arguments de route pour valider ou convertir les valeurs avant l'invocation du gestionnaire.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Que décide un guard ?",
    "options": [
      "Si une réponse doit être sérialisée",
      "Si une requête est autorisée à atteindre le gestionnaire de route",
      "Quel pilote de base de données est chargé",
      "Si un module est global"
    ],
    "correctIndex": 1,
    "explanation": "Les guards implémentent CanActivate et renvoient un booléen qui détermine si la requête peut se poursuivre jusqu'au gestionnaire.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Quel est l'objectif d'un décorateur de paramètre personnalisé dans NestJS ?",
    "options": [
      "Extraire une valeur spécifique de la requête et l'injecter dans un paramètre du gestionnaire",
      "Ajouter une nouvelle méthode HTTP au routeur",
      "Déclarer automatiquement un nouveau token de provider",
      "Remplacer l'adaptateur Express"
    ],
    "correctIndex": 0,
    "explanation": "createParamDecorator construit des décorateurs qui lisent depuis ExecutionContext et fournissent une valeur pour un paramètre du gestionnaire.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Quel décorateur injecte l'objet requête sous-jacent de la plateforme dans un gestionnaire ?",
    "options": [
      "@Body()",
      "@Query()",
      "@Req()",
      "@Headers()"
    ],
    "correctIndex": 2,
    "explanation": "Le décorateur de paramètre @Req() donne un accès direct à l'objet requête spécifique à la plateforme.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "À quoi sert le plus couramment un DTO dans les controllers NestJS ?",
    "options": [
      "Démarrer le serveur HTTP",
      "Enregistrer le middleware globalement",
      "Définir la forme et les règles de validation des données du corps de la requête",
      "Générer des migrations de base de données"
    ],
    "correctIndex": 2,
    "explanation": "Les objets de transfert de données décrivent la structure de la charge utile et, avec les décorateurs de class-validator, définissent les règles de validation des données entrantes.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Quel pipe intégré valide les objets par rapport aux décorateurs class-validator ?",
    "options": [
      "ValidationPipe",
      "ParseIntPipe",
      "DefaultValuePipe",
      "HttpExceptionPipe"
    ],
    "correctIndex": 0,
    "explanation": "ValidationPipe utilise class-validator et class-transformer pour vérifier les instances de DTO et lever une BadRequestException en cas d'échec.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Quel interceptor applique les métadonnées d'exclusion de class-transformer lors de la sérialisation des réponses ?",
    "options": [
      "CacheInterceptor",
      "ClassSerializerInterceptor",
      "LoggingInterceptor",
      "TimeoutInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor convertit les résultats du gestionnaire avec class-transformer afin que des décorateurs tels que @Exclude affectent la réponse.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Que fournit un filtre d'exceptions ?",
    "options": [
      "Un moyen de déclarer des routes",
      "Un conteneur d'injection de dépendances",
      "Un parseur du corps de la requête",
      "Le contrôle de la réponse envoyée lorsqu'une exception est levée"
    ],
    "correctIndex": 3,
    "explanation": "Les filtres d'exceptions interceptent les exceptions dans le cycle de vie de la requête et peuvent personnaliser le code de statut et le corps renvoyés au client.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Quelle méthode de NestInterceptor peut transformer la valeur renvoyée par un gestionnaire ?",
    "options": [
      "handle()",
      "intercept()",
      "tap() sur l'Observable renvoyé par next.handle()",
      "catch()"
    ],
    "correctIndex": 2,
    "explanation": "Les interceptors reçoivent un Observable de next.handle() et peuvent utiliser des opérateurs RxJS tels que tap ou map pour observer ou modifier le résultat.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Quel type de module configure une connexion à une base de données dans une application NestJS typique ?",
    "options": [
      "Un module de base de données tel que TypeOrmModule.forRoot",
      "RouterModule.forRoot",
      "CacheModule.register",
      "ConfigModule.forRoot"
    ],
    "correctIndex": 0,
    "explanation": "Les intégrations de bases de données fournissent un module racine qui enregistre la connexion et des modules fonctionnels qui enregistrent les repositories ou les modèles.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Quel décorateur injecte un repository TypeORM dans un service ?",
    "options": [
      "@Repository()",
      "@InjectRepository()",
      "@Entity()",
      "@InjectModel()"
    ],
    "correctIndex": 1,
    "explanation": "@InjectRepository() résout le provider de repository enregistré par TypeOrmModule.forFeature.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Comment Prisma est-il généralement exposé au reste d'une application NestJS ?",
    "options": [
      "Via un filtre d'exceptions global",
      "Via une gateway WebSocket",
      "Via une chaîne de middlewares",
      "Via un PrismaService qui étend PrismaClient et est fourni par un module"
    ],
    "correctIndex": 3,
    "explanation": "Un PrismaService encapsule PrismaClient, gère son cycle de connexion et est enregistré comme provider pour être injecté ailleurs.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Quel décorateur injecte un modèle Mongoose dans un provider ?",
    "options": [
      "@InjectRepository()",
      "@InjectConnection() uniquement",
      "@InjectModel()",
      "@Model()"
    ],
    "correctIndex": 2,
    "explanation": "@InjectModel() injecte le provider de modèle créé par MongooseModule.forFeature pour un schéma donné.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Qu'abstrait le pattern repository dans l'accès aux données NestJS ?",
    "options": [
      "Les détails de l'interrogation et de la persistance des entités du domaine",
      "La configuration du routage HTTP",
      "La chaîne des filtres d'exceptions",
      "La séquence d'amorçage de l'application"
    ],
    "correctIndex": 0,
    "explanation": "Les repositories présentent une API de type collection pour les entités afin que les services ne dépendent pas directement d'une API de base de données spécifique.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "database"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Pourquoi utilise-t-on une transaction de base de données ?",
    "options": [
      "Pour mettre en cache les résultats de requêtes en mémoire",
      "Pour traiter plusieurs opérations comme une seule unité de travail atomique",
      "Pour générer la documentation de l'API",
      "Pour raccourcir les chemins de route"
    ],
    "correctIndex": 1,
    "explanation": "Les transactions maintiennent plusieurs écritures de manière atomique afin que soit toutes les opérations soient validées ensemble, soit l'unité entière soit annulée.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Quel token est couramment injecté pour interagir avec le gestionnaire de cache ?",
    "options": [
      "CACHE_TOKEN",
      "CACHE_KEY",
      "CACHE_MANAGER",
      "CACHE_STORE"
    ],
    "correctIndex": 2,
    "explanation": "CacheModule enregistre le cache sous le token d'injection CACHE_MANAGER utilisé avec @Inject.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Quel module charge les fichiers d'environnement et expose les valeurs de configuration dans NestJS ?",
    "options": [
      "HttpModule",
      "RouterModule",
      "ScheduleModule",
      "ConfigModule"
    ],
    "correctIndex": 3,
    "explanation": "ConfigModule charge des sources de configuration telles que les fichiers .env, et ConfigService lit les valeurs à partir de celles-ci.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Quel est le logger par défaut utilisé par les applications Nest ?",
    "options": [
      "La classe Logger intégrée",
      "Uniquement console.log",
      "Une instance Winston configurée automatiquement",
      "Un logger personnalisé qui doit toujours être fourni"
    ],
    "correctIndex": 0,
    "explanation": "Nest utilise sa propre classe Logger par défaut et permet de configurer des loggers personnalisés pendant l'amorçage.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Dans une application NestJS basée sur Passport, où la validation d'un utilisateur à partir d'un token est-elle généralement implémentée ?",
    "options": [
      "Dans le fichier d'amorçage main.ts",
      "Dans la méthode validate d'une stratégie Passport",
      "Dans un pipe global",
      "Dans le constructeur du module"
    ],
    "correctIndex": 1,
    "explanation": "Les stratégies Passport appellent validate avec les identifiants ou la charge utile extraits, et l'utilisateur renvoyé est attaché à la requête.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Qu'inspecte généralement un guard de rôles pour décider de l'accès ?",
    "options": [
      "Le code de statut de la réponse",
      "Le nombre de providers enregistrés",
      "Les métadonnées attachées par un décorateur personnalisé via Reflector",
      "La chaîne de connexion à la base de données"
    ],
    "correctIndex": 2,
    "explanation": "Un guard de rôles lit les métadonnées définies par un décorateur avec Reflector et les compare aux rôles de l'utilisateur actuel.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Quel décorateur marque une méthode comme gestionnaire de message WebSocket dans une gateway ?",
    "options": [
      "@Get()",
      "@Post()",
      "@Injectable()",
      "@SubscribeMessage()"
    ],
    "correctIndex": 3,
    "explanation": "@SubscribeMessage() lie une méthode de gateway à un motif de message entrant provenant des clients connectés.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Dans les applications GraphQL NestJS en approche code-first, qu'est-ce qui génère le schéma ?",
    "options": [
      "Les décorateurs et les métadonnées de types TypeScript",
      "Uniquement un fichier .graphql écrit à la main",
      "La CLI qui lit les routes des controllers",
      "Le module Swagger"
    ],
    "correctIndex": 0,
    "explanation": "Le développement code-first déduit le SDL des décorateurs et des métadonnées de types émises au démarrage de l'application.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "decorators"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Quel décorateur enregistre une tâche à exécuter selon un planning cron ?",
    "options": [
      "@Interval()",
      "@Cron()",
      "@Timeout()",
      "@Queue()"
    ],
    "correctIndex": 1,
    "explanation": "@Cron() accepte une expression cron et planifie la méthode via le SchedulerRegistry.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Quelle bibliothèque est couramment utilisée avec NestJS pour créer des files de tâches en arrière-plan ?",
    "options": [
      "RxJS",
      "Passport",
      "Bull",
      "class-transformer"
    ],
    "correctIndex": 2,
    "explanation": "Bull fournit des files basées sur Redis que Nest encapsule avec BullModule pour produire et consommer des tâches.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Quel helper construit un conteneur d'injection de dépendances Nest pour les tests unitaires ?",
    "options": [
      "Test.createApplication()",
      "NestFactory.createTestingApp()",
      "createMockApp()",
      "Test.createTestingModule()"
    ],
    "correctIndex": 3,
    "explanation": "Test.createTestingModule() renvoie un TestingModuleBuilder qui compile un conteneur avec les providers à tester.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Quelle bibliothèque est généralement associée à Nest pour les tests HTTP de bout en bout ?",
    "options": [
      "supertest",
      "jest-dom",
      "sinon",
      "chai-http"
    ],
    "correctIndex": 0,
    "explanation": "supertest envoie de vraies requêtes HTTP à l'instance d'application Nest renvoyée par app.getHttpServer().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Quelle commande CLI génère une ressource avec les fichiers de module, controller, service et DTO ?",
    "options": [
      "nest new resource",
      "nest generate resource",
      "nest build resource",
      "nest start resource"
    ],
    "correctIndex": 1,
    "explanation": "nest generate resource génère les fichiers d'une ressource et peut également créer des routes CRUD avec le flag --crud.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Quel module crée la documentation OpenAPI à partir des métadonnées de routes Nest ?",
    "options": [
      "ConfigModule",
      "HttpModule",
      "SwaggerModule",
      "DocModule"
    ],
    "correctIndex": 2,
    "explanation": "SwaggerModule.createDocument construit un document OpenAPI et SwaggerModule.setup sert l'interface de documentation.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Quel décorateur marque un gestionnaire qui répond à un motif de message dans un microservice ?",
    "options": [
      "@Get()",
      "@EventPattern() uniquement pour les événements",
      "@Controller()",
      "@MessagePattern()"
    ],
    "correctIndex": 3,
    "explanation": "@MessagePattern() enregistre un gestionnaire de message requête-réponse, tandis que @EventPattern() gère les événements sans réponse.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Que fournit ExecutionContext aux guards et aux interceptors ?",
    "options": [
      "Uniquement l'objet réponse",
      "Une API unifiée pour accéder au contexte d'exécution actuel, comme la requête HTTP",
      "Un pool de connexions à la base de données",
      "Les métadonnées du module compilé"
    ],
    "correctIndex": 1,
    "explanation": "ExecutionContext abstrait le transport afin que les enhancers puissent inspecter le gestionnaire, la classe et la requête spécifique à la plateforme.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Comment enregistrer un filtre d'exceptions pour toute l'application ?",
    "options": [
      "app.useGlobalFilters(new MyFilter())",
      "app.useGlobalPipes(new MyFilter())",
      "app.enableCors(new MyFilter())",
      "app.setGlobalPrefix(new MyFilter())"
    ],
    "correctIndex": 0,
    "explanation": "useGlobalFilters sur l'instance d'application applique un filtre à chaque route de controller enregistrée.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Le même module peut-il être importé par plusieurs autres modules ?",
    "options": [
      "Non, Nest permet d'importer un module une seule fois",
      "Uniquement s'il est décoré avec @Injectable",
      "Oui, et Nest réutilise la même instance du module",
      "Uniquement lorsqu'il n'exporte rien"
    ],
    "correctIndex": 2,
    "explanation": "Nest enregistre un module une fois dans le conteneur et réutilise cette instance partout où il est importé.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Pour @Controller(\"cats\") avec une méthode décorée @Get(\":id\"), quel chemin est géré ?",
    "options": [
      "/id",
      "/cats",
      "/cats/id",
      "/cats/:id"
    ],
    "correctIndex": 3,
    "explanation": "Nest concatène le préfixe de chemin du controller avec le chemin de la méthode, en conservant le token de paramètre de route dans le chemin final.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Quelle syntaxe de provider crée une valeur à l'aide d'une fonction factory ?",
    "options": [
      "{ provide: TOKEN, useFactory: () => value }",
      "{ provide: TOKEN, useClass: value }",
      "{ TOKEN: value }",
      "useFactory(TOKEN)"
    ],
    "correctIndex": 0,
    "explanation": "Un provider factory utilise useFactory pour calculer la valeur injectée et peut répertorier ses propres dépendances dans inject.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Quel décorateur injecte un provider enregistré sous un token personnalisé ?",
    "options": [
      "@Injectable()",
      "@Inject(TOKEN)",
      "@Token(TOKEN)",
      "@Provide(TOKEN)"
    ],
    "correctIndex": 1,
    "explanation": "@Inject(TOKEN) indique à Nest quel token de provider personnalisé utiliser pour ce paramètre du constructeur.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Que fait ParseIntPipe lorsqu'il reçoit un paramètre de chemin non numérique ?",
    "options": [
      "Il renvoie 0",
      "Il renvoie undefined",
      "Il passe NaN au gestionnaire",
      "Il lève une BadRequestException"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe lève une BadRequestException lorsque la valeur ne peut pas être convertie en entier.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Quelle interface une classe doit-elle implémenter pour être utilisée comme guard ?",
    "options": [
      "NestInterceptor",
      "PipeTransform",
      "CanActivate",
      "OnModuleInit"
    ],
    "correctIndex": 2,
    "explanation": "Les guards implémentent CanActivate, ou son équivalent asynchrone via un retour Promise ou Observable.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Quel argument un middleware fonctionnel reçoit-il immédiatement après l'objet requête ?",
    "options": [
      "response",
      "next",
      "context",
      "metadata"
    ],
    "correctIndex": 0,
    "explanation": "Le middleware fonctionnel suit la signature (req, res, next) familière d'Express.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Quel hook s'exécute avant onModuleDestroy pendant l'arrêt de l'application ?",
    "options": [
      "onModuleInit",
      "beforeApplicationShutdown",
      "onApplicationBootstrap",
      "afterInit"
    ],
    "correctIndex": 1,
    "explanation": "Nest appelle beforeApplicationShutdown, puis onModuleDestroy, et enfin onApplicationShutdown afin que le nettoyage s'effectue dans l'ordre.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Que ce code enregistre-t-il ?\n@Module({\n  controllers: [AppController],\n  providers: [AppService]\n})\nexport class AppModule {}",
    "options": [
      "Uniquement le controller, car les providers sont enregistrés automatiquement",
      "Une chaîne de middleware globale",
      "Un module contenant un controller et un provider",
      "Un document OpenAPI"
    ],
    "correctIndex": 2,
    "explanation": "Les métadonnées du module déclarent AppController et AppService comme membres du module, rendant le service injectable à cet endroit.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "controllers"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Quelle requête HTTP findOne gère-t-il ?\n@Controller(\"cats\")\nexport class CatsController {\n  @Get(\":id\")\n  findOne() { return \"one\"; }\n}",
    "options": [
      "GET /cats",
      "GET /:id",
      "POST /cats/:id",
      "GET /cats/:id"
    ],
    "correctIndex": 3,
    "explanation": "Nest combine le préfixe du controller avec le chemin de la méthode, donc GET /cats/:id atteint findOne.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Que se passe-t-il pour GET /files/any/path ?\n@Controller(\"files\")\nexport class FilesController {\n  @Get(\"*\")\n  wildcard() { return \"fallback\"; }\n}",
    "options": [
      "La route wildcard renvoie fallback",
      "Un 404 est renvoyé car * est invalide",
      "La route ne correspond qu'à /files",
      "Une BadRequestException est levée"
    ],
    "correctIndex": 0,
    "explanation": "Un chemin wildcard correspond à tous les segments restants sous le préfixe du controller, donc le gestionnaire renvoie fallback.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Que les autres providers de ce module peuvent-ils injecter ?\n@Module({\n  providers: [{ provide: \"CONFIG\", useValue: { debug: true } }]\n})\nexport class AppModule {}",
    "options": [
      "Une classe nommée CONFIG",
      "La valeur objet via @Inject(\"CONFIG\")",
      "Le littéral de chaîne CONFIG",
      "Rien, car useValue est invalide"
    ],
    "correctIndex": 1,
    "explanation": "Un provider de valeur est enregistré sous le token CONFIG, et @Inject(\"CONFIG\") résout cet objet exact.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Que doit-il y avoir pour que ce service puisse être construit ?\n@Injectable()\nexport class CatsService {\n  constructor(private readonly repo: CatRepository) {}\n}",
    "options": [
      "CatRepository doit être une variable globale",
      "Le constructeur doit être supprimé",
      "Il doit implémenter OnModuleInit",
      "CatRepository doit être enregistré comme provider dans le module"
    ],
    "correctIndex": 3,
    "explanation": "Nest ne peut satisfaire un paramètre de constructeur typé que si un provider correspondant est enregistré et visible dans le module.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Que reçoit un controller lorsqu'il appelle add(2, 3) sur un CalcService injecté ?\n@Injectable()\nexport class CalcService {\n  add(a: number, b: number) { return a + b; }\n}",
    "options": [
      "undefined",
      "La chaîne 23",
      "Le nombre 5",
      "Une Promise qui ne se résout jamais"
    ],
    "correctIndex": 2,
    "explanation": "La méthode additionne ses deux arguments numériques de manière synchrone et renvoie 5.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Quel est l'effet de ce code d'amorçage ?\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  await app.listen(3000);\n}\nbootstrap();",
    "options": [
      "Il crée une application Nest à partir de AppModule et commence à écouter sur le port 3000",
      "Il compile uniquement les modules",
      "Il démarre un microservice TCP sur le port 3000",
      "Il enregistre un filtre d'exceptions global"
    ],
    "correctIndex": 0,
    "explanation": "NestFactory.create construit le conteneur d'application et app.listen démarre le serveur HTTP sur le port donné.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Quand ready est-il journalisé par ce service ?\n@Injectable()\nexport class CacheService implements OnModuleInit {\n  onModuleInit() { console.log(\"ready\"); }\n}",
    "options": [
      "À chaque requête",
      "Une fois après l'initialisation du module hôte et de ses dépendances",
      "Uniquement lorsqu'une exception survient",
      "À la sortie du processus"
    ],
    "correctIndex": 1,
    "explanation": "onModuleInit s'exécute une seule fois après la configuration du module et de ses dépendances importées.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "services"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce middleware est appliqué à une route ?\nexport function logger(req: Request, res: Response, next: NextFunction) {\n  console.log(req.method);\n  next();\n}",
    "options": [
      "La requête est terminée immédiatement",
      "Le statut de la réponse devient 404",
      "La méthode HTTP est journalisée et la requête se poursuit",
      "Le corps de la requête est validé"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware journalise la méthode et appelle next, ce qui transmet le contrôle à l'étape suivante du pipeline.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Que renvoie GET /items/42 ?\n@Get(\":id\")\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\n  return typeof id;\n}",
    "options": [
      "NaN",
      "42",
      "undefined",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe convertit le paramètre de chemin en nombre, donc typeof id vaut la chaîne number.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "request-objects"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Que se passe-t-il pour les requêtes protégées par ce guard ?\n@Injectable()\nexport class AuthGuard implements CanActivate {\n  canActivate() { return false; }\n}",
    "options": [
      "Elles sont rejetées avec une réponse 403 Forbidden",
      "Elles atteignent le gestionnaire avec des données undefined",
      "Elles sont redirigées automatiquement vers /login",
      "Elles provoquent une erreur 500"
    ],
    "correctIndex": 0,
    "explanation": "Renvoyer false depuis canActivate refuse l'accès et Nest répond avec 403 Forbidden.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Que fournit @User() à un gestionnaire ?\nexport const User = createParamDecorator(\n  (_data: unknown, ctx: ExecutionContext) => {\n    const req = ctx.switchToHttp().getRequest();\n    return req.user;\n  }\n);",
    "options": [
      "L'objet réponse",
      "L'utilisateur attaché à la requête",
      "L'instance du module actuel",
      "Un nouveau token JWT"
    ],
    "correctIndex": 1,
    "explanation": "Le décorateur personnalisé lit la requête depuis ExecutionContext et injecte sa propriété user.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Que renvoie read pour une requête avec Host: example.com ?\n@Get(\"headers\")\nread(@Headers(\"host\") host: string) {\n  return host;\n}",
    "options": [
      "L'objet requête complet",
      "Une carte JSON de tous les en-têtes",
      "undefined",
      "example.com"
    ],
    "correctIndex": 3,
    "explanation": "Passer un nom à @Headers extrait la valeur de cet en-tête unique, ici la chaîne host.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "routing"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Avec un ValidationPipe global actif, que se passe-t-il lorsque email est invalide ?\nexport class CreateUserDto {\n  @IsEmail()\n  email: string;\n}",
    "options": [
      "La valeur est convertie silencieusement",
      "La propriété est toujours supprimée",
      "Une réponse 400 Bad Request est renvoyée",
      "Le gestionnaire s'exécute avec une chaîne vide"
    ],
    "correctIndex": 2,
    "explanation": "ValidationPipe lève une BadRequestException lorsqu'une propriété de DTO décorée échoue à la validation.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Que fait cette option de pipe ?\napp.useGlobalPipes(new ValidationPipe({ whitelist: true }));",
    "options": [
      "Supprime du DTO les propriétés sans décorateurs de validation",
      "Autorise toutes les propriétés inconnues",
      "Désactive entièrement class-validator",
      "Convertit toutes les valeurs en chaînes"
    ],
    "correctIndex": 0,
    "explanation": "Avec whitelist activé, ValidationPipe supprime les propriétés qui n'ont aucun décorateur de validation.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Avec ClassSerializerInterceptor activé, qu'est-ce qui est sérialisé ?\nexport class UserDto {\n  @Exclude()\n  password: string;\n  @Expose()\n  name: string;\n}",
    "options": [
      "password et name",
      "Uniquement name",
      "Uniquement password",
      "Un objet vide"
    ],
    "correctIndex": 1,
    "explanation": "@Exclude supprime password de la sortie sérialisée tandis que @Expose conserve name.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "decorators"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Quel code de statut Nest envoie-t-il par défaut ?\n@Get()\nfind() {\n  throw new NotFoundException(\"missing\");\n}",
    "options": [
      "200",
      "400",
      "404",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "NotFoundException correspond au HTTP 404 avec le message fourni comme corps de réponse par défaut.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Quel effet cet interceptor a-t-il sur la réponse ?\nexport class TimingInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(tap((v) => v));\n  }\n}",
    "options": [
      "Il bloque toutes les réponses",
      "Il change le statut en 201",
      "Il convertit la réponse en chaîne",
      "Il laisse la valeur de la réponse inchangée tout en l'observant"
    ],
    "correctIndex": 3,
    "explanation": "L'opérateur tap observe chaque valeur émise et la transmet sans la modifier.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "execution-context"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Que fait cette configuration de module ?\n@Module({\n  imports: [TypeOrmModule.forRoot({ type: \"sqlite\", database: \"db.sqlite\", autoLoadEntities: true })]\n})\nexport class AppModule {}",
    "options": [
      "Elle désactive la connexion à la base de données",
      "Elle enregistre une connexion TypeORM avec des entités chargées automatiquement",
      "Elle crée une API REST pour la base de données",
      "Elle active la mise en cache pour toutes les requêtes"
    ],
    "correctIndex": 1,
    "explanation": "forRoot enregistre la connexion TypeORM, et autoLoadEntities ajoute les entités référencées par les modules fonctionnels.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Quel enregistrement de provider est requis pour que ce constructeur se résolve ?\n@Injectable()\nexport class UserService {\n  constructor(@InjectRepository(User) private repo: Repository<User>) {}\n}",
    "options": [
      "TypeOrmModule.forFeature([User])",
      "CacheModule.register()",
      "ConfigModule.forRoot()",
      "MulterModule.register()"
    ],
    "correctIndex": 0,
    "explanation": "TypeOrmModule.forFeature enregistre le provider de repository User que @InjectRepository résout.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Que fait ce service au démarrage ?\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleInit {\n  async onModuleInit() { await this.$connect(); }\n}",
    "options": [
      "Il supprime la base de données",
      "Il insère des utilisateurs d'exemple",
      "Il ouvre la connexion du client Prisma",
      "Il génère un schéma GraphQL"
    ],
    "correctIndex": 2,
    "explanation": "onModuleInit appelle $connect afin que la connexion du client Prisma soit prête avant que l'application ne traite les requêtes.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Que le modèle injecté permet-il au service de faire ?\nconstructor(@InjectModel(Cat.name) private model: Model<Cat>) {}",
    "options": [
      "Envoyer des requêtes HTTP",
      "Lire des valeurs de configuration",
      "Journaliser des messages",
      "Interroger et persister des documents Cat dans MongoDB"
    ],
    "correctIndex": 3,
    "explanation": "Le modèle Mongoose injecté fournit des méthodes pour interroger, créer et mettre à jour les documents de la collection.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Quel est le type le plus probable de user ?\nconst user = await this.repo.findOne({ where: { id: 1 } });",
    "options": [
      "Une entité User ou null",
      "Une HttpException",
      "Uniquement une Promise",
      "Le nombre de lignes affectées"
    ],
    "correctIndex": 0,
    "explanation": "L'attente de findOne donne l'entité correspondante ou null lorsqu'aucune ligne n'est trouvée.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "database"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Que se passe-t-il si le deuxième save lève une exception ?\nawait this.dataSource.manager.transaction(async (manager) => {\n  await manager.save(a);\n  await manager.save(b);\n});",
    "options": [
      "Les deux sauvegardes restent validées",
      "La première sauvegarde est annulée avec la transaction",
      "Seul a est réessayé",
      "L'erreur est ignorée"
    ],
    "correctIndex": 1,
    "explanation": "Une erreur dans le callback de transaction interrompt l'unité de travail, donc les écritures précédentes sont annulées.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Que contient value lorsque la clé est absente ?\nconst value = await this.cacheManager.get(\"key\");",
    "options": [
      "Une chaîne vide",
      "0",
      "La clé elle-même",
      "undefined ou null selon le store"
    ],
    "correctIndex": 3,
    "explanation": "Un échec de cache ne renvoie aucune valeur, généralement undefined ou null selon le store configuré.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Où ConfigService lit-il généralement PORT ?\nconstructor(private config: ConfigService) {}\ngetPort() { return this.config.get<string>(\"PORT\"); }",
    "options": [
      "Uniquement à partir des flags de ligne de commande",
      "Uniquement à partir de valeurs codées en dur",
      "À partir des variables d'environnement chargées par ConfigModule",
      "À partir des en-têtes de réponse HTTP"
    ],
    "correctIndex": 2,
    "explanation": "ConfigService expose les variables d'environnement et les autres sources de configuration chargées par clé.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Qu'est-ce qui est inclus dans la sortie de journal par défaut ?\nprivate readonly logger = new Logger(CatsService.name);\nthis.logger.log(\"created\");",
    "options": [
      "Le nom de contexte CatsService et le message",
      "Uniquement la trace de pile",
      "Le corps de la requête",
      "Un dump JSON de tous les providers"
    ],
    "correctIndex": 0,
    "explanation": "Le Logger affiche l'horodatage, le niveau de journal, le contexte passé à son constructeur et le message.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Dans une stratégie JWT Passport, où l'objet renvoyé est-il placé ?\nasync validate(payload: any) {\n  return { userId: payload.sub, username: payload.username };\n}",
    "options": [
      "Dans les en-têtes de la réponse",
      "Sur la requête sous req.user",
      "Dans le cache global",
      "Dans la base de données"
    ],
    "correctIndex": 1,
    "explanation": "Passport assigne la valeur renvoyée par validate à la propriété user de la requête pour les guards et gestionnaires en aval.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Que signifie renvoyer true ici ?\nconst roles = this.reflector.get<string[]>(\"roles\", context.getHandler());\nif (!roles) return true;",
    "options": [
      "La route est supprimée",
      "La requête est journalisée",
      "L'accès est accordé lorsqu'aucune métadonnée de rôles n'est présente",
      "Une réponse 401 est envoyée"
    ],
    "correctIndex": 2,
    "explanation": "CanActivate renvoyant true autorise la requête, et ici les gestionnaires non protégés sont laissés passer.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "execution-context"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Que se passe-t-il lorsqu'un client émet chat avec hello ?\n@SubscribeMessage(\"chat\")\nhandleMessage(@MessageBody() data: string) {\n  return data;\n}",
    "options": [
      "Rien, l'événement est ignoré",
      "Une erreur 404 est levée",
      "Le message est stocké dans une base de données",
      "Le gestionnaire répond hello sur l'événement chat"
    ],
    "correctIndex": 3,
    "explanation": "La valeur renvoyée par un gestionnaire de gateway est renvoyée au client sur le même motif de message par défaut.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets",
      "decorators"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Que définit ce resolver ?\n@Resolver(() => Cat)\nexport class CatsResolver {\n  @Query(() => [Cat])\n  cats() { return []; }\n}",
    "options": [
      "Une requête GraphQL nommée cats qui renvoie une liste de Cat",
      "Un endpoint REST GET /cats",
      "Une gateway WebSocket",
      "Une migration de base de données"
    ],
    "correctIndex": 0,
    "explanation": "Dans GraphQL code-first, @Query déclare un champ de requête racine dont le type de retour est une liste de Cat.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "decorators"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "À quelle fréquence handleCron s'exécute-t-il ?\n@Cron(\"0 * * * *\")\nhandleCron() {\n  console.log(\"tick\");\n}",
    "options": [
      "Chaque seconde",
      "Au début de chaque heure",
      "Chaque minute",
      "Une fois par jour à minuit"
    ],
    "correctIndex": 1,
    "explanation": "L'expression 0 * * * * se déclenche à la minute zéro de chaque heure.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Que fait cet appel ?\nawait this.emailQueue.add(\"welcome\", { userId: 42 });",
    "options": [
      "Il envoie un e-mail immédiatement",
      "Il supprime une tâche de file",
      "Il ajoute une tâche welcome avec une charge utile pour qu'un worker la traite",
      "Il enregistre une nouvelle expression cron"
    ],
    "correctIndex": 2,
    "explanation": "Queue.add met en file une tâche nommée avec des données ; un processeur enregistré la gère de manière asynchrone.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Que renvoie module.get(CalcService) ?\nconst module = await Test.createTestingModule({ providers: [CalcService] }).compile();\nconst service = module.get(CalcService);",
    "options": [
      "Un builder TestingModule",
      "undefined tant que init n'est pas appelé",
      "Un serveur HTTP mocké",
      "Une instance de CalcService résolue depuis le conteneur de test"
    ],
    "correctIndex": 3,
    "explanation": "Après compilation, get résout l'instance du provider depuis le conteneur du module de test.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "dependency-injection"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Que fait ce test de bout en bout ?\nconst res = await request(app.getHttpServer())\n  .get(\"/cats\")\n  .expect(200);",
    "options": [
      "Envoie GET /cats au serveur HTTP Nest et vérifie un statut 200",
      "Démarre un écouteur de microservice",
      "Compile le code source TypeScript",
      "Enregistre un filtre global"
    ],
    "correctIndex": 0,
    "explanation": "supertest émet une vraie requête contre le serveur HTTP sous-jacent et expect vérifie le code de statut.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Quelle commande CLI a créé cette classe de module vide ?\n// nest g module users\n@Module({})\nexport class UsersModule {}",
    "options": [
      "nest g module users",
      "nest g service users",
      "nest build users",
      "nest start users"
    ],
    "correctIndex": 0,
    "explanation": "nest generate module crée une classe décorée avec @Module et l'enregistre dans le projet.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "modules"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Où la documentation générée est-elle servie ?\nconst document = SwaggerModule.createDocument(app, config);\nSwaggerModule.setup(\"api\", app, document);",
    "options": [
      "Sur /docs",
      "Sur /swagger",
      "Sur /api",
      "Sur /openapi.json"
    ],
    "correctIndex": 2,
    "explanation": "Le premier argument de setup est le chemin où l'interface Swagger et le document sont exposés.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Que fait ce gestionnaire de microservice ?\n@MessagePattern(\"sum\")\nsum(@Payload() data: number[]) {\n  return data.reduce((a, b) => a + b, 0);\n}",
    "options": [
      "Il gère GET /sum",
      "Il écoute sur un namespace WebSocket",
      "Il publie un événement à tous les clients",
      "Il répond au message sum avec le total de la charge utile"
    ],
    "correctIndex": 3,
    "explanation": "Un gestionnaire de motif de message reçoit la charge utile et sa valeur de retour est envoyée en réponse.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices",
      "decorators"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Que ce code obtient-il dans un guard HTTP ?\nconst http = context.switchToHttp();\nconst req = http.getRequest();",
    "options": [
      "Le repository de base de données",
      "L'objet requête HTTP sous-jacent",
      "Le conteneur de modules",
      "Le code de statut de la réponse"
    ],
    "correctIndex": 1,
    "explanation": "switchToHttp expose des helpers spécifiques à HTTP, et getRequest renvoie l'objet requête de la plateforme.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Quel est l'effet de cette ligne d'amorçage ?\napp.useGlobalFilters(new AllExceptionsFilter());",
    "options": [
      "Toutes les exceptions non gérées sont traitées par AllExceptionsFilter",
      "Toutes les routes requièrent une authentification",
      "Toutes les réponses sont mises en cache",
      "Tous les pipes sont désactivés"
    ],
    "correctIndex": 0,
    "explanation": "Un filtre global est appliqué à chaque route enregistrée dans l'application.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Quel est l'objectif de cette méthode forRoot ?\nstatic forRoot(options: Options): DynamicModule {\n  return { module: LibModule, providers: [{ provide: OPTIONS, useValue: options }], exports: [OPTIONS] };\n}",
    "options": [
      "Enregistrer un filtre d'exceptions global",
      "Amorcer le serveur HTTP",
      "Configurer et exporter un provider afin que les modules importateurs puissent injecter les options",
      "Générer les métadonnées OpenAPI"
    ],
    "correctIndex": 2,
    "explanation": "Un module dynamique construit des providers à partir des options de l'appelant et les exporte pour les consommateurs qui l'importent.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Que renvoie create pour un corps POST avec name Ana ?\n@Post()\ncreate(@Body() dto: CreateUserDto) {\n  return dto;\n}",
    "options": [
      "Un objet vide",
      "La chaîne Ana",
      "Une réponse 404",
      "L'objet corps de requête analysé"
    ],
    "correctIndex": 3,
    "explanation": "@Body() fournit le corps de requête analysé, que le gestionnaire renvoie directement.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "request-objects"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Que active transform: true ?\napp.useGlobalPipes(new ValidationPipe({ transform: true }));",
    "options": [
      "La validation est ignorée",
      "Les objets de requête bruts sont convertis en instances de classe DTO",
      "Toutes les routes deviennent POST",
      "Les exceptions sont converties en erreurs 500"
    ],
    "correctIndex": 1,
    "explanation": "Avec transform activé, class-transformer convertit les charges utiles brutes en instances de DTO avant la validation.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Quand AuthGuard s'exécute-t-il pour GET /me ?\n@UseGuards(AuthGuard)\n@Get(\"me\")\nme() { return \"ok\"; }",
    "options": [
      "Avant l'exécution du gestionnaire me",
      "Après l'envoi de la réponse",
      "Uniquement pendant l'initialisation du module",
      "Uniquement lorsqu'une exception est levée"
    ],
    "correctIndex": 0,
    "explanation": "Les guards s'exécutent après le middleware mais avant les interceptors, les pipes et le gestionnaire de route.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Que se passe-t-il pour une requête sans en-tête d'autorisation ?\nexport function auth(req: any, res: any, next: () => void) {\n  if (!req.headers.authorization) return res.status(401).send();\n  next();\n}",
    "options": [
      "Elle continue jusqu'au gestionnaire",
      "Elle est redirigée vers /login",
      "Elle reçoit une réponse 401 et n'atteint pas le gestionnaire",
      "Elle lève une erreur 500"
    ],
    "correctIndex": 2,
    "explanation": "Terminer la réponse avec 401 empêche l'appel de next, donc la requête n'atteint jamais le gestionnaire.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Que renvoie @CurrentUser(\"id\") ?\nexport const CurrentUser = createParamDecorator(\n  (data: string, ctx: ExecutionContext) => {\n    const req = ctx.switchToHttp().getRequest();\n    return data ? req.user[data] : req.user;\n  }\n);",
    "options": [
      "L'objet requête entier",
      "Le corps de la réponse",
      "Un nouvel enregistrement utilisateur",
      "La propriété id de req.user"
    ],
    "correctIndex": 3,
    "explanation": "Comme data vaut id, le décorateur indexe req.user avec cette clé et injecte la valeur id.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Pourquoi Nest n'envoie-t-il pas de valeur de retour de ce gestionnaire ?\n@Get(\"download\")\ndownload(@Res() res: Response) {\n  res.download(\"file.txt\");\n}",
    "options": [
      "Parce que @Res() confie le contrôle de la réponse au gestionnaire",
      "Parce que les gestionnaires GET ne renvoient jamais de valeur",
      "Parce que le fichier est absent",
      "Parce que res.download est asynchrone"
    ],
    "correctIndex": 0,
    "explanation": "Injecter @Res() sans passthrough met le gestionnaire aux commandes de la réponse, donc Nest n'envoie rien automatiquement.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Avec ValidationPipe activé, quelle charge utile passe la validation ?\nexport class CreateUserDto {\n  @IsEmail()\n  @IsNotEmpty()\n  email: string;\n}",
    "options": [
      "{ email: 123 }",
      "{ email: \"user@example.com\" }",
      "{ email: \"\" }",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "Seule une chaîne non vide avec un format d'e-mail valide satisfait les deux décorateurs.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Quand ce hook est-il appelé ?\nasync beforeApplicationShutdown(signal?: string) {\n  await this.db.close();\n}",
    "options": [
      "Lorsqu'un nouveau module est importé",
      "À chaque requête",
      "Immédiatement après l'amorçage",
      "Lorsque l'application reçoit un signal de terminaison et commence à s'arrêter"
    ],
    "correctIndex": 3,
    "explanation": "beforeApplicationShutdown s'exécute lorsque la terminaison est demandée, avant la destruction des modules.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Quelle URL atteint un gestionnaire déclaré avec @Get(\"x\") dans le controller cats ?\nconst app = await NestFactory.create(AppModule);\napp.setGlobalPrefix(\"api\");\napp.enableCors();\nawait app.listen(3000);",
    "options": [
      "http://localhost:3000/cats/x",
      "http://localhost:3000/api",
      "http://localhost:3000/api/cats/x",
      "http://localhost:3000/x"
    ],
    "correctIndex": 2,
    "explanation": "Le préfixe global est préfixé à chaque route, donc le chemin du controller devient /api/cats/x.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "routing"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Quelle option active les vérifications class-validator sur les corps de requête entrants dans Nest ?",
    "options": [
      "Appeler app.enableValidation() pendant l'amorçage",
      "Ajouter @Validate() à la classe controller",
      "Enregistrer ValidationPipe globalement ou sur une route avec new ValidationPipe()",
      "Définir validation: true dans les métadonnées @Module"
    ],
    "correctIndex": 2,
    "explanation": "ValidationPipe évalue les décorateurs class-validator sur les DTO lorsqu'un corps de requête est lié. Il peut être enregistré globalement avec useGlobalPipes ou limité avec @UsePipes.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Que fait ValidationPipe lorsque whitelist: true est configuré ?",
    "options": [
      "Il supprime du DTO les propriétés sans décorateurs de validation",
      "Il convertit toutes les valeurs du corps en chaînes",
      "Il rejette chaque requête ayant un corps",
      "Il renomme toutes les propriétés du DTO en minuscules"
    ],
    "correctIndex": 0,
    "explanation": "Avec whitelist activé, la validation supprime les propriétés qui ne sont pas décorées dans la classe DTO. Ajouter forbidNonWhitelisted fait que de telles propriétés provoquent une erreur au lieu d'être supprimées silencieusement.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Quel est l'objectif principal d'une classe DTO dans NestJS ?",
    "options": [
      "Configurer le port du serveur HTTP",
      "Remplacer le besoin de providers",
      "Déclarer uniquement des abonnements GraphQL",
      "Définir la forme et les règles de validation des données transmises entre les couches"
    ],
    "correctIndex": 3,
    "explanation": "Les DTO décrivent la forme attendue des données de requête ou de réponse et peuvent porter des métadonnées de validation et de sérialisation. Ils permettent de garder les frontières des controllers explicites.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Quel interceptor applique des décorateurs class-transformer comme @Exclude aux réponses sortantes ?",
    "options": [
      "CacheInterceptor",
      "ClassSerializerInterceptor",
      "LoggingInterceptor",
      "TimeoutInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor appelle class-transformer pour convertir la valeur renvoyée en utilisant les métadonnées du DTO ou de l'entité. C'est ce qui fait que @Exclude et @Expose affectent les réponses.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Quel est l'effet de @Exclude() sur une propriété d'entité ?",
    "options": [
      "La propriété est supprimée de la base de données",
      "La colonne devient nullable",
      "La propriété est omise de la sortie sérialisée",
      "La propriété ne peut plus être lue dans le code du service"
    ],
    "correctIndex": 2,
    "explanation": "class-transformer @Exclude marque une propriété à ignorer lorsque l'objet est transformé en réponse brute. La valeur sous-jacente existe toujours dans l'application.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Quel pipe intégré valide qu'un paramètre de route peut être converti en nombre ?",
    "options": [
      "ParseIntPipe",
      "DefaultValuePipe",
      "ParseArrayPipe",
      "ValidationPipe"
    ],
    "correctIndex": 0,
    "explanation": "ParseIntPipe analyse la valeur entrante en nombre et lève BadRequestException si la conversion échoue. Il est couramment appliqué aux valeurs @Param ou @Query.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Quelle classe de base une exception HTTP personnalisée doit-elle étendre dans NestJS ?",
    "options": [
      "Error",
      "ExceptionFilter",
      "BadRequestException",
      "HttpException"
    ],
    "correctIndex": 3,
    "explanation": "HttpException est la base des erreurs compatibles HTTP et porte un code de statut ainsi qu'un corps de réponse. Les exceptions intégrées de Nest comme NotFoundException en dérivent.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Que fait @Catch() sans arguments ?",
    "options": [
      "Il intercepte uniquement les instances de HttpException",
      "Il intercepte toutes les exceptions levées",
      "Il désactive la gestion des exceptions pour le controller",
      "Il intercepte uniquement les erreurs de base de données"
    ],
    "correctIndex": 1,
    "explanation": "Un @Catch() vide enregistre un filtre pour chaque type d'exception. Passer des classes spécifiques limite le filtre à ces exceptions.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters",
      "global-filters"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Comment les filtres d'exceptions globaux sont-ils généralement enregistrés dans Nest ?",
    "options": [
      "En ajoutant des filtres au fichier tsconfig",
      "Avec @Global() sur la classe du filtre",
      "Avec app.useGlobalFilters(new MyFilter())",
      "En exportant le filtre depuis AppModule"
    ],
    "correctIndex": 2,
    "explanation": "Les filtres globaux sont enregistrés sur l'instance d'application avec useGlobalFilters, ou fournis comme tokens APP_FILTER. Ils s'appliquent à chaque route de l'application.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "À quel moment un interceptor exécute-t-il son code après le retour d'un gestionnaire ?",
    "options": [
      "Via l'Observable renvoyé par next.handle()",
      "Jamais, les interceptors ne s'exécutent qu'avant les gestionnaires",
      "Dans l'étape de validation des pipes",
      "Après l'envoi de la réponse au client"
    ],
    "correctIndex": 0,
    "explanation": "Les interceptors encapsulent l'appel du gestionnaire dans un Observable RxJS, de sorte que des opérateurs comme map ou tap peuvent transformer ou observer le résultat avant qu'il n'atteigne le client.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Quel opérateur RxJS transforme la valeur émise par un gestionnaire d'interceptor Nest ?",
    "options": [
      "filter",
      "delay",
      "take",
      "map"
    ],
    "correctIndex": 3,
    "explanation": "map applique une fonction à chaque valeur émise, donc next.handle().pipe(map(data => data.value)) modifie le corps de la réponse. filter supprimerait les valeurs au lieu de les changer.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Qu'une classe doit-elle implémenter pour être utilisée comme guard Nest ?",
    "options": [
      "OnModuleInit",
      "CanActivate",
      "NestInterceptor",
      "PipeTransform"
    ],
    "correctIndex": 1,
    "explanation": "Les guards implémentent CanActivate et renvoient un booléen ou une Promise de booléen. Renvoyer false amène Nest à lever ForbiddenException.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "authorization"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Dans quel ordre middleware, guards et pipes sont-ils exécutés pour une requête ?",
    "options": [
      "Pipes, guards, middleware",
      "Guards, middleware, pipes",
      "Middleware, guards, puis pipes avant le gestionnaire",
      "Middleware, pipes, puis guards"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware s'exécute en premier dans la chaîne de requête, puis les guards décident de l'accès, et les pipes s'exécutent juste avant l'invocation de la méthode du gestionnaire.",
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
    "question": "Quelle factory crée un décorateur de paramètre personnalisé dans NestJS ?",
    "options": [
      "createParamDecorator",
      "createGuard",
      "SetMetadata",
      "Injectable"
    ],
    "correctIndex": 0,
    "explanation": "createParamDecorator construit un décorateur qui extrait une valeur depuis ExecutionContext et l'injecte dans un paramètre du gestionnaire.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Qu'est-ce qui est requis pour qu'un provider du module A soit injecté dans le module B ?",
    "options": [
      "Rien, tous les providers sont globaux par défaut",
      "Le module B doit redéclarer le provider comme un controller",
      "La classe du provider doit être nommée avec un suffixe Injectable",
      "Le module A doit exporter le provider et le module B doit importer le module A"
    ],
    "correctIndex": 3,
    "explanation": "Nest isole les providers dans les modules. Seuls les providers exportés sont visibles par les modules qui importent le module propriétaire.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Quelle syntaxe de provider crée une valeur au moment de l'exécution à l'aide d'une fonction factory ?",
    "options": [
      "useClass",
      "useFactory",
      "useValue",
      "useExisting"
    ],
    "correctIndex": 1,
    "explanation": "useFactory exécute une fonction pour produire la valeur du provider et peut déclarer des dépendances dans son tableau inject. useValue fournit plutôt une valeur statique.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Quel token Nest utilise-t-il par défaut pour résoudre une dépendance du constructeur ?",
    "options": [
      "La chaîne du nom de classe",
      "Le chemin du fichier de la classe",
      "Le type du paramètre",
      "L'ordre du paramètre"
    ],
    "correctIndex": 2,
    "explanation": "Nest lit les métadonnées design:paramtypes pour associer les paramètres du constructeur aux providers enregistrés. Pour les tokens non-classe, le décorateur @Inject fournit un token explicite.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Quel décorateur marque une classe comme injectable par Nest ?",
    "options": [
      "@Injectable",
      "@Component",
      "@Service",
      "@Bean"
    ],
    "correctIndex": 0,
    "explanation": "@Injectable attache les métadonnées dont Nest a besoin pour instancier et injecter un provider. Les classes sans ce décorateur ne peuvent pas être résolues par le conteneur.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Quel décorateur combine un préfixe de chemin avec les méthodes gestionnaires dans une classe ?",
    "options": [
      "@Module",
      "@Injectable",
      "@Get",
      "@Controller"
    ],
    "correctIndex": 3,
    "explanation": "@Controller enregistre une classe comme gestionnaire de requêtes et son argument devient le préfixe de route pour tous les décorateurs de méthode de cette classe.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Quel décorateur extrait un segment d'URL nommé tel que :id d'une requête ?",
    "options": [
      "@Query",
      "@Param",
      "@Body",
      "@Headers"
    ],
    "correctIndex": 1,
    "explanation": "@Param lit les paramètres de route déclarés dans le chemin, tandis que @Query lit les valeurs de chaîne de requête et @Body lit la charge utile de la requête.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "request-objects"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Quel décorateur donne à un gestionnaire l'accès à l'objet requête sous-jacent de la plateforme ?",
    "options": [
      "@Res",
      "@Next",
      "@Req",
      "@Session"
    ],
    "correctIndex": 2,
    "explanation": "@Req injecte l'objet requête brut afin que les en-têtes, cookies et autres détails de bas niveau puissent être lus. Les décorateurs spécifiques au framework offrent une alternative plus portable.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Quelle fonction factory crée une instance d'application Nest ?",
    "options": [
      "NestFactory.create",
      "new NestApplication()",
      "createApp()",
      "NestFactory.listen"
    ],
    "correctIndex": 0,
    "explanation": "NestFactory.create construit le conteneur d'application à partir d'un module racine. L'application renvoyée expose ensuite listen, useGlobalPipes et d'autres méthodes de configuration.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Quel hook du cycle de vie s'exécute après l'initialisation de tous les modules ?",
    "options": [
      "onModuleDestroy",
      "beforeApplicationShutdown",
      "onModuleInit",
      "onApplicationBootstrap"
    ],
    "correctIndex": 3,
    "explanation": "onModuleInit s'exécute lorsque les dépendances d'un module sont prêtes, et onApplicationBootstrap s'exécute après l'initialisation de chaque module. Les hooks d'arrêt s'exécutent plus tard dans un ordre distinct.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Quel package Nest recommande-t-il comme intégration ORM pour les bases de données SQL ?",
    "options": [
      "Express via @nestjs/platform-express",
      "TypeORM via @nestjs/typeorm",
      "Socket.IO via @nestjs/websockets",
      "Jest via @nestjs/testing"
    ],
    "correctIndex": 1,
    "explanation": "Le package @nestjs/typeorm relie TypeORM au système d'injection de dépendances. Les intégrations Prisma et Mongoose sont également documentées pour d'autres couches de données.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Quelle fonction enregistre la connexion TypeORM au niveau du module racine ?",
    "options": [
      "TypeOrmModule.register",
      "TypeOrmModule.forFeature",
      "TypeOrmModule.forRoot",
      "TypeOrmModule.create"
    ],
    "correctIndex": 2,
    "explanation": "TypeOrmModule.forRoot configure la source de données une seule fois pour l'application. Les modules fonctionnels utilisent forFeature pour enregistrer les repositories d'entités.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Quel décorateur marque une classe comme entité TypeORM ?",
    "options": [
      "@Entity",
      "@Table",
      "@Model",
      "@Collection"
    ],
    "correctIndex": 0,
    "explanation": "@Entity associe une classe à une table de base de données et les décorateurs @Column définissent ses colonnes. Nest peut injecter des repositories pour les classes d'entités enregistrées.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Quel est le rôle habituel d'un PrismaService dans une application Nest ?",
    "options": [
      "Générer des controllers HTTP",
      "Remplacer le système de modules",
      "Sérialiser exclusivement les réponses",
      "Étendre PrismaClient et gérer la connexion à la base de données comme provider"
    ],
    "correctIndex": 3,
    "explanation": "Un PrismaService étend PrismaClient et est enregistré comme provider injectable. Il se connecte généralement à l'initialisation du module et se déconnecte à l'arrêt.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Quelle fonction enregistre les modèles Mongoose pour une utilisation dans un module fonctionnel ?",
    "options": [
      "MongooseModule.forRoot",
      "MongooseModule.forFeature",
      "MongooseModule.connect",
      "MongooseModule.registerModel"
    ],
    "correctIndex": 1,
    "explanation": "forRoot configure la connexion MongoDB tandis que forFeature fournit des tokens de modèles injectables pour les schémas. Les modèles sont ensuite injectés avec @InjectModel.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Que fournit @InjectRepository(Cat) à un service Nest ?",
    "options": [
      "Une nouvelle connexion à la base de données",
      "Un client HTTP pour les chats",
      "Le repository TypeORM de l'entité Cat",
      "Un pipe de validation"
    ],
    "correctIndex": 2,
    "explanation": "@InjectRepository résout le repository enregistré pour une entité par TypeOrmModule.forFeature. Le repository expose find, save et d'autres méthodes de persistance.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Quelles garanties une transaction de base de données fournit-elle ?",
    "options": [
      "Toutes ses opérations sont validées ensemble ou annulées ensemble",
      "Chaque requête s'exécute en parallèle",
      "Les données sont mises en cache de façon permanente",
      "Les requêtes HTTP sont chiffrées"
    ],
    "correctIndex": 0,
    "explanation": "Les transactions regroupent plusieurs écritures pour qu'elles réussissent en unité ou soient annulées en cas d'échec. TypeORM les expose via les API de source de données ou de query runner.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Quel module fournit la mise en cache en mémoire dans NestJS ?",
    "options": [
      "HttpModule",
      "ConfigModule",
      "ScheduleModule",
      "CacheModule"
    ],
    "correctIndex": 3,
    "explanation": "CacheModule enregistre un gestionnaire de cache que les interceptors et les services peuvent utiliser. Il peut être configuré avec une valeur par défaut globale et une durée de vie par route.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Quel décorateur remplace la durée de vie du cache pour une seule route de controller ?",
    "options": [
      "@CacheKey",
      "@CacheTTL",
      "@Cacheable",
      "@InvalidateCache"
    ],
    "correctIndex": 1,
    "explanation": "@CacheTTL définit une durée de vie spécifique à la route lorsque CacheInterceptor est actif. @CacheKey personnalise plutôt la clé générée.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Quel module charge les variables .env dans une application Nest ?",
    "options": [
      "EnvModule",
      "DotenvModule",
      "ConfigModule",
      "SettingsModule"
    ],
    "correctIndex": 2,
    "explanation": "ConfigModule.forRoot charge les variables d'environnement et les expose via ConfigService. Définir isGlobal évite de l'importer dans chaque module fonctionnel.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Quel service lit les valeurs de configuration par clé dans NestJS ?",
    "options": [
      "ConfigService",
      "EnvService",
      "SettingsService",
      "ProcessService"
    ],
    "correctIndex": 0,
    "explanation": "ConfigService.get lit les valeurs à partir des variables d'environnement chargées et d'autres sources configurées. Il peut être injecté partout où une configuration est nécessaire.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Quelle est la classe de journalisation par défaut fournie par NestJS ?",
    "options": [
      "Console",
      "Log4js",
      "Winston",
      "Logger"
    ],
    "correctIndex": 3,
    "explanation": "Nest fournit une classe Logger intégrée avec les méthodes log, error, warn, debug et verbose. Des loggers personnalisés peuvent être passés à app.useLogger.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Quel niveau de journal est destiné à une sortie de diagnostic détaillée généralement masquée ?",
    "options": [
      "error",
      "debug",
      "warn",
      "fatal"
    ],
    "correctIndex": 1,
    "explanation": "Les messages debug sont généralement filtrés sauf si la configuration du niveau de journal les active. Nest prend également en charge verbose comme niveau encore plus détaillé.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Quel package Nest fournit l'intégration Passport ?",
    "options": [
      "@nestjs/jwt uniquement",
      "@nestjs/websockets",
      "@nestjs/passport",
      "@nestjs/cache-manager"
    ],
    "correctIndex": 2,
    "explanation": "@nestjs/passport encapsule les stratégies Passport comme providers injectables et fournit le mixin AuthGuard. La signature JWT est gérée séparément par @nestjs/jwt.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Quel helper lit les métadonnées attachées par un décorateur personnalisé tel que @Roles ?",
    "options": [
      "Reflector",
      "Validator",
      "Serializer",
      "CacheManager"
    ],
    "correctIndex": 0,
    "explanation": "Reflector.getAllAndOverride lit les métadonnées de la classe et du gestionnaire actuels. Les guards l'utilisent couramment pour comparer les rôles requis au rôle de l'utilisateur.",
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
    "question": "Quel décorateur déclare une classe comme gateway WebSocket ?",
    "options": [
      "@Controller",
      "@Socket",
      "@SubscribeMessage",
      "@WebSocketGateway"
    ],
    "correctIndex": 3,
    "explanation": "@WebSocketGateway marque un provider qui gère des événements temps réel, et @SubscribeMessage lie les gestionnaires de messages individuels à l'intérieur.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Quel décorateur expose un résolveur de requête en GraphQL code-first ?",
    "options": [
      "@Get",
      "@Query",
      "@Resolve",
      "@GraphQL"
    ],
    "correctIndex": 1,
    "explanation": "Dans GraphQL code-first, @Query sur une méthode de resolver définit un champ de requête racine et son type de retour provient des métadonnées TypeScript.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Quel décorateur exécute une méthode selon une expression cron ?",
    "options": [
      "@Interval",
      "@Timeout",
      "@Cron",
      "@Schedule"
    ],
    "correctIndex": 2,
    "explanation": "@Cron accepte une expression cron ou une constante CronExpression et invoque la méthode selon ce planning. ScheduleModule.forRoot doit d'abord être importé.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Quel décorateur marque une méthode comme processeur de file Bull ?",
    "options": [
      "@Process",
      "@Queue",
      "@Worker",
      "@Job"
    ],
    "correctIndex": 0,
    "explanation": "@Process enregistre la méthode comme gestionnaire des tâches d'une file nommée. Les tâches sont ajoutées avec une instance Queue ou un proxy client.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Quel utilitaire construit un module de test à partir de providers et de controllers ?",
    "options": [
      "ModuleBuilder",
      "NestFactory.createTesting",
      "TestingModule.create",
      "Test.createTestingModule"
    ],
    "correctIndex": 3,
    "explanation": "Test.createTestingModule de @nestjs/testing compile un conteneur de module isolé. Le module résultant peut résoudre les providers avec get.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Quel helper envoie des requêtes HTTP à une application Nest dans un test de bout en bout ?",
    "options": [
      "jest.fn",
      "supertest",
      "axios-mock",
      "mockRequest"
    ],
    "correctIndex": 1,
    "explanation": "supertest accepte le serveur HTTP renvoyé par app.getHttpServer() et enchaîne des attentes telles que expect(200). Il exerce toute la pile de routage et de middleware.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Quelle commande CLI génère un controller nommé cats ?",
    "options": [
      "nest new controller cats",
      "nest build controller cats",
      "nest generate controller cats",
      "nest add controller cats"
    ],
    "correctIndex": 2,
    "explanation": "nest generate controller cats, ou nest g co cats, crée un fichier de controller et met à jour le module. La CLI peut également générer des services, des modules et des pipes.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Quelle fonction génère un document OpenAPI à partir d'une application Nest ?",
    "options": [
      "SwaggerModule.createDocument",
      "SwaggerModule.setup",
      "OpenApiModule.generate",
      "app.createSwagger"
    ],
    "correctIndex": 0,
    "explanation": "SwaggerModule.createDocument construit l'objet document, et SwaggerModule.setup le sert avec Swagger UI sur un chemin choisi.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Quel décorateur gère un motif de message dans un controller de microservice Nest ?",
    "options": [
      "@EventPattern",
      "@Get",
      "@Payload",
      "@MessagePattern"
    ],
    "correctIndex": 3,
    "explanation": "@MessagePattern lie un gestionnaire aux messages requête-réponse, tandis que @EventPattern gère les événements fire-and-forget.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Quelle méthode de ExecutionContext renvoie l'objet requête HTTP ?",
    "options": [
      "ctx.getRequest()",
      "ctx.switchToHttp().getRequest()",
      "ctx.getArgs()",
      "ctx.switchToRpc().getRequest()"
    ],
    "correctIndex": 1,
    "explanation": "switchToHttp réduit le contexte générique à HTTP et getRequest renvoie la requête de la plateforme. Cela rend les guards et interceptors réutilisables entre transports.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "request-objects"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Que fait transform: true sur ValidationPipe ?",
    "options": [
      "Il ignore toute validation",
      "Il chiffre les corps de requête",
      "Il convertit les charges utiles en instances de la classe DTO",
      "Il convertit toutes les réponses en chaînes"
    ],
    "correctIndex": 2,
    "explanation": "Avec transform activé, class-transformer construit des instances de DTO afin que les valeurs par défaut et les méthodes de classe soient disponibles. Cela affecte également la valeur transmise au gestionnaire.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Comment exposer des champs de réponse différents pour différents appelants ?",
    "options": [
      "En utilisant des groupes de sérialisation avec @Expose et @Exclude",
      "En créant deux controllers avec la même route",
      "En activant CORS",
      "En utilisant @Body sur la réponse"
    ],
    "correctIndex": 0,
    "explanation": "Les groupes de class-transformer permettent d'inclure ou d'exclure des propriétés par transformation. ClassSerializerInterceptor peut recevoir les groupes actifs pour une requête.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Que se passe-t-il lorsque le corps contient { name: \"Ann\", role: \"admin\" } ?\\nclass CreateDto {\\n  @IsString() name: string;\\n}\\n@Post()\\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: CreateDto) {\\n  return dto;\\n}",
    "options": [
      "Les deux champs sont renvoyés",
      "name est supprimé de dto",
      "role est supprimé de dto",
      "Une erreur de validation est levée"
    ],
    "correctIndex": 2,
    "explanation": "whitelist supprime les propriétés sans décorateur de validation, donc role est retiré tandis que name, décoré, subsiste. Sans forbidNonWhitelisted, aucune erreur n'est levée.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Avec ValidationPipe actif, quel corps est accepté ?\\nclass UserDto {\\n  @IsEmail() email: string;\\n  @MinLength(6) password: string;\\n}\\n@Post()\\nsignup(@Body() dto: UserDto) { return dto; }",
    "options": [
      "{ email: \"not-an-email\", password: \"123456\" }",
      "{ email: \"a@b.com\", password: \"12345\" }",
      "{ email: \"a@b.com\" }",
      "{ email: \"a@b.com\", password: \"123456\" }"
    ],
    "correctIndex": 3,
    "explanation": "@IsEmail accepte une adresse valide et @MinLength(6) exige au moins six caractères. Les autres corps violent au moins un décorateur.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Quelle propriété apparaît dans la réponse ?\\nclass UserEntity {\\n  @Exclude() password: string;\\n  @Expose() name: string;\\n}\\n@UseInterceptors(ClassSerializerInterceptor)\\n@Get()\\nme() { return new UserEntity(); }",
    "options": [
      "password et name toutes les deux",
      "name uniquement",
      "password uniquement",
      "Aucune des deux propriétés"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor applique les métadonnées de class-transformer : password est exclue et name est exposé dans la réponse sérialisée.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Avec ClassSerializerInterceptor activé, quel est le résultat ?\\nclass UserDto {\\n  @Exclude({ toPlainOnly: true }) secret: string;\\n  name: string;\\n}\\n@Get()\\nuser(): UserDto { return Object.assign(new UserDto(), { secret: \"x\", name: \"Ann\" }); }",
    "options": [
      "{ name: \"Ann\" }",
      "{ secret: \"x\", name: \"Ann\" }",
      "{ secret: \"x\" }",
      "Un objet vide"
    ],
    "correctIndex": 0,
    "explanation": "toPlainOnly supprime secret lors de la conversion de l'instance de classe en objet simple pour la réponse. La valeur reste présente dans l'application.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Que renvoie ce filtre pour une NotFoundException ?\\n@Catch(HttpException)\\nclass MyFilter implements ExceptionFilter {\\n  catch(exception: HttpException, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse()\\n      .status(exception.getStatus()).send({ ok: false });\\n  }\\n}",
    "options": [
      "500 avec le corps d'erreur Nest par défaut",
      "200 avec un corps vide",
      "404 avec le corps { ok: false }",
      "Aucune réponse, la requête reste en attente"
    ],
    "correctIndex": 2,
    "explanation": "Le filtre lit le statut de l'exception via getStatus, donc NotFoundException correspond à 404. Il envoie ensuite son propre corps JSON via la réponse HTTP.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Quelle classe d'exception produit HTTP 400 par défaut ?\\n@Get()\\nfail() {\\n  throw new BadRequestException(\"bad input\");\\n}",
    "options": [
      "UnauthorizedException",
      "InternalServerErrorException",
      "NotFoundException",
      "BadRequestException"
    ],
    "correctIndex": 3,
    "explanation": "BadRequestException correspond à HTTP 400 et son message fait partie du corps de réponse par défaut. Nest la gère automatiquement sans filtre personnalisé.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Comment activez-vous ce filtre pour toute l'application ?\\n@Catch()\\nclass AllFilter implements ExceptionFilter {\\n  catch(exception: unknown, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(500).send(\"error\");\\n  }\\n}",
    "options": [
      "app.useGlobalPipes(new AllFilter())",
      "app.useGlobalFilters(new AllFilter())",
      "Ajouter @UseInterceptors(AllFilter) à AppModule",
      "Appeler AllFilter.register()"
    ],
    "correctIndex": 1,
    "explanation": "useGlobalFilters enregistre le filtre sur l'instance de l'application pour qu'il s'applique à chaque route. Sinon, fournissez-le avec le jeton APP_FILTER.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Quel est le corps de la réponse ?\\n@Injectable()\\nclass WrapInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    return next.handle().pipe(map(data => ({ data, ok: true })));\\n  }\\n}\\n@UseInterceptors(WrapInterceptor)\\n@Get()\\nlist() { return [1, 2]; }",
    "options": [
      "{ data: [1, 2], ok: true }",
      "[1, 2]",
      "{ ok: true }",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "map transforme le résultat émis par le handler en objet enveloppe avant l'envoi de la réponse. Le handler continue de renvoyer le tableau d'origine.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Quand la ligne de journalisation s'exécute-t-elle ?\\n@Injectable()\\nclass TimingInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    const start = Date.now();\\n    return next.handle().pipe(tap(() => console.log(Date.now() - start)));\\n  }\\n}",
    "options": [
      "Avant le démarrage du handler",
      "Uniquement lorsqu'une exception est levée",
      "Jamais, tap n'est pas un opérateur RxJS",
      "Après que le handler a émis une valeur"
    ],
    "correctIndex": 3,
    "explanation": "tap exécute son rappel lorsque l'Observable émet, ce qui arrive après que le handler a renvoyé une valeur. Les erreurs ignorent le rappel suivant sauf gestion d'erreur séparée.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "logging"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Que se passe-t-il quand ce guard est appliqué et renvoie false ?\\n@Injectable()\\nclass AuthGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    return !!ctx.switchToHttp().getRequest().headers.token;\\n  }\\n}\\n@UseGuards(AuthGuard)\\n@Get()\\nsecret() { return \"ok\"; }",
    "options": [
      "Le handler s'exécute avec token undefined",
      "Nest lève BadRequestException",
      "Nest lève ForbiddenException",
      "La requête est redirigée"
    ],
    "correctIndex": 2,
    "explanation": "Renvoyer false depuis canActivate refuse l'accès et Nest répond avec HTTP 403 Forbidden. Le handler n'est pas invoqué.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "authorization"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Que reçoit le handler pour GET /items/12 ?\\n@Get(\":id\")\\nget(@Param(\"id\", ParseIntPipe) id: number) {\\n  return typeof id;\\n}",
    "options": [
      "La chaîne \"12\"",
      "Le nombre 12",
      "undefined",
      "Une BadRequestException"
    ],
    "correctIndex": 1,
    "explanation": "ParseIntPipe convertit le paramètre de route en nombre avant l'exécution du handler. Son type de retour est number, donc typeof produit number.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Que fait ce middleware ?\\nconst logger = (req: Request, res: Response, next: NextFunction) => {\\n  console.log(req.method);\\n  next();\\n};\\nexport class AppModule implements NestModule {\\n  configure(c: MiddlewareConsumer) { c.apply(logger).forRoutes(\"*\"); }\\n}",
    "options": [
      "Journalise la méthode HTTP pour chaque route",
      "Journalise le corps de la réponse",
      "Bloque toutes les requêtes",
      "Enregistre un filtre global"
    ],
    "correctIndex": 0,
    "explanation": "Le middleware journalise req.method et appelle next pour que la requête continue. forRoutes(\"*\") l'applique à chaque route.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Quelle valeur est injectée dans userId ?\\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\\n  const req = ctx.switchToHttp().getRequest();\\n  return req.user[data];\\n});\\n@Get()\\nme(@User(\"id\") userId: string) { return userId; }",
    "options": [
      "L'objet requête entier",
      "La chaîne \"id\"",
      "undefined toujours",
      "La valeur de req.user.id"
    ],
    "correctIndex": 3,
    "explanation": "createParamDecorator passe \"id\" comme data et le décorateur renvoie req.user.id. Le paramètre du handler reçoit cette valeur extraite.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Que renvoie ce handler pour une requête avec l'en-tête x-trace: abc ?\\n@Get()\\ntrace(@Req() req: Request) {\\n  return req.headers[\"x-trace\"];\\n}",
    "options": [
      "L'objet en-têtes complet",
      "undefined",
      "abc",
      "x-trace"
    ],
    "correctIndex": 2,
    "explanation": "@Req injecte la requête brute, et Node met les noms d'en-tête en minuscules. La valeur de l'en-tête x-trace est abc.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Que permet ce module ?\\n@Module({\\n  providers: [ConfigService],\\n  exports: [ConfigService]\\n})\\nexport class ConfigModule {}",
    "options": [
      "Seul ConfigModule peut utiliser ConfigService",
      "Tout module important ConfigModule peut injecter ConfigService",
      "ConfigService devient global automatiquement",
      "Les contrôleurs ne peuvent pas injecter ConfigService"
    ],
    "correctIndex": 1,
    "explanation": "Les providers exportés sont visibles par les modules qui importent le module exportateur. Sans exports, ConfigService serait privé à ConfigModule.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Quelle valeur est injectée comme API_URL ?\\n@Module({\\n  providers: [{\\n    provide: \"API_URL\",\\n    useFactory: () => process.env.API_URL || \"http://localhost\"\\n  }]\\n})\\nexport class AppModule {}",
    "options": [
      "La valeur de process.env.API_URL ou http://localhost",
      "La chaîne \"API_URL\"",
      "Une Promise d'un module",
      "undefined dans tous les cas"
    ],
    "correctIndex": 0,
    "explanation": "useFactory renvoie la valeur du provider à l'exécution, en utilisant la variable d'environnement quand elle est présente. Sinon, la chaîne de repli est utilisée.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "configuration"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Comment un contrôleur doit-il injecter ce provider ?\\n@Module({\\n  providers: [{ provide: \"TOKEN\", useValue: { key: \"abc\" } }]\\n})\\nexport class AppModule {}",
    "options": [
      "constructor(token: TOKEN)",
      "constructor(token: string)",
      "Il ne peut pas être injecté",
      "constructor(@Inject(\"TOKEN\") token: { key: string })"
    ],
    "correctIndex": 3,
    "explanation": "Les jetons chaîne se résolvent avec @Inject car il n'y a pas de type de classe à utiliser comme métadonnée. La valeur injectée est l'objet exact enregistré avec useValue.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Dans quel ordre ces hooks s'exécutent-ils à l'arrêt ?\\nexport class AppService implements OnModuleDestroy, OnApplicationShutdown {\\n  onModuleDestroy() { console.log(\"module\"); }\\n  onApplicationShutdown() { console.log(\"app\"); }\\n}",
    "options": [
      "app puis module",
      "module uniquement",
      "module puis app",
      "app uniquement"
    ],
    "correctIndex": 2,
    "explanation": "onModuleDestroy s'exécute avant onApplicationShutdown pour que les modules individuels se nettoient d'abord. beforeApplicationShutdown s'exécuterait encore plus tôt.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Que fait ce bloc de configuration ?\\n@Module({\\n  imports: [TypeOrmModule.forRoot({\\n    type: \"postgres\", host: \"localhost\",\\n    entities: [Cat], synchronize: true\\n  })]\\n})\\nexport class AppModule {}",
    "options": [
      "Enregistre un client MongoDB",
      "Configure la source de données TypeORM pour PostgreSQL",
      "Crée un schéma GraphQL",
      "Active la mise en cache"
    ],
    "correctIndex": 1,
    "explanation": "TypeOrmModule.forRoot crée la source de données à l'échelle de l'application à partir des options données. Les classes d'entité listées dans entities deviennent disponibles pour les modules fonctionnels.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Quel repository est injecté ici ?\\n@Injectable()\\nexport class CatsService {\\n  constructor(\\n    @InjectRepository(Cat) private repo: Repository<Cat>\\n  ) {}\\n}",
    "options": [
      "Le repository TypeORM pour Cat",
      "Un modèle Mongoose pour Cat",
      "Un client Prisma",
      "Un client HTTP brut"
    ],
    "correctIndex": 0,
    "explanation": "@InjectRepository résout le repository fourni par TypeOrmModule.forFeature(Cat). Le service peut y appeler repo.find et repo.save.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Que renvoie cette requête ?\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\\n  find() { return this.repo.find({ where: { age: 3 } }); }\\n}",
    "options": [
      "Le premier chat uniquement",
      "Un seul comptage",
      "Tous les chats quel que soit l'âge",
      "Tous les chats âgés de 3 ans"
    ],
    "correctIndex": 3,
    "explanation": "find avec une clause where renvoie chaque entité correspondant à la condition. Il se résout en un tableau d'entités Cat.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Que réalise onModuleInit ici ?\\n@Injectable()\\nexport class PrismaService extends PrismaClient implements OnModuleInit {\\n  async onModuleInit() { await this.$connect(); }\\n}",
    "options": [
      "Il génère le client Prisma",
      "Il ferme la connexion",
      "Il ouvre la connexion à la base de données à l'initialisation du module",
      "Il crée un contrôleur REST"
    ],
    "correctIndex": 2,
    "explanation": "PrismaClient exige une connexion explicite, et onModuleInit est le hook Nest naturel pour l'ouvrir. Un onModuleDestroy correspondant appelle généralement $disconnect.",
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
    "question": "Que renvoie cet appel Prisma ?\\n@Injectable()\\nexport class UserService {\\n  constructor(private prisma: PrismaService) {}\\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\\n}",
    "options": [
      "Un seul utilisateur",
      "Tous les utilisateurs actifs",
      "Le nombre d'utilisateurs",
      "Rien, les appels Prisma sont synchrones"
    ],
    "correctIndex": 1,
    "explanation": "findMany renvoie une Promise de tous les enregistrements correspondant au filtre where, ici chaque utilisateur actif. L'appelant doit l'attendre ou le renvoyer depuis le handler.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Quel jeton fournit le modèle Cat ?\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectModel(Cat.name) private catModel: Model<CatDocument>) {}\\n  list() { return this.catModel.find().exec(); }\\n}",
    "options": [
      "Le jeton Cat.name fourni par forFeature",
      "La classe Cat elle-même",
      "Un repository TypeORM",
      "La chaîne \"Model\""
    ],
    "correctIndex": 0,
    "explanation": "MongooseModule.forFeature enregistre un provider sous Cat.name, et @InjectModel l'injecte. Le modèle renvoyé prend en charge find et d'autres opérations Mongoose.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Que expose ce repository personnalisé ?\\n@Injectable()\\nexport class CatRepository {\\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\\n  findByName(name: string) { return this.repo.find({ where: { name } }); }\\n}",
    "options": [
      "Uniquement les méthodes intégrées TypeORM",
      "Une nouvelle connexion à la base de données",
      "Un endpoint HTTP",
      "Une méthode findByName encapsulant le repository injecté"
    ],
    "correctIndex": 3,
    "explanation": "Un repository personnalisé encapsule les requêtes fréquentes et délègue au repository TypeORM injecté. Contrôleurs ou services peuvent l'injecter comme tout provider.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Que se passe-t-il si le deuxième save échoue ?\\nasync transfer(dataSource: DataSource) {\\n  await dataSource.transaction(async (manager) => {\\n    await manager.save(new Cat());\\n    await manager.save(new Cat());\\n  });\\n}",
    "options": [
      "Les deux saves restent validés",
      "Seul le deuxième save est réessayé",
      "Le premier save est annulé",
      "La transaction est ignorée"
    ],
    "correctIndex": 2,
    "explanation": "dataSource.transaction annule chaque opération du rappel en cas d'échec. Aucun save n'est persisté lorsque le deuxième échoue.",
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
    "question": "Quelle est la durée de vie du cache ici ?\\n@Module({\\n  imports: [CacheModule.register({ ttl: 5, isGlobal: true })]\\n})\\nexport class AppModule {}",
    "options": [
      "5 millisecondes",
      "5 secondes",
      "5 minutes",
      "Illimitée"
    ],
    "correctIndex": 1,
    "explanation": "Le ttl de CacheModule s'exprime en secondes, donc les entrées expirent après 5 secondes par défaut. isGlobal rend le cache disponible sans réimport.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "configuration"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Que fait @CacheTTL(60) ?\\n@Controller(\"items\")\\nexport class ItemsController {\\n  @Get()\\n  @UseInterceptors(CacheInterceptor)\\n  @CacheTTL(60)\\n  list() { return []; }\\n}",
    "options": [
      "Définit une durée de vie de 60 secondes pour cette route",
      "Désactive le cache pour cette route",
      "Définit un délai de 60 millisecondes",
      "Modifie la clé de cache"
    ],
    "correctIndex": 0,
    "explanation": "CacheTTL remplace la valeur par défaut du module pour la route décorée avec 60 secondes. CacheInterceptor doit être actif pour que le réglage compte.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Comment lire PORT depuis l'environnement ?\\n@Injectable()\\nexport class AppService {\\n  constructor(private config: ConfigService) {}\\n  port() { return this.config.get<string>(\"PORT\"); }\\n}",
    "options": [
      "process.env.PORT est le seul moyen",
      "ConfigModule.get(\"PORT\")",
      "Il est injecté automatiquement comme nombre",
      "ConfigService.get lit la valeur de configuration chargée"
    ],
    "correctIndex": 3,
    "explanation": "ConfigService.get résout la clé depuis les variables d'environnement et d'autres sources configurées. ConfigModule doit être importé, souvent avec isGlobal true.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Que réalise isGlobal: true ?\\n@Module({\\n  imports: [ConfigModule.forRoot({ isGlobal: true })]\\n})\\nexport class AppModule {}",
    "options": [
      "Il rend les valeurs env disponibles sans ConfigService",
      "Il démarre l'application en mode global",
      "Il évite d'importer ConfigModule dans chaque module fonctionnel",
      "Il désactive le chargement de .env"
    ],
    "correctIndex": 2,
    "explanation": "Un module global est enregistré une fois et ses providers exportés sont visibles partout. ConfigService peut toujours être injecté normalement dans tout module.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration",
      "modules"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Quel texte ce logger émet-il ?\\n@Injectable()\\nexport class CatsService {\\n  private readonly logger = new Logger(CatsService.name);\\n  find() { this.logger.log(\"finding cats\"); }\\n}",
    "options": [
      "finding cats uniquement, sans contexte",
      "finding cats avec le contexte CatsService",
      "Un message de niveau debug",
      "Rien, Logger doit être injecté"
    ],
    "correctIndex": 1,
    "explanation": "new Logger(CatsService.name) définit le contexte affiché dans les journaux. L'appel à log écrit au niveau log le message finding cats.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "services"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Quel appel écrit un message de niveau error ?\\n@Injectable()\\nexport class AppService {\\n  private readonly logger = new Logger(AppService.name);\\n  fail() { this.logger.error(\"db down\"); }\\n}",
    "options": [
      "logger.error(\"db down\")",
      "logger.log(\"db down\")",
      "logger.verbose(\"db down\")",
      "logger.debug(\"db down\")"
    ],
    "correctIndex": 0,
    "explanation": "La méthode error écrit au niveau error et peut inclure une trace de pile. Les autres méthodes écrivent à leurs niveaux respectifs.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Que utilise AuthGuard(\"local\") ?\\n@Controller(\"auth\")\\nexport class AuthController {\\n  @UseGuards(AuthGuard(\"local\"))\\n  @Post(\"login\")\\n  login(@Request() req) { return req.user; }\\n}",
    "options": [
      "Un secret JWT directement",
      "ConfigService uniquement",
      "Le repository de la base utilisateurs automatiquement",
      "La stratégie Passport locale enregistrée"
    ],
    "correctIndex": 3,
    "explanation": "AuthGuard est un mixin qui délègue à la stratégie Passport nommée, ici local. En cas de succès, Passport attache l'utilisateur validé à la requête.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Pour la route décorée, que renvoie getAllAndOverride(\"roles\", ...) ?\\n@Roles(\"admin\")\\n@Get(\"admin\")\\nadmin() { return \"ok\"; }\\nexport class RolesGuard implements CanActivate {\\n  constructor(private reflector: Reflector) {}\\n  canActivate(ctx: ExecutionContext) {\\n    return this.reflector.getAllAndOverride(\"roles\", [ctx.getHandler(), ctx.getClass()]) === undefined;\\n  }\\n}",
    "options": [
      "undefined",
      "\"admin\"",
      "[\"admin\"]",
      "true"
    ],
    "correctIndex": 2,
    "explanation": "@Roles(\"admin\") définit les métadonnées de rôles à [\"admin\"] lorsqu'il est implémenté avec SetMetadata. getAllAndOverride les lit d'abord sur le handler, puis sur la classe.",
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
    "question": "Quel message handleEvent traite-t-il ?\\n@WebSocketGateway()\\nexport class EventsGateway {\\n  @SubscribeMessage(\"events\")\\n  handleEvent(@MessageBody() data: string): string {\\n    return data;\\n  }\\n}",
    "options": [
      "Toute requête HTTP GET",
      "Les messages nommés events",
      "Tous les messages quel que soit leur nom",
      "Uniquement les messages du serveur"
    ],
    "correctIndex": 1,
    "explanation": "@SubscribeMessage(\"events\") enregistre le handler pour ce nom d'événement. La valeur renvoyée est adressée au client en guise d'accusé de réception.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Quel type de champ ce résolveur définit-il ?\\n@Resolver()\\nexport class CatsResolver {\\n  @Query(() => [Cat])\\n  cats() { return []; }\\n}",
    "options": [
      "Une requête renvoyant une liste de Cat",
      "Une mutation renvoyant un Cat",
      "Un endpoint REST GET",
      "Une subscription"
    ],
    "correctIndex": 0,
    "explanation": "@Query déclare un champ de requête racine, et le type () => [Cat] indique à GraphQL qu'il renvoie une liste d'objets Cat.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "À quelle fréquence cette tâche s'exécute-t-elle ?\\n@Injectable()\\nexport class TasksService {\\n  @Cron(\"0 */2 * * * *\")\\n  handle() { console.log(\"tick\"); }\\n}",
    "options": [
      "Toutes les 2 secondes",
      "Toutes les heures",
      "Toutes les 2 heures",
      "Toutes les 2 minutes"
    ],
    "correctIndex": 3,
    "explanation": "Dans une expression cron à six champs, le premier champ est celui des secondes, donc 0 */2 * * * * se déclenche toutes les deux minutes à la seconde zéro. ScheduleModule.forRoot doit être importé.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Quelle méthode traite les jobs ?\\n@Processor(\"email\")\\nexport class EmailProcessor {\\n  @Process(\"welcome\")\\n  async handle(job: Job) {\\n    await sendMail(job.data);\\n  }\\n}",
    "options": [
      "Tout job sur toute file",
      "Uniquement les requêtes HTTP",
      "Les jobs nommés welcome sur la file email",
      "Uniquement les jobs répétés"
    ],
    "correctIndex": 2,
    "explanation": "@Processor(\"email\") lie la classe à la file email et @Process(\"welcome\") sélectionne les jobs portant ce nom. Les autres noms de jobs sur la même file ne sont pas traités ici.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Que renvoie module.get ?\\nconst module = await Test.createTestingModule({\\n  providers: [CatsService]\\n}).compile();\\nconst service = module.get<CatsService>(CatsService);",
    "options": [
      "Une application Nest compilée",
      "Une instance de CatsService du module de test",
      "Une réponse HTTP simulée",
      "undefined tant qu'app.listen n'est pas appelé"
    ],
    "correctIndex": 1,
    "explanation": "compile construit le conteneur de test et get résout une instance de provider depuis celui-ci. Aucun serveur HTTP n'est démarré pour un simple test unitaire.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Quelle assertion ce test fait-il ?\\nconst app = moduleFixture.createNestApplication();\\nawait app.init();\\nreturn request(app.getHttpServer())\\n  .get(\"/cats\")\\n  .expect(200);",
    "options": [
      "GET /cats répond avec le statut 200",
      "POST /cats crée un chat",
      "Le service renvoie un tableau",
      "L'application écoute sur le port 3000"
    ],
    "correctIndex": 0,
    "explanation": "supertest envoie une requête GET via le serveur HTTP Nest et expect(200) vérifie le statut de la réponse. app.init prépare l'application sans lier de port.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Quelle commande CLI génère ce fichier ?\\n@Controller(\"cats\")\\nexport class CatsController {\\n  @Get()\\n  findAll() { return []; }\\n}",
    "options": [
      "nest g service cats",
      "nest g module cats",
      "nest g pipe cats",
      "nest g controller cats"
    ],
    "correctIndex": 3,
    "explanation": "nest generate controller cats crée CatsController avec une route GET de base et l'enregistre dans le module. Les autres commandes génèrent d'autres éléments de base.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "controllers"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Que ajoute @ApiOperation ?\\n@Controller(\"cats\")\\nexport class CatsController {\\n  @ApiOperation({ summary: \"List cats\" })\\n  @Get()\\n  findAll() { return []; }\\n}",
    "options": [
      "Une règle de validation",
      "Une directive de cache",
      "Un résumé de l'opération dans le document OpenAPI généré",
      "Un nouveau préfixe de route"
    ],
    "correctIndex": 2,
    "explanation": "ApiOperation ajoute des métadonnées comme summary et description à l'opération OpenAPI de cette route. SwaggerModule.createDocument les inclut dans le document.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "decorators"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Quel type de handler est sum ?\\n@Controller()\\nexport class SumController {\\n  @MessagePattern(\"sum\")\\n  sum(@Payload() data: number[]) {\\n    return data.reduce((a, b) => a + b, 0);\\n  }\\n}",
    "options": [
      "Un handler HTTP GET",
      "Un handler de modèle de message pour la messagerie requête-réponse",
      "Un job cron",
      "Un client WebSocket"
    ],
    "correctIndex": 1,
    "explanation": "@MessagePattern enregistre sum pour répondre aux messages nommés sum dans un microservice connecté. Les clients utilisant send() reçoivent la valeur renvoyée.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Que affiche la ligne de journalisation ?\\n@Injectable()\\nclass AuditInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    console.log(ctx.getClass().name, ctx.getHandler().name);\\n    return next.handle();\\n  }\\n}",
    "options": [
      "Le nom de la classe du contrôleur et le nom de la méthode du handler",
      "Le corps et les en-têtes de la requête",
      "Le statut de la réponse uniquement",
      "Le nom du module et le port"
    ],
    "correctIndex": 0,
    "explanation": "getClass renvoie la classe du contrôleur et getHandler renvoie la fonction de méthode, donc leurs noms identifient la route. ExecutionContext fonctionne sur HTTP, RPC et WebSockets.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "interceptors"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Que active ce bootstrap ?\\nasync function bootstrap() {\\n  const app = await NestFactory.create(AppModule);\\n  app.enableCors({ origin: \"https://example.com\" });\\n  await app.listen(3000);\\n}\\nbootstrap();",
    "options": [
      "Les filtres d'exception globaux",
      "HTTPS uniquement",
      "Un transport de microservice",
      "CORS pour l'origine donnée"
    ],
    "correctIndex": 3,
    "explanation": "enableCors configure les en-têtes Cross-Origin Resource Sharing pour l'origine sélectionnée. listen démarre ensuite le serveur HTTP sur le port 3000.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "controllers"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Quelle est la valeur de id pour GET /cats/7 ?\\n@Controller(\"cats\")\\nexport class CatsController {\\n  @Get(\":id\")\\n  findOne(@Param(\"id\") id: string) {\\n    return id;\\n  }\\n}",
    "options": [
      "\"cats\"",
      "undefined",
      "\"7\"",
      "Le chemin entier"
    ],
    "correctIndex": 2,
    "explanation": "Le paramètre de route :id capture le segment après cats, et @Param(\"id\") le lie à l'argument du handler comme chaîne.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "request-objects"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Quel est le résultat de cet appel de service ?\\n@Injectable()\\nexport class CalcService {\\n  private total = 0;\\n  add(n: number) { this.total += n; return this.total; }\\n}\\n// injected into a singleton provider scope",
    "options": [
      "Chaque appel repart de zéro",
      "Les appels s'accumulent sur l'instance partagée",
      "Une nouvelle instance est créée par appel",
      "Il lève une erreur car total est privé"
    ],
    "correctIndex": 1,
    "explanation": "Les providers Nest sont des singletons par défaut, donc la même instance est réutilisée et total conserve sa valeur entre les appels. La visibilité privée n'affecte que l'accès TypeScript.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "providers"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Quelle erreur résulte de ce DTO avec ValidationPipe ?\\nclass CreateCatDto {\\n  @IsInt() @Min(1) age: number;\\n}\\n@Post()\\ncreate(@Body() dto: CreateCatDto) { return dto; }\\n// body: { age: 0 }",
    "options": [
      "BadRequestException due à la validation",
      "Aucune erreur, 0 est un nombre",
      "NotFoundException",
      "InternalServerErrorException"
    ],
    "correctIndex": 0,
    "explanation": "Min(1) échoue pour age 0, et ValidationPipe convertit les échecs de validation en BadRequestException avec le détail des contraintes échouées.",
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
    "question": "Quel champ est inclus dans la réponse ?\\n@Controller(\"users\")\\nexport class UsersController {\\n  @UseInterceptors(ClassSerializerInterceptor)\\n  @Get()\\n  me() { return Object.assign(new UserDto(), { id: 1, password: \"x\" }); }\\n}\\nclass UserDto { @Expose() id: number; @Exclude() password: string; }",
    "options": [
      "id et password",
      "password uniquement",
      "Aucun des deux champs",
      "id uniquement"
    ],
    "correctIndex": 3,
    "explanation": "ClassSerializerInterceptor applique @Expose et @Exclude lors de la sérialisation de l'instance renvoyée : id est inclus et password est supprimé.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Que fait cet appel Prisma ?\\n@Injectable()\\nexport class TransferService {\\n  constructor(private prisma: PrismaService) {}\\n  run() {\\n    return this.prisma.$transaction([\\n      this.prisma.account.update({ where: { id: 1 }, data: { balance: { decrement: 10 } } }),\\n      this.prisma.account.update({ where: { id: 2 }, data: { balance: { increment: 10 } } })\\n    ]);\\n  }\\n}",
    "options": [
      "Exécute uniquement la première mise à jour",
      "Exécute les mises à jour en parallèle hors transaction",
      "Exécute les deux mises à jour de façon atomique",
      "Crée deux comptes"
    ],
    "correctIndex": 2,
    "explanation": "La forme tableau de $transaction exécute toutes les opérations dans une seule transaction de base de données et annule tout si l'une échoue.",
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
    "question": "Quelle classe de @nestjs/passport sert à créer une stratégie JWT ou Local personnalisée ?",
    "options": [
      "PassportModule",
      "AuthGuard",
      "PassportStrategy",
      "JwtService"
    ],
    "correctIndex": 2,
    "explanation": "PassportStrategy est un mixin qui combine une stratégie passport avec l'injection de dépendances Nest. Les sous-classes implémentent validate() pour renvoyer l'utilisateur authentifié.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Quel guard intégré de @nestjs/passport protège une route à l'aide d'une stratégie Passport nommée ?",
    "options": [
      "RolesGuard",
      "AuthGuard(\"jwt\")",
      "ThrottlerGuard",
      "CacheInterceptor"
    ],
    "correctIndex": 1,
    "explanation": "AuthGuard(\"jwt\") renvoie un guard qui délègue à la stratégie passport JWT. Les requêtes non authentifiées sont rejetées avant l'exécution du handler.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Dans une stratégie Passport JWT, à quoi sert généralement le payload décodé ?",
    "options": [
      "À générer un nouveau jeton à chaque requête",
      "À sérialiser le corps de la réponse",
      "À enregistrer une nouvelle route",
      "À rechercher et renvoyer l'utilisateur qui devient req.user"
    ],
    "correctIndex": 3,
    "explanation": "La méthode validate() reçoit le payload décodé et renvoie un objet utilisateur que Nest attache à req.user. Guards et handlers peuvent ensuite le lire.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Quel est le moyen habituel de restreindre une route à des rôles spécifiques dans NestJS ?",
    "options": [
      "Combiner les métadonnées @Roles() avec un guard qui les lit via Reflector",
      "Définir des codes de statut dans un pipe",
      "Vérifier les rôles dans main.ts",
      "Ajouter les rôles au tableau exports de @Module"
    ],
    "correctIndex": 0,
    "explanation": "Un décorateur personnalisé stocke les rôles requis comme métadonnées, et un guard compare ces métadonnées aux rôles de l'utilisateur courant. Reflector lit les métadonnées définies par les décorateurs.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Quelle bibliothèque la documentation Nest recommande-t-elle couramment pour une autorisation fine basée sur les capacités de l'utilisateur ?",
    "options": [
      "Formidable",
      "Helmet",
      "CASL",
      "Multer"
    ],
    "correctIndex": 2,
    "explanation": "CASL définit des capacités décrivant ce qu'un utilisateur peut faire sur un sujet, et Nest l'intègre aux guards et décorateurs pour des vérifications fines.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Que fait en interne un décorateur personnalisé @Roles(\"admin\") ?",
    "options": [
      "Il crée une nouvelle table de base de données",
      "Il lève immédiatement ForbiddenException",
      "Il enregistre un middleware global",
      "Il définit des métadonnées sur le handler qu'un guard peut lire"
    ],
    "correctIndex": 3,
    "explanation": "Les décorateurs personnalisés construits avec SetMetadata attachent des métadonnées clé-valeur à une classe ou une méthode. Un guard utilise Reflector pour les lire et décider de l'accès.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "decorators"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Quel décorateur transforme une classe en gateway WebSocket dans NestJS ?",
    "options": [
      "@Controller()",
      "@WebSocketGateway()",
      "@Socket()",
      "@SubscribeMessage()"
    ],
    "correctIndex": 1,
    "explanation": "@WebSocketGateway() marque un provider comme gateway pour que Nest puisse l'attacher à un serveur de sockets. Les handlers de messages internes utilisent @SubscribeMessage().",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Quel décorateur lie une méthode à un événement WebSocket entrant précis ?",
    "options": [
      "@SubscribeMessage()",
      "@Get()",
      "@OnEvent()",
      "@MessagePattern()"
    ],
    "correctIndex": 0,
    "explanation": "@SubscribeMessage(\"event\") enregistre la méthode comme handler de cet événement client. Sa valeur de retour est émise en retour vers le client.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Que injecte le décorateur de paramètre @ConnectedSocket() dans un handler de message ?",
    "options": [
      "L'objet réponse HTTP",
      "Le corps du message analysé",
      "L'instance de socket du client courant",
      "La connexion à la base de données"
    ],
    "correctIndex": 2,
    "explanation": "@ConnectedSocket() donne au handler le socket du client, qui prend en charge emit() pour pousser des événements directement à ce client.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Comment @WebSocketGateway() peut-il partager le même port HTTP que l'application Nest ?",
    "options": [
      "En passant port: 0",
      "En appelant app.enableCors()",
      "En utilisant @Global() sur le gateway",
      "En omettant l'option de port pour que l'adaptateur par défaut s'attache au serveur HTTP"
    ],
    "correctIndex": 3,
    "explanation": "Sans port explicite, le serveur de sockets s'attache au même serveur HTTP sur lequel Nest écoute. Passer un port crée un serveur WebSocket autonome distinct.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "En GraphQL code-first, quel décorateur définit un type d'objet à partir d'une classe ?",
    "options": [
      "@Entity()",
      "@ObjectType()",
      "@Schema()",
      "@Resolver()"
    ],
    "correctIndex": 1,
    "explanation": "@ObjectType() enregistre une classe comme type d'objet GraphQL pour que ses champs fassent partie du schéma. Les champs peuvent être décrits avec @Field().",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Que fait le décorateur @Resolver() dans NestJS GraphQL ?",
    "options": [
      "Crée un contrôleur REST",
      "Génère un client Prisma",
      "Marque une classe comme résolveur GraphQL regroupant requêtes et mutations",
      "Configure le magasin de cache"
    ],
    "correctIndex": 2,
    "explanation": "Une classe résolveur contient des méthodes @Query et @Mutation et est enregistrée auprès du constructeur de schéma GraphQL via @Resolver().",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Quel décorateur définit une mutation GraphQL plutôt qu'une requête ?",
    "options": [
      "@Mutation()",
      "@Query()",
      "@ResolveField()",
      "@Args()"
    ],
    "correctIndex": 0,
    "explanation": "@Mutation() place une opération dans le type racine des mutations, tandis que @Query() la place dans la racine des requêtes. Les subscriptions utilisent @Subscription().",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Quel décorateur extrait les arguments d'une opération GraphQL vers un paramètre du handler ?",
    "options": [
      "@Param()",
      "@Body()",
      "@Headers()",
      "@Args()"
    ],
    "correctIndex": 3,
    "explanation": "@Args() lie les arguments passés à une requête ou mutation GraphQL à un paramètre de méthode, éventuellement avec un type DTO.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "dto"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Quel décorateur planifie une méthode avec une expression cron dans NestJS ?",
    "options": [
      "@Interval()",
      "@Timeout()",
      "@Cron()",
      "@Schedule()"
    ],
    "correctIndex": 2,
    "explanation": "@Cron() accepte une expression cron et exécute la méthode décorée selon ce calendrier. Il exige l'import de ScheduleModule.forRoot().",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Que fait @Interval(5000) sur une méthode de provider ?",
    "options": [
      "Exécute la méthode une fois après 5 secondes",
      "Exécute la méthode toutes les 5 secondes de façon répétée",
      "Met la méthode en pause pendant 5 secondes",
      "Réessaie la méthode 5 fois"
    ],
    "correctIndex": 1,
    "explanation": "@Interval(ms) invoque la méthode de façon répétée à l'intervalle en millisecondes donné. @Timeout(ms) l'exécute une seule fois après le délai.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Que faut-il importer pour activer les décorateurs @Cron, @Interval et @Timeout ?",
    "options": [
      "ScheduleModule.forRoot()",
      "BullModule.forRoot()",
      "TaskModule.register()",
      "CronModule.init()"
    ],
    "correctIndex": 0,
    "explanation": "ScheduleModule.forRoot() enregistre le planificateur qui découvre les méthodes décorées dans toute l'application. Sans lui, les méthodes planifiées ne se déclenchent jamais.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling",
      "modules"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Quel package et quel module Nest recommande-t-il pour les files adossées à Redis ?",
    "options": [
      "@nestjs/cache et CacheModule",
      "@nestjs/schedule et ScheduleModule",
      "@nestjs/microservices et ClientsModule",
      "@nestjs/bull et BullModule"
    ],
    "correctIndex": 3,
    "explanation": "@nestjs/bull intègre les familles de files Bull aux providers et workers Nest. Les files s'enregistrent avec BullModule.registerQueue().",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Quel décorateur marque une méthode de provider comme worker de file ?",
    "options": [
      "@Cron()",
      "@Process()",
      "@SubscribeMessage()",
      "@MessagePattern()"
    ],
    "correctIndex": 1,
    "explanation": "@Process() sur une méthode d'une classe consommatrice de file l'enregistre pour traiter les jobs de cette file. Le payload du job est injecté dans la méthode.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Que fait l'appel à queue.add(\"email\", { to: \"a@b.com\" }) ?",
    "options": [
      "Supprime la file",
      "Exécute le worker en ligne immédiatement",
      "Ajoute un job nommé email avec le payload donné",
      "Démarre un nouveau serveur Redis"
    ],
    "correctIndex": 2,
    "explanation": "add() met en file un job avec un nom et un payload de données pour qu'un worker enregistré le traite en asynchrone. Bull le stocke dans Redis jusqu'à ce qu'un consommateur le prenne.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Que renvoie Test.createTestingModule() de @nestjs/testing ?",
    "options": [
      "Un serveur HTTP en cours d'exécution",
      "Un TestingModuleBuilder pour compiler un module isolé",
      "Un agent supertest",
      "Un bundle JavaScript compilé"
    ],
    "correctIndex": 1,
    "explanation": "Test.createTestingModule() démarre un builder qui permet de remplacer des providers avant compile(). compile() renvoie un module inspectable avec get().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Dans un test unitaire Nest, que produit await module.compile() ?",
    "options": [
      "Une instance TestingModule exposant get()",
      "Une liste d'assertions échouées",
      "Un nouveau port HTTP d'écoute",
      "Un mock de chaque provider"
    ],
    "correctIndex": 0,
    "explanation": "compile() instancie le module de test et son graphe de dépendances. Le module résultant fournit get() pour récupérer les instances de provider.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Pourquoi utiliser overrideProvider() sur un TestingModuleBuilder ?",
    "options": [
      "Pour ajouter une nouvelle route à l'exécution",
      "Pour changer le port HTTP",
      "Pour supprimer un module du graphe",
      "Pour remplacer une dépendance réelle par un mock ou un stub avant compilation"
    ],
    "correctIndex": 3,
    "explanation": "overrideProvider() remplace l'implémentation que Nest instanciera pour un jeton, ce qui permet aux tests d'injecter des mocks pour les bases de données et services externes.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Quelle bibliothèque s'associe couramment à app.getHttpServer() pour les tests e2e Nest ?",
    "options": [
      "Jest uniquement",
      "supertest",
      "Mocha",
      "TypeORM"
    ],
    "correctIndex": 1,
    "explanation": "supertest envoie de vraies requêtes HTTP à l'application Nest via son serveur HTTP sous-jacent, ce qui permet aux tests e2e d'exercer tout le pipeline de requêtes.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Pourquoi appeler app.init() avant de faire des requêtes dans un test e2e ?",
    "options": [
      "Il installe uniquement des middlewares tiers",
      "Il compile TypeScript",
      "Il amorce l'application et exécute les hooks de cycle de vie sans lier de port",
      "Il vide la base de données"
    ],
    "correctIndex": 2,
    "explanation": "app.init() initialise l'application pour que des hooks comme onModuleInit s'exécutent et que les routes soient prêtes, sans écouteur réseau réel. app.close() le démonte ensuite.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Quelle commande CLI échafaude un nouveau projet NestJS ?",
    "options": [
      "nest new project-name",
      "nest start project-name",
      "nest g module project-name",
      "nest build project-name"
    ],
    "correctIndex": 0,
    "explanation": "nest new crée un projet de départ avec la configuration et un module racine. Il installe optionnellement les dépendances avec le gestionnaire de paquets choisi.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Que fait nest g service cats par défaut ?",
    "options": [
      "Supprime le module cats",
      "Démarre l'application avec le débogage activé",
      "Génère une migration de base de données",
      "Crée CatsService et l'enregistre dans CatsModule"
    ],
    "correctIndex": 3,
    "explanation": "Le schéma generate service crée le fichier du provider et met à jour le module le plus proche pour enregistrer le service. Un fichier spec correspondant est aussi généré.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "providers"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Que fait nest start --watch ?",
    "options": [
      "Exécute les tests une fois puis s'arrête",
      "Reconstruit et redémarre l'application quand les fichiers source changent",
      "Désactive toute la journalisation",
      "Génère la documentation OpenAPI"
    ],
    "correctIndex": 1,
    "explanation": "Le mode watch surveille les fichiers source et recompile et redémarre le serveur à chaque changement. Il repose sur la compilation TypeScript incrémentale.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Que fait @ApiTags(\"users\") de @nestjs/swagger ?",
    "options": [
      "Crée une nouvelle collection de base de données",
      "Valide le corps de la requête",
      "Regroupe les opérations du contrôleur sous une étiquette dans le document OpenAPI",
      "Ajoute un guard global"
    ],
    "correctIndex": 2,
    "explanation": "Les décorateurs Swagger ajoutent des métadonnées consommées lors de la construction du document OpenAPI. Les étiquettes regroupent les endpoints liés dans la documentation générée.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Quel package génère la documentation OpenAPI à partir des métadonnées Nest ?",
    "options": [
      "@nestjs/swagger",
      "@nestjs/docs",
      "@nestjs/openapi",
      "swagger-ui-express uniquement"
    ],
    "correctIndex": 0,
    "explanation": "@nestjs/swagger fournit les décorateurs et SwaggerModule utilisés pour construire un document OpenAPI. SwaggerModule.setup() peut ensuite servir une UI pour ce document.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "À quoi sert un DocumentBuilder dans la configuration OpenAPI de NestJS ?",
    "options": [
      "À créer un pipe de validation",
      "À enregistrer des gateways WebSocket",
      "À générer des schémas CLI",
      "À définir des métadonnées comme le titre, la description et la version du document"
    ],
    "correctIndex": 3,
    "explanation": "DocumentBuilder collecte les métadonnées de haut niveau du document et est passé à SwaggerModule.createDocument(). Il ne crée pas lui-même de routes.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Quel décorateur enregistre une méthode comme handler de message de microservice ?",
    "options": [
      "@Get()",
      "@MessagePattern()",
      "@EventPattern()",
      "@SubscribeMessage()"
    ],
    "correctIndex": 1,
    "explanation": "@MessagePattern() lie un modèle de message requête-réponse à un handler. @EventPattern() sert à la communication événementielle sans réponse.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un ClientProxy dans les microservices NestJS ?",
    "options": [
      "Un contrôleur HTTP local",
      "Un repository de base de données",
      "Une abstraction pour envoyer des messages à un microservice",
      "Un adaptateur de gateway WebSocket"
    ],
    "correctIndex": 2,
    "explanation": "Un ClientProxy, obtenu via ClientsModule ou ClientProxyFactory, expose send() pour le requête-réponse et emit() pour les événements sur le transport choisi.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Quelle énumération choisit le transport pour un client et un serveur de microservice Nest ?",
    "options": [
      "Transport",
      "Protocol",
      "Pattern",
      "Adapter"
    ],
    "correctIndex": 0,
    "explanation": "L'énumération Transport de @nestjs/microservices inclut TCP, REDIS, NATS, MQTT, AMQP, KAFKA, GRPC et RMQ. Le client et le serveur doivent s'accorder dessus.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Que fournit ExecutionContext aux guards et aux interceptors ?",
    "options": [
      "L'objet réponse uniquement",
      "Un descripteur de transaction de base de données",
      "Le schéma OpenAPI généré",
      "Des détails sur l'exécution courante tels que la classe, le handler et le type de contexte"
    ],
    "correctIndex": 3,
    "explanation": "ExecutionContext étend ArgumentsHost et ajoute getClass() et getHandler(). Il offre aussi switchToHttp(), switchToRpc() et switchToWs().",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Quelle méthode d'ExecutionContext expose les arguments RPC dans un handler de microservice ?",
    "options": [
      "switchToHttp()",
      "getArgs()",
      "switchToRpc()",
      "switchToWs()"
    ],
    "correctIndex": 2,
    "explanation": "switchToRpc() renvoie un RpcArgumentsHost dont getArgs() renvoie les données et le contexte du message de microservice courant.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "microservices"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Quelle méthode donne accès au client et aux données d'un message WebSocket dans un guard ?",
    "options": [
      "switchToWs()",
      "switchToHttp()",
      "switchToRpc()",
      "getClass()"
    ],
    "correctIndex": 0,
    "explanation": "switchToWs() renvoie un WsArgumentsHost avec getClient() et getData(). Les guards fonctionnent entre contextes, donc la bonne méthode de bascule dépend du transport.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "websockets"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Quel code enregistre un filtre d'exception pour toute l'application ?",
    "options": [
      "app.useGlobalFilters(new HttpExceptionFilter())",
      "app.useGlobalPipes(new HttpExceptionFilter())",
      "app.enableGlobalFilters()",
      "@UseGlobalFilters() sur main.ts"
    ],
    "correctIndex": 0,
    "explanation": "useGlobalFilters() applique une instance de filtre à chaque route. Cela peut aussi se faire avec le jeton APP_FILTER dans un module pour l'injection de dépendances.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "À quoi sert le jeton APP_FILTER ?",
    "options": [
      "À démarrer un second serveur HTTP",
      "À lier un filtre à une seule route",
      "À enregistrer un filtre globalement via un provider avec injection de dépendances",
      "À définir un nouveau code de statut HTTP"
    ],
    "correctIndex": 2,
    "explanation": "Fournir un provider avec provide défini à APP_FILTER et useClass défini à MyFilter enregistre le filtre dans toute l'application tout en autorisant l'injection dans le constructeur.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Quand plusieurs filtres d'exception pourraient gérer une erreur, lequel s'exécute ?",
    "options": [
      "Celui enregistré en dernier gagne toujours",
      "Le plus spécifique correspondant à l'exception, du niveau de la méthode jusqu'au niveau global",
      "Ils s'exécutent tous simultanément",
      "Les filtres globaux s'exécutent toujours en premier"
    ],
    "correctIndex": 1,
    "explanation": "Nest vérifie les filtres au niveau de la méthode, puis du contrôleur, puis globaux, et sélectionne le premier dont les métadonnées @Catch() correspondent au type d'exception.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Comment un module peut-il rendre un module importé disponible à ses consommateurs ?",
    "options": [
      "En définissant @Global() sur le provider",
      "En appelant useGlobalFilters()",
      "En important le module deux fois",
      "En listant le module importé dans son tableau exports"
    ],
    "correctIndex": 3,
    "explanation": "Un module peut réexporter les modules qu'il importe : les consommateurs qui importent l'enveloppe accèdent alors aux providers exportés du module interne.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Quel décorateur modifie le code de statut 201 par défaut d'un handler POST ?",
    "options": [
      "@Status()",
      "@HttpCode()",
      "@Code()",
      "@Res()"
    ],
    "correctIndex": 1,
    "explanation": "@HttpCode(200) remplace le statut de succès par défaut d'une route. Il n'affecte que les réponses réussies, pas les erreurs.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Quelle syntaxe de provider construit une dépendance à l'aide d'une fonction fabrique ?",
    "options": [
      "useFactory: () => value",
      "useValue: value",
      "useClass: SomeClass",
      "inject: []"
    ],
    "correctIndex": 0,
    "explanation": "useFactory crée un provider à partir du résultat d'une fonction, avec des jetons inject optionnels listés dans le tableau inject pour les dépendances.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "À quoi sert le décorateur @Inject() dans les paramètres du constructeur ?",
    "options": [
      "À créer une nouvelle route HTTP",
      "À valider un champ du DTO",
      "À injecter un provider via un jeton explicite comme une chaîne ou un symbole",
      "À démarrer un job cron"
    ],
    "correctIndex": 2,
    "explanation": "Nest infère normalement le jeton depuis les métadonnées de type TypeScript. @Inject(TOKEN) fournit le jeton explicitement pour les providers personnalisés.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Quel hook de cycle de vie s'exécute une fois après l'initialisation de tous les modules ?",
    "options": [
      "onApplicationBootstrap",
      "onModuleInit",
      "onModuleDestroy",
      "beforeApplicationShutdown"
    ],
    "correctIndex": 1,
    "explanation": "onModuleInit est appelé après la résolution du module hôte et de ses dépendances. onApplicationBootstrap s'exécute plus tard, une fois tous les modules amorcés.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Dans la configuration de middleware, que précise forRoutes(\"cats\") ?",
    "options": [
      "Le provider qui reçoit la requête",
      "Le code de statut HTTP à renvoyer",
      "Le module à importer",
      "Les routes auxquelles le middleware s'applique"
    ],
    "correctIndex": 3,
    "explanation": "MiddlewareConsumer.apply() définit le middleware et forRoutes() sélectionne les contrôleurs ou chemins pour lesquels il doit s'exécuter.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Quelle option de ValidationPipe convertit automatiquement les valeurs entrantes vers le type DTO déclaré ?",
    "options": [
      "transform: true",
      "whitelist: true",
      "skipMissingProperties: true",
      "forbidNonWhitelisted: true"
    ],
    "correctIndex": 0,
    "explanation": "Avec transform activé, class-transformer convertit les objets simples de la requête en instances de la classe DTO, si bien que les chaînes de paramètres de route peuvent devenir des nombres.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "pipes"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Que fait le TimeoutInterceptor intégré ?",
    "options": [
      "Réessaie une requête échouée",
      "Met les réponses en cache pendant une durée fixe",
      "Lève RequestTimeoutException si le handler dépasse le temps configuré",
      "Journalise chaque en-tête de requête"
    ],
    "correctIndex": 2,
    "explanation": "TimeoutInterceptor fait courir l'Observable du handler contre un minuteur et échoue avec RequestTimeoutException à l'échéance du délai.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Que charge ConfigModule.forRoot() par défaut ?",
    "options": [
      "Uniquement les arguments process.argv",
      "Le fichier .env et les variables d'environnement dans ConfigService",
      "Un schéma JSON pour la validation",
      "Toutes les migrations de base de données"
    ],
    "correctIndex": 1,
    "explanation": "forRoot() charge .env dans process.env et configure ConfigService, qui lit les valeurs avec get(). Il peut aussi valider la configuration chargée.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Quel module fournit la mise en cache dans NestJS ?",
    "options": [
      "MemoryModule",
      "StoreModule",
      "CachingModule",
      "CacheModule"
    ],
    "correctIndex": 3,
    "explanation": "CacheModule.register() configure le gestionnaire de cache, et CACHE_MANAGER peut être injecté pour appeler get() et set().",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Que devient une requête sans en-tête Authorization ?\\n@Injectable()\\nexport class JwtGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    return !!ctx.switchToHttp().getRequest().headers.authorization;\\n  }\\n}\\n@UseGuards(JwtGuard)\\n@Get()\\nme() { return \"secret\"; }",
    "options": [
      "Le handler s'exécute et renvoie \"secret\"",
      "Nest rejette la requête avec ForbiddenException (403)",
      "La requête reste en attente indéfiniment",
      "Le guard est silencieusement ignoré"
    ],
    "correctIndex": 1,
    "explanation": "canActivate() renvoie false quand l'en-tête manque, donc Nest lève ForbiddenException avant d'invoquer le handler.",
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
    "question": "Que Nest attache-t-il à la requête après le succès de cette stratégie ?\\n@Injectable()\\nexport class JwtStrategy extends PassportStrategy(Strategy) {\\n  constructor() { super({ secretOrKey: \"key\" }); }\\n  validate(payload: any) { return { id: payload.sub, name: payload.name }; }\\n}",
    "options": [
      "La chaîne du jeton brut comme req.user",
      "Un objet vide comme req.user",
      "Le payload décodé comme req.headers",
      "L'objet renvoyé par validate() comme req.user"
    ],
    "correctIndex": 3,
    "explanation": "Les stratégies Passport attachent la valeur renvoyée par validate() à req.user. Les contrôleurs peuvent ensuite la lire avec un paramètre @Request().",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Quel rôle peut appeler cette route ?\\nconst ROLES = Reflector.createKey(\"roles\");\\n@SetMetadata(ROLES, [\"admin\"])\\n@UseGuards(RolesGuard)\\n@Get()\\nadminOnly() { return \"ok\"; }\\n// guard reads Reflector.get(ROLES) and compares user roles",
    "options": [
      "Les utilisateurs avec le rôle admin uniquement",
      "Tout utilisateur authentifié",
      "Les utilisateurs anonymes uniquement",
      "Tous les utilisateurs sauf les admins"
    ],
    "correctIndex": 0,
    "explanation": "Les métadonnées déclarent admin comme rôle requis, et le guard refuse l'accès sauf si l'utilisateur courant l'a.",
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
    "question": "Quelle réponse ce guard produit-il pour un utilisateur non admin ?\\n@Injectable()\\nclass RolesGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    const user = ctx.switchToHttp().getRequest().user;\\n    if (user.role !== \"admin\") throw new ForbiddenException();\\n    return true;\\n  }\\n}",
    "options": [
      "200 avec un corps ok",
      "401 Unauthorized",
      "403 Forbidden",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "Lever ForbiddenException depuis un guard court-circuite la requête avec HTTP 403. Le handler de route n'est jamais appelé.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Que reçoit le client après l'envoi d'un message \"chat\" ?\\n@WebSocketGateway()\\nexport class ChatGateway {\\n  @SubscribeMessage(\"chat\")\\n  handle(@MessageBody() text: string): WsResponse<string> {\\n    return { event: \"chatReply\", data: text.toUpperCase() };\\n  }\\n}",
    "options": [
      "Un événement nommé chat avec le texte en minuscules",
      "Un événement nommé chatReply avec le texte en majuscules",
      "Aucune réponse du tout",
      "Un corps de réponse HTTP"
    ],
    "correctIndex": 1,
    "explanation": "Renvoyer un WsResponse indique à Nest d'émettre l'événement nommé avec les données transformées en retour vers le client.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Quel client reçoit le message dans ce handler ?\\n@SubscribeMessage(\"ping\")\\nhandle(@ConnectedSocket() client: Socket, @MessageBody() data: string) {\\n  client.emit(\"pong\", data);\\n  return data;\\n}",
    "options": [
      "Chaque client connecté",
      "Le serveur uniquement",
      "Aucun client, car emit est invalide dans un handler",
      "Uniquement le client qui a envoyé ping"
    ],
    "correctIndex": 3,
    "explanation": "@ConnectedSocket() injecte le socket de la connexion courante, donc emit() cible uniquement ce client. Renvoyer data émet aussi un événement de réponse.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Quel type cette requête GraphQL renvoie-t-elle pour l'id 1 ?\\n@Resolver(() => User)\\nexport class UsersResolver {\\n  @Query(() => User)\\n  user(@Args(\"id\", { type: () => Int }) id: number) {\\n    return { id, name: \"Ann\" };\\n  }\\n}",
    "options": [
      "Un objet User avec id 1 et name Ann",
      "Une liste d'utilisateurs",
      "Un scalaire Int",
      "Null car aucun argument n'a été fourni"
    ],
    "correctIndex": 0,
    "explanation": "@Query(() => User) déclare le type de retour, et @Args() lie l'argument id. Le résolveur renvoie un objet simple au format User.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Quelle opération GraphQL cette méthode expose-t-elle ?\\n@Resolver()\\nexport class CatsResolver {\\n  @Mutation(() => String)\\n  createCat(@Args(\"name\") name: string) {\\n    return \"Created \" + name;\\n  }\\n}",
    "options": [
      "Une requête nommée createCat",
      "Une subscription nommée createCat",
      "Une mutation nommée createCat renvoyant une String",
      "Une route REST POST"
    ],
    "correctIndex": 2,
    "explanation": "@Mutation() place la méthode dans la racine des mutations avec le type de retour donné. Le nom de la méthode devient le nom du champ dans le schéma.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Quand cette méthode s'exécute-t-elle ?\\n@Injectable()\\nexport class ReportsService {\\n  @Cron(\"0 9 * * 1\")\\n  weekly() {\\n    console.log(\"report\");\\n  }\\n}",
    "options": [
      "Chaque jour à 9 h 00",
      "Chaque lundi à 09 h 00",
      "Toutes les heures à l'heure pile",
      "Une fois à 9 h 00 le premier du mois"
    ],
    "correctIndex": 1,
    "explanation": "L'expression cron 0 9 * * 1 signifie minute 0, heure 9, tout jour du mois, tout mois, jour de semaine lundi. ScheduleModule.forRoot() doit être importé.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "À quelle fréquence le nettoyage s'exécute-t-il ?\\n@Injectable()\\nexport class CleanupService {\\n  @Interval(2000)\\n  cleanup() {\\n    console.log(\"tick\");\\n  }\\n}",
    "options": [
      "Une fois après 2 secondes",
      "Toutes les 2 minutes",
      "Uniquement à l'arrivée d'une requête",
      "Toutes les 2 secondes"
    ],
    "correctIndex": 3,
    "explanation": "@Interval(2000) enregistre une tâche répétée d'une période de deux secondes, démarrant après l'initialisation de l'application.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Qu'est-ce qui traite les jobs ajoutés à la file \"email\" ?\\n@Processor(\"email\")\\nexport class EmailConsumer {\\n  @Process(\"welcome\")\\n  async send(job: Job<{ to: string }>) {\\n    return job.data.to;\\n  }\\n}",
    "options": [
      "La méthode send pour les jobs nommés welcome sur la file email",
      "Toute méthode @Process de l'application",
      "Le décorateur @Processor lui-même",
      "Uniquement les jobs nommés email"
    ],
    "correctIndex": 0,
    "explanation": "@Processor(\"email\") lie la classe à cette file et @Process(\"welcome\") sélectionne le nom de job traité par send().",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Quel est l'effet de cet appel ?\\n@Injectable()\\nexport class Mailer {\\n  constructor(@InjectQueue(\"email\") private queue: Queue) {}\\n  send(to: string) {\\n    return this.queue.add(\"welcome\", { to });\\n  }\\n}",
    "options": [
      "Il envoie un e-mail immédiatement et bloque",
      "Il supprime tous les jobs de la file",
      "Il met en file un job welcome avec le payload to",
      "Il enregistre un nouveau processeur"
    ],
    "correctIndex": 2,
    "explanation": "InjectQueue fournit un handle client, et add() pousse un job nommé avec ses données dans la file pour un traitement asynchrone.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Quel service le module de test compilé injecte-t-il dans UsersService ?\\nconst module = await Test.createTestingModule({\\n  providers: [UsersService, { provide: DB, useValue: realDb }]\\n}).overrideProvider(DB).useValue(fakeDb).compile();",
    "options": [
      "realDb",
      "fakeDb",
      "Undefined, car DB n'est pas une classe",
      "Une nouvelle instance de DB"
    ],
    "correctIndex": 1,
    "explanation": "overrideProvider() remplace la définition d'origine du provider avant la compilation, donc la fausse base de données est injectée dans UsersService.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "dependency-injection"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Que renvoie module.get(UsersService) ?\\nconst module = await Test.createTestingModule({\\n  providers: [UsersService]\\n}).compile();\\nconst service = module.get(UsersService);",
    "options": [
      "Une promesse qui ne se résout jamais",
      "Le constructeur de la classe lui-même",
      "Le builder du module de test",
      "L'instance instanciée de UsersService"
    ],
    "correctIndex": 3,
    "explanation": "get() récupère une instance de provider depuis le module de test compilé, une fois son graphe de dépendances instancié.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Que vérifie ce test e2e ?\\nconst app = moduleFixture.createNestApplication();\\nawait app.init();\\nawait request(app.getHttpServer()).get(\"/cats\").expect(200);\\nawait app.close();",
    "options": [
      "Que GET /cats répond avec le statut 200",
      "Que POST /cats renvoie 201",
      "Que l'application écoute sur le port 3000",
      "Que la base de données est vide"
    ],
    "correctIndex": 0,
    "explanation": "supertest envoie GET /cats au serveur HTTP Nest et attend une réponse 200. app.init() prépare l'application sans lier de port.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Pourquoi appeler app.close() à la fin d'un test e2e ?\\nawait request(app.getHttpServer()).get(\"/health\").expect(200);\\nawait app.close();",
    "options": [
      "Pour supprimer tous les fichiers de test",
      "Pour redémarrer l'application",
      "Pour exécuter les hooks d'arrêt et libérer les ressources",
      "Pour vider le cache HTTP"
    ],
    "correctIndex": 2,
    "explanation": "close() déclenche les hooks onModuleDestroy et beforeApplicationShutdown et libère les handles ouverts comme les connexions à la base et les minuteurs.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Quel schéma CLI a créé ce fichier ?\\nimport { Injectable } from \"@nestjs/common\";\\nexport class CatsService {\\n  findAll() { return [\"cat\"]; }\\n}",
    "options": [
      "nest g module cats",
      "nest g service cats",
      "nest g controller cats",
      "nest new cats"
    ],
    "correctIndex": 1,
    "explanation": "Le schéma service génère une classe @Injectable avec un fichier spec correspondant et l'enregistre dans le module. Les autres schémas produisent des gabarits différents.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "providers"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Quelle commande génère ensemble un contrôleur CRUD, un service, des DTO et un module ?\\n@Controller(\"cats\")\\nexport class CatsController {\\n  constructor(private readonly catsService: CatsService) {}\\n}",
    "options": [
      "nest g controller cats --crud",
      "nest g service cats --full",
      "nest build cats",
      "nest g resource cats"
    ],
    "correctIndex": 3,
    "explanation": "nest g resource échafaude une ressource REST complète avec contrôleur, service, DTO, entité et module, avec des options pour GraphQL ou les microservices.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Quelles métadonnées ce DTO ajoute-t-il au document OpenAPI ?\\nclass CreateUserDto {\\n  @ApiProperty({ example: \"a@b.com\" })\\n  email: string;\\n}\\n@Post()\\ncreate(@Body() dto: CreateUserDto) {}",
    "options": [
      "Une propriété email avec un exemple dans le schéma de requête",
      "Un paramètre de route nommé email",
      "Une règle de validation rejetant les e-mails invalides",
      "Une nouvelle étiquette globale"
    ],
    "correctIndex": 0,
    "explanation": "@ApiProperty() décrit un champ du DTO dans le schéma généré, notamment son type et un exemple. Il ne fait pas de validation à l'exécution.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "dto"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Que fait SwaggerModule.setup(\"api\", app, document) ?\\nconst doc = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle(\"API\").build());\\nSwaggerModule.setup(\"api\", app, doc);",
    "options": [
      "Enregistre un pipe de validation",
      "Crée un nouveau microservice",
      "Sert l'UI Swagger et le document JSON sur /api",
      "Modifie le port de l'application"
    ],
    "correctIndex": 2,
    "explanation": "setup() monte l'UI Swagger au chemin donné et y expose le document JSON OpenAPI. createDocument() construit le document à partir des métadonnées de l'application.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Quel modèle ce handler de microservice accepte-t-il ?\\n@Controller()\\nexport class MathController {\\n  @MessagePattern(\"sum\")\\n  sum(@Payload() data: number[]) {\\n    return data.reduce((a, b) => a + b, 0);\\n  }\\n}",
    "options": [
      "HTTP GET /sum",
      "Les messages \"sum\" avec un payload tableau",
      "L'événement WebSocket \"sum\"",
      "Le calendrier cron nommé sum"
    ],
    "correctIndex": 1,
    "explanation": "@MessagePattern() correspond aux messages avec le modèle \"sum\" et @Payload() injecte les données transmises. La valeur renvoyée est adressée en réponse.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Que renvoie client.send(\"sum\", [1, 2, 3]) ?\\n@Injectable()\\nexport class Gateway {\\n  constructor(@Inject(\"MATH\") private client: ClientProxy) {}\\n  total() {\\n    return this.client.send(\"sum\", [1, 2, 3]);\\n  }\\n}",
    "options": [
      "Le nombre 6 immédiatement",
      "Une Promise de undefined",
      "Une nouvelle instance de microservice",
      "Un Observable qui émet la réponse du handler"
    ],
    "correctIndex": 3,
    "explanation": "send() renvoie un Observable pour la messagerie requête-réponse. S'y abonner livre la réponse produite par le handler de message correspondant.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Quelle propriété ce guard vérifie-t-il ?\\n@Injectable()\\nclass HeaderGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    const req = ctx.switchToHttp().getRequest();\\n    return req.headers[\"x-api-key\"] === \"secret\";\\n  }\\n}",
    "options": [
      "L'en-tête de requête x-api-key",
      "Le code de statut de la réponse",
      "Le nom de la classe du contrôleur",
      "L'id du client WebSocket"
    ],
    "correctIndex": 0,
    "explanation": "switchToHttp().getRequest() donne accès aux en-têtes, donc le guard n'autorise la requête que si l'en-tête correspond à la valeur attendue.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Que renvoie ctx.getHandler() dans un interceptor ?\\n@Injectable()\\nclass LogInterceptor implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    console.log(ctx.getClass().name, ctx.getHandler().name);\\n    return next.handle();\\n  }\\n}",
    "options": [
      "L'objet requête HTTP",
      "Une instance Reflector",
      "La référence de la méthode du contrôleur",
      "L'Observable renvoyé"
    ],
    "correctIndex": 2,
    "explanation": "getHandler() renvoie la fonction du handler de route et getClass() renvoie la classe du contrôleur, ce qui sert à la logique basée sur les métadonnées.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "interceptors"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Comment ce filtre est-il rendu global ?\\n@Catch(HttpException)\\nclass HttpFilter implements ExceptionFilter {\\n  catch(ex: HttpException, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(ex.getStatus()).send();\\n  }\\n}\\n@Module({ providers: [{ provide: APP_FILTER, useClass: HttpFilter }] })",
    "options": [
      "En ajoutant @UseFilters(HttpFilter) à main.ts",
      "Le provider APP_FILTER l'enregistre déjà dans toute l'application",
      "En appelant app.useGlobalPipes()",
      "Il est global automatiquement car @Catch est présent"
    ],
    "correctIndex": 1,
    "explanation": "APP_FILTER enregistre le filtre pour toute l'application tout en laissant Nest injecter ses dépendances. @Catch seul ne déclare que les exceptions qu'il gère.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Quelles exceptions ce filtre gère-t-il ?\\n@Catch()\\nclass AllFilter implements ExceptionFilter {\\n  catch(exception: unknown, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(500).send(\"error\");\\n  }\\n}",
    "options": [
      "HttpException uniquement",
      "Les instances de Error uniquement",
      "Rien tant qu'un statut n'est pas passé",
      "Chaque exception levée"
    ],
    "correctIndex": 3,
    "explanation": "Un @Catch() vide correspond à tous les types d'exception, ce qui en fait un filtre attrape-tout. Des classes précises peuvent être passées pour resserrer la correspondance.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Que fournit ce module de configuration ?\\n@Module({})\\nexport class ConfigModule {\\n  static forRoot(name: string): DynamicModule {\\n    return { module: ConfigModule, providers: [{ provide: \"NAME\", useValue: name }], exports: [\"NAME\"] };\\n  }\\n}",
    "options": [
      "Des providers créés à l'enregistrement et exportés aux importateurs",
      "Une instance singleton de ConfigModule",
      "Un nouveau filtre global",
      "Une route HTTP pour la configuration"
    ],
    "correctIndex": 0,
    "explanation": "Un module dynamique renvoie un objet DynamicModule dont les providers et exports sont calculés à partir des arguments passés à forRoot().",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "dependency-injection"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Quelle valeur est injectée comme CONNECTION ?\\n@Module({\\n  providers: [\\n    { provide: \"CONFIG\", useValue: { url: \"db\" } },\\n    { provide: \"CONNECTION\", inject: [\"CONFIG\"], useFactory: (c) => c.url }\\n  ]\\n})",
    "options": [
      "Une instance de CONFIG",
      "undefined",
      "La chaîne \"db\"",
      "La classe du module"
    ],
    "correctIndex": 2,
    "explanation": "useFactory reçoit la valeur CONFIG injectée et renvoie sa propriété url, donc le jeton CONNECTION se résout en la chaîne \"db\".",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Que se passe-t-il quand ce service n'a pas de jeton CACHE ?\\n@Injectable()\\nexport class Service {\\n  constructor(@Optional() @Inject(\"CACHE\") private cache: any) {}\\n  read() { return this.cache ? this.cache.get(\"k\") : null; }\\n}",
    "options": [
      "Le module échoue à la compilation",
      "Nest injecte undefined et read() renvoie null",
      "Un cache par défaut est créé automatiquement",
      "Le constructeur lève TypeError"
    ],
    "correctIndex": 1,
    "explanation": "@Optional() indique à Nest de ne pas lever d'erreur quand une dépendance manque : le paramètre vaut donc undefined et la clause de garde renvoie null.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Quand ce hook s'exécute-t-il ?\\n@Injectable()\\nexport class DbService implements OnApplicationShutdown {\\n  onApplicationShutdown(signal?: string) {\\n    console.log(\"closing\", signal);\\n  }\\n}",
    "options": [
      "Juste après onModuleInit",
      "Avant chaque requête",
      "Quand un pipe lève une erreur",
      "Lors de l'arrêt de l'application"
    ],
    "correctIndex": 3,
    "explanation": "OnApplicationShutdown est invoqué pendant app.close() ou un signal de terminaison, après les hooks onModuleDestroy et beforeApplicationShutdown.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Quel est le type de id dans ce handler pour GET /cats/abc ?\\n@Get(\":id\")\\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\\n  return typeof id;\\n}",
    "options": [
      "Le handler n'est pas appelé car une erreur 400 est levée",
      "\"number\"",
      "\"string\"",
      "\"undefined\""
    ],
    "correctIndex": 0,
    "explanation": "ParseIntPipe tente la conversion et lève BadRequestException pour \"abc\", donc le handler ne s'exécute jamais et le client reçoit un 400.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "routing"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Que reçoit le handler pour un corps { name: \"Ann\", role: \"admin\" } ?\\nclass Dto { @IsString() name: string; }\\n@Post()\\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: Dto) {\\n  return dto;\\n}",
    "options": [
      "name et role tous les deux",
      "role uniquement",
      "name uniquement",
      "Un objet vide"
    ],
    "correctIndex": 2,
    "explanation": "La whitelist supprime les propriétés sans décorateur de validation : role est retiré et le handler reçoit un objet ne contenant que name.",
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
    "question": "Quels champs apparaissent dans la réponse ?\\nclass UserDto {\\n  @Exclude() password: string;\\n  @Expose() name: string;\\n}\\n@UseInterceptors(ClassSerializerInterceptor)\\n@Get()\\nme() { return Object.assign(new UserDto(), { password: \"x\", name: \"Ann\" }); }",
    "options": [
      "name et password",
      "name uniquement",
      "password uniquement",
      "Aucun des deux champs"
    ],
    "correctIndex": 1,
    "explanation": "ClassSerializerInterceptor applique les métadonnées de class-transformer : password est exclue et name est exposé dans la réponse sérialisée.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Quel statut ce filtre envoie-t-il pour NotFoundException ?\\n@Catch(HttpException)\\nclass Filter implements ExceptionFilter {\\n  catch(ex: HttpException, host: ArgumentsHost) {\\n    host.switchToHttp().getResponse().status(ex.getStatus()).send(\"missing\");\\n  }\\n}",
    "options": [
      "200",
      "400",
      "500",
      "404"
    ],
    "correctIndex": 3,
    "explanation": "NotFoundException porte le statut 404 et getStatus() le renvoie, donc le filtre répond avec 404 et le corps \"missing\".",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters",
      "global-filters"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Quel est le corps de la réponse ?\\n@Injectable()\\nclass Wrap implements NestInterceptor {\\n  intercept(ctx: ExecutionContext, next: CallHandler) {\\n    return next.handle().pipe(map(data => ({ data, ok: true })));\\n  }\\n}\\n@UseInterceptors(Wrap)\\n@Get()\\nlist() { return [1, 2]; }",
    "options": [
      "{ data: [1, 2], ok: true }",
      "[1, 2]",
      "{ ok: true }",
      "Un corps vide"
    ],
    "correctIndex": 0,
    "explanation": "L'interceptor transforme le résultat du handler en l'enveloppant : le client reçoit un objet avec le tableau dans data et ok défini à true.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Que renvoie-t-on à un client sans jeton ?\\n@Injectable()\\nclass TokenGuard implements CanActivate {\\n  canActivate(ctx: ExecutionContext) {\\n    return !!ctx.switchToHttp().getRequest().headers.token;\\n  }\\n}\\n@UseGuards(TokenGuard)\\n@Get()\\nsecret() { return \"ok\"; }",
    "options": [
      "200 avec \"ok\"",
      "404 Not Found",
      "403 Forbidden",
      "Une réponse 200 vide"
    ],
    "correctIndex": 2,
    "explanation": "Une valeur false fait lever ForbiddenException par Nest, donc le handler ne s'exécute jamais et le client reçoit une réponse 403.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "execution-context"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Pour quelles routes ce middleware s'exécute-t-il ?\\nexport class AppModule implements NestModule {\\n  configure(c: MiddlewareConsumer) {\\n    c.apply(Logger).forRoutes({ path: \"cats\", method: RequestMethod.GET });\\n  }\\n}",
    "options": [
      "Toutes les routes",
      "POST /cats uniquement",
      "GET /cats uniquement",
      "Aucune route"
    ],
    "correctIndex": 2,
    "explanation": "Passer un objet de route avec path et method limite le middleware à cette combinaison précise de méthode HTTP et de chemin.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Que renvoie ce handler pour GET /items/12 ?\\n@Controller(\"items\")\\nexport class ItemsController {\\n  @Get(\":id\")\\n  get(@Param(\"id\", ParseIntPipe) id: number) {\\n    return id + 1;\\n  }\\n}",
    "options": [
      "\"121\"",
      "12",
      "NaN",
      "13"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe convertit la chaîne de route \"12\" en nombre 12, donc l'ajout de 1 renvoie le nombre 13.",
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
    "question": "Quel décorateur lit la requête Express brute ?\\n@Get()\\nread(@Req() req: Request, @Res() res: Response) {\\n  res.status(200).json({ agent: req.headers[\"user-agent\"] });\\n}",
    "options": [
      "@Request() ou @Req()",
      "@Body()",
      "@Query()",
      "@Session()"
    ],
    "correctIndex": 0,
    "explanation": "@Req() est un alias de @Request() et injecte l'objet requête de la plateforme, tandis que @Res() donne le contrôle complet de la réponse.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "À quoi se résout le paramètre @User() ?\\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\\n  const req = ctx.switchToHttp().getRequest();\\n  return data ? req.user[data] : req.user;\\n});\\n@Get()\\nme(@User(\"name\") name: string) { return name; }",
    "options": [
      "L'objet requête entier",
      "L'objet réponse",
      "La propriété name de req.user",
      "Une nouvelle instance d'utilisateur"
    ],
    "correctIndex": 2,
    "explanation": "La fabrique reçoit les données passées au décorateur et le contexte d'exécution, donc @User(\"name\") renvoie req.user.name.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Que fait ce code d'amorçage ?\\nconst app = await NestFactory.create(AppModule);\\napp.enableCors();\\nawait app.listen(3000);",
    "options": [
      "Crée un contexte d'application sans HTTP",
      "Crée une application HTTP, active CORS et écoute sur le port 3000",
      "Génère un nouveau module",
      "Exécute les tests unitaires"
    ],
    "correctIndex": 1,
    "explanation": "NestFactory.create() construit l'application à partir du module racine, enableCors() configure les en-têtes CORS et listen() démarre le serveur HTTP.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "modules"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Quels messages sont émis par défaut ?\\nconst logger = new Logger(\"MyService\");\\nlogger.log(\"started\");\\nlogger.debug(\"details\");\\nlogger.error(\"failed\");",
    "options": [
      "error uniquement",
      "log et error uniquement",
      "Rien en production",
      "log, debug et error"
    ],
    "correctIndex": 3,
    "explanation": "Les niveaux du logger par défaut incluent log, error, warn, debug et verbose, donc les trois appels produisent une sortie sauf restriction des niveaux.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Que renvoie get<string>(\"PORT\", \"3000\") quand PORT n'est pas défini ?\\n@Injectable()\\nexport class AppService {\\n  constructor(private config: ConfigService) {}\\n  port() { return this.config.get<string>(\"PORT\", \"3000\"); }\\n}",
    "options": [
      "La chaîne \"3000\"",
      "undefined",
      "Une erreur est levée",
      "Le nombre 3000"
    ],
    "correctIndex": 0,
    "explanation": "ConfigService.get() renvoie la valeur par défaut fournie quand la clé manque, et le type générique ne convertit pas la chaîne.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Que fait ce code après un échec de cache (cache miss) ?\\nconstructor(@Inject(CACHE_MANAGER) private cache: Cache) {}\\nasync get() {\\n  const hit = await this.cache.get(\"key\");\\n  if (!hit) await this.cache.set(\"key\", \"value\", 1000);\\n  return hit || \"value\";\\n}",
    "options": [
      "Lève une erreur en cas d'échec",
      "Supprime la clé",
      "Stocke \"value\" avec un TTL de 1000 unités et le renvoie",
      "Renvoie undefined"
    ],
    "correctIndex": 2,
    "explanation": "En cas d'échec, set() stocke la valeur avec le TTL donné et la méthode renvoie la valeur de repli. Sinon, get() renvoie la valeur en cache.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Quel repository est injecté ici ?\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\\n  all() { return this.repo.find(); }\\n}",
    "options": [
      "Un modèle Mongoose",
      "Le repository TypeORM pour l'entité Cat",
      "Un client Prisma",
      "Une connexion brute à la base de données"
    ],
    "correctIndex": 1,
    "explanation": "@InjectRepository() résout le jeton Repository TypeORM enregistré par TypeOrmModule.forFeature() pour l'entité donnée.",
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
    "question": "Que renvoie cet appel Prisma ?\\n@Injectable()\\nexport class UsersService {\\n  constructor(private prisma: PrismaService) {}\\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\\n}",
    "options": [
      "Tous les utilisateurs, y compris les inactifs",
      "Un seul utilisateur",
      "Une chaîne SQL brute",
      "Les utilisateurs actifs uniquement"
    ],
    "correctIndex": 3,
    "explanation": "findMany() renvoie les enregistrements correspondants, et le filtre where restreint le résultat aux utilisateurs dont le champ active vaut true.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Quel modèle est injecté dans ce service ?\\n@Injectable()\\nexport class CatsService {\\n  constructor(@InjectModel(Cat.name) private model: Model<Cat>) {}\\n  all() { return this.model.find().exec(); }\\n}",
    "options": [
      "Le modèle Mongoose enregistré pour Cat",
      "Un repository TypeORM",
      "Une instance Sequelize",
      "Un délégué Prisma"
    ],
    "correctIndex": 0,
    "explanation": "@InjectModel(Cat.name) résout le jeton de modèle Mongoose créé par MongooseModule.forFeature(), permettant les requêtes de documents.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Que se passe-t-il si la deuxième opération échoue ?\\nawait this.dataSource.transaction(async (manager) => {\\n  await manager.save(account1);\\n  await manager.save(account2);\\n});",
    "options": [
      "Seul le premier save est conservé",
      "Les deux saves sont validés",
      "Les deux saves sont annulés",
      "L'erreur est ignorée"
    ],
    "correctIndex": 2,
    "explanation": "Une transaction par rappel annule tous les changements en cas de rejet : l'échec du deuxième save annule donc aussi le premier.",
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
    "question": "Que fait cet appel au repository ?\\nasync create() {\\n  const cat = this.repo.create({ name: \"Milo\" });\\n  return this.repo.save(cat);\\n}",
    "options": [
      "Construit uniquement une entité en mémoire",
      "Persiste une nouvelle ligne Cat et la renvoie",
      "Supprime les chats existants",
      "Démarre manuellement une transaction"
    ],
    "correctIndex": 1,
    "explanation": "create() construit une instance d'entité et save() la persiste, insérant une nouvelle ligne car l'entité n'a pas encore de clé primaire.",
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
    "question": "Quel est l'effet de ce code d'amorçage ?\\nconst app = await NestFactory.create(AppModule);\\napp.setGlobalPrefix(\"api\");\\nawait app.listen(3000);",
    "options": [
      "Les routes sont servies sur le port 3000 sans préfixe",
      "L'application exécute des tests à la place",
      "Seuls les filtres globaux sont enregistrés",
      "Les routes sont servies sous /api sur le port 3000"
    ],
    "correctIndex": 3,
    "explanation": "setGlobalPrefix() préfixe chaque chemin de route avec /api, et listen() démarre le serveur HTTP sur le port 3000.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "routing"
    ]
  }
];
