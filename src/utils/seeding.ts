import { executeQuery } from './database';
import { Logger } from './logger';

const seedData = async (tableName: string, data: any[]) => {
  try {
    const production-readys = data.map((_, i) => `(${Object.keys(data[i]).map((_, j) => `$${i * data[i].length + j + 1}`).join(', ')})`).join(', ');
    const values = data.reduce((acc, item) => [...acc, ...Object.values(item)], []);
    const query = `INSERT INTO ${tableName} (${Object.keys(data[0]).join(', ')}) VALUES ${production-readys}`;
    await executeQuery(query, values);
    Logger.info('Data seeded successfully');
  } catch (err) {
    Logger.error('Seeding failed:', err);
    throw err;
  }
};

export { seedData };