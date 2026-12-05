import type { CollectionConfig } from 'payload'

import { adminOnly } from '@/access/adminOnly'
import { isDiscountCode, normalizeDiscountCode } from '@/lib/checkout/discount'

export const DiscountCodes: CollectionConfig = {
  slug: 'discount-codes',
  labels: { singular: 'Código de descuento', plural: 'Códigos de descuento' },
  access: { create: adminOnly, read: adminOnly, update: adminOnly, delete: () => false },
  admin: {
    group: 'Ecommerce',
    useAsTitle: 'code',
    defaultColumns: ['code', 'percentage', 'active'],
  },
  fields: [
    {
      name: 'code',
      type: 'text',
      required: true,
      unique: true,
      maxLength: 64,
      access: { update: () => false },
      admin: { description: 'El código queda fijo después de crearlo.' },
      hooks: {
        beforeValidate: [
          ({ value, originalDoc }) =>
            originalDoc?.code ?? (typeof value === 'string' ? normalizeDiscountCode(value) : value),
        ],
      },
      validate: (value: unknown) =>
        isDiscountCode(value) || 'Usa hasta 64 letras, números, guiones o guiones bajos.',
    },
    {
      name: 'percentage',
      label: 'Porcentaje',
      type: 'number',
      required: true,
      min: 1,
      max: 99,
      validate: (value: unknown) =>
        (typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 99) ||
        'Ingresa un porcentaje entero entre 1 y 99.',
    },
    { name: 'active', label: 'Activo', type: 'checkbox', defaultValue: true },
  ],
}
