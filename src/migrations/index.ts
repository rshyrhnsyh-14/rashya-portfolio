import * as migration_20261217_141833_initial_schema from './20261217_141833_initial_schema';

export const migrations = [
  {
    up: migration_20261217_141833_initial_schema.up,
    down: migration_20261217_141833_initial_schema.down,
    name: '20261217_141833_initial_schema'
  },
];
