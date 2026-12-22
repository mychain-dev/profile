.PHONY: dev
PORT ?= 5196
dev: install ## Open the Nano development host and rebuild on source changes
	PORT=$(PORT) bun run dev

include release.mk

.PHONY: check verify
check: test build
	bun run build:dev
verify: check
	bun release.ts pack
