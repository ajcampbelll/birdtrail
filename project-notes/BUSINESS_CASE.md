# BirdTrail Business Case — AJ

## 1. The idea

BirdTrail could start with StFX students who like getting outside around Antigonish and want to try birdwatching. A trail map can show them where to walk, but finding out what birds were seen recently might mean asking around or looking through old posts. BirdTrail would let them compare places like Pomquet Beach and Keppoch Mountain before picking somewhere to go. They could also keep a journal of what they see. The basic features could stay free, while regular birders could pay for alerts about a species or location they follow. The first thing to test would be whether those alerts are useful enough for people to pay for.

## 2. Where IT creates value

BirdTrail changes operations by giving every sighting the same format. Each report has a species, location, date, and number seen. That makes it possible to filter reports instead of looking through individual posts. It could also improve marketing. For example, if people search for Pomquet Beach and regularly find no sightings, BirdTrail could recruit more contributors there. One way to test the value would be to ask people to choose a birdwatching spot using both BirdTrail and their usual method. Then compare how long it takes and how confident they are in their choice.

## 3. Network effects

BirdTrail would have a one-sided network effect because the same people can read reports and post sightings. Someone might check the app before a walk and then add a report when they get home. Their report gives the next person more information about where to go. The effect is local because reports in Antigonish are most useful to people who can visit those places.

In the Community Demo, the 5-birder scenario shows 4 simulated sightings across 2 locations and 3 species. The 50-birder scenario shows 48 sightings across 4 locations and 10 species. Pomquet Beach goes from zero reports to nine, so a beginner has more information when deciding whether to visit. To solve the cold-start problem, BirdTrail could recruit students and regular local birders to cover two spots first. A reasonable time to expand would be after both spots get fresh sightings for three weekends in a row.

## 4. Can it be copied? (the moat question)

A well-funded competitor could probably copy the basic website in a weekend. Search filters, a journal, and a participation demo are features a rival could build with the same AI tools. The first possible advantage is a reliable group of local contributors. That group is valuable because the reports stay current. It would be rare only if those birders regularly cover places that other services miss. A rival could invite the same people, but building a habit of reporting might take months. A local birding group could also share similar information, so there is a substitute.

The second possible advantage is a history of reliable local sightings. This would be valuable because several seasons of reports could show patterns that a few recent sightings cannot. The history would be rare if it covered trails or times of year that other sources miss. A competitor starting from scratch could collect new reports right away, but building a comparable record could take several seasons. If similar records are already public, that advantage is weaker. BirdTrail’s strongest potential advantage is the combination of regular contributors and the local history they build over time.

## 5. Cloud and operations

A real version could use a managed sign-in service (SaaS) for account access and password recovery. Managed app hosting and a shared database (PaaS) could store sightings and make them available to other users. A hosted payment service could handle checkout and refunds if BirdTrail added a paid plan. The project log’s real-version table also covers security, moderation, backups, and support.

If the database went down, BirdTrail could show the last available reports with a timestamp and let users save a draft to post later. If the provider raised prices, regular exports in a standard format would make it easier to compare providers and move the data.

## 6. Risks and ethics

Publishing the exact location of a nest could attract enough visitors to disturb the birds. BirdTrail could hide sensitive locations or show only the general area. A real version could limit the information it collects to what users need for an account and what they choose to share. Users could keep their journals private and delete entries. Incorrect sightings could also send people to the wrong place, so the app could let people flag a report and show when it is under review.


Ai Use : I used ChatGPT to brainstorm and organize ideas for the business case

AI use: [Name the AI tools actually used on this business case and describe what they helped with.]
