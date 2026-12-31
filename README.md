# The Moran Insurance Agency website

Next.js (App Router), TypeScript, Tailwind CSS and Motion.

```bash
npm install
npm run dev              # http://localhost:3000
```

The first `npm run dev` or `npm run build` copies the 12 client reviews word for word from the old site into `content/reviews.imported.json`. Commit that file before the domain moves, because the old site won't be there afterward. To fetch them again, run `npm run reviews:import`. Without the file, the Reviews page shows a short summary of each one.

## How the site leads to a quote

1. Home opens with what a client saved, then four results from client reviews.
2. It shows how Rob compares companies, then who the visitor will deal with.
3. "What do you need covered?" links each type of coverage to the quote form with that type already ticked (`/contact?for=auto`).
4. On phones, call and quote buttons stay at the bottom of the screen on every page except the form.

## Quote form

Requests are emailed through [Resend](https://resend.com). Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and `QUOTE_FROM_EMAIL`, and set the same values on the host. Requests go to rob@moran-insurance.com unless `QUOTE_TO_EMAIL` says otherwise.

Without a key, development prints the request in the terminal. In production the visitor sees that it wasn't sent, along with the phone number.

The limit of five requests in ten minutes is kept in memory, so it is per server instance.

## Where to edit

| To change | Edit |
| --- | --- |
| Phone, email, address, towns, menu, footer wording | `content/site.ts` |
| Results on Home | `content/results.ts` |
| Review headings and order | `content/reviews.ts` |
| Coverage lines and descriptions | `content/coverage.ts` |
| Insurance companies and their links | `content/carriers.ts` |
| Colors, type styles, corner radii | `app/globals.css` |

Tailwind's default colors, type sizes, radii and shadows are switched off in `app/globals.css`. Only the values in the brief exist, so a class such as `bg-blue-500` or `rounded-full` does nothing.

## Confirm with Rob before launch

Content comes from the old site, which was last updated in 2021.

- [ ] License number and any wording Pennsylvania requires. The old site has none, so the footer has a general notice only (`legal` in `content/site.ts`).
- [ ] The savings claims, and the line saying results vary, against Pennsylvania and carrier advertising rules.
- [ ] Reviewers agree to appear on the new site. At least one review is from around 2010.
- [ ] He still represents Travelers, Progressive, The Hartford, Foremost and Liberty Mutual (formerly Safeco).
- [ ] Whether he represents Farmers (which took over MetLife auto and home) or Encompass. Both are hidden until `confirmed` is true.
- [ ] All 12 coverage lines are still offered, especially annuities and disability.
- [ ] Trish is still on the team, and whether anyone has joined.
- [ ] 1997 as the founding year. It comes from the old copyright line.
- [ ] The photo, which is from the old site.
- [ ] The privacy policy. It says what the old one says in plainer words, plus a section on the quote form.
- [ ] The Hartford's payment and claims links open correctly. Its site blocked the automated check.
- [ ] Office hours, reply time and street address. The site leaves them out.
- [ ] A vector logo. `public/logo.svg` is traced from the old 250 px GIF.
