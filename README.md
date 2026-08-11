# Maya Lopez Real Estate Website

Conversion-focused website for Maya Lopez, Sales Associate with Turpin Realtors, serving North Central New Jersey.

## Local development

```bash
npm install
npm run dev
```

## Booking embed

Set `VITE_BOOKING_EMBED_URL` to a Calendly or Google Calendar appointment-scheduling URL. Until it is configured, the `/book` page shows a clearly labeled setup placeholder and routes visitors to the contact form.

## Contact form

Set `VITE_CONTACT_FORM_ENDPOINT` to a Formspree-compatible endpoint. Without it, submissions open the visitor's email app with the form details addressed to Maya's configured contact email once that email is supplied in `src/siteConfig.js`.
