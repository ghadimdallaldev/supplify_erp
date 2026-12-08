import { z } from 'zod'

/**
 * Remove a `.default()` wrapper from a field schema, looking through `.optional()` and
 * `.nullable()`. Returns the same schema when it has no default.
 * @param {z.ZodType} schema
 * @returns {z.ZodType}
 */
function stripDefault(schema) {
  if (schema instanceof z.ZodDefault) return stripDefault(schema.unwrap())
  if (schema instanceof z.ZodOptional) {
    const inner = stripDefault(schema.unwrap())
    return inner === schema.unwrap() ? schema : inner.optional()
  }
  if (schema instanceof z.ZodNullable) {
    const inner = stripDefault(schema.unwrap())
    return inner === schema.unwrap() ? schema : inner.nullable()
  }
  return schema
}

/**
 * Build a PATCH schema from a create schema: every field optional and no defaults.
 *
 * Zod 4 applies `.default()` values inside `.partial()` objects, so `create.partial()` would
 * fill omitted fields with their create-time defaults and an update would overwrite stored
 * values the client never sent. Zod 3 left omitted fields out; this keeps that behaviour.
 * @template {z.ZodObject} T
 * @param {T} objectSchema
 * @returns {z.ZodObject}
 */
export function partialPatch(objectSchema) {
  const overrides = {}
  for (const [key, field] of Object.entries(objectSchema.shape)) {
    const stripped = stripDefault(field)
    if (stripped !== field) overrides[key] = stripped
  }
  const base = Object.keys(overrides).length ? objectSchema.extend(overrides) : objectSchema
  return base.partial()
}
