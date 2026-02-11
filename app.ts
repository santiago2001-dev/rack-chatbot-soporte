import dotenv from 'dotenv';
dotenv.config();
import Server from './src/interfaces/http/server';

const server = new Server;
server.listen();