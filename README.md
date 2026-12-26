# Rexan Media — Agency Website

Black-and-white agency website for **Rexan Media**, founded by **Anas Malik**.

## Files
- `index.html` — Main website markup
- `styles.css` — Monochrome editorial styling & responsive layout
- `config.js` — Central place for your **Calendly booking link**, Instagram URL, and email
- `testimonials-data.js` — Easy data file for adding client testimonials later
- `script.js` — Interactive menu, FAQ, Calendly link syncing, and dynamic testimonials renderer

## How to Connect Your Calendly & Contact Links
Open `config.js` and edit:
- `bookingUrl`: paste your exact Calendly link (e.g. `"https://calendly.com/anasmalik/free-call"`) — updates every **Book a Free Call** button on the site automatically.
- `instagramHandle`: e.g. `"@rexanmedia"`
- `instagramUrl`: your full Instagram profile URL
- `email`: your real agency email address

## How to Add Testimonials Later
Open `testimonials-data.js` and add objects inside `items`:

```js
{
  name: "Client Name",
  handle: "@clienthandle",
  category: "coach", // "coach" or "starter"
  role: "Online Fitness Coach",
  result: "+7 Clients in 30 Days",
  metricLabel: "310K Views",
  quote: "Short quote from your client here."
}
```

Once you have 3+ real testimonials, change `showFoundingPlaceholders: true` to `false` to hide the open Founding Partner placeholder cards.
