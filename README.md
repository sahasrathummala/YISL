# VR Interior Design Visualization

This is a complete, fully functional VR-based interior design visualization web application built solely with HTML, CSS, JavaScript, and A-Frame. 

## Features
* **Three Styled Interiors:** Pre-built configurations for a Modern Living Room, Minimalist Bedroom, and Luxury Kitchen.
* **Design Mode:** Interactively click and drag furniture around the room on the floor plane.
* **Material Modification:** Select any object and change its color scheme dynamically.
* **Persistence:** Changes to furniture position and color are automatically saved locally in your browser.
* **Full Device Compatibility:**
  * **Desktop:** Walk around using WASD (Keyboard) and look around with Mouse drag. Click with Mouse cursor.
  * **Meta Quest 3 (and other VR headsets):** Walk using the analog thumbsticks. Interact, point, and click using standard VR Hand Controllers (laser pointers).

## Project Structure
* `index.html`: The main single-page application integrating A-Frame and our scripts.
* `css/style.css`: Modern glassmorphism UI for the HUD layout.
* `js/components.js`: Custom A-Frame logic for `draggable` and `selectable` design mode interactions.
* `js/rooms.js`: Configuration arrays defining all the dynamically injected 3D entities.
* `js/main.js`: Main state loop handling DOM events, saving data, and UI logic.
* `/assets`: Optional directory for you to place detailed GLTF models or HDRI textures if you choose to expand this further.

## How to Run Locally 
Because this application uses absolute modules or fetch API internally inside A-Frame, it must be run over a local web server (not just double-clicking `index.html`).

**Option 1: Node.js (npx)**
1. Open your terminal in this directory.
2. Run the command: `npx serve .`
3. Open the provided `http://localhost:3000` link in your browser.

**Option 2: VS Code Live Server**
1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click on `index.html` and select **Open with Live Server**.

## Deployment to GitHub Pages
Since this app is entirely client-side without any backend servers:
1. Create a new repository on GitHub and upload all these files.
2. Go to your repository's **Settings** tab.
3. On the left sidebar, click on **Pages**.
4. Under "Build and deployment" Source, select **Deploy from a branch**.
5. Choose the `main` (or `master`) branch and click **Save**.
6. GitHub will provide you a live URL within a few minutes where you (and your headset!) can view the VR experience.
