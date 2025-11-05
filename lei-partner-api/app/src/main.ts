import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { config } from 'dotenv';
import 'process';
import { ValidationPipe } from '@nestjs/common';
import * as express from 'express';
import { ExpressAdapter } from '@nestjs/platform-express';
import * as process from 'process';
import { GlobalExceptionFilter } from './commons/filters/global-exception.filter';
import * as dns from "node:dns";
dns.setDefaultResultOrder?.("ipv4first");

config();

async function bootstrap() {
  try {
    console.log('Starting application bootstrap...');
    console.log('Environment:', process.env.APP_MODE || 'Unknown');
    console.log('Node version:', process.version);
    console.log('Port:', process.env.PORT || 3000);
    
    const expressApp = express();

  expressApp.use((req, res, next) => {
    if (req.headers['expect'] === '100-continue') {
      res.writeContinue();
    }
    next();
  });

  // expressApp.use((req, res, next) => {
  //   const originalSend = res.send;
  //   console.log('🔍 Incoming Request:', {
  //     time: new Date().toISOString(),
  //     method: req.method,
  //     url: req.originalUrl,
  //     body: req.body,
  //   });
  //   res.send = function (body) {
  //     if (res.statusCode >= 400) {
  //       console.error('📤 Error Response:', {
  //         url: req.path,
  //         status: res.statusCode,
  //         body: body,
  //         appMode: process.env.APP_MODE,
  //       });
  //     }
  //     return originalSend.apply(res, arguments);
  //   };
  //   next();
  // });

  expressApp.use((req, res, next) => {
    const requestLog = {
      method: req.method,
      url: req.originalUrl,
      body: req.body,
    };
  
    res.on('finish', () => {
      const responseLog = {
        finishedTime: new Date().toISOString(),
        method: req.method,
        url: req.originalUrl,
        status: res.statusCode,
        request: requestLog, 
        appMode: process.env.APP_MODE,
      };
  
      if (res.statusCode >= 400) {
        console.error('📤 Error Response:', responseLog);
      } else {
        console.log('✅ Completed Request:', responseLog);
      }
    });
  
    next();
  });
  

  const app = await NestFactory.create(
    AppModule,
    new ExpressAdapter(expressApp),
  );

  const corsOptions = {
    origin:
      process.env.APP_MODE === 'Production'
        ? [
          process.env.FRONT_URL,
          process.env.LOCAL_FRONT_URL,
          process.env.ADMIN_URL,
          'https://lei-partner-admin.onrender.com',
          'https://lei-partner-ui.onrender.com',
        ]
      : [
          'http://localhost:3000',
          'http://localhost:3001',
          'https://stage.leipartner.com',
          'https://leipartner.com',
          'https://admin.leipartner.com',
          'https://lei-partner-admin.onrender.com',
          'https://lei-partner-ui.onrender.com',
          process.env.ADMIN_URL,
        ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  };
  app.enableCors(corsOptions);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.useGlobalFilters(new GlobalExceptionFilter());

  // const config = new DocumentBuilder()
  //   .setTitle('LEI Partner')
  //   .setDescription('This is Lei Partner Api DOCS')
  //   .addBearerAuth()
  //   .setVersion('1.0')
  //   .build();

  // const document = SwaggerModule.createDocument(app, config);
  // SwaggerModule.setup('api-docs', app, document);

  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);
  console.log('app started at: ', PORT);
  console.log('Application successfully started!');
  } catch (error) {
    console.error('Failed to start application:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      environment: process.env.APP_MODE || 'Unknown',
      nodeVersion: process.version
    });
    process.exit(1);
  }
}

bootstrap().catch((error) => {
  console.error('Bootstrap failed:', error);
  process.exit(1);
});
