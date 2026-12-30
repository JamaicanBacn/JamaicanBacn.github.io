# Editing Maximus Darby’s portfolio

[Edit content.json](https://github.com/JamaicanBacn/JamaicanBacn.github.io/edit/main/content.json) · [Portfolio](https://jamaicanbacn.github.io/) · [Project overview](https://jamaicanbacn.github.io/overview.html)

1. Sign into GitHub and open the edit link above.
2. Search for a sentence from the page. Edit the value on the right of the colon. Keep the key on the left unchanged, even if it contains words from the original title.
3. Select **Commit changes**, add a short description, then commit to **main**.
4. Wait for the [Pages deployment](https://github.com/JamaicanBacn/JamaicanBacn.github.io/actions) to finish. Open the page and press **Ctrl + F5**. Check your wording on a phone too.

For example, the availability line inside `homepage` can read

```json
"availability": "Available year-round for internships",
```

Keep the existing comma if another field follows. Use straight double quotes around values. Inside text use `\"` for a double quote or `\n` for a line break. Avoid comments and trailing commas.

| Section | What it controls |
| --- | --- |
| homepage | Name, specialization, availability and buttons |
| projects | Five projects, their summaries and numbered walkthrough chapters |
| finalChip | Chip inscriptions, profile regions and closing scenes |
| resumes | Résumé cards, descriptions and viewer labels |
| overview | Separate text for the quick overview page |
| gallery | Model credits, video captions, chapter markers and photo titles by filename |
| navigation, controls, displays | Short button names, instructions, diagram labels and technical readouts |

Repeated wording can have separate entries in different sections. Search for all occurrences when changing a fact. Preserve credit for Nichloas Medland’s physical models. Keep labels short so they fit the 3D artwork. Preserve vertical bars in diagram labels. Changing a displayed value does not change the simulation.

PDF contents, artwork, media, link targets and simulation behavior are separate from the text. The site uses the original text if JSON cannot load or parse. To recover an earlier version, open [file history](https://github.com/JamaicanBacn/JamaicanBacn.github.io/commits/main/content.json), copy the last working file and commit it back to main. Use GitHub Pages or a local HTTP server for previews. Opening an HTML file directly uses the original fallback text.
