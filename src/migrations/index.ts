import * as migration_20261217_141833_initial_schema from './20261217_141833_initial_schema';
import * as migration_20261222_043000_media_upload_columns from './20261222_043000_media_upload_columns';

export const migrations = [
  {
    up: migration_20261217_141833_initial_schema.up,
    down: migration_20261217_141833_initial_schema.down,
    name: '20261217_141833_initial_schema'
  },
  {
    up: migration_20261222_043000_media_upload_columns.up,
    down: migration_20261222_043000_media_upload_columns.down,
    name: '20261222_043000_media_upload_columns'
  },
];
