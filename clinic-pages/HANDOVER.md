# Handover prompt: the two clinic pages on meembusiness.com

Copy everything below this line into the session that has the WordPress connection.

---

Work on two clinic articles on meembusiness.com (WordPress, Elementor single-post template, Rank Math, LiteSpeed Cache), in English and Arabic. The content is finished and tested. Place it, check it and report back. **Do not change anything on the live site until I approve the drafts.**

## The two pages and their jobs
1. **Opening page (new):** how to open and license a clinic. Steps, ownership, documents, cost, time, medical director.
2. **Location page (already live):** whether a place will be approved. Property checks, landlord questions, lease terms, and the space check tool at the top.

Keep them separate. Do not copy sections from one to the other.

## Files
Use the attached files, or read them from the public GitHub repository, folder https://raw.githubusercontent.com/Hashimpakara/meem-business-faq/claude/relaxed-newton-7u4kq6/clinic-pages/

Each `post-` file is ready-made block editor content. Put the whole file, unchanged, into the post content. The `preview-` files are only for viewing. Do not paste those.

| | Opening, English | Opening, Arabic |
|---|---|---|
| File | post-opening-en.html | post-opening-ar.html |
| URL | /how-to-open-a-clinic-in-qatar/ | /ar/how-to-open-a-clinic-in-qatar/ |
| Post title (the H1) | How to Open a Clinic in Qatar: Steps, License, Ownership and Cost | كيف تفتح عيادة في قطر: الخطوات والترخيص والملكية والتكلفة |
| SEO title | How to Open a Clinic in Qatar: License, Cost, Steps | كيف تفتح عيادة في قطر: الترخيص والتكلفة والخطوات |
| Meta description | See the steps, MOPH documents, costs and ownership rules to open a clinic in Qatar, and which clinics need a Qatari partner. | خطوات فتح عيادة في قطر ومستندات وزارة الصحة والتكلفة وشروط الملكية، ومتى تحتاج إلى شريك قطري. |

| | Location, English | Location, Arabic |
|---|---|---|
| File | post-location-en.html | post-location-ar.html |
| URL (do not change) | /clinic-premises-before-lease-qatar/ | /ar/clinic-premises-before-lease-qatar/ |
| Post title (the H1) | Choosing a Clinic Location in Qatar: What to Check Before You Sign | اختيار موقع عيادة في قطر: ما تتأكد منه قبل التوقيع |
| SEO title | Clinic Location in Qatar: What to Check Before You Sign | موقع العيادة في قطر: ما تتأكد منه قبل توقيع الإيجار |
| Meta description | Check a clinic space in Qatar before you sign the lease. See what could stop the approval, what to ask the landlord and what the lease needs. | افحص موقع العيادة في قطر قبل توقيع الإيجار. اعرف ما قد يوقف الموافقة، وما تسأل عنه المالك، وما يجب أن يتضمنه العقد. |

## Steps
1. **Back up first.** Save the current content, title, SEO title and meta description of both live location posts, and tell me where the copy is.
2. **Opening page:** check that neither URL exists. If one does, stop and tell me. Create each one as a **draft post**, not a page. Use the same template, author and category as the live location post, and link the two languages as translations.
3. **Location page:** do not edit the live posts yet. Make a private draft copy of each one, set to noindex, and put the new title and content in the copy.
4. If you cannot make a draft copy, stop and tell me. Do not test on the live post.
5. Read each saved draft back and confirm the code was not altered. WordPress can remove `<script>` or turn `&&` into `&#038;&#038;`. If that happens, no question appears in the tool. Fix how it is stored, not the code.
6. If the tool does not run after caching, exclude it from LiteSpeed JS combine, defer and delay for the location page only.
7. Do not add FAQ schema or review stars. Leave the normal Rank Math schema.

The location file hides the large featured picture on that page, so the tool shows on the first screen. Keep the featured image set, because blog lists and shared links use it. Its text mentions "39 days" and "Registration documents", which now belong to the opening page, so suggest a new picture to me.

## Checks, desktop and mobile
- Each page has one H1. The contents list shows the article headings and no tool questions.
- Location page: the first question is visible without scrolling on a laptop.
- Specialist clinic, Foreign owners only, Found a space, A shop or office, municipality approval No, title deed Yes, exit Yes, floor plan Yes, specialist doctor. Expected: "Don't sign this lease yet", with "The building is not approved for healthcare".
- The same answers with municipality approval Yes. Expected: "Your answers show no problem".
- Hospital with inpatient beds, or Pharmacy, with Foreign owners only. Expected: a message that it needs a Qatari partner, after two questions.
- The landlord message copies, and switches between English and Arabic.
- WhatsApp buttons open +974 7212 1944 with the text filled in. Do not send it.
- No sideways scrolling on mobile and no console errors from the tool.

## Ownership rule (from our healthcare team, do not change)
- Outpatient (specialist clinic, dental, physiotherapy, laboratory, general medical center without beds): no Qatari partner needed.
- Inpatient (hospital with beds): Qatari partner with at least 51%.
- Pharmacy: Qatari partner needed, and the applicant must be a Qatari national aged 21 or over.

## Ask me before going live
1. `/how-to-open-a-pharmacy-in-qatar/` says all partners in a pharmacy must be Qatari. The new pages say a Qatari partner is enough. Which is right? All pages must match. Also check `/buying-a-clinic-in-qatar/`, `/qatar-100-ownership-activities/` and the Arabic versions.
2. Has our healthcare team approved both articles and the tool's warnings?
3. Has an Arabic speaker read the Arabic pages?
4. Do we have real cases or area notes from the healthcare team to add to the location page?

## After I approve
1. Publish the opening pages **first**, because the location pages link to them.
2. Put the approved title, content, SEO title and meta description into the live location posts. Keep the same posts and URLs, so no redirect is needed. Then delete only the draft copies you made.
3. Clear the cache for all four pages.
4. Add one link each to the opening page (text such as "how to open a clinic in Qatar") from `/buying-a-clinic-in-qatar/`, `/dental-clinic-setup-planner-qatar/`, `/medical-equipment-approval-qatar/` and `/change-medical-director-healthcare-facility-qatar/`, and in Arabic where the page exists. Show me each sentence before saving.
5. Check the opening pages are in the sitemap, then request indexing for all four in Search Console.
6. In Google Tag Manager, use `lease_contact` as the lead event for the tool. It also sends `lease_result` with `lease_status`, `lease_type`, `lease_owner`, `lease_stage`, `lease_stops`, `lease_fixes` and `lease_lang`.

## Report back
Give me the four draft links, the result of each check, and anything you changed or could not do.
