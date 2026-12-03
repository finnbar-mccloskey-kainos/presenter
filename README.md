# Presenter

A slide deck framework built with [Astro](https://astro.build). Slides are Astro components, so each deck is ordinary code with reusable templates. A single site can hold several presentations.

## Features

- **Multiple presentations.** Each subfolder of `src/slides/` becomes its own presentation at `/<folder-name>`.
- **Presentation picker.** The home page (`/`) lists every presentation with its slide count.
- **Keyboard navigation.** Use the <kbd>→</kbd> and <kbd>←</kbd> arrow keys to move between slides. Navigation wraps around at either end.
- **Slide permalinks.** The URL updates as you navigate (for example `/example#slide-3`), so you can share or reload a link to a specific slide. Slide numbers start at 1.
- **Slide progress.** A thin Kainos-blue bar along the bottom of the screen shows the current slide's position in the deck. It is hidden when printing or viewing without JavaScript.
- **Automatic agenda.** The `Agenda` template links to slides that export a `sectionTitle` in the current presentation.
- **JavaScript-free viewing.** With JavaScript disabled, slides appear in a scrollable list separated by small gaps, and agenda links and permalinks jump to their slides.
- **Reusable templates.** The title, agenda, content, layout and code slide templates use the Kainos brand colours.

## Project structure

```text
/
├── public/                  # Static assets (favicon, logos)
├── src/
│   ├── layouts/
│   │   └── Layout.astro     # HTML shell, global typography and brand colour variables
│   ├── lib/
│   │   └── presentations.ts # Discovers presentations and slides under src/slides/
│   ├── pages/
│   │   ├── index.astro          # Presentation picker
│   │   └── [presentation].astro # Renders one presentation per slides subfolder
│   ├── slides/
│   │   └── example/         # One folder per presentation
│   │       ├── 01-title.astro
│   │       ├── 02-agenda.astro
│   │       └── ...
│   └── templates/           # Reusable slide building blocks
└── package.json
```

## Creating a presentation

1. Create a folder under `src/slides/`, such as `src/slides/my-talk/`. The folder name is used as the URL (`/my-talk`). It is also turned into the display title by replacing hyphens and underscores with spaces and capitalising each word ("My Talk").
2. Add one `.astro` file per slide, either directly in the deck or in nested section folders.
   Files and folders are sorted alphabetically together at each level. Each folder's contents
   are shown in that same order before moving to the next sibling, with no fixed nesting limit.
   Prefix files and folders with numbers to control their order; numbering can restart inside
   each folder. For example, this deck plays from top to bottom:

```text
my-talk/
├── 01-title.astro
├── 02-section/
│   ├── 01-introduction.astro
│   ├── 02-details.astro
│   └── 03-subsection/
│       └── 01-example.astro
└── 03-questions.astro
```

   Only `.astro` files become slides. Nested folders remain part of the same deck, not separate
   presentations. Slide numbers and permalinks stay sequential across the whole deck.
3. To list a slide in the agenda, export a `sectionTitle`:

```astro
---
import Overlay from "../../templates/Overlay.astro";
import Content from "../../templates/Content.astro";

export const sectionTitle = "Introduction";
---
<Overlay speaker="Your Name" logo>
    <Content>
        <h2>{sectionTitle}</h2>
        <p>Slide content goes here.</p>
    </Content>
</Overlay>
```

4. Optionally export a positive numeric `aspectRatio`, such as `export const aspectRatio = 4 / 3;`.
   It applies to that slide and subsequent slides until another slide overrides it. The default is
   `16 / 9`.

Slides use a 1920 CSS pixel wide design canvas, with the height determined by the aspect ratio and
`1rem` equal to 25 CSS pixels. Text and spacing therefore scale with the slide width, including on
narrower slide ratios. The whole canvas scales uniformly to fit the screen without cropping;
screens with a different ratio show black bars. Images remain limited by their source resolution.
The `Grid` template's mobile breakpoint is based on the slide ratio, not the screen width.

Printing uses a separate page size for each slide. Mixed page sizes require browser support for
named CSS pages and may depend on print settings; browsers without that support fall back to 16:9
pages.

## Templates

| Template    | Purpose | Usage |
| :---------- | :------ | :---- |
| `Title`     | Full-screen title slide with a gradient background and logo. | Default slot for the title, `subtitle` named slot for the subtitle. |
| `Agenda`    | Lists the `sectionTitle` of each slide in the current presentation. | `<Agenda />` |
| `Overlay`   | Adds a speaker name and optional logo on top of slide content. | Props: `speaker` (required), `logo`, `inverted` (white text and alternate logo for dark backgrounds). |
| `Content`   | White, centred content area. | Default slot. |
| `Row`       | Lays out its children horizontally and wraps them when space runs out. | Default slot. |
| `CodeBlock` | Code block with syntax highlighting (wraps Astro's `<Code />`). | Accepts the same props as `<Code />`, such as `code` and `lang`. |
| `Reveal`    | Reveals its children during keyboard navigation. | Default slot; optional `group` and `order` props. |

`Reveal` elements normally appear in their render order. Give them the same `group`
to reveal them together. To set the sequence explicitly, give **every** `Reveal` on
the slide a non-negative integer `order`: lower numbers appear first and equal
numbers appear together. Reveals in the same group must have the same order.
The left arrow hides steps in reverse order. All reveals remain visible when printing
or viewing without JavaScript.

Use `<Reveal auto>` to play a reveal automatically on slide entry. Auto reveals
replay when returning to the slide and are skipped by keyboard navigation in both
directions, so you can advance without waiting for them to finish.

```astro
<Reveal order={2}>Appears second</Reveal>
<Reveal order={1} group="first">Appears first</Reveal>
<Reveal order={1} group="first">Appears at the same time</Reveal>
```

## Commands

You need Node.js `>=22.23.4`. Run these commands from the project root:

| Command           | Action                                        |
| :---------------- | :-------------------------------------------- |
| `npm install`     | Install dependencies                          |
| `npm run dev`     | Start the dev server at `localhost:4321`      |
| `npm run build`   | Build the static site into `./dist/`          |
| `npm run preview` | Preview the production build locally          |
