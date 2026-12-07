# alwaysbot.org

The website at [alwaysbot.org](https://alwaysbot.org/). The app itself and
its documentation (served at [docs.alwaysbot.org](https://docs.alwaysbot.org/))
live in [jaschadub/AlwaysBot](https://github.com/jaschadub/AlwaysBot).

A single static page: `index.html`, `style.css` and `images/`. No build
step, no scripts, no web fonts, no trackers. GitHub Pages serves it from
the root of `main`; `CNAME` holds the custom domain.

Preview it locally:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

The pictures come from `docs/images/` in the AlwaysBot repository; copy
them over again when they change there.

Apache-2.0
