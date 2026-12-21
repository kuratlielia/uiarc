<p align="center">
  <a href="https://uiarc.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/banner-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="./.github/assets/banner-light.png">
      <img alt="Arc: React components and blocks with motion built in. Free and open source, install with shadcn." src="./.github/assets/banner-light.png" width="100%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-111111?style=flat-square"></a>
  <a href="https://uiarc.dev/docs/installation"><img alt="shadcn registry: @uiarc-v1" src="https://img.shields.io/badge/shadcn%20registry-%40uiarc--v1-111111?style=flat-square"></a>
  <a href="https://github.com/kuratlielia/uiarc/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/kuratlielia/uiarc/ci.yml?branch=v1&style=flat-square&label=CI"></a>
  <img alt="125 components" src="https://img.shields.io/badge/components-125-7747ff?style=flat-square">
  <img alt="22 blocks" src="https://img.shields.io/badge/blocks-22-7747ff?style=flat-square">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-111111?style=flat-square">
</p>

<p align="center">
  <a href="https://uiarc.dev/docs/introduction"><b>Docs</b></a>
  &nbsp;·&nbsp;
  <a href="https://uiarc.dev/components"><b>Components</b></a>
  &nbsp;·&nbsp;
  <a href="#install"><b>Install</b></a>
  &nbsp;·&nbsp;
  <a href="https://uiarc.dev/docs/ai"><b>AI and MCP</b></a>
  &nbsp;·&nbsp;
  <a href="https://uiarc.dev/pro"><b>Pro</b></a>
</p>

<p align="center">
  <b>v1</b> · frozen, last updated December 21, 2026 · 125 components · 22 blocks<br>
  New work ships on <a href="https://github.com/kuratlielia/uiarc/tree/main"><code>main</code></a>, starting with v2.
</p>

Arc is a library of React components and blocks with motion built in. Every item is plain source you own: CSS modules on a small set of design tokens, [Motion](https://motion.dev) for animation, keyboard support, and a reduced motion path for every animation. Install anything with the shadcn CLI or copy the files by hand. It works in Next.js and Vite, with or without Tailwind. This repository holds the free, open source part: **125 components and 22 blocks**, plus the design and motion tokens they share. Every one of them has a live preview at [uiarc.dev](https://uiarc.dev).

## Showcase

A few favorites, recorded live from [uiarc.dev](https://uiarc.dev). Items marked <sup>Pro</sup> are part of [Arc Pro](https://uiarc.dev/pro) and are not in this repository; everything else installs from here for free.

<table>
<tr>
<td width="50%" valign="top">
<a href="https://uiarc.dev/pro"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/showcase/cover-flow-dark.webp">
<img alt="Cover flow: A depth rail of photos you can throw, with soft grounded shadows and a quiet reflection." src="./.github/assets/showcase/cover-flow-light.webp" width="100%">
</picture></a>
<br><a href="https://uiarc.dev/pro"><b>Cover flow</b></a> <sup><a href="https://uiarc.dev/pro">Pro</a></sup><br>
<sub>A depth rail of photos you can throw, with soft grounded shadows and a quiet reflection.</sub>
</td>
<td width="50%" valign="top">
<a href="https://uiarc.dev/components/donut-chart"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/showcase/donut-chart-dark.webp">
<img alt="Donut chart: Arcs morph between datasets while the total rolls into the center." src="./.github/assets/showcase/donut-chart-light.webp" width="100%">
</picture></a>
<br><a href="https://uiarc.dev/components/donut-chart"><b>Donut chart</b></a><br>
<sub>Arcs morph between datasets while the total rolls into the center.</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://uiarc.dev/components/billing-toggle"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/showcase/billing-toggle-dark.webp">
<img alt="Billing toggle: Monthly and yearly prices roll into each other, savings included." src="./.github/assets/showcase/billing-toggle-light.webp" width="100%">
</picture></a>
<br><a href="https://uiarc.dev/components/billing-toggle"><b>Billing toggle</b></a><br>
<sub>Monthly and yearly prices roll into each other, savings included.</sub>
</td>
<td width="50%" valign="top">
<a href="https://uiarc.dev/pro"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/showcase/orbit-logos-dark.webp">
<img alt="Orbit logos: Integrations orbit your product mark. Filter them by category." src="./.github/assets/showcase/orbit-logos-light.webp" width="100%">
</picture></a>
<br><a href="https://uiarc.dev/pro"><b>Orbit logos</b></a> <sup><a href="https://uiarc.dev/pro">Pro</a></sup><br>
<sub>Integrations orbit your product mark. Filter them by category.</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://uiarc.dev/pro"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/showcase/wallet-stack-dark.webp">
<img alt="Wallet stack: Fan a stack of cards and lift one out to see its activity." src="./.github/assets/showcase/wallet-stack-light.webp" width="100%">
</picture></a>
<br><a href="https://uiarc.dev/pro"><b>Wallet stack</b></a> <sup><a href="https://uiarc.dev/pro">Pro</a></sup><br>
<sub>Fan a stack of cards and lift one out to see its activity.</sub>
</td>
<td width="50%" valign="top">
<a href="https://uiarc.dev/components/line-chart"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/showcase/line-chart-dark.webp">
<img alt="Line chart: Switch the range and the line redraws against the previous period." src="./.github/assets/showcase/line-chart-light.webp" width="100%">
</picture></a>
<br><a href="https://uiarc.dev/components/line-chart"><b>Line chart</b></a><br>
<sub>Switch the range and the line redraws against the previous period.</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://uiarc.dev/components/number-field"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/showcase/number-field-dark.webp">
<img alt="Number field: Bounded steppers that say so when you reach the limit." src="./.github/assets/showcase/number-field-light.webp" width="100%">
</picture></a>
<br><a href="https://uiarc.dev/components/number-field"><b>Number field</b></a><br>
<sub>Bounded steppers that say so when you reach the limit.</sub>
</td>
<td width="50%" valign="top">
<a href="https://uiarc.dev/pro"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/showcase/activity-rings-dark.webp">
<img alt="Activity rings: Daily goals sweep, count up and trace a second lap past 100%." src="./.github/assets/showcase/activity-rings-light.webp" width="100%">
</picture></a>
<br><a href="https://uiarc.dev/pro"><b>Activity rings</b></a> <sup><a href="https://uiarc.dev/pro">Pro</a></sup><br>
<sub>Daily goals sweep, count up and trace a second lap past 100%.</sub>
</td>
</tr>
</table>

## Contents

- [Showcase](#showcase)
- [Install](#install)
  - [Requirements](#requirements)
  - [With the shadcn CLI](#with-the-shadcn-cli)
  - [Copy and paste](#copy-and-paste)
- [Usage](#usage)
- [Theming](#theming)
- [Components](#components)
- [Blocks](#blocks)
- [AI tools](#ai-tools)
- [Troubleshooting](#troubleshooting)
- [How releases work](#how-releases-work)
- [Repository layout](#repository-layout)
- [Arc Pro](#arc-pro)
- [Contributing](#contributing)
- [License](#license)

## Install

> [!NOTE]
> This branch is Arc v1, kept for projects that stay on it. It installs from its own namespace, `@uiarc-v1`, so a v2 release never changes what you get.
> `@uiarc-v1` goes live together with v2. Until then `@uiarc` still serves v1: use the same commands with `@uiarc` and `https://uiarc.dev/r/{name}.json`.

### Requirements

- **React 19** with TypeScript. The source compiles under `strict`, `noUncheckedIndexedAccess` and `verbatimModuleSyntax`, and needs `lib` ES2023 or newer (a few items use `findLast`)
- **Next.js** (App Router) or **Vite**
- **[motion](https://www.npmjs.com/package/motion)** for animation. Some items also use [lucide-react](https://lucide.dev) or a [Radix UI](https://www.radix-ui.com) primitive; the CLI installs whatever an item needs.
- The `@/*` import alias (Next.js and shadcn set it up by default)

No Tailwind is required. Arc styles are CSS modules that read CSS variables.

### With the shadcn CLI

Register the `@uiarc-v1` namespace once in `components.json`:

```json
{
  "registries": {
    "@uiarc-v1": "https://uiarc.dev/r/v1/{name}.json"
  }
}
```

Then add items by name. Local dependencies, such as the components inside a block, come along automatically:

```bash
npx shadcn@latest add @uiarc-v1/button @uiarc-v1/dialog
```

Every item also installs from its full URL, without touching `components.json`:

```bash
npx shadcn@latest add https://uiarc.dev/r/v1/button.json
```

Install the design tokens once per app with `npx shadcn@latest add @uiarc-v1/arc-foundation`, then import them at the root of your app. Components only pull in the motion presets (`arc-motion-tokens`) and never reinstall `foundation.css`, so you can also keep the tokens in your own theme package.

```tsx
// app/layout.tsx (Next.js) or src/main.tsx (Vite)
import "@/components/arc/foundation.css";
```

<details>
<summary><b>Setting up a new project</b></summary>

<br>

**Next.js**

```bash
npx create-next-app@latest my-app
cd my-app
npx shadcn@latest init
```

Accept the default `@/*` import alias.

**Vite**

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npx shadcn@latest init
```

Map `@/*` to `src` in `tsconfig.json` and `vite.config.ts`, as shadcn expects:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  }
}
```

```ts
import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
```

</details>

### Copy and paste

1. Install the shared packages: `npm install motion lucide-react`.
2. Copy `registry/foundation.css`, `registry/motion-tokens.ts` and `lib/motion-tokens.ts` from this repository into the same paths under your `@/` root, and import the CSS once at the root.
3. Copy the item's folder from `registry/components/<id>/` or `registry/blocks/<id>/`, keeping the path. Copied files keep this repository's layout and import each other through `@/`; the CLI install above rewrites that for you. Its `public/r/<id>.json` file lists every file and npm package it needs.

Each page on [uiarc.dev](https://uiarc.dev/components) also has a Manual tab with the exact files.

## Usage

The CLI puts every file in an `arc/` folder under the `components` alias in your `components.json`, for example `components/arc/button/button.tsx`, or `src/components/arc/…` in a `src/` project or monorepo package. Arc files import each other with relative paths, so any alias setup works; move the `arc/` folder as a whole if you want it elsewhere. Use them like any local component:

```tsx
import { Button } from "@/components/arc/button/button";

export default function Page() {
  return <Button>Save changes</Button>;
}
```

The code is yours: edit it, rename it, move it. There is no runtime package to keep in sync.

## Theming

Components read semantic tokens, never raw colors. Change a token in `foundation.css` (`components/arc/foundation.css` after a CLI install) and every component follows, in both themes.

| Token | Used for |
| --- | --- |
| `--background` | The page behind everything |
| `--surface`, `--surface-raised`, `--surface-muted` | Cards and inputs, floating layers, quiet fills |
| `--foreground`, `--text-secondary`, `--text-muted` | Primary, supporting and hint text |
| `--border`, `--border-subtle`, `--border-strong` | Separators and edges |
| `--accent`, `--accent-strong`, `--accent-subtle` | Selection, progress and helpful context |
| `--success`, `--warning`, `--danger` | Status, always paired with a label |
| `--radius-control`, `--radius-panel`, `--radius-surface` | Controls, menus, cards |
| `--font-display`, `--font-body` | Geist for headings, Inter for everything else |

- **Dark mode:** set `data-theme="dark"` on `<html>`. Dark values are tuned separately, not inverted.
- **Accent:** blue by default. Set `data-accent` on `<html>` to `neutral`, `violet`, `green`, `amber`, `orange`, `coral` or `rose`.
- **Motion:** springs and durations live in `lib/motion-tokens.ts` (`components/arc/lib/motion-tokens.ts` after a CLI install). Every animation respects `prefers-reduced-motion`.

More in the [theming docs](https://uiarc.dev/docs/theming) and [motion docs](https://uiarc.dev/docs/motion).

## Components

125 free components, grouped as on the site. Click a name for the live preview and docs.

[Actions](#actions) (20) · [Inputs](#inputs) (40) · [Disclosure](#disclosure) (14) · [Feedback](#feedback) (11) · [Data](#data) (34) · [Text](#text) (5) · [Special](#special) (1)

### Actions

**Buttons**

| Component | Description | Install |
| --- | --- | --- |
| [Button](https://uiarc.dev/components/button?version=1) | A clear, responsive action with quiet secondary states. | `npx shadcn@latest add @uiarc-v1/button` |
| [Action button](https://uiarc.dev/components/action-button?version=1) | A compact button for frequent toolbar actions. | `npx shadcn@latest add @uiarc-v1/action-button` |
| [Split button](https://uiarc.dev/components/split-button?version=1) | A primary action with a menu of nearby alternatives. | `npx shadcn@latest add @uiarc-v1/split-button` |
| [Button group](https://uiarc.dev/components/button-group?version=1) | Related actions joined into one surface with hairline dividers: a hover highlight glides between segments, the pressed one answers in place, and an attached menu can close the row. | `npx shadcn@latest add @uiarc-v1/button-group` |
| [Floating button group](https://uiarc.dev/components/floating-button-group?version=1) | Separate soft buttons in a quiet tray, with one shared highlight that morphs from button to button as you move, and a pressed state that settles in place. | `npx shadcn@latest add @uiarc-v1/floating-button-group` |
| [Expanding button group](https://uiarc.dev/components/expanding-button-group?version=1) | Icon buttons in a compact group: the one you point at or focus grows to reveal its label while its neighbours slide aside, and an action confirms in place. | `npx shadcn@latest add @uiarc-v1/expanding-button-group` |
| [Copy button](https://uiarc.dev/components/copy-button?version=1) | Copy a value with immediate confirmation. | `npx shadcn@latest add @uiarc-v1/copy-button` |
| [Action swap](https://uiarc.dev/components/action-swap?version=1) | Swap an action label while preserving its place and intent. | `npx shadcn@latest add @uiarc-v1/action-swap` |
| [Icon morph](https://uiarc.dev/components/icon-morph?version=1) | Icons that morph between states: menu to close, play to pause, copy to check, and more. | `npx shadcn@latest add @uiarc-v1/icon-morph` |
| [Confirm morph](https://uiarc.dev/components/confirm-morph?version=1) | A destructive button that morphs into an inline confirmation, a spinner, and a result with undo. | `npx shadcn@latest add @uiarc-v1/confirm-morph` |

**Gestures**

| Component | Description | Install |
| --- | --- | --- |
| [Hold to confirm](https://uiarc.dev/components/hold-to-confirm?version=1) | Confirm a destructive action by holding, not tapping. | `npx shadcn@latest add @uiarc-v1/hold-to-confirm` |
| [Swipe actions](https://uiarc.dev/components/swipe-actions?version=1) | Reveal row actions with a swipe, or from the same actions in a menu. | `npx shadcn@latest add @uiarc-v1/swipe-actions` |
| [Reactions](https://uiarc.dev/components/reactions?version=1) | Acknowledge a post in one tap, with counts that roll. | `npx shadcn@latest add @uiarc-v1/reactions` |

**Menus**

| Component | Description | Install |
| --- | --- | --- |
| [Dropdown menu](https://uiarc.dev/components/dropdown-menu?version=1) | A focused list of actions anchored to a trigger. | `npx shadcn@latest add @uiarc-v1/dropdown-menu` |
| [Context menu](https://uiarc.dev/components/context-menu?version=1) | Secondary actions kept close to the selected object. | `npx shadcn@latest add @uiarc-v1/context-menu` |
| [User menu](https://uiarc.dev/components/user-menu?version=1) | Your account, settings, theme, and sign out behind the avatar. Opens as a bottom sheet on phones. | `npx shadcn@latest add @uiarc-v1/user-menu` |

**Theme**

| Component | Description | Install |
| --- | --- | --- |
| [Theme switcher](https://uiarc.dev/components/theme-switch?version=1) | Four smooth ways to move between light and dark appearance. | `npx shadcn@latest add @uiarc-v1/theme-switch` |
| [Eclipse](https://uiarc.dev/components/theme-switch-eclipse?version=1) | The next appearance crosses the page like an eclipse. | `npx shadcn@latest add @uiarc-v1/theme-switch-eclipse` |
| [Split](https://uiarc.dev/components/theme-switch-split?version=1) | The next appearance opens from a slim center seam. | `npx shadcn@latest add @uiarc-v1/theme-switch-split` |
| [Rise](https://uiarc.dev/components/theme-switch-rise?version=1) | The next appearance rises into place. | `npx shadcn@latest add @uiarc-v1/theme-switch-rise` |

### Inputs

**Text fields**

| Component | Description | Install |
| --- | --- | --- |
| [Input](https://uiarc.dev/components/input?version=1) | A single line field with clear labels and useful states. | `npx shadcn@latest add @uiarc-v1/input` |
| [Textarea](https://uiarc.dev/components/textarea?version=1) | A multiline field for notes, descriptions, and longer text. | `npx shadcn@latest add @uiarc-v1/textarea` |
| [Password field](https://uiarc.dev/components/password-field?version=1) | Capture sensitive text with a visible reveal control. | `npx shadcn@latest add @uiarc-v1/password-field` |
| [Password strength](https://uiarc.dev/components/password-strength?version=1) | Show how strong a new password is while it is typed. | `npx shadcn@latest add @uiarc-v1/password-strength` |
| [Search field](https://uiarc.dev/components/search-field?version=1) | A recognizable search entry point with clear affordances. | `npx shadcn@latest add @uiarc-v1/search-field` |
| [Expanding search](https://uiarc.dev/components/expanding-search?version=1) | An icon that morphs into a search field with results beneath it. | `npx shadcn@latest add @uiarc-v1/expanding-search` |
| [Inline edit](https://uiarc.dev/components/inline-edit?version=1) | Rename in place: the text becomes a field without moving. | `npx shadcn@latest add @uiarc-v1/inline-edit` |
| [Form field](https://uiarc.dev/components/form-field?version=1) | Wraps any control with a label, a required or optional marker, a hint and a character count. Errors swap in on a reserved line, so the form never shifts. | `npx shadcn@latest add @uiarc-v1/form-field` |

**Special inputs**

| Component | Description | Install |
| --- | --- | --- |
| [Number field](https://uiarc.dev/components/number-field?version=1) | Enter a bounded number with clear increment controls. | `npx shadcn@latest add @uiarc-v1/number-field` |
| [Money input](https://uiarc.dev/components/money-input?version=1) | A currency field with live grouping, stable width, rolling digits, and minor-unit output. | `npx shadcn@latest add @uiarc-v1/money-input` |
| [Phone input](https://uiarc.dev/components/phone-input?version=1) | A phone field with a country picker, formatting as you type, and E.164 output. | `npx shadcn@latest add @uiarc-v1/phone-input` |
| [Scrub input](https://uiarc.dev/components/scrub-input?version=1) | A Figma-style number field: drag the label to scrub, or type values, units, and arithmetic. | `npx shadcn@latest add @uiarc-v1/scrub-input` |
| [Tag input](https://uiarc.dev/components/tag-input?version=1) | Turn short text values into removable tags. | `npx shadcn@latest add @uiarc-v1/tag-input` |
| [Mention input](https://uiarc.dev/components/mention-input?version=1) | A textarea with @people and #channel mentions that act as single tokens, with suggestions at the caret. | `npx shadcn@latest add @uiarc-v1/mention-input` |
| [Shortcut recorder](https://uiarc.dev/components/shortcut-recorder?version=1) | Record key combinations into key caps, with conflict warnings, Kbd, and a searchable cheatsheet. | `npx shadcn@latest add @uiarc-v1/shortcut-recorder` |

**Selects**

| Component | Description | Install |
| --- | --- | --- |
| [Select](https://uiarc.dev/components/select?version=1) | A compact choice field with a keyboard friendly menu. | `npx shadcn@latest add @uiarc-v1/select` |
| [Combobox](https://uiarc.dev/components/combobox?version=1) | Search and select from a list without leaving the field. | `npx shadcn@latest add @uiarc-v1/combobox` |
| [Multi-select](https://uiarc.dev/components/multi-select?version=1) | Select several values while keeping the field readable. | `npx shadcn@latest add @uiarc-v1/multi-select` |
| [Morph select](https://uiarc.dev/components/morph-select?version=1) | A select whose trigger grows into the list, with a gliding highlight and type-ahead. | `npx shadcn@latest add @uiarc-v1/morph-select` |
| [Chip group](https://uiarc.dev/components/chip-group?version=1) | Filter by a few facets with chips that morph as you pick them. | `npx shadcn@latest add @uiarc-v1/chip-group` |

**Toggles**

| Component | Description | Install |
| --- | --- | --- |
| [Radio cards](https://uiarc.dev/components/radio-cards?version=1) | Selectable option cards with a sliding selection ring, price and description slots, and radio keyboard behavior. | `npx shadcn@latest add @uiarc-v1/radio-cards` |
| [Billing toggle](https://uiarc.dev/components/billing-toggle?version=1) | A monthly and yearly switch with a savings badge and prices that roll to the new amount. | `npx shadcn@latest add @uiarc-v1/billing-toggle` |
| [Checkbox](https://uiarc.dev/components/checkbox?version=1) | A binary choice with a precise, legible state. | `npx shadcn@latest add @uiarc-v1/checkbox` |
| [Radio group](https://uiarc.dev/components/radio-group?version=1) | Choose one option from a visible set. | `npx shadcn@latest add @uiarc-v1/radio-group` |
| [Switch](https://uiarc.dev/components/switch?version=1) | A tactile toggle for settings that take effect immediately. | `npx shadcn@latest add @uiarc-v1/switch` |
| [Segmented control](https://uiarc.dev/components/segmented-control?version=1) | Switch between a small set of related views. | `npx shadcn@latest add @uiarc-v1/segmented-control` |
| [Rating](https://uiarc.dev/components/rating?version=1) | A simple, accessible way to capture a numeric opinion. | `npx shadcn@latest add @uiarc-v1/rating` |
| [Toggle group](https://uiarc.dev/components/toggle-group?version=1) | A row of icon or text toggles, single or multiple: one pressed fill glides between options, or each fades in on its own and neighbours join, as in a formatting toolbar. | `npx shadcn@latest add @uiarc-v1/toggle-group` |

**Sliders**

| Component | Description | Install |
| --- | --- | --- |
| [Slider](https://uiarc.dev/components/slider?version=1) | Pick a value or a range on a track that follows your finger. | `npx shadcn@latest add @uiarc-v1/slider` |
| [Elastic slider](https://uiarc.dev/components/elastic-slider?version=1) | A slider that stretches like rubber past its ends, with a swaying value tag and detents the thumb clicks into. | `npx shadcn@latest add @uiarc-v1/elastic-slider` |
| [Range histogram slider](https://uiarc.dev/components/range-histogram-slider?version=1) | A price range over a live histogram of the data, lighting the bars inside the range and settling on bar edges. | `npx shadcn@latest add @uiarc-v1/range-histogram-slider` |
| [Ruler slider](https://uiarc.dev/components/ruler-slider?version=1) | A tape of ticks that slides under a fixed needle, with momentum, snapping, and a rolling readout. | `npx shadcn@latest add @uiarc-v1/ruler-slider` |

**Pickers**

| Component | Description | Install |
| --- | --- | --- |
| [Calendar](https://uiarc.dev/components/calendar?version=1) | Browse dates in a clear, compact month view. | `npx shadcn@latest add @uiarc-v1/calendar` |
| [Date picker](https://uiarc.dev/components/date-picker?version=1) | Choose a date without losing context. | `npx shadcn@latest add @uiarc-v1/date-picker` |
| [Date range picker](https://uiarc.dev/components/date-range-picker?version=1) | A range picker that grows from its trigger into two months with presets and a stretching range highlight. | `npx shadcn@latest add @uiarc-v1/date-range-picker` |
| [Time picker](https://uiarc.dev/components/time-picker?version=1) | Choose a time with sensible keyboard behavior. | `npx shadcn@latest add @uiarc-v1/time-picker` |
| [Color picker](https://uiarc.dev/components/color-picker?version=1) | A swatch that grows into a picker with format morphing, eyedropper, saved swatches, and contrast readout. | `npx shadcn@latest add @uiarc-v1/color-picker` |

**Editors**

| Component | Description | Install |
| --- | --- | --- |
| [Rich text editor](https://uiarc.dev/components/rich-text-editor?version=1) | A lightweight editor with markdown shortcuts, a floating toolbar, a slash menu, and HTML and markdown output. | `npx shadcn@latest add @uiarc-v1/rich-text-editor` |
| [Signature pad](https://uiarc.dev/components/signature-pad?version=1) | Smooth ink that thins with speed, with undo, replay, and PNG or SVG export. | `npx shadcn@latest add @uiarc-v1/signature-pad` |
| [File dropzone](https://uiarc.dev/components/file-dropzone?version=1) | A generous target for dropping one or more files. | `npx shadcn@latest add @uiarc-v1/file-dropzone` |

### Disclosure

**Navigation**

| Component | Description | Install |
| --- | --- | --- |
| [Tabs](https://uiarc.dev/components/tabs?version=1) | Switch between related content in the same context. | `npx shadcn@latest add @uiarc-v1/tabs` |
| [Breadcrumb](https://uiarc.dev/components/breadcrumb?version=1) | Show where a page sits in a hierarchy. | `npx shadcn@latest add @uiarc-v1/breadcrumb` |
| [Pagination](https://uiarc.dev/components/pagination?version=1) | Move through a long collection with clear bounds. | `npx shadcn@latest add @uiarc-v1/pagination` |

**Expand**

| Component | Description | Install |
| --- | --- | --- |
| [Scroll area](https://uiarc.dev/components/scroll-area?version=1) | A native scroll container with thin overlay scrollbars and edge fades that appear only when content overflows. | `npx shadcn@latest add @uiarc-v1/scroll-area` |
| [Accordion](https://uiarc.dev/components/accordion?version=1) | Progressively reveal supporting information in place. | `npx shadcn@latest add @uiarc-v1/accordion` |
| [Expandable card](https://uiarc.dev/components/expandable-card?version=1) | Give a dense card more room when requested. | `npx shadcn@latest add @uiarc-v1/expandable-card` |
| [Resizable panels](https://uiarc.dev/components/resizable-panels?version=1) | Trade space between panes by dragging the divider between them. | `npx shadcn@latest add @uiarc-v1/resizable-panels` |
| [Expandable text](https://uiarc.dev/components/expandable-text?version=1) | Long text clamped to a few lines with a soft fade that glides open with Read more and closes with Show less, shown only when the text overflows. | `npx shadcn@latest add @uiarc-v1/expandable-text` |

**Overlays**

| Component | Description | Install |
| --- | --- | --- |
| [Dialog](https://uiarc.dev/components/dialog?version=1) | A focused surface for decisions that need attention. | `npx shadcn@latest add @uiarc-v1/dialog` |
| [Drawer](https://uiarc.dev/components/drawer?version=1) | A temporary side surface for focused work. | `npx shadcn@latest add @uiarc-v1/drawer` |
| [Bottom sheet](https://uiarc.dev/components/bottom-sheet?version=1) | A sheet that rests at a peek or full height and follows your finger. | `npx shadcn@latest add @uiarc-v1/bottom-sheet` |
| [Popover](https://uiarc.dev/components/popover?version=1) | A small anchored surface for contextual information. | `npx shadcn@latest add @uiarc-v1/popover` |
| [Hover card](https://uiarc.dev/components/hover-card?version=1) | Preview a person or link on hover or focus without leaving the page. | `npx shadcn@latest add @uiarc-v1/hover-card` |
| [Tooltip](https://uiarc.dev/components/tooltip?version=1) | Short supporting text for unfamiliar controls. | `npx shadcn@latest add @uiarc-v1/tooltip` |

### Feedback

**Messages**

| Component | Description | Install |
| --- | --- | --- |
| [Alert](https://uiarc.dev/components/alert?version=1) | A persistent message that helps people recover or continue. | `npx shadcn@latest add @uiarc-v1/alert` |
| [Toast](https://uiarc.dev/components/toast?version=1) | Brief confirmation for a completed background action. | `npx shadcn@latest add @uiarc-v1/toast` |
| [Toast stack](https://uiarc.dev/components/toast-stack?version=1) | Stack short results at the edge until you reach for them. | `npx shadcn@latest add @uiarc-v1/toast-stack` |
| [Announcement bar](https://uiarc.dev/components/announcement-bar?version=1) | A top banner that rotates messages, counts down, and collapses smoothly when dismissed. | `npx shadcn@latest add @uiarc-v1/announcement-bar` |
| [Cookie consent](https://uiarc.dev/components/cookie-consent?version=1) | A consent bar that morphs into preferences and folds into a reopen button. | `npx shadcn@latest add @uiarc-v1/cookie-consent` |

**Progress**

| Component | Description | Install |
| --- | --- | --- |
| [Progress](https://uiarc.dev/components/progress?version=1) | Show how much of a known task is complete. | `npx shadcn@latest add @uiarc-v1/progress` |
| [Skeleton](https://uiarc.dev/components/skeleton?version=1) | Reserve space while content is still loading. | `npx shadcn@latest add @uiarc-v1/skeleton` |
| [Stepper](https://uiarc.dev/components/stepper?version=1) | Show where a person is in a multi-step flow and what is done. | `npx shadcn@latest add @uiarc-v1/stepper` |
| [Countdown](https://uiarc.dev/components/countdown?version=1) | A launch countdown with rolling digits that morphs into a live state at zero. | `npx shadcn@latest add @uiarc-v1/countdown` |
| [Usage meter](https://uiarc.dev/components/usage-meter?version=1) | Show what fills an allowance and how close it is to the limit. | `npx shadcn@latest add @uiarc-v1/usage-meter` |
| [Onboarding checklist](https://uiarc.dev/components/onboarding-checklist?version=1) | Guide a new workspace through setup, one step at a time. | `npx shadcn@latest add @uiarc-v1/onboarding-checklist` |

### Data

**Avatars**

| Component | Description | Install |
| --- | --- | --- |
| [Avatar](https://uiarc.dev/components/avatar?version=1) | A compact identity marker for people and accounts. | `npx shadcn@latest add @uiarc-v1/avatar` |
| [Avatar group](https://uiarc.dev/components/avatar-group?version=1) | Show a team or set of contributors in a small space. | `npx shadcn@latest add @uiarc-v1/avatar-group` |
| [Badge](https://uiarc.dev/components/badge?version=1) | A small label for status, category, or metadata. | `npx shadcn@latest add @uiarc-v1/badge` |
| [Kbd](https://uiarc.dev/components/kbd?version=1) | Keyboard keys and shortcuts drawn as crisp key caps, \u2318 or Ctrl by platform, that press down in sync when the shortcut is used. | `npx shadcn@latest add @uiarc-v1/kbd` |
| [Status dot](https://uiarc.dev/components/status-dot?version=1) | A small status mark for online, busy, away, degraded or offline, each with its own shape, a calm pulse while live and a label that morphs without a width jump. | `npx shadcn@latest add @uiarc-v1/status-dot` |

**Cards**

| Component | Description | Install |
| --- | --- | --- |
| [Card](https://uiarc.dev/components/card?version=1) | A contained group of related content and actions. | `npx shadcn@latest add @uiarc-v1/card` |
| [Metric card](https://uiarc.dev/components/metric-card?version=1) | A compact summary for a number that needs context. | `npx shadcn@latest add @uiarc-v1/metric-card` |
| [Empty state](https://uiarc.dev/components/empty-state?version=1) | A useful next step when there is nothing to show yet. | `npx shadcn@latest add @uiarc-v1/empty-state` |

**Charts**

| Component | Description | Install |
| --- | --- | --- |
| [Line chart](https://uiarc.dev/components/line-chart?version=1) | A multi-series line chart with a gliding crosshair, legend toggles, and paths that morph between ranges. | `npx shadcn@latest add @uiarc-v1/line-chart` |
| [Bar chart](https://uiarc.dev/components/bar-chart?version=1) | Compare one measure across days and scrub any bar for its value. | `npx shadcn@latest add @uiarc-v1/bar-chart` |
| [Donut chart](https://uiarc.dev/components/donut-chart?version=1) | A donut whose arcs morph between datasets, with the active value rolling into the center. | `npx shadcn@latest add @uiarc-v1/donut-chart` |
| [Streamgraph](https://uiarc.dev/components/streamgraph?version=1) | Layered streams on a wiggle baseline that morph between ranges, with a layer you can isolate and read week by week. | `npx shadcn@latest add @uiarc-v1/streamgraph` |
| [Brush chart](https://uiarc.dev/components/brush-chart?version=1) | A dense time series with an overview strip: drag a window to zoom, resize it by its handles, and read events in place. | `npx shadcn@latest add @uiarc-v1/brush-chart` |
| [Waffle chart](https://uiarc.dev/components/waffle-chart?version=1) | A ten by ten unit chart where every cell is one percent, and cells fly to their new group when the data changes. | `npx shadcn@latest add @uiarc-v1/waffle-chart` |
| [Slope chart](https://uiarc.dev/components/slope-chart?version=1) | Before and after on two axes: lines draw in, rank moves sit beside each value, and switching datasets slides every line to its new slope. | `npx shadcn@latest add @uiarc-v1/slope-chart` |
| [Sparkline](https://uiarc.dev/components/sparkline?version=1) | Show a compact trend beside a value. | `npx shadcn@latest add @uiarc-v1/sparkline` |
| [Gauge](https://uiarc.dev/components/gauge?version=1) | Show a value against a known range. | `npx shadcn@latest add @uiarc-v1/gauge` |
| [Activity heatmap](https://uiarc.dev/components/activity-heatmap?version=1) | See a year of activity at a glance, one square per day. | `npx shadcn@latest add @uiarc-v1/activity-heatmap` |
| [Animated counter](https://uiarc.dev/components/animated-counter?version=1) | Give changing totals a clear sense of movement. | `npx shadcn@latest add @uiarc-v1/animated-counter` |
| [Ridgeline](https://uiarc.dev/components/ridgeline?version=1) | Overlapping distributions, one ridge per group: hover to lift a ridge and read its quartiles, switch datasets and every curve morphs. | `npx shadcn@latest add @uiarc-v1/ridgeline` |
| [Treemap](https://uiarc.dev/components/treemap?version=1) | A squarified treemap: click to drill and the tiles grow to fill the view, with a breadcrumb back and metrics that morph every tile. | `npx shadcn@latest add @uiarc-v1/treemap` |

**Tables**

| Component | Description | Install |
| --- | --- | --- |
| [Sortable data table](https://uiarc.dev/components/sortable-data-table?version=1) | Compare structured records with sortable columns. | `npx shadcn@latest add @uiarc-v1/sortable-data-table` |
| [Tree table](https://uiarc.dev/components/tree-table?version=1) | A table with nested rows, tri-state selection, hierarchy-preserving sort, and lazy-loaded children. | `npx shadcn@latest add @uiarc-v1/tree-table` |
| [Tree view](https://uiarc.dev/components/tree-view?version=1) | Navigate nested folders and structured content. | `npx shadcn@latest add @uiarc-v1/tree-view` |
| [Reorderable list](https://uiarc.dev/components/reorderable-list?version=1) | Organize items with direct drag and drop. | `npx shadcn@latest add @uiarc-v1/reorderable-list` |
| [Filter toolbar](https://uiarc.dev/components/filter-toolbar?version=1) | Keep collection filters close and easy to reset. | `npx shadcn@latest add @uiarc-v1/filter-toolbar` |
| [Code block](https://uiarc.dev/components/code-block?version=1) | Present code with legible hierarchy and copy access. | `npx shadcn@latest add @uiarc-v1/code-block` |
| [JSON viewer](https://uiarc.dev/components/json-viewer?version=1) | A collapsible JSON tree with search, paging for long arrays, and copy value or path. | `npx shadcn@latest add @uiarc-v1/json-viewer` |

**Activity**

| Component | Description | Install |
| --- | --- | --- |
| [Timeline](https://uiarc.dev/components/timeline?version=1) | Follow what happened, newest first, grouped by day. | `npx shadcn@latest add @uiarc-v1/timeline` |
| [Comment thread](https://uiarc.dev/components/comment-thread?version=1) | Threaded comments with replies, reactions, mentions, inline edit, and resolve. | `npx shadcn@latest add @uiarc-v1/comment-thread` |
| [Chat thread](https://uiarc.dev/components/chat-thread?version=1) | A chat thread with grouped messages, reactions, read receipts, typing, and a composer with attachments. | `npx shadcn@latest add @uiarc-v1/chat-thread` |

**Media**

| Component | Description | Install |
| --- | --- | --- |
| [Image compare](https://uiarc.dev/components/image-compare?version=1) | Drag a divider across two images to see what changed. | `npx shadcn@latest add @uiarc-v1/image-compare` |
| [Carousel](https://uiarc.dev/components/carousel?version=1) | Browse a row of slides by dragging, flicking, or arrowing through them. | `npx shadcn@latest add @uiarc-v1/carousel` |
| [Card stack](https://uiarc.dev/components/card-stack?version=1) | Review a deck one card at a time, with a throw and an undo. | `npx shadcn@latest add @uiarc-v1/card-stack` |

### Text

**Text effects**

| Component | Description | Install |
| --- | --- | --- |
| [Text reveal](https://uiarc.dev/components/text-reveal?version=1) | Reveal a short piece of content with restrained motion. | `npx shadcn@latest add @uiarc-v1/text-reveal` |
| [In-view title](https://uiarc.dev/components/in-view-title?version=1) | Bring a section title in as it scrolls into view. | `npx shadcn@latest add @uiarc-v1/in-view-title` |
| [Text morph](https://uiarc.dev/components/text-morph?version=1) | Morph a label into its next state, letter by letter. | `npx shadcn@latest add @uiarc-v1/text-morph` |
| [Text shimmer](https://uiarc.dev/components/text-shimmer?version=1) | Show ongoing work with a calm light across the words. | `npx shadcn@latest add @uiarc-v1/text-shimmer` |
| [Wave text](https://uiarc.dev/components/wave-text?version=1) | Letters ride a springy travelling wave on hover or in view, with wave, bounce, and scatter variants. | `npx shadcn@latest add @uiarc-v1/wave-text` |

### Special

**Type**

| Component | Description | Install |
| --- | --- | --- |
| [Slot text](https://uiarc.dev/components/slot-text?version=1) | Text and numbers that spin into their new value on staggered slot machine reels. | `npx shadcn@latest add @uiarc-v1/slot-text` |

## Blocks

22 free blocks: complete sections and screens built from Arc components.

### App shell

| Block | Description | Install |
| --- | --- | --- |
| [Page header](https://uiarc.dev/components/blocks/page-header?version=1) | A project page header that folds into a compact bar as you scroll, with tabs whose counts roll. | `npx shadcn@latest add @uiarc-v1/page-header` |
| [Command palette](https://uiarc.dev/components/blocks/command-palette?version=1) | A complete keyboard driven action surface with search, grouped results, and shortcuts. | `npx shadcn@latest add @uiarc-v1/command-palette` |
| [Notification center](https://uiarc.dev/components/blocks/notification-center?version=1) | A home for updates with read state, grouped information, and animated disclosure. | `npx shadcn@latest add @uiarc-v1/notification-center` |
| [Empty states](https://uiarc.dev/components/blocks/empty-states?version=1) | Four empty states in one illustration whose shapes morph between scenes as you switch tabs. | `npx shadcn@latest add @uiarc-v1/empty-states` |

### Auth

| Block | Description | Install |
| --- | --- | --- |
| [Sign up form](https://uiarc.dev/components/blocks/signup-form?version=1) | An account creation flow with field validation, password strength, and a clear completion state. | `npx shadcn@latest add @uiarc-v1/signup-form` |
| [Sign in](https://uiarc.dev/components/blocks/sign-in?version=1) | A sign in card that morphs from email to a six digit code to your account. | `npx shadcn@latest add @uiarc-v1/sign-in` |
| [Centered login](https://uiarc.dev/components/blocks/login-centered?version=1) | A passkey-first login card on a quiet ring backdrop that morphs through email and code. | `npx shadcn@latest add @uiarc-v1/login-centered` |
| [OTP input](https://uiarc.dev/components/blocks/otp-input?version=1) | A six digit verification flow with paste support and keyboard navigation. | `npx shadcn@latest add @uiarc-v1/otp-input` |

### Pricing

| Block | Description | Install |
| --- | --- | --- |
| [Plan comparison](https://uiarc.dev/components/blocks/plan-comparison?version=1) | Compare meaningful differences between plans and billing periods. | `npx shadcn@latest add @uiarc-v1/plan-comparison` |

### Media

| Block | Description | Install |
| --- | --- | --- |
| [File upload](https://uiarc.dev/components/blocks/file-upload?version=1) | A complete file selection flow with constraints, progress, and error feedback. | `npx shadcn@latest add @uiarc-v1/file-upload` |

### Heroes

| Block | Description | Install |
| --- | --- | --- |
| [Hero section](https://uiarc.dev/components/blocks/hero-section?version=1) | Three full screen SaaS heroes: a live dashboard rising from the bottom edge over a drifting mesh, a workflow graph that routes sample events node by node, and editorial type over a mesh gradient. | `npx shadcn@latest add @uiarc-v1/hero-section` |

### Features

| Block | Description | Install |
| --- | --- | --- |
| [Comparison table](https://uiarc.dev/components/blocks/comparison-table?version=1) | An us versus them table with a sticky header, a highlighted column, and a stacked phone view. | `npx shadcn@latest add @uiarc-v1/comparison-table` |

### Social proof

| Block | Description | Install |
| --- | --- | --- |
| [Logo marquee](https://uiarc.dev/components/blocks/logo-marquee?version=1) | A quiet, continuously moving row of brand marks with a pause control. | `npx shadcn@latest add @uiarc-v1/logo-marquee` |
| [Stats band](https://uiarc.dev/components/blocks/stats-band?version=1) | Headline numbers that count up in view, each with a tiny visual that proves it and a context line on hover, plain or in a hairline grid. | `npx shadcn@latest add @uiarc-v1/stats-band` |

### Content

| Block | Description | Install |
| --- | --- | --- |
| [Changelog feed](https://uiarc.dev/components/blocks/changelog-feed?version=1) | Release notes you can filter, open in place, and scroll through month by month. | `npx shadcn@latest add @uiarc-v1/changelog-feed` |
| [FAQ section](https://uiarc.dev/components/blocks/faq-section?version=1) | FAQs as an accordion, a topic rail, or a searchable list that highlights matches. | `npx shadcn@latest add @uiarc-v1/faq-section` |
| [Contact section](https://uiarc.dev/components/blocks/contact-section?version=1) | A validated contact form that morphs into a confirmation, support channels, and office cards with local times. | `npx shadcn@latest add @uiarc-v1/contact-section` |
| [Blog grid](https://uiarc.dev/components/blocks/blog-grid?version=1) | A blog index with a featured post, category filter, post cards, pagination and an in-place reader. | `npx shadcn@latest add @uiarc-v1/blog-grid` |

### Headers and footers

| Block | Description | Install |
| --- | --- | --- |
| [Site header](https://uiarc.dev/components/blocks/site-header?version=1) | A sticky website header that turns solid on scroll, with a gliding active link, mega menu panels, and a mobile sheet. | `npx shadcn@latest add @uiarc-v1/site-header` |
| [Site footer](https://uiarc.dev/components/blocks/site-footer?version=1) | A website footer with link columns and newsletter, a minimal layout, and a large fading Arc mark. | `npx shadcn@latest add @uiarc-v1/site-footer` |
| [CTA section](https://uiarc.dev/components/blocks/cta-section?version=1) | A call to action as a centered closing section, a split beside a setup card that completes itself, or a dismissible banner. | `npx shadcn@latest add @uiarc-v1/cta-section` |
| [Newsletter signup](https://uiarc.dev/components/blocks/newsletter-signup?version=1) | An email signup framed by a stack of past issues; subscribing drops the next issue, addressed to you, onto the front. | `npx shadcn@latest add @uiarc-v1/newsletter-signup` |

## AI tools

Arc is built to be used from AI coding tools.

- **MCP server:** `https://uiarc.dev/api/mcp` (Streamable HTTP, no key needed for free items). Search, read docs and fetch source from Claude Code, Cursor, VS Code or Codex.

  ```bash
  claude mcp add --transport http arc https://uiarc.dev/api/mcp
  ```

- **llms.txt:** [`https://uiarc.dev/llms.txt`](https://uiarc.dev/llms.txt) for an index, [`llms-full.txt`](https://uiarc.dev/llms-full.txt) for everything in one file.
- **Markdown docs:** every page has a Markdown version at `/components/<id>/markdown`.

Setup for each client is in the [AI and MCP docs](https://uiarc.dev/docs/ai).

## Troubleshooting

<details>
<summary><b>Cannot find module <code>@/registry/...</code></b></summary>

<br>

Arc files import each other through the `@/*` alias. Map it to your project root in `tsconfig.json` (and in `vite.config.ts` for Vite). See [Setting up a new project](#with-the-shadcn-cli).

</details>

<details>
<summary><b>Components render without styles or colors</b></summary>

<br>

Import the tokens once at the root: `import "@/registry/foundation.css";`. If the file is missing, run `npx shadcn@latest add @uiarc-v1/arc-foundation`.

</details>

<details>
<summary><b>The CLI says <code>@uiarc-v1</code> is an unknown registry</b></summary>

<br>

Add the `registries` entry to `components.json` (see [With the shadcn CLI](#with-the-shadcn-cli)), or install from the full URL: `npx shadcn@latest add https://uiarc.dev/r/v1/<id>.json`.

</details>

<details>
<summary><b>Dark mode does not switch</b></summary>

<br>

Arc follows the `data-theme` attribute on `<html>`, not the `dark` class. Set `data-theme="dark"` before the page paints to avoid a flash of the light theme.

</details>

<details>
<summary><b>Links and images: using next/link, next/image or your own components</b></summary>

<br>

Components render a plain `<a>` and `<img>`, so they work in Vite, Remix, Astro or plain React. To route them through Next.js, or through your own `Link` (for example a locale-aware one), wrap the app once with `ArcProvider`. It installs with the components that use it.

```tsx
"use client";
import Image from "next/image";
import Link from "next/link";
import { ArcProvider } from "@/components/arc/lib/arc-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return <ArcProvider link={Link} image={Image}>{children}</ArcProvider>;
}
```

`link` receives `href` plus anchor attributes, and `image` receives `src`, `alt`, `width` and `height` or `fill`, `sizes` and `priority`, the same props next/image takes.

A few blocks are Next.js page examples and still import `next/image` or `next/link` directly: [`changelog-feed`](https://uiarc.dev/components/blocks/changelog-feed?version=1), [`site-header`](https://uiarc.dev/components/blocks/site-header?version=1), [`newsletter-signup`](https://uiarc.dev/components/blocks/newsletter-signup?version=1). In another framework, replace `Image` with `<img>` (or `ArcImage` from `arc-provider`) and `Link` with `<a>`.

</details>

<details>
<summary><b>Animations do not play</b></summary>

<br>

Arc honors the reduced motion setting of your operating system and swaps movement for simple fades. Turn it off to see the full motion, and make sure `motion` is installed.

</details>

<details>
<summary><b>The CLI asks to overwrite <code>foundation.css</code></b></summary>

<br>

Only `arc-foundation` writes `foundation.css`; components and blocks depend on `arc-motion-tokens` instead. If you re-run `add @uiarc-v1/arc-foundation` after customizing your tokens, answer no to keep your file, or keep your overrides in a separate stylesheet loaded after it.

</details>

## How releases work

v1 is frozen: no new components or blocks land on this branch. The [changelog](./CHANGELOG.md) lists everything v1 shipped. New items and v2 are on [`main`](https://github.com/kuratlielia/uiarc/tree/main).

## Repository layout

```text
registry/foundation.css      design tokens, light and dark themes
registry/motion-tokens.ts    motion presets
lib/motion-tokens.ts         motion presets, shared path
lib/                         small shared helpers
registry/components/<id>/    components
registry/blocks/<id>/        blocks
registry.json                shadcn registry index
public/r/<id>.json           prebuilt registry items, one per component or block
```

## Arc Pro

[Arc Pro](https://uiarc.dev/pro) adds 279 more components and blocks on top of this library: galleries like the Cover flow above, wallet and finance surfaces, richer charts, and complete product screens. They follow the same rules as everything here: plain source you own, both themes, keyboard support and a reduced motion path.

- Source for every Pro component and block, installed with the same shadcn CLI through a personal token, or through the MCP server
- Every new Pro release, plus fixes and updates to the pieces you already have
- Yearly, or one payment for lifetime access. See [pricing](https://uiarc.dev/pricing)

Everything in this repository stays free and MIT licensed.

## Contributing

Bug reports, fixes and component ideas are welcome. Read [CONTRIBUTING.md](./CONTRIBUTING.md) first, and please follow the [code of conduct](./CODE_OF_CONDUCT.md). To report a security issue, see [SECURITY.md](./SECURITY.md).

## License

[MIT](./LICENSE) © 2026 Elia Kuratli
