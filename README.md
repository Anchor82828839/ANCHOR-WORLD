# ⚓ ANCHOR — Writer

A custom ChatGPT-inspired website with a controlled, creator-written answer library.

## What is included

- Dark cinematic background with red, orange, and blue lighting.
- Your supplied anchor emblem as the website logo.
- A GIF background slot (`assets/background.gif`).
- Responsive chat layout and message bubbles.
- WRITER name and animated ANCHOR badge.
- Animated “Looking for the message...” thinking indicator.
- Smooth character-by-character response typing.
- Weekly community question board.
- Individually colored, warmly glowing question buttons.
- Clicking a question sends it to Writer immediately.
- Custom questions receive the exact restricted response.
- Separate answer scripts and a single color configuration file.
- About dialog and mobile layout.

## Quick GitHub setup

1. Download and extract the ZIP.
2. Open the `ANCHOR` folder.
3. Add your GIF to `assets/` and name it **background.gif**.
4. Open the folder in VS Code (or another code editor).
5. Test locally using VS Code Live Server, or run `python -m http.server 8000` from this folder and open `http://localhost:8000`.
6. Create a GitHub repository and upload the **contents** of the ANCHOR folder (not the ZIP).
7. In the repository, go to **Settings → Pages**.
8. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
9. Wait for GitHub Pages to publish the site.

## Add a question and answer

Create a new file in `answers/`, for example `answers/my-question.js`:

```js
export default {
  question: "The question people can type or click",
  color: "green",
  answer: "Your custom answer goes here."
};
```

Then register it in `answers/index.js`:

```js
import myQuestion from "./my-question.js";
export const answers = [hello, codeList, whatIsAnchor, howToAsk, myQuestion];
```

`question` is both the text Writer matches against and the label shown on the weekly board. Case and punctuation differences are ignored. `answer` is the response Writer types out. `color` controls the question button glow. You no longer need a `search` array.

Available colors: `orange`, `blue`, `red`, `purple`, `green`.

## Change the site's colors

Edit only `styles/colors.css`. Change the CSS variables to recolor the site.

## Add your background GIF

Put your own GIF in `assets/` and name it exactly `background.gif`. The CSS already uses that path. If the GIF is missing, the dark gradient fallback still appears.

## Important: admin access

This version is a static GitHub Pages website. It can show approved questions and restrict public visitors to saved answers, but it cannot securely identify admins or safely let admins edit published answers by itself. A real admin login/editor requires a backend with server-side authentication. Do not put an admin password or secret API key in frontend JavaScript.
