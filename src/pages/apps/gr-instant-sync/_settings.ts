// The switches of this page. Change a line, and the page follows.

const app = 'https://apps.apple.com/app/apple-store/id6851409109'

/**
 * The provider token: the number after pt= in any campaign link from App Store Connect (Analytics, Acquisition,
 * Campaigns, +). It is part of every such link, so it is no secret. Until it is here, the links work but Apple can't
 * tell where people came from.
 */
const provider = '129182558'

/** The address in the App Store. App Store Connect counts what comes of it under the name of the campaign. */
export const store = (campaign: string) => (provider ? `${app}?pt=${provider}&ct=${campaign}&mt=8` : app)

/** The way there from GR Instant Sync's own pages. */
export const appStore = store('website')

/**
 * The short links, /apps/grinstant/<letter>/, and the campaign each one counts as. Keep them few: Apple shows a number
 * only when it has reached five.
 */
export const links: Record<string, string> = {
  r: 'reddit',
  y: 'youtube',
  m: 'mail',
  p: 'press',
}

/** The token of Cloudflare Web Analytics, which counts visits to the short links without cookies. Empty: no script. */
export const visits = ''

/** Turn on when _media/film.mp4 and _media/film.jpg (its poster) are in place. */
export const film = false

// Pictures in _media/store/ show up by themselves, in the order of their names. An empty folder shows nothing.
