# Talman for Mayor website

This folder is the whole campaign website. After the one-time setup below, Jeff and the team edit everything at **talmanformayor.com/admin**: blog posts, news, every line of text, photos, and the order of the home page sections. Each save goes live in about a minute. Nobody needs to touch code.

## One-time setup (about 30 minutes)

You need a free GitHub account (stores the files) and a free Netlify account (hosts the site and handles logins and forms).

**1. Put the files on GitHub**
1. Sign up at github.com, then click **New repository**. Name it `talman-for-mayor`, choose **Private**, and click **Create repository**.
2. On the next screen click **uploading an existing file**. Unzip this folder on your computer, drag everything inside it into the browser window, and click **Commit changes**.

**2. Publish it on Netlify**
1. Sign up at netlify.com using **Sign up with GitHub**.
2. Click **Add new site → Import an existing project → GitHub** and pick `talman-for-mayor`.
3. Leave the build settings as they are (they're already filled in) and click **Deploy**. In a minute or two you'll get a temporary address like `talman-for-mayor.netlify.app`.

**3. Turn on editor logins**
1. In Netlify, open the site, then **Site configuration → Identity → Enable Identity**.
2. Under **Registration**, choose **Invite only** so strangers can't sign up.
3. Under **Services → Git Gateway**, click **Enable Git Gateway**.
4. Go to the **Identity** tab, click **Invite users**, and enter the email of each person who should edit the site (Jeff, staff, volunteers). They'll get an email, set a password, and land in the editor.

**4. Get volunteer and newsletter sign-ups by email**
1. **Site configuration → Forms → Enable form detection**, then redeploy once (**Deploys → Trigger deploy**).
2. Under **Forms → Form notifications**, add an email notification to the campaign inbox.
Sign-ups also appear under the **Forms** tab, where you can download them as a spreadsheet.

**5. Connect TalmanForMayor.com**
**Domain management → Add a domain**, enter `talmanformayor.com`, and follow the steps. Netlify tells you exactly which DNS records to set at the company where the domain is registered. HTTPS turns on automatically.

## Before launch, in the editor
- **Pages & settings → Site settings:** paste the real donation link (WinRed, Anedot, etc.) and fix the Instagram, X, YouTube and TikTok links. Confirm the paid-for line and treasurer. Turn off **Show the draft notice**.
- **Home page → Hero:** upload a high-resolution photo of Jeff.
- Replace the placeholder quotes, blog posts and news items.

## Everyday editing (go to talmanformayor.com/admin)
| To change… | Open |
|---|---|
| Write or edit a blog post | **Blog posts** → New Blog post |
| Add an event, endorsement or press story | **News & events** |
| Slogan, tagline, social links, donate link, footer | **Pages & settings → Site settings** |
| Home page text, quotes, photo, buttons | **Pages & settings → Home page** |
| Move, add or remove home page sections | **Home page** → drag sections up or down, or **Add sections** (Text + image, orange banner, etc.) |
| Unity / Safety / Prosperity text | **Pages & settings → Pillars** (drag to change the order) |
| Policy briefs | **Pages & settings → Strategy & Policy briefs** |
| Announce an appointee | **Pages & settings → Appointees** → add the person's name and photo |
| Page titles and intros | **Pages & settings → Page headings** |
| Volunteer checkboxes, donation amounts | **Pages & settings → Support page** |

Photos uploaded in the editor are saved automatically. Press **Publish** when you're done; the live site updates in about a minute.

## Brand rules
- The logo and sunburst art in `src/assets` come straight from the approved print files. Never stretch or squash them.
- The campaign typeface is Futura. The site uses Jost, a free Futura look-alike, and switches to real Futura automatically for visitors who have it installed. For an exact match everywhere, add a Futura web-font license (Adobe Fonts includes Futura PT) and ask your developer to add its stylesheet link to `src/_includes/base.njk`.

## For a developer
Eleventy 3 static site plus Decap CMS 3 (git-gateway backend, Netlify Identity). Content lives in `src/_data/*.json`, `src/blog/*.md` and `src/news/*.md`; the editor config is in `src/admin/config.yml`. Run it locally with `npm install` then `npm start`.
