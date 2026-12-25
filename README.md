# SpaceJourney

**An interactive cartoon space story, told in live 3D as you scroll.**

Pip whispers "Hello?" into a telescope and a tiny voice answers. A toy rocket sets off to find it, past an eclipse, a falling star, three talking worlds and a hungry black hole.

![The black hole pulls at the rocket](public/img/hole.webp)

|                                             |                                        |                                    |
| ------------------------------------------- | -------------------------------------- | ---------------------------------- |
| ![The eclipse](public/img/eclipse.webp)     | ![The rocks](public/img/rocks.webp)    | ![The tide](public/img/sea.webp)   |
| ![The three worlds](public/img/worlds.webp) | ![Ember falling](public/img/fall.webp) | ![Back home](public/img/home.webp) |

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Making changes](#making-changes)
- [Accessibility and fallbacks](#accessibility-and-fallbacks)
- [Deployment](#deployment)
- [Licence](#licence)

## Features

- **17 connected scenes in 10 chapters**, joined by one continuous rocket flight.
- **Live 3D without models.** Every scene is drawn in real time by a WebGL 2 shader.
- **Characters that react.** Tap the moon, the whale, the rocks and others, or drag the three worlds to spin them.
- **Sound made in the browser.** Wind, waves and bells are generated with Web Audio, with no audio files.
- **"What is this?" cards** that explain the real astronomy behind each scene.
- **Layouts for phones, tablets and desktops**, with separate camera and rocket paths for tall screens.
- **Adaptive quality.** Drawing resolution drops on slower devices to keep the movement smooth.

## Tech stack

| Area       | Tools                                                                         |
| ---------- | ----------------------------------------------------------------------------- |
| Interface  | [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org)   |
| Styling    | [Tailwind CSS 4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com) |
| Animation  | [GSAP](https://gsap.com) with ScrollTrigger and ScrollToPlugin                |
| 3D         | WebGL 2 and GLSL, using ray marching                                          |
| Sound      | Web Audio API                                                                 |
| Build      | [Vite 8](https://vite.dev)                                                    |
| Code style | [Oxlint](https://oxc.rs), [Prettier](https://prettier.io)                     |

## Getting started

You need [Node.js](https://nodejs.org) 20.19 or later in the 20 series, or 22.12 or later.

From the project folder:

```bash
npm install
npm run dev
```

Then open <http://localhost:5173>.

## Scripts

| Command           | What it does                                      |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Starts the development server with live reloading |
| `npm run build`   | Checks the types and builds the site into `dist/` |
| `npm run preview` | Serves the built site locally                     |
| `npm run lint`    | Checks the code for mistakes                      |
| `npm run format`  | Formats everything in `src/`                      |

The project has no automated tests yet.

## Project structure

```text
public/img/          Still pictures, used when live 3D is not available
src/
├── animations/      GSAP setup, shared movements and every page timing
├── audio/           Instruments, reactions and the mixer
├── components/
│   ├── cards/       Fact card and world card
│   ├── navigation/  Header, chapter menu and chapter dots
│   ├── story/       Captions, buttons and pictures
│   ├── transitions/ Loading screen and circle wipe
│   └── ui/          shadcn/ui parts
├── engine/          Scrolling, captions, rocket, taps and visits
│   ├── render/      WebGL renderer and shared shader code
│   └── tools/       Maths, camera and reaction helpers
├── hooks/           React access to the engine
├── lib/             Class name helper
└── places/          One folder for each scene
```

Each folder in `src/places/` describes one scene:

| File          | What it holds                                            |
| ------------- | -------------------------------------------------------- |
| `index.ts`    | Length, drawing settings and the join to the next scene  |
| `story.ts`    | Title, lines, button and fact                            |
| `rocket.ts`   | The rocket's path, for wide and tall screens             |
| `camera.ts`   | Camera moves, and the values sent to the shader          |
| `sound.ts`    | The scene's sounds                                       |
| `friends.ts`  | Characters you can tap, where there are any              |
| `shader.glsl` | How the scene is drawn. `home` and `away` reuse the hill |

A few scenes have an extra file, such as `worlds/worlds.ts` for what the three worlds say.

## How it works

The scroll position becomes one smoothed number, and that number decides everything on the screen.

```mermaid
flowchart TD
  A[Scroll] --> B["travel.ts<br>smooths it with GSAP"]
  B --> C["journey.ts<br>runs on every frame"]
  C --> D["captions.ts<br>story text"]
  C --> E["stage.ts<br>camera and 3D"]
  C --> F["rocket.ts<br>flight path"]
  C --> G["soundtrack.ts<br>sound"]
  C --> H["store.ts<br>updates React"]
```

- **The engine** moves the camera, rocket and captions directly, so React does not render on every frame.
- **React** draws the interface. Components read from the store with `useJourneyState` and render only when their value changes.
- **Scenes are data.** The page length, the chapter menu and the rocket's flight are all worked out from the list in `src/places/index.ts`.

## Making changes

| To change                         | Edit                                                        |
| --------------------------------- | ----------------------------------------------------------- |
| Story text or a fact              | `story.ts` in that scene's folder                           |
| How long a scene lasts            | `length` in its `index.ts`, counted in screens of scrolling |
| The order of the scenes           | `src/places/index.ts`. Keep `hill` first and `home` last    |
| How soft or quick the movement is | `src/animations/settings.ts`                                |
| Colours and font                  | `src/index.css`                                             |
| The name in the header            | `src/components/navigation/site-header.tsx`                 |

If a `story.ts` has `breaks`, keep one number for each line.

**To add a scene:**

1. Copy a folder in `src/places/` and give it a new `id` and export name.
2. Add it to the list in `src/places/index.ts`.
3. Add its still pictures to `public/img/`: `<id>.webp` for wide screens and `m_<id>.webp` for tall ones.

The still pictures do not update by themselves when you change a scene.

## Accessibility and fallbacks

- **Reduced motion:** visitors who ask their device for less movement get a still picture book with the same story.
- **No WebGL 2:** still pictures replace the live 3D and follow the scroll.
- **Keyboard:** chapters, characters and cards are links or buttons, and <kbd>Esc</kbd> closes a card.
- **Sound** is off until the visitor turns it on.

## Deployment

```bash
npm run build
```

Upload the contents of `dist/` to any static host. The build uses relative paths, so it also works in a subfolder. No server or environment variables are needed.

## Licence

No licence has been chosen yet, so all rights are reserved.
