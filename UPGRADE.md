# Upgrading the live site to the new design

This update changes how the site looks and adds the About Jeff page. It does **not** touch editor logins: those are stored in Netlify Identity, not in these files. Your blog posts and news items are not included in this package, so they stay exactly as they are.

## Steps (about 10 minutes)

1. **Open your GitHub repo in Chrome** (not Safari) and click **Add file → Upload files**.
2. **Drag in everything from this folder:** the `src` folder plus `README.md`, `UPGRADE.md`, `netlify.toml`, `package.json`, `package-lock.json` and `eleventy.config.js`. Files with the same name are replaced; nothing else is deleted.
   - **If your team has changed Site settings in the editor** (social links, donation link, emails), open `src` → `_data` in this folder and **leave out `site.json`** so those changes are kept. Afterwards, add the campaign phone number and "Knoxville Mayor" in the editor under **Pages & settings → Site settings**.
3. **Click Commit changes.** Netlify rebuilds automatically; check the **Deploys** tab says **Published** after a minute or two.
4. **Sign in at /admin as usual.** Everything is now editable there, including the new About Jeff page.

## What gets replaced
The design files, the editor setup, and the content for the home page, pillars, platform, About Jeff, appointees, support and page headings. If your team edited any of that text in the editor, re-enter it after the upgrade.

## Don't
- Don't delete the Netlify site or turn off Identity. That is the only thing that would remove editor logins.

## After upgrading
- The blog post "Growth has no stop button" still says "affordable" in its summary. Edit it under **Blog posts** if you want to drop that word.
- Old logo files (`sign-top.svg`, `wordmark-*.svg`, `button-round.svg`) stay in the repo but are no longer used. You can delete them on GitHub any time.
