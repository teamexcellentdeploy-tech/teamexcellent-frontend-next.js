This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## TE-MAT ad campaign

Use `/te-mat` as the ad destination. The form tags each submission as a TE-MAT landing page lead and opens `/te-mat/thank-you` after it is saved. View those registrations in the **Ads Leads** section of the Admin Dashboard (`/admin#ads-leads`).

The site loads Meta Pixel `1574025073823257` in the document head. The TE-MAT campaign sends a `Lead` after a saved registration.

- `NEXT_PUBLIC_META_PIXEL_ID` can override the default with a different numeric Meta Pixel ID.
- `NEXT_PUBLIC_GTM_ID` accepts a web container ID beginning with `GTM-`. Create a Custom Event trigger named `te_mat_registration_success` for the conversion tags you want to run through GTM.

Configure the Meta Lead event in one place per Pixel ID to avoid duplicate reporting. The GTM conversion payload contains only the event and form names.
