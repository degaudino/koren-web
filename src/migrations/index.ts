import * as migration_20261204_104501_initial from './20261204_104501_initial';

export const migrations = [
  {
    up: migration_20261204_104501_initial.up,
    down: migration_20261204_104501_initial.down,
    name: '20261204_104501_initial'
  },
];
