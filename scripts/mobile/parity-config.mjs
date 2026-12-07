/** Compare shared native configuration while preserving each EAS project's identity. */
export function sharedAppConfig(config) {
  const copy = structuredClone(config)
  if (copy.expo) {
    delete copy.expo.slug
    if (copy.expo.extra?.eas) delete copy.expo.extra.eas.projectId
  }
  return copy
}
