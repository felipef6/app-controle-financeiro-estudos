import { prisma } from './config/database.js';
import '../src/config/env.js';
import { env } from '../src/config/env.js';
import { app } from './app.js';

async function testarConexao() {
  try {
    await prisma.$connect();
    console.log('Banco de dados conectado');
    app.listen(env.PORT, () => {
      console.log('Servidor rodando');
    });
  } catch (err) {
    console.error('Erro ao conectar servidor');
    console.error(err);
    process.exit(1);
  }
}

testarConexao();
