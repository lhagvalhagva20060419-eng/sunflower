# Architecture

Next.js prerenders the opening into `out/index.html`. The client scene controller owns one central route and one active scene. The opening loads with the shell. Dynamic imports load later chapters on navigation and load Three.js after the SVG stage is visible. The shared progress strip and settings stay mounted while the chapter changes. A non-interactive camera layer follows the scene revision, and reduced motion removes the layer while keeping the same navigation and focus behavior.

| Area                               | Responsibility                                                                           |
| ---------------------------------- | ---------------------------------------------------------------------------------------- |
| `src/app`                          | Static page entry point, metadata, local font declarations, theme, and styles            |
| `src/data`                         | Recipient, schedule, letter, feature switches, scene order, and game data                |
| `src/store`                        | Zustand adapters, pure navigation rules, anonymous interaction ledger, and storage codec |
| `src/components/layout`            | Chapter loading, recovery UI, keyboard shortcuts, countdown, settings, and navigation    |
| `src/components/scenes`            | One self-contained interaction view per chapter                                          |
| `src/components/art` and `effects` | Original SVG art, responsive canvas snow and particles, and fireworks                    |
| `src/components/three`             | Lazy WebGL renderer and factories for the sunflower and gift box                         |
| `src/hooks` and `utils`            | Countdown, motion, synthesized audio, name normalization, and PNG export                 |

State changes flow through a small explicit action set. The progress record holds the current scene, visited chapters, and allowlisted events. The seed award follows either result of the packet puzzle. Flower growth derives from planting, watering, and bloom events. Refresh uses a validated snapshot from localStorage. Restart resets progress and temporary animation state while preserving visitor preferences. The opening and sealed letter use local visual phases and keep the existing persistence schema. Raw form values live in individual browser controls and are cleared on successful verification or after the wish animation. Navigating away also discards a draft.

The Three.js canvas is layered over its SVG equivalent and takes over after successful initialization. Quality controls limit resolution, shadows, and particles. Context loss and sustained slow frames in auto quality reveal the SVG layer. One canvas owns the current 3D scene and disposes of its geometry, materials, light maps, canvas, and listeners on exit. CSS and 2D loops respond to motion and visibility signals. Web Audio envelopes fade between original chords and effects. Every download is rendered into a browser canvas and saved through a temporary object URL.

The exported folder contains HTML, CSS, JavaScript, fonts, and images. The preview script serves those files for local testing. The same folder can be uploaded to a static host without Node.js at runtime. See [static export documentation](https://nextjs.org/docs/app/guides/static-exports).
