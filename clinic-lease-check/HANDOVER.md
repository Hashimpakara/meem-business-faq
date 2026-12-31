# Handover prompt: publish the Open a Clinic page and space check on meembusiness.com

Copy everything below this line into the session that has the WordPress connection.

---

Add two new pages to meembusiness.com (WordPress with Elementor, Rank Math and LiteSpeed Cache). The tool is already built and tested. Place it, check it and report back. Save both pages as **drafts**. Do not publish until I say so. Do not edit, overwrite or delete any existing page unless a step below names it.

## Files
Use the attached files, or read them from the public GitHub repository:
- English: https://raw.githubusercontent.com/Hashimpakara/meem-business-faq/claude/relaxed-newton-7u4kq6/clinic-lease-check/embed-en.html
- Arabic: https://raw.githubusercontent.com/Hashimpakara/meem-business-faq/claude/relaxed-newton-7u4kq6/clinic-lease-check/embed-ar.html

`index.html` and `ar.html` are standalone previews. Do not paste those into WordPress.

## Pages
| | English | Arabic |
|---|---|---|
| File | embed-en.html | embed-ar.html |
| URL | /open-a-clinic-in-qatar/ | /ar/open-a-clinic-in-qatar/ |
| SEO title | How to Open a Clinic in Qatar: License, Cost, Steps | كيف تفتح عيادة في قطر: الترخيص والتكلفة والخطوات |
| Meta description | See the steps, documents and ownership rules to open a clinic in Qatar. Check your space in 9 questions before you sign the lease. | خطوات فتح عيادة في قطر والمستندات وشروط الملكية. افحص مكانك في 9 أسئلة قبل توقيع عقد الإيجار. |

## Steps
1. Follow the setup of `/dhp-license-eligibility-checker-qatar/` and its `/ar/` version (template, page settings, language link).
2. Check that neither URL exists already. If one does, stop and tell me.
3. Create each page as a draft. Put the whole embed file into one full-width Elementor HTML widget, unchanged. It includes its own styles, H1 and script.
4. Hide the theme's page title so there is only one H1.
5. Link the two pages as translations of each other. Set each canonical to itself. Fill in the SEO title and meta description.
6. Read the saved page back and confirm the code was not altered. WordPress can remove `<script>` or turn `&&` into `&#038;&#038;`. If that happens, no question will appear. Fix how it is stored, not the code.
7. If the script does not run after caching, exclude it from LiteSpeed JS combine, defer and delay for these two pages only.

## SEO setup
- The embed file already holds the tool at the top and the full article below it, with one H1 and all H2s. Do not add another heading, intro or banner above it, or the tool will drop below the fold.
- The article must stay as normal HTML in the page source, so Google can read it. Confirm it appears in "View source".
- Do not add FAQ schema or review stars. Let Rank Math add its normal page and breadcrumb schema.
- If a draft from an earlier version of this prompt exists, update that draft and its URL. Do not create a second page.
- After publishing, check both pages are in the sitemap and request indexing in Search Console.
- `/clinic-premises-before-lease-qatar/` stays the page about renting a clinic. This page is about opening one. Keep their titles different.

## Checks on each draft, desktop and mobile
- Pharmacy, Foreign owners only. Expected: "A pharmacy needs a Qatari partner" after two questions.
- Hospital with inpatient beds, Foreign owners only. Expected: "A hospital needs a Qatari partner" after two questions.
- Specialist clinic, Foreign owners only, Found a space, A shop or office, municipality approval No, title deed Yes, exit Yes, floor plan Yes, specialist doctor. Expected: "Don't sign this lease yet", with "The building is not approved for healthcare".
- The same answers with municipality approval Yes. Expected: "Your answers show no problem".
- The landlord message copies, and switches between English and Arabic.
- The main button opens WhatsApp to +974 7212 1944 with the answers filled in. Do not send it.
- No sideways scrolling on mobile and no browser console errors from this tool.

## Ownership rule in the tool (from our healthcare team, do not change)
- Outpatient (specialist clinic, dental, physiotherapy, laboratory, general medical center without beds): no Qatari partner needed.
- Inpatient (hospital with beds): Qatari partner with at least 51%.
- Pharmacy: Qatari partner needed, and the applicant must be a Qatari national aged 21 or over.

## Ask me before publishing
0. `/how-to-open-a-pharmacy-in-qatar/` says all partners in a pharmacy must be Qatari, but this tool says a Qatari partner is enough. Ask me which is right. Both must match before the tool goes live. Also check `/buying-a-clinic-in-qatar/`, `/qatar-100-ownership-activities/` and the Arabic versions.
1. Has our healthcare team approved every warning, especially the ones on medical directors and the pharmacy street door?
2. Has an Arabic speaker read the Arabic page?
3. Is the space check free or paid? If it is paid, put the price next to the button in both languages.

## After I approve publishing
1. Publish both pages and clear their cache.
2. On `/clinic-premises-before-lease-qatar/` and its Arabic version, replace the small six-box "Clinic Lease Check" with a link to the new tool. Show me the change before saving.
3. Add one link to the tool, with link text such as "open a clinic in Qatar", from `/how-to-open-a-pharmacy-in-qatar/`, `/buying-a-clinic-in-qatar/` and `/dental-clinic-setup-planner-qatar/`, in both languages where the page exists. Show me each sentence before saving.
4. In Google Tag Manager, use `lease_contact` as the lead event. The tool also sends `lease_result` with `lease_status`, `lease_type`, `lease_owner`, `lease_stage`, `lease_stops`, `lease_fixes` and `lease_lang`.

## Report back
Give me both draft links, the result of each check, and anything you changed or could not do.
