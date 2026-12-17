# Desktop package tests

Run `node tests/test_desktop_bundle.cjs`. It builds `desktop-dist/`, verifies that the offline guard is the first script, checks local script/style resources, and proves that exactly the five primary Markdown Git blobs ship with their expected SHA values.

The test also checks that Tauri CSP restricts connections to the app origin and that the runtime allows local resources while rejecting external fetch URLs.