# nginx deployment

The existing `carljings.top` root site is not replaced. This release uses the isolated `https://carljings.top/ai-evals/` path and document root.

Expected server layout:

```text
/var/www/ai-eval-atlas/
  releases/<timestamp>/
  current -> releases/<timestamp>/
    ai-evals/
```

Safe deployment order:

1. Run `npm run build:subpath`.
2. Upload `dist-ai-evals/` as `<timestamp>/ai-evals/`.
3. Verify `index.html`, `_astro/`, `robots.txt`, and `sitemap.xml` in the new release.
4. Insert `nginx-ai-evals-location.conf` inside the existing HTTPS server block before `location /`.
5. Run `nginx -t` before reload.
6. Switch the `current` symlink only after the new directory passes checks.
7. Reload nginx and request `https://carljings.top/ai-evals/`.

Rollback only changes the `current` symlink to the previous release and reloads nginx. The BAD球友 root application remains in its existing directory and server block.
