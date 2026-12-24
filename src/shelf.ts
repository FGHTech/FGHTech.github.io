// Everything FGHTech has on the shelf, found by looking at the folders.
//
//   src/pages/<area>/_area.ts           an area, such as apps
//   src/pages/<area>/<thing>/_thing.ts  a thing in it, such as gr-instant-sync
//
// Nothing has to be registered here. See README.md.
import type { ImageMetadata } from 'astro'

export interface Area {
  /** Shows on the front page: "Apps" */
  name: string
  /** Where it comes on the front page. */
  order: number
}

export interface Thing {
  name: string
  /** One true sentence. */
  line: string
  /** Its letter on the front page, if that isn't the first one of its name. */
  letter?: string
  /** Its own colour, and the colour of text on it. */
  color: string
  ink: string
  /** The picture in its letter. */
  picture: ImageMetadata
  /** True leaves it off the front page, the area's page and the sitemap of links. The address still works. */
  unlisted?: boolean
  /** True when it has ended: it keeps its letter and page, but comes last in its area and has no cover on the front page. */
  ended?: boolean
}

type Component = (props: Record<string, unknown>) => unknown

const areaFiles = import.meta.glob<Area>('/src/pages/*/_area.ts', { eager: true, import: 'default' })
const thingFiles = import.meta.glob<Thing>('/src/pages/*/*/_thing.ts', { eager: true, import: 'default' })
const covers = import.meta.glob<Component>('/src/pages/*/*/_Cover.astro', { eager: true, import: 'default' })

export const things = Object.entries(thingFiles)
  .filter(([, thing]) => !thing.unlisted)
  .map(([file, thing]) => {
    const folder = file.replace('/_thing.ts', '')
    const [area, slug] = folder.split('/').slice(3)
    return {
      ...thing,
      area,
      slug,
      href: `/${area}/${slug}/`,
      letter: (thing.letter ?? thing.name[0]).toUpperCase(),
      Cover: covers[`${folder}/_Cover.astro`],
    }
  })
  .sort((a, b) => Number(a.ended ?? false) - Number(b.ended ?? false) || a.name.localeCompare(b.name))

export const areas = Object.entries(areaFiles)
  .map(([file, area]) => {
    const slug = file.split('/')[3]
    return { ...area, slug, href: `/${slug}/`, things: things.filter((thing) => thing.area === slug) }
  })
  .sort((a, b) => a.order - b.order)
