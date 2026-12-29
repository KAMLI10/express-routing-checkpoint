# Express (Routing) Checkpoint

A website with three pages: Home, Our Services and Contact us.

- **Express** handles the server and the routes
- **Custom middleware** (`middleware/workingHours.js`) checks the time of each request
- **EJS** is the template engine, with a shared navbar
- **CSS** is in `public/style.css`

The website is available Monday to Friday, from 9:00 to 17:00 (time of the computer running the server). Outside these hours, every page shows "We are closed".

## Run

```bash
npm install
npm start
```

Then open http://localhost:3000. Use `npm test` to check the opening hours.
