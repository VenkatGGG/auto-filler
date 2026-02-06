# Auto Filler Extension

A simple Chrome Extension to auto-fill job application forms (and others) with your saved details.

## Installation

1. Clone this repository.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable "Developer mode" (top right toggle).
4. Click "Load unpacked" and select this folder (`auto-filler`).

## Usage

1. Click the extension icon in the toolbar.
2. Enter your details (Name, Email, Phone, LinkedIn, etc.) and click **Save Details**.
3. Navigate to a job application page.
4. Click the extension icon again and click **✨ Fill Page**.
5. The extension will attempt to find matching fields and fill them automatically.

## Customization

To add more fields or change the matching logic, edit the `matchers` object in `popup.js`.
