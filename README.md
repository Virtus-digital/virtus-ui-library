# Virtus UI

Virtus UI is the shared React component library for Virtus apps.

If you know [shadcn/ui](https://ui.shadcn.com), you already know most of it.
The components are built the same way: Radix primitives, Tailwind CSS 4 and
`class-variance-authority` variants, with the same theme token names
(`primary`, `secondary`, `muted`, `destructive` and so on). The difference is
that shadcn/ui copies component source into your app, while Virtus UI ships
them as one npm package with the Virtus theme, so every app stays in sync.

## Install

Requires React 19 and Tailwind CSS 4.

```sh
pnpm add @virtusdigital/ui
```

Import the theme in your Tailwind entry stylesheet:

```css
@import "tailwindcss";
@import "@virtusdigital/ui/theme.css";
```

Use a component:

```tsx
import { Button } from "@virtusdigital/ui/components/button";

<Button variant="outline" size="sm">View orders</Button>
```

Add the `dark` or `light` class to `<html>` (or any section) to switch themes.

## Components

Alert, Button, Card, Field, Input, Input Group, Label. Each one is imported
from `@virtusdigital/ui/components/<name>`, for example
`@virtusdigital/ui/components/input-group`.

Props and variants mostly match shadcn/ui, so its docs are a good reference.
A few additions exist, such as `loading` on Button. Run Storybook to see the
Virtus versions:

```sh
pnpm install
pnpm storybook
```

## Local setup

To use your local checkout instead of the published package, clone
`virtus-ui` next to your app and build it:

```text
workspace/
├── virtus-ui/
└── Virtus-ERP/
```

```sh
cd virtus-ui && pnpm install && pnpm build
```

Then point your app at it:

```sh
pnpm add file:../virtus-ui
```

Admin already does this in `apps/admin-web/package.json`, so in `Virtus-ERP`
just run `pnpm install`.

After changing the library, rebuild it and refresh the app's copy:

```sh
(cd ../virtus-ui && pnpm build)
pnpm --filter @virtus/admin-web update @virtusdigital/ui
```
