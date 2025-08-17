import { sequelize } from './database';
import { Umzug, SequelizeStorage } from 'umzug';
export const migrator = new Umzug({
  migrations: { glob: 'migrations/*.js' },
  storage: new SequelizeStorage({ sequelize }),
  context: sequelize.getQueryInterface(),
  logger: console,
});