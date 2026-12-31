# Snooze Tabs

[![CI](https://github.com/bwinton/SnoozeTabs/actions/workflows/ci.yml/badge.svg)](https://github.com/bwinton/SnoozeTabs/actions/workflows/ci.yml)

**Install from Mozilla Add-Ons: [<img src="/src/icons/color_bell_icon.svg" alt="bell icon" height="18" width="18" /> Snooze Tabs](https://addons.mozilla.org/en-US/firefox/addon/snooze-tabs-unsnoozed/ "Snooze Tabs – Get this Extension for 🦊 Firefox (en-US)")**

A Firefox add-on that closes a tab and brings it back later: later today, tomorrow, at the weekend, next week, next month, the next time Firefox starts, or at a date and time you pick. The toolbar button and the tab context menu both offer these choices, and "Manage Snoozed Tabs" lists what is waiting to wake.

Snooze Tabs started as a Mozilla Test Pilot experiment. This repository carries it on under a new add-on ID, `snoozetabs@lantwin.de`. The add-on sends no data anywhere: snoozed tabs live in the add-on's local storage and in a bookmark folder named "Snoozed Tabs (…)".

## Moving from the old add-on

Firefox does not let an add-on read another add-on's storage, so tabs snoozed with the old Snooze Tabs (`snoozetabs@mozilla.com`) can't be copied across directly. The old add-on did keep a bookmark folder called "Snoozed Tabs - …" listing each snoozed tab's title and address, but not its wake time.

When this add-on is installed and finds such a folder, it shows a notification offering to import those tabs. Click it and they are snoozed until the next time Firefox starts. After that you can remove the old add-on.

## Requirements

* Firefox 153 or later (the current ESR)
* Node.js 24.20.0 to build (see `.nvmrc`)

## Building

```sh
npm ci
npm run package
```

This writes the release build to `addon.xpi`; the unpacked files are in `dist/`. `npm run package:dev` builds `addon-dev.xpi`, which logs to the console and adds a "Real Soon Now!" option that wakes the tab after five seconds.

The release build is minified by webpack. Building from a checkout of the matching tag with the commands above reproduces it.

## Developing

* `npm start` builds the add-on, rebuilds on changes and reruns the tests.
* `npm run run` starts a temporary Firefox profile with `dist/` loaded. You can also load `dist/manifest.json` yourself from `about:debugging`, using "Load Temporary Add-on".
* `npm test` runs the linters and the unit tests.

Builds are development builds unless `NODE_ENV=production` is set.

## Localisation

Translations live in `locales/<locale>/snoozetabs.properties`. The Pontoon project that used to feed them closed with Test Pilot, so corrections and new languages are welcome as pull requests. `locales/en-US` is the source; a missing string falls back to English.

## Thanks

Many of our icons came from [the Noun Project][nouns]:
* Snooze Tabs logo: "[Bell][bell]" by Aysgl Avcu, from the Noun Project. (Modified)
* Later Today: "[Stopwatch][stopwatch]" By Marvin Wilhelm, from the Noun Project.
* Tomorrow:  "[Future][future]" By Arthur Shlain, from the Noun Project.
* Weekend: "[Sunglasses][sunglasses]" By NAS, from the Noun Project.
* Next Month: "[Calendar][calendar]" By artworkbean, from the Noun Project. (Modified)
* Pick a Date: "[Calendar][calendar]" By artworkbean, from the Noun Project.
* Undo: "[Undo][]" By H Alberto Gongora, from the Noun Project.


[bell]: https://thenounproject.com/term/bell/242717/
[calendar]: https://thenounproject.com/term/calendar/124931/
[future]: https://thenounproject.com/term/future/101713/
[nouns]: https://thenounproject.com/
[stopwatch]: https://thenounproject.com/term/stopwatch/190330/
[sunglasses]: https://thenounproject.com/nas.ztu/collection/travel/?oq=weekend&cidx=0&i=58827
[undo]: https://thenounproject.com/search/?q=undo&i=716798
