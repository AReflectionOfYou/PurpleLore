# Work Package: PurpleLore, a one-time trivia game for Minnesota Vikings fans

**Owner:** Michael A. Heroux
**Date:** December 24, 2026
**Target:** `AReflectionOfYou/PurpleLore` at `~/GitHub/AReflectionOfYou/PurpleLore` (new repo, public)

## Goal

Build a small phone game that tests how well someone knows the Minnesota Vikings: 15 multiple-choice questions, easy to really hard, finished in a few minutes, with a score to compare and share. It is an experiment with a new kind of game for A Reflection of You. It starts with a well-known topic before trying custom ones. If people like it, more games follow under the same "Lore" name, and LoresCore keeps the list of ideas in `docs/FUTURE_GAMES.md`.

## Background

Mike is a bit of a Vikings fan and knows others who are. He pictures someone getting this out at a gathering to see who knows the most. One person plays on a phone, but the questions are short enough to read aloud so a group can answer together.

A Reflection of You is a set of small static web apps on GitHub Pages. This is the first game built on `AReflectionOfYou/LoresCore`, the shared engine for the Lore games.

**Build LoresCore first.** Its spec is `docs/specs/2026-12-24-lores-core.md` in that repo. Don't start this one until LoresCore 0.1.0 is released.

## Decisions already made

- **Built on LoresCore.** The screens, scoring, share text and quiz check all come from the core. This repo holds only what is about the Vikings. If the game needs something the core lacks, add it to the core, not here.
- **One-time game, not a daily puzzle.** Everyone gets the same 15 questions. It can be replayed, but nothing changes from day to day.
- **15 questions in three tiers of five:** easy, then the famous eras, then deep cuts. Always in that order.
- **Four options per question, short wording, no long setups,** so a question can be read aloud.
- **Individual play on one phone, very simple, nothing fancy.** Not a multi-phone party game; that would need a server.
- **Every answer has a citable source,** shown after the question is answered.
- **Share-out, Wordle style:** the score, then three rows of five squares, green or not. It never reveals a question or answer, so the next person can play fresh.
- **Score titles,** from "Bandwagon" at the bottom to "Bud Grant" at the top.
- **The name is "PurpleLore," the first of a "Lore" series.** "Lore" is the shared suffix for these trivia games, the way "Fables" is for the Collegeville puzzles. "Fables" itself stays with Collegeville. "Bragging Rights" was rejected as too long, and the "of You" pattern isn't needed here. "Vikings" stays out of the game's name, address and icon, so it doesn't look like an official team product. Plain text can say what the game is about.
- **The Lore games get their own top-level panel on the A Reflection of You home page,** which leads to a page listing them. Listing each game on the home page was rejected because it would clutter the page as the series grows. U Lab was also set aside: it is for apps whose scope or usefulness is still in question, and these are clear.
- **A caption on the start screen** gives a little background and says why the game has its name, as in every Lore game.
- **No team branding.** No logo, horned-helmet art, uniform design, wordmark or NFL shield, no team fonts, and nothing that looks official.
- **An unaffiliated notice** appears on the start and results screens: "A fan-made game. Not affiliated with or endorsed by the Minnesota Vikings or the NFL."
- Standing policies in CLAUDE.md apply. For this job, policy 3 (no photos or likenesses of real people) means no player or coach pictures, drawn or photographed. Names in text are fine.

## Deliverables

1. **The game,** as a static site: `index.html`, a copy of `lores-core/` from the 0.1.0 release, `quiz.js` and an original icon with no football-team imagery. No other game code.
2. **The question bank,** in `quiz.js`, in the format LoresCore documents in `docs/QUIZ_FORMAT.md`. It holds the 15 questions below word for word, the score titles, and:
   - Name: PurpleLore
   - Intro: "15 questions for Minnesota Vikings fans, from easy to really hard."
   - Caption: "Purple is what Minnesota Vikings fans wear, and lore is what they pass down: the great teams, the heartbreaks and the stories everyone tells. The team's name isn't in the title because a fan made this, not the team."
   - Address: `https://areflectionofyou.github.io/PurpleLore/`
   - Tier names: Easy, Famous eras, Deep cuts
   - Notice: the unaffiliated notice above
   - Links required per question: 2
3. **A passing quiz check,** run with `node lores-core/check-quiz.js`, and run by a workflow on every pull request.
4. **A source check before release.** Open every source link and confirm the page supports the answer and the fact. Record the result and date in `docs/sources.md`. If a link is dead or doesn't support the answer, find a better source of the same quality. If the fact itself is in doubt, tell Mike; don't quietly change the question.
5. **Repo basics:** the LoresCore update workflow from its template, `README.md`, `LICENSE`, `LICENSE-CONTENT`, and GitHub Desktop and github.com steps for Mike to publish the repo and turn on GitHub Pages.
6. **A Lores panel on the home page, and a Lores page behind it,** both in the existing repo `AReflectionOfYou/AReflectionOfYou.github.io` (`~/GitHub/AReflectionOfYou/AReflectionOfYou.github.io`), on a branch of their own, published once the live game passes its tests.
   - **The panel:** a new top-level panel headed "Lores", alongside Make Memories, Keep Memories and Understanding Each Other. It has one line of introduction ("Short trivia games about the places, teams and people we know by heart.") and a single card that opens the Lores page. No game is listed by name, so the panel stays the same size however many games there are. Follow the way `index.html` and `products.js` build the other panels, and update the instructions at the top of `products.js` and in the README.
   - **The Lores page:** `lores/index.html`, at `https://areflectionofyou.github.io/lores/`, in the home page's style, with a link back. It lists each game with its icon, name, caption and a **Play now** link, built from a short list in `lores/games.js`. Adding a game means adding one entry there and its icon in `icons/`. The first entry is PurpleLore, with the caption above.

### Score titles

| Score | Title |
|---|---|
| 0–3 | Bandwagon |
| 4–7 | Tailgater |
| 8–11 | Season Ticket Holder |
| 12–14 | Team Captain |
| 15 | Bud Grant |

### Question bank

The correct option is in bold. Keep the options in this order.

#### Tier 1: Easy

**1. What stadium do the Vikings call home?**
- Options: A) Target Field; **B) U.S. Bank Stadium**; C) Lambeau Field; D) Huntington Bank Stadium
- Fact: The Vikings moved into U.S. Bank Stadium, in Minneapolis, for the 2016 season.
- Sources: [Vikings.com, 10 seasons at U.S. Bank Stadium](https://www.vikings.com/news/us-bank-stadium-10-seasons-top-moments-memories); [EBSCO, Minnesota Vikings](https://www.ebsco.com/research-starters/sports-and-leisure/minnesota-vikings)

**2. Two drumbeats, a clap, and then Vikings fans shout what word?**
- Options: A) Valhalla; B) Victory; **C) Skol**; D) Thunder
- Fact: The chant arrived with the new stadium in 2016 and was borrowed from fans of Iceland's national soccer team.
- Sources: [FOX 9, how the Skol chant came to be](https://fox9.com/news/how-the-vikings-signature-skol-chant-came-to-be); [Vikings.com, the Skol chant](https://www.vikings.com/news/vikings-skol-chant-stirs-emotion-in-locker-room-iceland-17747114)

**3. What was the nickname of the Vikings' great defensive line of the late 1960s and 1970s?**
- Options: **A) Purple People Eaters**; B) Steel Curtain; C) Fearsome Foursome; D) Doomsday Defense
- Fact: The famous four were Alan Page, Carl Eller, Jim Marshall and Gary Larsen.
- Sources: [Vikings.com, Alan Page's MVP season](https://www.vikings.com/news/alan-page-nfl-mvp-honor-50-years-later); [KARE 11, the Purple People Eaters look back](https://www.kare11.com/article/sports/nfl/vikings/purple-people-eaters-reflect-back-on-defensive-dominance/89-3ce4c720-e326-47e1-b5c8-39e521103d1f)

**4. Which rookie caught 17 touchdown passes for the Vikings in 1998?**
- Options: A) Cris Carter; B) Jake Reed; C) Percy Harvin; **D) Randy Moss**
- Fact: Moss led the whole league in touchdown catches that year and broke the rookie record, which had been 13.
- Sources: [Pro Football Hall of Fame, Randy Moss](https://www.profootballhof.com/players/randy-moss/stats/); [Vikings.com, Ring of Honor: Randy Moss](https://vikings.com/news/ring-of-honor-randy-moss)

**5. How many Super Bowls did the Vikings play in during the 1970s?**
- Options: A) Two; B) Three; **C) Four**; D) Five
- Fact: They lost all four: to Kansas City, Miami, Pittsburgh and Oakland.
- Sources: [Sports Illustrated, Vikings Super Bowl appearances](https://www.si.com/nfl/2018/01/08/minnesota-vikings-super-bowl-appearances); [Star Tribune, the four Super Bowl losses](https://www.startribune.com/article/472530553)

#### Tier 2: Famous eras

**6. Who caught the last-second touchdown known as the Minneapolis Miracle?**
- Options: A) Adam Thielen; **B) Stefon Diggs**; C) Kyle Rudolph; D) Laquon Treadwell
- Fact: Case Keenum's 61-yard touchdown pass beat New Orleans 29–24 in a January 2018 playoff game.
- Sources: [NFL.com, Diggs' last-second touchdown](https://www.nfl.com/news/stefon-diggs-last-second-td-caps-vikings-wild-win-0ap3000000906708); [ESPN, game recap](https://www.espn.com/nfl/recap/_/gameId/400999180)

**7. The 1998 Vikings went 15 and 1. Which team knocked them out in the NFC Championship Game?**
- Options: A) Green Bay Packers; B) Dallas Cowboys; C) San Francisco 49ers; **D) Atlanta Falcons**
- Fact: Kicker Gary Anderson, perfect all regular season, missed late in the game, and Atlanta won 30–27 in overtime.
- Sources: [NFL.com, 100 Greatest Teams: 1998 Vikings](https://nfl.com/100/originals/100-greatest/teams-38); [ESPN, Vikings timeline](https://www.espn.com/nfl/s/timeline/vikings/1.html)

**8. In 2007, rookie Adrian Peterson set an NFL record for rushing yards in one game. How many?**
- Options: A) 276; **B) 296**; C) 316; D) 336
- Fact: He had only 43 yards at halftime against San Diego, then ran for 253 in the second half.
- Sources: [Pro Football Hall of Fame, Peterson sets rushing mark](https://profootballhof.com/news/peterson-sets-rushing-mark); [Pro Football Reference, single-game rushing leaders](https://www.pro-football-reference.com/leaders/rush_yds_single_game.htm)

**9. After football, Hall of Famer Alan Page went on to serve as what?**
- Options: **A) Minnesota Supreme Court justice**; B) Mayor of Minneapolis; C) United States senator; D) University of Minnesota president
- Fact: Page was also the first defensive player named the NFL's Most Valuable Player, in 1971.
- Sources: [Pro Football Hall of Fame, Alan Page](https://www.profootballhof.com/players/alan-page/); [Vikings.com, Hall of Famer: Alan Page](https://vikings.com/news/hall-of-famer-alan-page); [Hall of Fame, Page's career highlights](https://www.profootballhof.com/players/alan-page/highlights/)

**10. In 1989 the Vikings made a blockbuster trade for Herschel Walker. Which team sent him?**
- Options: A) New York Giants; B) Philadelphia Eagles; **C) Dallas Cowboys**; D) Houston Oilers
- Fact: The Hall of Fame calls it the largest trade in NFL history, and Dallas used the draft picks to help build a dynasty.
- Sources: [Pro Football Hall of Fame, the NFL's largest trade](https://profootballhof.com/news/the-nfl-s-largest-trade); [NFL.com, boon for Cowboys, bust for Vikings](https://www.nfl.com/news/herschel-walker-trade-boon-for-cowboys-bust-for-vikings-0ap3000000407775)

#### Tier 3: Deep cuts

**11. Who coached the Vikings before Bud Grant?**
- Options: A) Jerry Burns; B) Les Steckel; C) Jim Finks; **D) Norm Van Brocklin**
- Fact: Van Brocklin was the team's first head coach, hired in January 1961. Grant took over in March 1967.
- Sources: [Vikings.com, franchise timeline](https://www.vikings.com/history/franchise-timeline); [Pro Football Hall of Fame, Vikings team history](https://profootballhof.com/teams/minnesota-vikings/team-history)

**12. In 1964, Jim Marshall picked up a fumble and ran 66 yards the wrong way. Who were the Vikings playing?**
- Options: **A) San Francisco 49ers**; B) Chicago Bears; C) Los Angeles Rams; D) Detroit Lions
- Fact: The run gave San Francisco a safety, but the Vikings still won 27–22.
- Sources: [ESPN Classic, Marshall runs it back the wrong way](https://www.espn.com/classic/s/moment001025marshall.html); [Pro Football Hall of Fame, Oops](https://profootballhof.com/news/oops)

**13. Which Vikings quarterback threw seven touchdown passes in one game in 1969?**
- Options: A) Fran Tarkenton; B) Gary Cuozzo; **C) Joe Kapp**; D) Bob Lee
- Fact: Kapp tied the NFL record in a 52–14 win over the Baltimore Colts.
- Sources: [Pro Football Hall of Fame, seven touchdown passes in a game](https://www.profootballhof.com/football-history/seven-td-passes-in-a-game/); [Pro Football Reference, box score](https://www.pro-football-reference.com/boxscores/196909280min.htm); [Vikings.com, Joe Kapp](https://www.vikings.com/news/joe-kapp-quarterback-mourn-passing)

**14. Longtime Vikings kicker Fred Cox helped invent which toy?**
- Options: A) The Frisbee; **B) The Nerf football**; C) The Wiffle ball; D) The Super Ball
- Fact: Cox also scored 1,365 points for the Vikings, all between 1963 and 1977.
- Sources: [Vikings.com, Fred Cox](https://www.vikings.com/news/vikings-mourn-passing-of-legendary-kicker-nerf-football-inventor-fred-cox); [ESPN, Fred Cox](https://www.espn.com/nfl/story/_/id/28132640); [MPR News, Fred Cox](https://www.mprnews.org/story/2019/11/21/fred-cox-former-vikings-kicker-dies-at-age-80)

**15. In what city did the Vikings play their very first game, a 1961 preseason game?**
- Options: **A) Sioux Falls, South Dakota**; B) Fargo, North Dakota; C) Duluth, Minnesota; D) Des Moines, Iowa
- Fact: They lost to the Dallas Cowboys, 38–13, on August 5, 1961.
- Sources: [Vikings.com, team timeline](https://www.vikings.com/team/legends/timeline); [MNopedia, Vikings timeline](https://mnopedia.org/node/12181)

## Acceptance tests

1. Open the live address on an iPhone and play through. Fifteen questions appear one at a time, easy to hard, with no zooming or sideways scrolling, and it takes only a few minutes. (Deliverable 1)
2. Answer one question right and one wrong. Each time you see which answer was right, a one-sentence fact, and source links that open the page they name. (Deliverables 1, 2)
3. Read three questions aloud to someone who can't see the screen. They can answer without asking you to repeat the setup. (Deliverable 2)
4. Finish with a known number right. The score, title and squares all match what you did, and each row matches its tier. (Deliverables 1, 2)
5. Share the result to yourself in Messages, and also paste it from **Copy results**. Both show "PurpleLore", your score, your title and three rows of squares, give away no answers, and the link opens a fresh game. (Deliverables 1, 2)
6. Look over every screen. There is no team logo, helmet, NFL mark or picture of a person. The caption is on the start screen, the unaffiliated notice is on the start and results screens, and "Vikings" is not in the game's name. (Deliverables 1, 2)
7. Open `docs/sources.md`. All 15 questions are listed with the date their sources were checked. (Deliverable 4)
8. Open <https://areflectionofyou.github.io/> on a phone and on a laptop. There is a Lores panel with one card, and PurpleLore is not listed on the home page itself. The card opens the Lores page, which shows PurpleLore with its caption, and **Play now** opens the game. The other panels look as they did before. (Deliverable 6)

## Out of scope

- Multiplayer, leaderboards, accounts, saved scores or daily questions.
- Changes to the shared engine, which belong in LoresCore, and other Lore games, including HankyLore.
- Listing the game in U Lab, or any home page change beyond the new panel.
- Rosters, current-season facts or anything else that goes out of date quickly.

## Assumptions and open questions

- **Assumption:** the repo is named `PurpleLore`.
- **Assumption:** the name is written as one word, "PurpleLore."
- **Assumption:** the three middle score titles, the score ranges, and saving "Bud Grant" for a perfect 15 are Claude's choices. Mike only discussed the top and bottom titles.
- **Assumption:** Mike has not yet reviewed the 15 questions one by one. He may swap some.
- **Assumption:** the answers were checked against search excerpts of these sources on December 24, 2026, not by reading every page in full. Deliverable 4 closes that gap.
- **Known source conflicts, avoided in the wording:** sources differ by a day on the Walker trade (October 12 or 13, 1989), and by several years on when the Nerf football was invented. Don't add those dates.
- **Assumption:** purple as a main color is fine, but avoid the team's purple-and-gold pairing so the game doesn't look official.
- **Not legal advice:** keeping to facts, leaving out team branding and adding the notice is the usual cautious approach, not a lawyer's opinion.
- **Assumption:** the caption's wording, the panel's introduction, and the `/lores/` address are Claude's choices.
- **Ask Mike before deciding:** any change to a question, answer or fact.

## Done checklist

- [ ] All acceptance tests pass (say which were run and how). *Tests 3 and 5 need Mike: see the Outcome.*
- [x] README updated for anything a user or maintainer needs to know.
- [x] Nothing committed that breaks a standing policy.
- [x] Any git steps for Mike given as GitHub Desktop actions.
- [x] Outcome section added at the bottom of this spec.
- [x] Reviewer run on the branch; anything serious fixed and the reviewer run once more; its final report saved in `docs/reviews/` and its verdict given to Mike.
- [x] Every source link opened and recorded in `docs/sources.md`.

## Outcome

**December 24, 2026.** PurpleLore is live at <https://areflectionofyou.github.io/PurpleLore/>. The Lores panel and the Lores page are live at <https://areflectionofyou.github.io/> and <https://areflectionofyou.github.io/lores/>.

**What was built**

- **The game:** `index.html`, `quiz.js` and `icon.svg`, plus an unmodified copy of `lores-core/` from the LoresCore 0.1.0 release. There is no other game code.
- **Questions:** all 15 are word for word as above, with options in the same order. A script compared them with this spec and found no differences.
- **Score titles:** Bandwagon (0–3), Tailgater (4–7), Season Ticket Holder (8–11), Team Captain (12–14) and Bud Grant (15).
- **Color and icon:** the color is a purple, `#5b3f8f`, with no gold. The icon is a white open book on that purple. Mike approved it on December 24, 2026.
- **Source check:** every link was opened on December 24, 2026. See `docs/sources.md`. All 15 questions pass and no fact was in doubt. Two links were dead and were replaced with sources of the same quality; no question, answer or fact changed.
  - Question 7: the NFL.com "100 Greatest Teams" page now returns 404. Replaced with NFL.com's article on the 1998 NFC Championship.
  - Question 15: the old MNopedia address now ends at a 404. Replaced with the same MNopedia article at its new address on mnhs.org.
- **Workflows:** **Quiz check** runs on every pull request and push. **Update LoresCore** runs weekly. Both are copied unchanged from the LoresCore templates. The setting that lets workflows open pull requests is turned on.
- **Home site:** a Lores panel with one card ("The Lore games", which opens the Lores page). The page is built from `lores/games.js`, and its first entry is PurpleLore, with its caption, its icon (`icons/purple-lore.svg`) and **Play now**. Adding a game takes one entry in `games.js`, plus its icon. The README and the instructions at the top of `products.js` explain this.
- **Additions not in the spec:** `tests/browser-acceptance.mjs`, which plays the game on disk or live, and the review report in `docs/reviews/`.

**Acceptance tests**

1. **Run on the live address** in headless Chromium at phone sizes from 320 to 390 wide, in light and dark. The 15 questions appear one at a time, in tier order, with no sideways scrolling, and the Start button fits without scrolling. Not yet tried on a real iPhone.
2. **Run:** after right and wrong answers, the right answer is marked in words, the fact is shown, and each source link opens in a new tab.
3. **Needs Mike:** reading questions aloud to someone.
4. **Run:** a game with 10 right scores "10 out of 15", titled "Season Ticket Holder". Its rows read Easy 5 of 5, Famous eras 3 of 5 and Deep cuts 2 of 5, matching the answers given.
5. **Partly run:** **Copy results** gives exactly the agreed shape ("PurpleLore: 10/15", the title, three rows and the address), with no question, option or fact in it. **Needs Mike:** sharing to Messages from an iPhone.
6. **Run:**
   - There are no images on the page apart from the tab icon, and no logo, helmet, NFL mark or person.
   - The caption is on the start screen, and the unaffiliated notice is on the start and results screens.
   - "Vikings" isn't in the name, address or icon.
7. **Run:** `docs/sources.md` lists all 15 questions with the date.
8. **Run live at 375 and 1280 wide:**
   - The home page has a Lores panel with one card, and PurpleLore isn't named on the home page.
   - The other panels have the same 10 cards as before.
   - The card opens the Lores page, which shows PurpleLore with its caption, and **Play now** opens the game.

The browser test passes 41 of 41 on disk and 41 of 41 live. The quiz check passes locally and on GitHub.

**Reviewer:** run twice.
- **First verdict:** merge after small fixes. Its questions about the icon approvals were answered (Mike approved both icons). The README wording and the back link's tap size were fixed.
- **Final verdict:** ready to merge, with no findings. The report is in `docs/reviews/2026-12-24-first-version.md`.

**Left for Mike:** acceptance tests 3 and 5 on a real iPhone, and looking over the questions one by one, since you may swap some.
