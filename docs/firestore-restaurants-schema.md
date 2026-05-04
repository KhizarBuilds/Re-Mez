# Firestore Restaurant Schema (Mez)

Use one collection: `restaurants`  
Each document = one restaurant.

## Required fields

```json
{
  "name": "Vegas Strip Cafe",
  "address": "123 Main Street, Suite 150, Las Vegas, NV 89109",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
  "category": "Fine Dining",
  "tablesRemaining": 4,
  "opening": "10:00 AM",
  "closing": "11:30 PM"
}
```

## Field notes

- `name`: shown on cards and detail page.
- `address`: shown on cards and detail page.
- `image`: card/banner image URL (https preferred).
- `category`: must be one of:
  - `Fine Dining`
  - `Rooftop Terrace`
  - `New Opening`
- `tablesRemaining`: integer > 0 shown as `X tables remaining`.
- `opening` / `closing`: used on restaurant detail page.

## How updates flow automatically

When you edit `name`, `address`, `image`, `category`, or `tablesRemaining` in Firestore:

- Home cards update automatically on next fetch.
- Category sections auto-rearrange based on `category`.
- Availability text updates from `tablesRemaining`.
- Restaurant detail screen keeps working because list + route come from current data.

## Best practice

- Keep image URLs stable and valid.
- Prefer storing `slug` in future (optional) for route stability if names change often.
