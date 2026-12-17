# CareerPath - Career Roadmap Generator

CareerPath is a small website I made to help students who aren't sure what to learn for a career. You pick a career, tick the skills you already know, say how many hours a week you can study, and it gives you a step by step roadmap of what is left to learn.

## How to run it

1. Extract the ZIP file.
2. Open `index.html` in Google Chrome, or use the **Live Server** extension in VS Code.

You don't need a backend, any installs or API keys. The internet is only needed if you want to open the learning resource links, because those go to other websites.

## Files

- `index.html` - the page structure
- `style.css` - the design and layout
- `script.js` - the working part (careers, skills, roadmap, saving)

## How to use it

1. Choose one of the six career tracks (Frontend, Full Stack, Data Scientist, AI / ML, Java, UI / UX).
2. Select the skills you already know.
3. Move the slider to set how many hours a week you can study.
4. Press **Generate my roadmap**.
5. Tick off milestones as you finish them and use the filter buttons (All / To learn / Completed) to change what you see.
6. Use **Export plan** to download your roadmap as a text file.
7. Use **Reset progress** at the top if you want to start again.

Your progress is saved with localStorage, so it will still be there after you refresh. It only works in the same browser and on the same address, and it can be lost if you clear your browser data.

## How it was made

It is built with plain HTML, CSS and JavaScript, no frameworks. All the careers, skills and learning links are written by hand inside `script.js`. The roadmap is made by simple rules: it looks at which skills you already know and works out what is left and how long it would take at your study pace.

So this is **not** an AI or machine learning model, even though one of the careers is AI / ML.

## Things to keep in mind

- The study times are only rough examples. Everyone learns at a different speed.
- The roadmaps are for beginners and are only a starting point. They don't guarantee a job.
- The website does not collect or send any personal details.