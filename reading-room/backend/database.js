const required = [
  'MYSQL_HOST', 'MYSQL_PORT', 'MYSQL_DATABASE', 'MYSQL_USER', 'MYSQL_PASSWORD', 'MYSQL_CA_CERT',
];

let pool;

export function databaseConfigured(env = process.env) {
  return required.some(name => Boolean(env[name]));
}

export function mysqlOptions(env = process.env) {
  const missing = required.filter(name => !env[name]);
  if (missing.length) throw new Error('Missing database settings: ' + missing.join(', '));

  const port = Number(env.MYSQL_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid MYSQL_PORT');

  return {
    host: env.MYSQL_HOST,
    port,
    database: env.MYSQL_DATABASE,
    user: env.MYSQL_USER,
    password: env.MYSQL_PASSWORD,
    ssl: {
      ca: env.MYSQL_CA_CERT.replaceAll('\\n', '\n'),
      rejectUnauthorized: true,
      verifyIdentity: true,
    },
    connectTimeout: 5000,
    connectionLimit: 2,
    idleTimeout: 10000,
    queueLimit: 10,
  };
}

export function getPool() {
  if (!pool) {
    const options = mysqlOptions();
    pool = import('mysql2/promise').then(({ default: mysql }) => mysql.createPool(options));
  }
  return pool;
}
