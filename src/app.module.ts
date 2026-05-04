import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProfilesModule } from './profiles/profiles.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import * as Joi from 'joi';
import mongodbConfig from './config/database.config';
import { MongooseModule } from '@nestjs/mongoose';
import { Connection, ConnectionStates } from 'mongoose';

@Module({
  imports: [
    ProfilesModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [mongodbConfig],
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}.local`,
      validationSchema: Joi.object({
        MONGO_URI: Joi.string().required(),
        PORT: Joi.number().default(5000),
      }),
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('mongodb.uri'), // Access via namespace
        connectionFactory: (connection: Connection) => {
          // Check immediate state
          if (connection.readyState === ConnectionStates.connected) {
            console.log('✅ MongoDB connected (already active)');
          }

          // Listen for transition to 'connected'
          connection.on('connected', () => {
            console.log('✅ MongoDB connection established');
          });

          // Essential for debugging failures
          connection.on('error', (error: Error) => {
            console.error('❌ MongoDB connection error:', error.message);
          });

          return connection; // Critical: Must return the connection
        },
      }),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
