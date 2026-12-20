# Family Christmas Games

The TV is the host and everyone's phone is their controller. There are 14 games: Millionaire, The Chase, Catchphrase, Lingo, Countdown, Price is Right, Pointless, The 1% Club, Connect 4, Family Fortunes, Blankety Blank, Hangman, Guess the Country and Mastermind. Up to 8 players, playing as individuals or in 2–4 teams.

## Put it online (GitHub Pages, free)
1. Create a new **public** repo on GitHub, e.g. `xmas-games`.
2. Use **Add file → Upload files** to add `index.html`, `app.js`, `questions.js` and `words.txt`, then commit.
3. Go to **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save**.
4. After about a minute the site is live at `https://<your-username>.github.io/xmas-games/`.

## On the night
- Open the site on the TV, or on a laptop plugged into the TV by HDMI (the most reliable option), and press **Host on this screen**.
- Everyone scans the QR code. Their phones open straight into the game.
- Pick Individual or Teams in the lobby, then pick a game.
- The first person to join is the **captain 👑**. Their phone gets the Next/Start buttons, so nobody has to sit at the TV. Space bar on the laptop does the same.
- If a phone locks or drops out, just reopen the page. It rejoins as the same player with their score kept.
- Overall scores carry across games until you press Reset scores or refresh the TV.

## Change the questions
Everything is in `questions.js`. The prices (Price is Right) and survey numbers (Pointless, Family Fortunes) are made up or approximate, so edit them to taste. Put the correct answer first in each option list (the game shuffles them). Then upload the edited file to GitHub again.

Don't open `index.html` straight from your computer by double-clicking it. It needs to be served from GitHub Pages (or any web host) for the QR link and dictionary to work.
