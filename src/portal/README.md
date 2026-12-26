# Peer Casing Portal

**On the website now:** the sign-in form (`SignIn.astro`, text in
`/content/portal.yaml`). Sign-in is not connected yet. The form checks for a
UFL address, then says sign-in is unavailable. It sends and stores nothing.

**Never add a password field to this site.** Students should enter their UF
password only on UF's own sign-in page. When sign-in is approved, the button
should send them there.

**Kept for later, not on the website:** a working design for the signed-in
portal, with partner search, profiles, and practice requests. To preview it,
use `<PeerCasingPortal />` in place of `<SignIn />` in
`src/pages/peer-casing-portal.astro` on your own computer.

| File | Job |
| --- | --- |
| `SignIn.astro` | The live sign-in form |
| `PeerCasingPortal.astro` | Prototype markup and styles |
| `portal.ts` | Interface behavior (tabs, filters, dialogs, preview) |
| `filter.ts` | Search and filter rules (tested in `tests/filter.test.ts`) |
| `service.ts` | The only connection to data. `DemoService` is the prototype version |
| `types.ts` | The shape of a profile and a practice request |
| `/content/portal.yaml` | Live page text |
| `/content/portal-prototype.yaml` | Prototype notice, filter choices, fictional profiles |

## Making it real

1. **Get approval first.** Student names, majors, and availability are personal
   information. Ask UF Information Technology, the UF Privacy Office, and
   Warrington which sign-in, hosting, storage, and retention rules apply.
2. **Add sign-in** through the UF-approved system. Protect data on the server.
   Hiding things in the browser is not security.
3. **Build a backend** with the operations in `PortalService`. It must check the
   signed-in user on every request and return only what students agreed to share.
4. **Write a second class** implementing `PortalService` that calls it, and
   replace `DemoService` near the top of `portal.ts`.
5. **Replace the prototype wording:** the notice, "Fictional profile" and
   "sample" labels, test buttons, and read-only name and major fields. Handle
   loading and failed requests too.
6. **Messaging and scheduling** can be added as new methods on `PortalService`.

Host the portal separately if needed: GitHub Pages serves only static files and
cannot keep data private.
