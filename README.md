# Decodify — Decode December Hackathon

Decodify is a 2D platformer game developed with Phaser 3, TypeScript, and Vite for the Decode December Online Preliminary Hackathon.

Players explore different levels, overcome platforming challenges, collect coins, avoid hazards, interact with NPCs, and discover hidden areas. The game introduces custom gameplay mechanics, moving platforms, springboards, and an original enemy.

## Features

- Four playable levels with progressive challenges.
- Custom Moss Hopper enemy with hopping movement.
- Springboards for reaching elevated and difficult platforms.
- Moving platforms that create dynamic traversal challenges.
- Hidden areas and secret coin routes rewarding exploration.
- One-way platforms and spike hazards.
- Collectible coins, score, lives, and enemy-stomping mechanics.
- NPC dialogue and level hint notifications.
- Animated HUD feedback for score, coins, lives, and toast notifications.
- Level progression, pause, restart, and result screens.
- Level Select judge shortcut (`U`) to unlock all levels.

## Levels

| Level | Name | Main Features |
|---|---|---|
| 1-1 | First Steps | Basic movement, jumping, coins, enemies, and spikes |
| 1-2 | The Toolkit | NPC dialogue, springs, and moving platforms |
| 1-3 | The Forgotten Forest | Secret elevated area, hidden coins, springs, moving platforms, and spike hazards |
| 1-4 | Springboard Summit | Spring-based platforming, moving platforms, and custom Moss Hopper enemy |

## Custom Entity

### Moss Hopper

The Moss Hopper is an original enemy introduced in Springboard Summit.

- Uses hopping movement instead of ordinary walking.
- Changes direction when blocked or when approaching an unsupported edge.
- Has its own movement speed and point value.
- Can be defeated using the existing enemy-stomping mechanic.

Implementation: `src/entities/enemies/MossHopper.ts`

Registration: `src/content/index.ts`

## Gameplay Mechanics

### Springboards
Springboards launch the player upward, helping reach elevated platforms and otherwise difficult areas.

### Moving Platforms
Moving platforms travel between positions and allow players to cross gaps and reach elevated routes.

### Secret Area
The Forgotten Forest includes a hidden elevated platform with collectible coins. Players must use springboard movement and careful jumping to discover this area.

### Hazards and Enemies
Players must avoid spike hazards and enemy encounters while navigating each level.

## Controls

| Action | Keys |
|---|---|
| Move | `A` / `D` or Left / Right |
| Jump | `Space`, `W`, `Z`, or Up |
| Duck / Drop through | Down or `S` |
| Start / Confirm / Advance | `Enter` |
| Pause / Resume | `Esc` or `P` |
| Restart current level | `R` |
| Quit from Pause menu | `Q` |
| Unlock all levels | `U` on Level Select |
| Toggle tuning panel | `~` / Backtick |

## HUD and Gameplay Feedback

- Coin and score counters animate when their values change.
- Life counter provides visual feedback when lives change.
- Toast notifications use animated slide-in and slide-out transitions.
- NPC dialogue appears through speech bubbles.

## Technology Stack

- Phaser 3
- TypeScript
- Vite
- Vitest
- Playwright

## Assets and Credits

The game uses procedurally generated Canvas 2D textures defined in `src/core/textures.ts`.

No external sprite, font, or audio assets are currently required by the game. Therefore, there are no third-party asset credits or external asset licenses to list for the current implementation.

See `docs/ASSETS.md` for the asset pipeline and details.

## AI and Offline Behavior

AI integration is optional and is not currently connected to the main gameplay flow.

The optional AI client is available in `src/ai/client.ts`. It uses environment-based configuration and returns `null` when a request fails, times out, or the service is unavailable.

The game does not require an AI server or API key to start and play its registered levels. No API keys should be committed to the repository.

## Installation and Run

Requirements: Node.js 22.12+ LTS.

```bash
npm install
npm run dev
```

For Windows PowerShell:

```powershell
npm.cmd install
npm.cmd run dev
```

## Validation and Testing

Run the following commands before submission:

```powershell
npm.cmd run validate
npm.cmd run typecheck
npm.cmd run test
npm.cmd run build
npm.cmd run check
```

`npm run check` runs the full submission verification, including identity validation, secret scanning, level validation, typechecking, tests, and production build.

## Repository Structure

```text
src/
  content/
  core/
  entities/
    enemies/
  levels/
    world1/
  scenes/
  systems/
  ai/
  ui/
  utils/

public/
docs/
scripts/
```

## Submission

This project is developed for the Decode December Online Preliminary Hackathon.

The project retains the required Decodify identity and includes four playable levels, custom gameplay mechanics, exploration challenges, and the Level Select `U` judge shortcut.

**Enjoy exploring Decodify!**