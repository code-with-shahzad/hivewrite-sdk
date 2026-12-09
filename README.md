# HiveWrite Email Editor SDK

A powerful, flexible, and easy-to-integrate drag-and-drop email builder for React or JavaScript applications. Create beautiful, responsive emails with a modern WYSIWYG editor.

[![NPM Version](https://img.shields.io/npm/v/hivewrite-sdk.svg)](https://www.npmjs.com/package/hivewrite-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## ✨ Features

- 📧 **Drag & Drop Editor** - Intuitive block-based email building
- 🎨 **Rich Block Types** - Text, images, buttons, videos, countdown timers, social icons, and more
- 📱 **Mobile Preview** - Real-time mobile (350px) and desktop preview modes
- 🌙 **Dark/Light Theme** - Built-in theme support
- 📤 **HTML/MJML Export** - Export responsive HTML emails compatible with all email clients
- 🎯 **Merge Tags** - Dynamic content placeholders for personalization
- 🖼️ **Stock Images** - Built-in Unsplash integration for stock photos
- 🏗️ **Pre-built Templates** - E-commerce, marketing, and transactional email templates
- 💾 **Saved Sections** - Save and reuse custom block groups across templates
- 📐 **Adaptive Container Sizing** - Seamlessly adapts to any container width/height without overflowing
- 🔧 **Fully Customizable** - White-labeling, permissions, and branding options

---

## 📦 Installation

### Via NPM

```bash
npm install hivewrite-sdk
```

### Via CDN (Plain HTML/JS)

```html
<script src="https://cdn.jsdelivr.net/npm/hivewrite-sdk@latest/bundle.min.js"></script>
```

---

## 🚀 Quick Start

### React Integration

```tsx
import React, { useEffect, useRef } from "react";
import { hivewrite } from "hivewrite-sdk";

const MyEditor = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      hivewrite.init({
        accessToken: "initial_access_token_here",
        onTokenRefresh: async () => {
          // Best practice: Fetch from your backend to keep API key secure
          const response = await fetch("/api/hivewrite/refresh-token");
          const data = await response.json();
          return data.access_token; // Return the new access token string
        },
        container: containerRef.current,
        mode: "FULL_EDITOR",
        theme: "dark",
        locale: "en",
        callbacks: {
          onLoad: () => console.log("Editor ready"),
          onExport: (html) => console.log("HTML:", html),
        },
      });
    }
  }, []);

  return <div ref={containerRef} style={{ height: "100vh", width: "100%" }} />;
};
```

### Plain JavaScript Integration

```html
<div id="editor-container" style="height: 100vh;"></div>

<script src="https://cdn.jsdelivr.net/npm/hivewrite-sdk@latest/bundle.min.js"></script>
<script>
  hivewrite.init({
    accessToken: "initial_access_token_here",
    onTokenRefresh: async () => {
      const response = await fetch("/api/hivewrite/refresh-token");
      const data = await response.json();
      return data.access_token;
    },
    container: "#editor-container",
    mode: "FULL_EDITOR",
    theme: "dark",
    locale: "en",
    callbacks: {
      onLoad: () => console.log("Editor ready"),
      onExport: (html) => console.log("HTML:", html),
    },
  });
</script>
```

---

## 📖 API Reference

### `hivewrite.init(config: SDKConfig)`

Initializes and mounts the editor.

#### SDKConfig Parameters

| Parameter      | Type                    | Required | Description                                                                                                                                         |
| :------------- | :---------------------- | :------- | :-------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onTokenRefresh` | `() => Promise<string>` | Yes      | Callback function that returns a new access token when the current one expires                                                                         |
| `accessToken`    | `string`                | Yes      | Initial access token for authorization                                                                                                              |
| `container`      | `string \| HTMLElement` | Yes      | CSS selector or DOM element to mount the editor                                                                                                     |
| `user_id`        | `string`                | Yes      | Unique identifier for the current user (required)                                                                                                    |
| `mode`         | `string`                | Yes      | `'FULL_EDITOR'`, `'DESIGN_ONLY'`, `'READ_ONLY'`                                                                                                     |
| `theme`        | `string`                | No       | `'light'` (default) or `'dark'`                                                                                                                     |
| `locale`       | `string`                | No       | `'en'` (default), `'es'`, or `'fr'`                                                                                                                 |
| `height`       | `string`                | No       | Height of the editor (e.g. `'100%'` (default), `'100dvh'`, `'650px'`, `'80vh'`). Adapts the editor to any container size without overflowing.        |
| `branding`     | `object`                | No       | Custom white-labeling options (`primaryColor`, `secondaryColor`, `accentColor`, `logoUrl`, `customCSS`)                                             |
| `mergeTags`    | `array`                 | No       | Array of `{ label, value }` for dynamic content                                                                                                     |
| `portalTarget` | `string`                | No       | `'window'` (default) or `'container'`. Controls where dialogs render.                                                                               |
| `autosave`     | `number`                | No       | Autosave interval in seconds (e.g. `120`). Fires `onAutoSave` on that interval only when the design changed since it was loaded or last saved, and only after the design has a template id. A new, never-saved design is not autosaved, so discarding it does not create a template. Requires `callbacks.onAutoSave`. |
| `warnings`     | `object`                | No       | Optional warning settings. `{ placeholderImages: false }` disables the placeholder-image confirmation on manual save (defaults to `true`). |
| `callbacks`    | `object`                | No       | Event hooks for SDK actions                                                                                                                         |

### Editor Modes

The `mode` option controls what the person using the editor can see and do. Features that are switched off for your account stay hidden in every mode.

| Mode          | Who it is for | What the user gets |
| :------------ | :------------ | :----------------- |
| `FULL_EDITOR` | Developers and power users | Everything: visual editing, templates, AI, save, **Export** (HTML/MJML), **Import HTML**, the **Custom HTML** block and its code editor, and downloading saved sections. |
| `DESIGN_ONLY` | Marketers and non-technical users | Visual design only. No code goes in or out through the editor UI. See below. |
| `READ_ONLY`   | Reviewers and approvers | A preview of the email. No toolbar, no sidebar and no top-bar actions. |

#### What `DESIGN_ONLY` users see

**Available**

- Drag and drop, add, move, duplicate and delete blocks (all block types except Custom HTML)
- All style, layout, canvas and branding settings in the sidebar
- Templates gallery, AI Magic and AI Chat
- Desktop/mobile view and preview
- Undo/redo, merge tags, image uploads and the file manager
- Saving, inserting, duplicating, renaming and deleting saved sections
- **Save** (calls `onSave` as usual; `context.html` still contains the final HTML for your backend)

**Hidden**

- **Export** button and the HTML/MJML export dialog
- **Import HTML** button
- **Custom HTML** in the add-block menu
- The code editor for existing HTML blocks, e.g. from a template or a loaded design. The block still renders and can be styled, moved or deleted. The sidebar shows a short note instead of the code.
- **Download** on saved sections (the file contains the section's HTML)

Your own code can still call `hivewrite.export()`, `exportHtml()`, `exportMjml()` and `exportJson()` in `DESIGN_ONLY` mode. Only the editor UI is restricted, so your app can still produce the HTML it sends.

---

## 🧱 Available Block Types

| Block                              | Description                                                  |
| :--------------------------------- | :----------------------------------------------------------- |
| `text`                             | Rich text paragraph                                          |
| `heading1`, `heading2`, `heading3` | Heading elements                                             |
| `image`                            | Image with alt text, link, and styling                       |
| `button`                           | CTA button with customizable colors and links                |
| `divider`                          | Horizontal line separator                                    |
| `video`                            | Video embed with poster image and play button                |
| `timer`                            | Countdown timer (static snapshot in email export)            |
| `icon`                             | Social/brand icons with shape options (circle, square, none) |
| `tiktok`                           | TikTok video embed card                                      |
| `twitter`                          | X/Twitter post embed card                                    |
| `bulletList`, `numberedList`       | List elements                                                |
| `blockquote`                       | Quote block                                                  |
| `columns2`, `columns3`             | Multi-column layouts                                         |
| `section`                          | Single column container                                      |
| `html`                             | Custom HTML code block                                       |

---

## 🔐 Authentication & Security

HiveWrite uses a dual-token authentication system: you provide an initial token and a callback to refresh it.

### 1. The `onTokenRefresh` Callback

You must provide an `onTokenRefresh` function that returns a `Promise` resolving to a new access token string.

```javascript
import { EmailEditor } from "hivewrite-sdk";

EmailEditor.init({
  accessToken: "initial_token",
  onTokenRefresh: async () => {
    // Call your backend proxy to get a fresh token
    const res = await fetch("/api/hivewrite-refresh");
    const data = await res.json();
    return data.access_token;
  },
  // ... other config
});
```

### 2. Backend Implementation (Recommended)

To keep your `pk_live_...` API key secure, implement a proxy endpoint on your server:

```javascript
// Example Node.js/Express backend
app.get("/api/hivewrite-auth", async (req, res) => {
  const response = await fetch("http://172.184.146.100/api/v1/authorize/", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.HIVEWRITE_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      origin: "http://your-app-domain.com" // Pass your app's origin for allowlisting
    })
  });
  
  const authData = await response.json();
  res.json(authData);
});
```

### 3. AuthData Structure

The `authorize` callback must return an object with the following structure:

```typescript
{
  access_token: string;
  refresh_token: string;
  expires_in: number;
  account: {
    id: string;
    plan: string;
  }
}
```

---

## 📤 Export Options

### Export to HTML

```javascript
const result = await hivewrite.export({
  format: "html",
  minify: true,
});
// Or use the shorthand
hivewrite.exportHtml((html) => console.log(html));
```

### Export to JSON (Design)

```javascript
const result = await hivewrite.export({ format: "json" });
console.log(result.design);
```

### Export Features

- **Responsive HTML** - MJML-based output compatible with all email clients
- **Inline CSS** - Optional CSS inlining for maximum compatibility
- **Minification** - Reduce file size for production
- **Static Snapshots** - Countdown timers, videos, and embeds render as email-safe static content

---

## 🎨 Theming & Branding

### Theme Modes

```javascript
hivewrite.init({
  theme: "dark", // or 'light'
  // ...
});

// Switch theme at runtime
hivewrite.setTheme("light");
```

### White Labeling

```javascript
branding: {
  primaryColor: '#6366f1',      // Main accent color
  secondaryColor: '#8b5cf6',    // Secondary elements
  accentColor: '#ec4899',       // Highlights and focus
  logoUrl: 'https://yoursite.com/logo.png',
  customCSS: '.my-class { color: red; }'
}
```

---

## 🏷️ Merge Tags

Add dynamic content placeholders:

```javascript
mergeTags: [
  { label: "First Name", value: "{{first_name}}" },
  { label: "Company", value: "{{company}}" },
  { label: "Unsubscribe Link", value: "{{unsubscribe_url}}" },
];
```

---

## 📞 Callbacks

| Callback           | Arguments                                                                                                                       | Description                                 |
| :----------------- | :------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------ |
| `onLoad`           | `()`                                                                                                                            | Editor fully initialized                    |
| `onExport`         | `(html: string, user_id?: string)`                                                                                               | Triggered on HTML export                    |
| `onSave`           | `(design: SaveDesign, user_id: string \| null, context: SaveContext) => SaveResult \| boolean \| void \| Promise<...>` | Called on every manual Save; return the backend result |
| `onAutoSave`       | `(design, user_id, context) => SaveResult \| boolean \| void \| Promise<...>` — same contract, `context.source === "autosave"` | Fired every `autosave` seconds while there are unsaved changes |
| `onError`          | `(err: any, user_id?: string)`                                                                                                   | Initialization or processing error          |
| `onTemplateChange` | `(templateId: string, user_id?: string)`                                                                                         | Template selection changed                  |
| `onImageUpload`    | `(file: File, user_id?: string)`                                                                                                 | **Async**. Handle image uploads, return URL |

### Image Upload Example

```javascript
callbacks: {
  onImageUpload: async (file, user_id) => {
    const formData = new FormData();
    formData.append("image", file);
    if (user_id) formData.append("user_id", user_id);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();
    return data.url; // Return the uploaded image URL
  };
}
```

### Saving & Autosave

Both save callbacks receive:

1. `design` — the complete editable design (same shape `loadDesign()` accepts).
2. `user_id` — the id passed to `init()`.
3. `context` — `{ design, html, source, templateId, version, user_id }`, where `html` is the final generated email HTML and `source` is `"manual"` or `"autosave"`.

Autosave only runs for an existing template. A new design has no template id until the first manual save, so `onAutoSave` is not called and discarding an unsaved draft does not create a template. After the manual save returns a `templateId`, later edits can be autosaved normally.

Return (or resolve with) the result of your backend request. The editor **waits** for it and only shows a successful save when `success` is not `false`. Thrown errors and rejected promises are reported to the user as failures.

```javascript
callbacks: {
  onSave: async (design, user_id, context) => {
    const res = await fetch("/api/templates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id,
        design,                 // full design to reopen later
        html: context.html,     // final email HTML
        templateId: context.templateId,
        version: context.version,
      }),
    });

    if (!res.ok) {
      return { success: false, error: "Could not save the template." };
    }

    const saved = await res.json();
    return {
      success: true,
      templateId: saved.id,     // stored for the next save
      version: saved.version,   // stored for the next save
    };
  },

  onAutoSave: async (design, user_id, context) => {
    // context.source === "autosave"; same contract as onSave
    return saveDraft(design, context.html, context.templateId, context.version);
  },
}
```

A callback result can be:

```typescript
{
  success: boolean;
  templateId?: string;          // optional: backend id
  version?: string | number;    // optional: backend version
  message?: string;             // optional success message for the toast
  error?: string;               // shown to the user when success is false
}
```

Returning `undefined`/`void` is treated as success, and a plain boolean is treated as the success flag.

`hivewrite.save()` also returns the result, so you can handle it yourself:

```javascript
const result = await hivewrite.save();
if (!result.success) {
  console.error(result.code, result.error);
}
```

### Placeholder Image Warning

Manual saves scan the design for default placeholder images (`placehold.co`, `placeholder.com`, `dummyimage.com`) in image blocks, video posters, TikTok thumbnails, and HTML blocks. If any are found, the editor shows a **non-blocking** confirmation dialog:

- **Save Anyway** — continues the save and calls `onSave` as usual.
- **Go Back & Edit** — cancels the save, keeps the template dirty, and selects the first affected block.

This is informational only: it is not a validation error, the save still resolves normally, and `SaveResult.success` is not affected. Autosave never shows the dialog, and programmatic calls to `hivewrite.save()` save without prompting (the confirmation lives in the editor UI).

To disable the warning entirely:

```javascript
hivewrite.init({
  // ...
  warnings: { placeholderImages: false },
});
```

### Template ID & Version

The id/version returned from a successful save are remembered and sent with the next save. You can also set them when opening an existing template:

```javascript
hivewrite.setTemplateId("tpl_123", 4);
hivewrite.getTemplateId();     // "tpl_123"
hivewrite.getTemplateVersion(); // 4
```

`loadDesign()` also restores `templateId`/`version` when they are present in the stored design.

### Response Examples

#### `hivewrite.save()`

Triggers the `onSave` callback with the current design state and generated HTML.

```javascript
hivewrite.save();

// onSave(design, user_id, context)
// design:
{
  "body": {
    "blocks": [ ... ]        // Array of block objects
  },
  "canvasSettings": { ... },  // Canvas styles (width, background, etc)
  "name": "My Email Template",
  "description": "Here will be the description",
  "category": "marketing",
  "templateId": "tpl_123",
  "version": 4
}

// context:
{
  "design": { ... },          // same object as above
  "html": "<!doctype html>…", // final generated email HTML
  "source": "manual",         // "manual" or "autosave"
  "templateId": "tpl_123",
  "version": 4,
  "user_id": "user_123"
}
```

#### `onExport(html, user_id)`

The `html` argument is a string containing the final generated HTML.

```javascript
// Example usage
onExport: (html, user_id) => {
  console.log(`Exported for user ${user_id}`);
  saveToDatabase(html);
};
```

---

## 🏗️ Design JSON Format

The `loadDesign(data)` method and the `onSave` design payload use the same JSON structure. Saves return the blocks under `body.blocks`; `loadDesign` accepts either `body.blocks` or a top-level `blocks` array.

### `data` Object

| Property         | Type             | Description                       |
| :--------------- | :--------------- | :-------------------------------- |
| `body.blocks`    | `EditorBlock[]`  | Array of content blocks (a top-level `blocks` array is also accepted by `loadDesign`) |
| `canvasSettings` | `CanvasSettings` | Global editor styles and branding |
| `templateId`     | `string \| null` | Optional backend template id      |
| `version`        | `string \| number \| null` | Optional backend template version |

### JSON Example

```json
{
  "blocks": [
    {
      "id": "os-UuWl9Cx32T7OYMdmRO",
      "type": "text",
      "content": {
        "text": "<a href=\"#\" style=\"color:#666;text-decoration:none;\">View in browser</a>"
      },
      "styles": {
        "textAlign": "center",
        "fontSize": "12px",
        "color": "#666",
        "padding": "10px",
        "backgroundColor": "#FFFFFF"
      }
    },
    {
      "id": "II1rUSyoqXnn9qTqQp54h",
      "type": "image",
      "content": {
        "src": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop"
      },
      "styles": {
        "width": "100%",
        "height": "300px",
        "objectFit": "cover"
      }
    }
  ],
  "canvasSettings": {
    "backgroundColor": "#ffffff",
    "outerBackgroundColor": "#ffffff",
    "width": "100%",
    "maxWidth": "600px",
    "fontFamily": "Inter, sans-serif",
    "padding": "32px",
    "spacing": 16,
    "mobileScaling": 80,
    "branding": {
      "primary": "#000000",
      "secondary": "#4b5563",
      "accent": "#2563eb"
    }
  },
  "templateSettings": {
    "name": "My Template",
    "category": "Marketing",
    "thumbnail": "https://example.com/template-thumbnail.jpg",
    "description": "A marketing email template"
  }
}
```

---

## 📱 Mobile Preview

The editor includes a mobile preview mode (350px width) with automatic scaling:

- Font sizes scale proportionally
- Images adapt to container width
- Spacing adjusts for mobile screens

Toggle between desktop and mobile using the view mode controls in the toolbar.

---

## 📐 Container Sizing & Responsiveness

HiveWrite is built to adapt to **any parent container size** instead of assuming full-screen viewport usage.

### 1. Flexible Height (`height` option)

By default, the editor takes `100%` of its parent container:

```javascript
hivewrite.init({
  container: "#editor-container",
  height: "100%", // Optional: defaults to "100%". Supports "650px", "100dvh", "80vh", etc.
  // ...
});
```

- **Contained Layouts**: If embedded in a card, modal, or custom div (e.g. `height: 600px`), the editor fits the container and the email canvas scrolls internally without overflowing the host page.
- **Full Viewport**: Pass `height: "100dvh"` or `height: "100vh"` if you want the editor to lock to the full browser window.

### 2. Container-Aware Breakpoints

HiveWrite monitors the container's rendered dimensions:
- **Container Width < 1024px**: The sidebar automatically collapses into an overlay drawer accessible via a floating settings button.
- **Container Width < 768px**: Top-bar action buttons collapse text labels into compact icon buttons to prevent overflowing.

---

## 📧 Email Client Compatibility

Exported HTML is fully compatible with:

- Gmail (Web, iOS, Android)
- Apple Mail
- Outlook (Desktop, Web, Mobile)
- Yahoo Mail
- Samsung Mail
- And many more...

> **Note**: Some features like videos and iframes are rendered as static fallbacks since email clients don't support embedded media.

---

## 🛠️ Methods

| Method                        | Description                                  |
| :---------------------------- | :------------------------------------------- |
| `init(config)`                | Initialize the editor                        |
| `loadDesign(data)`            | Load a previously saved JSON design          |
| `export({ format, minify? })` | Export design to HTML, JSON, or MJML         |
| `exportHtml(callback)`        | Shorthand for HTML export                    |
| `exportJson(callback)`        | Shorthand for JSON export                    |
| `exportMjml(callback)`        | Shorthand for MJML export                    |
| `save()`                      | `Promise<SaveResult>`; triggers `onSave` with the design, HTML and context |
| `setTemplateId(id, version?)` | Store the backend template id/version for the next save |
| `getTemplateId()`             | Get the currently stored template id |
| `getTemplateVersion()`        | Get the currently stored template version |
| `setLocked(locked, message?)` | Lock the editor while another session is editing the template (see below) |
| `isLocked()`                  | Whether the editor is currently locked |
| `isDesignDirty()`             | Whether there are unsaved changes (tracked when `autosave` is on) |
| `setTheme(theme)`             | Switch theme at runtime                      |
| `setLocale(locale)`           | Switch locale at runtime                     |
| `destroy()`                   | Unmount and cleanup                          |

### Locking a template (concurrent editing)

When the same template is open in two places, lock the editor in the session that does not hold the edit lock:

```javascript
hivewrite.setLocked(true, "This template is being edited in another session.");
// later, when this session gets the lock back
hivewrite.setLocked(false);
```

While locked, the editor behaves exactly like `READ_ONLY` mode:

- The email is shown as a preview: blocks cannot be clicked, selected, typed into, dragged, added or deleted.
- The toolbar, sidebar and top-bar actions (including Save) are hidden, and open dialogs and pages (templates, AI, file manager, saved sections) close.
- Edits, undo/redo and late AI or template results are refused. `hivewrite.save()` returns `{ success: false }` with the lock message.
- `loadDesign()` still works, so you can show the other session's latest version.

`setLocked(false)` returns to the mode the editor was started in. Call `setLocked` from `onLoad` with the initial lock state, then whenever the lock changes.

---

## 📄 License

MIT © [Babber Maven](https://github.com/babbermaven)

<br/>

Created & Maintained by [Shahzad Siddique](https://github.com/code-with-shahzad)
