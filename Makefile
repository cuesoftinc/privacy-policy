.DEFAULT_GOAL := help
.PHONY: help install build lint links seo test og format-check chromium

help: ## List the targets
	@awk 'BEGIN {FS = ":.*## "} /^[a-z-]+:.*## / {printf "  %-13s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## Install the locked dependencies (needs NODE_AUTH_TOKEN with read:packages)
	npm ci

build: ## Write _site/, then fail on paired dashes around an aside or a missing 404.html
	npm run build

lint: ## Run cuesoft-design-check corporate
	npm run lint

links: ## Check every link, image, font and #fragment in _site resolves
	npm run check:links

seo: ## Check sitemap.xml and llms.txt URLs match the source pages, and the titles, descriptions, canonical and Open Graph tags
	npm run check:seo

test: ## Check the site index opens in the On This Page fold-out at phone width (needs make chromium once)
	npm test

chromium: ## Install the Chromium the test needs
	npx playwright install chromium

og: ## Redraw assets/og-card.png; the build fails if the card is out of date
	npm run og

format-check: ## Run Prettier over the whole repository, as CI does
	npm run format:check
