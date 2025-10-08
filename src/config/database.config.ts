import { ConfigService } from '@nestjs/config';

// Dans src/config/database.config.ts
export const getDatabaseConfig = (configService: ConfigService) => {
  const uri = configService.get<string>('MONGODB_URI', 'mongodb://localhost:27017/imaginea-api');
  return { uri };
};
