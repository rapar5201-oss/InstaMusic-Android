# Black and White theme – manual test script

Run on a phone (or emulator) with the latest APK installed.

## Theme selection and persistence
1. Fresh install: open the app. The Tastes page shows an **Appearance** picker with **Default** (selected) and **Black and White**.
2. Select **Black and White**. The whole interface switches to black, white and grays immediately. Album artwork stays in colour.
3. Close the app fully and reopen it. The launch animation is black and white and the app opens in Black and White.
4. Settings > **Black and White theme** is on. Turn it off: the Default colours return. Turn it on again.
5. Settings > **White mode** still works independently.

## Grayscale artwork
1. Settings > **Grayscale artwork** is off by default. Turn it on: covers, mini player art and player art turn grayscale.
2. Turn it off: colour returns. The setting survives a restart.

## Bottom navigation (both themes)
1. Five icon-only items: Home, Search, Create, Library, Profile, floating above the bottom edge with rounded corners.
2. The selected tab shows a filled icon and a highlighted pill that slides between tabs.
3. Each item is at least 44 dp tall and wide; every item is announced by TalkBack with its name.
4. Tapping the active tab again scrolls the page to the top.
5. Profile shows a small red dot while there are unread notifications. Read them all on Home: the dot disappears.
6. Focus the Search box: the keyboard opens and the navigation hides. Close the keyboard: it returns.
7. While a song plays, the mini player sits above the navigation with a gap. Opening the full player hides both.

## Black and White checks per screen
Home, Search (genre tiles: flat dark cards, white label, faint gray image), Create, Library, Profile (avatar ring white), Settings, Now Playing (current lyric white, other lines gray), notification center, toasts and dialogs. No orange, blue, purple or pink should appear anywhere except album artwork and the red Profile dot.

## Copy
No emoji anywhere. No exclamation marks in system messages. The Create page reads "Coming soon" and "Create Song Battle".

## Regression
Playback, next/previous, media notification, offline Library, network status pill (drag, long-press to hide, Settings toggle), and in-app updates behave as in v1.0.54.
