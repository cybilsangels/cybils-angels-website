# Cybil's Angels Home Care Services website

Website for Cybil's Angels Home Care Services, Kitchener-Waterloo.
Built by Brume Ikogho, independent freelance web developer.

- **Built with:** [Eleventy](https://www.11ty.dev/), a simple static site builder. No database and no plugins to update.
- **Hosting and forms:** [Netlify](https://www.netlify.com/), Free plan.
- **Editing for Cybil:** [Pages CMS](https://pagescms.org/), a free, form-based editor that saves changes to GitHub.
- **Fonts:** Cormorant Garamond and Source Sans 3, self-hosted (SIL Open Font License, see `src/assets/fonts/`).

Before launch, work through **CONTENT-TO-CONFIRM.md**. Every placeholder is listed there.

---

## What's in the site

| Page | Address |
| --- | --- |
| Home | `/` |
| About Us | `/about/` |
| Services | `/services/` |
| Why Choose Us | `/why-choose-us/` |
| Referrals, with referral form | `/referrals/` |
| Printable referral sheet for hospitals and doctors | `/referrals/referral-sheet/` |
| Careers, with PSW application form and resume upload | `/careers/` |
| Book a PSW interview | `/careers/interview/` |
| Testimonials | `/testimonials/` |
| Contact, with free consultation form | `/contact/` |
| Privacy Policy, Accessibility | `/privacy/`, `/accessibility/` |
| **PSW interview guide and scorecard (internal, not in menus, hidden from Google)** | `/team/psw-interview-guide/` |

### The four forms (Netlify Forms)

| Form name in Netlify | Page | What it collects |
| --- | --- | --- |
| `consultation` | Contact | Family's details and the care they need |
| `referral` | Referrals | Referrer details, client first name, city, support needed, consent |
| `psw-application` | Careers | Applicant details, certifications, availability, resume (PDF or Word, up to 8 MB) |
| `psw-interview` | Careers > Book your interview | Interview format and up to three preferred times |

Each form has spam protection (a hidden honeypot field) and sends people to its own thank-you page.

### How Cybil interviews PSWs

1. Applicants apply on `/careers/` (the `psw-application` form).
2. Cybil emails promising applicants the link to `/careers/interview/`. They pick a format and up to three times.
3. Optional: put a free Calendly or Google Calendar booking page in **site settings > PSW interview booking link**. A "Pick an interview time" button then appears so candidates book themselves.
4. During the interview, Cybil uses the printable guide at `/team/psw-interview-guide/`: 16 scored questions, red flags, a document checklist and a decision box.

---

## Where to change things

All the words people are most likely to change live in `src/_data/`. Cybil edits these through Pages CMS; you can also edit them directly.

| File | What it controls |
| --- | --- |
| `site.json` | Business name, phone, emails, hours, service areas, photos, booking links, social links, **draft mode** |
| `services.json` | The services list (used on Home, Services and the forms) |
| `about.json` | About Us story, mission and values |
| `testimonials.json` | Reviews |
| `jobs.json` | Job postings (set `"open": false` to hide one) |
| `faqs.json` | Frequently asked questions |
| `nav.json` | Main menu |

Page layouts are in `src/*.njk`, shared parts in `src/_includes/`, styles in `src/assets/css/styles.css`.

**Draft mode** (off in version 1.0.0): while `"draftMode": true` in `site.json`, a yellow banner and dashed "Draft" notes show on the site, and sample reviews are labelled. Set it to `false` at launch.

**Photos:** upload photos through Pages CMS (they go to `src/uploads/`), then pick them in site settings under Website photos.

**Hiring on or off:** in Pages CMS > Business details and settings, the **Hiring** switch shows or hides the Careers pages, the job application and interview forms, the interview guide and every Careers link. It is off for now.

---

## Step 1 (now): put the site in your own GitHub and preview it

1. Create a free GitHub account if you don't have one.
2. Create a new **private** repository called `cybils-angels-website`.
3. Upload everything in this folder **except** `node_modules` and `_site` (GitHub web: "Add file" > "Upload files", drag the files in, then "Commit changes"). Make sure the hidden files `.pages.yml` and `.gitignore` are included.
4. Optional preview link to show Cybil: in your own free Netlify account, choose "Add new project" > "Import an existing project" > GitHub > this repository. Netlify reads `netlify.toml` and builds the site on a `something.netlify.app` address.
   - Don't share that preview publicly, and don't use the forms there for real enquiries: submissions would go to your account, not Cybil's.

## Step 2 (handover): move everything to Cybil's accounts

Do this on a screen-share with Cybil once she has her GitHub, Netlify and domain accounts.

1. **Transfer the repository.** In GitHub: repository > Settings > scroll to "Danger Zone" > Transfer ownership > enter Cybil's GitHub username. She accepts the transfer from the email GitHub sends her. Ask her to add you as a collaborator (repository > Settings > Collaborators) so you can keep working until launch.
2. **Connect her Netlify.** Cybil logs in to Netlify > "Add new project" > "Import an existing project" > GitHub > choose `cybils-angels-website`. Leave the build settings as they are (they come from `netlify.toml`) and deploy.
3. **Turn on forms.** In her Netlify project > Forms: if there is an "Enable form detection" button, click it, then trigger a new deploy (Deploys > Trigger deploy). All four forms should then be listed.
4. **Form email alerts.** Project configuration > Notifications > "Emails and webhooks" > Form submission notifications > Add notification > Email > send to Cybil's address. Add one for each form, or one for all forms.
5. **Connect the domain.** Netlify > Domain management > Add a domain you already own > `cybilsangelshomecare.ca`, and set `www.cybilsangelshomecare.ca` as the primary domain (the site's settings already use the www address). At Namecheap > Advanced DNS, add an A record for `@` pointing to `75.2.60.5`, and a CNAME record for `www` pointing to the address Netlify shows. HTTPS is set up automatically once the domain points to Netlify.
6. **Delete your preview project** from your own Netlify account.
7. **Set up Pages CMS for Cybil.** Cybil goes to https://app.pagescms.org, signs in with GitHub and opens the repository. She'll see "Business details and settings", "Services", "Testimonials", "Job postings" and so on as simple forms. Every save republishes the site in about a minute.
8. **Google.** Add the site to Google Search Console (verify with a DNS record at Namecheap) and submit `https://cybilsangelshomecare.ca/sitemap.xml`. Link the website from her Google Business Profile and paste her Google review link into site settings.
9. **Final handover.** Once Cybil confirms she can log in to everything, remove yourself as a GitHub collaborator.

## Launch checklist

- [ ] Every item in CONTENT-TO-CONFIRM.md is done
- [x] `draftMode` set to `false` (done in version 1.0.0)
- [ ] Each of the four forms submitted once as a test, and the email alert arrived
- [ ] A test resume upload worked
- [ ] Site checked on a phone
- [ ] Domain shows the padlock (https)
- [ ] Privacy Policy reviewed
- [ ] Sitemap submitted in Google Search Console

---

## Working on the code

You don't need to run anything on your computer: Netlify builds the site every time a change is saved to GitHub. Text changes are easiest in Pages CMS; layout or design changes are made in the files under `src/`.

If you do want to run it locally, install Node.js 20 or newer, then:

```bash
npm install
npm start        # preview at http://localhost:8080
npm run build    # builds the finished site into _site/
```

Security headers (Content Security Policy, HSTS and others) are set in `netlify.toml`. If you add an outside service later (for example, an embedded calendar or Google Analytics), its address must be added to the Content Security Policy there, or it will be blocked.
