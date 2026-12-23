# How computer parts are made

Interactive 3D lessons on how computers and gadgets work, in English and Spanish.

- **Take apart:** processor, RAM, SSD, graphics card, motherboard, power supply, hard drive, phone, VR headset, camera, mic and speaker, electric guitar and amp
- **Factories:** a chip factory and a board factory, step by step
- **How it works:** follow the data, the internet, AI chips, zoom in to an atom
- **Activities:** Build a PC, What broke?, Budget builder, Logic gates, Tiny program and a Quiz
- **Sounds** made in code, and **progress** saved in your browser
- **VR:** open the page in a headset browser and choose Enter VR. Walk the factories, or start from Build a PC to put one together by hand (not yet tested on a real headset)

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
| `more-data.js` | Text for the guitar, internet and AI chips, in both languages |
| `more-models.js` | Guitar, internet, AI chips, logic gate and program boards |
| `games.js` | Logic gates, tiny program and budget builder |
| `sound.js` | Sounds and saved progress |
| `app.js` | Menus, build, repair and quiz activities, 3D view, voice and VR |

3D drawing uses [three.js](https://threejs.org), loaded from a CDN. Shapes and figures are simplified for teaching.
