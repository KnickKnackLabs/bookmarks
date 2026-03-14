# bookmarks

Declarative browser bookmark management. Store bookmarklets as readable source, compile and sync to your browser.

## Install

```bash
shiv install bookmarks --as bms
```

## Usage

```bash
# List current browser bookmarks
bms list

# Compile a bookmarklet source file to a javascript: URL
bms compile bookmarklets/repo-picker.js

# Add a bookmark to Chrome
bms add "My Bookmark" --url "https://example.com"

# Add a bookmarklet (compiles automatically)
bms add "Repo Picker" --source bookmarklets/repo-picker.js

# Remove a bookmark by name
bms remove "Repo Picker"
```

## Bookmarklets

Source files live in `bookmarklets/` as readable, commented JavaScript. The `compile` task minifies and wraps them as `javascript:void(...)` URLs.

Available bookmarklets:
- `repo-picker.js` — searchable overlay to jump to any KnickKnackLabs or ricon-family repo's issues
- `rename-tab.js` — prompt to rename the current browser tab
