# PurpleLore

A fan-made trivia game for Minnesota Vikings fans: 15 multiple-choice questions, from easy to really hard, finished in a few minutes. One person plays on a phone, and the questions are short enough to read aloud so a group can answer together. At the end there is a score, a title from "Bandwagon" to "Bud Grant", and a share text that gives away no answers.

Play it at <https://areflectionofyou.github.io/PurpleLore/>.

A fan-made game. Not affiliated with or endorsed by the Minnesota Vikings or the NFL.

## How it's built

PurpleLore is the first game on [LoresCore](https://github.com/AReflectionOfYou/LoresCore), the shared engine for the Lore games. This repo holds only what is about the Vikings:

| Path | What it is |
|---|---|
| `quiz.js` | The 15 questions, their facts and sources, the score titles, the caption and the notice. The format is in LoresCore's `docs/QUIZ_FORMAT.md`. |
| `index.html` | The page. It loads `quiz.js` and the engine. |
| `icon.svg` | The game's icon: an open book. No team marks. |
| `lores-core/` | A copy of the LoresCore engine. `lores-core/VERSION` says which release. Don't edit it here; change LoresCore instead. |
| `docs/sources.md` | Every source link, opened and checked, with the date. |
| `tests/browser-acceptance.mjs` | Plays the game in headless Chromium at phone sizes and checks every screen. |

It is plain HTML, CSS and JavaScript. To try it on your Mac, double-click `index.html`.

## Changing a question

1. Edit `quiz.js`. Keep each question short enough to read aloud, with four options, a one-sentence fact, and at least two source links.
2. Open each new source link and confirm it supports the answer and the fact. Record it in `docs/sources.md` with the date.
3. Run the check in Terminal, in this folder: `node lores-core/check-quiz.js`. It says "is ready" or lists each problem.
4. Double-click `index.html` and play the changed question.
5. In GitHub Desktop, commit to a new branch, push, and open a pull request. The **Quiz check** runs on it; merge when it is green.

## Updates to the engine

Each Monday the **Update LoresCore** workflow checks for a newer LoresCore release. If there is one, it opens a pull request called "Update LoresCore to …", with the release notes and the quiz check's result. Nothing changes until you merge it. To try it first: in GitHub Desktop, switch to the pull request's branch, choose **Repository > Show in Finder**, and double-click `index.html`.

GitHub pauses this weekly check after 60 days with no commits, and emails a warning first. To switch it back on, open the repo on github.com, then **Actions > Update LoresCore > Enable workflow**. You can also click **Run workflow** there at any time.

## Publishing

Claude did all three steps on December 24, 2026; they are here so you can check them or do them again for another game.

1. In GitHub Desktop: **File > Add Local Repository**, pick the `PurpleLore` folder, and click the link to create a repository. Commit to **main**, click **Publish repository**, choose **AReflectionOfYou**, and untick **Keep this code private**.
2. On github.com, open the repo, then **Settings > Pages**. Choose **Deploy from a branch**, pick **main** and **/ (root)**, and click **Save**. The game appears at the address above after a minute or two.
3. In **Settings > Actions > General**, under **Workflow permissions**, tick **Allow GitHub Actions to create and approve pull requests** and click **Save**, so the weekly update can open its pull request.

The game is listed on the [Lores page](https://areflectionofyou.github.io/lores/) through one entry in `lores/games.js` in the `AReflectionOfYou.github.io` repo.

## License

Code is under the [MIT License](LICENSE). The questions, facts, text and icon are under [CC BY 4.0](LICENSE-CONTENT). Team and player names appear only as facts; no team logo, mark or picture of a person is used.
