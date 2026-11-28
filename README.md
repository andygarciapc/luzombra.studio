# luzombra.studio

Source for [www.luzombra.studio](https://www.luzombra.studio). GitHub Pages builds it with Jekyll on every push to `main`.

## Posting a devlog

1. Make a new file in `_posts/` named with the date and a short name, e.g. `_posts/2026-12-15-world-gen.md`.
2. Put this in it and write:
   ```markdown
   ---
   title: Building the world generator
   ---

   This week I worked on...
   ```
3. Push. It appears on the devlog page and the home page at `/devlog/world-gen/`.

That's all that's required. `_drafts/devlog-template.md` lists optional extras (images, headings, a banner, a YouTube video, tags). Images go in `assets/images/devlog/`.

Don't rename a post's file after publishing; the filename is its web address. A post dated in the future won't show up until that date.

## Renaming the game / changing links

Everything about the current game lives in `_config.yml` under `game:`:
- `name`
- `working_title`: shows the "Working title" badge
- `url`: the site the poster links to
- `tagline`
- `poster`: the title is painted into the poster, so swap the image on a rename
- `steam_url`: a Steam button appears once this is set

Social links go in `social:` in the same file. Only the ones you list are shown.

## Previewing locally (optional)

Needs Ruby (Windows: `winget install RubyInstallerTeam.RubyWithDevKit.3.3`), then:

```sh
bundle install
bundle exec jekyll serve           # http://localhost:4000
bundle exec jekyll serve --drafts  # also shows _drafts/
```

## Layout

| Path | What it is |
| --- | --- |
| `_config.yml` | Site settings, game info, social links |
| `_layouts/` | `default.html` (every page), `post.html` (devlog posts) |
| `_includes/` | Header, footer, hero video, post card, poster, follow CTA |
| `_posts/` | Published devlogs |
| `_drafts/` | Unpublished drafts + the devlog template |
| `devlog/index.html` | Devlog list (old `/news.html` redirects here) |
| `css/`, `js/`, `assets/` | Styles, scripts, images and videos |
