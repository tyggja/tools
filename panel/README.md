# panel

`panel.js` draws a compact scene panel for a text game: where the player is, the time, a few gauges, who is present, and any dice rolled this turn. The page sends only the data. The layout and styles live in this file.

It is built for the inline HTML widgets in Claude chats. It takes its colors from the host page's CSS variables (`--surface-2`, `--text-primary`, `--bg-neutral` and the rest) and its icons from the Tabler icon font, which the host already loads. On any other page you have to supply both.

## Use

```html
<div id="tgp">The old mill · Day 2, dusk · Health 5/8</div>
<script src="https://cdn.jsdelivr.net/gh/tyggja/tools@b574666e855cb71d66f83c6bf008e34e9e3a34ee/panel/panel.js"></script>
<script>(window.TGPQ=window.TGPQ||[]).push({
  game: "Ashfall", icon: "flame", hue: "orange",
  when: "Day 2, dusk",
  place: "The old mill",
  chips: ["Raining", "!Hungry"],
  gauges: [["Health", 5, 8], ["Mana"], ["Level 1", 15, 50, "xp"]],
  people: ["f Innkeeper", "f Guards ×2", "m Stable hand"],
  rolls: [["Agility check", "-Fail", "Rolled 9 + 0 = 9, needed 12"]]
})</script>
```

The panel replaces whatever is inside the element with id `tgp`. Put a one-line text version of the state there: it is what shows if the file cannot load.

`TGPQ.push(data)` works whether it runs before or after `panel.js` has loaded. `TGP.render(data, target)` does the same once the file is loaded, and `target` can be an element or an id.

## Data

Every field is optional. A section with no data is left out, except the people section.

| Field | Type | Meaning |
| --- | --- | --- |
| `game` | string | Title shown in the header |
| `icon` | string | Tabler outline icon name for the header, such as `flame` or `moon` |
| `hue` | string | Color of that icon: `red`, `orange`, `yellow`, `green`, `aqua`, `blue`, `violet` or `magenta` |
| `when` | string | Day and time, in the game's own words |
| `place` | string | Where the player is |
| `chips` | string[] | Weather and conditions. Start one with `!` to mark it as a warning |
| `gauges` | array[] | Rows of values, described below. Three is the intended maximum |
| `people` | string[] | Everyone present. An empty or missing list shows "Alone" |
| `rolls` | array[] | Dice rolled this turn, described below |
| `buttons` | array[] or `0` | Defaults to Sheet and Journal. `0` hides them. Or pass `[[label, prompt], ...]` |

### Gauges

| Form | Shows |
| --- | --- |
| `["Health", 5, 8]` | A bar with `5 / 8` |
| `["Level 1", 15, 50, "xp"]` | A bar with `15 / 50 xp` |
| `["Mana"]` | An empty bar marked "Locked" |
| `["Gold", "420"]` | A value with no bar |

Bars are colored by row: red in the first, blue in the second, grey from the third on. A fifth item (`"danger"`, `"accent"` or `"muted"`) overrides the color.

### People

Each entry starts with one letter and a space: `f` for a woman, `m` for a man, `?` for someone the player can't tell, `a` for an animal. For a group, put a count in the name, as in `"f Guards ×2"`.

### Rolls

`[what, result, detail]`. Start the result with `+` for a success or `-` for a failure, which colors the chip. Any other result is shown plain.

### Buttons

A button calls the host's `sendPrompt(prompt)`, which sends that text to the chat as if the player had typed it.

## Layout rules

Text in the Claude phone app can render much larger than the pixel sizes in the code. Every row takes its size from its text and wraps, and nothing that holds text has a fixed height or width. Keep it that way when changing the file.
