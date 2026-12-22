# Curmudgeon

An old man, a park, some children. A small ink-drawn phone game.

The whole game is `index.html`: one canvas, no build step, no dependencies.

- **Play:** https://mirohanna94.github.io/Curmudgeon/
- **Home screen:** open that link on your phone, then use "Add to Home Screen" from the browser's share menu.
- **Updating:** replace `index.html` and push to both `main` and `gh-pages`. The site is served from `gh-pages`. On the title screen, "refresh" reloads past the cached copy, and the build label underneath shows which version you have.

Grudges, yo-yos and umbrella upgrades are saved in the browser on the device you play on.

## Today's park

When the game can reach its database, every player walks the same park for the day: the same characters in the same places, and a sample of the children each player knocked out stays on the ground for everyone else, drawn fainter than your own. A board shows who walked furthest. The park is cleared at midnight, Toronto time. Without a connection the game falls back to a random park of your own.

The database is a Supabase project. Players can only reach it through two functions, `park_today` and `park_finish`; the tables themselves are closed. The key in `index.html` is the public one and is meant to be visible.
