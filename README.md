# MyChain Profile

Run `make dev` with Bun installed. This installs the locked dependencies, opens the Profile page in the Nano host at http://127.0.0.1:5196 and rebuilds on changes under `src/`. If Nano detects unsaved layout changes after a rebuild, choose **Reload** to see your edits or **Later** to keep the current session. Use `make dev PORT=0 NO_OPEN=1` for a free port without launching a browser.

Choose **Open my profile** to edit Laura locally or look up `laura` for a read-only view. Reload to reset. The preview keeps data in the Nano pod and makes no wallet or chain requests. Nano's Save writes the layout to `nano.json`.

Run `make ready verify` to test, typecheck, build both entries and inspect the package. The development host and sample data stay outside the library distribution.

Register ProfileEditor as a custom element and call its connect method with a ProfileClient. Alternatively use mountProfile on a panel shadow root. Both return a reset function taking an optional username. Call it when the wallet or chain changes. See `src/nano/app.ts` for the fixture and `src/nano/profile.ts` for the Nano view binding.

The host supplies open(null) for the current identity, open(username) for a directory read, and open(edit) for a reviewed write. Enforce access, check previous state and validate avatar sources in the adapter. Never send signing keys to the view.

In the MyChain checkout run `make app-dev APP=profile` then `make mychain-app APP=profile` for the live Nano integration. The platform owns the wallet adapter and the Profile contract SDK. This project ships only the editor. The package is marked private to prevent accidental npm publication.

The host offers wallet and chain selection on entry and in its footer. To prefill a service, pass `CHAIN_URL=http://127.0.0.1:1234/c/root` to the launcher. Use `WALLET_URL` for a different signing wallet. Both are public URLs. Keep seeds and credentials out of links.

### Existing wallet contract

Call the function returned by `mountProfile(root, client)` with
`reset('', 'contract')` after the host has approved an existing Profile.
This reads through `client.open(null)`. Supply the contract address as
`entity`, an empty handle and the current signer and chain. Saving sends
only name and avatar with the original metadata for conflict detection.
The host enforces access. Calling `reset()` invalidates pending results
and restores directory mode.
