# Cat Linux 2006

A browser-based desktop simulator with a deliberately old-school i386-era Linux look.

## Run

Open `index.html` in a modern browser, or enable GitHub Pages for the repository root.

## Included

- Terminal-style startup and simulated Linux boot log
- Classic blue desktop and bottom panel
- Cat Menu and desktop launchers
- Draggable, minimizable, maximizable application windows
- File Manager mockup
- Terminal with basic simulated shell commands
- Cat Linux browser powered by Scramjet with a Wisp transport
- Paint canvas, settings, and system information

## Browser networking

The browser uses Scramjet with the service worker in `sw.js` and the Wisp endpoint `wss://anura.pro`. GitHub Pages must be served over HTTPS for service-worker registration. The Wisp endpoint must be reachable from the browser; if it is unavailable, the browser reports the Scramjet initialization error rather than silently switching to a direct iframe.

## Project status

This is a front-end desktop simulation, not a bootable Linux distribution or virtual machine. It does not execute Linux programs or access a real filesystem.
