import * as migration_20261204_104501_initial from './20261204_104501_initial';
import * as migration_20261204_120251_kontakt from './20261204_120251_kontakt';
import * as migration_20261204_121739_clanky from './20261204_121739_clanky';

export const migrations = [
  {
    up: migration_20261204_104501_initial.up,
    down: migration_20261204_104501_initial.down,
    name: '20261204_104501_initial',
  },
  {
    up: migration_20261204_120251_kontakt.up,
    down: migration_20261204_120251_kontakt.down,
    name: '20261204_120251_kontakt',
  },
  {
    up: migration_20261204_121739_clanky.up,
    down: migration_20261204_121739_clanky.down,
    name: '20261204_121739_clanky'
  },
];
