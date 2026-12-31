/**
 * dsh-wallpaper-studio — Host half.
 * All rendering and theme integration lives in the browser half (lib/client.js).
 */
export const name = 'dsh-wallpaper-studio'

export function apply(ctx) {
  const log = ctx?.logger?.info
  if (typeof log === 'function') log.call(ctx.logger, '[dsh-wallpaper-studio] client half registered')
}
