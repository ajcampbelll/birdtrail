# BirdTrail Project Log

- **Student:** AJ Campbell
- **Startup name:** BirdTrail
- **Live site link:** https://ajcampbelll.github.io/birdtrail/

## Work sessions

I put these entries together from the project prompts, testing, and commit history.

### Session — November 27, 2026 — Driver: AJ

- **Goal:** Start the BirdTrail prototype.
- **Key prompt:** “i want a bird app”
- **What worked:** The first version had searchable sample sightings, a journal saved in the browser, and a community demo that compares 5, 20, and 50 birders.
- **What broke and how it was handled:** The local browser wouldn’t open for the first test. The JavaScript checks ran separately, and the features were tested in a browser after the site went live.
- **Committed?** No. This version was built locally and committed during publishing.

### Session — November 27, 2026 — Driver: AJ

- **Goal:** Set up the GitHub repository, publish the app, and check that people could use it.
- **Key prompt:** “please simply finish this for me following the rubric and tell me if you need anything else”
- **What worked:** The files and project notes went onto the `main` branch. After publishing, the live site was tested by searching for chickadees, applying a location filter, saving and removing a sample Mallard sighting, and switching to the 50-birder demo.
- **What broke and how it was fixed:** The repository had the files, but there was no link to use the app yet. GitHub Pages was set to publish from `main` and `/ (root)`. The live URL was verified and added to the log.
- **Committed?** Yes. [Add BirdTrail prototype and project notes](https://github.com/ajcampbelll/birdtrail/commit/9cd03b0922a00a61f5870f99b6de12a5aa03c97a) and [Record live BirdTrail URL and verified prototype checks](https://github.com/ajcampbelll/birdtrail/commit/da21745f248463f54537d81c878ee3afac193bd6).

### Session — November 27, 2026 — Driver: AJ

- **Goal:** Check the project notes against the instructor’s template.
- **Key prompt:** “follow this exactly rubric for the business case and project log”
- **What worked:** The business case headings were checked against the template, and the log was updated with details about what a real version would need.
- **What needed fixing:** The reflection section had general directions. The three questions from the instructor’s template were added.
- **Committed?** Yes. [Align project log with rubric and document verified work](https://github.com/ajcampbelll/birdtrail/commit/c0cbd012e07a3b4a46a087cef779d080a4d952a2).

### Session — November 27, 2026 — Driver: AJ

- **Goal:** Finish the reflection and make the publishing steps easier to follow.
- **Key prompt:** “i need you to redo the project log part for me talking about github mehcanics”
- **What worked:** The reflection was organized around the three questions, using the live site, sample reports, and GitHub Pages setup as examples.
- **What needed fixing:** The earlier draft didn’t explain why the project has two links. This revision explains what someone sees when they open the repository and when they open the website.
- **Committed?** Yes. `Complete BirdTrail project log and reflection`.

## Things that broke (running list)

| Date | What went wrong | What we tried | What finally fixed it |
| --- | --- | --- | --- |
| November 27, 2026 | The local browser wouldn’t open for the first test. | Ran JavaScript checks for the main interactions. | Tested the search, journal, and demo in a browser on the published site. |
| November 27, 2026 | The files were in the repository, but there was no live website link yet. | Checked the GitHub Pages publishing settings. | Published from `main` and `/ (root)` and opened the live site to verify it. |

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

## Reflection

### 1. What surprised you most about building software with AI?

What surprised me was how far a short prompt could go. I asked for a bird app, and the first version had a way to search sightings, a journal, and a demo about what happens when more people use the app. The demo helped me explain the idea in a way a list of features couldn’t. At five birders, it shows four sample reports from two locations. At fifty birders, it shows forty-eight sample reports from four locations. That made the network effect from class easier to picture. A birder gets more out of the app when other people nearby share useful reports.

### 2. Which parts were easy, and which were hard? Why do you think that is?

The easiest part was deciding what I wanted the app to do. I wanted people to be able to look up birds around Antigonish and keep a record of what they saw. The harder part was understanding how the files on GitHub became a website. A commit saves a version of the files in the repository. GitHub Pages uses the files from the `main` branch to publish the site. The first local browser test also didn’t work, so the features were checked in a browser after publishing. The difference between the two links made more sense once the app was live. The repository shows the files and notes, and the Pages link opens the app.

### 3. If a competitor had the same AI tool, how long would it take them to copy your site?

I think someone with the same tool could build a similar prototype in a weekend. They could make search filters and a journal, then use sample sightings to show how everything works. It would take longer to get people to share real reports week after week. A competitor could make a page for Pomquet Beach quickly, but they would need people to visit and record what they saw there. A history of sightings across different seasons would take even longer to build. If I were turning BirdTrail into a business, I would focus on getting regular reports at a couple of local spots first. That would give people a reason to come back before their next walk.
