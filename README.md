# GraphQL Profile

A small profile page for the Reboot01 learning platform. You log in with your platform account, and it pulls your data from their GraphQL API and shows your XP, level, skills and audit ratio. The charts are plain SVG that I draw in JavaScript, so there are no frameworks and no chart libraries.

![Profile page](docs/screenshots/profile.png)

The screenshot uses sample data.

## What it does

- Logs you in with a username or email and password. The server sends back a JWT, which is kept in localStorage and sent along with every GraphQL request.
- Shows your basic details: username, email, name and campus.
- Shows your current level and total XP.
- Draws three charts: XP over time as a line, audits done versus received as bars, and one ring per skill.
- Uses hash routes. The login page is at the root and the profile page is at `#profile`. If there is no token, the profile page sends you back to login.
- Has loading and error states, and escapes everything that comes from the API before putting it in the page.

## Running it

There is no build step. It uses ES modules, so you need to serve it over HTTP instead of opening index.html directly.

```bash
git clone https://github.com/Keerthi-1412/GraphQL-main.git
cd GraphQL-main
python3 -m http.server 8000
```

Then open http://localhost:8000 and log in with your Reboot01 credentials. `npx serve .` works too.

| Login | Profile |
|---|---|
| ![Login](docs/screenshots/login.png) | ![Profile](docs/screenshots/profile.png) |

## Example query

This is roughly what the main profile query looks like:

```graphql
query {
  user {
    login
    auditRatio
    totalUp
    totalDown
    timeline: transactions(where: { type: { _eq: "xp" } }) {
      amount
      createdAt
      path
    }
  }
}
```

The real queries in `js/api.js` also filter out the piscine projects, pick up skill transactions with a regex, and sum total XP with an aggregate.

## Project layout

```text
index.html
css/style.css
js/
  app.js       starts the app
  router.js    hash routing and the login check
  auth.js      login form
  api.js       sign in and GraphQL queries
  state.js     token storage and profile data
  views.js     login, profile, loading and error pages
  charts.js    the SVG charts
```

## Notes

The API URLs and the module path used for level and XP (`/bahrain/bh-module`) are hardcoded in `js/api.js`. If you are on a different campus you will need to change them.
