import * as migration_20261204_104501_initial from './20261204_104501_initial';
import * as migration_20261204_120251_kontakt from './20261204_120251_kontakt';

export const migrations = [
  {
    up: migration_20261204_104501_initial.up,
    down: migration_20261204_104501_initial.down,
    name: '20261204_104501_initial',
  },
  {
    up: migration_20261204_120251_kontakt.up,
    down: migration_20261204_120251_kontakt.down,
    name: '20261204_120251_kontakt'
  },
];
