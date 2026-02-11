import * as migration_20260208_133104_add_description_to_categories from './20260208_133104_add_description_to_categories';
import * as migration_20260211_084237_add_post_seo_fields from './20260211_084237_add_post_seo_fields';
import * as migration_20260211_105451_check_schema from './20260211_105451_check_schema';

export const migrations = [
  {
    up: migration_20260208_133104_add_description_to_categories.up,
    down: migration_20260208_133104_add_description_to_categories.down,
    name: '20260208_133104_add_description_to_categories',
  },
  {
    up: migration_20260211_084237_add_post_seo_fields.up,
    down: migration_20260211_084237_add_post_seo_fields.down,
    name: '20260211_084237_add_post_seo_fields',
  },
  {
    up: migration_20260211_105451_check_schema.up,
    down: migration_20260211_105451_check_schema.down,
    name: '20260211_105451_check_schema'
  },
];
