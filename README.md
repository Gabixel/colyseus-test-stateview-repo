# colyseus-test-stateview-repo

Steps:

- `npm install` both `/client` and `/server`
- make a copy of `example.env.development` as `.env.development` (for the correct server port, `3001`)
- `npm run dev` on client, `npm run start` on server
- join with at least **one** browser window (to reproduce the client bug)
- Click the buttons (slowly) in order:
  - "Assign playing-user objects"
  - "Hands some cards"
  - "Pick cards for everyone"
  - "Do quirky stuff" (see console after this action)
