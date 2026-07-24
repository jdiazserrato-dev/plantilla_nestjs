# template-api-nest

Plantilla base para APIs REST con NestJS, TypeORM y MySQL.

## Tecnologías

- **Node.js 24.x** + TypeScript
- **NestJS 11.x** - Framework TypeScript
- **TypeORM 0.3.x** - ORM para MySQL
- **class-validator** - Validación
- **@nestjs/swagger** - Documentación API
- **Jest + Supertest** - Testing

## Estructura

```
src/
├── health/           → Module de health checks
├── config/           → Configuración por ambientes
├── common/           → Filters, middlewares, interceptors
└── shared/           → Utilidades compartidas
```

## Instalación

```bash
npm install
```

## Desarrollo

```bash
# Iniciar en modo desarrollo
npm run start:dev

# Ejecutar tests
npm test

# Ejecutar tests con coverage
npm run test:cov

# Linting
npm run lint

# Compilar
npm run build
```

## Base de Datos

```bash
# Iniciar MySQL con Docker
docker-compose up -d

# Detener MySQL
docker-compose down
```

## Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/ping` | Health check básico |
| GET | `/api/v1/health/ping` | Health check API v1 |
| GET | `/api/v1/health` | Health check detallado |

## Swagger

La documentación de la API está disponible en:
- Swagger UI: `http://localhost:3000/api/docs`
- OpenAPI JSON: `http://localhost:3000/api/docs-json`

## Variables de Entorno

Ver `.env.example` para todas las variables disponibles.

| Variable | Descripción | Default |
|----------|-------------|---------|
| `NODE_ENV` | Ambiente de ejecución | `local` |
| `PORT` | Puerto del servidor | `3000` |
| `DB_HOST` | Host de MySQL | `localhost` |
| `DB_PORT` | Puerto de MySQL | `3306` |
| `DB_USERNAME` | Usuario de MySQL | `root` |
| `DB_PASSWORD` | Contraseña de MySQL | `root` |
| `DB_DATABASE` | Base de datos | `test` |

## Graceful Degradation

La aplicación puede iniciar sin conexión a base de datos. El endpoint `/ping` seguirá funcionando incluso si MySQL no está disponible.

## Arquitectura

```
Request → NestJS → Middleware → Filter → Controller → Service → Repository → DB
```

### Módulos

1. **AppModule** - Module principal, configura TypeORM y Config
2. **HealthModule** - Health checks y endpoint /health
3. **SharedModule** - Utilidades compartidas

## Licencia

MIT
