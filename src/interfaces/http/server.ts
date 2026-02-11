// src/config/server.ts
import express, { Application } from 'express';
import http, { Server as HttpServer } from 'http';
import cors from 'cors';
import { testDbConnection } from '../../infraestructure/database/testConnection';
import routeswhatssApp from './routes/whatssApproutes';
import supportAiRoutes from './routes/supportAiRoutes';

class Server {
  private app: Application;
  private port: string;
  private httpServer: HttpServer;

  private apiPaths = {
     webhook: '/api/webhook',
     supportAi : '/api/support-ai',
  };

  constructor() {
    this.app = express();
    this.port = process.env.PORT || '3000';
    this.httpServer = http.createServer(this.app);
  
    this.app.use(cors({
      origin: '*', // O cámbialo a tu frontend específico si es necesario
      methods: ['GET', 'POST'],
    }));

    this.middlewares();
    this.routes();
  }

  private middlewares() {
    this.app.use(express.json({ limit: '50mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '50mb' }));


  }

  private routes() {

    this.app.use(this.apiPaths.webhook, routeswhatssApp);
    this.app.use(this.apiPaths.supportAi,supportAiRoutes); 
  }



   public async listen() {
    try {
      await testDbConnection();


      this.httpServer.listen(this.port, () => {
        console.log(`🚀 HTTP  server running at http://localhost:${this.port}`);
      });
    } catch (error) {
      console.error('❌ No se pudo iniciar el servidor:', error);
      process.exit(1); // Finaliza si no hay DB
    }
  }
}

export default Server;
