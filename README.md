# Return website

The public website for Return on iPhone: https://withreturn.com/.

This publishing repository contains the approved English homepage, ten English guides, support, privacy and terms pages, plus a Traditional Chinese pilot and their static assets. GitHub Pages serves the `main` branch from its root, with HTTPS on `withreturn.com`.

## Preview the published files

```sh
python3 -m http.server 4317 --bind 127.0.0.1
```

Open http://127.0.0.1:4317/.

## Publication boundary

Only validated public HTML, CSS, JavaScript, images, crawl metadata and this README are committed here. Editable templates, original manuscripts, internal notes and verification evidence are maintained separately from the public publishing tree.

The website loads Google Analytics 4 only after a visitor chooses “Allow analytics”. With consent, it uses first-party analytics cookies to measure page views, traffic sources and App Store button clicks. Visitors can change their choice in the footer under “Analytics settings”. App Store links include Apple campaign labels regardless of that choice. [Website privacy details](https://withreturn.com/privacy/#website-heading).

Product screenshots and illustrative demonstrations are identified on the site; website previews do not establish physical-device behavior.

## Traditional Chinese pilot

`/zh-hant/` contains the homepage, guide index, three guides (own-text widgets, daily reminders and app-opening reminders), support, privacy and terms. The corresponding English pages link to their Chinese versions with reciprocal `hreflang` annotations. Other guides remain in English.

The Chinese pages use shared written Traditional Chinese. Language menus preserve the current page when switching between English and Chinese. Tutorial labels follow the available Taiwan/Hong Kong app translations; differences are noted only where needed.

Chinese visual examples live in `assets/home/zh-hant/` and `assets/guides/zh-hant/`. They are localized website illustrations made from the existing approved compositions with built-in imagegen, not new native-device captures. English assets remain separate. The widget keeps the existing CSS crop. Notification examples in both languages use transparent cutouts with smooth continuous SVG masks, while retaining the established page dimensions. The animated homepage notification uses one continuous SVG surface, the existing Return icon and live labels rather than sliced image fragments. The writing example and its returning notification use the same words in each language. No private user records are used.

Chinese App Store campaign tokens append `_zh_hant` to the corresponding English token. Consented page views and App Store click events include `content_language`; the consent behavior and collected-data boundaries are unchanged.
