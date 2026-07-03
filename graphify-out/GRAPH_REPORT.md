# Graph Report - .  (2026-07-03)

## Corpus Check
- Corpus is ~38,147 words - fits in a single context window. You may not need a graph.

## Summary
- 52 nodes · 46 edges · 14 communities (9 shown, 5 thin omitted)
- Extraction: 24% EXTRACTED · 76% INFERRED · 0% AMBIGUOUS · INFERRED: 35 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Skills MD Generator|Skills MD Generator]]
- [[_COMMUNITY_Character Combat Mechanics|Character Combat Mechanics]]
- [[_COMMUNITY_Rage and Weapon Mechanics|Rage and Weapon Mechanics]]
- [[_COMMUNITY_Game Loop and Networking|Game Loop and Networking]]
- [[_COMMUNITY_Input System|Input System]]
- [[_COMMUNITY_Project Planning and Skills|Project Planning and Skills]]
- [[_COMMUNITY_Rendering and Art Style|Rendering and Art Style]]
- [[_COMMUNITY_Collision Detection|Collision Detection]]
- [[_COMMUNITY_HUD and UI|HUD and UI]]
- [[_COMMUNITY_Project Scaffold|Project Scaffold]]
- [[_COMMUNITY_CICD Pipeline|CI/CD Pipeline]]
- [[_COMMUNITY_Testing Strategy|Testing Strategy]]
- [[_COMMUNITY_Project Overview|Project Overview]]
- [[_COMMUNITY_Skills Catalog|Skills Catalog]]

## God Nodes (most connected - your core abstractions)
1. `Combat System` - 5 edges
2. `Phase 1 Foundation Implementation Plan` - 4 edges
3. `Character State Machine` - 3 edges
4. `Collision System` - 3 edges
5. `Match Logic` - 3 edges
6. `Input System` - 3 edges
7. `60fps Fixed Timestep` - 3 edges
8. `Rage Gauge (POW)` - 3 edges
9. `Haohmaru` - 3 edges
10. `parseFrontmatter()` - 2 edges

## Surprising Connections (you probably didn't know these)
- `Haohmaru Character Data` --semantically_similar_to--> `Haohmaru`  [INFERRED] [semantically similar]
  docs/superpowers/plans/2026-07-03-samurai-shodown-phase1.md → docs/superpowers/specs/samurai_shodown_prd.md
- `Combat System` --implements--> `Combat System`  [INFERRED]
  docs/superpowers/specs/2026-07-03-samurai-shodown-phase1-design.md → docs/superpowers/specs/samurai_shodown_prd.md
- `executing-plans skill` --conceptually_related_to--> `Phase 1 Foundation Implementation Plan`  [EXTRACTED]
  SKILLS.md → docs/superpowers/plans/2026-07-03-samurai-shodown-phase1.md
- `subagent-driven-development skill` --conceptually_related_to--> `Phase 1 Foundation Implementation Plan`  [EXTRACTED]
  SKILLS.md → docs/superpowers/plans/2026-07-03-samurai-shodown-phase1.md
- `Game Loop` --semantically_similar_to--> `Game Loop System`  [INFERRED] [semantically similar]
  docs/superpowers/plans/2026-07-03-samurai-shodown-phase1.md → docs/superpowers/specs/2026-07-03-samurai-shodown-phase1-design.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Phase 1 Core Engine Components** — docs_superpowers_plans_2026_07_03_samurai_shodown_phase1_game_loop, docs_superpowers_plans_2026_07_03_samurai_shodown_phase1_input_manager, docs_superpowers_plans_2026_07_03_samurai_shodown_phase1_renderer, docs_superpowers_plans_2026_07_03_samurai_shodown_phase1_character, docs_superpowers_plans_2026_07_03_samurai_shodown_phase1_collision_system, docs_superpowers_plans_2026_07_03_samurai_shodown_phase1_match, docs_superpowers_plans_2026_07_03_samurai_shodown_phase1_hud [INFERRED 0.85]
- **PRD Core Combat Mechanics** — docs_superpowers_specs_samurai_shodown_prd_combat_system, docs_superpowers_specs_samurai_shodown_prd_state_machine, docs_superpowers_specs_samurai_shodown_prd_rage_gauge, docs_superpowers_specs_samurai_shodown_prd_weapon_flipping_technique, docs_superpowers_specs_samurai_shodown_prd_rage_explosion, docs_superpowers_specs_samurai_shodown_prd_weapon_clash [INFERRED 0.85]
- **Online Multiplayer Stack** — docs_superpowers_specs_samurai_shodown_prd_webrtc_p2p, docs_superpowers_specs_samurai_shodown_prd_rollback_netcode, docs_superpowers_specs_samurai_shodown_prd_fixed_timestep_60fps [INFERRED 0.75]

## Communities (14 total, 5 thin omitted)

### Community 0 - "Skills MD Generator"
Cohesion: 0.29
Nodes (7): allSkills, collectSkills(), fs, outputPath, parseFrontmatter(), path, skillDirs

### Community 1 - "Character Combat Mechanics"
Cohesion: 0.33
Nodes (6): Character State Machine, Haohmaru Character Data, Match Logic, Combat System, Character State Machine, Character State Machine

### Community 2 - "Rage and Weapon Mechanics"
Cohesion: 0.33
Nodes (6): Shiro Tokisada Amakusa, Combat System, Rage Explosion, Rage Gauge (POW), Weapon Clash, Weapon Flipping Technique

### Community 3 - "Game Loop and Networking"
Cohesion: 0.40
Nodes (5): Game Loop, Game Loop System, 60fps Fixed Timestep, Rollback Netcode (GGPO-Style), WebRTC P2P

### Community 4 - "Input System"
Cohesion: 0.50
Nodes (5): Input Manager, SOCD Cleaning, Input System, Input State Bit Flags, SOCD Cleaning

### Community 5 - "Project Planning and Skills"
Cohesion: 0.50
Nodes (5): Phase 1 Foundation Implementation Plan, Phase 1 Foundation Design, Samurai Shodown Web Product Requirements Document, executing-plans skill, subagent-driven-development skill

### Community 6 - "Rendering and Art Style"
Cohesion: 0.40
Nodes (5): PixiJS Renderer, High-Level Architecture, Haohmaru, Nakoruru, Neo Geo Art Style

### Community 7 - "Collision Detection"
Cohesion: 0.67
Nodes (4): AABB Overlap Detection, Collision System, Collision System, AABB Collision

### Community 8 - "HUD and UI"
Cohesion: 0.67
Nodes (3): HUD, UI/HUD, HUD Design

## Knowledge Gaps
- **24 isolated node(s):** `fs`, `path`, `skillDirs`, `allSkills`, `outputPath` (+19 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Match Logic` connect `Character Combat Mechanics` to `Collision Detection`?**
  _High betweenness centrality (0.151) - this node is a cross-community bridge._
- **Why does `Combat System` connect `Rage and Weapon Mechanics` to `Character Combat Mechanics`, `Game Loop and Networking`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **Why does `Combat System` connect `Character Combat Mechanics` to `Rage and Weapon Mechanics`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `Combat System` (e.g. with `Combat System` and `Shiro Tokisada Amakusa`) actually correct?**
  _`Combat System` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `Phase 1 Foundation Implementation Plan` (e.g. with `Phase 1 Foundation Design` and `Samurai Shodown Web Product Requirements Document`) actually correct?**
  _`Phase 1 Foundation Implementation Plan` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `Character State Machine` (e.g. with `Haohmaru Character Data` and `Character State Machine`) actually correct?**
  _`Character State Machine` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `Collision System` (e.g. with `AABB Overlap Detection` and `Collision System`) actually correct?**
  _`Collision System` has 3 INFERRED edges - model-reasoned connections that need verification._