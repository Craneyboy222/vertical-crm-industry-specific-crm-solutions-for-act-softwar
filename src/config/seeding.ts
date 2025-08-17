import { sequelize } from './database';
import { Seeder } from 'umzug';
export const seeder = new Seeder({
  storage: new SequelizeStorage({ sequelize }),
  migrations: { glob: 'seeders/*.js' },
  context: sequelize.getQueryInterface(),
  logger: console,
});