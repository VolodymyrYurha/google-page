# My Start Page

A visual bookmark start page for Chrome (and other Chromium browsers), built as a Manifest V3 new-tab extension. Everything is stored locally in your browser.

## Features

- Pages (pill tabs) with free-position glass boards of links
- Page priority: the first page is the root and opens centred on every new tab; the next ones go left and right
- Drag and drop of links between boards and pages, resizable boards, edit mode
- Per-board options: icons only, horizontal, title and links in one row, centred title, auto size to content
- Own icon for any link (image URL or upload)
- Wallpapers: built-in, animated, or your own image, GIF or video
- Style panel: dim, frost, glass tint, edge padding, accent colour
- Privacy button: blur everything, or hide text but keep icons
- Import: browser bookmarks, text/file, JSON backup and restore
- Toolbar popup (`Cmd/Ctrl+Shift+Y`) to save the current tab to a page and board
- Toolbar icon follows the accent colour

## Install (developer mode)

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose this folder.
3. After changing files, click the reload icon on the extension card.

## Permissions

- `storage`, `unlimitedStorage`: keep your pages, boards and wallpapers locally
- `activeTab`: read the title and address of the current tab when you save it from the popup
- `bookmarks` (optional, asked only when you import): read Chrome bookmarks

No host permissions, no history, no tabs permission.

## Privacy

Data never leaves your browser, with one exception: link icons are loaded from Google's favicon service (`t3.gstatic.com`, `google.com/s2/favicons`), so the domains of your links are visible to Google. Set an own icon for a link to avoid that request for it.

## Status

Local only, no sync between devices (use the JSON backup to move data).

## License

MIT, see [LICENSE](LICENSE).
