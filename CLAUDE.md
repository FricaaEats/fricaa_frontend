# Fricaa Foods — Project Notes for Claude

> Auto-loaded by Claude Code at session start. Reflects **current state only** —
> no task-by-task history. For "why is it built this way / how did we get here,"
> see `SESSION_LOG.md` (not auto-loaded — open it deliberately when needed).
>
> `schema.sql` is the source of truth for the database (tables, RLS, RPCs).
> Nothing here should restate schema in a way that could drift from it.

---

## What This Is

**Fricaa Foods** — an African home-cook food delivery marketplace serving
Nanaimo, BC. This file covers `fricaa_frontend/`, the customer-facing app.
Two sibling standalone projects exist outside this repo: `fricaa_vendor/`
(cook order management PWA) and `fricaa_driver/` (driver delivery PWA) —
don't touch either from a `fricaa_frontend` session unless explicitly asked.

| Page | Route | Purpose |
|------|-------|---------|
| Homepage | `/` | Convert visitors → customers or cook signups |
| Menu / Order | `/menu` | Photo-first ordering experience |
| How It Works | `/how-it-works` | Explain the platform in 3 steps |
| Become a Cook | `/become-a-cook` | Cook signup, writes via `submit_vendor_application` RPC |
| Become a Driver | `/become-a-driver` | Driver signup, writes via `submit_driver_application` RPC |
| Checkout | `/checkout` | Delivery details + Stripe Checkout handoff |
| Order Confirmed | `/order-confirmed` | Post-payment success screen, clears cart |

Backend is live Supabase (Postgres + Auth + Edge Functions) + Stripe + Resend.
Nothing here is placeholder data anymore — see "Data source" below.

---

## Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | React 19 + Vite 8 | |
| Routing | react-router v7 — import from `"react-router"`, **not** `"react-router-dom"` | |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) — brand tokens in `@theme {}` inside `src/index.css` | **No `tailwind.config.js`** — v4 ignores it, don't create one |
| Icons | lucide-react | |
| Backend | `@supabase/supabase-js`, client in `src/lib/supabase.js` | |
| Linter | oxlint — run `npm run lint` after any JS/JSX change | `react/rules-of-hooks` (error), `react/only-export-components` (warn) |

No extra runtime UI deps (no Radix, no Framer Motion, no shadcn) — don't add any
without being asked.

---

## Brand System (`src/index.css`)

```css
--color-forest:       #1a6b2f
--color-forest-light: #2e9e4f
--color-gold:         #e8b400
--color-cream:        #fff8e7   /* default page background */
--color-midnight:     #1a1a1a

--font-heading: "Plus Jakarta Sans", sans-serif  /* weight 500 */
--font-body:    "Inter", sans-serif              /* weight 400 */
```

Generates Tailwind utilities: `bg-forest`, `text-gold`, `bg-cream/50`, `font-heading`, etc.

### Buttons (`.btn` classes in `@layer components`)

| Class | Look |
|-------|------|
| `.btn-primary` | Forest bg + Gold text |
| `.btn-secondary` | Gold bg + Forest text |
| `.btn-ghost-green` | Transparent + Forest border/text |
| `.btn-ghost-gold` | Transparent + Gold border/text |

Never write brand colors inline (`bg-forest text-gold hover:opacity-90 ...`) —
use the `.btn` classes.

---

## File Structure

```
src/
├── App.jsx                 # BrowserRouter → CartProvider → layout → Routes
├── index.css                # Tailwind @import, @theme tokens, .btn system
├── main.jsx
│
├── lib/
│   ├── supabase.js          # createClient(url, anonKey)
│   └── normaliseDish.js     # Supabase `food` row → component-shape dish object
│
├── data/
│   └── content.js           # TESTIMONIALS, NAV_LINKS, FOOTER_LINKS, DAYS, CUISINES,
│                             # TURNAROUND_OPTIONS, VEHICLE_TYPES
│                             # (dishes.js is gone — dish data is live from Supabase now,
│                             #  except DOTW_DISCOUNT, which still lives in a small
│                             #  constants file — check before assuming)
│
├── hooks/
│   ├── useFood.js           # all available dishes, filterable by classification/region/search
│   ├── useDishOfWeek.js     # single dish where is_dish_of_week = true
│   ├── useClassifications.js
│   ├── useCountdown.js      # countdown to next Monday 00:00 (DOTW reset)
│   └── useInView.js         # IntersectionObserver → boolean (scroll fade-in)
│
├── context/
│   ├── cartContext.js       # createContext + useCart() hook
│   └── CartProvider.jsx     # cart state, addToCart, count, total via useMemo
│
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── FoodImage.jsx        # emoji placeholder fallback — used only where a dish has no img_url
│   ├── Stars.jsx
│   ├── CountdownBadge.jsx
│   ├── LoadingSpinner.jsx
│   ├── ErrorMessage.jsx
│   │
│   ├── home/
│   │   ├── Hero.jsx             # forest bg, hardcoded photo collage (not live-queried — see note)
│   │   ├── DishOfTheWeek.jsx
│   │   ├── FeaturedCard.jsx
│   │   ├── FeaturedDishes.jsx
│   │   ├── HowItWorksPreview.jsx
│   │   ├── CookCTA.jsx
│   │   └── Testimonials.jsx
│   │
│   ├── menu/
│   │   ├── MenuFilters.jsx
│   │   ├── MenuDishOfWeek.jsx
│   │   ├── MenuCard.jsx
│   │   ├── DishModal.jsx
│   │   └── CartBar.jsx
│   │
│   ├── howitworks/
│   │   └── HowStepCard.jsx
│   │
│   └── cook/
│       ├── CookHero.jsx
│       ├── ProgressBar.jsx
│       ├── Field.jsx
│       ├── YesNoToggle.jsx
│       ├── StepBasicInfo.jsx    # name/email/phone + pickup street/city/postal
│       ├── StepKitchen.jsx      # cuisine + searchable checkbox list of real dishes (selectedDishes)
│       ├── StepAvailability.jsx
│       ├── StepReview.jsx
│       └── Confirmation.jsx
│
└── pages/
    ├── HomePage.jsx
    ├── MenuPage.jsx
    ├── HowItWorksPage.jsx
    ├── BecomeCookPage.jsx
    ├── BecomeDriverPage.jsx
    ├── CheckoutPage.jsx
    └── OrderConfirmedPage.jsx
```

---

## Key Decisions & Context

### Data source
All dish data is live from Supabase (`food` table via `useFood` / `useDishOfWeek`),
normalised to the component shape via `normaliseDish()`. Nothing in `src/data/`
hardcodes dishes anymore.

### Hero images are hardcoded, not live-queried
`Hero.jsx` uses static images from `public/hero/` (referenced as plain `/hero/*.jpg`
paths, no import needed since they're in `public/`), not a Supabase query. This is
deliberate — the hero is art-directed marketing surface, not inventory, so it
shouldn't silently change based on which dish happens to be `available` today.
Live dish photos belong on the menu page cards, not here.

### Cart in Context
All cart state lives in `CartProvider`; read/modify only via `useCart()`. Never add
local `useState` for cart items in a component.

### Cook signup writes via RPC, not a direct insert
`BecomeCookPage.jsx`'s `handleSubmit` calls the `submit_vendor_application` RPC
(defined in `schema.sql`), passing `p_food_ids: Object.keys(form.selectedDishes)`
plus the structured pickup address (`pickup_street`/`pickup_city`/`pickup_postal_code`
— not `neighbourhood`, which no longer exists). This writes the `vendor` row and its
`vendor_menu` rows atomically — a submission can't create a vendor with an empty menu.

### Driver signup writes via RPC too
`BecomeDriverPage.jsx` calls `submit_driver_application`, a single-page form (not a
multi-step wizard) — minimal fields: name, email, phone, vehicle type, licence number.

### `FoodImage` is a fallback, not the primary path
Real dishes render `dish.img_url` as a normal `<img>`. `FoodImage.jsx`'s emoji
placeholder only applies where a dish has no photo yet.

---

## Known Gaps (current, not historical)

- No checkout `order_items` insert from the Stripe webhook — cart contents aren't
  passed through Stripe metadata yet, so line items aren't recorded on payment.
- No order-status page for customers post-purchase.
- Cart isn't persisted — refresh clears it.
- Mobile dish modal is a visual bottom sheet (`rounded-t-2xl`), not a true
  swipe-to-dismiss sheet.
- No 404 page — unmatched routes render blank.
- No React error boundaries.
- `vendor.signature_dishes` column still exists in the DB but nothing writes to it —
  safe to drop once confirmed unused elsewhere (not this app's call to make alone).

---

## Suggestions for Future Claude

- **Read `src/lib/normaliseDish.js` first** before touching any dish display
  component — it's the single place Supabase's `food` shape gets mapped to what
  card/modal components expect (`tags`, `prepTime`, `rating`, `orders`, etc.).
- **Don't create `tailwind.config.js`.**
- **Don't import from `react-router-dom`.**
- **Cart state lives only in `CartProvider`.**
- **Check `schema.sql` for current RPC signatures** before writing any Supabase
  call that touches `vendor`, `order`, or `delivery_queue` — several RPCs have
  changed signatures over time (e.g. `submit_vendor_application` now takes pickup
  address fields, not `p_neighbourhood`). `schema.sql` is authoritative; task
  prompts and this file are not.
- **Run `npm run lint`** after any JS/JSX change.

---

*Reflects state as of 2026-07-13. Full change history: `SESSION_LOG.md`.*