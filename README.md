# Code AI Companion

A friendly animated Windows desktop companion. The first milestone is a transparent, always-on-top Electron window with an animated avatar and a local chat demo.

## Requirements
- Node.js 20.19+ or 22.12+
- Windows, macOS, or Linux

## Run
```bash
npm install
npm test
npm start
```

## Current milestone
- Frameless transparent desktop window
- Always-on-top companion
- CSS avatar with idle movement and blinking
- Local chat demo and basic mood detection
- Secure Electron preload bridge with context isolation and no renderer Node access

## Roadmap
1. Connect a real AI provider through a protected backend.
2. Add microphone permission and speech-to-text.
3. Add text-to-speech and synchronized talking animation.
4. Add persistent, user-controlled memory.
5. Add opt-in screen awareness with a visible indicator.
6. Package a Windows installer.

Never put API keys in renderer code or commit secrets.