# How computer parts are made

Interactive 3D lessons on how computers and gadgets work, in English and Spanish.

- **Take apart:** processor, RAM, SSD, graphics card, motherboard, power supply, hard drive, phone, VR headset, camera, mic and speaker
- **Factories:** a chip factory and a board factory, step by step
- **Build a PC, Follow the data, Zoom in, What broke?** and a **Quiz**
- **VR:** open the page in a headset browser and choose Enter VR (not yet tested on a real headset)

## Run it

There is no build step. Open `index.html`, or turn on GitHub Pages: Settings, Pages, Deploy from a branch, `main`, `/ (root)`.

## Files

| File | What it holds |
|---|---|
| `index.html` | Page layout and styles |
| `data.js` | English text for every model |
| `es.js` | Spanish text, in the same order as `data.js` |
| `kit.js` | Materials, shape helpers and the first seven models |
| `models.js` | The other models, the PC, the data trip and the zoom |
| `app.js` | Menus, games, 3D view, voice and VR |

3D drawing uses [three.js](https://threejs.org), loaded from a CDN. Shapes and figures are simplified for teaching.
