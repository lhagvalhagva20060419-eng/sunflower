# Software requirements

Operation Sunflower is a personalized digital New Year gift for Б. Анхтогос, a second-year Computer Networking student at МУИС. It celebrates completing the autumn semester and encourages her interest in cybersecurity. Лхагва is the developer. The intended release is December 31, 2026, and the celebration is for 2027 in Asia/Ulaanbaatar. The Mongolian language and the recipient’s comfort guide the copy. The experience is designed for roughly four to six minutes of voluntary exploration.

## Functional requirements

| ID  | Requirement and outcome                                                                                                                                                                                                                             |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F01 | Open on a full-bleed winter city, a sunflower hologram, and a character-typing terminal. Normalize the configured name variations, show friendly input feedback, and reveal the greeting after a match.                                             |
| F02 | Celebrate the 2026 autumn semester with five completion steps, a 100% progress display, a trophy, and congratulations.                                                                                                                              |
| F03 | Deliver `SUNFLOWER_PACKET` over the fictional PC, Switch, Router, Firewall, and Server route. Show node and link state, hint, restart, error, success, and skip. Reveal a personal message on delivery and award the seed on completion or skip.    |
| F04 | Show the МУИС → Computer Networking → Cybersecurity path, a holographic shield, eight interactive career branches, and Mongolian explanations that leave specialization open.                                                                       |
| F05 | Show the playful 2026-to-2027 update and the eight configured New Year wishes, including unlimited caramel latte and reduced stress.                                                                                                                |
| F06 | Present the seed, planting, watering, and bloom in order. Give keyboard and pointer users controls to inspect the flower. Keep an animated SVG version for lower graphics quality and unavailable or lost WebGL.                                    |
| F07 | Offer an illustrated snowy café with interactive latte, chocolate, book, and sunflower. Reveal the cup name and object messages. Include a small toy-car discovery.                                                                                 |
| F08 | Offer an optional wish with a privacy explanation, lantern launch, wish clearing, and a skip. Blank wishes can launch.                                                                                                                              |
| F09 | Open the procedural gift box, reveal the sunflower and configured optional coffee voucher, and allow PNG saving or continuing.                                                                                                                      |
| F10 | Show the illuminated 2027 skyline, fireworks, petals, and an interactive sunflower-sealed envelope. Open the envelope to reveal the full greeting and developer’s note. Offer fireworks control, sound, PNG greeting, scene revisiting, and replay. |
| F11 | Provide previous and next navigation, accessible progress, motion controls, touch, keyboard, refresh resume, restart, and scene transitions. Allow the story to advance when optional interactions are skipped.                                     |
| F12 | Show the optional Days, Hours, Minutes, and Seconds countdown until January 1, 2027, 00:00 in Ulaanbaatar. Show the New Year message at and after the target.                                                                                       |
| F13 | Offer opt-in generated music and sound effects, independent toggles, volume, crossfades, and scene cues.                                                                                                                                            |

## Non-functional requirements

| Area              | Target                                                                                                                                                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cost and delivery | Zero-cost development and deployable static assets with Vercel Hobby or another static host.                                                                                                                |
| Interaction       | At least 44px targets for primary controls, visible focus, labelled fields, keyboard actions, readable Cyrillic, and reduced-motion rendering.                                                              |
| Layout            | 320px through 1920px, touch and mouse, portrait and landscape, safe-area insets, and zero horizontal overflow.                                                                                              |
| Performance       | Initial usable target around three seconds under reasonable network conditions. Split scene and WebGL code. Adjust particle density, pixel ratio, shadows, and use SVG when appropriate.                    |
| Privacy           | Browser-only text entry, a fixed storage allowlist for progress and preferences, same-origin static resources, and a decorative name check. Add no trackers, form endpoints, secrets, or visitor analytics. |
| Resilience        | Pause active effects in hidden tabs. Dispose of canvas loops and WebGL resources on exit. Recover locally from blocked audio, storage, and graphics.                                                        |
| Maintainability   | Strict TypeScript, centralized copy and settings, reproducible install and validation, original documented artwork, and configuration-ready static deployment.                                              |
| Tone              | Thoughtful encouragement, subtle personal warmth, zero invented grades or private anecdotes. Use original abstract system visuals instead of franchise assets.                                              |

See [verification](TESTING.md) for exercised requirements and measured results.
