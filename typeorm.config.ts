import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { join } from 'path';

dotenv.config();

// Determine if we're running from compiled JS or TypeScript
const isCompiled = __filename.endsWith('.js');

const dataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASS || process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || process.env.DB_DATABASE || 'test',
  entities: isCompiled 
    ? [join(__dirname, 'src/**/*.entity.js')]
    : [join(__dirname, 'dist/src/**/*.entity.js')],
  migrations: isCompiled
    ? [join(__dirname, 'database/migrations/*.js')]
    : [join(__dirname, 'database/migrations/*.ts')],
  synchronize: false,
});

export default dataSource;

