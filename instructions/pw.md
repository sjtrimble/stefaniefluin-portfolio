# Route Password Protection Instructions

This project includes a lightweight route-password system for case studies.

## What Is Already Implemented

- Guard: `src/app/security/password-route.guard.ts`
- Service: `src/app/security/route-password.service.ts`
- Unlock page: `src/app/pages/unlock-page/unlock-page.component.ts`

## Password Protect Individual Case Studies

Add `passwordProtect: true` to any case study in `src/app/data/case-studies.data.ts`:

```ts
{
  slug: 'confidential-project',
  passwordProtect: true,
  title: 'Client Project',
  // ... rest of case study data
}
```

- Without `passwordProtect`: case study is **public**
- With `passwordProtect: true`: case study requires password to view

## Where Passwords Come From

1. Default fallback in code:
   - `src/app/security/route-password.service.ts`
   - `DEFAULT_ROUTE_PASSWORDS`

2. Local runtime override (recommended for private local values):
   - `public/route-passwords.local.js`

`src/index.html` loads this script before app startup.

If present, values from `window.__ROUTE_PASSWORDS__` override defaults.

Example to set a custom password for the cobalt case study:

```js
window.__ROUTE_PASSWORDS__ = {
  cobalt: 'your-actual-password'
};
```

## Keep Passwords Out Of GitHub

- `public/route-passwords.local.js` is gitignored in `.gitignore`
- Use this example to create your local file:
  - `public/route-passwords.local.js.example`

## Security Note

This is a **client-side soft gate**. Anyone with browser dev tools can inspect client code/runtime values.

For real security, use hosting or edge protection (Cloudflare Access, Vercel/Netlify auth, etc.) in front of the route.
