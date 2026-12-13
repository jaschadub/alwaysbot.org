# alwaysbot.org

The website at [alwaysbot.org](https://alwaysbot.org/). The app itself and
its documentation (served at [docs.alwaysbot.org](https://docs.alwaysbot.org/))
live in [jaschadub/AlwaysBot](https://github.com/jaschadub/AlwaysBot).

A single static page: `index.html`, `style.css`, a small `site.js` (the
light, dark and system theme chooser and the back-to-top button), `images/`
and `fonts/` (Bricolage Grotesque and JetBrains Mono, both under the SIL
Open Font License, served from this site). No build step, no third-party
requests, no trackers. GitHub Pages serves it from
the root of `main`; `CNAME` holds the custom domain.

`install.sh` is the installer served at alwaysbot.org/install.sh. It is a
copy of `install.sh` in the AlwaysBot repository, which is where it is
changed; copy it over again after every change there.

Preview it locally:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

The pictures come from `docs/images/` in the AlwaysBot repository; copy
them over again when they change there.

Copyright 2026 [Jascha Wanger](https://jascha.me) and AlwaysBot contributors. Apache-2.0
