---
title: advent-calendar
description: Advent calendar web components, for the holiday season!
authors:
  - name: 11ty
    url: https://github.com/11ty
    avatarUrl: 35147177-vF4d9OMhxrvg.png
date: 2026-12-02T23:11:29.000Z
metadata:
  name: 11ty/advent-calendar
  language: JavaScript
  license: MIT
  homepage: https://advent-calendar-11ty.vercel.app
  uuid: 11ty/import::github::11ty/advent-calendar
  type: github
  url: https://github.com/11ty/advent-calendar
  importHash: c40a9b0c50222567
---
# @11ty/advent-calendar

Advent calendar web components: `<advent-door>` and `<advent-container>`.

See it live at [https://build.awesome.me/](https://build.awesome.me/)

## Install

```
npm install @11ty/advent-calendar
```

## Usage

```
<link rel="stylesheet" href="advent-container.css">
<script type="module" src="advent-door.js"></script>
<script type="module" src="advent-container.js"></script>

<advent-container src="https://build.awesome.me/api/advent/content.json">
  <advent-door day="1" unlock="2026-12-01T00:00-06:00"></advent-door>
  <advent-door day="2" unlock="2026-12-02T00:00-06:00"></advent-door>
  <!-- … through day 24 -->
</advent-container>
```

Demo and full docs: [https://advent-calendar.11ty.dev/](https://advent-calendar.11ty.dev/)

## Sample service

The `src` attribute on `<advent-container>` can point to a static JSON file:

```
{
  "doors": [
    { "day": 1, "unlock": "2026-12-01T00:00-06:00", "brand": "build-awesome", "html": "<h2>Day one</h2>", "confetti": "🎉" },
    { "day": 2, "unlock": "2026-12-02T00:00-06:00", "html": "<h2>Day two</h2>" },
    { "day": 3, "unlock": "2026-12-03T00:00-06:00" }
  ]
}
```

`unlock` is optional and overrides the matching door's `unlock` in the markup. Doors are never created from the JSON.

## License

MIT
