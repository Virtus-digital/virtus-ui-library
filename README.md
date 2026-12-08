# Virtus UI

Shared React 19 components and Tailwind CSS 4 design tokens for Virtus. Use
Node 26 and pnpm 10 to build the library locally, matching the ERP workspace.

```sh
pnpm install
pnpm build
pnpm typecheck
```

Import the theme in the app's Tailwind entry stylesheet.

```css
@import "tailwindcss";
@import "@virtus/ui/theme.css";
```

The app selects the palette. Add `.dark` or `.light` to select a palette for the document or a section. To
follow the system preference, apply `virtus-dark-theme` inside the app’s
`prefers-color-scheme: dark` media query. Override the semantic CSS variables
in the app stylesheet to customize branding.

```tsx
import { Button } from '@virtus/ui/components/button';

<Button variant="outline" size="sm">View orders</Button>
<Button loading>Saving</Button>
<Button asChild variant="link"><a href="/orders">Orders</a></Button>
```

Children can include leading or trailing icons and a `<kbd>` shortcut. Supply
an accessible label for icon-only buttons. With `asChild`, pass a single element that forwards its props and children.

For local consumer testing, build this checkout first. A consumer can link it
with `pnpm link /path/to/virtus-ui`. A pnpm consumer can also install the
directory as a `file:` dependency to resolve React peers from the app. The
package is configured for restricted publishing when a registry is available.
