# Street POV 3D — Interactive 100+ Street Open-World Web Platform

#### Video Demo: <URL HERE>
*(Note: Upload the generated `cs50_final_project_demo.mp4` to YouTube as Public or Unlisted and replace `<URL HERE>` with your YouTube link before submitting.)*

- **Author:** Jaloliddin Fazilov
- **GitHub:** [Jaloliddin-Fozilov](https://github.com/Jaloliddin-Fozilov)
- **edX Username:** `jaloliddinish`
- **Location:** Chirchik city, Tashkent region, Uzbekistan
- **Live Demo:** [https://jaloliddin-fozilov.github.io/street-pov-3d/](https://jaloliddin-fozilov.github.io/street-pov-3d/)
- **Repository:** [https://github.com/Jaloliddin-Fozilov/street-pov-3d](https://github.com/Jaloliddin-Fozilov/street-pov-3d)

---

#### Description:

**Street POV 3D** is a browser-based, real-time, open-world 3D urban exploration platform built for Harvard's CS50x Final Project. It allows users to walk, sprint, jump, and explore over **100 interconnected streets** inspired by Tashkent and Uzbekistan's urban districts from an authentic first-person human perspective (`1.70m` eye height) directly in a web browser—with zero installation required.

##### Problem Statement & Motivation
Traditional 2D maps and static street-view panoramas only provide frozen snapshots of a city and cannot convey true spatial scale, depth, or interactive movement. On the other hand, native 3D city simulations typically require heavy desktop downloads. **Street POV 3D** bridges this gap by streaming a full 3D city with real-time physics, dynamic lighting, realistic vehicles, and interactive architectural landmarks at 60 FPS inside any modern desktop or mobile web browser.

---

##### Key Features

1. **First-Person POV Controls & Real-Time Physics (`PlayerController.tsx`):**
   - Smooth `WASD` movement, `Shift` sprinting, `Space` jumping, and Pointer Lock mouse look on desktop.
   - Powered by `@react-three/rapier` (WebAssembly Rapier3D physics engine) with Continuous Collision Detection (CCD) so the player cannot walk through solid walls or fall off buildings.
   - Full mobile support via a responsive virtual thumbstick and touch camera controls (`MobileControls.tsx`).

2. **Spatially Chunked World Streaming (`WorldManager.tsx`, `StreetChunk.tsx`):**
   - The city is organized into a `10 x 10` grid of `80m x 80m` spatial chunks (`CHUNK_SIZE = 80`), forming 100 distinct named streets across districts such as Yunusobod, Mirobod, Shayxontohur, Chilonzor, Olmazor, and Mirzo Ulug'bek.
   - Only the active `3 x 3` neighborhood of chunks around the player is mounted at any moment, keeping GPU draw calls and memory usage low for stable 60 FPS performance.

3. **Dedicated 3D Architectural Landmarks:**
   - **Oliy Majlis Legislative Chamber Palace** (`UzbekOliyMajlis.tsx` on *Islom Karimov shoh ko'chasi*): Features a custom-optimized GLB model with white marble columns, ceremonial steps, and a turquoise dome.
   - **Tokyo Architectural Complex** (`ImportedTokyoBuilding.tsx` on *Osiyo ko'chasi*): A multi-level walkable complex with shops, cafés, and compound ramp/stair colliders allowing the player to climb to upper terraces.
   - **Realistic 3D Vehicles** (`VehicleMesh.tsx`): Sports sedans, taxis with beacons, and delivery trucks with emissive headlights/taillights and automotive clearcoat materials.

4. **Dynamic Time-of-Day Lighting (`EnvironmentSky.tsx`, `DayNightToggle.tsx`):**
   - Instant switching between **Day**, **Sunset**, and **Night** modes, dynamically adjusting sun elevation, sky shaders, starfield visibility, streetlamp illumination, and building window emissives.

5. **Interactive Raycast Inspection & Audio Guide (`InteractionRaycaster.tsx`, `ObjectInspectModal.tsx`, `SoundManager.ts`):**
   - Looking at any building, landmark, vehicle, or street prop triggers a throttled `10 Hz` raycaster that displays a compact `[E]` inspection prompt.
   - Pressing `E` opens a detailed information modal with an integrated **Web Speech API** voice guide and procedural Web Audio sound effects.

6. **Search, Minimap & Instant Teleportation (`SearchBar.tsx`, `Minimap.tsx`, `POIModal.tsx`):**
   - A real-time radar minimap tracks the player's position and heading.
   - The search bar filters all 100+ streets and Points of Interest (POIs), enabling instant teleportation across the city.

---

##### Project File Structure

```text
├── index.html                        # Application HTML entry point
├── package.json                      # Dependencies & Vite/TypeScript scripts
├── vite.config.ts                    # Vite config with GitHub Pages base path
├── BLENDER_GUIDE.md                  # Guide for exporting custom Blender GLB models
├── public/models/                    # Optimized Draco/WebP .glb 3D assets
└── src/
    ├── App.tsx                       # Root React component, Suspense loader, splash screen
    ├── main.tsx                      # React DOM bootstrap
    ├── index.css                     # Tailwind CSS imports & custom utilities
    ├── types/index.ts                # TypeScript interfaces (StreetData, POIData, BuildingData)
    ├── audio/SoundManager.ts         # Procedural Web Audio & Speech Synthesis manager
    ├── utils/
    │   ├── math.ts                   # World-to-chunk coordinate helpers & clamping
    │   └── blenderLoader.ts          # GLTF/GLB normalization & grounding utilities
    ├── data/
    │   ├── streetsData.ts            # 100-street grid dataset, districts, histories, POIs
    │   └── mockBuildings.ts          # Deterministic seeded procedural building generator
    ├── stores/
    │   ├── useWorldStore.ts          # Player coordinates, active street, time of day, teleport
    │   ├── useControlsStore.ts       # Desktop & mobile input state
    │   └── useSettingsStore.ts       # Graphics quality, FOV, sensitivity, audio settings
    └── components/
        ├── 3d/
        │   ├── SceneCanvas.tsx       # R3F Canvas, DPR clamping, camera & Rapier Physics root
        │   ├── WorldManager.tsx      # 3x3 spatial chunk streaming manager
        │   ├── StreetChunk.tsx       # Renders roads, landmarks, buildings, vehicles & POIs
        │   ├── PlayerController.tsx  # First-person capsule body, movement & jump physics
        │   ├── EnvironmentSky.tsx    # Sun/moon skybox, fog, directional & ambient lighting
        │   ├── RoadNetworkMesh.tsx   # Asphalt roads, sidewalks, crosswalks & lane markings
        │   ├── BuildingMesh.tsx      # Procedural multi-story urban buildings with colliders
        │   ├── PropsMesh.tsx         # Streetlamps, bus stops, trees & benches
        │   ├── POIMarker.tsx         # Floating interactive Point of Interest beacons
        │   ├── VehicleMesh.tsx       # Realistic 3D car & truck models
        │   ├── UzbekOliyMajlis.tsx   # Oliy Majlis 3D landmark & compound colliders
        │   ├── ImportedTokyoBuilding.tsx # Walkable multi-story Tokyo complex
        │   ├── WalkableBuildingInterior.tsx # Procedural walkable building interior
        │   └── InteractionRaycaster.tsx  # 10Hz scoped raycaster for object inspection
        └── ui/
            ├── HUD.tsx               # Main heads-up display container
            ├── Minimap.tsx           # Live radar minimap with player heading
            ├── SearchBar.tsx         # Instant street & POI search + teleportation
            ├── StreetNameBanner.tsx  # Current street & district indicator
            ├── DayNightToggle.tsx    # Day / Sunset / Night mode switcher
            ├── ControlsOverlay.tsx   # Keyboard & mouse control hints
            ├── MobileControls.tsx    # Virtual joystick & touch look controls
            ├── POIModal.tsx          # Detailed Point of Interest modal
            ├── ObjectInspectModal.tsx# Inspected 3D object details & audio guide
            └── SettingsModal.tsx     # Graphics, sensitivity, and sound settings
```

---

##### Key Design Choices & Performance Engineering

- **Compound Cuboid Colliders vs. Trimesh:** Using Rapier `colliders="trimesh"` on high-polygon photogrammetry or architectural GLB models creates heavy BVH trees in WebAssembly that severely degrade frame rates. Instead, custom landmarks use lightweight compound `CuboidCollider` primitives (`<RigidBody colliders={false}>`), keeping physics step time under `0.1ms`.
- **Throttled Scoped Raycasting:** Running `raycaster.intersectObjects(scene.children, true)` every frame tests tens of thousands of triangles 60 times per second. Scoping the raycaster strictly to registered `userData.inspectData` meshes and throttling checks to `10 Hz` (`100ms`) eliminated CPU frame drops.
- **Asset Optimization & Deployment:** Large GLB models were compressed using `@gltf-transform` (Draco geometry compression + WebP textures), and asset URLs resolve dynamically via `import.meta.env.BASE_URL` so the app runs identically on `localhost` and GitHub Pages (`/street-pov-3d/`).

---

##### Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/Jaloliddin-Fozilov/street-pov-3d.git
cd street-pov-3d

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Build for production
npm run build
```

---

##### Acknowledgments & AI Attribution

- **3D Assets:** External `.glb` models (Oliy Majlis Palace, Littlest Tokyo architectural complex, and vehicle models) are sourced from public 3D repositories (Sketchfab / Three.js examples) and compressed for web delivery.
- **AI Assistance Disclosure (CS50x Academic Honesty):** In accordance with CS50x Final Project guidelines, generative AI tools (Google Gemini / Antigravity) were used as a development assistant for TypeScript/React Three Fiber boilerplate, Rapier collider geometry tuning, GLB optimization workflows, and documentation formatting. All architectural decisions, spatial layout, feature integration, testing, and verification were directed and reviewed by the author, Jaloliddin Fazilov.
