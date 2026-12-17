# WebKit and Safari coverage

A fresh launch of the already installed official Playwright WebKit 27.2 (revision 2388) still fails **before application testing**. Missing libraries: GTK4, Graphene, HarfBuzz ICU, Manette, Hyphen and GLESv2. The exact error is retained in `results/minimal-browser-probes.json` and the final browser controls.

The host is Debian 13, task user UID 1000. Neither `sudo` nor an executable `cloud-agent-packages` helper is available. The Cloud package-install guidance permits only a guest-authorized package-manager path and expressly states that sandbox approval cannot grant sudo. No supported install path could be confirmed. No package archives were forced into the host, repositories/options changed, browser protections disabled or product dependencies modified. Phase 7's unsuccessful user-local APT attempt is not repeated as a workaround.

Consequently **zero WebKit application scenarios executed**; this is a coverage blocker, not an application-test failure or pass. Existing wide/compact projects remain available in `playwright.release.config.ts`. On a supported host, use the official Playwright system-dependency installation and run `--project=webkit-wide --project=webkit-compact`. Inspect Evidence Explorer, native modal/dock behavior, navigation, landscape/list alternative, reading, six presentation chapters, drafts and restoration. Do not omit the configured accessibility scan to manufacture success.

Actual Safari/macOS/iOS hardware is unavailable. A future Playwright WebKit pass would still not certify Safari or physical-device behavior. These limitations prevent broad browser claims, but do not by themselves establish that a controlled Chromium static portfolio deployment is unsafe.
