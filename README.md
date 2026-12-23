# Curmudgeon

An old man, a park, some children. A small ink-drawn phone game.

The whole game is `index.html`: one canvas, no build step, no dependencies.

- **Play:** https://mirohanna94.github.io/Curmudgeon/
- **Home screen:** open that link on your phone, then use "Add to Home Screen" from the browser's share menu.
- **Updating:** replace `index.html` and push to both `main` and `gh-pages`. The site is served from `gh-pages`. On the title screen, "refresh" reloads past the cached copy, and the build label underneath shows which version you have.

Grudges, yo-yos and umbrella upgrades are saved in the browser on the device you play on.

## Today's park

When the game can reach its database, every player walks the same park for the day: the same characters in the same places, and a sample of the children each player knocked out stays on the ground for everyone else, drawn fainter than your own. A board shows who walked furthest. The children on the ground are swept up after an hour, and now and then a groundskeeper drags one off while you play. The layout and the board reset at midnight, Toronto time. Without a connection the game falls back to a random park of your own.

The database is a Supabase project. Players can only reach it through two functions, `park_today` and `park_finish`; the tables themselves are closed. The key in `index.html` is the public one and is meant to be visible.

## Walking together

While you play today's park, other people playing at the same moment appear as faint old men with their names. A banner offers to walk together; if the other player accepts, the two of you share one park and one set of children.

The player who sent the invitation is the host: that phone runs the children and sends their positions about ten times a second over Supabase Realtime broadcast channels. The guest moves his own man locally and reports where he is. If either goes home, the walk ends for both. If the connection drops for five seconds, each carries on alone.

Adding `?localnet=1` to the address swaps the network for the browser's `BroadcastChannel`, so two tabs on one machine can be tested against each other without a server.

