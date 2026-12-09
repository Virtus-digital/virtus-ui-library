# Virtus UI

Virtus UI is the shared React 19 component library for Virtus. It includes
Tailwind CSS 4 theme tokens. Use Node 26 and pnpm 10, the same versions as ERP.

## Install the published package

Once Virtus publishes `@virtusdigital/ui`, make sure you have read access to the
package. If Virtus uses a separate registry, configure the `@virtus` scope to
use that registry in `.npmrc` and authenticate as instructed by the registry.

From the React app that will use the library, run:

```sh
pnpm add @virtusdigital/ui
```

Then [import the theme and Button](#import-the-theme-and-button). Apps using
the published package can install it with their other dependencies on a fresh
checkout. [pnpm add](https://pnpm.io/10.x/cli/add) · [Registry configuration for scopes](https://docs.npmjs.com/cli/v11/using-npm/scope/#associating-a-scope-with-a-registry)

## Local setup without a registry

Clone the two repositories into the same parent folder.

```text
workspace/
├── virtus-ui/
└── Virtus-ERP/
```

Build the library from the parent folder.

```sh
(cd virtus-ui && pnpm install --frozen-lockfile && pnpm build)
```

Admin already points to the local checkout with
`"@virtusdigital/ui": "file:../../../virtusdigital-ui"` in `apps/admin-web/package.json`.
That path starts from the folder containing the manifest.

If you need to configure Admin, copy `apps/admin-web/.env.example` to
`apps/admin-web/.env.local` and fill in the values. Then run these commands
from the `Virtus-ERP` root.

```sh
pnpm install --frozen-lockfile
pnpm --filter @virtus/admin-web dev
```

pnpm loads `@virtusdigital/ui` from the sibling folder and uses the app's copy
of React. You can use `@virtusdigital/ui` before it is published. pnpm may still
download other dependencies on the first install.

When you change the library, run these commands from the ERP root to
rebuild it and refresh Admin's copy.

```sh
(cd ../virtus-ui && pnpm build)
pnpm --filter @virtus/admin-web update @virtusdigital/ui
```

### Connect another React app

Build `virtus-ui` first, then run this from your React app. The command
assumes your app and the library are in the same parent folder. Adjust the
path to match your layout.

```sh
pnpm add file:../virtus-ui
```

### Use `pnpm link` for local development

Use a link when you're editing the library and want your app to pick up
each build. Install and build `virtus-ui` first, then run this from the
React app next to it.

```sh
pnpm link ../virtus-ui
```

The app now points directly to the library checkout. Run `pnpm dev` in
`virtus-ui` to rebuild as you edit.

A linked checkout uses its own dependencies, so the library and the app
can end up loading separate copies of React. If that happens, switch to a
`file:` dependency so pnpm uses the app's copy for both.
[pnpm link documentation](https://pnpm.io/10.x/cli/link)

For Next.js apps, Turbopack needs access to the linked checkout. If the
library is outside the app's configured root, set `turbopack.root` to the
folder that contains both checkouts or add the library as an additional root. [Turbopack root configuration](https://nextjs.org/docs/app/api-reference/config/next-config-js/turbopack#root-directory)

### Import the theme and Button

Import the theme in the app's Tailwind entry stylesheet.

```css
@import "tailwindcss";
@import "@virtusdigital/ui/theme.css";
```

Add `.dark` or `.light` to the document or to the section you want to
theme. To follow the system preference, apply `virtus-dark-theme` in the
app's `prefers-color-scheme: dark` media query. Set the CSS variables in
your app's stylesheet if you need different brand colors.

```tsx
import { Button } from '@virtusdigital/ui/components/button';

<Button variant="outline" size="sm">View orders</Button>
<Button loading>Saving</Button>
<Button asChild variant="link"><a href="/orders">Orders</a></Button>
```

Put icons before or after the button text. Use `<kbd>` for a keyboard
shortcut and give icon-only buttons an accessible label. With `asChild`,
pass one element that forwards its props and children.
