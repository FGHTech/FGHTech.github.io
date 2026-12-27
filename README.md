# fghtech.com

The website of FGHTech, made with [Astro](https://astro.build). Plain files come out of it: a page loads only its own styles, and no script unless it has one.

```sh
npm install
npm run dev     # http://localhost:4321
npm test        # types, build, links, and that no brand leaks into another
```

**This repository is public, and so is its history.** Nothing private goes in, not even for a moment.

## How it hangs together

FGHTech is black and white. Colour belongs to its things, and each thing is a site of its own.

```
src/fghtech/                 FGHTech's own look: layout, the alphabet, the contact form, icon, share picture
src/shared/                  what all brands use: the page head, the FGH mark that links home, and the card that links out
src/shelf.ts                 finds the areas and things by looking at the folders
src/pages/<area>/            an area, such as apps
src/pages/<area>/<thing>/    a thing in it, such as gr-instant-sync, with everything it needs
```

Files and folders that start with `_` are parts, not pages.

### A new thing

Make a folder in an area, for example `src/pages/brands/example/`:

- `_thing.ts`: name, one line, colour, picture and `order`, its place on the front page. With this it lights up its letter on the front page and appears on the area's page.
- `index.astro`: its page. Give it its own layout, with `src/shared/Head.astro` in the head and `data-brand="example"` on the body. Any other page is one more file. If the thing has a place of its own to go to, end the page with `src/shared/LinkCard.astro`.
- `_Cover.astro` (optional): how it looks on FGHTech's own pages. Only use Astro's scoped styles here.

Nothing outside the folder changes. To take the thing away, delete the folder. A thing that should only be listed gets an `href` in its `_thing.ts` and no `index.astro`.

### The archive

What has ended goes in `src/pages/archive/`. It shows on the Archive page and leaves the front page. If its address is already out in the world, leave the folder where it is and set `archived: true` in its `_thing.ts` instead: that moves it to the archive without changing the address. The archive goes by the year in `from`, newest first, `to` is the year it ended, and `tags` say what each thing was. A thing with a page of its own there starts it with `_Top.astro`, which puts FGHTech's name at the top.

### A new area

Make a folder with an `_area.ts`: its name and its place in the row. The name shows on the front page at once. It gets its page and its link when there is a thing in it. An area that wants its own look puts an `index.astro` in its folder.

## GR Instant Sync

Everything is in `src/pages/apps/gr-instant-sync/`.

| To change | Do this |
| --- | --- |
| Links to the App Store | `_settings.ts`. `provider` is what lets App Store Connect tell the campaigns apart |
| The short links to share | `links` in `_settings.ts`. `/apps/grinstant/r/` is for Reddit. The page itself is `src/pages/apps/grinstant/[link].astro` |
| The film | Put `film.mp4` and `film.jpg` (its first picture) in `_media/`, and turn on `film` in `_settings.ts`. Keep it under about 10 MB |
| Store pictures | Put them in `_media/store/`. They show in the order of their names |
| Photos | Swap files in `_media/photos/`. The big ones are picked by name in `index.astro` |
| The camera | `_media/camera/` holds 15 pictures from front to back, 1440 × 960, made from the app's `promo/Camera.swift` (`turn`, every second picture) |
| Icon and share picture | `_media/icon.png`, and `_media/share.jpg` at 1200 × 630 |

What it says has to be true. "Built to be the fastest" and "1.4 s for a 15 MB photo, measured on a GR IV over 5 GHz" are fine, "the fastest" is not.

`/gr-instant-sync-support/` on fghtech.com comes from another repository, `gr-instant-sync-support`. The App Store and the app point there, so it has to keep working, and there must be no folder with that name here.

## Going live

A pull request is only built and checked. What lands on `master` goes live, through GitHub Pages.
