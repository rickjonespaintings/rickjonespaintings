---
title: "Editing this site"
summary: "A step-by-step manual for adding and changing pages, pictures, links and the menu."
published: true
---

This manual is for the person who looks after this website. You do not need to know any code. If you can write a letter in Word, you can do everything here.

You can print this page: use your browser's **Print** command.

## The big picture

There are three pieces, and you only ever work in the second one.

1. **The website** is what visitors see, at `https://rickjonespaintings.github.io/rickjonespaintings/`.
2. **The editor** is where you make changes, at `https://app.pagescms.org`. It looks like a set of simple forms.
3. **GitHub** is the filing cabinet where everything is stored. The editor puts your changes there for you, and GitHub rebuilds the website.

Every time you press **Save** in the editor, the website updates by itself. That takes about two minutes. Nothing is published until you press Save.

## Signing in

1. Go to `https://app.pagescms.org`.
2. Choose **Sign in with GitHub** and enter your GitHub user name and password.
3. Pick the project called **rickjonespaintings**.

You will see a menu down the left side with these sections:

| Section | What it holds |
| --- | --- |
| **Short reads** | The short articles, one idea each |
| **Demos** | Step-by-step painting demonstrations |
| **Pages** | Single pages such as About and The Class, and this manual |
| **Home page** | The cover painting and welcome text |
| **Site settings & menu** | The site name, the footer and the links in the top menu |
| **Media** | Every picture and sound file you have uploaded |

## Change something that is already there

1. Click the section, for example **Short reads**. You get a list.
2. Click the title of the piece you want to change.
3. Make your changes in the form.
4. Press **Save**.
5. Wait about two minutes, then look at the website and do a hard refresh (**Ctrl + Shift + R** on Windows, **Cmd + Shift + R** on a Mac).

If you change your mind before saving, just leave the form without saving. Nothing has changed.

## Add a short read

1. Click **Short reads**, then **Add a short read**.
2. Fill in the form:
   - **Title**: the heading. Keep it short and plain.
   - **Summary**: one sentence. It appears under the title in lists.
   - **Level**: Beginner or Advanced. Beginner reads are also added to the **Start here** reading list automatically.
   - **Topic**: the heading it is filed under on the Short reads page.
   - **Order**: where it sits within its topic. Lower numbers come first. The existing reads are numbered 10, 20, 30, so to put a new one between the second and third, give it 25.
   - **Picture (optional)**: a picture shown at the top.
   - **Published**: leave it switched on to show the read on the website. Switch it off to keep the read as a private draft.
   - **Text**: the article itself.
3. Press **Save**.

A good short read covers one idea in 150 to 500 words. If a piece grows much longer, consider making it two.

### Writing in the Text box

The Text box works like a small version of Word. There are buttons for **bold**, *italic*, headings, bulleted and numbered lists, links and pictures.

- Use **Heading 2** for section headings inside a piece. The title at the top is already the main heading.
- When you paste from Word, the fancy formatting usually does not come along cleanly. Paste as plain text instead (**Ctrl + Shift + V** on Windows, **Cmd + Shift + V** on a Mac), then add bold and headings with the buttons.

## Pictures

### Put a picture inside your text

1. Click in the Text box where the picture should go.
2. Click the **image** button in the toolbar.
3. Choose **Upload** and pick the picture from your computer, or choose one you uploaded before.
4. Press **Save**.

### Good to know about pictures

- Use **JPG** files. Photos straight from a phone or camera are fine. You do not need to shrink them: the website makes smaller copies for you so pages load quickly.
- Give files plain names before you upload them, such as `barn-step-3.jpg`. Avoid spaces and odd characters.
- Photoshop files (`.psd`) will not work. In Photoshop, use **Save As** or **Export** and choose JPEG.
- Photograph paintings square-on, in even light, with no glare.
- To remove a picture from a page, delete it in the Text box and Save. To delete the file itself, go to **Media**.

## Links

### Link to another website

1. Select the words you want to turn into a link.
2. Click the **link** button in the toolbar.
3. Paste the full address, starting with `https://`.

### Link to one of your own pages

Do the same, but use the short form of the address: everything after `rickjonespaintings` in the browser's address bar.

| To link to | Type this |
| --- | --- |
| The Short reads list | `/reads/` |
| The Demos list | `/demos/` |
| The About page | `/about/` |
| One short read | `/reads/` + its name + `/`, for example `/reads/why-colors-turn-to-mud/` |
| One demo | `/demos/` + its name + `/`, for example `/demos/academy-street/` |

The easiest way to get it right: open the page on the website, look at the address bar, and copy the part that starts at `/reads/…` or `/demos/…`. Always begin and end with a slash.

### Link to a handout (PDF) or a sound file

1. Go to **Media**, choose **Audio & documents**, and upload the file.
2. Note its name. Its address is `/files/` followed by the file name, for example `/files/supply-list.pdf`.
3. Make a link to that address in your text, as above.

## Add a demo

A demo is a list of steps. Each step is a picture with a caption.

1. Click **Demos**, then **Add a demo**.
2. Fill in **Title** and **Summary**.
3. **Cover picture**: the picture shown on the Demos page. Use the finished painting.
4. **Introduction**: a few sentences shown above the steps. It may be left empty.
5. Under **Steps**, press the add button once for each stage of the painting. For each step:
   - **Picture**: upload the photo.
   - **Caption**: what you did at this stage, in a sentence or two.
   - **Audio (optional)**: a recording of you talking about the step, as an mp3 file.
6. Drag the steps up or down to change their order.
7. Press **Save**.

Several demos are already in the list with their photos but **without captions**. They are switched off (not published), so visitors cannot see them. To finish one: open it, type the captions, switch **Published** on, and Save.

### Videos

Videos are too large to store on this website. Put the video on YouTube first, then copy its address and paste it into **Video link** in the demo form. The video then appears above the steps.

## Add a new page

Use this for something that is neither a short read nor a demo, for example a page about an exhibition.

1. Click **Pages**, then **Add a page**.
2. Fill in **Title** and **Text**, then Save.
3. The page's address is `/` + its title in lower case with hyphens + `/`. A page titled "Upcoming Shows" lives at `/upcoming-shows/`.

A new page is not in the menu until you add it there. See the next section.

## Change the menu

The menu is the row of links at the top of every page.

1. Click **Site settings & menu**.
2. Under **Menu**, each entry has a **Label** (the words shown) and a **Link** (where it goes, such as `/upcoming-shows/`).
3. Add an entry, change one, delete one, or drag them to reorder.
4. Press **Save**.

Keep the menu short. Five or six entries is plenty.

## Change the home page

Click **Home page**. You can change the **Title**, the **Tagline** under it, the **Cover painting** and the **Welcome text**. Press Save.

## Class dates

Open **Pages**, then **The Class**. At the bottom is a section called "Dates and sign-up". Replace the placeholder line with the dates, place and how to sign up, then Save.

## Hide something without deleting it

Open the piece, switch **Published** off, and Save. It disappears from the website but stays in the editor, so you can switch it back on later.

Prefer hiding to deleting. Deleting cannot be undone from inside the editor.

## If something goes wrong

**My change is not showing.** The website takes about two minutes to rebuild after you press Save. After that, your browser may still show its own saved copy of the page for up to ten minutes. To force it to fetch the new page, do a *hard refresh*: press **Ctrl + Shift + R** on Windows, or **Cmd + Shift + R** on a Mac. If it still has not changed after ten minutes, ask your helper to look at the "Actions" page on GitHub, which shows whether the last update worked.

**A picture shows as a broken box.** The file name probably contains spaces or unusual characters, or it is not a JPG or PNG. Rename it, upload it again and choose the new one.

**I saved a mistake.** Open the piece again, correct it and Save. If you deleted something or cannot fix it, do not worry: GitHub keeps every earlier version of every page. Ask your helper to restore it.

**A link goes to "Page not found".** Check that the link starts and ends with a slash and matches the address of the page exactly.

## A few rules of thumb

- One idea per short read.
- Save often. Each Save is a safe checkpoint that can be restored.
- Hide instead of delete.
- Do not put private details on the site: home addresses, phone numbers, or the names of buyers and students.
- Only publish words and pictures that are your own, or that you have permission to use.
