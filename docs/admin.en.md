[Home](../README.en.md)　/　[Deployment](deployment.en.md)　/　[User guide](user-guide.en.md)　/　**Administration**

[简体中文](admin.md)　·　**English**　·　[日本語](admin.ja.md)

# Administer your site

Administration is available on a [self-hosted installation](deployment.en.md). The public demo runs the front end only.

## Sign in and sign out

If the service generated a password, run this command in a private terminal in the project directory. Keep the output out of issues, screenshots and chats.

```sh
docker compose exec guide cat /data/initial-admin.txt
```

1. Open the profile menu → **Admin sign-in** and enter your password.
2. **Food guide** returns to browsing with the session still active. Reopen the profile menu → **Administration** to manage the site again.
3. Choose **Switch to user** to sign out. Sessions last up to eight hours.

To change the password, set `ADMIN_PASSWORD` to 12–256 characters in `.env` and run `docker compose up -d`. Changing it ends previous sessions. Removing the variable later keeps the current database password.

## Edit an entry

In **Manage foods**, search for “Pork rib soup” and select the name or pencil. Edit **Example serving**, **Guidance level** or **Example frequency**, then **Save**. Refresh the guide to see the change. Alcohol and potentially raw items keep their restrictions.

| Task | How |
| --- | --- |
| Link a tutorial | For a dish with a recipe, enter an HTTPS address without embedded credentials in **Video URL (optional)**. Save and choose **Watch tutorial** in the recipe to open the original in a new tab |
| Remove a video | Clear the link and save. Only links are stored. No videos are bundled |
| Hide or show | Toggle **Hide this entry** and save. Hidden entries remain searchable in Administration |
| Undo all edits | **Restore defaults** removes all overrides for this entry, including visibility and tutorial settings |

Changes apply to this server. Personal favorites, exclusions, meal plans, schedules and cooking progress stay in each visitor’s browser and are unavailable in Administration.

## Updates and restarts

[Back up your volume](deployment.en.md), then go to **Maintenance → Check for updates**. If offered, confirm **Update and restart**. The app checks the signature and reloads after restart. Confirm the version on the page or at [/health](http://127.0.0.1:8787/health). **Restart site** restarts the current version.

The container must reach the GitHub API and release downloads to update. The Docker socket is not required. Changes to the runtime, launcher or base image require a rebuild.
