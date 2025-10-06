# imaginea-api
A web platform that helps architecture students and professionals analyze, structure, and visualize software architecture projects through an intuitive and collaborative interface.

# Configuration MongoDB avec NestJS

## Installation et Configuration

### 1. Dépendances installées
- `@nestjs/mongoose` : Module officiel NestJS pour MongoDB
- `mongoose` : ODM (Object Document Mapper) pour MongoDB
- `@nestjs/config` : Module de configuration pour les variables d'environnement

### 2. Configuration

#### Variables d'environnement
Créez un fichier `.env` à la racine du projet avec :

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/imaginea-api
```

#### Pour MongoDB Atlas
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/imaginea-api?retryWrites=true&w=majority
```

### 3. Structure des fichiers

- `src/config/database.config.ts` : Configuration de la connexion MongoDB
- `src/app.module.ts` : Configuration du module principal avec MongooseModule
- `src/users/` : Exemple de module avec schéma, service et contrôleur

### 4. Utilisation

#### Créer un schéma
```typescript
// user.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
```

#### Créer un service
```typescript
// users.service.ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async create(createUserDto: any): Promise<User> {
    const createdUser = new this.userModel(createUserDto);
    return createdUser.save();
  }
}
```

#### Créer un module
```typescript
// users.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
```

### 5. Démarrage

1. Assurez-vous que MongoDB est en cours d'exécution
2. Créez votre fichier `.env` basé sur `env.example`
3. Lancez l'application : `npm run start:dev`

### 6. Test de l'API

Vous pouvez tester l'API Users avec les endpoints suivants :
- `POST /users` : Créer un utilisateur
- `GET /users` : Lister tous les utilisateurs
- `GET /users/:id` : Récupérer un utilisateur
- `PATCH /users/:id` : Mettre à jour un utilisateur
- `DELETE /users/:id` : Supprimer un utilisateur

