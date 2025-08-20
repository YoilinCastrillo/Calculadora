# Calculadora de Riesgos - Backend

API REST para el sistema de evaluación y gestión de riesgos laborales desarrollado con NestJS.

## 🚀 Características

- **API REST Completa**: Endpoints para todas las funcionalidades
- **Autenticación JWT**: Sistema seguro de autenticación
- **Base de Datos SQLite**: Con Prisma ORM
- **Validación**: Class Validator y DTOs
- **Documentación**: Swagger/OpenAPI
- **CORS**: Configurado para frontend
- **Roles**: Administrador y usuario
- **Exportación**: PDF y CSV

## 🛠️ Stack Tecnológico

- **NestJS** (TypeScript)
- **Prisma** (ORM)
- **SQLite** (Base de datos)
- **JWT** (Autenticación)
- **Passport** (Estrategias de auth)
- **Swagger** (Documentación API)
- **Class Validator** (Validación)

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn

## 🚀 Instalación y Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copiar el archivo de ejemplo y configurar:

```bash
cp env.example .env
```

Editar `.env`:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="tu-super-secreto-jwt-muy-seguro-2024"
JWT_EXPIRES_IN="7d"
PORT=3001
```

### 3. Configurar base de datos

```bash
# Generar cliente Prisma
npm run prisma:generate

# Ejecutar migraciones
npm run prisma:migrate
```

### 4. Iniciar en modo desarrollo

```bash
npm run start:dev
```

La API estará disponible en: http://localhost:3001
Documentación: http://localhost:3001/api

## 📊 Estructura del Proyecto

```
src/
├── auth/                   # Autenticación
│   ├── auth.controller.ts  # Controlador de auth
│   ├── auth.service.ts     # Servicio de auth
│   ├── jwt.strategy.ts     # Estrategia JWT
│   ├── local.strategy.ts   # Estrategia local
│   ├── jwt-auth.guard.ts   # Guard JWT
│   └── dto/               # DTOs de autenticación
├── users/                  # Gestión de usuarios
│   ├── users.controller.ts # Controlador de usuarios
│   ├── users.service.ts    # Servicio de usuarios
│   └── dto/               # DTOs de usuarios
├── hazards/               # Catálogo de peligros
├── tasks/                 # Catálogo de tareas
├── controls/              # Catálogo de controles
├── responsibles/          # Catálogo de responsables
├── risk-assessments/      # Evaluaciones de riesgo
├── prisma/               # Configuración de base de datos
│   ├── prisma.module.ts   # Módulo Prisma
│   └── prisma.service.ts  # Servicio Prisma
├── app.module.ts         # Módulo principal
└── main.ts              # Punto de entrada
```

## 🔐 Autenticación

### Estrategias
- **JWT**: Para proteger rutas
- **Local**: Para login con email/password

### Endpoints de Autenticación
- `POST /auth/register` - Registro de usuarios
- `POST /auth/login` - Inicio de sesión
- `GET /auth/me` - Perfil del usuario

### Uso de Guards
```typescript
@UseGuards(JwtAuthGuard)
@Get('protected-route')
```

## 📚 API Endpoints

### Autenticación
- `POST /auth/register` - Registrar usuario
- `POST /auth/login` - Iniciar sesión
- `GET /auth/me` - Obtener perfil

### Usuarios
- `GET /users` - Listar usuarios
- `GET /users/:id` - Obtener usuario
- `POST /users` - Crear usuario
- `PATCH /users/:id` - Actualizar usuario
- `DELETE /users/:id` - Eliminar usuario

### Peligros
- `GET /hazards` - Listar peligros
- `GET /hazards/:id` - Obtener peligro
- `POST /hazards` - Crear peligro
- `PUT /hazards/:id` - Actualizar peligro
- `DELETE /hazards/:id` - Eliminar peligro

### Tareas
- `GET /tasks` - Listar tareas
- `GET /tasks/:id` - Obtener tarea
- `POST /tasks` - Crear tarea
- `PUT /tasks/:id` - Actualizar tarea
- `DELETE /tasks/:id` - Eliminar tarea

### Controles
- `GET /controls` - Listar controles
- `GET /controls/:id` - Obtener control
- `POST /controls` - Crear control
- `PUT /controls/:id` - Actualizar control
- `DELETE /controls/:id` - Eliminar control

### Responsables
- `GET /responsibles` - Listar responsables
- `GET /responsibles/:id` - Obtener responsable
- `POST /responsibles` - Crear responsable
- `PUT /responsibles/:id` - Actualizar responsable
- `DELETE /responsibles/:id` - Eliminar responsable

### Evaluaciones de Riesgo
- `GET /risk-assessments` - Listar evaluaciones
- `GET /risk-assessments/:id` - Obtener evaluación
- `POST /risk-assessments` - Crear evaluación
- `PUT /risk-assessments/:id` - Actualizar evaluación
- `DELETE /risk-assessments/:id` - Eliminar evaluación
- `GET /risk-assessments/:id/pdf` - Exportar PDF
- `GET /risk-assessments/export/csv` - Exportar CSV

## 🗄️ Base de Datos

### Modelos Prisma

```prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String
  password  String
  role      String   @default("user")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  riskAssessments RiskAssessment[]
}

model Hazard {
  id          Int      @id @default(autoincrement())
  name        String
  description String?
  category    String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  riskAssessments RiskAssessment[]
}

model Task {
  id         Int      @id @default(autoincrement())
  name       String
  description String?
  department String
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
  riskAssessments RiskAssessment[]
}

model Control {
  id           Int      @id @default(autoincrement())
  name         String
  description  String?
  type         String
  effectiveness Float    @default(1.0)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  riskAssessments RiskAssessment[]
}

model Responsible {
  id         Int      @id @default(autoincrement())
  name       String
  email      String
  department String
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
  riskAssessments RiskAssessment[]
}

model RiskAssessment {
  id             Int      @id @default(autoincrement())
  hazardId       Int
  taskId         Int
  probability    Int
  severity       Int
  initialRisk    Int
  residualRisk   Int?
  responsibleId  Int
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
  hazard      Hazard       @relation(fields: [hazardId], references: [id])
  task        Task         @relation(fields: [taskId], references: [id])
  responsible Responsible  @relation(fields: [responsibleId], references: [id])
  controls    Control[]
  user        User         @relation(fields: [userId], references: [id])
  userId      Int
}
```

### Comandos de Base de Datos

```bash
# Generar cliente Prisma
npm run prisma:generate

# Ejecutar migraciones
npm run prisma:migrate

# Abrir Prisma Studio
npm run prisma:studio

# Resetear base de datos
npm run prisma:migrate:reset
```

## 🧪 Testing

```bash
# Tests unitarios
npm run test

# Tests e2e
npm run test:e2e

# Cobertura
npm run test:cov
```

## 🚀 Despliegue

### Desarrollo
```bash
npm run start:dev
```

### Producción
```bash
npm run build
npm run start:prod
```

## 📝 Scripts Disponibles

- `npm run start:dev` - Desarrollo con hot reload
- `npm run build` - Compilar para producción
- `npm run start:prod` - Ejecutar en producción
- `npm run prisma:generate` - Generar cliente Prisma
- `npm run prisma:migrate` - Ejecutar migraciones
- `npm run prisma:studio` - Abrir Prisma Studio
- `npm test` - Ejecutar tests
- `npm run test:e2e` - Tests end-to-end

## 🔧 Configuración

### Variables de Entorno

```env
# Base de datos
DATABASE_URL="file:./dev.db"

# JWT
JWT_SECRET="tu-super-secreto-jwt-muy-seguro-2024"
JWT_EXPIRES_IN="7d"

# Servidor
PORT=3001

# Entorno
NODE_ENV=development
```

### CORS

Configurado para permitir conexiones desde:
- http://localhost:3000 (Frontend)

## 📚 Documentación API

La documentación automática está disponible en:
- http://localhost:3001/api (Swagger UI)

## 🔄 Actualizaciones

Para mantener el proyecto actualizado:

```bash
npm update
```

---

**¡API lista para usar! 🚀**
