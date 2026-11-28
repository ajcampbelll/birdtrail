# BirdTrail Project Log

- **Student:** AJ
- **Startup name:** BirdTrail
- **Live site link:** https://ajcampbelll.github.io/birdtrail/

## Work sessions

The entries below were reconstructed from the actual prompts, test results, and GitHub commits.

### Session — November 27, 2026 — driver: AJ

- **Goal for this session:** Pick a bird app and build a prototype for BSAD 281.
- **Key prompt to ChatGPT:** “not campus swap i want a bird app”
- **What worked:** ChatGPT built BirdTrail with searchable sample sightings, a journal saved in the browser, and a demo that compares participation at 5, 20, and 50 birders. JavaScript checks passed for filtering, journal persistence and removal, and the simulation.
- **What broke, and how it was handled:** The first local browser test could not launch Chromium. ChatGPT checked the JavaScript behavior locally and later ran the full interaction checks on the live site.
- **Committed?** The prototype was built locally in this sitting. It was committed during the publishing session.

### Session — November 27, 2026 — driver: AJ

- **Goal for this session:** Publish BirdTrail on AJ’s GitHub account and test the live site.
- **Key prompts to ChatGPT:** “completelty disconeect from rsnipes this is a new project” and “okok it should be signed in as aj now i am really stressed and confused can u please simply finish this for me following the rubric and tell me if you need anything else”
- **What worked:** AJ connected the correct account and completed device verification. ChatGPT created the public repository, enabled GitHub Pages, then tested search, the location filter, saving and removing a Mallard sighting after a reload, and the 50-birder demo.
- **What broke, and how it was fixed:** GitHub initially showed a different account. Repository setup continued after AJ connected his own account and the new repository owner was verified.
- **Committed?** Yes. [Add BirdTrail prototype and project notes](https://github.com/ajcampbelll/birdtrail/commit/9cd03b0922a00a61f5870f99b6de12a5aa03c97a) and [Record live BirdTrail URL and verified prototype checks](https://github.com/ajcampbelll/birdtrail/commit/da21745f248463f54537d81c878ee3afac193bd6).

## Things that broke (running list)

| Date | What went wrong | What we tried | What finally fixed it |
| --- | --- | --- | --- |
| November 27, 2026 | GitHub initially connected a different account. | Checked the connected account and confirmed who should own the project. | AJ connected and verified his own account. The new repository owner was confirmed as `ajcampbelll`. |
| November 27, 2026 | The local Chromium browser could not launch. | Ran separate JavaScript checks for the main interactions. | Completed the browser test on the published GitHub Pages site. |

## What a real version would need

| Feature we faked or skipped | Why a real company would need it | How hard / expensive? |
| --- | --- | --- |
| Accounts | Birders could sign in, recover access, and see their own journal across devices. | Medium. A managed sign-in service (SaaS) reduces setup. Costs may grow with active accounts. |
| Shared sightings and app hosting | Birders could browse reports that others submit. Today the journal is browser-local and the public feed uses sample reports. | Medium. A managed app host and database (PaaS) would charge for hosting, storage, and usage. |
| Payments | A paid plan would need checkout, receipts, and refunds. | Medium. A hosted payment provider would charge transaction fees. |
| Security | Account and database access rules would protect private journals and prevent users from editing someone else’s reports. | Medium to high. Budget developer time to build and test permissions and restrict repeated requests. |
| Moderation and sensitive locations | Flagging and review would help catch false reports. Location masking would help protect sensitive species. | Medium to high. Build a review queue and budget for ongoing human review. |
| Backups and recovery | Recent observations and journal entries could be restored if the database fails or records are accidentally lost. | Medium. Budget for backup storage and time to run and test restores. |
| Customer support | Birders would need somewhere to report account trouble or request removal of their data. | Low to set up. Staff time grows as requests increase. |
| Mobile app | Offline logging could help birders in places with limited reception. The current prototype already works through a browser. | Medium to high. A dedicated app adds development, device testing, and maintenance work. |

## Reflection (fill in at the end)

Aim for 300–500 words total.

1. What surprised you most about building software with AI?
2. Which parts were easy, and which were hard? Why do you think that is?
3. If a competitor had the same AI tool, how long would it take them to copy your site?
