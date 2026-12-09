export const fieldControlClass =
  'w-full min-w-0 max-w-full rounded-lg border border-control bg-surface text-sm text-ink transition-colors duration-ui ease-out placeholder:text-ink-faint focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface aria-invalid:border-red aria-invalid:focus-visible:ring-red disabled:cursor-not-allowed disabled:opacity-50'

/** Match the shared form field height in filter toolbars. */
export const filterControlClass = `h-10 min-h-10 ${fieldControlClass}`
