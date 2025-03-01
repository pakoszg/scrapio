# Hardverapo Scraper

## Usage

To run the extraction script, you need to have `ts-node` installed.

```bash
npm install -g ts-node
```

This script will work with a hardverapo index.html page URL.
To run the script, you need to provide the URL of the index page. Or a fallback URL will be used.

```bash
ts-node server/src/scripts/extractHardverapo.ts --url="https://hardverapro.hu/aprok/notebook/apple/macbook_pro/index.html"
```
