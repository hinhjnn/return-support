# Return website

The public website for Return on iPhone: https://withreturn.com/.

This publishing repository contains the Return homepage, ten guides, support, privacy and terms in five locales, together with their static assets. GitHub Pages serves the `main` branch from its root, with HTTPS on `withreturn.com`.

## Preview the published files

```sh
python3 -m http.server 4317 --bind 127.0.0.1
```

Open http://127.0.0.1:4317/.

## Publication boundary

Only validated public HTML, CSS, JavaScript, images, crawl metadata and this README are committed here. Editable templates, original manuscripts, internal notes and verification evidence are maintained separately from the public publishing tree.

The website loads Google Analytics 4 only after a visitor chooses “Allow analytics”. With consent, it uses first-party analytics cookies to measure page views, traffic sources and App Store button clicks. Visitors can change their choice in the footer under “Analytics settings”. App Store links include Apple campaign labels regardless of that choice. [Website privacy details](https://withreturn.com/privacy/#website-heading).

Product screenshots and illustrative demonstrations are identified on the site; website previews do not establish physical-device behavior.

## Languages and regions

Each locale has 15 pages: the homepage, guide index, all ten guides, support, privacy and terms.

| Locale | URL prefix | HTML language | Search alternate | Campaign suffix |
| --- | --- | --- | --- | --- |
| English | `/` | `en` | `en` | none |
| Traditional Chinese — Hong Kong | `/zh-hant/` | `zh-Hant-HK` | `zh-HK` | `_zh_hant` |
| Traditional Chinese — Taiwan | `/zh-tw/` | `zh-Hant-TW` | `zh-TW` | `_zh_tw` |
| Simplified Chinese | `/zh-hans/` | `zh-Hans` | `zh-Hans` | `_zh_hans` |
| Japanese | `/ja/` | `ja` | `ja` | `_ja` |

The existing `/zh-hant/` URLs and campaign tokens are preserved for Hong Kong. Hong Kong and Taiwan have separate vocabulary and examples. Simplified Chinese is a language edition, not a claim of availability or pricing in any particular App Store region.

The globe menu preserves the equivalent page across all five locales, with no automatic language redirect. Each page has a self-canonical and reciprocal HTML `hreflang` links, plus `zh-Hant` pointing to the Hong Kong edition for unspecified Traditional Chinese and `x-default` pointing to English. The sitemap lists all 75 public page URLs. Metadata, visible copy, accessible labels and structured article data are localized.

## Localized illustrations

Localized examples live in `assets/home/{locale}/` and `assets/guides/{locale}/`. The current Chinese and Japanese illustrations are precise SVG drawings with localized text, based on the existing approved compositions; they are not new native-device captures. Example captions remain visible. English screenshots and illustrations remain separate. Old raster assets are retained so existing image URLs continue to work.

The widget keeps the approved CSS crop, both widget sizes and the adjacent Return icon. Notification illustrations use one uninterrupted rounded surface with transparent outer corners. The animated homepage notification uses the existing Return icon and live text. Written and resurfaced examples use the same words in each language. No private user records are used.

Consented page views and App Store click events include the five-locale `content_language` value. Hong Kong is now recorded as `zh-Hant-HK`; historical `zh-Hant` events belong to the earlier shared Traditional Chinese pilot and should not be reclassified as regional observations. Consent behavior, attribution sanitization and collected-data boundaries are unchanged. No analytics request is made before consent, and translated setup instructions do not establish physical-device reliability.
