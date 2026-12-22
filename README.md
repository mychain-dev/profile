# MyChain Profile

Run `make install dev` and open http://127.0.0.1:5196. Open My profile for editable sample data, or look up laura for a read-only view. Reload to reset. Run `make ready verify` to test, typecheck and inspect the package.

Register ProfileEditor as a custom element and call its connect method with a ProfileClient. Alternatively use mountProfile on a panel shadow root. Both return a reset function taking an optional username. Call it when the wallet or chain changes. See preview.ts for a fixture.

The host supplies open(null) for the current identity, open(username) for a directory read, and open(edit) for a reviewed write. Enforce access, check previous state and validate avatar sources in the adapter. Never send signing keys to the view.

In the MyChain checkout run `make app-dev APP=profile` then `make app-profile` for the live Nano integration. The platform owns the wallet adapter and the Profile contract SDK. This private project ships only the editor.
