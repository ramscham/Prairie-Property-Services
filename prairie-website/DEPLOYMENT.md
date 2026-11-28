# Deploy to existing Cloudflare Worker
Replace the website files in the existing repository, preserving verification files. The folder containing wrangler.jsonc must be the Cloudflare build root. If uploading the enclosing prairie-website folder, set root directory to /prairie-website; if replacing repository root contents, use /. Set the `name` in wrangler.jsonc to the exact existing Cloudflare Worker name before deploying (the current value prairie-website is a placeholder inferred from the folder). Deploy command: npx wrangler deploy. No build command. Existing production secrets RESEND_API_KEY and QUOTE_FROM must be retained on that same Worker. Never commit the API key.

Test /api/quote in a browser: expected JSON and HTTP 405, not HTML or 404. Submit a quote with and without photos and confirm delivery to prairieservicesyeg@gmail.com. Check Resend logs and Worker logs if unsuccessful. Add rate limiting for POST /api/quote if available.

Submit sitemap.xml in Search Console and Bing. Check live URLs, mobile layout, performance and indexing. No ranking guarantees. Extended-area availability should be confirmed with the business.
Trigger Cloudflare deployment
