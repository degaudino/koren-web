import * as migration_20261204_104501_initial from './20261204_104501_initial';
import * as migration_20261204_120251_kontakt from './20261204_120251_kontakt';
import * as migration_20261204_121739_clanky from './20261204_121739_clanky';
import * as migration_20261204_123405_clanky_stranka from './20261204_123405_clanky_stranka';
import * as migration_20261204_155253_vice_priloh from './20261204_155253_vice_priloh';
import * as migration_20261204_164212_mereni from './20261204_164212_mereni';
import * as migration_20261204_172204_cookie_lista_bez_gtm from './20261204_172204_cookie_lista_bez_gtm';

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
    name: '20261204_121739_clanky',
  },
  {
    up: migration_20261204_123405_clanky_stranka.up,
    down: migration_20261204_123405_clanky_stranka.down,
    name: '20261204_123405_clanky_stranka',
  },
  {
    up: migration_20261204_155253_vice_priloh.up,
    down: migration_20261204_155253_vice_priloh.down,
    name: '20261204_155253_vice_priloh',
  },
  {
    up: migration_20261204_164212_mereni.up,
    down: migration_20261204_164212_mereni.down,
    name: '20261204_164212_mereni',
  },
  {
    up: migration_20261204_172204_cookie_lista_bez_gtm.up,
    down: migration_20261204_172204_cookie_lista_bez_gtm.down,
    name: '20261204_172204_cookie_lista_bez_gtm'
  },
];
