// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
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
    "question": "Que ce code enregistre-t-il ?\n\n```\n@Module({\n  controllers: [AppController],\n  providers: [AppService]\n})\nexport class AppModule {}\n```",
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
    "question": "Quelle requête HTTP findOne gère-t-il ?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get(\":id\")\n  findOne() { return \"one\"; }\n}\n```",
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
    "question": "Que se passe-t-il pour GET /files/any/path ?\n\n```\n@Controller(\"files\")\nexport class FilesController {\n  @Get(\"*\")\n  wildcard() { return \"fallback\"; }\n}\n```",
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
    "question": "Que les autres providers de ce module peuvent-ils injecter ?\n\n```\n@Module({\n  providers: [{ provide: \"CONFIG\", useValue: { debug: true } }]\n})\nexport class AppModule {}\n```",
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
    "question": "Que doit-il y avoir pour que ce service puisse être construit ?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(private readonly repo: CatRepository) {}\n}\n```",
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
    "question": "Que reçoit un controller lorsqu'il appelle add(2, 3) sur un CalcService injecté ?\n\n```\n@Injectable()\nexport class CalcService {\n  add(a: number, b: number) { return a + b; }\n}\n```",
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
    "question": "Quel est l'effet de ce code d'amorçage ?\n\n```\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  await app.listen(3000);\n}\nbootstrap();\n```",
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
    "question": "Quand ready est-il journalisé par ce service ?\n\n```\n@Injectable()\nexport class CacheService implements OnModuleInit {\n  onModuleInit() { console.log(\"ready\"); }\n}\n```",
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
    "question": "Que se passe-t-il lorsque ce middleware est appliqué à une route ?\n\n```\nexport function logger(req: Request, res: Response, next: NextFunction) {\n  console.log(req.method);\n  next();\n}\n```",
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
    "question": "Que renvoie GET /items/42 ?\n\n```\n@Get(\":id\")\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\n  return typeof id;\n}\n```",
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
    "question": "Que se passe-t-il pour les requêtes protégées par ce guard ?\n\n```\n@Injectable()\nexport class AuthGuard implements CanActivate {\n  canActivate() { return false; }\n}\n```",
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
    "question": "Que fournit @User() à un gestionnaire ?\n\n```\nexport const User = createParamDecorator(\n  (_data: unknown, ctx: ExecutionContext) => {\n    const req = ctx.switchToHttp().getRequest();\n    return req.user;\n  }\n);\n```",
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
    "question": "Que renvoie read pour une requête avec Host: example.com ?\n\n```\n@Get(\"headers\")\nread(@Headers(\"host\") host: string) {\n  return host;\n}\n```",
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
    "question": "Avec un ValidationPipe global actif, que se passe-t-il lorsque email est invalide ?\n\n```\nexport class CreateUserDto {\n  @IsEmail()\n  email: string;\n}\n```",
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
    "question": "Que fait cette option de pipe ?\n\n```\napp.useGlobalPipes(new ValidationPipe({ whitelist: true }));\n```",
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
    "question": "Avec ClassSerializerInterceptor activé, qu'est-ce qui est sérialisé ?\n\n```\nexport class UserDto {\n  @Exclude()\n  password: string;\n  @Expose()\n  name: string;\n}\n```",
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
    "question": "Quel code de statut Nest envoie-t-il par défaut ?\n\n```\n@Get()\nfind() {\n  throw new NotFoundException(\"missing\");\n}\n```",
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
    "question": "Quel effet cet interceptor a-t-il sur la réponse ?\n\n```\nexport class TimingInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(tap((v) => v));\n  }\n}\n```",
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
    "question": "Que fait cette configuration de module ?\n\n```\n@Module({\n  imports: [TypeOrmModule.forRoot({ type: \"sqlite\", database: \"db.sqlite\", autoLoadEntities: true })]\n})\nexport class AppModule {}\n```",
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
    "question": "Quel enregistrement de provider est requis pour que ce constructeur se résolve ?\n\n```\n@Injectable()\nexport class UserService {\n  constructor(@InjectRepository(User) private repo: Repository<User>) {}\n}\n```",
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
    "question": "Que fait ce service au démarrage ?\n\n```\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleInit {\n  async onModuleInit() { await this.$connect(); }\n}\n```",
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
    "question": "Que le modèle injecté permet-il au service de faire ?\n\n```\nconstructor(@InjectModel(Cat.name) private model: Model<Cat>) {}\n```",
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
    "question": "Quel est le type le plus probable de user ?\n\n```\nconst user = await this.repo.findOne({ where: { id: 1 } });\n```",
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
    "question": "Que se passe-t-il si le deuxième save lève une exception ?\n\n```\nawait this.dataSource.manager.transaction(async (manager) => {\n  await manager.save(a);\n  await manager.save(b);\n});\n```",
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
    "question": "Que contient value lorsque la clé est absente ?\n\n```\nconst value = await this.cacheManager.get(\"key\");\n```",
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
    "question": "Où ConfigService lit-il généralement PORT ?\n\n```\nconstructor(private config: ConfigService) {}\ngetPort() { return this.config.get<string>(\"PORT\"); }\n```",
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
    "question": "Qu'est-ce qui est inclus dans la sortie de journal par défaut ?\n\n```\nprivate readonly logger = new Logger(CatsService.name);\nthis.logger.log(\"created\");\n```",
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
    "question": "Dans une stratégie JWT Passport, où l'objet renvoyé est-il placé ?\n\n```\nasync validate(payload: any) {\n  return { userId: payload.sub, username: payload.username };\n}\n```",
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
    "question": "Que signifie renvoyer true ici ?\n\n```\nconst roles = this.reflector.get<string[]>(\"roles\", context.getHandler());\nif (!roles) return true;\n```",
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
    "question": "Que se passe-t-il lorsqu'un client émet chat avec hello ?\n\n```\n@SubscribeMessage(\"chat\")\nhandleMessage(@MessageBody() data: string) {\n  return data;\n}\n```",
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
    "question": "Que définit ce resolver ?\n\n```\n@Resolver(() => Cat)\nexport class CatsResolver {\n  @Query(() => [Cat])\n  cats() { return []; }\n}\n```",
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
    "question": "À quelle fréquence handleCron s'exécute-t-il ?\n\n```\n@Cron(\"0 * * * *\")\nhandleCron() {\n  console.log(\"tick\");\n}\n```",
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
    "question": "Que fait cet appel ?\n\n```\nawait this.emailQueue.add(\"welcome\", { userId: 42 });\n```",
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
    "question": "Que renvoie module.get(CalcService) ?\n\n```\nconst module = await Test.createTestingModule({ providers: [CalcService] }).compile();\nconst service = module.get(CalcService);\n```",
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
    "question": "Que fait ce test de bout en bout ?\n\n```\nconst res = await request(app.getHttpServer())\n  .get(\"/cats\")\n  .expect(200);\n```",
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
    "question": "Quelle commande CLI a créé cette classe de module vide ?\n\n```\n// nest g module users\n@Module({})\nexport class UsersModule {}\n```",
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
    "question": "Où la documentation générée est-elle servie ?\n\n```\nconst document = SwaggerModule.createDocument(app, config);\nSwaggerModule.setup(\"api\", app, document);\n```",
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
    "question": "Que fait ce gestionnaire de microservice ?\n\n```\n@MessagePattern(\"sum\")\nsum(@Payload() data: number[]) {\n  return data.reduce((a, b) => a + b, 0);\n}\n```",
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
    "question": "Que ce code obtient-il dans un guard HTTP ?\n\n```\nconst http = context.switchToHttp();\nconst req = http.getRequest();\n```",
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
    "question": "Quel est l'effet de cette ligne d'amorçage ?\n\n```\napp.useGlobalFilters(new AllExceptionsFilter());\n```",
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
    "question": "Quel est l'objectif de cette méthode forRoot ?\n\n```\nstatic forRoot(options: Options): DynamicModule {\n  return { module: LibModule, providers: [{ provide: OPTIONS, useValue: options }], exports: [OPTIONS] };\n}\n```",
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
    "question": "Que renvoie create pour un corps POST avec name Ana ?\n\n```\n@Post()\ncreate(@Body() dto: CreateUserDto) {\n  return dto;\n}\n```",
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
    "question": "Que active transform: true ?\n\n```\napp.useGlobalPipes(new ValidationPipe({ transform: true }));\n```",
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
    "question": "Quand AuthGuard s'exécute-t-il pour GET /me ?\n\n```\n@UseGuards(AuthGuard)\n@Get(\"me\")\nme() { return \"ok\"; }\n```",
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
    "question": "Que se passe-t-il pour une requête sans en-tête d'autorisation ?\n\n```\nexport function auth(req: any, res: any, next: () => void) {\n  if (!req.headers.authorization) return res.status(401).send();\n  next();\n}\n```",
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
    "question": "Que renvoie @CurrentUser(\"id\") ?\n\n```\nexport const CurrentUser = createParamDecorator(\n  (data: string, ctx: ExecutionContext) => {\n    const req = ctx.switchToHttp().getRequest();\n    return data ? req.user[data] : req.user;\n  }\n);\n```",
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
    "question": "Pourquoi Nest n'envoie-t-il pas de valeur de retour de ce gestionnaire ?\n\n```\n@Get(\"download\")\ndownload(@Res() res: Response) {\n  res.download(\"file.txt\");\n}\n```",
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
    "question": "Avec ValidationPipe activé, quelle charge utile passe la validation ?\n\n```\nexport class CreateUserDto {\n  @IsEmail()\n  @IsNotEmpty()\n  email: string;\n}\n```",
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
    "question": "Quand ce hook est-il appelé ?\n\n```\nasync beforeApplicationShutdown(signal?: string) {\n  await this.db.close();\n}\n```",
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
    "question": "Quelle URL atteint un gestionnaire déclaré avec @Get(\"x\") dans le controller cats ?\n\n```\nconst app = await NestFactory.create(AppModule);\napp.setGlobalPrefix(\"api\");\napp.enableCors();\nawait app.listen(3000);\n```",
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
    "question": "Que se passe-t-il lorsque le corps contient { name: \"Ann\", role: \"admin\" } ?\n\n```\nclass CreateDto {\n  @IsString() name: string;\n}\n@Post()\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: CreateDto) {\n  return dto;\n}\n```",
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
    "question": "Avec ValidationPipe actif, quel corps est accepté ?\n\n```\nclass UserDto {\n  @IsEmail() email: string;\n  @MinLength(6) password: string;\n}\n@Post()\nsignup(@Body() dto: UserDto) { return dto; }\n```",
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
    "question": "Quelle propriété apparaît dans la réponse ?\n\n```\nclass UserEntity {\n  @Exclude() password: string;\n  @Expose() name: string;\n}\n@UseInterceptors(ClassSerializerInterceptor)\n@Get()\nme() { return new UserEntity(); }\n```",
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
    "question": "Avec ClassSerializerInterceptor activé, quel est le résultat ?\n\n```\nclass UserDto {\n  @Exclude({ toPlainOnly: true }) secret: string;\n  name: string;\n}\n@Get()\nuser(): UserDto { return Object.assign(new UserDto(), { secret: \"x\", name: \"Ann\" }); }\n```",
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
    "question": "Que renvoie ce filtre pour une NotFoundException ?\n\n```\n@Catch(HttpException)\nclass MyFilter implements ExceptionFilter {\n  catch(exception: HttpException, host: ArgumentsHost) {\n    host.switchToHttp().getResponse()\n      .status(exception.getStatus()).send({ ok: false });\n  }\n}\n```",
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
    "question": "Quelle classe d'exception produit HTTP 400 par défaut ?\n\n```\n@Get()\nfail() {\n  throw new BadRequestException(\"bad input\");\n}\n```",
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
    "question": "Comment activez-vous ce filtre pour toute l'application ?\n\n```\n@Catch()\nclass AllFilter implements ExceptionFilter {\n  catch(exception: unknown, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(500).send(\"error\");\n  }\n}\n```",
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
    "question": "Quel est le corps de la réponse ?\n\n```\n@Injectable()\nclass WrapInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(map(data => ({ data, ok: true })));\n  }\n}\n@UseInterceptors(WrapInterceptor)\n@Get()\nlist() { return [1, 2]; }\n```",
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
    "question": "Quand la ligne de journalisation s'exécute-t-elle ?\n\n```\n@Injectable()\nclass TimingInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    const start = Date.now();\n    return next.handle().pipe(tap(() => console.log(Date.now() - start)));\n  }\n}\n```",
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
    "question": "Que se passe-t-il quand ce guard est appliqué et renvoie false ?\n\n```\n@Injectable()\nclass AuthGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    return !!ctx.switchToHttp().getRequest().headers.token;\n  }\n}\n@UseGuards(AuthGuard)\n@Get()\nsecret() { return \"ok\"; }\n```",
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
    "question": "Que reçoit le handler pour GET /items/12 ?\n\n```\n@Get(\":id\")\nget(@Param(\"id\", ParseIntPipe) id: number) {\n  return typeof id;\n}\n```",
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
    "question": "Que fait ce middleware ?\n\n```\nconst logger = (req: Request, res: Response, next: NextFunction) => {\n  console.log(req.method);\n  next();\n};\nexport class AppModule implements NestModule {\n  configure(c: MiddlewareConsumer) { c.apply(logger).forRoutes(\"*\"); }\n}\n```",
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
    "question": "Quelle valeur est injectée dans userId ?\n\n```\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\n  const req = ctx.switchToHttp().getRequest();\n  return req.user[data];\n});\n@Get()\nme(@User(\"id\") userId: string) { return userId; }\n```",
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
    "question": "Que renvoie ce handler pour une requête avec l'en-tête x-trace: abc ?\n\n```\n@Get()\ntrace(@Req() req: Request) {\n  return req.headers[\"x-trace\"];\n}\n```",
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
    "question": "Que permet ce module ?\n\n```\n@Module({\n  providers: [ConfigService],\n  exports: [ConfigService]\n})\nexport class ConfigModule {}\n```",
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
    "question": "Quelle valeur est injectée comme API_URL ?\n\n```\n@Module({\n  providers: [{\n    provide: \"API_URL\",\n    useFactory: () => process.env.API_URL || \"http://localhost\"\n  }]\n})\nexport class AppModule {}\n```",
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
    "question": "Comment un contrôleur doit-il injecter ce provider ?\n\n```\n@Module({\n  providers: [{ provide: \"TOKEN\", useValue: { key: \"abc\" } }]\n})\nexport class AppModule {}\n```",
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
    "question": "Dans quel ordre ces hooks s'exécutent-ils à l'arrêt ?\n\n```\nexport class AppService implements OnModuleDestroy, OnApplicationShutdown {\n  onModuleDestroy() { console.log(\"module\"); }\n  onApplicationShutdown() { console.log(\"app\"); }\n}\n```",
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
    "question": "Que fait ce bloc de configuration ?\n\n```\n@Module({\n  imports: [TypeOrmModule.forRoot({\n    type: \"postgres\", host: \"localhost\",\n    entities: [Cat], synchronize: true\n  })]\n})\nexport class AppModule {}\n```",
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
    "question": "Quel repository est injecté ici ?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(\n    @InjectRepository(Cat) private repo: Repository<Cat>\n  ) {}\n}\n```",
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
    "question": "Que renvoie cette requête ?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n  find() { return this.repo.find({ where: { age: 3 } }); }\n}\n```",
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
    "question": "Que réalise onModuleInit ici ?\n\n```\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleInit {\n  async onModuleInit() { await this.$connect(); }\n}\n```",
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
    "question": "Que renvoie cet appel Prisma ?\n\n```\n@Injectable()\nexport class UserService {\n  constructor(private prisma: PrismaService) {}\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\n}\n```",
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
    "question": "Quel jeton fournit le modèle Cat ?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectModel(Cat.name) private catModel: Model<CatDocument>) {}\n  list() { return this.catModel.find().exec(); }\n}\n```",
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
    "question": "Que expose ce repository personnalisé ?\n\n```\n@Injectable()\nexport class CatRepository {\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n  findByName(name: string) { return this.repo.find({ where: { name } }); }\n}\n```",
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
    "question": "Que se passe-t-il si le deuxième save échoue ?\n\n```\nasync transfer(dataSource: DataSource) {\n  await dataSource.transaction(async (manager) => {\n    await manager.save(new Cat());\n    await manager.save(new Cat());\n  });\n}\n```",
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
    "question": "Quelle est la durée de vie du cache ici ?\n\n```\n@Module({\n  imports: [CacheModule.register({ ttl: 5, isGlobal: true })]\n})\nexport class AppModule {}\n```",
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
    "question": "Que fait @CacheTTL(60) ?\n\n```\n@Controller(\"items\")\nexport class ItemsController {\n  @Get()\n  @UseInterceptors(CacheInterceptor)\n  @CacheTTL(60)\n  list() { return []; }\n}\n```",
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
    "question": "Comment lire PORT depuis l'environnement ?\n\n```\n@Injectable()\nexport class AppService {\n  constructor(private config: ConfigService) {}\n  port() { return this.config.get<string>(\"PORT\"); }\n}\n```",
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
    "question": "Que réalise isGlobal: true ?\n\n```\n@Module({\n  imports: [ConfigModule.forRoot({ isGlobal: true })]\n})\nexport class AppModule {}\n```",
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
    "question": "Quel texte ce logger émet-il ?\n\n```\n@Injectable()\nexport class CatsService {\n  private readonly logger = new Logger(CatsService.name);\n  find() { this.logger.log(\"finding cats\"); }\n}\n```",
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
    "question": "Quel appel écrit un message de niveau error ?\n\n```\n@Injectable()\nexport class AppService {\n  private readonly logger = new Logger(AppService.name);\n  fail() { this.logger.error(\"db down\"); }\n}\n```",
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
    "question": "Que utilise AuthGuard(\"local\") ?\n\n```\n@Controller(\"auth\")\nexport class AuthController {\n  @UseGuards(AuthGuard(\"local\"))\n  @Post(\"login\")\n  login(@Request() req) { return req.user; }\n}\n```",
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
    "question": "Pour la route décorée, que renvoie getAllAndOverride(\"roles\", ...) ?\n\n```\n@Roles(\"admin\")\n@Get(\"admin\")\nadmin() { return \"ok\"; }\nexport class RolesGuard implements CanActivate {\n  constructor(private reflector: Reflector) {}\n  canActivate(ctx: ExecutionContext) {\n    return this.reflector.getAllAndOverride(\"roles\", [ctx.getHandler(), ctx.getClass()]) === undefined;\n  }\n}\n```",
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
    "question": "Quel message handleEvent traite-t-il ?\n\n```\n@WebSocketGateway()\nexport class EventsGateway {\n  @SubscribeMessage(\"events\")\n  handleEvent(@MessageBody() data: string): string {\n    return data;\n  }\n}\n```",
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
    "question": "Quel type de champ ce résolveur définit-il ?\n\n```\n@Resolver()\nexport class CatsResolver {\n  @Query(() => [Cat])\n  cats() { return []; }\n}\n```",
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
    "question": "À quelle fréquence cette tâche s'exécute-t-elle ?\n\n```\n@Injectable()\nexport class TasksService {\n  @Cron(\"0 */2 * * * *\")\n  handle() { console.log(\"tick\"); }\n}\n```",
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
    "question": "Quelle méthode traite les jobs ?\n\n```\n@Processor(\"email\")\nexport class EmailProcessor {\n  @Process(\"welcome\")\n  async handle(job: Job) {\n    await sendMail(job.data);\n  }\n}\n```",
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
    "question": "Que renvoie module.get ?\n\n```\nconst module = await Test.createTestingModule({\n  providers: [CatsService]\n}).compile();\nconst service = module.get<CatsService>(CatsService);\n```",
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
    "question": "Quelle assertion ce test fait-il ?\n\n```\nconst app = moduleFixture.createNestApplication();\nawait app.init();\nreturn request(app.getHttpServer())\n  .get(\"/cats\")\n  .expect(200);\n```",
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
    "question": "Quelle commande CLI génère ce fichier ?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get()\n  findAll() { return []; }\n}\n```",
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
    "question": "Que ajoute @ApiOperation ?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @ApiOperation({ summary: \"List cats\" })\n  @Get()\n  findAll() { return []; }\n}\n```",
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
    "question": "Quel type de handler est sum ?\n\n```\n@Controller()\nexport class SumController {\n  @MessagePattern(\"sum\")\n  sum(@Payload() data: number[]) {\n    return data.reduce((a, b) => a + b, 0);\n  }\n}\n```",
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
    "question": "Que affiche la ligne de journalisation ?\n\n```\n@Injectable()\nclass AuditInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    console.log(ctx.getClass().name, ctx.getHandler().name);\n    return next.handle();\n  }\n}\n```",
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
    "question": "Que active ce bootstrap ?\n\n```\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  app.enableCors({ origin: \"https://example.com\" });\n  await app.listen(3000);\n}\nbootstrap();\n```",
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
    "question": "Quelle est la valeur de id pour GET /cats/7 ?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get(\":id\")\n  findOne(@Param(\"id\") id: string) {\n    return id;\n  }\n}\n```",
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
    "question": "Quel est le résultat de cet appel de service ?\n\n```\n@Injectable()\nexport class CalcService {\n  private total = 0;\n  add(n: number) { this.total += n; return this.total; }\n}\n// injected into a singleton provider scope\n```",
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
    "question": "Quelle erreur résulte de ce DTO avec ValidationPipe ?\n\n```\nclass CreateCatDto {\n  @IsInt() @Min(1) age: number;\n}\n@Post()\ncreate(@Body() dto: CreateCatDto) { return dto; }\n// body: { age: 0 }\n```",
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
    "question": "Quel champ est inclus dans la réponse ?\n\n```\n@Controller(\"users\")\nexport class UsersController {\n  @UseInterceptors(ClassSerializerInterceptor)\n  @Get()\n  me() { return Object.assign(new UserDto(), { id: 1, password: \"x\" }); }\n}\nclass UserDto { @Expose() id: number; @Exclude() password: string; }\n```",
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
    "question": "Que fait cet appel Prisma ?\n\n```\n@Injectable()\nexport class TransferService {\n  constructor(private prisma: PrismaService) {}\n  run() {\n    return this.prisma.$transaction([\n      this.prisma.account.update({ where: { id: 1 }, data: { balance: { decrement: 10 } } }),\n      this.prisma.account.update({ where: { id: 2 }, data: { balance: { increment: 10 } } })\n    ]);\n  }\n}\n```",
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
    "question": "Quelles méthodes ExecutionContext ajoute-t-il au-delà d'ArgumentsHost pour inspecter le handler courant ?",
    "options": [
      "getClass() et getHandler(), plus switchToHttp()/switchToRpc()/switchToWs() pour accéder aux arguments propres au transport",
      "getRequest() et getResponse() uniquement",
      "getUser() et getRoles()",
      "getSchema() et getModule()"
    ],
    "correctIndex": 0,
    "explanation": "ExecutionContext étend ArgumentsHost avec getClass() et getHandler() pour le contrôleur et le handler en cours d'exécution, plus les helpers switchToHttp(), switchToRpc() et switchToWs() pour accéder aux arguments propres au transport du contexte HTTP, RPC ou WebSocket courant.",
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
    "question": "Que devient une requête sans en-tête Authorization ?\n\n```\n@Injectable()\nexport class JwtGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    return !!ctx.switchToHttp().getRequest().headers.authorization;\n  }\n}\n@UseGuards(JwtGuard)\n@Get()\nme() { return \"secret\"; }\n```",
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
    "question": "Que Nest attache-t-il à la requête après le succès de cette stratégie ?\n\n```\n@Injectable()\nexport class JwtStrategy extends PassportStrategy(Strategy) {\n  constructor() { super({ secretOrKey: \"key\" }); }\n  validate(payload: any) { return { id: payload.sub, name: payload.name }; }\n}\n```",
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
    "question": "Quel rôle peut appeler cette route ?\n\n```\nconst ROLES = Reflector.createKey(\"roles\");\n@SetMetadata(ROLES, [\"admin\"])\n@UseGuards(RolesGuard)\n@Get()\nadminOnly() { return \"ok\"; }\n// guard reads Reflector.get(ROLES) and compares user roles\n```",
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
    "question": "Quelle réponse ce guard produit-il pour un utilisateur non admin ?\n\n```\n@Injectable()\nclass RolesGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    const user = ctx.switchToHttp().getRequest().user;\n    if (user.role !== \"admin\") throw new ForbiddenException();\n    return true;\n  }\n}\n```",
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
    "question": "Que reçoit le client après l'envoi d'un message \"chat\" ?\n\n```\n@WebSocketGateway()\nexport class ChatGateway {\n  @SubscribeMessage(\"chat\")\n  handle(@MessageBody() text: string): WsResponse<string> {\n    return { event: \"chatReply\", data: text.toUpperCase() };\n  }\n}\n```",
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
    "question": "Quel client reçoit le message dans ce handler ?\n\n```\n@SubscribeMessage(\"ping\")\nhandle(@ConnectedSocket() client: Socket, @MessageBody() data: string) {\n  client.emit(\"pong\", data);\n  return data;\n}\n```",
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
    "question": "Quel type cette requête GraphQL renvoie-t-elle pour l'id 1 ?\n\n```\n@Resolver(() => User)\nexport class UsersResolver {\n  @Query(() => User)\n  user(@Args(\"id\", { type: () => Int }) id: number) {\n    return { id, name: \"Ann\" };\n  }\n}\n```",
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
    "question": "Quelle opération GraphQL cette méthode expose-t-elle ?\n\n```\n@Resolver()\nexport class CatsResolver {\n  @Mutation(() => String)\n  createCat(@Args(\"name\") name: string) {\n    return \"Created \" + name;\n  }\n}\n```",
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
    "question": "Quand cette méthode s'exécute-t-elle ?\n\n```\n@Injectable()\nexport class ReportsService {\n  @Cron(\"0 9 * * 1\")\n  weekly() {\n    console.log(\"report\");\n  }\n}\n```",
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
    "question": "À quelle fréquence le nettoyage s'exécute-t-il ?\n\n```\n@Injectable()\nexport class CleanupService {\n  @Interval(2000)\n  cleanup() {\n    console.log(\"tick\");\n  }\n}\n```",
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
    "question": "Qu'est-ce qui traite les jobs ajoutés à la file \"email\" ?\n\n```\n@Processor(\"email\")\nexport class EmailConsumer {\n  @Process(\"welcome\")\n  async send(job: Job<{ to: string }>) {\n    return job.data.to;\n  }\n}\n```",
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
    "question": "Quel est l'effet de cet appel ?\n\n```\n@Injectable()\nexport class Mailer {\n  constructor(@InjectQueue(\"email\") private queue: Queue) {}\n  send(to: string) {\n    return this.queue.add(\"welcome\", { to });\n  }\n}\n```",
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
    "question": "Quel service le module de test compilé injecte-t-il dans UsersService ?\n\n```\nconst module = await Test.createTestingModule({\n  providers: [UsersService, { provide: DB, useValue: realDb }]\n}).overrideProvider(DB).useValue(fakeDb).compile();\n```",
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
    "question": "Que renvoie module.get(UsersService) ?\n\n```\nconst module = await Test.createTestingModule({\n  providers: [UsersService]\n}).compile();\nconst service = module.get(UsersService);\n```",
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
    "question": "Que vérifie ce test e2e ?\n\n```\nconst app = moduleFixture.createNestApplication();\nawait app.init();\nawait request(app.getHttpServer()).get(\"/cats\").expect(200);\nawait app.close();\n```",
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
    "question": "Pourquoi appeler app.close() à la fin d'un test e2e ?\n\n```\nawait request(app.getHttpServer()).get(\"/health\").expect(200);\nawait app.close();\n```",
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
    "question": "Quel schéma CLI a créé ce fichier ?\n\n```\nimport { Injectable } from \"@nestjs/common\";\nexport class CatsService {\n  findAll() { return [\"cat\"]; }\n}\n```",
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
    "question": "Quelle commande génère ensemble un contrôleur CRUD, un service, des DTO et un module ?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  constructor(private readonly catsService: CatsService) {}\n}\n```",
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
    "question": "Quelles métadonnées ce DTO ajoute-t-il au document OpenAPI ?\n\n```\nclass CreateUserDto {\n  @ApiProperty({ example: \"a@b.com\" })\n  email: string;\n}\n@Post()\ncreate(@Body() dto: CreateUserDto) {}\n```",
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
    "question": "Que fait SwaggerModule.setup(\"api\", app, document) ?\n\n```\nconst doc = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle(\"API\").build());\nSwaggerModule.setup(\"api\", app, doc);\n```",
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
    "question": "Quel modèle ce handler de microservice accepte-t-il ?\n\n```\n@Controller()\nexport class MathController {\n  @MessagePattern(\"sum\")\n  sum(@Payload() data: number[]) {\n    return data.reduce((a, b) => a + b, 0);\n  }\n}\n```",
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
    "question": "Que renvoie client.send(\"sum\", [1, 2, 3]) ?\n\n```\n@Injectable()\nexport class Gateway {\n  constructor(@Inject(\"MATH\") private client: ClientProxy) {}\n  total() {\n    return this.client.send(\"sum\", [1, 2, 3]);\n  }\n}\n```",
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
    "question": "Quelle propriété ce guard vérifie-t-il ?\n\n```\n@Injectable()\nclass HeaderGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    const req = ctx.switchToHttp().getRequest();\n    return req.headers[\"x-api-key\"] === \"secret\";\n  }\n}\n```",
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
    "question": "Que renvoie ctx.getHandler() dans un interceptor ?\n\n```\n@Injectable()\nclass LogInterceptor implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    console.log(ctx.getClass().name, ctx.getHandler().name);\n    return next.handle();\n  }\n}\n```",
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
    "question": "Comment ce filtre est-il rendu global ?\n\n```\n@Catch(HttpException)\nclass HttpFilter implements ExceptionFilter {\n  catch(ex: HttpException, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(ex.getStatus()).send();\n  }\n}\n@Module({ providers: [{ provide: APP_FILTER, useClass: HttpFilter }] })\n```",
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
    "question": "Quelles exceptions ce filtre gère-t-il ?\n\n```\n@Catch()\nclass AllFilter implements ExceptionFilter {\n  catch(exception: unknown, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(500).send(\"error\");\n  }\n}\n```",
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
    "question": "Que fournit ce module de configuration ?\n\n```\n@Module({})\nexport class ConfigModule {\n  static forRoot(name: string): DynamicModule {\n    return { module: ConfigModule, providers: [{ provide: \"NAME\", useValue: name }], exports: [\"NAME\"] };\n  }\n}\n```",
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
    "question": "Quelle valeur est injectée comme CONNECTION ?\n\n```\n@Module({\n  providers: [\n    { provide: \"CONFIG\", useValue: { url: \"db\" } },\n    { provide: \"CONNECTION\", inject: [\"CONFIG\"], useFactory: (c) => c.url }\n  ]\n})\n```",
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
    "question": "Que se passe-t-il quand ce service n'a pas de jeton CACHE ?\n\n```\n@Injectable()\nexport class Service {\n  constructor(@Optional() @Inject(\"CACHE\") private cache: any) {}\n  read() { return this.cache ? this.cache.get(\"k\") : null; }\n}\n```",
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
    "question": "Quand ce hook s'exécute-t-il ?\n\n```\n@Injectable()\nexport class DbService implements OnApplicationShutdown {\n  onApplicationShutdown(signal?: string) {\n    console.log(\"closing\", signal);\n  }\n}\n```",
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
    "question": "Quel est le type de id dans ce handler pour GET /cats/abc ?\n\n```\n@Get(\":id\")\nfindOne(@Param(\"id\", ParseIntPipe) id: number) {\n  return typeof id;\n}\n```",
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
    "question": "Que reçoit le handler pour un corps { name: \"Ann\", role: \"admin\" } ?\n\n```\nclass Dto { @IsString() name: string; }\n@Post()\ncreate(@Body(new ValidationPipe({ whitelist: true })) dto: Dto) {\n  return dto;\n}\n```",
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
    "question": "Quels champs apparaissent dans la réponse ?\n\n```\nclass UserDto {\n  @Exclude() password: string;\n  @Expose() name: string;\n}\n@UseInterceptors(ClassSerializerInterceptor)\n@Get()\nme() { return Object.assign(new UserDto(), { password: \"x\", name: \"Ann\" }); }\n```",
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
    "question": "Quel statut ce filtre envoie-t-il pour NotFoundException ?\n\n```\n@Catch(HttpException)\nclass Filter implements ExceptionFilter {\n  catch(ex: HttpException, host: ArgumentsHost) {\n    host.switchToHttp().getResponse().status(ex.getStatus()).send(\"missing\");\n  }\n}\n```",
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
    "question": "Quel est le corps de la réponse ?\n\n```\n@Injectable()\nclass Wrap implements NestInterceptor {\n  intercept(ctx: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(map(data => ({ data, ok: true })));\n  }\n}\n@UseInterceptors(Wrap)\n@Get()\nlist() { return [1, 2]; }\n```",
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
    "question": "Que renvoie-t-on à un client sans jeton ?\n\n```\n@Injectable()\nclass TokenGuard implements CanActivate {\n  canActivate(ctx: ExecutionContext) {\n    return !!ctx.switchToHttp().getRequest().headers.token;\n  }\n}\n@UseGuards(TokenGuard)\n@Get()\nsecret() { return \"ok\"; }\n```",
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
    "question": "Pour quelles routes ce middleware s'exécute-t-il ?\n\n```\nexport class AppModule implements NestModule {\n  configure(c: MiddlewareConsumer) {\n    c.apply(Logger).forRoutes({ path: \"cats\", method: RequestMethod.GET });\n  }\n}\n```",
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
    "question": "Que renvoie ce handler pour GET /items/12 ?\n\n```\n@Controller(\"items\")\nexport class ItemsController {\n  @Get(\":id\")\n  get(@Param(\"id\", ParseIntPipe) id: number) {\n    return id + 1;\n  }\n}\n```",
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
    "question": "Quel décorateur lit la requête Express brute ?\n\n```\n@Get()\nread(@Req() req: Request, @Res() res: Response) {\n  res.status(200).json({ agent: req.headers[\"user-agent\"] });\n}\n```",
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
    "question": "À quoi se résout le paramètre @User() ?\n\n```\nexport const User = createParamDecorator((data: string, ctx: ExecutionContext) => {\n  const req = ctx.switchToHttp().getRequest();\n  return data ? req.user[data] : req.user;\n});\n@Get()\nme(@User(\"name\") name: string) { return name; }\n```",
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
    "question": "Que fait ce code d'amorçage ?\n\n```\nconst app = await NestFactory.create(AppModule);\napp.enableCors();\nawait app.listen(3000);\n```",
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
    "question": "Quels messages sont émis par défaut ?\n\n```\nconst logger = new Logger(\"MyService\");\nlogger.log(\"started\");\nlogger.debug(\"details\");\nlogger.error(\"failed\");\n```",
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
    "question": "Que renvoie get<string>(\"PORT\", \"3000\") quand PORT n'est pas défini ?\n\n```\n@Injectable()\nexport class AppService {\n  constructor(private config: ConfigService) {}\n  port() { return this.config.get<string>(\"PORT\", \"3000\"); }\n}\n```",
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
    "question": "Que fait ce code après un échec de cache (cache miss) ?\n\n```\nconstructor(@Inject(CACHE_MANAGER) private cache: Cache) {}\nasync get() {\n  const hit = await this.cache.get(\"key\");\n  if (!hit) await this.cache.set(\"key\", \"value\", 1000);\n  return hit || \"value\";\n}\n```",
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
    "question": "Quel repository est injecté ici ?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n  all() { return this.repo.find(); }\n}\n```",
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
    "question": "Que renvoie cet appel Prisma ?\n\n```\n@Injectable()\nexport class UsersService {\n  constructor(private prisma: PrismaService) {}\n  list() { return this.prisma.user.findMany({ where: { active: true } }); }\n}\n```",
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
    "question": "Quel modèle est injecté dans ce service ?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@InjectModel(Cat.name) private model: Model<Cat>) {}\n  all() { return this.model.find().exec(); }\n}\n```",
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
    "question": "Que se passe-t-il si la deuxième opération échoue ?\n\n```\nawait this.dataSource.transaction(async (manager) => {\n  await manager.save(account1);\n  await manager.save(account2);\n});\n```",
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
    "question": "Que fait cet appel au repository ?\n\n```\nasync create() {\n  const cat = this.repo.create({ name: \"Milo\" });\n  return this.repo.save(cat);\n}\n```",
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
    "question": "Quel est l'effet de ce code d'amorçage ?\n\n```\nconst app = await NestFactory.create(AppModule);\napp.setGlobalPrefix(\"api\");\nawait app.listen(3000);\n```",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Qu'est-ce qui distingue un module dynamique d'un module statique dans NestJS ?",
    "options": [
      "Un module dynamique renvoie ses métadonnées depuis une méthode telle que forRoot(), construites à partir d'options fournies par le module qui l'importe",
      "Un module dynamique est chargé paresseusement uniquement lorsqu'une première route est sollicitée",
      "Un module dynamique ne peut jamais exporter de providers",
      "Un module dynamique doit aussi être décoré avec @Global()"
    ],
    "correctIndex": 0,
    "explanation": "Les modules statiques déclarent des métadonnées fixes dans le décorateur, tandis que les modules dynamiques calculent les providers et les exports à partir des options de l'appelant au moment de l'exécution ; le chargement paresseux, l'interdiction d'export et un @Global() obligatoire ne font pas partie de la définition.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Comment le versionnement URI modifie-t-il les routes exposées par un controller dans NestJS ?",
    "options": [
      "Le versionnement n'affecte que les tags OpenAPI, jamais les chemins réels",
      "Le versionnement supprime entièrement le préfixe de chemin du controller",
      "Avec le versionnement activé, les routes gagnent un segment de version comme /v1/cats, sauf si une route s'y soustrait ou utilise VERSION_NEUTRAL",
      "Le versionnement renomme chaque classe de controller pour y inclure la version"
    ],
    "correctIndex": 2,
    "explanation": "Le versionnement URI préfixe les routes avec le segment de version configuré, de sorte que /v1/cats est servi ; il ne renomme pas les classes et ne supprime pas les préfixes, et l'effet porte sur le routage réel, pas seulement sur la documentation.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Que fait useExisting dans une définition de provider ?",
    "options": [
      "Il supprime le provider d'origine une fois l'alias enregistré",
      "Il enregistre un token d'alias qui se résout vers le provider déjà enregistré pour un autre token",
      "Il crée une deuxième instance indépendante de la même classe",
      "Il importe paresseusement un provider depuis un autre module"
    ],
    "correctIndex": 1,
    "explanation": "useExisting fait d'un token un alias d'un autre provider, de sorte que les deux tokens se résolvent vers la même instance ; il ne clone pas le provider et n'importe ni ne supprime rien.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Pourquoi privilégier généralement l'injection par constructeur plutôt que l'injection par champ ou par méthode dans les services NestJS ?",
    "options": [
      "Les paramètres du constructeur sont plutôt résolus depuis les variables d'environnement",
      "L'injection par champ rend automatiquement les dépendances optionnelles",
      "L'injection par constructeur évite d'enregistrer des providers dans un module quelconque",
      "Les dépendances sont explicites, requises à la construction et faciles à fournir comme doubles de test"
    ],
    "correctIndex": 3,
    "explanation": "L'injection par constructeur liste chaque dépendance au même endroit et permet aux tests de passer directement des faux objets ; Nest résout toujours les providers depuis les modules, et le style d'injection ne rend pas une dépendance optionnelle à lui seul.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Quelle est la frontière recommandée entre un service et un repository dans une fonctionnalité NestJS ?",
    "options": [
      "Les deux classes doivent être des controllers en interne",
      "Le service détient les cas d'utilisation et les règles métier, tandis que le repository ne gère que les opérations de persistance",
      "Le service est responsable des connexions à la base de données et le repository du routage",
      "Le repository valide les requêtes HTTP et le service stocke les lignes"
    ],
    "correctIndex": 1,
    "explanation": "Les services orchestrent le comportement métier et les repositories encapsulent l'accès aux données ; la technologie de persistance reste derrière le repository, et aucune des deux couches ne possède le routage ni, normalement, la configuration des connexions.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "repositories"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Que modifie enableShutdownHooks() lors de l'arrêt de l'application ?",
    "options": [
      "Il convertit SIGTERM en exception non gérée",
      "Il redémarre le serveur HTTP après chaque requête",
      "Il active une gestion gracieuse uniquement pour les clients WebSocket",
      "Nest écoute les signaux de terminaison et exécute les hooks d'arrêt du cycle de vie avant la sortie du processus"
    ],
    "correctIndex": 3,
    "explanation": "Avec les hooks d'arrêt activés, des signaux comme SIGTERM déclenchent onModuleDestroy et les hooks associés pour que le nettoyage se termine ; cela ne redémarre pas le serveur et ne transforme pas les signaux en erreurs.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Quand onApplicationBootstrap s'exécute-t-il par rapport à onModuleInit ?",
    "options": [
      "Après l'initialisation de tous les modules, y compris les hooks onModuleInit dans tout le graphe de modules",
      "Avant l'instanciation du moindre provider",
      "Uniquement à l'arrivée de la première requête HTTP",
      "Uniquement pendant les tests qui appellent manuellement app.init()"
    ],
    "correctIndex": 0,
    "explanation": "onModuleInit s'exécute par module pendant l'initialisation, et onApplicationBootstrap une seule fois après l'initialisation de tous les modules ; ni l'un ni l'autre n'attend les requêtes ni ne dépend d'appels manuels en test.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "bootstrapping"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Que fait consumer.exclude(\"cats/create\").forRoutes(...) pour un middleware de classe ?",
    "options": [
      "Il fait exécuter le middleware uniquement pendant le bootstrap",
      "Il place le middleware après le handler de route",
      "Il empêche le middleware de s'exécuter pour le motif de route exclu alors qu'il s'applique encore ailleurs",
      "Il supprime la route exclue du routeur"
    ],
    "correctIndex": 2,
    "explanation": "exclude() retire des routes de l'application du middleware, de sorte que les requêtes correspondantes le sautent ; les routes restent enregistrées, l'ordre est inchangé, et l'exclusion n'est pas réservée au bootstrap.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Quels arguments reçoit la méthode transform d'un pipe personnalisé ?",
    "options": [
      "Le filtre d'exceptions qui traitera les échecs",
      "Uniquement les objets requête et réponse HTTP complets",
      "Uniquement l'instance du module qui possède le controller",
      "La valeur en cours de traitement et les métadonnées décrivant l'argument, comme son type et le nom de ses données"
    ],
    "correctIndex": 3,
    "explanation": "PipeTransform.transform(value, metadata) reçoit la valeur de l'argument lié ainsi qu'ArgumentMetadata ; les objets requête/réponse appartiennent aux handlers et aux middlewares, pas à cette signature.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "request-objects"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Que peut retourner un guard asynchrone pour autoriser ou refuser une requête ?",
    "options": [
      "Uniquement une chaîne nommant le rôle autorisé",
      "Un booléen, une Promise<boolean> ou un Observable<boolean>",
      "Uniquement un objet de réponse HTTP",
      "Uniquement true, jamais une Promise"
    ],
    "correctIndex": 1,
    "explanation": "CanActivate peut retourner un booléen ou un équivalent asynchrone via Promise ou Observable ; toute décision truthy autorise la requête, tandis que les chaînes et les objets de réponse ne font pas partie du contrat du guard.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "execution-context"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Que fait SetMetadata(key, value) lorsqu'il est appliqué à un handler ou à une classe ?",
    "options": [
      "Il enregistre automatiquement un nouveau token de provider",
      "Il ajoute une colonne au schéma de base de données",
      "Il attache des métadonnées Reflect que les enhancers peuvent lire avec Reflector.get(...)",
      "Il écrit la valeur dans le corps de la requête"
    ],
    "correctIndex": 2,
    "explanation": "SetMetadata stocke des métadonnées sur le handler ou la classe via reflect-metadata ; les guards et les interceptors les lisent via Reflector, et cela ne touche ni les corps de requête, ni les providers, ni les schémas.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "guards"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Que permet @Controller({ host: \"admin.example.com\" }) ?",
    "options": [
      "Il lie les routes du controller aux requêtes dont l'en-tête Host correspond à cet hôte",
      "Il enregistre le controller comme module global",
      "Il redirige chaque requête vers admin.example.com",
      "Il restreint le controller à HTTPS uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Le routage par hôte compare l'en-tête Host pendant le routage, de sorte que seules les requêtes pour cet hôte atteignent les handlers ; cela ne redirige pas, n'impose pas de schéma et n'enregistre pas de module.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Que modifie @Res({ passthrough: true }) par rapport à @Res() simple ?",
    "options": [
      "Nest ignore complètement l'objet réponse",
      "Le handler doit envoyer manuellement chaque réponse",
      "Nest sérialise toujours la valeur retournée, tandis que le handler peut aussi manipuler directement l'objet réponse",
      "Nest saute entièrement les interceptors et les filtres d'exceptions"
    ],
    "correctIndex": 2,
    "explanation": "passthrough permet à un handler d'utiliser l'objet réponse tout en laissant Nest traiter normalement la valeur de retour ; @Res() simple laisse l'envoi entièrement au handler, mais passthrough ne désactive ni les filtres ni les interceptors.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Pourquoi utiliser PartialType(CreateCatDto) de @nestjs/mapped-types ?",
    "options": [
      "Il génère un DTO où chaque propriété de l'original est optionnelle, adapté aux corps PATCH",
      "Il convertit le DTO en entité de base de données",
      "Il supprime automatiquement tous les décorateurs de validation",
      "Il rend chaque propriété requise et en lecture seule"
    ],
    "correctIndex": 0,
    "explanation": "PartialType dérive un DTO de mise à jour avec des champs optionnels, ce qui convient aux charges utiles partielles ; l'entité et le comportement de validation sont des préoccupations distinctes que le mapping ne supprime pas.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Qu'ajoute forbidNonWhitelisted: true à ValidationPipe par-dessus whitelist: true ?",
    "options": [
      "Il convertit chaque valeur de charge utile en chaîne",
      "Il laisse passer les propriétés inconnues inchangées",
      "Il désactive la validation pour les objets imbriqués",
      "Il rejette avec une erreur 400 les requêtes contenant des propriétés non déclarées au lieu de les retirer silencieusement"
    ],
    "correctIndex": 3,
    "explanation": "whitelist retire les propriétés non déclarées, et forbidNonWhitelisted transforme leur présence en échec de validation ; sans cette option, les champs supplémentaires seraient abandonnés plutôt que provoquer une erreur.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Comment renommer une propriété dans la sortie sérialisée avec class-transformer ?",
    "options": [
      "En nommant la propriété TypeScript fullName et en espérant que la clé suivra",
      "En associant @Expose({ name: \"fullName\" }) à une propriété de classe qui utilise le nouveau nom externe",
      "En ajoutant @Column(\"fullName\") à n'importe quelle classe",
      "Le renommage est impossible et exige une réécriture par middleware"
    ],
    "correctIndex": 1,
    "explanation": "@Expose({ name }) contrôle la clé externe produite pendant la sérialisation ; les noms de propriétés ordinaires, les colonnes de base de données et les middlewares ne sont pas le mécanisme de sérialisation.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "decorators"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "À quoi @Catch(HttpException) restreint-il un filtre ?",
    "options": [
      "Uniquement aux exceptions qui sont des instances de HttpException (et de ses sous-classes)",
      "Uniquement aux exceptions levées pendant le bootstrap",
      "Uniquement aux erreurs de base de données de TypeORM",
      "À chaque valeur levée, y compris les chaînes"
    ],
    "correctIndex": 0,
    "explanation": "L'argument de @Catch() restreint les exceptions que le filtre traite ; sans argument il intercepte tout, mais un argument typé limite la correspondance à cette hiérarchie.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Comment un interceptor peut-il envelopper chaque réponse dans un { data: result } ?",
    "options": [
      "En retournant l'enveloppe depuis canActivate()",
      "En modifiant le corps de la requête avant l'exécution du handler",
      "En levant une HttpException spéciale transportant la valeur",
      "En mappant sur next.handle() et en retournant un objet contenant la valeur émise"
    ],
    "correctIndex": 3,
    "explanation": "Les interceptors observent les résultats du handler via l'Observable de next.handle(), de sorte que map() peut remodeler la valeur sortante ; les guards décident de l'accès et ne peuvent pas façonner les réponses ainsi.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Pourquoi injecter le token DataSource de TypeORM plutôt que de créer de nouvelles connexions dans les services ?",
    "options": [
      "Chaque service doit ouvrir sa propre connexion physique par requête",
      "Un seul pool de connexions partagé est enregistré par le module et réutilisé par chaque consommateur",
      "L'injection de DataSource active des migrations automatiques à chaque démarrage",
      "Injecter DataSource désactive les providers de repository"
    ],
    "correctIndex": 1,
    "explanation": "TypeOrmModule enregistre une seule connexion, et injecter son DataSource permet aux services de partager ce pool ; créer des connexions par service gaspille des ressources, et l'injection n'a aucun effet de migration automatique.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Pourquoi synchronize: true est-il dangereux hors du développement local dans TypeORM ?",
    "options": [
      "Il supprime toutes les lignes dès qu'une entité change au moment du build",
      "Il fait ignorer entièrement les définitions d'entités à TypeORM",
      "Il peut altérer ou supprimer le schéma automatiquement pour correspondre aux entités, au risque de perte de données sur les bases de production",
      "Il force chaque requête à s'exécuter dans une transaction"
    ],
    "correctIndex": 2,
    "explanation": "synchronize réconcilie le schéma réel avec les métadonnées d'entités au démarrage, ce qui peut détruire des données de production ; les migrations sont l'alternative contrôlée, et synchronize ne contrôle pas les transactions ni n'ignore les entités.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Que doit généralement faire un PrismaService dans onModuleDestroy ?",
    "options": [
      "Appeler $disconnect() pour que la connexion du client Prisma soit fermée pendant l'arrêt",
      "Reconnecter le client pour la requête suivante",
      "Exécuter des migrations de base de données avant la sortie",
      "Régler synchronize à true pour Prisma"
    ],
    "correctIndex": 0,
    "explanation": "Fermer le client dans onModuleDestroy libère proprement les connexions à l'arrêt ; Prisma n'a pas d'option synchronize, et l'arrêt n'est ni le moment de migrer ni de se reconnecter.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Que fait @Schema() sur une classe dans une application Nest adossée à Mongoose ?",
    "options": [
      "Il crée une base de données MongoDB portant le nom de la classe",
      "Il enregistre une route HTTP pour chaque propriété",
      "Il marque la classe comme la forme à partir de laquelle un schéma Mongoose est construit pour le modèle",
      "Il injecte automatiquement le modèle dans chaque provider"
    ],
    "correctIndex": 2,
    "explanation": "@Schema() décrit la structure des documents pour MongooseModule.forFeature ; la création de la base, les routes et l'injection relèvent d'autres parties de la configuration.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Comment construit-on couramment un repository personnalisé par-dessus TypeORM dans NestJS ?",
    "options": [
      "En copiant du SQL brut dans chaque méthode de controller",
      "En étendant Repository<Entity> et en enregistrant cette classe comme provider dans le module de fonctionnalité",
      "En faisant du repository un filtre d'exceptions global",
      "En décorant un controller avec @Repository() au lieu d'un service"
    ],
    "correctIndex": 1,
    "explanation": "Un repository personnalisé sous-classe le repository TypeORM pour des requêtes supplémentaires et est fourni comme n'importe quel provider ; les controllers et les filtres sont les mauvaises couches pour cela.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Quel compromis implique un niveau d'isolation de transaction plus élevé ?",
    "options": [
      "Une invalidation de cache garantie après le commit",
      "Des requêtes plus rapides car les verrous sont entièrement supprimés",
      "Des réessais automatiques jusqu'à la réussite de chaque transaction",
      "Des garanties de cohérence plus fortes contre les anomalies concurrentes, au prix d'un risque accru de blocages ou d'échecs de sérialisation"
    ],
    "correctIndex": 3,
    "explanation": "Une isolation plus stricte prévient davantage d'anomalies d'entrelacement mais peut accroître la contention et les échecs sous concurrence ; elle ne supprime pas les verrous, n'impose pas de réessais et ne gère pas les caches.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Comment CacheInterceptor décide-t-il quoi mettre en cache pour un handler GET ?",
    "options": [
      "Il met en cache par nom de classe de controller uniquement, partagé par toutes les routes",
      "Il met en cache avec une clé dérivée de la requête, couramment l'URL, et sert les répétitions sans réexécuter le handler",
      "Il stocke les réponses uniquement après la levée d'une exception",
      "Il exige que chaque handler appelle manuellement cacheManager.set"
    ],
    "correctIndex": 1,
    "explanation": "L'interceptor par défaut indexe les entrées par URL de requête, consulte le cache avant le handler et stocke les réponses réussies ; les appels manuels à cache-manager sont l'alternative de plus bas niveau.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Que fournit une fabrique load dans ConfigModule.forRoot({ load: [...] }) ?",
    "options": [
      "Une validation automatique de tout l'objet process.env",
      "Une création paresseuse de connexions à la base de données",
      "Un adaptateur HTTP de remplacement choisi depuis le fichier .env",
      "Des fonctions retournant des objets de configuration depuis n'importe quelle source, fusionnés dans les recherches de ConfigService"
    ],
    "correctIndex": 3,
    "explanation": "Les fabriques load fournissent des sources de configuration supplémentaires au-delà des fichiers .env ; elles ne choisissent pas d'adaptateurs, ne créent pas de connexions et ne valident pas les variables à elles seules.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Que contrôle app.useLogger(...) pendant le bootstrap ?",
    "options": [
      "Quelle instance de logger Nest utilise pour la sortie de journal du framework et de l'application",
      "Si les entités TypeORM sont synchronisées",
      "Uniquement l'ordre des appels console.log dans le code utilisateur",
      "Les codes de statut HTTP renvoyés aux clients"
    ],
    "correctIndex": 0,
    "explanation": "useLogger remplace le logger utilisé par Nest, ce qui affecte la sortie intégrée et celle de la classe Logger ; cela n'affecte ni les codes de statut, ni la synchronisation, ni les appels console arbitraires de l'utilisateur.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "bootstrapping"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Après la réussite d'un LocalAuthGuard, que trouve normalement le handler en aval sur la requête ?",
    "options": [
      "Un hash de mot de passe fraîchement généré",
      "La valeur brute de l'en-tête Authorization",
      "L'objet utilisateur retourné par la méthode validate de la stratégie, attaché comme req.user",
      "Un objet vide tant qu'un décorateur n'est pas ajouté"
    ],
    "correctIndex": 2,
    "explanation": "Passport attache la valeur de retour de validate() à req.user, que les handlers et les décorateurs personnalisés lisent ensuite ; le hachage et l'analyse d'en-tête ont eu lieu plus tôt dans le flux de la stratégie.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Comment un guard peut-il faire respecter la propriété au-delà d'un simple contrôle de rôle ?",
    "options": [
      "En comparant la chaîne du chemin d'URL de la requête avec le nom du rôle",
      "En s'en remettant uniquement à la clé étrangère de la base de données",
      "En vérifiant seulement qu'un utilisateur est connecté",
      "En chargeant des métadonnées et en comparant l'id du propriétaire de la ressource avec celui de l'utilisateur authentifié avant d'autoriser l'accès"
    ],
    "correctIndex": 3,
    "explanation": "Une autorisation fine examine le principal authentifié face à des données propres à la ressource comme la propriété ; le seul état de connexion ou les clés étrangères n'expriment pas cette décision.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Que modifie @WebSocketGateway({ namespace: \"chat\" }) ?",
    "options": [
      "Il désactive les accusés de réception pour tous les handlers",
      "Les clients se connectent au namespace chat au lieu du namespace racine par défaut",
      "Il assigne automatiquement un port HTTP dédié à la gateway",
      "Il convertit chaque message en POST HTTP"
    ],
    "correctIndex": 1,
    "explanation": "L'option namespace achemine les connexions socket vers un namespace nommé ; le partage de port et la conversion de messages sont des préoccupations distinctes, et les accusés suivent toujours le comportement de retour des handlers.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Dans GraphQL schema-first avec Nest, d'où vient le texte du schéma ?",
    "options": [
      "Uniquement de décorateurs placés sur les controllers",
      "Du document OpenAPI généré au démarrage",
      "De fichiers de définitions de types .graphql référencés par la configuration du module GraphQL",
      "Des métadonnées d'entités TypeORM, automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "Le développement schema-first charge le SDL depuis les fichiers désignés par le module ; les décorateurs pilotent le code-first, et ni OpenAPI ni les métadonnées d'entités ne fournissent le schéma GraphQL.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Quel registre permet au code applicatif d'inspecter ou de gérer les tâches cron planifiées à l'exécution ?",
    "options": [
      "SchedulerRegistry de @nestjs/schedule",
      "CacheManager",
      "DataSource",
      "ConfigService"
    ],
    "correctIndex": 0,
    "explanation": "SchedulerRegistry expose les tâches cron, intervalles et délais enregistrés pour inspection et contrôle ; les services de configuration, de cache et de base de données n'ont pas ce rôle.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Que font les options attempts et backoff transmises à queue.add() dans l'intégration Bull de NestJS ?",
    "options": [
      "Elles planifient la tâche sur une expression cron",
      "Elles font exécuter la tâche de façon synchrone dans la requête",
      "Elles configurent des réessais automatiques avec une stratégie de délai lorsque le processeur de tâche lève une erreur",
      "Elles suppriment la tâche après son premier échec sans réessai"
    ],
    "correctIndex": 2,
    "explanation": "Les options de réessai sont stockées avec la tâche et honorées par la file lorsque le traitement échoue ; les tâches s'exécutent toujours de façon asynchrone dans un worker, ni en ligne ni via cron.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Comment remplacer un vrai provider par un mock dans un module de test Nest ?",
    "options": [
      "Avec overrideProvider(TOKEN).useValue(mockObject) sur le TestingModuleBuilder avant la compilation",
      "En modifiant temporairement le fichier de la classe du provider",
      "En appelant module.get() avant compile()",
      "En enregistrant le mock comme middleware global"
    ],
    "correctIndex": 0,
    "explanation": "overrideProvider remplace le provider enregistré par un double de test pendant la compilation, sans toucher au code de production ; module.get ne fait que récupérer des providers déjà compilés.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Pourquoi attend-on généralement app.init() dans un test e2e Nest avant les appels supertest ?",
    "options": [
      "Il enregistre le fichier de test auprès de Jest",
      "Il compile TypeScript à la volée pour supertest",
      "Il lance le watcher du build de production",
      "Il termine l'initialisation (y compris les hooks de cycle de vie) pour que le serveur HTTP puisse accepter les requêtes"
    ],
    "correctIndex": 3,
    "explanation": "await app.init() prépare les middlewares, les routes et les hooks ; supertest dialogue ensuite avec le serveur déjà initialisé via app.getHttpServer().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "bootstrapping"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Que fait nest g service cats --no-spec ?",
    "options": [
      "Il génère un controller au lieu d'un service",
      "Il génère le fichier de service sans le fichier spec (test) qui l'accompagne",
      "Il crée un service en JavaScript pur uniquement",
      "Il saute l'enregistrement du service dans un module quelconque"
    ],
    "correctIndex": 1,
    "explanation": "L'indicateur --no-spec omet uniquement les fichiers de test générés ; le type de génération, le langage et l'enregistrement dans le module suivent le comportement normal du schematic.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "testing"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Qu'ajoute @ApiProperty() sur un champ DTO dans une configuration OpenAPI Nest ?",
    "options": [
      "Des métadonnées de schéma pour ce champ dans le document OpenAPI généré",
      "Des règles de validation à l'exécution appliquées par ValidationPipe",
      "Une colonne de base de données pour le champ",
      "Un contrôle de rôle requis sur la route"
    ],
    "correctIndex": 0,
    "explanation": "@ApiProperty décrit les champs pour le document généré ; la validation vient de class-validator, la persistance des entités et l'autorisation des guards.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "dto"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Quels transports un microservice Nest peut-il utiliser dès la sortie de la boîte ?",
    "options": [
      "Uniquement TCP, car les autres exigent des sockets bruts",
      "Uniquement des files de messages hébergées par Nest lui-même",
      "Uniquement HTTP et WebSocket",
      "TCP, Redis, NATS, MQTT, RabbitMQ et Kafka"
    ],
    "correctIndex": 3,
    "explanation": "Nest fournit des transports hybrides sur TCP, Redis, NATS, MQTT, RabbitMQ et Kafka ; HTTP reste le transport applicatif ordinaire et aucun n'exige des sockets artisanaux.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Que retourne context.getType() dans un guard ou un interceptor ?",
    "options": [
      "Le code de statut HTTP que le handler enverra",
      "La chaîne du type de transport, comme \"http\", \"rpc\" ou \"ws\"",
      "Le type TypeScript du premier argument du handler",
      "Une référence de module compilé"
    ],
    "correctIndex": 1,
    "explanation": "getType() identifie le type de contexte d'exécution pour que les enhancers puissent brancher entre les accesseurs HTTP, RPC et WebSocket ; il est sans rapport avec les types TS, les modules ou les codes de statut.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Lorsque plusieurs providers globaux APP_FILTER sont enregistrés, dans quel ordre s'exécutent-ils ?",
    "options": [
      "Dans l'ordre alphabétique inverse des noms de classes",
      "Seul le dernier filtre enregistré s'exécute jamais",
      "Dans l'ordre d'enregistrement, le premier filtre correspondant qui traite l'exception produisant la réponse",
      "Dans l'ordre de déclaration des controllers dans les modules"
    ],
    "correctIndex": 2,
    "explanation": "Les filtres globaux sont essayés dans l'ordre de leur liaison, et le premier dont @Catch correspond traite l'exception ; les ordres alphabétique ou de déclaration n'y jouent aucun rôle.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Pourquoi deux modules pourraient-ils utiliser forwardRef() en s'importent l'un l'autre ?",
    "options": [
      "forwardRef diffère la résolution de la référence circulaire entre modules pour que les deux modules puissent être enregistrés",
      "Il copie les providers entre les modules au moment de la compilation",
      "Il force TypeScript à effacer l'import circulaire",
      "Il rend les deux modules globaux automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "Des imports circulaires entre modules exigent une référence paresseuse pour briser le cycle statique pendant l'enregistrement ; forwardRef ne globalise pas les modules et ne copie pas les providers.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "dependency-injection"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Que fait @Controller({ path: \"cats\", version: \"2\" }) lorsque le versionnement est activé ?",
    "options": [
      "Il désactive toutes les autres versions des mêmes routes",
      "Il exige que les clients envoient un en-tête de version à chaque requête",
      "Il monte le controller sous le préfixe versionné pour la version 2, comme /v2/cats avec le versionnement URI",
      "Il crée une deuxième classe de controller pour v2"
    ],
    "correctIndex": 2,
    "explanation": "Les métadonnées de version se combinent avec la stratégie de versionnement configurée pour former le chemin effectif ; avec le versionnement URI, cela donne /v2/cats, et aucune classe dupliquée n'est créée.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Que signifie scope: Scope.TRANSIENT sur un provider ?",
    "options": [
      "Le provider est recréé après chaque réponse HTTP",
      "Une nouvelle instance est créée pour chaque point d'injection qui résout le provider",
      "Une seule instance existe pour tout le processus",
      "Le provider est exclu de l'injection de dépendances"
    ],
    "correctIndex": 1,
    "explanation": "La portée transient crée une instance fraîche par injection, contrairement au singleton par défaut stocké une fois par module ; la recréation par requête et l'exclusion sont des comportements différents.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Que change @Optional() sur un paramètre du constructeur ?",
    "options": [
      "Nest crée la dépendance sans enregistrement dans un module",
      "Le paramètre est retiré de la signature du constructeur",
      "La dépendance devient un singleton même si elle n'est pas enregistrée",
      "Nest injecte undefined au lieu de lever une erreur lorsqu'aucun provider correspondant n'est enregistré"
    ],
    "correctIndex": 3,
    "explanation": "@Optional() marque une dépendance comme pouvant être absente, en donnant undefined plutôt qu'une erreur de résolution ; cela n'enregistre pas automatiquement de providers et ne modifie pas la forme de la classe.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Que doit-il se passer avant que le Module B puisse injecter un service exporté par le Module A ?",
    "options": [
      "Le Module B doit redéclarer le service dans ses propres providers",
      "Le Module B doit importer le Module A, et le service doit figurer dans les exports du Module A",
      "Le fichier de la classe du service doit être copié dans le Module B",
      "Le Module A doit être décoré avec @Global()"
    ],
    "correctIndex": 1,
    "explanation": "La visibilité exige un import plus un export ; les modules globaux sont un raccourci alternatif, et dupliquer le provider créerait une instance distincte.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "modules"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Que produit NestFactory.createApplicationContext() ?",
    "options": [
      "Une application HTTP en écoute complète sur le port 3000",
      "Un serveur Express avec uniquement des middlewares",
      "Un module de test pour les tests unitaires",
      "Un contexte d'application avec DI et support du cycle de vie, mais sans serveur HTTP"
    ],
    "correctIndex": 3,
    "explanation": "createApplicationContext amorce les providers pour des charges non HTTP comme les tâches cron ou CLI ; l'écoute et la gestion HTTP exigent plutôt create().",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Quels hooks s'exécutent lorsque les hooks d'arrêt sont activés et que SIGTERM arrive ?",
    "options": [
      "beforeApplicationShutdown, puis onModuleDestroy sur les providers, puis onApplicationShutdown",
      "Uniquement beforeApplicationShutdown, les hooks destroy étant sautés",
      "Tous les hooks, y compris onApplicationBootstrap, en ordre inverse",
      "Uniquement onModuleInit en ordre inverse"
    ],
    "correctIndex": 0,
    "explanation": "L'arrêt déclenché par signal parcourt la séquence destroy pour que les providers libèrent leurs ressources ; les hooks init ne se réexécutent pas et les hooks destroy ne sont pas sautés.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "bootstrapping"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Comment attache-t-on un middleware de classe à des routes précises dans NestJS ?",
    "options": [
      "En le listant dans les imports du module",
      "En décorant la méthode du controller avec @Middleware()",
      "En implémentant NestMiddleware et en l'enregistrant via configure(consumer) avec forRoutes(...)",
      "En l'ajoutant uniquement au tableau providers"
    ],
    "correctIndex": 2,
    "explanation": "Un middleware de classe implémente NestMiddleware et est lié par la méthode configure du module ; les providers et les imports seuls n'acheminent pas les requêtes à travers lui.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "modules"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Qu'accepte et que rejette ParseBoolPipe ?",
    "options": [
      "Il laisse passer toute chaîne inchangée comme booléen",
      "Il convertit toute chaîne non vide en true",
      "Il retourne 500 pour une entrée invalide",
      "Il convertit les chaînes \"true\"/\"false\" en booléens et lève BadRequestException pour les autres valeurs"
    ],
    "correctIndex": 3,
    "explanation": "ParseBoolPipe mappe strictement le texte true/false vers des booléens et rejette tout le reste avec une erreur de classe 400 ; une coercition truthy indulgente n'est pas son comportement.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "validation"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Pourquoi la logique d'autorisation doit-elle s'exécuter dans un guard plutôt que dans un pipe ?",
    "options": [
      "Les guards sérialisent automatiquement les réponses",
      "Les guards s'exécutent avant les pipes et les handlers et peuvent refuser l'accès selon les métadonnées de la requête et l'identité de l'utilisateur",
      "Les pipes s'exécutent après l'exécution du handler",
      "Les pipes peuvent lever des HttpExceptions, mais pas les guards"
    ],
    "correctIndex": 1,
    "explanation": "Le pipeline place les guards avant les pipes, ce qui en fait la bonne porte pour les décisions d'accès ; la sérialisation relève des interceptors, et les pipes s'exécutent toujours avant les handlers.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "pipes"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Que ce décorateur personnalisé injecte-t-il dans le handler ?\n\n```\nconst Id = createParamDecorator((data, ctx) => ctx.switchToHttp().getRequest().params.id);\n@Get(\":id\")\nfind(@Id() id: string) { return id; }\n```",
    "options": [
      "Le tableau des rôles de l'utilisateur courant",
      "Tout l'objet du corps de la requête",
      "La valeur du paramètre de route :id comme chaîne",
      "Un nouveau résultat de requête en base de données"
    ],
    "correctIndex": 2,
    "explanation": "La fabrique lit params.id depuis la requête HTTP dans ExecutionContext, de sorte que @Id() fournit ce paramètre de chemin ; le corps, les résultats de requêtes et les rôles ne sont pas touchés.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "request-objects"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Quelle requête atteint ce handler ?\n\n```\n@Controller({ path: \"reports\", host: \"internal.example.com\" })\nexport class ReportsController {\n  @Get(\"daily\")\n  daily() { return \"daily\"; }\n}\n```",
    "options": [
      "GET /reports/daily avec l'en-tête Host internal.example.com",
      "GET /reports/daily sur n'importe quel hôte",
      "GET internal.example.com/reports/daily comme chemin",
      "POST /reports/daily uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Le routage par hôte exige l'en-tête Host correspondant en plus du chemin, de sorte que seules les requêtes internal.example.com arrivent ici ; les autres hôtes ne correspondent à rien.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé au client par ce handler ?\n\n```\n@Post(\"login\")\nlogin(@Res({ passthrough: true }) res: Response, @Body() body: any) {\n  res.cookie(\"sid\", \"abc\");\n  return { ok: true };\n}\n```",
    "options": [
      "Rien, car @Res supprime toujours les valeurs de retour",
      "Un statut 201 avec un corps vide et aucun cookie",
      "Un corps JSON { ok: true } et un en-tête de cookie sid",
      "Uniquement le cookie, car passthrough désactive la valeur de retour"
    ],
    "correctIndex": 2,
    "explanation": "passthrough conserve la sérialisation normale de la valeur de retour par Nest tout en laissant le handler définir le cookie ; à comparer avec @Res() simple, qui exigerait un envoi manuel.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects",
      "controllers"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Quelle forme de charge utile passe le DTO de ce handler PATCH ?\n\n```\n@Patch(\"cats/:id\")\nupdate(@Param(\"id\") id: string, @Body() dto: PartialType(CreateCatDto)) { return dto; }\n```",
    "options": [
      "Tout sous-ensemble des champs de CreateCatDto, y compris un objet vide",
      "Une instance d'entité de base de données, pas un corps simple",
      "Uniquement un CreateCatDto complet avec chaque champ présent",
      "Uniquement les champs déclarés requis par @IsOptional sur l'entité"
    ],
    "correctIndex": 0,
    "explanation": "PartialType rend chaque propriété du DTO optionnelle, de sorte que les corps PATCH partiels valident ; le caractère requis du DTO de création ne s'applique plus champ par champ.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Avec ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }), qu'arrive-t-il à ce corps pour un DTO ne déclarant que name ?\n\n```\n{ \"name\": \"Ann\", \"admin\": true }\n```",
    "options": [
      "Le handler reçoit { name: \"Ann\" } avec admin retiré silencieusement",
      "Le handler reçoit les deux champs inchangés",
      "Une erreur 500 de class-validator",
      "400 Bad Request car admin n'est pas dans la whitelist"
    ],
    "correctIndex": 3,
    "explanation": "forbidNonWhitelisted transforme les propriétés non déclarées en échec de validation ; whitelist simple les retirerait discrètement au lieu de retourner 400.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Quel JSON est produit pour cet objet avec ClassSerializerInterceptor ?\n\n```\nexport class AccountDto {\n  @Expose({ name: \"user_name\" })\n  username = \"ann\";\n  @Exclude()\n  secret = \"x\";\n}\n```",
    "options": [
      "{ \"secret\": \"x\" }",
      "{ \"user_name\": \"ann\" }",
      "Un objet vide {}",
      "{ \"username\": \"ann\", \"secret\": \"x\" }"
    ],
    "correctIndex": 1,
    "explanation": "@Expose renomme username en user_name dans la sortie et @Exclude supprime entièrement secret ; les noms de propriétés bruts ne sont pas ce que reçoit le client.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "decorators"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Quelles exceptions ce filtre traite-t-il ?\n\n```\n@Catch(NotFoundException)\nexport class NotFoundFilter implements ExceptionFilter {\n  catch(ex: NotFoundException, host: ArgumentsHost) { /* ... */ }\n}\n```",
    "options": [
      "Uniquement les instances de NotFoundException",
      "Uniquement les exceptions des pipes",
      "Toute exception levée n'importe où",
      "Uniquement les erreurs HTTP 500"
    ],
    "correctIndex": 0,
    "explanation": "L'argument de @Catch restreint la correspondance à NotFoundException ; les autres exceptions passent à d'autres filtres ou au handler par défaut.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Quel corps de réponse cet interceptor produit-il ?\n\n```\nintercept(ctx, next) {\n  return next.handle().pipe(map((data) => ({ data })));\n}\n```",
    "options": [
      "La valeur de retour du handler inchangée",
      "Un objet d'erreur avec le statut 500",
      "undefined, car map consomme la valeur",
      "{ \"data\": <valeur de retour du handler> }"
    ],
    "correctIndex": 3,
    "explanation": "map de RxJS enveloppe chaque valeur émise par le handler dans une propriété data ; l'enveloppe est la transformation de l'interceptor, pas un comportement par défaut de Nest.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Quels providers ce module rend-il disponibles à ses propres services ?\n\n```\n@Module({\n  imports: [TypeOrmModule.forFeature([Cat])],\n})\nexport class CatsModule {}\n```",
    "options": [
      "Un controller HTTP pour les entités Cat",
      "Un provider de repository pour l'entité Cat, injectable avec @InjectRepository(Cat)",
      "Un modèle Mongoose pour les documents Cat",
      "Une nouvelle connexion à la base de données nommée Cat"
    ],
    "correctIndex": 1,
    "explanation": "forFeature enregistre le repository de l'entité dans ce module sans créer de deuxième connexion ; la connexion elle-même vient de forRoot dans le module racine.",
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
    "question": "Que se passe-t-il lorsque cette application démarre contre une base de production ?\n\n```\nTypeOrmModule.forRoot({ type: \"postgres\", synchronize: true, entities: [User] })\n```",
    "options": [
      "Des migrations sont générées et appliquées en sécurité à la place",
      "L'application refuse de démarrer automatiquement en production",
      "TypeORM peut altérer le schéma pour correspondre à l'entité User, risquant de détruire des données",
      "Toutes les lignes User sont supprimées à chaque démarrage"
    ],
    "correctIndex": 2,
    "explanation": "synchronize pousse les changements d'entités directement dans le schéma au démarrage, ce qui est précisément le risque de perte de données en production ; la suppression de lignes n'est pas son comportement littéral et il n'exécute pas de migrations.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Quand la connexion Prisma est-elle fermée par ce service ?\n\n```\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleDestroy {\n  async onModuleDestroy() { await this.$disconnect(); }\n}\n```",
    "options": [
      "Pendant l'arrêt de l'application, lorsque onModuleDestroy s'exécute",
      "Après la fin de chaque requête individuelle",
      "À l'arrivée de la première requête",
      "Uniquement si une exception est levée dans un handler"
    ],
    "correctIndex": 0,
    "explanation": "Le hook de cycle de vie s'exécute à l'arrêt (et à la fermeture du contexte en test), en déconnectant le client ; déconnecter par requête casserait les requêtes suivantes.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Qu'active cet enregistrement dans CatsService ?\n\n```\n@Module({ imports: [MongooseModule.forFeature([{ name: Cat.name, schema: CatSchema }])] })\nconstructor(@InjectModel(Cat.name) private catModel: Model<Cat>) {}\n```",
    "options": [
      "catModel est un repository TypeORM pour les lignes Cat",
      "catModel valide les corps de requêtes HTTP",
      "catModel interroge et écrit des documents dans la collection cats",
      "catModel ouvre une nouvelle connexion au serveur MongoDB à chaque appel"
    ],
    "correctIndex": 2,
    "explanation": "forFeature construit un provider de modèle Mongoose à partir du schéma, et @InjectModel le fournit ; c'est propre à MongoDB, ni un repository SQL ni un validateur.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "database"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Quel comportement supplémentaire ce repository personnalisé ajoute-t-il ?\n\n```\n@Injectable()\nexport class CatsRepository extends Repository<Cat> {\n  findActive() { return this.find({ where: { active: true } }); }\n}\n```",
    "options": [
      "Le remplacement de l'injection de DataSource partout",
      "Un helper findActive() interrogeant uniquement les lignes Cat actives, en plus des méthodes standard du repository",
      "La création automatique d'une table cats au démarrage",
      "Le routage HTTP pour /cats/active"
    ],
    "correctIndex": 1,
    "explanation": "Étendre Repository hérite des méthodes CRUD et ajoute des requêtes métier comme findActive ; la création du schéma, le routage et la gestion des connexions restent ailleurs.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Qu'est-ce qui est commité si ce callback réussit ?\n\n```\nawait dataSource.transaction(async (manager) => {\n  await manager.save(Order, order);\n  await manager.save(Stock, stock);\n});\n```",
    "options": [
      "Uniquement le premier save, car la transaction commite tôt",
      "Aucune écriture, car les callbacks annulent par défaut",
      "Uniquement les écritures faites après le retour du callback",
      "Les écritures de la commande et du stock, atomiquement au commit"
    ],
    "correctIndex": 3,
    "explanation": "Lorsque le callback se résout, la transaction commite ensemble toutes les écritures du manager ; une erreur à l'intérieur annulerait les deux.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Que se passe-t-il au deuxième GET identique avec cet interceptor et @CacheTTL(60) ?\n\n```\n@Get(\"cats\")\n@CacheTTL(60)\nfindAll() { return this.service.findAll(); }\n```",
    "options": [
      "Le handler s'exécute une fois par minute selon un planning cron",
      "La réponse en cache du premier appel est retournée pendant 60 secondes sans réexécuter findAll",
      "Toutes les routes sont mises en cache 60 secondes quel que soit le TTL",
      "findAll s'exécute à nouveau mais son résultat est ajouté au cache"
    ],
    "correctIndex": 1,
    "explanation": "CacheTTL définit la durée de vie de l'entrée pour cette route, et CacheInterceptor sert les répétitions depuis le cache pendant cette fenêtre ; les autres routes conservent leurs propres TTL.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching",
      "interceptors"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "D'où vient cette valeur à l'exécution ?\n\n```\nconstructor(private config: ConfigService) {}\nconst host = this.config.get<string>(\"database.host\")\n```",
    "options": [
      "Des métadonnées d'entités TypeORM",
      "Uniquement des en-têtes de requête HTTP",
      "Uniquement de valeurs par défaut codées en dur dans main.ts",
      "Des sources de configuration chargées et fusionnées par ConfigModule, comme .env et les fabriques load"
    ],
    "correctIndex": 3,
    "explanation": "ConfigService lit les clés parmi ses sources enregistrées (fichiers env, fabriques load, env validé) ; les en-têtes et les métadonnées d'entités sont des entrées sans rapport.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Que modifie l'exécution de cette ligne pendant le bootstrap ?\n\n```\napp.useLogger(new Logger(\"Bootstrap\"));\n```",
    "options": [
      "Les lignes de journal du framework sont émises via cette instance Logger avec le contexte Bootstrap",
      "Tout le trafic HTTP est journalisé dans un fichier nommé Bootstrap",
      "Le niveau de journal est forcé à error uniquement",
      "La journalisation des requêtes TypeORM est désactivée"
    ],
    "correctIndex": 0,
    "explanation": "useLogger remplace l'implémentation du logger de Nest, de sorte que les journaux ultérieurs du framework utilisent l'instance fournie ; cela ne redirige pas vers des fichiers ni ne bascule la journalisation ORM à lui seul.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "bootstrapping"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Que reçoit ce handler pour des identifiants locaux valides ?\n\n```\n@UseGuards(AuthGuard(\"local\"))\n@Get(\"profile\")\nprofile(@Req() req) { return req.user; }\n```",
    "options": [
      "Un jeton d'accès JWT signé",
      "undefined tant qu'un décorateur personnalisé n'est pas utilisé",
      "L'objet utilisateur placé sur la requête par la méthode validate de la stratégie locale",
      "La paire brute nom d'utilisateur et mot de passe"
    ],
    "correctIndex": 2,
    "explanation": "Le guard local exécute la stratégie locale Passport, dont le résultat de validate() atterrit sur req.user pour que les handlers le retournent via @Req().",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Qui est autorisé par ce guard pour DELETE /cats/5 ?\n\n```\n@Injectable()\nexport class OwnerGuard implements CanActivate {\n  async canActivate(ctx: ExecutionContext) {\n    const req = ctx.switchToHttp().getRequest();\n    const cat = await this.cats.findById(req.params.id);\n    return cat.ownerId === req.user.id;\n  }\n}\n```",
    "options": [
      "Tout utilisateur, car les contrôles de propriété se font dans les pipes",
      "Tout utilisateur authentifié, car la connexion suffit",
      "Uniquement les utilisateurs avec un rôle admin dans les métadonnées",
      "Uniquement l'utilisateur authentifié qui possède le chat 5"
    ],
    "correctIndex": 3,
    "explanation": "Le guard compare l'ownerId de la ressource chargée avec req.user.id, de sorte que les non-propriétaires sont refusés avec 403 avant l'exécution du handler ; les métadonnées de rôle ne sont pas consultées ici.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Quels clients reçoivent les salutations de ce handler ?\n\n```\n@WebSocketGateway({ namespace: \"chat\" })\n@SubscribeMessage(\"hello\")\nhandleHello(@ConnectedSocket() client) { client.emit(\"greeting\", \"hi\"); }\n```",
    "options": [
      "Chaque client connecté au serveur",
      "Uniquement le socket connecté qui a envoyé hello, dans le namespace chat",
      "Tous les clients dans chaque namespace",
      "Personne, car emit exige une réponse HTTP"
    ],
    "correctIndex": 1,
    "explanation": "client.emit cible le socket connecté unique ; diffuser à tous exigerait server.emit ou un appel rooms/broadcast.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Avec autoSchemaFile non défini en schema-first et typePaths défini, d'où vient le schéma ?\n\n```\nGraphQLModule.forRoot({ driver: ApolloDriver, typePaths: [\"./**/*.graphql\"] })\n```",
    "options": [
      "Du document Swagger/OpenAPI",
      "Des entités TypeORM converties automatiquement",
      "Des fichiers .graphql correspondants à typePaths",
      "Des classes @ObjectType scannées au démarrage"
    ],
    "correctIndex": 2,
    "explanation": "Le schema-first charge le SDL depuis les fichiers globés par typePaths ; le code-first générerait plutôt un fichier de schéma depuis les décorateurs.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Que retourne ceci à l'exécution ?\n\n```\nexport class TasksService {\n  constructor(private scheduler: SchedulerRegistry) {}\n  names() { return [...this.scheduler.getCronJobs().keys()]; }\n}\n```",
    "options": [
      "Les noms de toutes les tâches cron enregistrées",
      "Tous les noms de files Bull",
      "Une liste de chemins de routes HTTP",
      "Les valeurs de toutes les variables d'environnement"
    ],
    "correctIndex": 0,
    "explanation": "SchedulerRegistry.getCronJobs() retourne une map du nom de tâche cron vers CronJob ; étaler ses clés liste les noms des tâches enregistrées.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Que se passe-t-il lorsque le processeur de cette tâche lève une erreur à sa première tentative ?\n\n```\nawait queue.add(\"welcome\", { userId: 1 }, { attempts: 3, backoff: { type: \"exponential\", delay: 1000 } });\n```",
    "options": [
      "La requête HTTP qui a ajouté la tâche échoue immédiatement",
      "La tâche est déplacée vers un planning cron",
      "La tâche est réessayée jusqu'à 3 tentatives avec des délais exponentiellement croissants",
      "La file supprime toutes les autres tâches"
    ],
    "correctIndex": 2,
    "explanation": "attempts/backoff configurent les réessais Bull traités de façon asynchrone par le worker ; l'ajout de la tâche réussit toujours immédiatement.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Qu'accomplit ce override avant compile() ?\n\n```\nconst module = await Test.createTestingModule({\n  providers: [UsersService],\n})\n.overrideProvider(UsersRepository)\n.useValue({ find: jest.fn().mockResolvedValue([]) })\n.compile();\n```",
    "options": [
      "UsersService reçoit l'objet mock au lieu du vrai UsersRepository",
      "Le module de test enregistre une vraie connexion à la base de données",
      "module.get(UsersService) crée automatiquement le mock",
      "UsersRepository est supprimé du code pour les tests"
    ],
    "correctIndex": 0,
    "explanation": "overrideProvider remplace la valeur du token provider dans le conteneur de test par le double fourni, de sorte que le service sous test utilise le stub.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Pourquoi cette spec attend-elle app.init() dans beforeAll ?\n\n```\nbeforeAll(async () => { app = moduleFixture.createNestApplication(); await app.init(); });\n```",
    "options": [
      "Il se connecte à la base de production",
      "Il lance le mode watch de Jest pour la suite",
      "Il génère le document OpenAPI pour les assertions",
      "Les routes, middlewares et hooks de cycle de vie sont prêts avant que supertest envoie des requêtes"
    ],
    "correctIndex": 3,
    "explanation": "createNestApplication construit seulement l'app ; init() effectue l'initialisation dont supertest a besoin via app.getHttpServer().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "bootstrapping"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Quels fichiers cette commande génère-t-elle ?\n\n```\n// nest g resource users --no-spec\n```",
    "options": [
      "Uniquement un seul fichier users.controller.ts",
      "Le module, le controller et le service pour users, sans fichiers spec",
      "Un projet de base de données complet avec migrations",
      "Un document OpenAPI et des routes"
    ],
    "correctIndex": 1,
    "explanation": "nest generate resource scaffolde le triplet de ressource (module, controller, service) et les DTO en mode CRUD ; --no-spec omet simplement les fichiers de test.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Qu'apparaît-il dans le document généré pour ce champ DTO ?\n\n```\nexport class CreateCatDto {\n  @ApiProperty({ example: \"Tom\", description: \"Cat name\" })\n  name: string;\n}\n```",
    "options": [
      "name comme propriété chaîne avec l'exemple Tom et la description donnée",
      "Une route POST /cats acceptant name",
      "L'application à l'exécution que name égale Tom",
      "Une colonne de base de données requise et validée"
    ],
    "correctIndex": 0,
    "explanation": "@ApiProperty écrit des métadonnées de schéma dans le document OpenAPI ; la validation, la persistance et le routage relèvent d'autres mécanismes.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "dto"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Quel transport ce client utilise-t-il ?\n\n```\nClientsModule.register([{ name: \"MATH\", transport: Transport.TCP, options: { host: \"127.0.0.1\", port: 8877 } }])\n```",
    "options": [
      "Un namespace WebSocket nommé MATH",
      "Redis pub/sub sur le port par défaut",
      "Des requêtes HTTP vers localhost:3000",
      "TCP vers le microservice en écoute sur 127.0.0.1:8877"
    ],
    "correctIndex": 3,
    "explanation": "Transport.TCP avec les options host/port configure un proxy client TCP ; le nom MATH n'est que le token d'injection pour @Inject(\"MATH\").",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices",
      "dependency-injection"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Sur quoi ce guard branche-t-il ?\n\n```\nconst type = context.getType();\nif (type === \"http\") { /* read HTTP request */ }\n```",
    "options": [
      "Le type TypeScript du premier paramètre du handler",
      "Le type de transport (http, rpc ou ws) de l'exécution courante",
      "La version de la bibliothèque cliente",
      "Le code de statut HTTP qui sera envoyé"
    ],
    "correctIndex": 1,
    "explanation": "getType() distingue les contextes HTTP, RPC et WebSocket pour que l'enhancer choisisse le bon accesseur ; il rapporte le transport, pas les types statiques ni les codes de statut.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "guards"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Quel filtre répond lorsque les deux sont enregistrés globalement dans cet ordre ?\n\n```\napp.useGlobalFilters(new HttpExceptionFilter());\napp.useGlobalFilters(new AllExceptionsFilter());\n```",
    "options": [
      "Les deux filtres s'exécutent et leurs réponses sont fusionnées",
      "Aucun, car les filtres globaux exigent des tokens APP_FILTER",
      "HttpExceptionFilter pour les HttpExceptions, car il correspond en premier ; les autres passent à AllExceptionsFilter",
      "AllExceptionsFilter pour toute exception, car il a été enregistré en dernier"
    ],
    "correctIndex": 2,
    "explanation": "Les filtres sont consultés dans l'ordre de liaison face à leurs types @Catch, de sorte que le filtre spécifique HttpException gagne pour les erreurs HTTP et le attrape-tout traite le reste.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Qu'est-ce que les providers de CatsModule peuvent injecter depuis cet import ?\n\n```\n@Module({ imports: [UsersModule] })\nexport class CatsModule {}\n```",
    "options": [
      "Uniquement les providers listés dans les exports de UsersModule",
      "Rien, car les modules importés ne partagent aucun provider",
      "Chaque provider déclaré dans UsersModule, exporté ou non",
      "Les controllers de UsersModule"
    ],
    "correctIndex": 0,
    "explanation": "Les modules importés exposent uniquement leurs providers exportés aux consommateurs ; les providers non exportés et les controllers restent privés au module exportateur.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "providers"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Quel chemin traite cette requête avec le versionnement URI activé ?\n\n```\n@Controller({ path: \"cats\", version: \"1\" })\nexport class CatsController {\n  @Get()\n  findAll() { return []; }\n}\n```",
    "options": [
      "GET /cats?version=1",
      "GET /cats/v1",
      "GET /v1/cats",
      "GET /1/cats"
    ],
    "correctIndex": 2,
    "explanation": "Le versionnement URI place le segment de version avant le chemin du controller, donnant /v1/cats ; le style query-version et le style suffixe appartiennent à d'autres stratégies.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Combien d'instances de MyService existent par module avec cet enregistrement ?\n\n```\n@Module({ providers: [{ provide: MyService, useClass: MyService }] })\nexport class AppModule {}\n```",
    "options": [
      "Une instance par requête HTTP",
      "Une instance partagée pour le module, car la portée par défaut est singleton",
      "Deux instances, une pour le token et une pour la classe",
      "Une instance par point d'injection, car useClass implique transient"
    ],
    "correctIndex": 1,
    "explanation": "useClass indique seulement comment construire la valeur du token ; la portée par défaut reste singleton par module sauf changement explicite de scope.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Qu'est-ce qui est injecté lorsqu'aucun provider ne correspond à ce paramètre ?\n\n```\nconstructor(@Optional() private logger?: AuditService) {}\n```",
    "options": [
      "L'instance de la classe du module",
      "Un nouvel AuditService créé hors du conteneur",
      "Un objet vide {}",
      "undefined, sans erreur de résolution"
    ],
    "correctIndex": 3,
    "explanation": "@Optional() rend la dépendance « non requise », de sorte que Nest fournit undefined au lieu de lever UnknownDependenciesException ; cela ne fabrique pas d'instances.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Que faut-il ajouter pour que cette injection compile au démarrage ?\n\n```\n// UsersModule exports: []\n@Module({ imports: [UsersModule] })\nexport class CatsModule {}\n// CatsService constructor: private users: UsersService\n```",
    "options": [
      "CatsService doit appeler new UsersService() dans son constructeur",
      "UsersService doit être ajouté aux exports de UsersModule (et y être fourni)",
      "UsersModule doit être décoré avec @Global() dans tous les cas",
      "ClsService doit être copié dans les providers de CatsModule comme deuxième instance"
    ],
    "correctIndex": 1,
    "explanation": "L'injection inter-modules exige que le provider soit à la fois fourni et exporté par son module, puis importé par le consommateur ; la duplication créerait une instance distincte.",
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
    "question": "Que ne démarre PAS cet extrait ?\n\n```\nconst ctx = await NestFactory.createApplicationContext(AppModule);\nawait ctx.get(MyService).run();\n```",
    "options": [
      "Le système de modules lui-même",
      "Les tâches planifiées définies comme providers",
      "Les hooks de cycle de vie des providers",
      "Un serveur HTTP ; seuls le contexte DI et l'appel du service s'exécutent"
    ],
    "correctIndex": 3,
    "explanation": "Un contexte d'application amorce Nest pour un travail non HTTP sans écoute sur un port ; servir du HTTP exige create() plus listen().",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Dans quel ordre ces logs apparaissent-ils au démarrage ?\n\n```\nclass A implements OnModuleInit, OnApplicationBootstrap {\n  onModuleInit() { console.log(\"module\"); }\n  onApplicationBootstrap() { console.log(\"bootstrapped\"); }\n}\n```",
    "options": [
      "module, puis bootstrapped",
      "module uniquement, car les hooks bootstrap s'exécutent par requête",
      "bootstrapped, puis module",
      "bootstrapped uniquement, car les hooks init servent à l'arrêt"
    ],
    "correctIndex": 0,
    "explanation": "Tous les hooks onModuleInit s'exécutent pendant l'initialisation des modules, et onApplicationBootstrap se déclenche ensuite une fois chaque module prêt.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Quelles routes passent à travers ce middleware de classe ?\n\n```\nconfigure(consumer: MiddlewareConsumer) {\n  consumer.apply(LoggerMiddleware).exclude(\"cats/(.*)\").forRoutes(CatsController);\n}\n```",
    "options": [
      "Chaque route de l'application",
      "Uniquement les routes cats/(.*)",
      "Les routes de CatsController sauf celles correspondant à cats/(.*)",
      "Les routes des modules importés après CatsModule"
    ],
    "correctIndex": 2,
    "explanation": "exclude() retire le motif cats/(.*) de l'application du middleware pour les routes de CatsController ; forRoutes le scope plutôt que de le globaliser.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "controllers"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Quelles valeurs ce handler reçoit-il pour ?active=yes et ?active=true ?\n\n```\n@Get()\nlist(@Query(\"active\", ParseBoolPipe) active: boolean) { return typeof active; }\n```",
    "options": [
      "Les deux arrivent comme les chaînes \"yes\" et \"true\"",
      "yes arrive comme false et true comme true",
      "Les deux arrivent comme le booléen true",
      "yes est rejeté avec 400 ; true arrive comme booléen true"
    ],
    "correctIndex": 3,
    "explanation": "ParseBoolPipe n'accepte que les chaînes littérales true/false, les convertit en booléens et rejette les autres entrées comme yes.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes",
      "request-objects"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Quelle réponse un client obtient-il lorsque ce guard retourne false ?\n\n```\n@Injectable()\nexport class DenyGuard implements CanActivate {\n  canActivate() { return false; }\n}\n@UseGuards(DenyGuard)\n@Get(\"admin\")\nadmin() { return \"secret\"; }\n```",
    "options": [
      "500 Internal Server Error",
      "403 Forbidden, et le handler ne s'exécute jamais",
      "401 Unauthorized avec une page de connexion",
      "200 avec la chaîne secret"
    ],
    "correctIndex": 1,
    "explanation": "Retourner false de canActivate refuse l'accès ; Nest court-circuite avec 403 avant l'exécution des interceptors, des pipes et du handler.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Quelles métadonnées ceci définit-il sur le handler ?\n\n```\nconst Roles = (...roles: string[]) => SetMetadata(\"roles\", roles);\n@Roles(\"admin\", \"editor\")\n@Get(\"dashboard\")\ndashboard() {}\n```",
    "options": [
      "Un en-tête HTTP envoyé avec chaque réponse",
      "Un token de provider nommé roles",
      "Les métadonnées clé \"roles\" avec la valeur [\"admin\", \"editor\"], lisibles via Reflector",
      "Des paramètres de route nommés admin et editor"
    ],
    "correctIndex": 2,
    "explanation": "SetMetadata attache des métadonnées réflexives au handler ; les guards les lisent avec Reflector.get(\"roles\", handler), et cela ne crée ni routes, ni en-têtes, ni providers.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "guards"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Quelle valeur ce handler retourne-t-il pour GET /users/42/posts/7 ?\n\n```\n@Get(\"users/:userId/posts/:postId\")\nshow(@Param(\"userId\") userId: string, @Param(\"postId\") postId: string) { return `${userId}:${postId}`; }\n```",
    "options": [
      "\"42:7\"",
      "undefined:undefined",
      "Un objet { userId: 42, postId: 7 } en nombres",
      "\"7:42\""
    ],
    "correctIndex": 0,
    "explanation": "Les décorateurs @Param nommés extraient les segments de chemin correspondants comme chaînes, de sorte que le template retourne 42:7 ; une conversion numérique exigerait un pipe comme ParseIntPipe.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "request-objects"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Que retourne ce handler lorsque l'en-tête x-trace-id: t-9 est envoyé ?\n\n```\n@Get(\"trace\")\ntrace(@Headers(\"x-trace-id\") traceId: string) { return traceId ?? \"missing\"; }\n```",
    "options": [
      "\"missing\", car @Headers ne lit que les champs du corps",
      "La map complète des en-têtes",
      "\"t-9\"",
      "L'objet requête lui-même"
    ],
    "correctIndex": 2,
    "explanation": "Passer une clé à @Headers extrait cette valeur d'en-tête unique ; sans clé il retournerait tous les en-têtes, et le corps se lit via @Body.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Que retourne ce handler pour POST {\"name\":\"Ann\",\"age\":30} avec @IsInt() de class-validator sur age et @IsString() sur name ?\n\n```\n@Post()\ncreate(@Body() dto: CreateCatDto) { return instanceName(dto); }\n```",
    "options": [
      "L'instance DTO validée avec name Ann et age 30 (ou un 400 si la validation échoue)",
      "Uniquement le champ age, car name est une chaîne",
      "Une chaîne JSON brute du corps",
      "undefined, car les DTO ne sont que des types"
    ],
    "correctIndex": 0,
    "explanation": "Avec ValidationPipe, @Body matérialise une instance DTO après validation ; les charges invalides n'atteignent jamais le handler, et les chaînes JSON brutes ne sont pas retournées.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\nAvec transform: true et @Type(() => Number) sur age, quel type le handler voit-il pour age \"30\" en JSON ?\nclass Dto { @IsInt() @Type(() => Number) age: number; }\n```",
    "options": [
      "undefined, car @Type supprime le champ",
      "Une erreur 400, car IsInt rejette les chaînes avant la transformation",
      "La chaîne \"30\", car les nombres JSON restent des chaînes",
      "Le nombre 30 après conversion class-transformer avant validation"
    ],
    "correctIndex": 3,
    "explanation": "transform exécute d'abord class-transformer, de sorte que @Type convertit \"30\" en le nombre 30 et @IsInt passe ensuite ; sans transform, la chaîne échouerait.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Qu'est-ce qui est exclu de cette réponse avec un @Exclude() au niveau classe ?\n\n```\n@Exclude()\nexport class UserDto {\n  @Expose() id: number;\n  @Expose() name: string;\n  password: string;\n}\n```",
    "options": [
      "Uniquement id, car name n'a pas de décorateur",
      "password, car par défaut seuls les propriétés @Expose() sont sérialisées",
      "id et name, car Exclude au niveau classe bloque tout",
      "Rien, car @Exclude sur une classe est ignoré"
    ],
    "correctIndex": 1,
    "explanation": "@Exclude au niveau classe inverse le défaut en opt-in : seules les propriétés @Expose (id, name) sortent, tandis que password reste masqué.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Quel corps ce filtre envoie-t-il pour un NotFoundException(\"Cat 5 missing\") levé ?\n\n```\n@Catch(NotFoundException)\ncatch(exception: NotFoundException, host: ArgumentsHost) {\n  const res = host.switchToHttp().getResponse();\n  res.status(404).json({ statusCode: 404, message: exception.message });\n}\n```",
    "options": [
      "{ \"statusCode\": 404, \"message\": \"Cat 5 missing\" }",
      "Le { statusCode: 404, message: [\"Cat 5 missing\"], error: \"Not Found\" } par défaut de Nest",
      "Un corps vide avec le statut 200",
      "Une redirection vers /cats/5"
    ],
    "correctIndex": 0,
    "explanation": "Le filtre écrit la réponse à la main via l'objet réponse de la plateforme, de sorte que le client reçoit exactement le JSON envoyé.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Que fait cet interceptor aux réponses réussies ?\n\n```\nintercept(ctx, next) {\n  return next.handle().pipe(catchError((err) => { throw err; }));\n}\n```",
    "options": [
      "Il journalise et avale toutes les exceptions",
      "Il transforme les résultats en objets vides",
      "Il convertit les erreurs en réponses 200 portant l'erreur",
      "Il laisse passer les valeurs réussies inchangées ; les erreurs sont relancées telles quelles"
    ],
    "correctIndex": 3,
    "explanation": "catchError ne voit que les échecs, et relancer laisse la gestion d'erreurs aux filtres ; les émissions réussies traversent intactes.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "exception-filters"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Que reçoit cette fabrique forRootAsync ?\n\n```\nTypeOrmModule.forRootAsync({\n  imports: [ConfigModule],\n  inject: [ConfigService],\n  useFactory: (config: ConfigService) => ({ type: \"postgres\", host: config.get(\"DB_HOST\") }),\n})\n```",
    "options": [
      "Les arguments de ligne de commande process.argv",
      "L'instance ConfigService, utilisée pour construire les options TypeORM",
      "L'objet requête HTTP",
      "Un DataSource déjà connecté"
    ],
    "correctIndex": 1,
    "explanation": "forRootAsync résout ses dépendances depuis imports/inject et les passe à useFactory, permettant des options construites depuis des services de configuration.",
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
    "question": "Que retourne cet appel pour un id existant ?\n\n```\nconst saved = await this.repo.save(this.repo.create({ name: \"Tom\" }));\n```",
    "options": [
      "Le nombre de lignes affectées (1)",
      "undefined, car save insère silencieusement",
      "L'entité Cat persistée, y compris sa clé primaire générée",
      "Une Promise qui ne se résout qu'après un flush() manuel"
    ],
    "correctIndex": 2,
    "explanation": "create() construit une instance non sauvegardée et save() la persiste, en se résolvant vers l'entité avec ses identifiants générés ; les comptes de lignes viennent plutôt des objets résultat update/delete.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "En quoi la validation du schéma Prisma diffère-t-elle du ValidationPipe de Nest dans une pile typique ?",
    "options": [
      "Prisma valide les données contre le schéma de base au niveau client/requête, tandis que ValidationPipe valide les DTO entrants à la frontière HTTP",
      "ValidationPipe écrit les migrations Prisma",
      "Les contrôles de schéma Prisma appliquent les décorateurs class-validator sur les DTO",
      "C'est le même mécanisme appliqué deux fois"
    ],
    "correctIndex": 0,
    "explanation": "Les deux couches protègent des frontières différentes : la validation DTO façonne l'entrée HTTP, Prisma vérifie les requêtes contre le modèle de données ; ni l'une ni l'autre n'accomplit le travail de l'autre.",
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
    "question": "Que fournit MongooseModule.forRootAsync que forRoot ne fournit pas ?",
    "options": [
      "Un pooling de connexions désactivé par défaut",
      "Des migrations de schéma automatiques au démarrage",
      "Des options construites de façon asynchrone depuis des providers injectés, comme ConfigService, avant la connexion",
      "Un deuxième serveur MongoDB indépendant"
    ],
    "correctIndex": 2,
    "explanation": "La variante asynchrone résout les dépendances (imports/inject) et les transmet à useFactory pour l'URI/les options de connexion, à l'image des motifs forRootAsync ailleurs.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose",
      "configuration"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Pourquoi injecter un token de repository plutôt que le DataSource dans la plupart des services Nest ?",
    "options": [
      "Le DataSource ne peut pas du tout être injecté dans Nest",
      "Le repository est scopé à une entité et masque les détails des requêtes derrière une API de type collection",
      "Les repositories sont créés par requête automatiquement",
      "Injecter le DataSource force synchronize: true"
    ],
    "correctIndex": 1,
    "explanation": "forFeature enregistre un repository par entité pour que les services dépendent d'une API étroite ; l'injection du DataSource est possible mais plus large, et scope/synchronize sont sans rapport.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Que faut-il pour que deux écritures soient atomiques dans une transaction TypeORM ?",
    "options": [
      "La requête HTTP doit porter une clé d'idempotence",
      "Les deux écritures doivent être des requêtes GET",
      "L'une des écritures peut utiliser le repository par défaut hors du callback",
      "Les deux passent par le manager transactionnel/entity manager dans le même scope de callback"
    ],
    "correctIndex": 3,
    "explanation": "L'atomicité exige que toutes les opérations participantes utilisent le manager de la transaction avant le commit ; les écritures via le repository par défaut échappent à la transaction.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "typeorm"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Que devient une entrée en cache lorsque son TTL expire ?",
    "options": [
      "Le handler lève CacheMissException",
      "La requête suivante est un miss, le handler se réexécute, et une entrée fraîche peut être stockée",
      "L'entrée est servie indéfiniment jusqu'au redémarrage de l'app",
      "Toutes les entrées en cache sont vidées immédiatement"
    ],
    "correctIndex": 1,
    "explanation": "L'expiration du TTL fait manquer les recherches suivantes et se repeupler via le handler/interceptor ; l'expiration ne vide pas les clés sans rapport et ne lève pas d'exceptions.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Pourquoi valider les variables d'environnement au démarrage avec un schéma ?",
    "options": [
      "La validation peuple automatiquement le schéma de base de données",
      "Les valeurs validées deviennent des en-têtes de réponse HTTP",
      "La validation de schéma remplace entièrement ConfigModule",
      "Une configuration invalide ou manquante échoue tôt avant que le serveur accepte du trafic, au lieu d'échouer obscurément plus tard"
    ],
    "correctIndex": 3,
    "explanation": "La validation d'env (par exemple avec Joi ou zod) fait échouer le démarrage sur une mauvaise config, donnant aux opérateurs une erreur claire ; elle ne touche ni la persistance, ni les en-têtes, ni le chargement des modules lui-même.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration",
      "bootstrapping"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Qu'obtient-on en définissant un filtre de niveau de journal personnalisé sur le Logger ?",
    "options": [
      "Les messages sous le niveau configuré sont supprimés tandis que ceux de sévérité supérieure sont émis",
      "Les codes de statut HTTP sous 400 deviennent des erreurs",
      "Les requêtes en base de données sont journalisées automatiquement",
      "Chaque message est dupliqué vers tous les transports"
    ],
    "correctIndex": 0,
    "explanation": "Le filtrage par niveau conditionne l'émission à la sévérité (verbose/debug/log/warn/error), de sorte qu'un logger au niveau warn supprime les lignes log/debug routinières ; transports et journalisation ORM sont des réglages distincts.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Que retourne typiquement validate(payload) d'une stratégie JWT ?",
    "options": [
      "Le hash du mot de passe de l'utilisateur",
      "La chaîne brute du jeton encodé",
      "Un objet principal (comme l'id utilisateur et les rôles) distillé du payload décodé du jeton, attaché à req.user",
      "Un nouveau jeton d'accès signé"
    ],
    "correctIndex": 2,
    "explanation": "validate() façonne le principal authentifié utilisé en aval ; la signature a lieu à la connexion, et les champs sensibles comme les hashes de mot de passe sont volontairement exclus.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Quel motif combine les contrôles de rôle avec des règles au niveau ressource ?",
    "options": [
      "Un middleware qui ne vérifie que la syntaxe de l'en-tête Authorization",
      "Un pipe qui valide la forme du corps de la requête",
      "Un interceptor qui met la réponse en cache par rôle",
      "Un guard qui lit les métadonnées de rôle via Reflector et inspecte en plus la ressource chargée et l'utilisateur courant"
    ],
    "correctIndex": 3,
    "explanation": "Les métadonnées de rôle disent quels rôles peuvent appeler ceci, tandis que les contrôles de propriété/capacité exigent le principal et la ressource dans un guard ; pipes et interceptors servent d'autres étapes.",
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
    "question": "Qu'injecte @WebSocketServer() dans une gateway ?",
    "options": [
      "Un socket client connecté unique",
      "L'instance du serveur socket sous-jacente pour diffuser vers les clients",
      "L'instance du module de la gateway",
      "Le serveur HTTP de l'application Nest"
    ],
    "correctIndex": 1,
    "explanation": "@WebSocketServer expose l'objet serveur socket pour que les handlers émettent vers des rooms ou tous les clients ; un client unique s'obtient plutôt avec @ConnectedSocket.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets",
      "decorators"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "En GraphQL code-first, que doit porter une classe de type de champ pour que Nest l'émette ?",
    "options": [
      "Les métadonnées Swagger @ApiProperty",
      "Uniquement un décorateur TypeORM @Entity",
      "Des décorateurs comme @ObjectType et @Field décrivant le type et ses champs",
      "Une entrée de fichier .graphql par classe"
    ],
    "correctIndex": 2,
    "explanation": "Le code-first dérive le SDL des décorateurs GraphQL et des types reflétés ; les décorateurs d'entité et Swagger appartiennent à d'autres couches.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql",
      "decorators"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Que fait @Timeout(5000) sur une méthode de provider ?",
    "options": [
      "Il exécute la méthode une fois après un délai de 5 secondes au démarrage de l'application",
      "Il annule la méthode si elle dure plus de 5 secondes",
      "Il répète la méthode toutes les 5 secondes indéfiniment",
      "Il définit un timeout de 5 secondes sur les réponses HTTP"
    ],
    "correctIndex": 0,
    "explanation": "@Timeout planifie une exécution unique différée via le registre du scheduler ; la répétition relève de @Interval/@Cron, et les timeouts de réponse sont le territoire des interceptors.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Quel est le rôle d'une classe décorée @Processor dans l'intégration Bull ?",
    "options": [
      "Elle enregistre des expressions cron pour la file",
      "Elle sérialise les réponses retournées aux clients HTTP",
      "Elle consomme des tâches depuis une file nommée et les traite de façon asynchrone dans les workers",
      "Elle met des requêtes HTTP en file"
    ],
    "correctIndex": 2,
    "explanation": "Les processors sont le côté worker d'une file : ils ramassent des tâches nommées et exécutent des handlers hors du cycle de requête.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Comment affirmer qu'un provider est un singleton au sein d'un module de test ?",
    "options": [
      "Le récupérer deux fois avec module.get(token) et s'attendre à ce que les deux références soient identiques",
      "Affirmer que le constructeur s'est exécuté exactement une fois par fichier de test",
      "Appeler compile() deux fois et comparer les builders",
      "Vérifier que le fichier de la classe du provider est importé une seule fois"
    ],
    "correctIndex": 0,
    "explanation": "Dans un conteneur compilé, un provider de portée par défaut se résout vers la même instance, de sorte que deux appels get() retournent la même référence ; recompiler crée un nouveau conteneur.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "providers"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Que doit faire une spec e2e avec app.close() dans afterAll ?",
    "options": [
      "C'est optionnel car Jest tuera le processus de toute façon",
      "Il supprime le module de test du système de fichiers",
      "Il annule automatiquement la base de test",
      "Fermer l'application pour que les serveurs/handles ouverts ne maintiennent pas Jest en marche"
    ],
    "correctIndex": 3,
    "explanation": "Fermer l'app libère le serveur HTTP et les ressources du cycle de vie pour que le processus de test s'arrête proprement ; le nettoyage de la base est une préoccupation distincte.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing",
      "testing"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Que rapporte nest info dans un projet Nest ?",
    "options": [
      "Le schéma de base de données courant",
      "Les versions d'environnement et de dépendances utiles pour les rapports de bogues",
      "Les chemins OpenAPI générés",
      "Une liste de toutes les routes enregistrées"
    ],
    "correctIndex": 1,
    "explanation": "nest info affiche les versions du runtime, de l'OS et des packages à inclure dans les issues ; routes et schémas viennent d'autres outils.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Qu'indique @ApiBearerAuth() sur un controller dans le document OpenAPI ?",
    "options": [
      "Les endpoints exigent un jeton bearer, affiché avec un schéma Authorization dans l'UI de docs",
      "Swagger UI connectera automatiquement les utilisateurs",
      "Nest valide automatiquement les JWT sur ces routes",
      "Le controller n'est joignable qu'en HTTPS"
    ],
    "correctIndex": 0,
    "explanation": "@ApiBearerAuth documente le schéma de sécurité pour les consommateurs et l'UI ; l'application réelle vient toujours de guards comme AuthGuard.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "authentication"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Qu'active une application hybride créée avec connectMicroservice() ?",
    "options": [
      "Deux processus séparés partageant un module",
      "La conversion automatique des routes HTTP en motifs de messages",
      "Une gateway WebSocket sans en déclarer une",
      "Un seul processus Nest servant à la fois les routes HTTP et les handlers de messages microservice"
    ],
    "correctIndex": 3,
    "explanation": "Les apps hybrides attachent des listeners microservice à une instance d'application HTTP existante ; transports et motifs restent distincts des routes HTTP.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices",
      "bootstrapping"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "En quoi getHandler() diffère-t-il de getClass() sur ExecutionContext ?",
    "options": [
      "Les deux retournent le même objet dans chaque transport",
      "getHandler() retourne la méthode handler de route en cours d'exécution, tandis que getClass() retourne la classe du controller (ou gateway/resolver)",
      "getClass() retourne la classe du module qui possède le provider",
      "getHandler() retourne le handler HTTP du serveur ; getClass() retourne la classe DTO"
    ],
    "correctIndex": 1,
    "explanation": "Les enhancers utilisent getHandler()/getClass() pour lire les métadonnées placées sur la méthode ou sa classe ; les autres paires décrivent des artefacts entièrement différents.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "decorators"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Où un filtre global doit-il se situer en précédence de liaison par rapport à un filtre @UseFilters propre à une route ?",
    "options": [
      "Un seul des deux peut jamais être enregistré",
      "Les filtres globaux écrasent toujours les filtres de route",
      "Le filtre propre à la route est plus spécifique et a la précédence pour cette route",
      "L'ordre d'enregistrement seul décide, quel que soit le scope"
    ],
    "correctIndex": 2,
    "explanation": "La spécificité gagne : @UseFilters sur le handler/controller s'applique avant les filtres globaux pour cette route, tandis que les globaux interceptent tout le reste.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Pourquoi regrouper providers, controllers et imports liés dans un seul module de fonctionnalité ?",
    "options": [
      "Il définit une unité cohérente avec des exports explicites, de sorte que les autres modules ne dépendent que de sa surface publique",
      "Les modules existent uniquement pour satisfaire le générateur CLI",
      "Regrouper des modules permet à Nest de sauter l'enregistrement des dépendances",
      "Les modules de fonctionnalité doivent toujours être globaux"
    ],
    "correctIndex": 0,
    "explanation": "Un module de fonctionnalité encapsule son interne et ne publie que des providers exportés, ce qui rend les dépendances inter-modules explicites et remplaçables.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Que modifie @HttpCode(204) sur un handler DELETE ?",
    "options": [
      "Tous les handlers DELETE de l'app retournent 204",
      "Le corps de la réponse est forcé à contenir la chaîne 204",
      "Le statut de réussite devient 204 No Content au lieu du défaut de Nest pour cette méthode",
      "Le handler est retiré du routage"
    ],
    "correctIndex": 2,
    "explanation": "@HttpCode écrase le statut par défaut (201 pour POST, 200 pour la plupart des autres) ; les réponses 204 ne portent pas de corps par sémantique HTTP.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers",
      "routing"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Que reçoit useFactory lorsque son tableau inject liste des tokens ?",
    "options": [
      "Aucun argument ; les fabriques doivent appeler module.get elles-mêmes",
      "Les valeurs résolues de ces tokens, dans l'ordre listé, comme arguments de la fabrique",
      "L'instance du module qui a déclaré le provider",
      "Les objets requête et réponse HTTP"
    ],
    "correctIndex": 1,
    "explanation": "La liste inject est résolue par le conteneur et fournie positionnellement à useFactory, ce qui permet aux fabriques de composer d'autres providers.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers",
      "dependency-injection"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Quand Nest lève-t-il UnknownDependenciesException ?",
    "options": [
      "Lorsqu'un provider est enregistré deux fois avec la même classe",
      "Lorsqu'un handler HTTP retourne undefined",
      "Lorsqu'un filtre global intercepte une erreur",
      "Lorsqu'une dépendance du constructeur n'a aucun provider correspondant visible dans le module"
    ],
    "correctIndex": 3,
    "explanation": "La résolution échoue au démarrage si un type/token de paramètre requis n'est pas fourni (directement ou via les exports) ; les classes dupliquées et le comportement des handlers sont sans rapport.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Pourquoi garder des controllers minces et déléguer à des services dans les applications Nest ?",
    "options": [
      "Des controllers minces rendent la validation DTO inutile",
      "Les handlers restent concentrés sur les préoccupations HTTP tandis que la logique métier réutilisable et testable vit dans des services injectables",
      "Les services sont automatiquement exposés comme routes",
      "Les controllers ne peuvent pas appeler d'autres providers dans Nest"
    ],
    "correctIndex": 1,
    "explanation": "La délégation sépare le transport des cas d'utilisation, laissant les services réutilisables par les gateways, resolvers et tests sans plomberie HTTP.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services",
      "controllers"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Que modifie le passage d'un ExpressAdapter personnalisé à NestFactory.create ?",
    "options": [
      "Il force l'application sur le port 80",
      "Il remplace le conteneur DI par un middleware Express",
      "Il désactive tous les décorateurs Nest sur les handlers",
      "Nest tourne sur Express via cette instance d'adaptateur au lieu d'instancier son adaptateur par défaut"
    ],
    "correctIndex": 3,
    "explanation": "L'adaptateur de plateforme abstrait le moteur HTTP sous-jacent (Express ou Fastify) ; le changer modifie l'implémentation du serveur, pas la DI ni la sémantique de routage.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Quel hook convient pour libérer un pool de connexions à la base de données ?",
    "options": [
      "onModuleDestroy (et les hooks d'arrêt lors des signaux de terminaison)",
      "onApplicationBootstrap, car il s'exécute en dernier au démarrage",
      "onModuleInit, car il s'exécute par requête",
      "Aucun hook ; les pools doivent être fermés manuellement dans les handlers"
    ],
    "correctIndex": 0,
    "explanation": "Les hooks destroy/shutdown s'exécutent à la fermeture du module/contexte, moment où les pools doivent être drainés et les connexions libérées.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "database"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Que fait next() dans un middleware fonctionnel ?",
    "options": [
      "Il résout le handler de route immédiatement",
      "Il envoie une réponse 204",
      "Il passe la main au middleware ou à l'étape suivante du pipeline",
      "Il démarre la requête HTTP suivante"
    ],
    "correctIndex": 2,
    "explanation": "Appeler next() continue la chaîne ; l'omettre sans terminer la réponse bloque la requête, et l'invocation du handler a lieu plus tard dans le pipeline.",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Comment plusieurs pipes liés à un paramètre se composent-ils ?",
    "options": [
      "Ils sont triés alphabétiquement par nom de classe",
      "Ils s'exécutent en parallèle et les résultats sont fusionnés",
      "Seul le premier pipe du tableau est exécuté",
      "Ils s'exécutent séquentiellement en chaîne, chacun recevant la sortie du pipe précédent"
    ],
    "correctIndex": 3,
    "explanation": "Les chaînes de pipes transforment les valeurs séquentiellement : la sortie de chaque pipe devient l'entrée du suivant, de sorte qu'un pipe ultérieur voit la valeur déjà transformée plutôt que le paramètre brut.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Que doit faire un guard lorsque les métadonnées de rôles requis sont absentes ?",
    "options": [
      "Toujours refuser avec 403",
      "Autoriser la requête (retourner true) si la route est volontairement non protégée, après les contrôles d'authentification",
      "Lever une erreur 500 demandant des métadonnées",
      "Rediriger automatiquement vers une page de connexion"
    ],
    "correctIndex": 1,
    "explanation": "Sans métadonnées de rôles, le guard n'a rien à faire appliquer au-delà de l'authentification, donc il autorise ; les routes voulant une protection y souscrivent via des métadonnées.",
    "docUrl": "https://docs.nestjs.com/guards",
    "topics": [
      "guards",
      "authorization"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Que reçoit la fabrique de createParamDecorator comme deuxième argument ?",
    "options": [
      "Uniquement l'objet réponse HTTP",
      "Une instance ConfigService",
      "L'ExecutionContext de l'invocation courante du handler",
      "Le tableau des providers du module"
    ],
    "correctIndex": 2,
    "explanation": "La signature de la fabrique est (data, ctx), où ctx expose switchToHttp/Rpc/Ws pour extraire des valeurs comme req.user.",
    "docUrl": "https://docs.nestjs.com/custom-decorators",
    "topics": [
      "decorators",
      "execution-context"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Comment déclare-t-on des paramètres de route optionnels dans Nest ?",
    "options": [
      "Avec un suffixe \"?\" sur le nom du paramètre dans le chemin, comme :id?",
      "Avec un segment wildcard *",
      "En écrivant :id(optional) dans le chemin",
      "En rendant l'argument du handler optionnel en TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "La syntaxe Nest/Express marque les segments optionnels avec ?, de sorte que /cats/:id? correspond à /cats et à /cats/5 ; l'optionalité TypeScript ne change pas le motif de route.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Qu'injecte @Session() dans une app Nest adossée à Express ?",
    "options": [
      "Uniquement la chaîne du cookie de session de la réponse HTTP",
      "Une session de base de données de TypeORM",
      "L'objet session stocké pour la requête courante (lorsque le middleware de session est configuré)",
      "L'instance du provider au niveau module"
    ],
    "correctIndex": 2,
    "explanation": "@Session() lit req.session, qui n'existe que si un middleware de session (par exemple express-session) a été monté ; ce n'est pas une abstraction de base de données.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Pourquoi définir des DTO de réponse séparément des entités ?",
    "options": [
      "Pour contrôler exactement quels champs sont exposés et leur forme, indépendamment des détails de stockage",
      "Les DTO de réponse chiffrent automatiquement les champs sensibles",
      "La séparation permet à TypeORM de sauter entièrement la sérialisation",
      "Les entités ne peuvent pas du tout être retournées par les handlers Nest"
    ],
    "correctIndex": 0,
    "explanation": "Les DTO de réponse découplent le contrat API de la persistance, pour que les colonnes internes ne fuient jamais par accident ; le filtrage de champs se fait par mapping/sérialisation, pas par magie de chiffrement.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "serialization"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Que fait skipMissingProperties: true dans ValidationPipe ?",
    "options": [
      "Il désactive class-validator uniquement pour les objets imbriqués",
      "Il saute la validation de tout le corps de la requête",
      "Il traite les propriétés manquantes comme des valeurs null en base",
      "Il permet aux propriétés DTO absentes (undefined) de passer la validation, activant les charges partielles"
    ],
    "correctIndex": 3,
    "explanation": "Avec skipMissingProperties, les champs undefined ne sont pas validés, ce qui convient à la sémantique PATCH ; les valeurs présentes mais invalides échouent toujours.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Quand les métadonnées typées de @SerializeOptions sont-elles utiles ?",
    "options": [
      "Elles activent le cache pour cet endpoint",
      "Lorsqu'un endpoint doit sérialiser un résultat comme une classe DTO précise différente de son type inféré",
      "Elles convertissent le DTO en entité de base de données",
      "Elles marquent l'endpoint comme authentifié"
    ],
    "correctIndex": 1,
    "explanation": "@SerializeOptions({ type: SomeDto }) indique à ClassSerializerInterceptor quelle classe instancier pour la conversion plain-to-class sur cette route.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization",
      "interceptors"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Qu'offre ArgumentsHost à un filtre d'exceptions au-delà de la requête ?",
    "options": [
      "Des accesseurs vers les objets propres à la plateforme (getRequest/getResponse pour HTTP, getData/getContext pour RPC)",
      "La liste des providers enregistrés",
      "Le document OpenAPI compilé",
      "Une promise pour la réponse HTTP finale"
    ],
    "correctIndex": 0,
    "explanation": "ArgumentsHost abstrait les détails de transport pour qu'une seule API de filtre fonctionne entre contextes HTTP, RPC et WebSocket.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters",
      "execution-context"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Quel opérateur RxJS sert couramment à journaliser une réponse après la fin du handler ?",
    "options": [
      "debounce() sur le flux de réponse",
      "filter() sur les en-têtes de requête",
      "scan() sur les providers du module",
      "tap(), placé sur l'Observable retourné par next.handle()"
    ],
    "correctIndex": 3,
    "explanation": "tap observe chaque émission (journalisation, chronométrage) sans la modifier ; filtrer ou scanner altérerait/contrôlerait le flux.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors",
      "logging"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Qu'enregistre TypeOrmModule.forFeature que forRoot n'enregistre pas ?",
    "options": [
      "Une deuxième connexion racine à la base de données",
      "Des providers de repository/entité par module pour les entités listées, réutilisant la connexion racine",
      "Des controllers HTTP reflétant les entités",
      "Des migrations automatiques par fonctionnalité"
    ],
    "correctIndex": 1,
    "explanation": "forRoot établit la connexion une fois à la racine ; forFeature expose des repositories d'entités dans chaque module de fonctionnalité.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "database",
      "typeorm"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Comment les valeurs par défaut de colonnes et les valeurs générées se déclarent-elles typiquement sur une entité TypeORM ?",
    "options": [
      "Via des valeurs par défaut @Query de controller",
      "Via des clés ConfigService nommées d'après les colonnes",
      "Avec des décorateurs comme @PrimaryGeneratedColumn pour les ids et @Column({ default: ... }) pour les valeurs par défaut",
      "En écrivant du SQL uniquement dans les migrations et jamais sur la classe"
    ],
    "correctIndex": 2,
    "explanation": "Les décorateurs d'entité portent les métadonnées utilisées par TypeORM pour le schéma et la génération de valeurs ; les migrations complètent cela pour l'évolution du schéma en production.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "database"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Que garantit prisma.$transaction([...]) pour un lot d'écritures ?",
    "options": [
      "Toutes les opérations du tableau sont commitées ensemble, ou aucune",
      "Le lot est exécuté paresseusement uniquement à la requête suivante",
      "Chaque opération se commite indépendamment dès qu'elle finit",
      "Les opérations tournent en parallèle sans verrouillage"
    ],
    "correctIndex": 0,
    "explanation": "La forme tableau exécute les opérations listées dans une seule transaction ; les transactions interactives utilisent plutôt un callback.",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "transactions"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Que marque @Prop() sur une classe de schéma Mongoose ?",
    "options": [
      "Une propriété de requête HTTP extraite par un décorateur",
      "Un provider à injecter dans les services",
      "Une propriété de document incluse dans le schéma Mongoose généré",
      "Un champ exclu de la sérialisation"
    ],
    "correctIndex": 2,
    "explanation": "Les champs @Prop() deviennent des chemins du schéma lorsque SchemaFactory construit la définition ; l'extraction HTTP et la DI utilisent d'autres décorateurs.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Quand écrire une classe de repository personnalisé est-il préférable à utiliser Repository<T> directement ?",
    "options": [
      "Les repositories ne peuvent pas être injectés sans sous-classe",
      "Lorsque l'entité a besoin de requêtes nommées et réutilisables qui seraient sinon dupliquées entre services",
      "Les repositories personnalisés ajoutent automatiquement des routes HTTP",
      "Lorsque l'entité n'a pas de table en base de données"
    ],
    "correctIndex": 1,
    "explanation": "Un repository dédié centralise les requêtes propres à l'entité derrière une API métier ; l'injection directe de Repository reste valide pour un CRUD simple.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Que deviennent les effets de bord en processus (e-mails, écritures en cache) si une transaction qui les contient annule ?",
    "options": [
      "Les effets de bord dans le callback sont mis en file jusqu'au commit par TypeORM",
      "Nest annule aussi les e-mails et les entrées de cache",
      "La transaction réessaie les effets de bord après le commit",
      "Ils ne sont PAS annulés automatiquement ; seules les écritures en base annulent, donc les effets de bord doivent être différés/mis en outbox"
    ],
    "correctIndex": 3,
    "explanation": "Les transactions DB couvrent uniquement l'état DB ; les effets externes exigent des motifs comme l'outbox transactionnel ou la publication après commit.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions",
      "database"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Comment un handler peut-il invalider explicitement une clé de cache avec CacheManager ?",
    "options": [
      "En décorant le handler de mutation avec @CacheInvalidate()",
      "En appelant cacheManager.del(key) (ou reset pour toutes les clés) lorsque les données changent",
      "Le TTL invalide automatiquement à chaque POST",
      "L'interceptor supprime les clés dont le handler a changé"
    ],
    "correctIndex": 1,
    "explanation": "La suppression explicite via le cache manager injecté est le mécanisme ; Nest ne fournit aucun décorateur d'invalidation magique pour des mutations arbitraires.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Que modifie isGlobal: true sur ConfigModule.forRoot ?",
    "options": [
      "Le fichier .env devient optionnel",
      "Toutes les valeurs de configuration sont exposées publiquement en HTTP",
      "Les variables d'environnement sont chargées deux fois",
      "ConfigService devient injectable partout sans importer ConfigModule dans chaque module"
    ],
    "correctIndex": 3,
    "explanation": "Un module de configuration global enregistre ConfigService dans toute l'application ; les sémantiques de chargement et d'exposition sont inchangées.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration",
      "modules"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Comment rediriger la sortie du Logger de Nest vers un logger structuré (JSON) comme pino/winston ?",
    "options": [
      "En fournissant une instance de logger personnalisée implémentant l'interface LoggerService via useLogger",
      "Les handlers de route doivent appeler process.stdout.write",
      "En définissant uniquement un indicateur d'environnement",
      "LoggingInterceptor convertit automatiquement tous les logs en JSON"
    ],
    "correctIndex": 0,
    "explanation": "Tout objet satisfaisant LoggerService (log/error/warn/debug/verbose) peut remplacer le logger intégré pendant le bootstrap.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging",
      "bootstrapping"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Pourquoi ne stocker qu'un hash des refresh tokens plutôt que le token lui-même ?",
    "options": [
      "Les hashes sont plus courts et économisent de la bande passante",
      "Les refresh tokens ne peuvent techniquement pas être hashés",
      "Une fuite de base de données ne révèle alors pas de refresh tokens utilisables, à l'image du hachage des mots de passe",
      "Les clients comparent automatiquement les hashes pendant le refresh"
    ],
    "correctIndex": 2,
    "explanation": "Stocker un hash permet au serveur de vérifier les jetons présentés sans conserver de secrets bearer utilisables au repos.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Quelle est la différence entre authentification et autorisation dans une requête Nest ?",
    "options": [
      "L'authentification vérifie les rôles, l'autorisation vérifie les mots de passe",
      "L'autorisation s'exécute dans un middleware avant l'authentification",
      "Ce sont des synonymes ; les guards traitent les deux identiquement",
      "L'authentification établit qui est l'utilisateur ; l'autorisation décide ce que cette identité peut faire"
    ],
    "correctIndex": 3,
    "explanation": "La vérification d'identité de l'étape 401 précède les décisions de permission ; une route peut être authentifiée mais retourner quand même 403 si elle n'est pas autorisée.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "authentication"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Que signifie quitter une room pour un client socket dans une gateway Nest ?",
    "options": [
      "Le socket est déplacé vers le namespace par défaut",
      "client.leave(room) retire ce socket de la room pour qu'il cesse de recevoir les diffusions de la room",
      "Le client est entièrement déconnecté du serveur",
      "La room est supprimée pour tous les membres"
    ],
    "correctIndex": 1,
    "explanation": "L'appartenance à une room est un état d'abonnement par socket ; quitter n'affecte que ce client et ne démantèle ni sa connexion ni la room.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Quelle opération GraphQL expose ce resolver ?\n\n```\n@Resolver(() => Cat)\nexport class CatsResolver {\n  @Mutation(() => Cat)\n  createCat(@Args(\"input\") input: CreateCatInput) { return this.cats.create(input); }\n}\n```",
    "options": [
      "Une query nommée cats retournant une liste",
      "Un endpoint REST POST /cats",
      "Une mutation createCat acceptant un argument input et retournant un Cat",
      "Une subscription diffusant de nouveaux chats"
    ],
    "correctIndex": 2,
    "explanation": "@Mutation fait du champ une opération d'écriture dans le schéma ; les queries et subscriptions utilisent leurs propres décorateurs, et les resolvers GraphQL ne sont pas des routes HTTP.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Quand le nettoyage s'exécute-t-il avec cet enregistrement ?\n\n```\n@Interval(5_000)\ncleanup() { this.cache.clear(); }\n```",
    "options": [
      "Toutes les 5 secondes après le démarrage de l'application",
      "Toutes les 5 minutes",
      "Uniquement pendant une requête HTTP en cours",
      "Une fois, 5 secondes après le démarrage, puis plus jamais"
    ],
    "correctIndex": 0,
    "explanation": "@Interval répète la méthode sur la période en millisecondes donnée pendant toute la durée de vie du provider.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce processor traite la tâche e-mail ?\n\n```\n@Processor(\"mail\")\nexport class MailProcessor {\n  @Process(\"welcome\")\n  handleWelcome(job: Job<{ to: string }>) { return this.mailer.sendWelcome(job.data.to); }\n}\n```",
    "options": [
      "L'e-mail est envoyé de façon synchrone dans queue.add",
      "Une réponse HTTP est envoyée au producteur de la tâche",
      "sendWelcome est appelé avec l'adresse to du payload de la tâche, de façon asynchrone dans le worker",
      "La tâche est planifiée comme tâche cron"
    ],
    "correctIndex": 2,
    "explanation": "@Process lie le handler au nom de tâche welcome sur la file mail ; le traitement a lieu dans le worker, découplé de la requête du producteur.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Que vérifie cette assertion ?\n\n```\nconst module = await Test.createTestingModule({ providers: [CatsService] }).compile();\nconst service = module.get<CatsService>(CatsService);\nexpect(service).toBeDefined();\n```",
    "options": [
      "Le conteneur de test a construit CatsService avec succès",
      "Le constructeur de CatsService s'est exécuté zéro fois",
      "module.get retourne un mock par défaut",
      "compile() a enregistré un serveur HTTP"
    ],
    "correctIndex": 0,
    "explanation": "compile() instancie le graphe de providers, et get() récupère l'instance du service résolu pour les assertions.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Qu'affirme cette spec à propos de POST /cats ?\n\n```\nawait request(app.getHttpServer()).post(\"/cats\").send({ name: \"Tom\" }).expect(201);\n```",
    "options": [
      "supertest démarre un deuxième serveur sur le port 3000",
      "Le corps de la réponse égale la chaîne Tom",
      "La requête est rejetée car POST est dangereux en test",
      "Créer un chat retourne HTTP 201 Created"
    ],
    "correctIndex": 3,
    "explanation": "expect(201) affirme le statut de réussite POST par défaut de Nest ; le serveur réel vient de app.getHttpServer().",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Quelle commande génère ce service et son fichier spec ?\n\n```\n// nest g service cats\ncats.service.ts\ncats.service.spec.ts\n```",
    "options": [
      "nest start --service cats",
      "nest generate service cats (nest g service cats)",
      "nest new service cats",
      "nest build cats"
    ],
    "correctIndex": 1,
    "explanation": "Le schematic generate crée le service plus sa spec par défaut ; new/start/build accomplissent des actions de projet différentes.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "testing"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Que configure ce builder dans le document ?\n\n```\nnew DocumentBuilder().setTitle(\"Cats API\").setVersion(\"1.0\").addBearerAuth().build()\n```",
    "options": [
      "Le titre, la version et un schéma de sécurité bearer-auth pour le document OpenAPI généré",
      "La validation JWT à l'exécution pour toutes les routes",
      "Une connexion à la base de données nommée Cats API",
      "Le port et l'hôte du serveur HTTP"
    ],
    "correctIndex": 0,
    "explanation": "DocumentBuilder assemble les métadonnées consommées par SwaggerModule.createDocument ; l'application reste dans les guards.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi",
      "authentication"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Que retourne ce handler pour le payload [5, 5] ?\n\n```\n@MessagePattern({ cmd: \"sum\" })\nsum(data: number[]): number { return data.reduce((acc, x) => acc + x, 0); }\n```",
    "options": [
      "Le tableau [5, 5] inchangé",
      "Un événement diffusé à chaque client",
      "200 avec un corps vide",
      "10, renvoyé au client qui a envoyé la commande sum"
    ],
    "correctIndex": 3,
    "explanation": "Les handlers de motif de message répondent à leur appelant avec la valeur calculée ; les motifs objet correspondent sur la propriété cmd du message.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Que lit cet interceptor depuis le contexte ?\n\n```\nconst handler = context.getHandler();\nconst cls = context.getClass();\n```",
    "options": [
      "Les classes DTO utilisées par le handler",
      "La fonction de la méthode du controller et la classe du controller à laquelle elle appartient",
      "Les objets requête et réponse",
      "Les tokens de providers enregistrés dans le module"
    ],
    "correctIndex": 1,
    "explanation": "getHandler()/getClass() exposent des cibles réflexives pour la recherche de métadonnées, distinctes des objets de transport obtenus via switchToHttp().",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "interceptors"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Où ce filtre est-il appliqué pour chaque route ?\n\n```\n@Module({\n  providers: [{ provide: APP_FILTER, useClass: AllExceptionsFilter }],\n})\nexport class AppModule {}\n```",
    "options": [
      "Uniquement dans les controllers propres à AppModule",
      "Comme un provider disponible uniquement pour l'injection",
      "Globalement, car APP_FILTER l'enregistre comme filtre applicatif",
      "Uniquement pendant le bootstrap, jamais à l'exécution"
    ],
    "correctIndex": 2,
    "explanation": "Le token APP_FILTER lie la classe comme enhancer global via l'enregistrement DI, contrairement à une simple entrée de provider.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Quels providers OrdersService peut-il injecter depuis cette configuration ?\n\n```\n@Module({ imports: [PaymentsModule], providers: [OrdersService] })\n// PaymentsModule exports: [PaymentsService]\n```",
    "options": [
      "PaymentsService, car il est exporté par le PaymentsModule importé",
      "Les controllers de PaymentsModule",
      "Rien, car les imports ne chargent que des routes",
      "Chaque provider déclaré dans PaymentsModule, exporté ou non"
    ],
    "correctIndex": 0,
    "explanation": "Les modules importés contribuent exactement leurs providers exportés au scope d'injection du consommateur.",
    "docUrl": "https://docs.nestjs.com/modules",
    "topics": [
      "modules",
      "dependency-injection"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Quels statut et corps ce POST retourne-t-il par défaut ?\n\n```\n@Post(\"cats\")\ncreate(@Body() dto: CreateCatDto) { return dto; }\n```",
    "options": [
      "400 sauf si chaque champ est une chaîne",
      "200 OK avec un corps vide",
      "201 Created avec le DTO retourné comme corps JSON",
      "204 No Content avec le DTO abandonné"
    ],
    "correctIndex": 2,
    "explanation": "Nest met par défaut les handlers POST à 201 et sérialise la valeur de retour (sauf si @HttpCode/@Res changent ce comportement).",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "controllers"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Quelle valeur cette fabrique injecte-t-elle aux utilisateurs du token TOKEN ?\n\n```\n{ provide: TOKEN, useFactory: () => ({ url: \"db://local\" }), inject: [] }\n```",
    "options": [
      "La classe TOKEN instanciée sans arguments",
      "Un nouvel objet { url: \"db://local\" } construit en appelant la fabrique",
      "La chaîne \"TOKEN\" elle-même",
      "undefined, car useFactory exige une classe"
    ],
    "correctIndex": 1,
    "explanation": "La valeur de retour de useFactory devient l'instance du provider ; les tokens de dépendance listés dans inject sont passés en arguments.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "providers"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Qu'est-ce qui est injecté dans repo ici ?\n\n```\n@Injectable()\nexport class CatsService {\n  constructor(@Inject(\"CAT_REPO\") private repo: CatRepository) {}\n}\n```",
    "options": [
      "La classe du module CatsModule",
      "Toute classe dont le nom contient CAT_REPO",
      "Un nouveau CatRepository créé avec new, contournant le conteneur",
      "Le provider enregistré sous le token \"CAT_REPO\" dans le module"
    ],
    "correctIndex": 3,
    "explanation": "@Inject(token) résout par token, ce qui permet de consommer des providers personnalisés/chaîne/symbole.",
    "docUrl": "https://docs.nestjs.com/fundamentals/dependency-injection",
    "topics": [
      "dependency-injection",
      "providers"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Que retourne cette méthode de service pour price 100 ?\n\n```\n@Injectable()\nexport class PricingService {\n  withDiscount(price: number) { return price * 0.9; }\n}\n```",
    "options": [
      "La chaîne \"90.0\"",
      "90",
      "100, car les services ne peuvent pas transformer les valeurs",
      "Une Promise<90> qui ne se résout jamais"
    ],
    "correctIndex": 1,
    "explanation": "La méthode multiplie de façon synchrone et retourne le nombre 90.",
    "docUrl": "https://docs.nestjs.com/providers",
    "topics": [
      "services"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Que fait cette ligne avant listen ?\n\n```\nconst app = await NestFactory.create(AppModule);\napp.enableCors();\nawait app.listen(3000);\n```",
    "options": [
      "Elle compile uniquement les types CORS au moment du build",
      "Elle démarre un microservice avec un transport CORS",
      "Elle enregistre un pipe global en effet de bord",
      "Elle active la gestion CORS sur l'adaptateur HTTP, puis démarre l'écoute sur le port 3000"
    ],
    "correctIndex": 3,
    "explanation": "enableCors configure les en-têtes/middlewares CORS de réponse sur l'adaptateur avant que le serveur accepte des requêtes.",
    "docUrl": "https://docs.nestjs.com/fundamentals/bootstrapping",
    "topics": [
      "bootstrapping"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Que s'exécute-t-il lorsque cette app se ferme via app.close() dans le code/les tests ?\n\n```\nclass DbService implements OnModuleDestroy, OnApplicationShutdown {\n  onModuleDestroy() { console.log(\"destroy\"); }\n  onApplicationShutdown() { console.log(\"shutdown\"); }\n}\n```",
    "options": [
      "onModuleDestroy, puis onApplicationShutdown, pendant le démontage du contexte",
      "Aucun hook, car close() saute le cycle de vie",
      "Les deux hooks dans l'ordre alphabétique inverse",
      "onApplicationShutdown uniquement, une fois par fichier"
    ],
    "correctIndex": 0,
    "explanation": "La fermeture déclenche la séquence d'arrêt dans l'ordre du cycle de vie, laissant les providers libérer leurs ressources de façon déterministe.",
    "docUrl": "https://docs.nestjs.com/fundamentals/lifecycle-events",
    "topics": [
      "lifecycle-hooks",
      "bootstrapping"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Quelles requêtes journalisent à travers ce middleware ?\n\n```\nconsumer.apply(LoggerMiddleware).forRoutes({ path: \"cats\", method: RequestMethod.GET });\n```",
    "options": [
      "Les requêtes correspondant au nom de classe LoggerMiddleware",
      "Toutes les méthodes sur chaque controller",
      "Uniquement les requêtes GET vers la route cats",
      "POST /cats uniquement, car la journalisation est orientée écriture"
    ],
    "correctIndex": 2,
    "explanation": "forRoutes restreint l'application à la combinaison chemin+méthode spécifiée enregistrée dans configure().",
    "docUrl": "https://docs.nestjs.com/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Que reçoit ce handler pour GET /items/abc ?\n\n```\n@Get(\":id\")\nfindOne(@Param(\"id\", ParseIntPipe) id: number) { return id; }\n```",
    "options": [
      "NaN passé au handler",
      "La chaîne \"abc\" inchangée",
      "0 comme entier de repli",
      "Un 400 Bad Request ; le handler ne s'exécute jamais"
    ],
    "correctIndex": 3,
    "explanation": "ParseIntPipe lève BadRequestException pour une entrée non numérique avant l'exécution du handler.",
    "docUrl": "https://docs.nestjs.com/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Qui atteint ce handler ?\n\n```\n@UseGuards(JwtAuthGuard, RolesGuard)\n@Roles(\"admin\")\n@Get(\"stats\")\nstats() { return \"stats\"; }\n```",
    "options": [
      "Quiconque passe uniquement RolesGuard, car l'ordre est indifférent",
      "Uniquement les admins authentifiés : le guard JWT authentifie et le guard de rôles vérifie les métadonnées",
      "Personne, car deux guards ne peuvent pas être combinés",
      "Tout utilisateur authentifié, car JwtAuthGuard retourne true"
    ],
    "correctIndex": 1,
    "explanation": "Les guards se composent dans l'ordre : l'authentification peuple req.user, puis le guard de rôles compare les métadonnées Reflector à cette valeur.",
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
    "question": "Quelle valeur atterrit dans userId pour GET /users/9 avec un jeton valide dont le payload sub vaut 31 ?\n\n```\nconst CurrentUserId = createParamDecorator((_d, ctx) => ctx.switchToHttp().getRequest().user?.sub);\n@Get(\":id\")\nshow(@Param(\"id\") _id: string, @CurrentUserId() userId: number) { return userId; }\n```",
    "options": [
      "Tout l'objet utilisateur",
      "\"9\", depuis le paramètre de route",
      "31, depuis le payload du jeton de l'utilisateur authentifié stocké sur req.user",
      "undefined, car sub n'est pas sur la requête"
    ],
    "correctIndex": 2,
    "explanation": "Le décorateur lit req.user.sub placé par la stratégie d'authentification, indépendamment du paramètre de route :id.",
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
    "question": "Quel handler s'exécute pour GET /cats ?\n\n```\n@Controller(\"cats\")\nexport class CatsController {\n  @Get(\":id\")\n  byId() { return \"byId\"; }\n  @Get()\n  all() { return \"all\"; }\n}\n```",
    "options": [
      "all(), car GET /cats n'a pas de segment id à faire correspondre pour :id",
      "byId() avec id undefined",
      "Les deux handlers s'exécutent et les réponses fusionnent",
      "Aucun ; Nest lève une erreur de route ambiguë au démarrage"
    ],
    "correctIndex": 0,
    "explanation": "La route paramétrée exige un segment, de sorte que la route de collection nue correspond à GET /cats.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "routing",
      "controllers"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Que retourne ce handler pour ?q=shoes&page=2 ?\n\n```\n@Get(\"search\")\nsearch(@Query() query: { q?: string; page?: string }) { return query.q; }\n```",
    "options": [
      "undefined, car @Query lit le corps",
      "Un nombre 2 depuis le champ page",
      "\"shoes\"",
      "Tout l'objet de requête { q: \"shoes\", page: \"2\" }"
    ],
    "correctIndex": 2,
    "explanation": "@Query() sans clé retourne toute la map de requête parsée, et .q sélectionne le terme de recherche comme chaîne.",
    "docUrl": "https://docs.nestjs.com/controllers",
    "topics": [
      "request-objects"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Quelle charge utile ce DTO rejette-t-il avec un ValidationPipe global ?\n\n```\nclass CreateUserDto {\n  @IsString() name: string;\n  @IsEmail() email: string;\n}\n// POST { \"name\": \"Ann\", \"email\": \"not-an-email\" }\n```",
    "options": [
      "La requête échoue avec 400 car email échoue à @IsEmail()",
      "ValidationPipe convertit l'email avec @Type automatiquement",
      "Le handler s'exécute et email est converti en adresse valide",
      "Seul name est stocké et email silencieusement abandonné"
    ],
    "correctIndex": 0,
    "explanation": "class-validator vérifie chaque propriété décorée ; un @IsEmail() en échec produit BadRequestException avant le handler.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "dto",
      "validation"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Avec whitelist: true, que reçoit le handler pour { \"name\": \"Ann\", \"isAdmin\": true } lorsque le DTO ne déclare que name ?\n\n```\nclass Dto { @IsString() name: string; }\n```",
    "options": [
      "{ name: \"Ann\", isAdmin: true } inchangé",
      "Une erreur 400 car des champs inconnus existent",
      "undefined, car la charge utile est entièrement abandonnée",
      "{ name: \"Ann\" } — isAdmin est retiré avant le handler"
    ],
    "correctIndex": 3,
    "explanation": "whitelist retire les propriétés non déclarées ; les rejeter exigerait plutôt forbidNonWhitelisted: true.",
    "docUrl": "https://docs.nestjs.com/techniques/validation",
    "topics": [
      "validation",
      "dto"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Quel JSON cet endpoint retourne-t-il avec ClassSerializerInterceptor appliqué globalement ?\n\n```\n@Get(\"me\")\nme() {\n  const dto = new UserDto(); dto.name = \"Ann\"; dto.password = \"secret\"; return dto;\n}\n// @Exclude() on password, @Expose() on name\n```",
    "options": [
      "{\"name\":\"Ann\",\"password\":\"secret\"} comme chaîne",
      "{ \"name\": \"Ann\" }",
      "Un objet vide car le DTO est une instance de classe",
      "{ \"name\": \"Ann\", \"password\": \"secret\" }"
    ],
    "correctIndex": 1,
    "explanation": "L'interceptor sérialise via class-transformer, de sorte que les champs exclus n'atteignent jamais le fil même s'ils existent sur l'instance.",
    "docUrl": "https://docs.nestjs.com/techniques/serialization",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Quel statut le client reçoit-il lorsque ce filtre traite une BadRequestException ?\n\n```\n@Catch(BadRequestException)\nfilter() { const res = ...; res.status(400).json({ error: \"bad\" }); }\n```",
    "options": [
      "400 avec le corps { \"error\": \"bad\" }",
      "500, car BadRequestException contourne les filtres",
      "Le corps 400 par défaut de Nest, car les filtres ne peuvent pas l'écraser",
      "200, car les filtres réussissent toujours"
    ],
    "correctIndex": 0,
    "explanation": "Un filtre correspondant contrôle entièrement le statut et le corps des exceptions qu'il intercepte.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "exception-filters"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Qu'ajoute cet interceptor au flux autour du handler ?\n\n```\nintercept(ctx, next) {\n  console.log(\"before\");\n  return next.handle().pipe(tap(() => console.log(\"after\")));\n}\n```",
    "options": [
      "Il journalise uniquement pendant l'initialisation du module",
      "Il bloque l'exécution du handler",
      "Il remplace la valeur de retour du handler par les lignes de journal",
      "Il journalise avant l'exécution du handler et après qu'il émet une valeur"
    ],
    "correctIndex": 3,
    "explanation": "next.handle() invoque le reste de la chaîne ; le code avant s'exécute avant le handler et tap observe les émissions post-handler.",
    "docUrl": "https://docs.nestjs.com/interceptors",
    "topics": [
      "interceptors"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Quel token résout ce repository dans CatsService ?\n\n```\n@Module({ imports: [TypeOrmModule.forFeature([Cat])] })\n// constructor in CatsService:\nconstructor(@InjectRepository(Cat) private repo: Repository<Cat>) {}\n```",
    "options": [
      "Le token DataSource de la connexion racine",
      "Le provider de repository enregistré par forFeature pour l'entité Cat",
      "Un provider nommé CatService lui-même",
      "Un token global CACHE_MANAGER"
    ],
    "correctIndex": 1,
    "explanation": "forFeature enregistre le token que @InjectRepository(Cat) résout ; le DataSource de la connexion racine est une injection différente.",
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
    "question": "Que produit cet appel querybuilder ?\n\n```\nawait this.repo.createQueryBuilder(\"cat\")\n  .where(\"cat.active = :active\", { active: true })\n  .getMany();\n```",
    "options": [
      "Une réponse HTTP brute listant les chats",
      "Un seul Cat ou null",
      "Toutes les entités Cat où active vaut true, comme tableau",
      "Le nombre de lignes correspondantes"
    ],
    "correctIndex": 2,
    "explanation": "getMany() exécute le SELECT construit et se résout vers un tableau d'entités correspondant au paramètre lié.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "typeorm",
      "repositories"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Que retourne cet appel lorsqu'aucun utilisateur ne correspond ?\n\n```\nconst user = await this.prisma.user.findUnique({ where: { id: 999 } });\n```",
    "options": [
      "null",
      "undefined, car Prisma ne retourne jamais null",
      "Un objet vide {}",
      "Une NotFoundException levée automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "findUnique se résout vers l'enregistrement ou null s'il est absent ; lever sur les enregistrements manquants exige une gestion explicite (ou findUniqueOrThrow).",
    "docUrl": "https://docs.nestjs.com/recipes/prisma",
    "topics": [
      "prisma",
      "database"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Que fait cette méthode de service avec le modèle injecté ?\n\n```\nasync read(id: string) { return this.catModel.findById(id).lean().exec(); }\n```",
    "options": [
      "Créer une nouvelle connexion Mongoose",
      "Valider une requête HTTP contre CatSchema",
      "Récupérer un document Cat par _id comme objet JavaScript simple",
      "Supprimer le document Cat avec cet id"
    ],
    "correctIndex": 2,
    "explanation": "findById interroge la collection, lean() retourne des objets simples plutôt que des documents Mongoose, et exec() exécute la requête.",
    "docUrl": "https://docs.nestjs.com/techniques/mongodb",
    "topics": [
      "mongoose"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Que se passe-t-il lorsqu'on attend cette méthode du repository ?\n\n```\nasync remove(id: number) { return this.repo.delete(id); }\n```",
    "options": [
      "La table est supprimée",
      "La ligne avec cette clé primaire est supprimée et un DeleteResult avec le nombre affecté est retourné",
      "L'entité est supprimée en douceur (soft) et toujours retournée par find()",
      "Une route HTTP DELETE est enregistrée dynamiquement"
    ],
    "correctIndex": 1,
    "explanation": "repo.delete(id) émet un DELETE par clé primaire et se résout vers un DeleteResult ; la suppression douce utilise plutôt softDelete().",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "repositories",
      "typeorm"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Quel est l'état final si la deuxième instruction de cette transaction échoue ?\n\n```\nawait manager.transaction(async (m) => {\n  await m.insert(Payment, payment);\n  await m.insert(Order, orderWithBadFk);\n});\n```",
    "options": [
      "Payment se commite, order échoue indépendamment",
      "Seul order est réessayé automatiquement",
      "La transaction commite payment et journalise un avertissement",
      "Aucun insert ne persiste : le paiement est annulé avec la commande"
    ],
    "correctIndex": 3,
    "explanation": "Une erreur levée dans le callback annule toute l'unité de travail, y compris l'insert de paiement antérieur.",
    "docUrl": "https://docs.nestjs.com/techniques/database",
    "topics": [
      "transactions"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Que fait ce code de handler à chaque requête ?\n\n```\nconst cached = await this.cache.get<number>(\"answer\");\nif (cached !== undefined) return cached;\nconst value = computeExpensive();\nawait this.cache.set(\"answer\", value, 60_000);\nreturn value;\n```",
    "options": [
      "Invalider la clé answer après chaque requête",
      "Un cache vérifier-puis-calculer : servir la valeur stockée, sinon calculer, stocker 60 s et retourner",
      "Forcer le calcul à chaque requête quel que soit l'état du cache",
      "Enregistrer un CacheInterceptor global"
    ],
    "correctIndex": 1,
    "explanation": "L'utilisation manuelle de cache-manager implémente un comportement read-through avec ici un argument TTL en millisecondes.",
    "docUrl": "https://docs.nestjs.com/techniques/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Que retourne ceci lorsque DATABASE_URL est présent dans l'environnement ?\nthis.config.get<string>(\"DATABASE_URL\")",
    "options": [
      "Un DataSource TypeORM construit depuis l'URL",
      "undefined en permanence, car ConfigService ne lit que les valeurs par défaut",
      "Tout l'objet process.env",
      "La chaîne DATABASE_URL depuis les sources de configuration chargées"
    ],
    "correctIndex": 3,
    "explanation": "ConfigService.get(key) retourne la valeur de cette clé parmi les fichiers env et fabriques load ; les objets de connexion sont construits par les modules à partir de telles valeurs.",
    "docUrl": "https://docs.nestjs.com/techniques/configuration",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Quelle ligne écrit au niveau error ?\n\n```\nprivate readonly logger = new Logger(UsersService.name);\nthis.logger.error(\"failed to save user\");\n```",
    "options": [
      "this.logger.error(\"failed to save user\")",
      "new Logger(UsersService.name), car le constructeur journalise",
      "L'objet résultat du Logger imprimé par le handler",
      "Aucune ligne ; le Logger de Nest n'a pas de méthode error"
    ],
    "correctIndex": 0,
    "explanation": "Logger expose les méthodes log/warn/error/debug/verbose correspondant aux niveaux ; le constructeur ne fait que lier le contexte.",
    "docUrl": "https://docs.nestjs.com/techniques/logger",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Que se passe-t-il sur POST /login avec un mauvais mot de passe via le guard local ?\n\n```\n@UseGuards(AuthGuard(\"local\"))\n@Post(\"login\")\nlogin(@Request() req) { return req.user; }\n```",
    "options": [
      "500 car Passport lève une erreur non HTTP",
      "Le handler s'exécute et doit comparer les mots de passe lui-même",
      "401 Unauthorized ; le handler ne s'exécute jamais et req.user n'est pas défini",
      "200 avec req.user undefined"
    ],
    "correctIndex": 2,
    "explanation": "Une authentification locale en échec court-circuite avec 401 avant le controller, de sorte que la comparaison des identifiants reste dans le validate de la stratégie.",
    "docUrl": "https://docs.nestjs.com/security/authentication",
    "topics": [
      "authentication",
      "guards"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Quel utilisateur peut appeler cette route ?\n\n```\n@UseGuards(RolesGuard)\n@Roles(\"editor\", \"admin\")\n@Patch(\"articles/:id\")\nupdate() { return \"ok\"; }\n```",
    "options": [
      "Des utilisateurs non authentifiés avec l'en-tête editor",
      "Tout utilisateur authentifié, car RolesGuard ne vérifie que la connexion",
      "Uniquement les admins, car le dernier rôle gagne",
      "Un editor ou un admin authentifié (en supposant que les métadonnées de rôle correspondent)"
    ],
    "correctIndex": 3,
    "explanation": "RolesGuard compare req.user.roles à la liste de métadonnées @Roles ; editors et admins passent tous deux, les autres reçoivent 403.",
    "docUrl": "https://docs.nestjs.com/security/authorization",
    "topics": [
      "authorization",
      "guards"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Que fait cette diffusion ?\n\n```\n@SubscribeMessage(\"announce\")\nhandleAnnounce(@MessageBody() msg: string) {\n  this.server.emit(\"announcement\", msg);\n}\n```",
    "options": [
      "Seul l'expéditeur reçoit son propre message en retour",
      "Chaque client connecté reçoit un événement announcement avec msg",
      "Les clients des autres namespaces le reçoivent aussi",
      "Une réponse HTTP est retournée à tous les clients"
    ],
    "correctIndex": 1,
    "explanation": "this.server.emit cible tous les sockets du namespace (par défaut) ; une livraison scopée au socket utiliserait plutôt client.emit.",
    "docUrl": "https://docs.nestjs.com/websockets/gateways",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Que retourne ce résolveur de champ pour un Cat avec ownerId 7 ?\n\n```\n@ResolveField(() => User, { nullable: true })\nasync owner(@Parent() cat: Cat) { return this.users.findById(cat.ownerId); }\n```",
    "options": [
      "Une liste de tous les utilisateurs",
      "L'utilisateur courant de la requête HTTP",
      "Le User résolu depuis cat.ownerId, ou null s'il est absent (nullable: true)",
      "L'objet Cat lui-même"
    ],
    "correctIndex": 2,
    "explanation": "@ResolveField définit le champ owner sur le type Cat, en recevant le Cat parent et en retournant son User associé.",
    "docUrl": "https://docs.nestjs.com/graphql/quick-start",
    "topics": [
      "graphql"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "À quelle fréquence ceci s'exécute-t-il ?\n\n```\n@Cron(\"*/15 * * * * *\")\nreport() { this.sendReport(); }\n```",
    "options": [
      "Toutes les 15 secondes",
      "Une fois par jour à 15:00",
      "Toutes les 15 minutes",
      "À la seconde 15 de chaque heure"
    ],
    "correctIndex": 0,
    "explanation": "L'expression cron à six champs avec */15 dans le champ des secondes se déclenche toutes les quinze secondes.",
    "docUrl": "https://docs.nestjs.com/techniques/task-scheduling",
    "topics": [
      "scheduling"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Après cet appel, quand le summarizer s'exécute-t-il ?\n\n```\nawait this.summaryQueue.add(\"daily\", { date: \"2026-12-10\" });\n```",
    "options": [
      "Immédiatement dans la requête HTTP qui a appelé add",
      "Au prochain tick cron du module de file",
      "De façon asynchrone, lorsqu'un worker sur la file summary traite la tâche daily",
      "Uniquement après le redémarrage de l'application"
    ],
    "correctIndex": 2,
    "explanation": "queue.add met seulement en file ; un processor enregistré exécute la tâche dans un worker/processus pool indépendamment du producteur.",
    "docUrl": "https://docs.nestjs.com/techniques/queues",
    "topics": [
      "queues"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Que fait retourner ce mock à UsersService.create ?\n\n```\nconst repo = { save: jest.fn().mockResolvedValue({ id: 1, name: \"Ann\" }) };\n// injected into UsersService during compile()\nawait service.create({ name: \"Ann\" });\n```",
    "options": [
      "{ id: 1, name: \"Ann\" } depuis le save mocké, en supposant que create délègue à repo.save",
      "undefined, car les mocks retournent undefined par défaut",
      "Un objet de réponse HTTP 201",
      "Une référence à la vraie ligne en base de données"
    ],
    "correctIndex": 0,
    "explanation": "mockResolvedValue fait se résoudre le save stubé vers l'entité donnée, et le service retourne ce que son repository a produit.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "testing",
      "services"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Qu'affirme cette assertion dans le corps de la réponse ?\n\n```\nconst res = await request(app.getHttpServer()).get(\"/cats\").expect(200);\nexpect(Array.isArray(res.body)).toBe(true);\n```",
    "options": [
      "Que la base ne contient aucun chat",
      "Que la route est enregistrée dans OpenAPI",
      "Que CatsService a été instancié",
      "Que GET /cats retourne un tableau JSON"
    ],
    "correctIndex": 3,
    "explanation": "supertest capture le corps parsé, et l'attente Jest vérifie sa forme au-delà du statut 200 déjà affirmé.",
    "docUrl": "https://docs.nestjs.com/fundamentals/testing",
    "topics": [
      "e2e-testing"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Après exécution de ceci, que se passe-t-il lors des changements de fichiers ?\n\n```\n// package.json start:dev -> nest start --watch\n```",
    "options": [
      "Seule la vérification de types TypeScript s'exécute, sans redémarrage",
      "L'app se reconstruit et redémarre automatiquement lorsque des fichiers source changent",
      "L'app compile une fois et sort au premier changement",
      "La documentation OpenAPI se régénère sans recompiler"
    ],
    "correctIndex": 1,
    "explanation": "--watch utilise le mode watch du builder pour recompiler et relancer l'application pendant le développement.",
    "docUrl": "https://docs.nestjs.com/cli/overview",
    "topics": [
      "cli",
      "bootstrapping"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Où l'UI Swagger est-elle servie après cette configuration ?\n\n```\nconst document = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle(\"API\").build());\nSwaggerModule.setup(\"docs\", app, document);\n```",
    "options": [
      "À /docs sur le serveur de l'application",
      "Dans un fichier openapi.json généré uniquement",
      "Sur un port de serveur de documentation séparé",
      "À /swagger-ui en permanence, quel que soit le premier argument"
    ],
    "correctIndex": 0,
    "explanation": "Le premier argument de setup est le chemin de montage de l'UI et des endpoints du document.",
    "docUrl": "https://docs.nestjs.com/openapi/introduction",
    "topics": [
      "openapi"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Que retourne cet appel client ?\n\n```\nconst result$ = this.mathClient.send<number>(\"sum\", [1, 2, 3]);\n```",
    "options": [
      "L'instance ClientProxy elle-même",
      "Une Promise qui se résout sans aucune souscription",
      "void, car send est fire-and-forget",
      "Un Observable qui émet la réponse du handler (6) lors de la souscription, ou converti avec lastValueFrom(result$)"
    ],
    "correctIndex": 3,
    "explanation": "ClientProxy.send enveloppe l'échange requête-réponse dans un Observable ; emit sert aux événements, et l'instance proxy est l'expéditeur, pas le résultat.",
    "docUrl": "https://docs.nestjs.com/microservices/basics",
    "topics": [
      "microservices"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Qu'obtient ce code dans un guard RPC ?\n\n```\nconst data = context.switchToRpc().getData();\n```",
    "options": [
      "La chaîne de requête HTTP",
      "Le payload du message entrant depuis le client microservice",
      "Le socket client WebSocket",
      "La fonction du handler de route"
    ],
    "correctIndex": 1,
    "explanation": "switchToRpc expose les accesseurs propres à RPC ; getData() retourne les données du message envoyées au handler.",
    "docUrl": "https://docs.nestjs.com/fundamentals/execution-context",
    "topics": [
      "execution-context",
      "microservices"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Si ce provider APP_FILTER est enregistré, comment se comportent les exceptions non gérées sans filtre spécifique ?\nproviders: [{ provide: APP_FILTER, useClass: AllExceptionsFilter }]",
    "options": [
      "Seules les exceptions dans les controllers d'AppModule sont interceptées",
      "Nest les lève au processus comme exceptions non interceptées",
      "Elles sont traitées par AllExceptionsFilter sur chaque route, remplaçant la forme de réponse par défaut de Nest",
      "Elles contournent tous les filtres car APP_FILTER n'est qu'un provider"
    ],
    "correctIndex": 2,
    "explanation": "APP_FILTER lie le filtre globalement via la DI, de sorte qu'il participe à la gestion d'exceptions pour toutes les routes.",
    "docUrl": "https://docs.nestjs.com/exception-filters",
    "topics": [
      "global-filters",
      "exception-filters"
    ]
  }
];
