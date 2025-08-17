export interface DatabaseConfig {
  host: string;
  user: string;
  password: string;
  database: string;
  port: number;
  ssl: boolean;
}

export interface QueryResult {
  rows: any[];
  rowCount: number;
}