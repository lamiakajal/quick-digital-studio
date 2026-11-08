# MongoDB Setup

The app uses MongoDB when `MONGODB_URI` is set. Without it, data goes to local JSON files, which is fine for
development but **temporary on Vercel**, so use MongoDB for the live site. MongoDB Atlas has a free tier that is more
than enough.

## 1. Create the database

1. Create a free account and a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. **Database Access:** create a database user (username and password).
3. **Network Access:** allow access from anywhere (`0.0.0.0/0`). Vercel uses changing IP addresses.
4. Click **Connect → Drivers** and copy the connection string, for example
   `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/`.
   Replace `<password>` with your real password (URL-encode special characters such as `@` or `#`).

## 2. Connect the project

Add to `.env.local` (and to the Vercel project's **Environment Variables**):

```bash
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/
MONGODB_DB=quick
```

Restart `npm run dev`. Open [http://localhost:3000/api/health](http://localhost:3000/api/health): it should now show
`"storage": "mongodb"`.

## 3. Indexes

The app creates the indexes it needs the first time a collection is used:

| Collection | Index | Purpose |
| ---------- | ----- | ------- |
| `messages`, `subscribers` | `id` (unique), `createdAt` | fast lookups and sorting |
| `subscribers` | `email` (unique) | makes duplicate subscribers impossible |

## 4. Check the data

Submit the contact form, then open **Browse Collections → quick → messages** in Atlas. You can also read messages
through the admin API:

```bash
curl http://localhost:3000/api/admin/messages -H "x-api-key: YOUR_ADMIN_API_KEY"
```

## Troubleshooting

| Problem | Fix |
| ------- | --- |
| `bad auth` | Wrong username or password in the URI |
| Connection timeout | Add `0.0.0.0/0` under Network Access |
| `/api/health` still says `file` | `MONGODB_URI` is empty or the dev server was not restarted |
