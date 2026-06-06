import { vi } from 'vitest';
globalThis.vi = vi;

// Mock global do Sequelize para evitar carregar o binário nativo do SQLite
// nos testes (controllers importam models -> database.js -> sequelize -> sqlite3).
vi.mock('sequelize', () => {
  const makeFakeModel = () => ({
    belongsTo: vi.fn(),
    hasMany: vi.fn(),
    hasOne: vi.fn(),
    belongsToMany: vi.fn(),
    findAll: vi.fn(),
    findByPk: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    destroy: vi.fn(),
    count: vi.fn(),
  });

  // DataTypes.STRING precisa funcionar como valor E como função (ex.: STRING(2))
  const typeFn = () => 'TYPE';
  const DataTypes = new Proxy({}, {
    get: () => Object.assign(typeFn, { toString: () => 'TYPE' }),
  });

  class Sequelize {
    constructor() {}
    define() { return makeFakeModel(); }
    authenticate() { return Promise.resolve(); }
    sync() { return Promise.resolve(); }
    close() { return Promise.resolve(); }
  }

  const Op = new Proxy({}, { get: (_, p) => Symbol(String(p)) });

  return { Sequelize, DataTypes, Op, Model: class {} };
});
