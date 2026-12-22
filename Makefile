include release.mk

.PHONY: check verify
check: test build
verify: check
	bun release.ts pack
