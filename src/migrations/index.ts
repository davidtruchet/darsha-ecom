import * as migration_20261003_220012_baseline from './20261003_220012_baseline'
import * as migration_20261003_220125_darsha_home from './20261003_220125_darsha_home'
import * as migration_20261004_012330_darsha_services from './20261004_012330_darsha_services'
import * as migration_20261005_005229_darsha_services_colors from './20261005_005229_darsha_services_colors'
import * as migration_20261005_005400_darsha_services_white from './20261005_005400_darsha_services_white'
import * as migration_20261005_011812_darsha_uyu from './20261005_011812_darsha_uyu'
import * as migration_20261005_011813_darsha_shop from './20261005_011813_darsha_shop'
import * as migration_20261005_013529_darsha_product_details from './20261005_013529_darsha_product_details'
import * as migration_20261006_165339_darsha_shipping from './20261006_165339_darsha_shipping'
import * as migration_20261006_222330_darsha_checkout from './20261006_222330_darsha_checkout'
import * as migration_20261006_223720_darsha_pickup_details from './20261006_223720_darsha_pickup_details'
import * as migration_20261010_230133_darsha_order_emails from './20261010_230133_darsha_order_emails'
import * as migration_20261205_140618_darsha_discount_codes from './20261205_140618_darsha_discount_codes'

export const migrations = [
  {
    up: migration_20261003_220012_baseline.up,
    down: migration_20261003_220012_baseline.down,
    name: '20261003_220012_baseline',
  },
  {
    up: migration_20261003_220125_darsha_home.up,
    down: migration_20261003_220125_darsha_home.down,
    name: '20261003_220125_darsha_home',
  },
  {
    up: migration_20261004_012330_darsha_services.up,
    down: migration_20261004_012330_darsha_services.down,
    name: '20261004_012330_darsha_services',
  },
  {
    up: migration_20261005_005229_darsha_services_colors.up,
    down: migration_20261005_005229_darsha_services_colors.down,
    name: '20261005_005229_darsha_services_colors',
  },
  {
    up: migration_20261005_005400_darsha_services_white.up,
    down: migration_20261005_005400_darsha_services_white.down,
    name: '20261005_005400_darsha_services_white',
  },
  {
    up: migration_20261005_011812_darsha_uyu.up,
    down: migration_20261005_011812_darsha_uyu.down,
    name: '20261005_011812_darsha_uyu',
  },
  {
    up: migration_20261005_011813_darsha_shop.up,
    down: migration_20261005_011813_darsha_shop.down,
    name: '20261005_011813_darsha_shop',
  },
  {
    up: migration_20261005_013529_darsha_product_details.up,
    down: migration_20261005_013529_darsha_product_details.down,
    name: '20261005_013529_darsha_product_details',
  },
  {
    up: migration_20261006_165339_darsha_shipping.up,
    down: migration_20261006_165339_darsha_shipping.down,
    name: '20261006_165339_darsha_shipping',
  },
  {
    up: migration_20261006_222330_darsha_checkout.up,
    down: migration_20261006_222330_darsha_checkout.down,
    name: '20261006_222330_darsha_checkout',
  },
  {
    up: migration_20261006_223720_darsha_pickup_details.up,
    down: migration_20261006_223720_darsha_pickup_details.down,
    name: '20261006_223720_darsha_pickup_details',
  },
  {
    up: migration_20261010_230133_darsha_order_emails.up,
    down: migration_20261010_230133_darsha_order_emails.down,
    name: '20261010_230133_darsha_order_emails',
  },
  {
    up: migration_20261205_140618_darsha_discount_codes.up,
    down: migration_20261205_140618_darsha_discount_codes.down,
    name: '20261205_140618_darsha_discount_codes',
  },
]
