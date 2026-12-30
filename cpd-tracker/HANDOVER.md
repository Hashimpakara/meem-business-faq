# Handover prompt: publish the CPD Points Tracker on meembusiness.com

Copy everything below this line into the session that has the WordPress connection.

---

Add two new pages to meembusiness.com (WordPress with Elementor, Rank Math and LiteSpeed Cache). The tool is already built and tested. Your job is to place it, check it and report back. Save both pages as **drafts**. Do not publish until I say so. Do not edit, overwrite or delete any existing page unless a step below names it.

## Files
Use the attached files, or read them from the public GitHub repository:
- English: https://raw.githubusercontent.com/Hashimpakara/meem-business-faq/claude/relaxed-newton-7u4kq6/cpd-tracker/embed-en.html
- Arabic: https://raw.githubusercontent.com/Hashimpakara/meem-business-faq/claude/relaxed-newton-7u4kq6/cpd-tracker/embed-ar.html

`index.html` and `ar.html` in the same folder are standalone previews. Do not paste those into WordPress.

## Pages
| | English | Arabic |
|---|---|---|
| File | embed-en.html | embed-ar.html |
| URL | /cpd-points-tracker-qatar/ | /ar/cpd-points-tracker-qatar/ |
| SEO title | CPD Points Tracker for Qatar: DHP Renewal Check | حاسبة نقاط CPD في قطر لتجديد رخصة DHP |
| Meta description | Check how many CPD points you still need for your DHP license renewal in Qatar, by category, and when your renewal opens. | اعرف كم نقطة CPD تحتاج لتجديد رخصة DHP في قطر حسب الفئة، ومتى يبدأ موعد التجديد. |

## Steps
1. Look at how `/dhp-license-eligibility-checker-qatar/` and its `/ar/` version are built (template, page settings, how the two languages are linked). Follow the same setup.
2. Check that neither URL exists already. If one does, stop and tell me.
3. Create each page as a draft. Put the whole embed file into one full-width Elementor HTML widget, unchanged. It includes its own styles, H1 and script.
4. Hide the theme's page title so there is only one H1.
5. Link the two pages as translations of each other, so hreflang is correct both ways.
6. Fill in the SEO title and meta description. Set each page's canonical to itself.
7. Read the saved page back and confirm the code was not altered. WordPress can remove `<script>` or turn `&&` into `&#038;&#038;`. If that happens, the button will do nothing. Fix how it is stored, not the code itself.
8. If the script does not run after caching, exclude it from LiteSpeed JS combine, defer and delay for these two pages only.

## Checks on each draft, desktop and mobile
- Choose Nurse, Private, an expiry date about 5 months from today, Category 1 = 12, Category 2 and 3 = 6. Expected: "You are behind on your points", 12 of 20 and 6 of 20, 14 to go in Category 2 and 3.
- Choose Doctor, Private, an expiry date about 2 months from today, 40 and 40, and 40 for this year. Expected: "You have your points. You can renew now".
- Submit with nothing chosen. Expected: a message asking for the profession.
- The main WhatsApp button opens a chat with +974 7212 1944 and a filled-in message. Do not send it.
- No sideways scrolling on mobile and no browser console errors from this tool.
- The site header, footer and floating WhatsApp button still look normal.

## Rules in the tool (do not change)
Source: DHP CPD Cycle Policy, version 6.0, revised September 2026: https://dhp.moph.gov.qa/en/AccrdDocuments/CPD%20Cycle%20Policy.pdf
- Doctors and dentists: 80 points every 2 years. Nurses, pharmacists and allied health: 40.
- Half must be Category 1 and half Category 2 or 3. Extra points in one do not fill the other.
- At least half of the total is needed each year.
- DHP's own FAQ page still says 80 for everyone. The policy is newer, so keep 80 and 40.

## Ask me before publishing
1. Has an Arabic speaker read the Arabic page?
2. Will our team really send WhatsApp renewal reminders, and track points and expiry dates for clinic teams? Both pages promise this. If either answer is no, remove those lines from both languages.

## After I approve publishing
1. Publish both pages and clear the cache for them.
2. Add one link to the tool from each of these pages, in English and Arabic: `/qchp-license-renewal-in-qatar/`, `/free-category-1-cpd-points-qatar/`, `/record-category-1-cpd-points-outside-qatar/`. Show me the exact sentence and position before saving.
3. In Google Tag Manager, the tool sends two events: `cpd_result` (with `cpd_status`, `cpd_profession`, `cpd_sector`, `cpd_lang`) and `cpd_contact` (with `cpd_button`). Use `cpd_contact` as the lead event, but do not count `cpd_button` = `group` as a lead, because that is the free group link. Tell me if you cannot access Tag Manager.

## Report back
Give me both draft links, the result of each check, and anything you changed or could not do.
