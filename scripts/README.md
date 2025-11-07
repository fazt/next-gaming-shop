# 🛠️ Database Management Scripts

Scripts de utilidad para gestionar usuarios y datos de la base de datos.

## 📋 Comandos Disponibles

### 👥 Gestión de Usuarios

```bash
# Crear un nuevo usuario (interactivo)
npm run user:create

# Listar todos los usuarios
npm run user:list

# Eliminar un usuario (interactivo)
npm run user:delete
```

### 🌱 Seeds

```bash
# Seed completo (admin + productos)
npm run db:seed

# Solo crear usuario admin
npm run seed:admin

# Solo crear/actualizar productos
npm run seed:products
```

### 🗄️ Base de Datos

```bash
# Resetear toda la base de datos (⚠️ PELIGROSO)
npm run db:reset

# Abrir Prisma Studio (GUI)
npm run prisma:studio

# Generar cliente Prisma
npm run prisma:generate

# Crear migración
npm run prisma:migrate
```

## 🚀 Ejemplos de Uso

### Crear un Usuario

```bash
$ npm run user:create

Enter username: johndoe
Enter password: secret123
Is admin? (y/n): n

✅ User created successfully!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ID:       2
Username: johndoe
Role:     User
Created:  2025-11-07T03:00:00.000Z
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Listar Usuarios

```bash
$ npm run user:list

👥 List of Users

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ID  | Username          | Role      | Orders | Created At
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1   | admin             | Admin     | 0      | 11/7/2025
2   | johndoe           | User      | 3      | 11/7/2025
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Total Users: 2
Admins: 1
Regular Users: 1
```

### Seed de Productos

```bash
$ npm run seed:products

🌱 Seeding products...

⚠️  Found 1 existing order(s).
🔄 Will update/create products without deleting existing ones.

✅ [1/47] Created: PlayStation 5 Digital Edition
✅ [2/47] Created: Xbox Series X
...
🎉 Successfully processed 47 products!
```

## 📦 Productos Incluidos en el Seed

El seed incluye **47 productos** en las siguientes categorías:

- **Consoles** (7): PS5, Xbox Series X/S, Nintendo Switch, Steam Deck
- **PlayStation Games** (6): God of War, The Last of Us, Spider-Man, Horizon, etc.
- **Xbox Games** (4): Starfield, Forza Horizon 5, Halo Infinite, etc.
- **Nintendo Games** (7): Zelda TOTK, Mario Wonder, Pokémon, etc.
- **PC Games** (3): Baldur's Gate 3, Cyberpunk 2077, Elden Ring
- **Controllers** (5): DualSense, Xbox Elite, Nintendo Pro, etc.
- **Headsets** (5): PlayStation Pulse 3D, SteelSeries, HyperX, etc.
- **VR & Accessories** (2): PlayStation VR2, Meta Quest 3
- **Subscriptions** (3): Xbox Game Pass, PS Plus, Nintendo Online
- **Storage** (3): SSDs y discos externos
- **Streaming** (2): Elgato, Razer Kiyo Pro

## ⚙️ Características Inteligentes

### Seed de Productos Inteligente

El script `seed:products` detecta automáticamente si hay órdenes existentes:

- **Con órdenes**: Actualiza productos existentes y crea nuevos (no elimina nada)
- **Sin órdenes**: Elimina y recrea todos los productos

Esto previene errores de foreign key constraints.

### Protecciones de Seguridad

- No se puede eliminar el admin principal (ID: 1)
- Los scripts destructivos requieren confirmación explícita
- `db:reset` requiere escribir "RESET" en mayúsculas

## 🔒 Credenciales por Defecto

**Admin User:**
- Username: `admin`
- Password: `admin123`

⚠️ **Cambiar en producción**

## 📚 Documentación Completa

Ver [SCRIPTS_GUIDE.md](../SCRIPTS_GUIDE.md) para documentación detallada.

## 🐛 Troubleshooting

### Error: Can't reach database
```bash
docker compose up -d
```

### Error: Prisma Client not generated
```bash
npm run prisma:generate
```

### Error: Foreign key constraint
Si intentas eliminar productos con órdenes, usa el script de reset:
```bash
npm run db:reset
npm run db:seed
```

## 📝 Notas

- Los scripts usan TypeScript con `tsx`
- Los passwords NO están hasheados (en desarrollo)
- Todos los scripts manejan errores y proporcionan feedback claro

