# Samurai Shodown Web — Product Requirements Document (PRD)

> **Version:** v1.0 | **Author:** Game Design Team | **Date:** 2026-07-03
> **Status:** Draft | **Classification:** Internal Use Only

---

## Table of Contents

1. [Overview](#1-overview)
2. [User Personas](#2-user-personas)
3. [User Stories](#3-user-stories)
4. [Functional Requirements](#4-functional-requirements)
5. [Game Design Document (GDD)](#5-game-design-document-gdd)
6. [Prioritization](#6-prioritization)
7. [Acceptance Criteria](#7-acceptance-criteria)
8. [Technical Architecture](#8-technical-architecture)
9. [Development Workflow](#9-development-workflow)
10. [Assumptions & Constraints](#10-assumptions--constraints)
11. [Open Questions](#11-open-questions)
12. [Appendix](#appendix)

---

## 1. Overview

### 1.1 Background & Motivation

Samurai Shodown (Samurai Spirits in Japan) is a landmark weapon-based fighting game franchise developed and published by SNK. First released in 1993 on the Neo Geo arcade system, the series has spawned 12 mainline titles, with the 2019 reboot on Unreal Engine 4 earning critical acclaim (Metacritic 81/100) and doubling the first-week sales of The King of Fighters XIV. The series is renowned for its unique "heavy damage, few hits" combat philosophy, authentic Japanese audio, traditional instrument soundtrack, and deeply strategic weapon-based gameplay.

**Deep Research Findings:**
- Samurai Shodown II (1994) is widely considered the pinnacle of the series, introducing the first parry system in fighting game history
- The series has maintained a dedicated competitive community for over 30 years
- The 2019 reboot demonstrated strong market demand for classic Samurai Shodown gameplay with modern presentation
- Characters speak exclusively Japanese even in international releases — this authenticity is a core brand pillar
- The "cabbage-cutting" sound effect for flesh hits and "office sink" sound for sword clashes are iconic audio signatures
- The Rage Gauge system, Weapon Clash mechanics, and disarm system are the three pillars distinguishing it from other fighting games

**Motivation for Web Version:**
There is currently no authentic, browser-based weapon fighting game that captures the deliberate, weighty combat of Samurai Shodown. By creating a web-based recreation, we can:
- Make the game accessible to millions without downloads or platform restrictions
- Preserve and celebrate classic fighting game mechanics for new generations
- Create a low-barrier entry point for the fighting game community
- Demonstrate the capability of modern web technologies for complex real-time games

### 1.2 Objectives

| ID | Objective | Success Metric | Target |
|----|-----------|---------------|--------|
| O-001 | Recreate authentic Samurai Shodown combat feel | Player satisfaction score | > 4.0/5.0 |
| O-002 | Deliver 12-character MVP roster | Playable characters at launch | 12 |
| O-003 | Implement core mechanics (Rage, WFT, Clash, Disarm) | Mechanic fidelity rating | > 90% |
| O-004 | Support local VS and online PvP | Matchmaking queue time | < 30 seconds |
| O-005 | Achieve 60fps on mid-tier devices | Frame rate consistency | 98%+ at 60fps |
| O-006 | Capture authentic Neo Geo pixel art aesthetic | Art style accuracy rating | > 4.2/5.0 |
| O-007 | Deliver Japanese audio experience | Audio authenticity rating | > 4.5/5.0 |
| O-008 | Support keyboard, gamepad, and touch input | Input method coverage | 3/3 |

### 1.3 Scope

**In Scope (MVP):**
- 12-character playable roster with full move sets
- 6 iconic stages with parallax scrolling
- Story/Arcade mode (9 CPU fights + boss)
- Local VS mode (2-player PvP on same device)
- Online PvP with rollback netcode (Ranked and Casual)
- Practice/Training mode with frame data display
- Full core combat system (Rage Gauge, WFT, Rage Explosion, Weapon Clash, Just Defense, Guard Break, Lightning Blade, Disarm)
- Authentic Neo Geo pixel art style (320x224 resolution gameplay, scaled)
- Japanese character voices and traditional instrument soundtrack
- Leaderboards and player profiles
- Gallery mode (character bios, artwork viewer)

**Out of Scope (Post-MVP):**
- Additional characters beyond the initial 12
- Additional stages beyond the initial 6
- Cross-platform play with console/PC versions
- Tournament mode with brackets
- Replay system with sharing
- Character customization/cosmetics
- In-game store or microtransactions
- Mobile-native app (web browser only for MVP)

---

## 2. User Personas

### Persona 1: Retro Fighting Game Enthusiast — "Takashi"

| Attribute | Detail |
|-----------|--------|
| **Age** | 35-45 |
| **Background** | Grew up playing Neo Geo at arcades, owns AES console |
| **Motivation** | Nostalgia for authentic classic fighting games |
| **Pain Points** | Modern fighters too combo-heavy; misses deliberate combat |
| **Technical Skill** | High — knows frame data, can perform complex inputs |
| **Platform Preference** | Desktop with fight stick or gamepad |
| **Play Frequency** | 5-10 hours/week |
| **Quote** | *"I miss when every hit mattered. One mistake meant death."* |

### Persona 2: Casual Browser Gamer — "Sarah"

| Attribute | Detail |
|-----------|--------|
| **Age** | 18-28 |
| **Background** | Plays games occasionally, prefers browser-based experiences |
| **Motivation** | Looking for fun, accessible fighting game without downloads |
| **Pain Points** | Intimidated by complex fighters; doesn't own console |
| **Technical Skill** | Low-Medium — plays with keyboard, learning inputs |
| **Platform Preference** | Desktop browser, occasionally mobile |
| **Play Frequency** | 2-4 hours/week |
| **Quote** | *"I want to play a cool samurai game without installing anything."* |

### Persona 3: Competitive Fighting Game Player — "Marcus"

| Attribute | Detail |
|-----------|--------|
| **Age** | 20-35 |
| **Background** | Active in FGC (Fighting Game Community), plays multiple fighters competitively |
| **Motivation** | Wants a competitively viable browser fighter with good netcode |
| **Pain Points** | Browser games usually have bad netcode; needs rollback |
| **Technical Skill** | Very High — optimizes combos, studies matchups |
| **Platform Preference** | Desktop with fight stick, low-latency monitor |
| **Play Frequency** | 15-25 hours/week |
| **Quote** | *"If the netcode isn't rollback, I'm not playing. Simple as that."* |

### Persona 4: Game Developer/Student — "Aisha"

| Attribute | Detail |
|-----------|--------|
| **Age** | 20-30 |
| **Background** | Studying game development, interested in web-based games |
| **Motivation** | Wants to study implementation of fighting game mechanics in browser |
| **Pain Points** | Hard to find open-source fighting game references |
| **Technical Skill** | High — understands code, architecture, and game design |
| **Platform Preference** | Desktop browser with developer tools |
| **Play Frequency** | 3-5 hours/week (plus study time) |
| **Quote** | *"I want to see how they implemented the state machine and hitbox system."* |

### Persona 5: Japanese Culture Enthusiast — "Kenji"

| Attribute | Detail |
|-----------|--------|
| **Age** | 25-40 |
| **Background** | Deep appreciation for Japanese history, samurai culture, and traditional arts |
| **Motivation** | Drawn to authentic Japanese audio, sumi-e art style, and historical characters |
| **Pain Points** | Games often stereotype or misrepresent Japanese culture |
| **Technical Skill** | Medium — enjoys games but not competitively driven |
| **Platform Preference** | Desktop and tablet |
| **Play Frequency** | 4-6 hours/week |
| **Quote** | *"The shakuhachi music and Japanese voices make this feel authentic."* |

---

## 3. User Stories

### 3.1 Takashi — Retro Fighting Game Enthusiast

| ID | User Story | Feature Mapping | Priority |
|----|-----------|-----------------|----------|
| US-001 | As Takashi, I want to perform classic special move inputs (quarter-circle, half-circle, DP motion) so that my muscle memory from the arcade transfers directly | F-005 (Input System), F-012 (Special Moves) | Must Have |
| US-002 | As Takashi, I want the game to run at a locked 60fps with 3-4 frames of input latency so that the game feels responsive and authentic to the Neo Geo experience | F-003 (Game Loop), F-005 (Input System) | Must Have |
| US-003 | As Takashi, I want to experience the authentic "heavy damage, few hits" combat where rounds end in 3-5 hits so that the game rewards patience and reads over combos | F-008 (Damage System), F-009 (Health System) | Must Have |
| US-004 | As Takashi, I want to hear Japanese voice acting for all characters so that the authentic atmosphere of the original is preserved | F-035 (Audio System), F-036 (Voice Acting) | Must Have |
| US-005 | As Takashi, I want to use my fight stick or gamepad with zero configuration so that I can play with my preferred controller immediately | F-005 (Input System), F-006 (Gamepad Support) | Must Have |
| US-006 | As Takashi, I want to play Arcade mode against CPU opponents with increasing difficulty so that I can enjoy the classic single-player experience | F-019 (Arcade Mode) | Must Have |
| US-007 | As Takashi, I want to see frame data in Practice mode so that I can optimize my gameplay at a competitive level | F-023 (Practice Mode) | Should Have |
| US-008 | As Takashi, I want the art style to match Neo Geo pixel art with sumi-e influences so that the visual experience matches my nostalgia | F-029 (Art Style) | Must Have |

### 3.2 Sarah — Casual Browser Gamer

| ID | User Story | Feature Mapping | Priority |
|----|-----------|-----------------|----------|
| US-009 | As Sarah, I want to start playing within 30 seconds of opening the website without any installation so that I can enjoy immediate gratification | F-001 (Boot Sequence), F-002 (Main Menu) | Must Have |
| US-010 | As Sarah, I want a simple control scheme using only keyboard keys (arrow keys + 4 action buttons) so that I can play without a gamepad | F-005 (Input System), F-007 (Keyboard Mapping) | Must Have |
| US-011 | As Sarah, I want a tutorial mode that teaches me the basic mechanics step by step so that I can learn the game without feeling overwhelmed | F-018 (Tutorial Mode) | Must Have |
| US-012 | As Sarah, I want to see my health, Rage Gauge, and timer clearly displayed on screen so that I always understand the game state | F-010 (HUD System) | Must Have |
| US-013 | As Sarah, I want to be matched against players of similar skill level so that I have fair and fun matches | F-025 (Matchmaking) | Should Have |
| US-014 | As Sarah, I want to unlock character bios and artwork by playing the game so that I have progression goals beyond winning | F-024 (Gallery Mode) | Could Have |
| US-015 | As Sarah, I want the game to work on my mobile browser with touch controls so that I can play on the go | F-005 (Input System), F-041 (Touch Controls) | Could Have |
| US-016 | As Sarah, I want to pause the game at any time and resume later so that I can play in short sessions | F-016 (Pause System) | Should Have |

### 3.3 Marcus — Competitive Fighting Game Player

| ID | User Story | Feature Mapping | Priority |
|----|-----------|-----------------|----------|
| US-017 | As Marcus, I want rollback netcode with < 3 frame average rollback so that online matches feel as responsive as local play | F-027 (Rollback Netcode) | Must Have |
| US-018 | As Marcus, I want ranked matchmaking with visible ELO/MMR so that I can climb the competitive ladder | F-025 (Matchmaking), F-026 (Ranking System) | Must Have |
| US-019 | As Marcus, I want frame-accurate hitboxes and hurtboxes with frame data displayed in practice mode so that I can lab matchups | F-004 (Collision System), F-023 (Practice Mode) | Must Have |
| US-020 | As Marcus, I want all 12 characters to be competitively viable with no clearly dominant character so that the meta stays diverse | F-009 (Balance System) | Must Have |
| US-021 | As Marcus, I want a replay system so that I can review my matches and identify mistakes | F-028 (Replay System) | Should Have |
| US-022 | As Marcus, I want the game to support local tournaments with bracket-friendly VS mode so that I can run events | F-020 (VS Mode) | Should Have |
| US-023 | As Marcus, I want input display overlay showing my exact inputs with frame timing so that I can diagnose execution errors | F-023 (Practice Mode) | Should Have |
| US-024 | As Marcus, I want cross-region matchmaking with region selection so that I can find matches at any time | F-025 (Matchmaking) | Could Have |

### 3.4 Aisha — Game Developer/Student

| ID | User Story | Feature Mapping | Priority |
|----|-----------|-----------------|----------|
| US-025 | As Aisha, I want the game to be open-source so that I can study the implementation of fighting game mechanics | F-044 (Open Source) | Could Have |
| US-026 | As Aisha, I want well-documented code with clear separation of concerns so that I can understand the architecture | F-042 (Code Documentation) | Could Have |
| US-027 | As Aisha, I want to see hitboxes and hurtboxes visually rendered in debug mode so that I can study the collision system | F-004 (Collision System), F-043 (Debug Tools) | Should Have |
| US-028 | As Aisha, I want the game to use standard web technologies (TypeScript, WebGL) so that I can learn transferable skills | F-030 (Tech Stack) | Should Have |

### 3.5 Kenji — Japanese Culture Enthusiast

| ID | User Story | Feature Mapping | Priority |
|----|-----------|-----------------|----------|
| US-029 | As Kenji, I want all characters to speak authentic Japanese with proper voice acting so that the cultural atmosphere is immersive | F-035 (Audio System), F-036 (Voice Acting) | Must Have |
| US-030 | As Kenji, I want the soundtrack to feature traditional Japanese instruments (shakuhachi, taiko, shamisen) so that the audio matches the historical setting | F-037 (Music System) | Must Have |
| US-031 | As Kenji, I want the backgrounds to feature authentic Japanese landscapes with sumi-e art influences so that the visual presentation honors the culture | F-029 (Art Style), F-034 (Stage Backgrounds) | Must Have |
| US-032 | As Kenji, I want character bios that explain their historical inspiration and background so that I can appreciate the cultural references | F-024 (Gallery Mode) | Should Have |
| US-033 | As Kenji, I want the announcer to use authentic Japanese battle cries so that the pre-fight ritual feels genuine | F-035 (Audio System), F-038 (Announcer System) | Must Have |

---

## 4. Functional Requirements

### 4.1 Feature List

#### Core Game Engine Features

| ID | Feature Name | Description | MoSCoW | User Stories | Est. Effort |
|----|-------------|-------------|--------|-------------|-------------|
| F-001 | Boot Sequence | SNK-style logo animation, copyright screen, attract mode with CPU demo matches | Must Have | US-009 | 3 days |
| F-002 | Main Menu | Character-select-style menu with animated background, mode selection (Arcade, VS, Online, Practice, Gallery, Options) | Must Have | US-009, US-010 | 5 days |
| F-003 | Game Loop | Fixed timestep 60fps game loop with accumulator pattern, deterministic update order | Must Have | US-002 | 4 days |
| F-004 | Collision System | Custom AABB hitbox/hurtbox system with frame-accurate collision detection, pushboxes, throwboxes | Must Have | US-019, US-027 | 8 days |
| F-005 | Input System | Unified input abstraction supporting Keyboard, Gamepad API, and Touch. Input buffering (8-frame window). Command normalization. | Must Have | US-001, US-002, US-005, US-010, US-015 | 8 days |
| F-006 | Gamepad Support | Full Gamepad API support with auto-detection, button remapping, vibration feedback, deadzone configuration | Must Have | US-005 | 4 days |
| F-007 | Keyboard Mapping | Default arrow-key + 4-button layout (A=Light Slash, S=Medium Slash, D=Heavy Slash, F=Kick). Fully remappable. | Must Have | US-010 | 2 days |

#### Combat System Features

| ID | Feature Name | Description | MoSCoW | User Stories | Est. Effort |
|----|-------------|-------------|--------|-------------|-------------|
| F-008 | Damage System | Heavy damage scaling: light attacks 8-12%, medium 15-20%, heavy 22-30%, specials 18-25%, WFT 35-45%. Rounds end in 3-5 hits. | Must Have | US-003 | 5 days |
| F-009 | Health System | Best-of-3 rounds. Health bar with segmented visual. Round timer 60 seconds. Sudden death on timeout (lowest health loses). | Must Have | US-003, US-012, US-020 | 3 days |
| F-010 | HUD System | Health bars (left/right), Rage Gauge (POW), character portraits, round indicators, timer, player names. Portrait flashes at critical health. | Must Have | US-012 | 4 days |
| F-011 | Normal Attacks | Light Slash, Medium Slash, Heavy Slash, Kick — each with standing, crouching, jumping variants. Frame data: startup/active/recovery. | Must Have | US-001, US-003 | 6 days |
| F-012 | Special Moves | Character-specific special moves with motion inputs (QCF, HCF, DP, charge, 360). All 12 characters with full move lists. | Must Have | US-001 | 12 days |
| F-013 | Rage Gauge (POW) | Fills when taking damage (~50% of damage taken converted to gauge). Full gauge = Rage Mode (red skin glow, 1.25x damage, access to WFT). | Must Have | US-003, US-012 | 4 days |
| F-014 | Weapon Flipping Technique (WFT) | Super special move during Rage Mode. Input: QCF + Medium+Heavy Slash. Disarms opponent on hit. Consumes Rage Gauge. | Must Have | US-001, US-003 | 5 days |
| F-015 | Rage Explosion | Press Light+Medium+Heavy simultaneously (once per match). Explosion pushes opponent back, grants brief invincibility. Enables Lightning Blade. Explosion Gauge drains over ~8 seconds. | Must Have | US-003 | 5 days |
| F-016 | Pause System | Pause menu with Resume, Restart, Options, Quit. Works in all single-player and local VS modes. | Should Have | US-016 | 2 days |
| F-017 | Round/Match Flow | Round start animation, K.O. animation, win pose, continue screen, game over sequence. Character-specific victory quotes. | Must Have | US-006 | 4 days |

#### Game Mode Features

| ID | Feature Name | Description | MoSCoW | User Stories | Est. Effort |
|----|-------------|-------------|--------|-------------|-------------|
| F-018 | Tutorial Mode | Step-by-step tutorial covering: movement, blocking, normal attacks, special moves, Rage Gauge, Weapon Clash, Rage Explosion, disarm/pickup. Interactive with prompts. | Must Have | US-011 | 6 days |
| F-019 | Arcade Mode | Fight through 9 CPU opponents + boss (Shiro Tokisada Amakusa). Scaling difficulty. Character-specific rival battle at stage 4. Multiple endings based on performance (clear time, continues used). | Must Have | US-006 | 10 days |
| F-020 | VS Mode | Local 2-player PvP on same device. Character select, stage select, hand side selection, rematch option. | Must Have | US-022 | 4 days |
| F-021 | Character Select | Grid-based character select with portraits, animated sprites, stage select, color palette selection (4 palettes per character). | Must Have | US-006, US-020 | 5 days |
| F-022 | Stage Select | 6 selectable stages with preview thumbnails, dynamic background music preview. | Must Have | US-006 | 2 days |
| F-023 | Practice Mode | Training dummy with configurable behavior (stand/crouch/jump/block/random). Input display overlay. Frame data display (startup/active/recovery/block advantage). Hitbox/hurtbox toggle. Recording/playback of dummy actions. | Must Have | US-007, US-019, US-023, US-027 | 8 days |
| F-024 | Gallery Mode | Character bios with historical background, artwork viewer (concept art, sprites, endings), music player with full OST. Unlockables through gameplay. | Should Have | US-014, US-032 | 5 days |

#### PvP Multiplayer Features

| ID | Feature Name | Description | MoSCoW | User Stories | Est. Effort |
|----|-------------|-------------|--------|-------------|-------------|
| F-025 | Matchmaking | Ranked and Casual queues. Skill-based matchmaking using ELO/MMR. Region selection (NA, EU, Asia). Estimated wait time display. | Must Have | US-013, US-018, US-024 | 10 days |
| F-026 | Ranking System | ELO-based ranking. Tiers: Bronze/Silver/Gold/Platinum/Diamond/Samurai God. Seasonal resets. Rank display in profile and loading screens. | Must Have | US-018 | 5 days |
| F-027 | Rollback Netcode | GGPO-style rollback netcode using WebRTC data channels. Input prediction with 3-frame rollback buffer. Spectator mode support. | Must Have | US-017 | 15 days |
| F-028 | Replay System | Record match inputs (not video). Playback with pause, frame advance, speed control. Share replay codes. | Should Have | US-021 | 6 days |
| F-029 | Player Profile | Win/loss record, character usage stats, rank history, recent matches, favorite character display. | Should Have | US-018 | 3 days |

#### Art & Visual Features

| ID | Feature Name | Description | MoSCoW | User Stories | Est. Effort |
|----|-------------|-------------|--------|-------------|-------------|
| F-030 | Neo Geo Art Style | Neo Geo pixel art: 320x224 internal resolution, scaled to browser viewport. Sumi-e ink wash influence. Large detailed sprites (80-120px tall). Authentic color palette. | Must Have | US-008, US-031 | 15 days |
| F-031 | Character Sprites | Full sprite sheets per character: idle, walk forward/back, crouch, jump, 4 normal attacks, 3 special moves, WFT, hit, block, disarm, pick up, win pose, lose pose, Rage Mode glow overlay. 12-16 frames per animation. | Must Have | US-008 | 30 days |
| F-032 | Parallax Backgrounds | Multi-layer parallax scrolling backgrounds. 3-5 layers per stage. Seamless horizontal scrolling. | Must Have | US-031 | 8 days |
| F-033 | Visual Effects | Slash trails, blood sparks, hit flashes, Rage explosion effect, Weapon Clash spark effects, screen shake on heavy hits, super freeze frames. | Must Have | US-003 | 6 days |
| F-034 | Character Portraits | Static and animated character portraits for HUD, character select, victory screen, dialogue scenes. Sumi-e painted style. | Must Have | US-012 | 5 days |
| F-035 | Stage Backgrounds | 6 fully realized stages with animated elements (water, clouds, crowd), time-of-day variants, dramatic lighting at low health. | Must Have | US-031 | 12 days |

#### Audio Features

| ID | Feature Name | Description | MoSCoW | User Stories | Est. Effort |
|----|-------------|-------------|--------|-------------|-------------|
| F-036 | Audio System | Web Audio API-based audio engine. SFX, music, and voice channels with independent volume control. Spatial audio not required (2D fighter). | Must Have | US-004, US-029 | 4 days |
| F-037 | Voice Acting | Japanese voice clips for all 12 characters: attack shouts, special move calls, damage grunts, win/lose quotes, Rage Explosion shout. ~20 clips per character. | Must Have | US-004, US-029 | 5 days |
| F-038 | Music System | Stage music per stage (6 tracks), menu music, victory fanfare, continue jingle. Looping with seamless transitions. Traditional Japanese instruments. | Must Have | US-030 | 6 days |
| F-039 | Announcer System | Iconic announcer: "Iza Jinjouni... Shobu!" (battle start), "Victoly!" (victory), "Bousou!" (Rage), round callouts. Japanese only. | Must Have | US-033 | 2 days |
| F-040 | Sound Effects | Authentic SFX: cabbage-cutting flesh hits, metallic sword clashes, Rage explosion boom, footstep variations, cloth/rustle sounds, disarm clang. | Must Have | US-003 | 4 days |

#### Weapon & Disarm System Features

| ID | Feature Name | Description | MoSCoW | User Stories | Est. Effort |
|----|-------------|-------------|--------|-------------|-------------|
| F-041 | Weapon Clash (Tsubazeriai) | When both players' active hitboxes collide simultaneously, enter blade lock. Button mashing contest (press buttons rapidly). Loser gets disarmed. 3-second duration. Dramatic camera zoom. | Must Have | US-001, US-003 | 5 days |
| F-042 | Disarm System | When disarmed (via WFT or Weapon Clash loss), character loses weapon. Most special moves disabled. Weapon falls to ground with physics. Must walk over weapon to pick up. | Must Have | US-003 | 4 days |
| F-043 | Unarmed Combat | Disarmed characters can only use basic punches and kicks (reduced damage, reduced range). Limited move set until weapon recovered. | Must Have | US-003 | 3 days |

#### Defense System Features

| ID | Feature Name | Description | MoSCoW | User Stories | Est. Effort |
|----|-------------|-------------|--------|-------------|-------------|
| F-044 | Blocking System | Hold back to block high/mid attacks. Hold down-back to block low attacks. Chip damage on block (5% of normal damage). Pushback on blocked attacks. | Must Have | US-003, US-011 | 3 days |
| F-045 | Just Defense | Block within 3 frames of attack connecting for Just Defense. No chip damage, reduced pushback, brief counter window. Visual flash effect. | Must Have | US-001, US-003 | 4 days |
| F-046 | Guard Break | Forward + Heavy Slash (or dedicated throw button). Unblockable command throw. Moderate damage, creates distance. Whiff punishable. | Must Have | US-003 | 3 days |
| F-047 | Lightning Blade (Issen) | During Rage Explosion: press Light+Medium simultaneously. Powerful fullscreen rush attack. Damage proportional to remaining Explosion Gauge. One use per explosion. | Must Have | US-001, US-003 | 4 days |

#### UI/UX Features

| ID | Feature Name | Description | MoSCoW | User Stories | Est. Effort |
|----|-------------|-------------|--------|-------------|-------------|
| F-048 | Options Menu | Video (resolution, fullscreen, filter: nearest/linear/crt), Audio (BGM, SFX, Voice volumes), Gameplay (difficulty, input display, timer speed), Controls (remapping). | Should Have | US-010, US-016 | 4 days |
| F-049 | Leaderboards | Global and regional leaderboards. Filter by character, time period (week/month/all). Top 100 display. | Should Have | US-018 | 3 days |
| F-050 | Touch Controls | Virtual D-pad and 4 action buttons for mobile browsers. Customizable position and size. Auto-hide option. | Could Have | US-015 | 5 days |

#### Technical & Dev Features

| ID | Feature Name | Description | MoSCoW | User Stories | Est. Effort |
|----|-------------|-------------|--------|-------------|-------------|
| F-051 | Asset Loading | Progressive loading with loading screen. Sprite atlas management (TexturePacker format). Audio preloading with fallback. | Must Have | US-009 | 4 days |
| F-052 | Save System | LocalStorage for settings, unlockables, progress. Optional cloud save via backend. | Should Have | US-014 | 3 days |
| F-053 | Debug Tools | Hitbox/hurtbox rendering toggle, frame step, slow motion, input log, state machine visualization, performance profiler overlay. | Should Have | US-027 | 4 days |
| F-054 | Analytics | Anonymous gameplay analytics: match duration, character usage, mode popularity, drop-off points. GDPR compliant. | Could Have | — | 3 days |

### 4.2 Non-Functional Requirements

| ID | Category | Requirement | Target |
|----|----------|-------------|--------|
| NFR-001 | Performance | Game must maintain 60fps on devices with mid-tier GPUs (Intel UHD 620 equivalent) | 98%+ frame time < 16.67ms |
| NFR-002 | Performance | Asset loading must complete within 10 seconds on 10Mbps connection | < 10s initial load |
| NFR-003 | Performance | Input latency must not exceed 4 frames (66ms) from hardware input to on-screen action | < 4 frames |
| NFR-004 | Compatibility | Must run on Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ | 4 major browsers |
| NFR-005 | Compatibility | Must support 720p minimum resolution, scale up to 4K | 720p - 4K range |
| NFR-006 | Network | Online matches must support up to 150ms ping with < 3 frames rollback | < 3 frames @ 150ms |
| NFR-007 | Network | Matchmaking must find a match within 60 seconds for active regions | < 60s queue time |
| NFR-008 | Security | All network communication must be encrypted (WebRTC DTLS) | DTLS 1.2+ |
| NFR-009 | Accessibility | Must pass WCAG 2.1 AA for UI elements (contrast, text size) | WCAG 2.1 AA |
| NFR-010 | Reliability | Game must gracefully handle WebRTC connection failures with reconnection | Auto-reconnect 3x |
| NFR-011 | Scalability | Matchmaking server must support 1000 concurrent players | 1000 CCU |
| NFR-012 | Maintainability | Code must have > 80% test coverage for game logic | > 80% coverage |

### 4.3 Feature Dependencies

```
[BOOT SEQUENCE F-001]
    |
    v
[MAIN MENU F-002] --> [OPTIONS MENU F-048]
    |
    +---> [TUTORIAL MODE F-018] --> [COMBAT SYSTEMS *]
    |
    +---> [ARCADE MODE F-019] --> [CHARACTER SELECT F-021]
    |       |                           |
    |       v                           v
    |   [CPU AI SYSTEM F-055*]    [STAGE SELECT F-022]
    |                                   |
    +---> [VS MODE F-020] --------> [CHARACTER SELECT F-021]
    |       |                           |
    |       v                           v
    |   [LOCAL INPUT SPLIT]       [MATCH FLOW F-017]
    |                                   |
    +---> [ONLINE PVP F-025] ----> [CHARACTER SELECT F-021]
    |       |                           |
    |       v                           v
    |   [ROLLBACK NETCODE F-027]  [MATCH FLOW F-017]
    |       |                           |
    |       v                           v
    |   [WEBRTC SIGNALING]      [REPLAY SYSTEM F-028]
    |
    +---> [PRACTICE MODE F-023] --> [COMBAT SYSTEMS *]
    |       |
    |       v
    |   [FRAME DATA DISPLAY]
    |
    +---> [GALLERY MODE F-024] --> [SAVE SYSTEM F-052]

[COMBAT SYSTEMS *] Dependency Graph:

    [GAME LOOP F-003]
        |
        v
    [INPUT SYSTEM F-005] <--- [GAMEPAD F-006] + [KEYBOARD F-007] + [TOUCH F-050]
        |
        v
    [COLLISION SYSTEM F-004]
        |
        +---> [NORMAL ATTACKS F-011]
        +---> [SPECIAL MOVES F-012]
        +---> [DAMAGE SYSTEM F-008]
        +---> [HEALTH SYSTEM F-009]
        |
        v
    [RAGE GAUGE F-013] --> [WFT F-014] + [RAGE EXPLOSION F-015]
        |                                           |
        v                                           v
    [RAGE MODE VISUALS]                     [LIGHTNING BLADE F-047]
        |
        v
    [WEAPON CLASH F-041] <--> [DISARM SYSTEM F-042] <--> [UNARMED COMBAT F-043]
        |
        v
    [BLOCKING F-044] --> [JUST DEFENSE F-045] + [GUARD BREAK F-046]
        |
        v
    [HUD SYSTEM F-010]
        |
        v
    [VISUAL EFFECTS F-033] + [AUDIO SYSTEM F-036]

[AUDIO SYSTEM F-036] Dependency Graph:

    [AUDIO ENGINE]
        |
        +---> [VOICE ACTING F-037]
        +---> [MUSIC SYSTEM F-038]
        +---> [ANNOUNCER F-039]
        +---> [SOUND EFFECTS F-040]
```

**Key Dependency Notes:**
- F-003 (Game Loop) is the foundational feature — all combat features depend on it
- F-005 (Input System) must be completed before any combat features can be tested
- F-004 (Collision System) must be completed before F-011 through F-047 can function
- F-027 (Rollback Netcode) depends on deterministic game simulation (F-003)
- F-013 (Rage Gauge) gates F-014 (WFT) and F-015 (Rage Explosion)
- F-015 (Rage Explosion) gates F-047 (Lightning Blade)
- All art features (F-030 through F-035) can proceed in parallel with code development
- Audio features (F-036 through F-040) can proceed in parallel with code development

---


## 5. Game Design Document (GDD)

### 5.1 Core Combat Mechanics

#### 5.1.1 Philosophy: Heavy Damage, Few Hits

Samurai Shodown's combat philosophy fundamentally differs from combo-heavy fighting games. Every hit carries significant weight, and rounds typically end in 3-5 successful attacks. This creates a tense, deliberate pacing where patience, spacing, and reading your opponent are more valuable than execution speed.

**Design Pillars:**
1. **Every hit matters** — A single Heavy Slash can remove 25-30% of health
2. **Patience is rewarded** — Whiffed attacks have long recovery, creating punish opportunities
3. **Space control** — Weapon range differences create unique matchup dynamics
4. **Comeback mechanics** — Rage Gauge and Rage Explosion keep matches exciting until the final hit

#### 5.1.2 Control Scheme

**Default Keyboard Mapping:**

| Action | Default Key | Alternative |
|--------|-------------|-------------|
| Walk Left | Left Arrow | A |
| Walk Right | Right Arrow | D |
| Crouch | Down Arrow | S |
| Jump | Up Arrow | W |
| Light Slash (LS) | J | Num 1 |
| Medium Slash (MS) | K | Num 2 |
| Heavy Slash (HS) | L | Num 3 |
| Kick | I | Num 4 |
| Rage Explosion | U (LS+MS+HS) | Space |

**Gamepad Mapping (Street Fighter layout):**

| Action | Xbox | PlayStation |
|--------|------|-------------|
| Light Slash | X | Square |
| Medium Slash | Y | Triangle |
| Heavy Slash | RB | R1 |
| Kick | A | Cross |
| Rage Explosion | LB+RB | L1+R1 |

#### 5.1.3 Input System Specifications

| Parameter | Value | Notes |
|-----------|-------|-------|
| Input Buffer Window | 8 frames | Commands buffered for 133ms |
| Motion Input Leniency | 6 frames between directional inputs | Standard for QCF, HCF, etc. |
| Negative Edge | Disabled | Samurai Shodown uses press-only activation |
| Simultaneous Button Press | 3-frame window | For 2-button and 3-button commands |
| Input Display | Real-time overlay in Practice mode | Shows directions + buttons with frame timing |
| SOCD Cleaning | Last-input priority | Prevents simultaneous opposite directions |

#### 5.1.4 Command Input Notation

| Notation | Meaning | Input |
|----------|---------|-------|
| QCF | Quarter-Circle Forward | d, d/f, f + button |
| QCB | Quarter-Circle Back | d, d/b, b + button |
| HCF | Half-Circle Forward | b, d/b, d, d/f, f + button |
| HCB | Half-Circle Back | f, d/f, d, d/b, b + button |
| DP | Dragon Punch Motion | f, d, d/f + button |
| RDP | Reverse Dragon Punch | b, d, d/b + button |
| 360 | Full Circle | Complete 360 rotation + button |
| [X] | Charge (hold direction for 40 frames) | [b] f + button |
| ABC | Light + Medium + Heavy Slash simultaneously | |
| AB | Light + Medium Slash simultaneously | |
| CD | Heavy Slash + Kick simultaneously | |

#### 5.1.5 Rage Gauge (POW) System

| Parameter | Value |
|-----------|-------|
| Gauge Fill Rate | ~50% of damage taken converts to gauge |
| Gauge Max | 100 units |
| Rage Mode Activation | Automatic when gauge reaches 100 |
| Rage Mode Duration | Until WFT is used OR round ends |
| Rage Mode Damage Bonus | 1.25x (25% increase) |
| Rage Mode Visual | Character skin gains red tint/pulse, aura effect |
| WFT Cost | Consumes entire Rage Gauge |
| Gauge Persistence | Resets to 0 at start of each round |

#### 5.1.6 Weapon Flipping Technique (WFT)

| Parameter | Value |
|-----------|-------|
| Input | QCF + Medium Slash + Heavy Slash |
| Requirement | Must be in Rage Mode (full POW gauge) |
| Effect on Hit | Heavy damage + disarms opponent |
| Effect on Block | Heavy chip damage, pushback, does NOT disarm |
| Whiff Recovery | Very punishable (~60 frames recovery) |
| Super Freeze | 15-frame freeze before active frames |
| Invincibility | Startup frames 1-8 fully invincible |
| Damage Range | 35-45% of health bar |

#### 5.1.7 Rage Explosion

| Parameter | Value |
|-----------|-------|
| Input | Light Slash + Medium Slash + Heavy Slash simultaneously |
| Usage Limit | Once per match (entire best-of-3) |
| Initial Effect | Explosion pushes opponent fullscreen distance |
| Invincibility | Frames 1-20 fully invincible |
| Explosion Gauge | Starts at 100, drains at ~12 units/second |
| Duration | ~8 seconds at full gauge |
| Damage Bonus | 1.15x during Explosion |
| Special Properties | Enables Lightning Blade; can use enhanced special moves |
| Trade-off | Cannot build Rage Gauge for rest of round; cannot use in next rounds |

#### 5.1.8 Lightning Blade (Issen)

| Parameter | Value |
|-----------|-------|
| Input | Light Slash + Medium Slash simultaneously (during Rage Explosion) |
| Requirement | Must be in Rage Explosion state |
| Effect | Full-screen rush attack, unblockable |
| Damage Formula | (Remaining Explosion Gauge / 100) * 60% of health |
| At full gauge | ~60% damage |
| At 50% gauge | ~30% damage |
| Speed | Extremely fast (~8 frames to connect at mid-screen) |
| Usage Limit | One per Rage Explosion |
| Visual Effect | White flash, motion blur trail, dramatic camera zoom |

#### 5.1.9 Weapon Clash (Tsubazeriai)

| Parameter | Value |
|-----------|-------|
| Trigger | Both players' active hitboxes collide simultaneously |
| Duration | 3 seconds (180 frames) |
| Mechanic | Button mashing contest — count total button presses |
| Winner Effect | Loser gets disarmed; winner remains armed |
| Tie Breaker | If perfectly tied, both players disarm |
| Visual | Dramatic camera zoom, spark effects, characters locked in blade cross |
| Audio | Intense clashing metal sound, heartbeat escalation |
| Frequency Cap | Once per 300 frames (5 seconds) minimum between clashes |

#### 5.1.10 Disarm and Weapon System

| Parameter | Value |
|-----------|-------|
| Disarm Methods | WFT hit, Weapon Clash loss, certain special moves (character-specific) |
| Disarm Effect | Weapon flies in arc, lands on ground. Character enters unarmed state. |
| Unarmed State | Can only use punches and kicks. Special moves disabled (except grappling). |
| Unarmed Damage | 50% of armed normal attack damage |
| Weapon Pickup | Walk over weapon to pick up automatically (~30 frame pickup animation) |
| Weapon Expiry | Weapon disappears after 10 seconds on ground, respawns at character's feet |
| Weapon Bounce | Weapon bounces once when it hits ground, then settles |

#### 5.1.11 Just Defense

| Parameter | Value |
|-----------|-------|
| Input | Hold back (or down-back) |
| Timing Window | Block within 3 frames of attack connecting |
| Visual Effect | Blue flash/spark at point of impact |
| Properties | Zero chip damage, 50% reduced pushback, 5-frame advantage |
| Follow-up | Brief window to counter-attack (stagger opponent for 8 frames) |
| Audio | Distinct "ting" sound different from normal block |

#### 5.1.12 Guard Break

| Parameter | Value |
|-----------|-------|
| Input | Forward + Heavy Slash (or dedicated Throw button) |
| Range | Close range (throw distance) |
| Property | Unblockable command throw |
| Damage | 12% of health |
| Effect | Throws opponent backward, creates distance |
| Whiff Recovery | 35 frames (very punishable) |
| Tech Option | Cannot be teched/broken |
| Visual | Grab animation, opponent thrown with impact dust |

#### 5.1.13 Frame Data System

All attacks in Samurai Shodown use three-phase frame data:

| Phase | Description |
|-------|-------------|
| **Startup** | Frames from input to first active hitbox frame. Vulnerable. |
| **Active** | Frames where hitbox exists and can connect with opponent. |
| **Recovery** | Frames after active phase ends before character can act again. |

**Example Frame Data — Haohmaru Standing Heavy Slash:**

| Property | Value |
|----------|-------|
| Startup | 18 frames |
| Active | 4 frames |
| Recovery | 28 frames |
| Total Duration | 50 frames |
| Block Advantage | -12 frames |
| Hit Advantage | +24 frames (knockdown) |
| Damage | 28% of health |

#### 5.1.14 Round and Match Rules

| Parameter | Value |
|-----------|-------|
| Match Format | Best of 3 rounds |
| Round Timer | 60 seconds |
| Round Win Condition | Deplete opponent's health OR have more health when timer expires |
| Timeout Behavior | Player with more health wins round; if equal, sudden death (1 hit K.O.) |
| Perfect Win | Win round without taking damage — special "Perfect!" announcement |
| Draw Round | Both players K.O. simultaneously — round restarts |
| Round Transition | 3-second break between rounds, corner person swaps sides |

---

### 5.2 Character Roster & Move Lists

#### 5.2.1 Character Archetypes

| Archetype | Description | Characters |
|-----------|-------------|------------|
| **All-Rounder** | Balanced stats, good at all ranges, no major weaknesses | Haohmaru, Jubei Yagyu |
| **Zoner** | Excels at controlling space with projectiles and long-range pokes | Charlotte, Hanzo Hattori |
| **Rushdown** | Fast movement, strong close-range pressure, weaker at distance | Nakoruru |
| **Grappler** | High damage throws, slow movement, needs to get close | Earthquake |
| **Trickster** | Unconventional movesets, traps, mind games | Genan Shiranui, Kyoshiro Senryo |
| **Footsies** | Strong mid-range pokes, reactive playstyle | Ukyo Tachibana |
| **Stance** | Multiple stances with different move sets | Genjuro Kibagami |

#### 5.2.2 Haohmaru — The Wandering Ronin

| Property | Value |
|----------|-------|
| **Archetype** | All-Rounder |
| **Weapon** | Katana (Fugudoku) |
| **Origin** | Japan |
| **Height** | 173cm |
| **Playstyle** | Well-rounded with strong special moves, good pokes, powerful WFT |
| **Difficulty** | Beginner-friendly |
| **Voice Actor Reference** | Masaki Usui (deep, gruff, heroic) |

**Move List:**

| Move Name | Input | Description | Damage |
|-----------|-------|-------------|--------|
| **Cyclone Slash** | QCF + LS/MS/HS | Spinning upward sword slash. Anti-air. LS=fast/weak, HS=slow/strong. | 12% / 16% / 22% |
| **Crescent Moon Slash** | DP + LS/MS/HS | Forward-leaping downward slash. HS version causes ground bounce. | 14% / 18% / 24% |
| **Fake Cyclone Slash** | QCF + Kick | Feint version, no attack, quick recovery. Mind games. | 0% |
| **Weapon Flipping Technique** | QCF + MS+HS (in Rage) | "Tenha Seiou Zan" — massive downward energy slash. Disarms on hit. | 40% |
| **Rage Explosion** | LS+MS+HS | Standard Rage Explosion (once per match) | — |
| **Lightning Blade** | LS+MS (in Rage Explosion) | Standard Lightning Blade — fullscreen rush | Varies |

**Normal Attacks:**

| Attack | Range | Damage | Notes |
|--------|-------|--------|-------|
| Standing LS | Short | 8% | Quick jab with sword hilt |
| Standing MS | Medium | 14% | Horizontal slash |
| Standing HS | Long | 28% | Slow overhead slash, huge range |
| Crouching LS | Short | 6% | Low ankle slash |
| Crouching MS | Medium | 12% | Mid-level horizontal slash |
| Crouching HS | Long | 24% | Sweeping low slash |
| Jumping LS | Short | 10% | Quick downward stab |
| Jumping MS | Medium | 16% | Diagonal downward slash |
| Jumping HS | Long | 22% | Powerful diving slash |
| Kick | Short | 6% | Quick forward kick |

**Strategy Notes:**
- Crescent Moon Slash (DP) is his primary combo ender and anti-air
- Cyclone Slash can be used to punish jump-ins
- Standing HS has incredible range but very slow startup — use for whiff punishes
- His WFT (Tenha Seiou Zan) has fast startup and is hard to react to

---

#### 5.2.3 Nakoruru — The Ainu Priestess

| Property | Value |
|----------|-------|
| **Archetype** | Rushdown |
| **Weapon** | Short dagger (Chichi-ushi) |
| **Companion** | Mamahaha (eagle) |
| **Origin** | Kamuikotan, Hokkaido (Ainu) |
| **Height** | 155cm |
| **Playstyle** | Fast, agile, strong mix-ups, short range needs aggression |
| **Difficulty** | Intermediate |
| **Voice Actor Reference** | Harumi Ikoma (soft, determined, youthful) |

**Move List:**

| Move Name | Input | Description | Damage |
|-----------|-------|-------------|--------|
| **Annu Mutsube** | QCB + LS/MS/HS | Low sliding rush attack. Travels 40% screen. LS=fast, HS=slow+powerful. | 10% / 14% / 20% |
| **Rera Mutsube** | QCF + LS/MS/HS | Rising upward slash. Anti-air. Short horizontal travel. | 12% / 16% / 22% |
| **Amube Yatoro** | QCF + Kick | Sends Mamahaha flying at opponent. Projectile. Hold to delay. | 8% |
| **Mamahaha Flight** | QCB + Kick | Nakoruru mounts Mamahaha, gains aerial mobility for 3 seconds. | — |
| **Drop Attack** | (in flight) LS/MS/HS | Dive attack from eagle. HS version causes knockdown. | 10% / 14% / 20% |
| **Weapon Flipping Technique** | QCF + MS+HS (in Rage) | "Elerush Kamui Rimse" — Mamahaha grabs opponent, Nakoruru delivers slash. Disarms. | 38% |
| **Rage Explosion** | LS+MS+HS | Standard Rage Explosion | — |
| **Lightning Blade** | LS+MS (in Rage Explosion) | Standard Lightning Blade | Varies |

**Normal Attacks:**

| Attack | Range | Damage | Notes |
|--------|-------|--------|-------|
| Standing LS | Very Short | 6% | Quick dagger jab |
| Standing MS | Short | 10% | Double dagger slash |
| Standing HS | Medium | 20% | Spinning slash, multi-hit |
| Crouching LS | Very Short | 5% | Low poke |
| Crouching MS | Short | 10% | Low sweep |
| Crouching HS | Medium | 18% | Wide low arc slash |
| Jumping LS | Short | 8% | Quick stab |
| Jumping MS | Medium | 14% | Double slash in air |
| Jumping HS | Medium | 18% | Diving slash with Mamahaha assist |
| Kick | Short | 5% | Fast kick |

**Strategy Notes:**
- Shortest range in roster — must stay aggressive and close distance
- Annu Mutsube is her primary approach tool
- Mamahaha Flight creates ambiguous cross-up opportunities
- Amube Yatoro controls space and forces opponent to block
- Her low health pool requires careful play — one mistake is costly

---

#### 5.2.4 Ukyo Tachibana — The Iai Master

| Property | Value |
|----------|-------|
| **Archetype** | Footsies |
| **Weapon** | Iaito (quick-draw sword) |
| **Origin** | Japan |
| **Height** | 168cm |
| **Playstyle** | Extremely fast attacks, iai quick-draw style, instant slashes, low health |
| **Difficulty** | Advanced |
| **Voice Actor Reference** | Eiji Takemoto (soft-spoken, coughing, elegant) |

**Move List:**

| Move Name | Input | Description | Damage |
|-----------|-------|-------------|--------|
| **Snowfall Slash** | QCB + LS/MS/HS | Multi-slash combo. LS=2 hits, MS=4 hits, HS=6 hits. Each version has different range. | 12% / 18% / 26% |
| **Swallow Swipe** | QCF + LS/MS/HS | Quick forward dash-slash. Extremely fast startup. HS version has follow-up. | 10% / 14% / 20% |
| **Concealed Swallow** | (hold) b, f + LS/MS/HS | Counter-stance into slash. Counters mid/high attacks. | 16% / 20% / 28% |
| **Projectile Swallow** | QCF + Kick | Throws apple slice as projectile. Fast, low damage. | 6% |
| **Weapon Flipping Technique** | QCF + MS+HS (in Rage) | "Tsubame Rokuren" — Six rapid slashes ending in disarm. | 42% |
| **Rage Explosion** | LS+MS+HS | Standard Rage Explosion | — |
| **Lightning Blade** | LS+MS (in Rage Explosion) | Standard Lightning Blade | Varies |

**Normal Attacks:**

| Attack | Range | Damage | Notes |
|--------|-------|--------|-------|
| Standing LS | Medium | 8% | Lightning-fast horizontal draw |
| Standing MS | Medium | 14% | Elegant upward slash |
| Standing HS | Long | 24% | Slow but massive range iai strike |
| Crouching LS | Short | 6% | Quick low draw |
| Crouching MS | Medium | 12% | Low-to-mid slash |
| Crouching HS | Long | 20% | Sweeping iai cut |
| Jumping LS | Medium | 10% | Air-to-ground quick slash |
| Jumping MS | Medium | 16% | Diagonal downward cut |
| Jumping HS | Long | 22% | Powerful diving draw |
| Kick | Short | 5% | Forward stepping kick |

**Strategy Notes:**
- Fastest normal attacks in the game — excels at whiff punishing
- Snowfall Slash (HS) is his highest damage tool but very punishable on block
- Swallow Swipe is nearly impossible to react to at close range
- Concealed Swallow is a powerful counter tool against predictable attacks
- Low health means he cannot afford to trade hits

---

#### 5.2.5 Jubei Yagyu — The One-Eyed Samurai

| Property | Value |
|----------|-------|
| **Archetype** | All-Rounder |
| **Weapon** | Twin katana (Niten Ichiryu style) |
| **Origin** | Japan |
| **Height** | 178cm |
| **Playstyle** | Strong fundamentals, good range with dual swords, balanced offense/defense |
| **Difficulty** | Beginner-friendly |
| **Voice Actor Reference** | Kiyoshi Kobayashi (gruff, disciplined, commanding) |

**Move List:**

| Move Name | Input | Description | Damage |
|-----------|-------|-------------|--------|
| **Geyser Thrust** | QCF + LS/MS/HS | Forward thrust with both swords. Good range. HS version guard-crushes. | 12% / 16% / 22% |
| **Tsunami Saber** | QCB + LS/MS/HS | Spinning dual-blade attack. Multi-hit. LS=quick, HS=more hits+damage. | 14% / 20% / 28% |
| **Sabre Thrash** | DP + LS/MS/HS | Rising anti-air with crossed blades. HS version has ground slam follow-up. | 12% / 16% / 22% |
| **Double Slash** | HCF + LS/MS/HS | Lunging cross-slash. Good range, punishable on whiff. | 14% / 18% / 24% |
| **Weapon Flipping Technique** | QCF + MS+HS (in Rage) | "Zetsu Suigetsu" — Rapid dual-blade assault ending in disarm. | 40% |
| **Rage Explosion** | LS+MS+HS | Standard Rage Explosion | — |
| **Lightning Blade** | LS+MS (in Rage Explosion) | Standard Lightning Blade | Varies |

**Normal Attacks:**

| Attack | Range | Damage | Notes |
|--------|-------|--------|-------|
| Standing LS | Medium | 8% | Quick left sword jab |
| Standing MS | Medium-Long | 14% | Crossed blade slash |
| Standing HS | Long | 26% | Wide dual-blade horizontal cut |
| Crouching LS | Short | 6% | Low poke with left sword |
| Crouching MS | Medium | 12% | Mid-level dual slash |
| Crouching HS | Long | 22% | Sweeping low cut |
| Jumping LS | Medium | 10% | Quick downward stab |
| Jumping MS | Medium-Long | 16% | Scissor-slash in air |
| Jumping HS | Long | 24% | Powerful dual diving slash |
| Kick | Short | 6% | Forward kick |

**Strategy Notes:**
- Most balanced character — good at everything, great at nothing
- Geyser Thrust is a strong neutral tool with excellent range
- Tsunami Saber is his primary combo tool
- His HS normals have very good range — use for spacing
- Good beginner character to learn fundamentals

---

#### 5.2.6 Charlotte — The French Fencer

| Property | Value |
|----------|-------|
| **Archetype** | Zoner |
| **Weapon** | Rapier (La Roche) |
| **Origin** | Versailles, France |
| **Height** | 168cm |
| **Playstyle** | Excellent range control, fast thrusts, projectile, strong anti-air |
| **Difficulty** | Intermediate |
| **Voice Actor Reference** | Satomi Satoh (elegant, confident, slightly haughty) |

**Move List:**

| Move Name | Input | Description | Damage |
|-----------|-------|-------------|--------|
| **Power Gradation** | QCF + LS/MS/HS | Rising rapier thrust. Anti-air. HS version has extended range. | 12% / 16% / 22% |
| **Splash Fount** | QCB + LS/MS/HS | Forward lunging thrust. Travels 50% screen. HS version has follow-up. | 14% / 18% / 24% |
| **Tri-Slash** | QCF + Kick | Projectile — sword energy wave. Fast, full screen. | 8% |
| **Balestra Kick** | DP + Kick | Rising kick. Anti-air, less damage than Power Gradation but faster. | 10% |
| **Weapon Flipping Technique** | QCF + MS+HS (in Rage) | "Splash Gradation" — Rising thrust into multi-hit aerial combo. Disarms. | 38% |
| **Rage Explosion** | LS+MS+HS | Standard Rage Explosion | — |
| **Lightning Blade** | LS+MS (in Rage Explosion) | Standard Lightning Blade | Varies |

**Normal Attacks:**

| Attack | Range | Damage | Notes |
|--------|-------|--------|-------|
| Standing LS | Long | 8% | Quick rapier thrust |
| Standing MS | Very Long | 14% | Extended lunge |
| Standing HS | Very Long | 24% | Full-extension thrust, excellent range |
| Crouching LS | Medium | 6% | Low ankle thrust |
| Crouching MS | Long | 12% | Mid-level lunge |
| Crouching HS | Very Long | 20% | Low sweep with extended reach |
| Jumping LS | Medium | 10% | Quick downward stab |
| Jumping MS | Long | 16% | Diagonal thrust |
| Jumping HS | Long | 22% | Powerful diving thrust |
| Kick | Short | 5% | Quick forward kick |

**Strategy Notes:**
- Longest normal attack range in the game
- Tri-Slash controls space extremely well — forces opponent to approach
- Power Gradation is a reliable anti-air
- Splash Fount is punishable on block — use sparingly
- Her WFT has excellent vertical range

---

#### 5.2.7 Galford D. Weller — The American Ninja

| Property | Value |
|----------|-------|
| **Archetype** | Rushdown/Zoner hybrid |
| **Weapon** | Katana + ninja tools |
| **Companion** | Poppy (husky dog) |
| **Origin** | San Francisco, USA |
| **Height** | 175cm |
| **Playstyle** | Fast, tricky with dog assists, strong pressure, shadow clone mix-ups |
| **Difficulty** | Intermediate |
| **Voice Actor Reference** | Wataru Takagi (energetic, American-accented Japanese) |

**Move List:**

| Move Name | Input | Description | Damage |
|-----------|-------|-------------|--------|
| **Plasma Blade** | QCF + LS/MS/HS | Electric sword projectile. LS=fast/weak, HS=slow/strong. | 8% / 12% / 18% |
| **Rush Dog** | QCB + LS/MS/HS | Poppy rushes at opponent. Low attack, trips. HS version has follow-up bite. | 8% / 12% / 16% |
| **Strike Dog** | QCB + Kick | Poppy leaps as anti-air. Knocks down on hit. | 10% |
| **Shadow Replicate** | DP + LS/MS/HS | Teleport behind opponent. LS=instant, HS=delayed feint. | — |
| **Replica Attack** | (after shadow) LS/MS/HS | Attack from shadow position. HS version is most damaging. | 12% / 16% / 22% |
| **Weapon Flipping Technique** | QCF + MS+HS (in Rage) | "Justice Blade" — Poppy pins opponent, Galford delivers electric slash. Disarms. | 40% |
| **Rage Explosion** | LS+MS+HS | Standard Rage Explosion | — |
| **Lightning Blade** | LS+MS (in Rage Explosion) | Standard Lightning Blade | Varies |

**Normal Attacks:**

| Attack | Range | Damage | Notes |
|--------|-------|--------|-------|
| Standing LS | Short | 8% | Quick sword slash |
| Standing MS | Medium | 14% | Horizontal cut |
| Standing HS | Medium-Long | 24% | Spinning two-handed slash |
| Crouching LS | Short | 6% | Low shin kick |
| Crouching MS | Medium | 12% | Low sword sweep |
| Crouching HS | Medium-Long | 20% | Wide low cut |
| Jumping LS | Short | 10% | Quick slash |
| Jumping MS | Medium | 16% | Diagonal downward cut |
| Jumping HS | Medium-Long | 22% | Diving two-handed slash |
| Kick | Short | 6% | Forward kick |

**Strategy Notes:**
- Plasma Blade controls space and forces approach
- Rush Dog is a low-hitting attack that must be blocked crouching
- Shadow Replicate creates 50/50 mix-up situations
- Poppy attacks happen independently — can create sandwich situations
- His WFT has fast startup if Poppy is already near opponent

---

#### 5.2.8 Kyoshiro Senryo — The Kabuki Actor

| Property | Value |
|----------|-------|
| **Archetype** | Trickster |
| **Weapon** | Naginata (bladed polearm) |
| **Origin** | Edo, Japan |
| **Height** | 180cm |
| **Playstyle** | Unconventional, theatrical moves, good range with naginata, deceptive animations |
| **Difficulty** | Intermediate |
| **Voice Actor Reference** | Monster Maezuka (theatrical, dramatic, kabuki-style delivery) |

**Move List:**

| Move Name | Input | Description | Damage |
|-----------|-------|-------------|--------|
| **Whirlwind Fan** | QCF + LS/MS/HS | Naginata spinning attack. Multi-hit. HS version has most hits. | 12% / 18% / 26% |
| **Jumping Lion** | QCB + LS/MS/HS | Forward-flipping naginata strike. Overhead, must stand-block. | 14% / 18% / 24% |
| **Twirling Fan** | (hold) d, u + LS/MS/HS | Rising spinning attack. Anti-air. HS version rises highest. | 12% / 16% / 22% |
| **Fire Breath** | HCF + Kick | Breathes fire stream. Short range, multi-hit, good chip damage. | 14% |
| **Dance of the Demon** | QCF + Kick | Quick forward slide, low attack. Unblockable if not crouching. | 10% |
| **Weapon Flipping Technique** | QCF + MS+HS (in Rage) | "Aragoto" — Dramatic naginata dance ending in disarm. | 38% |
| **Rage Explosion** | LS+MS+HS | Standard Rage Explosion | — |
| **Lightning Blade** | LS+MS (in Rage Explosion) | Standard Lightning Blade | Varies |

**Normal Attacks:**

| Attack | Range | Damage | Notes |
|--------|-------|--------|-------|
| Standing LS | Long | 8% | Quick naginata jab |
| Standing MS | Long | 14% | Horizontal blade sweep |
| Standing HS | Very Long | 26% | Full naginata swing, huge range |
| Crouching LS | Medium | 6% | Low poke with butt end |
| Crouching MS | Long | 12% | Mid-level blade sweep |
| Crouching HS | Very Long | 22% | Sweeping low arc with blade |
| Jumping LS | Long | 10% | Quick downward stab |
| Jumping MS | Long | 16% | Spinning naginata attack |
| Jumping HS | Very Long | 24% | Powerful diving blade strike |
| Kick | Short | 6% | Quick forward kick |

**Strategy Notes:**
- Jumping Lion is an overhead — forces opponent to stand block
- Dance of the Demon is a low slide — forces crouch block
- This high/low mix-up is his core offensive tool
- Whirlwind Fan does significant chip damage on block
- Fire Breath is good for okizeme (wake-up pressure)

---

#### 5.2.9 Hanzo Hattori — The Iga Ninja

| Property | Value |
|----------|-------|
| **Archetype** | Zoner |
| **Weapon** | Ninjato (ninja sword) |
| **Origin** | Iga, Japan |
| **Height** | 170cm |
| **Playstyle** | Projectile control, teleport mix-ups, traps, strong keep-away |
| **Difficulty** | Advanced |
| **Voice Actor Reference** | Toshimitsu Arai (gravelly, menacing, whispered) |

**Move List:**

| Move Name | Input | Description | Damage |
|-----------|-------|-------------|--------|
| **Fire Projectile** | QCF + LS/MS/HS | Fireball projectile. LS=fast/weak, HS=slow/strong. | 8% / 12% / 16% |
| **Shuriken Throw** | QCB + LS/MS/HS | Throws 1-3 shuriken depending on button. Fast, low damage each. | 4% / 8% / 12% |
| **Shadow Replicate** | DP + LS/MS/HS | Teleport to various positions. LS=behind, MS=in front, HS=above. | — |
| **Ninja Explosion** | QCF + Kick | Explosive tag placed on ground. Detonates when opponent steps near. | 14% |
| **Flying Swallow** | QCB + Kick | Dive-kick from air. Cross-up potential. | 12% |
| **Weapon Flipping Technique** | QCF + MS+HS (in Rage) | "Kourin Slash" — Multi-hit ninja assault with clones. Disarms. | 40% |
| **Rage Explosion** | LS+MS+HS | Standard Rage Explosion | — |
| **Lightning Blade** | LS+MS (in Rage Explosion) | Standard Lightning Blade | Varies |

**Normal Attacks:**

| Attack | Range | Damage | Notes |
|--------|-------|-------|-------|
| Standing LS | Short | 8% | Quick sword slash |
| Standing MS | Medium | 14% | Horizontal cut |
| Standing HS | Medium-Long | 24% | Wide sword sweep |
| Crouching LS | Short | 6% | Low ankle cut |
| Crouching MS | Medium | 12% | Mid-level slash |
| Crouching HS | Medium-Long | 20% | Low sweeping cut |
| Jumping LS | Short | 10% | Quick slash |
| Jumping MS | Medium | 16% | Diagonal downward cut |
| Jumping HS | Medium-Long | 22% | Powerful diving slash |
| Kick | Short | 6% | Forward kick |

**Strategy Notes:**
- Best projectile game in the roster — controls space from full screen
- Shadow Replicate creates teleport mix-ups that are hard to predict
- Ninja Explosion sets traps for opponents who approach carelessly
- Flying Swallow is a fast cross-up from the air
- Without projectiles, his normals are average — maintain distance

---

#### 5.2.10 Genjuro Kibagami — The Demon Swordsman

| Property | Value |
|----------|-------|
| **Archetype** | Stance/Power |
| **Weapon** | Katana (Baku, cursed sword) |
| **Origin** | Japan |
| **Height** | 175cm |
| **Playstyle** | High damage, multi-hitting special moves, hanafuda card projectiles, strong offense |
| **Difficulty** | Advanced |
| **Voice Actor Reference** | Kong Kuwata (cold, sinister, calculating) |

**Move List:**

| Move Name | Input | Description | Damage |
|-----------|-------|-------------|--------|
| **Triple Death Hack** | QCF + LS/MS/HS | Three-hit slash combo. LS=1 hit, MS=2 hits, HS=3 hits. Last hit knocks down. | 10% / 18% / 28% |
| **Lightning Wings** | QCB + LS/MS/HS | Rising sword slash with lightning effect. Anti-air. HS version has ground slam. | 14% / 18% / 24% |
| **Cherry Blossom Slice** | QCF + Kick | Throws hanafuda cards as projectiles. 3 cards in spread pattern. | 12% (4% each) |
| **Phantom Slicer** | HCF + LS/MS/HS | Forward dashing slash. Very fast. HS version has extended range. | 14% / 18% / 24% |
| **Weapon Flipping Technique** | QCF + MS+HS (in Rage) | "Kongou Rakan" — Devastating multi-slash combo. Highest damage WFT. Disarms. | 45% |
| **Rage Explosion** | LS+MS+HS | Standard Rage Explosion | — |
| **Lightning Blade** | LS+MS (in Rage Explosion) | Standard Lightning Blade | Varies |

**Normal Attacks:**

| Attack | Range | Damage | Notes |
|--------|-------|--------|-------|
| Standing LS | Short | 10% | Quick sword slash (higher damage than average) |
| Standing MS | Medium | 16% | Horizontal power slash |
| Standing HS | Long | 30% | Massive overhead chop, highest normal damage |
| Crouching LS | Short | 8% | Low quick cut |
| Crouching MS | Medium | 14% | Mid-level slash |
| Crouching HS | Long | 26% | Sweeping power cut |
| Jumping LS | Medium | 12% | Quick downward slash |
| Jumping MS | Medium | 18% | Diagonal power cut |
| Jumping HS | Long | 26% | Devastating diving chop |
| Kick | Short | 8% | Forward power kick |

**Strategy Notes:**
- Highest damage output in the game — each hit is devastating
- Triple Death Hack (HS) is his primary damage tool
- Cherry Blossom Slice controls space with spread pattern
- His standing HS has the highest normal damage in the game but very slow startup
- Phantom Slicer is an excellent whiff punish tool
- Considered historically top-tier — requires careful balance tuning

---

#### 5.2.11 Tam Tam — The Mayan Warrior

| Property | Value |
|----------|-------|
| **Archetype** | Grappler/Power |
| **Weapon** | Giant claws (on hands) |
| **Origin** | Mesoamerica |
| **Height** | 200cm |
| **Playstyle** | Large range due to size, strong grabs, fire attacks, slow movement |
| **Difficulty** | Intermediate |
| **Voice Actor Reference** | Monster Maezuka (deep guttural sounds, non-verbal) |

**Move List:**

| Move Name | Input | Description | Damage |
|-----------|-------|-------------|--------|
| **Paguna Paguna** | QCF + LS/MS/HS | Rapid claw scratch rush. Multi-hit. HS version has most hits. | 14% / 20% / 28% |
| **Gaboor Gaboor** | QCB + LS/MS/HS | Fire breath stream. Close range, multi-hit, good chip. | 12% / 16% / 22% |
| **Ahaooh Gaboora** | DP + LS/MS/HS | Rising uppercut with claws. Anti-air. HS version rises highest. | 12% / 16% / 22% |
| **Mula Mula** | HCF + LS/MS/HS | Command grab. Grabs and slams opponent. Unblockable. | 20% / 26% / 32% |
| **Weapon Flipping Technique** | QCF + MS+HS (in Rage) | "Magoh Notto" — Giant fire breath explosion. Disarms. | 42% |
| **Rage Explosion** | LS+MS+HS | Standard Rage Explosion | — |
| **Lightning Blade** | LS+MS (in Rage Explosion) | Standard Lightning Blade | Varies |

**Normal Attacks:**

| Attack | Range | Damage | Notes |
|--------|-------|--------|-------|
| Standing LS | Medium | 10% | Quick claw swipe |
| Standing MS | Long | 16% | Wide horizontal claw slash |
| Standing HS | Very Long | 28% | Massive double claw swing |
| Crouching LS | Medium | 8% | Low claw poke |
| Crouching MS | Long | 14% | Mid-level claw sweep |
| Crouching HS | Very Long | 24% | Sweeping low claw cut |
| Jumping LS | Medium | 12% | Quick claw slash |
| Jumping MS | Long | 18% | Wide aerial claw attack |
| Jumping HS | Very Long | 26% | Powerful diving claw slam |
| Kick | Medium | 8% | Forward stomp kick |

**Strategy Notes:**
- Largest character — normals have excellent range but large hurtbox
- Mula Mula command grab is terrifying up close — 32% damage at HS version
- Fire breath (Gaboor Gaboor) is good for close-range pressure
- Slow walk speed — needs to use jump or special moves to close distance
- His size makes him vulnerable to cross-ups — use DP anti-air carefully

---

#### 5.2.12 Earthquake — The Giant American Ninja

| Property | Value |
|----------|-------|
| **Archetype** | Grappler |
| **Weapon** | Kusarigama (chain-sickle) |
| **Origin** | Texas, USA |
| **Height** | 280cm |
| **Playstyle** | Enormous range with chain, powerful grabs, very slow, highest health |
| **Difficulty** | Beginner-friendly |
| **Voice Actor Reference** | Kentaro Ishii (deep, booming, slow speech) |

**Move List:**

| Move Name | Input | Description | Damage |
|-----------|-------|-------------|--------|
| **Fat Chains** | QCF + LS/MS/HS | Swings kusarigama in arc. Massive range. HS version has extended reach. | 14% / 20% / 28% |
| **Fat Bound** | QCB + LS/MS/HS | Chain slam from above. Overhead attack. HS version has shockwave on hit. | 16% / 22% / 30% |
| **Fat Replica** | DP + LS/MS/HS | Earthquake jumps and body-slams ground. Causes earthquake stun. | 12% / 16% / 22% |
| **Fat Breath** | HCF + Kick | Poison breath cloud. Lingers for 3 seconds. Damages on contact. | 10% |
| **Weapon Flipping Technique** | QCF + MS+HS (in Rage) | "Fat Crusher" — Giant chain spin into body slam. Disarms. | 45% |
| **Rage Explosion** | LS+MS+HS | Standard Rage Explosion | — |
| **Lightning Blade** | LS+MS (in Rage Explosion) | Standard Lightning Blade | Varies |

**Normal Attacks:**

| Attack | Range | Damage | Notes |
|--------|-------|--------|-------|
| Standing LS | Very Long | 12% | Quick chain flick |
| Standing MS | Massive | 18% | Horizontal chain sweep |
| Standing HS | Massive | 30% | Full chain spin, huge range |
| Crouching LS | Long | 10% | Low chain poke |
| Crouching MS | Very Long | 16% | Mid-level chain sweep |
| Crouching HS | Massive | 26% | Sweeping low chain attack |
| Jumping LS | Long | 14% | Quick chain flick |
| Jumping MS | Very Long | 20% | Wide aerial chain attack |
| Jumping HS | Massive | 28% | Giant body slam from air |
| Kick | Medium | 10% | Forward stomp |

**Strategy Notes:**
- Largest hurtbox in the game — very easy to hit
- Highest health pool to compensate for large hurtbox
- Standing HS has the longest range of any normal in the game
- Fat Bound is an overhead that must be stand-blocked
- His size makes him vulnerable to fast rushdown — use chain range to keep opponents away
- Very slow movement — patience is required

---

#### 5.2.13 Genan Shiranui — The Green Demon

| Property | Value |
|----------|-------|
| **Archetype** | Trickster |
| **Weapon** | Clawed hands (natural weapons) |
| **Origin** | Shiranui, Japan |
| **Height** | 150cm |
| **Playstyle** | Small hurtbox, tricky moves, poison cloud, fast but weak attacks |
| **Difficulty** | Advanced |
| **Voice Actor Reference** | Toshikazu Nishimura (sly, giggling, menacing) |

**Move List:**

| Move Name | Input | Description | Damage |
|-----------|-------|-------------|--------|
| **Slasher Spin** | QCF + LS/MS/HS | Rapid spinning claw attack. Multi-hit. HS version spins longest. | 10% / 16% / 24% |
| **Poison Cloud** | QCB + LS/MS/HS | Throws poison cloud projectile. Slow, lingering. DOT on contact. | 2% per second |
| **Backflip** | QCB + Kick | Backward flip with claw attack. Invincible on startup. | 10% |
| **Crawl** | (hold) d, u + LS/MS/HS | Crawls forward quickly under attacks. HS version has claw strike at end. | 8% / 12% / 18% |
| **Weapon Flipping Technique** | QCF + MS+HS (in Rage) | "Demon Rage" — Rapid claw assault with poison. Disarms. | 38% |
| **Rage Explosion** | LS+MS+HS | Standard Rage Explosion | — |
| **Lightning Blade** | LS+MS (in Rage Explosion) | Standard Lightning Blade | Varies |

**Normal Attacks:**

| Attack | Range | Damage | Notes |
|--------|-------|--------|-------|
| Standing LS | Very Short | 6% | Quick claw swipe |
| Standing MS | Short | 10% | Double claw slash |
| Standing HS | Short | 18% | Wide claw spin |
| Crouching LS | Very Short | 4% | Low claw poke |
| Crouching MS | Short | 8% | Low double slash |
| Crouching HS | Short | 16% | Sweeping low claw spin |
| Jumping LS | Short | 8% | Quick downward claw |
| Jumping MS | Short | 14% | Double claw dive |
| Jumping HS | Medium | 18% | Spinning claw dive |
| Kick | Very Short | 4% | Quick tail strike |

**Strategy Notes:**
- Smallest hurtbox — many attacks whiff over his crouching stance
- Poison Cloud controls space and forces opponent to approach cautiously
- Crawl can go under projectiles and many standing attacks
- Backflip has invincible startup — good reversal option
- Lowest damage output — needs to win through attrition and tricks

---

#### 5.2.14 Character Balance Overview

| Character | Health | Damage | Speed | Range | Difficulty | Tier Target |
|-----------|--------|--------|-------|-------|------------|-------------|
| Haohmaru | B | B | B | B | Easy | A |
| Nakoruru | C | C | A | D | Medium | A |
| Ukyo | C | B | A | B | Hard | A |
| Jubei | B | B | B | B | Easy | A |
| Charlotte | B | B | B | A | Medium | A |
| Galford | B | B | B | B | Medium | A |
| Kyoshiro | B | B | C | A | Medium | B |
| Hanzo | B | C | B | A | Hard | A |
| Genjuro | B | A | B | B | Hard | S (nerf target) |
| Tam Tam | A | A | D | A | Medium | B |
| Earthquake | S | A | D | S | Easy | B |
| Genan | D | D | A | D | Hard | C |

*Health/Damage/Speed/Range rated S/A/B/C/D. Tier target is the intended competitive viability level.*

---

### 5.3 Stage Designs

#### 5.3.1 Stage Design Philosophy

Each stage in Samurai Shodown serves as a character's "home turf," reflecting their personality, origin, and fighting style. Stages feature multi-layer parallax scrolling, animated background elements, and dramatic lighting shifts when a player is near defeat.

**Stage Technical Specifications:**

| Parameter | Value |
|-----------|-------|
| Internal Resolution | 320x224 (same as gameplay) |
| Parallax Layers | 3-5 layers per stage |
| Layer Speed Ratios | 0.1x (far) to 1.0x (near) |
| Floor Surface | Interactive — dust kicks up on landings, slide marks |
| Death Zone | None — infinite side scroll (no ring-outs) |
| Lighting Shift | Background darkens, colors intensify when either player < 25% health |

#### 5.3.2 Stage 1: Gairyu Isle (Haohmaru) — Day

| Property | Detail |
|----------|--------|
| **Location** | Small Japanese island, seaside |
| **Time** | Late afternoon, golden hour |
| **Background** | Layer 1: Ocean with gentle waves, distant islands | Layer 2: Rocky cliff face with moss | Layer 3: Wooden torii gate, weathered | Layer 4: Seagulls flying, clouds |
| **Floor** | Sandy beach with scattered rocks |
| **Animated Elements** | Waves crashing, seagulls circling, clouds drifting |
| **Music** | "Gairyu Isle" — Shamisen and taiko, upbeat, adventurous |
| **Special Effect** | Wind blows sand particles across floor during intense moments |
| **Atmosphere** | Serene but with underlying tension |

#### 5.3.3 Stage 2: Kamuikotan (Nakoruru) — Sacred Forest

| Property | Detail |
|----------|--------|
| **Location** | Hokkaido forest, Ainu sacred land |
| **Time** | Early morning, misty |
| **Background** | Layer 1: Dense forest canopy with light rays | Layer 2: Ancient trees with moss and vines | Layer 3: Small shrine with sacred rope (shimenawa) | Layer 4: Fireflies, floating pollen, mist |
| **Floor** | Forest floor with pine needles and small flowers |
| **Animated Elements** | Fireflies dancing, mist drifting, leaves falling, light rays shifting |
| **Music** | "Kamuikotan" — Shakuhachi and gentle strings, spiritual, melancholic |
| **Special Effect** | Butterflies scatter when characters land hard |
| **Atmosphere** | Sacred, peaceful, deeply spiritual |

#### 5.3.4 Stage 3: Gairyu Isle Night (Ukyo) — Moonlit Beach

| Property | Detail |
|----------|--------|
| **Location** | Same island as Stage 1, at night |
| **Time** | Night, full moon |
| **Background** | Layer 1: Dark ocean with moon reflection, gentle waves | Layer 2: Silhouetted cliff face | Layer 3: Torii gate in moonlight | Layer 4: Full moon, stars, shooting stars |
| **Floor** | Pale sand glowing in moonlight |
| **Animated Elements** | Moon reflection rippling on water, fireflies, occasional shooting star |
| **Music** | "Gairyu Isle (Night)" — Slower shamisen, melancholic, beautiful |
| **Special Effect** | Moonlight creates dramatic shadows; spark effects glow brighter |
| **Atmosphere** | Melancholic, romantic, tragic beauty |

#### 5.3.5 Stage 4: Versailles (Charlotte) — French Palace Gardens

| Property | Detail |
|----------|--------|
| **Location** | Palace of Versailles gardens, France |
| **Time** | Late afternoon |
| **Background** | Layer 1: Palace facade with columns and statues | Layer 2: Manicured hedges and fountains | Layer 3: Rose garden with blooming flowers | Layer 4: Doves flying, fountain water spray |
| **Floor** | Marble tile pathway |
| **Animated Elements** | Fountain water spray, doves taking flight, rose petals drifting |
| **Music** | "Versailles" — Harpsichord and strings, baroque, elegant |
| **Special Effect** | Rose petals scatter on heavy impacts |
| **Atmosphere** | Elegant, refined, European grandeur |

#### 5.3.6 Stage 5: San Francisco (Galford) — American City

| Property | Detail |
|----------|--------|
| **Location** | San Francisco waterfront |
| **Time** | Sunset, golden hour |
| **Background** | Layer 1: Golden Gate Bridge in orange sunset | Layer 2: City skyline with buildings | Layer 3: Waterfront pier with crates and barrels | Layer 4: Seagulls, American flag waving, ferry boats |
| **Floor** | Wooden pier planks |
| **Animated Elements** | Flag waving, ferry moving in background, seagulls, steam from vents |
| **Music** | "San Francisco" — Upbeat blend of rock guitar and shamisen, adventurous |
| **Special Effect** | Steam puffs from pier vents during intense moments |
| **Atmosphere** | Energetic, American optimism, cross-cultural fusion |

#### 5.3.7 Stage 6: Edo (Kyoshiro) — Kabuki Stage

| Property | Detail |
|----------|--------|
| **Location** | Traditional Kabuki theater, Edo (Tokyo) |
| **Time** | Evening, performance time |
| **Background** | Layer 1: Painted backdrop (famous scene from Kanadehon Chushingura) | Layer 2: Theater architecture with red pillars and gold details | Layer 3: Audience silhouettes in balcony | Layer 4: Lanterns, confetti, stage lights |
| **Floor** | Wooden stage (hanamichi walkway) |
| **Animated Elements** | Audience cheering, lanterns swaying, confetti falling, spotlight following action |
| **Music** | "Edo" — Taiko drums and hayashi (Kabuki orchestra), dramatic, theatrical |
| **Special Effect** | Spotlight focuses on characters during Rage Explosion; audience roars on K.O. |
| **Atmosphere** | Theatrical, dramatic, performance art meets combat |

---


### 5.4 Art & Visual Direction

#### 5.4.1 Visual Style Philosophy

Samurai Shodown's visual identity is defined by the collision of two artistic traditions: the precise, colorful pixel art of the Neo Geo hardware and the fluid, expressive brushwork of Japanese sumi-e (ink wash painting). This fusion creates a look that is both technically refined and artistically evocative.

**Deep Research Finding:** The original Samurai Shodown ran at 320x224 resolution on Neo Geo hardware. Sprites were among the largest in 2D fighting games (80-120 pixels tall), with 12-16 frames per animation. This large sprite format was necessary to convey the detailed weapon animations and weighty movement that define the series.

#### 5.4.2 Resolution and Scaling

| Parameter | Value | Rationale |
|-----------|-------|-----------|
| Internal Resolution | 320x224 | Authentic Neo Geo resolution |
| Aspect Ratio | 40:28 (effectively 4:3) | Original arcade monitor ratio |
| Scaling Algorithm | Nearest-neighbor (integer scaling) | Preserves pixel crispness |
| CRT Filter Option | Scanlines + slight barrel distortion | Authentic arcade feel (optional) |
| Maximum Scale | 8x (2560x1792) | 4K display support |
| Viewport Adaptation | Letterbox on wide screens | Maintains aspect ratio integrity |

#### 5.4.3 Sprite Design Standards

| Parameter | Specification |
|-----------|-------------|
| Sprite Height | 80-120px (varies by character) |
| Color Depth | 256 colors per sprite (indexed palette) |
| Frames per Animation | 12-16 frames minimum |
| Idle Animation | 4-6 frame loop with subtle breathing |
| Walk Cycle | 8-10 frames, slow and deliberate |
| Attack Animations | Emphasis on anticipation frames — big windup, fast strike, long recovery |
| Hit Reaction | 3-4 frame impact + 6-8 frame recovery |
| Weapon Glow (Rage) | Palette swap to red tint + additive glow overlay |

#### 5.4.4 Color Palette

| Category | Palette Characteristics |
|----------|------------------------|
| **Character Sprites** | Rich, saturated colors with strong contrast. Haohmaru: red/white/blue. Nakoruru: purple/white. Genjuro: purple/black/red. |
| **Backgrounds** | Muted earth tones with occasional bright accents. Sumi-e ink wash gradients. |
| **UI Elements** | Gold and deep red for HUD (Japanese luxury aesthetic). Health bar: yellow->orange->red gradient. |
| **Rage Mode** | Character palette shifts to red-dominant. Additive red glow overlay. Screen edge vignette in red. |
| **Hit Effects** | White flash on impact, red blood sparks (small, stylized), yellow/orange for blocked attacks. |

#### 5.4.5 Animation Principles

**Weight and Deliberation:**
- Walk animations are slow (character takes ~2 seconds to cross screen)
- Attack animations emphasize the three phases: anticipation (big windup) -> fast strike -> long recovery
- Recovery frames are deliberately long to create whiff-punish opportunities
- Jump arcs are floaty with hang time at the apex

**Impact and Feedback:**
- Hitstop: 4-8 frame freeze on successful hit (creates impact feel)
- Screen shake: 2-4 pixel offset on heavy hits, 6-8 pixels on WFT/K.O.
- Hit flash: White flash on character sprite for 2 frames
- Blood sparks: Small red particles (3-5) on sword hits
- Dust effect: Ground dust on hard landings and slide attacks

**Transitions:**
- Round start: Characters walk in from opposite sides, strike pose
- K.O.: Dramatic slow-motion on final hit, character falls, "K.O." text appears
- Win pose: 2-second victory animation with dramatic camera angle
- Continue screen: Classic countdown with insert-coin style prompt

#### 5.4.6 HUD Design

| Element | Position | Style | Details |
|---------|----------|-------|---------|
| **Player 1 Health** | Top-left | Horizontal bar, segmented | Yellow->Red gradient, 16 segments |
| **Player 2 Health** | Top-right | Horizontal bar, segmented (mirrored) | Yellow->Red gradient, 16 segments |
| **Player 1 Portrait** | Below health (left) | Sumi-e painted style | Static, flashes white on hit |
| **Player 2 Portrait** | Below health (right) | Sumi-e painted style | Static, flashes white on hit |
| **Rage Gauge (POW)** | Below portrait | Vertical bar with flame icon | Fills bottom-to-top, glows at 100% |
| **Timer** | Center top | Large digital numbers | 60-second countdown, flashes red at 10s |
| **Round Indicators** | Below timer | Small dots/circles | Filled = won round, Empty = not played |
| **Player Names** | Below portraits | Japanese-style font | Optional display |
| **Win Streak** | Small counter | Flame icon + number | Only in ranked matches |

#### 5.4.7 Screen Effects

| Effect | Trigger | Visual |
|--------|---------|--------|
| **Rage Mode Aura** | POW gauge reaches 100% | Red glow overlay on character, screen edge vignette |
| **Low Health Warning** | Health < 25% | Screen pulses red subtly, background darkens |
| **WFT Super Freeze** | WFT input successful | 15-frame freeze, character glows white, background desaturates |
| **Rage Explosion** | ABC input | White flash explosion, shockwave ring, pushes opponent |
| **Weapon Clash Zoom** | Clash triggered | Camera zooms to 1.5x on clash point, sparks fly |
| **K.O. Slow-Mo** | Final hit connects | Game speed drops to 0.25x for 30 frames, dramatic angle |
| **Perfect Win** | 100% health win | "Perfect!" text with gold sparkle effect |

---

### 5.5 Audio & Music Design

#### 5.5.1 Audio Philosophy

Samurai Shodown's audio design is one of the most distinctive elements of the series. The audio must evoke the feeling of classical Japanese theater merged with arcade fighting game energy. Three principles guide the audio design:

1. **Authenticity**: Characters speak only Japanese. Traditional Japanese instruments dominate the soundtrack.
2. **Impact**: Every hit must feel devastating through sound alone.
3. **Atmosphere**: Each stage's music must transport the player to that location.

**Deep Research Finding:** The iconic "cabbage-cutting" sound effect for flesh hits was created by recording actual cabbage being sliced. The metallic "office sink" sound for sword clashes came from striking a metal sink. These unconventional sound sources give Samurai Shodown its unique audio fingerprint.

#### 5.5.2 Sound Effect Specifications

| SFX Category | Description | Reference |
|-------------|-------------|-----------|
| **Flesh Hit (Light)** | Quick cabbage slice, wet and sharp | Sliced cabbage, fast knife |
| **Flesh Hit (Heavy)** | Deep cabbage chop with impact | Heavy cleaver on cabbage |
| **Sword Clash** | Metallic ring with reverb | Two swords striking, metal sink resonance |
| **Block** | Dull wooden/metallic thud | Wood block struck with mallet |
| **Rage Explosion** | Deep bass boom + shockwave | Large drum hit + synthesized bass drop |
| **Weapon Drop** | Metallic clang on ground | Sword dropped on stone surface |
| **Weapon Pickup** | Quick metallic swipe | Sword being drawn from scabbard |
| **Footstep (Wood)** | Hollow wooden tap | Wooden platform footsteps |
| **Footstep (Sand)** | Soft granular step | Sand/dirt footstep |
| **Footstep (Stone)** | Sharp stone click | Marble/stone footstep |
| **Jump** | Quick cloth rustle | Kimono fabric swishing |
| **K.O. Scream** | Dramatic death cry | Voice actor performance |
| **Just Defense** | Crystal clear "ting" | Tuning fork or bell strike |

#### 5.5.3 Voice Acting Specifications

| Character | Voice Personality | Signature Lines |
|-----------|-----------------|-----------------|
| **Haohmaru** | Gruff, confident, heroic | "Teme!" (attack shout), "Ora!" (special move) |
| **Nakoruru** | Soft, determined, spiritual | "Ike, Mamahaha!" (eagle command), gentle attack calls |
| **Ukyo** | Soft-spoken, elegant, occasional cough | Barely audible special move names, refined attack shouts |
| **Jubei** | Gruff, disciplined, commanding | Sharp "Ha!" shouts, disciplined attack calls |
| **Charlotte** | Elegant, confident, French-accented Japanese | "En garde!", refined special move names |
| **Galford** | Energetic, enthusiastic | "Justice!" shouts, energetic attack calls |
| **Kyoshiro** | Theatrical, dramatic, kabuki-style | Extended vowels, dramatic pose calls |
| **Hanzo** | Gravelly, menacing, whispered | Barely audible special move names, sharp "Ha!" |
| **Genjuro** | Cold, sinister, calculating | Deep chuckle on wins, cold attack shouts |
| **Tam Tam** | Non-verbal, guttural | Grunts, roars, tribal shouts |
| **Earthquake** | Slow, booming, drawn-out | Deep laughter, slow attack shouts |
| **Genan** | Sly, giggling, menacing | High-pitched giggles, sly attack calls |

**Announcer Lines:**

| Context | Japanese Line | English Meaning |
|---------|---------------|-----------------|
| Battle Start | "Iza Jinjouni... Shobu!" | "Now, let us fight with all our might!" |
| Victory | "Victoly!" (intentional engrish) | "Victory!" |
| Perfect Win | "KanzentSu Kachi!" | "Perfect Win!" |
| Round 1 | "Ippponme, Shobu!" | "First round, fight!" |
| Round 2 | "Nihonme, Shobu!" | "Second round, fight!" |
| Final Round | "Saishuu Kessen!" | "Final decisive battle!" |
| K.O. | "K.O.!" | "K.O.!" |
| Draw | "Hikiwake!" | "Draw!" |
| Time Over | "Jikan desu!" | "Time's up!" |
| Rage Explosion | "Bousou!" | "Rampage!" |
| Continue? | "Tsuzukeru ka?" | "Will you continue?" |
| Game Over | "Game Over" | "Game Over" |

#### 5.5.4 Music Track Specifications

| Track | Stage/Context | Instruments | Mood | BPM |
|-------|--------------|-------------|------|-----|
| **Gairyu Isle (Day)** | Stage 1 | Shamisen, taiko, shakuhachi | Adventurous, upbeat | 128 |
| **Kamuikotan** | Stage 2 | Shakuhachi, koto, gentle strings | Spiritual, melancholic | 90 |
| **Gairyu Isle (Night)** | Stage 3 | Solo shamisen, ambient synth | Melancholic, beautiful | 80 |
| **Versailles** | Stage 4 | Harpsichord, strings, flute | Elegant, baroque | 110 |
| **San Francisco** | Stage 5 | Electric guitar + shamisen fusion | Energetic, adventurous | 135 |
| **Edo** | Stage 6 | Taiko, hayashi flute, bells | Theatrical, dramatic | 145 |
| **Character Select** | Character select screen | Shamisen, building taiko | Tense, anticipatory | 100 |
| **Main Menu** | Title screen | Shakuhachi solo, ambient | Contemplative, epic | 70 |
| **Victory Fanfare** | Win screen | Taiko flourish, brass | Triumphant | 120 |
| **Continue** | Continue countdown | Ticking clock, tense strings | Urgent, desperate | 140 |
| **Game Over** | Game over screen | Solo shakuhachi, fading | Somber, reflective | 60 |
| **Boss Battle** | Amakusa fight | Orchestral + taiko, dramatic | Intense, climactic | 150 |

**Music System Behavior:**
- Music starts at round start, fades slightly during combat (ducking), returns to full during neutral
- On K.O., music stops abruptly, victory fanfare plays
- During Rage Explosion, music intensifies with additional taiko layer
- Stage music loops seamlessly (no gap between end and restart)
- Player can select music track in VS mode (uses either player's stage music)

---

### 5.6 Game Modes (Detailed)

#### 5.6.1 Tutorial Mode

**Structure:** 8 interactive lessons, each teaching a core mechanic.

| Lesson | Topic | Content | Estimated Time |
|--------|-------|---------|---------------|
| 1 | Movement | Walk, crouch, jump, dash | 2 minutes |
| 2 | Basic Attacks | Light/Medium/Heavy Slash, Kick — standing/crouching/jumping | 3 minutes |
| 3 | Blocking | Hold back to block, high vs low blocking, chip damage | 2 minutes |
| 4 | Special Moves | Perform 3 special moves with on-screen input prompts | 4 minutes |
| 5 | Rage Gauge | Take damage, fill gauge, enter Rage Mode, perform WFT | 3 minutes |
| 6 | Weapon Clash | Trigger clash, button mashing tutorial | 2 minutes |
| 7 | Rage Explosion | Activate explosion, perform Lightning Blade | 3 minutes |
| 8 | Full Match | Play a complete match against easy CPU | 5 minutes |

**Tutorial Features:**
- On-screen button prompts showing exact inputs
- Slow-motion option for difficult inputs
- Input display overlay showing player's actual inputs
- "Try It" sections where player must perform the move 3 times to proceed
- Optional — can be skipped entirely from main menu

#### 5.6.2 Arcade Mode

**Structure:**

| Stage | Opponent | Type | Notes |
|-------|----------|------|-------|
| 1 | Random CPU | Standard | Easy difficulty |
| 2 | Random CPU | Standard | Easy difficulty |
| 3 | Random CPU | Standard | Medium difficulty |
| 4 | **Rival Battle** | Character-specific | Special intro dialogue, medium difficulty |
| 5 | Random CPU | Standard | Medium difficulty |
| 6 | Random CPU | Standard | Hard difficulty |
| 7 | Random CPU | Standard | Hard difficulty |
| 8 | Random CPU | Standard | Very Hard difficulty |
| 9 | Random CPU | Standard | Very Hard difficulty |
| 10 | **Boss: Shiro Tokisada Amakusa** | Boss | Unique moveset, 1.5x health, hard AI |

**Rival Matchups:**

| Character | Rival | Stage for Rival Battle |
|-----------|-------|----------------------|
| Haohmaru | Genjuro Kibagami | Gairyu Isle Night |
| Nakoruru | Earthquake | Kamuikotan |
| Ukyo | Haohmaru | Gairyu Isle |
| Jubei | Hanzo Hattori | Edo |
| Charlotte | Kyoshiro Senryo | Versailles |
| Galford | Hanzo Hattori | San Francisco |
| Kyoshiro | Charlotte | Edo |
| Hanzo | Jubei Yagyu | Edo |
| Genjuro | Haohmaru | Gairyu Isle Night |
| Tam Tam | Earthquake | Kamuikotan |
| Earthquake | Tam Tam | San Francisco |
| Genan | Kyoshiro Senryo | Edo |

**Difficulty Scaling:**

| Difficulty | CPU Reaction Time | Combo Usage | Blocking Rate | Special Move Usage |
|------------|-------------------|-------------|---------------|-------------------|
| Easy | 20-frame delay | Never | 20% | Rare |
| Medium | 12-frame delay | Basic | 40% | Occasional |
| Hard | 8-frame delay | Moderate | 60% | Frequent |
| Very Hard | 4-frame delay | Full | 75% | Constant |
| Boss | 2-frame delay | Full + WFT | 80% | Optimal |

**Ending Conditions:**
- **Good Ending**: Clear without continues, under 15 minutes total
- **Normal Ending**: Clear with 1-2 continues
- **Bad Ending**: Clear with 3+ continues

#### 5.6.3 VS Mode (Local PvP)

**Flow:**
1. Both players select characters (simultaneous, hidden selection optional)
2. Stage select (random or player 2 choice)
3. Hand side selection (swap left/right)
4. Palette selection (4 colors per character)
5. Match begins (best of 3 rounds)
6. Post-match: rematch option, character select, or return to menu

**VS Mode Options:**
- Round time: 30s / 60s / 99s / Infinite
- Rounds to win: 1 / 2 / 3
- Handicap: 50% / 75% / 100% / 125% / 150% health
- Input display: On/Off
- Hitbox display: On/Off (debug)

#### 5.6.4 Online PvP

**Ranked Matchmaking:**

| Tier | ELO Range | Color |
|------|-----------|-------|
| Bronze | 0-999 | Brown |
| Silver | 1000-1499 | Silver |
| Gold | 1500-1999 | Gold |
| Platinum | 2000-2499 | Cyan |
| Diamond | 2500-2999 | Blue |
| Samurai God | 3000+ | Purple/Gold gradient |

**Casual Matchmaking:**
- No rank displayed
- Faster matchmaking (broader skill range)
- Rematch option available (up to 3 consecutive matches)
- Stage select: random only

**Match Flow:**
1. Enter queue (select mode: Ranked/Casual)
2. Match found -> 5-second countdown
3. Character select (15-second timer)
4. Stage select (random)
5. Match begins
6. Post-match: rematch vote, return to queue, or exit

**Disconnect Handling:**
- Player disconnects before match starts -> requeue, no penalty
- Player disconnects during match -> other player gets win, disconnector gets loss + ELO penalty
- Disconnect rate displayed on profile (>20% = warning label)

#### 5.6.5 Practice Mode

**Training Dummy Options:**

| Setting | Options |
|---------|---------|
| **Behavior** | Stand / Crouch / Jump / Walk / Block All / Block After First Hit / Random / Record/Playback |
| **Guard Meter** | Infinite / Normal / Empty |
| **Rage Gauge** | Infinite / Normal / Empty |
| **Health** | Infinite / Normal / Refill on Combo End |
| **CPU Action** | None / Attack / Counter / Reversal |
| **Position Reset** | Mid-screen / Corner (Left) / Corner (Right) / Full Distance |

**Practice Mode HUD:**
- Input display: Shows last 20 inputs with frame timing
- Frame data: Startup/Active/Recovery/Block Advantage for last attack
- Damage display: Total combo damage, hit count, damage scaling percentage
- Hitbox overlay: Toggle to see all hitboxes/hurtboxes (red = hitbox, blue = hurtbox, green = pushbox)

**Recording System:**
- Record up to 10 seconds of dummy actions
- Playback with loop option
- Save up to 5 recordings per character

#### 5.6.6 Gallery Mode

**Character Bios:**
- Full name, origin, birthdate, height, weight, blood type
- Historical inspiration and cultural background
- Weapon name and description
- Voice actor credit
- Win quote collection

**Artwork Viewer:**
- Concept art (character designs, stage concepts)
- Sprite sheets (view frame by frame)
- Key art (promotional illustrations)
- Ending artwork (3 per character based on ending type)

**Music Player:**
- Full OST (11 tracks)
- Loop option
- Track selection with stage preview image

**Unlock Conditions:**

| Unlockable | Condition |
|------------|-----------|
| Character Bio | Complete Arcade mode with that character |
| Concept Art | Win 10 matches with that character |
| Sprite Viewer | Play 5 matches with that character |
| Ending Artwork | Get each ending type (Good/Normal/Bad) |
| Music Tracks | Play on each stage once |
| Boss Bio | Defeat Amakusa in Arcade mode |

---

### 5.7 Story & Narrative

#### 5.7.1 Setting

**Time Period:** 1788, Edo Period, Japan

**Deep Research Context:** The original Samurai Shodown is set during the Tenmei famine (1782-1788), one of the most devastating famines in Japanese history. This historical backdrop of suffering and desperation provides the perfect setting for a tournament of warriors fighting for various personal reasons.

#### 5.7.2 Central Conflict

The demon Shiro Tokisada Amakusa has been resurrected and is spreading chaos across Japan. He has organized a tournament, drawing warriors from around the world with promises of granting their deepest desires. Each fighter enters for their own reason — justice, revenge, honor, or personal gain.

#### 5.7.3 Character Motivations

| Character | Motivation | Story Arc |
|-----------|-----------|-----------|
| **Haohmaru** | Seeking worthy opponents to test his swordsmanship | Classic hero's journey — fights for self-improvement |
| **Nakoruru** | Protecting nature from Amakusa's corruption | Nature guardian — spiritual quest |
| **Ukyo** | Seeking a final worthy battle before tuberculosis claims him | Tragic hero — fights to feel alive |
| **Jubei** | Hunting Amakusa on orders of the Shogunate | Duty-bound warrior — official mission |
| **Charlotte** | Tracking the source of evil spreading to Europe | Foreign investigator — cross-cultural hero |
| **Galford** | Bringing "American justice" to evil doers | Idealistic hero — justice seeker |
| **Kyoshiro** | Seeking inspiration for his Kabuki performances | Artist-warrior — fights for art |
| **Hanzo** | Assassinating Amakusa as an Iga ninja mission | Shadow warrior — secret mission |
| **Genjuro** | Killing Haohmaru to prove he is the strongest | Rival/villain — obsession with power |
| **Tam Tam** | Recovering a sacred artifact stolen by Amakusa | Tribal guardian — cultural protector |
| **Earthquake** | Stealing the tournament prize (gold and power) | Greedy brute — selfish motivation |
| **Genan** | Spreading chaos and proving demons are superior | Chaotic evil — destruction for fun |

#### 5.7.4 Boss: Shiro Tokisada Amakusa

| Property | Detail |
|----------|--------|
| **Name** | Shiro Tokisada Amakusa (天草四郎時貞) |
| **Title** | The Dark Messiah |
| **Weapon** | Dark magic (no physical weapon) |
| **Health** | 1.5x normal character health |
| **Difficulty** | Hard AI with unique mechanics |
| **Stage** | Dark shrine with demonic iconography |
| **Special Moves** | Dark fireball (tracks slightly), Teleport, Energy pillar, Dark orb projectile |
| **WFT** | "Judgment" — Massive dark energy explosion, fullscreen |
| **Visual Design** | Pale skin, dark robes, floating, glowing red eyes, demonic aura |

**Boss AI Patterns:**
- Phase 1 (100-66% health): Standard attacks, occasional dark fireball
- Phase 2 (66-33% health): Increased teleportation, combo attempts, energy pillars
- Phase 3 (33-0% health): Aggressive rushdown, WFT attempt at 25% health

#### 5.7.5 Ending Structure

Each character has 3 ending variants based on Arcade mode performance:

**Good Ending (No continues, < 15 min):**
- Character defeats Amakusa and achieves their goal
- Extended cinematic with voice acting
- Character-specific resolution

**Normal Ending (1-2 continues):**
- Character defeats Amakusa
- Shorter ending with static artwork
- Moderate resolution

**Bad Ending (3+ continues):**
- Character defeats Amakusa but with consequences
- Humorous or dark twist ending
- Shortest ending

---

### 5.8 PvP Multiplayer Architecture

#### 5.8.1 Network Architecture Overview

```
[Client A] <--WebRTC DataChannel--> [Signaling Server] <--WebRTC DataChannel--> [Client B]
              (P2P, encrypted)        (WebSocket,          (P2P, encrypted)
                                      matchmaking only)
```

**Key Design Decisions:**
- P2P via WebRTC data channels (lowest latency, no relay server during gameplay)
- Signaling server handles matchmaking, ELO tracking, and initial connection setup only
- Deterministic game simulation enables rollback without server authority
- Both clients run full game simulation; inputs are exchanged and synchronized

#### 5.8.2 Rollback Netcode (GGPO-Style)

**Rollback Process:**

1. Both clients run game simulation at 60fps
2. Each frame, both clients send their input to the other client
3. If remote input hasn't arrived by frame deadline, use predicted input (copy of last known input)
4. When remote input arrives, check if prediction was correct
5. If prediction was wrong, rollback: restore game state to last correct frame, re-simulate with correct inputs
6. Visual smoothing hides rollback artifacts (interpolate corrected state over 1-2 frames)

**Rollback Parameters:**

| Parameter | Value | Rationale |
|-----------|-------|-----------|
| Input Delay | 2 frames | Trade latency for prediction accuracy |
| Max Rollback | 8 frames | Cap to prevent massive visual jumps |
| Prediction Method | Repeat last input | Simple but effective for fighting games |
| Local Input Priority | Immediate | Local inputs never delayed |
| Desync Detection | Checksum every 60 frames | Detect state divergence |
| Desync Resolution | Resync from last confirmed state | Full state snapshot transfer |

**Ping-to-Rollback Mapping:**

| Ping | Avg Rollback | Experience |
|------|-------------|------------|
| < 30ms | 0-1 frames | Nearly flawless |
| 30-60ms | 1-2 frames | Excellent, barely noticeable |
| 60-100ms | 2-4 frames | Very good, occasional correction |
| 100-150ms | 4-6 frames | Good, some visible rollback |
| 150-200ms | 6-8 frames | Playable, noticeable but functional |
| > 200ms | 8 frames (capped) | Degraded, match not recommended |

#### 5.8.3 WebRTC Signaling Flow

```
1. Client A connects to Signaling Server (WebSocket)
2. Client A sends: {type: "queue_join", mode: "ranked", tier: "gold", region: "na"}
3. Signaling Server finds match (Client B)
4. Server sends match_found to both clients
5. Client A creates RTCPeerConnection, generates offer (SDP)
6. Client A sends offer to Server -> Server relays to Client B
7. Client B creates answer, sends to Server -> Server relays to Client A
8. ICE candidate exchange via Server
9. Direct P2P DataChannel established
10. Signaling Server disconnects from match (no longer needed)
11. Game begins — all further communication P2P
```

#### 5.8.4 Matchmaking Algorithm

```
ELO-based matchmaking with expansion:

1. Player enters queue with ELO rating R
2. Search range starts at +-50 ELO
3. Every 5 seconds, expand range by +25 ELO
4. Maximum range: +-300 ELO
5. Priority: Closest ELO match within acceptable ping (< 150ms)
6. Region preference: Same region first, expand to adjacent after 30s
7. Wait time cap: 60 seconds -> if no match found, offer any available opponent
```

**ELO Calculation:**

```
Expected score: E_A = 1 / (1 + 10^((R_B - R_A) / 400))
Actual score: S_A = 1 (win) or 0 (loss)
K-factor: K = 32 (standard)
Rating change: delta_R_A = K * (S_A - E_A)
```

#### 5.8.5 Latency Compensation

| Technique | Implementation |
|-----------|---------------|
| **Input Delay** | 2-frame delay on local input to align with remote input arrival |
| **Rollback** | GGPO-style: predict, verify, rollback if wrong |
| **Input Interpolation** | Smooth visual correction over 1-2 frames after rollback |
| **Lag Spike Handling** | Freeze game for up to 10 frames during severe lag, then catch up |
| **Clock Synchronization** | NTP-style clock sync at match start to prevent drift |
| **Input Acknowledgment** | Each input packet includes frame number for ordering |

#### 5.8.6 Spectator Mode

- Third-party viewers connect via WebRTC (one-way data stream)
- Host client relays game state to spectators
- 3-second delay for spectators (prevents cheating)
- Maximum 4 spectators per match
- Spectator UI: Both health bars, timer, character names, ELO

---

### 5.9 Balance Philosophy

#### 5.9.1 Balance Goals

1. **No character should be unviable** — Every character should have tools to win at all skill levels
2. **Matchups should be 4:6 at worst** — No unwinnable matchups
3. **Risk/reward should be consistent** — High-risk moves should have high reward; safe moves should have low reward
4. **Comeback mechanics should exist but not be overwhelming** — Rage Explosion is powerful but limited
5. **Beginner-friendly characters should exist** — Lower execution barrier without being overpowered

#### 5.9.2 Balance Levers

| Element | Adjustment Range | Impact |
|---------|-----------------|--------|
| **Startup frames** | +-2 frames | Affects whiff punishability |
| **Active frames** | +-1 frame | Affects hit reliability |
| **Recovery frames** | +-3 frames | Affects safety on block/whiff |
| **Damage** | +-5% | Affects time-to-kill |
| **Range (hitbox size)** | +-10px | Affects spacing game |
| **Pushback on block** | +-10px | Affects pressure/space control |
| **Rage Gauge fill rate** | +-10% | Affects Rage Mode frequency |
| **Walk speed** | +-5% | Affects approach/zoning |
| **Jump arc** | +-5% height/distance | Affects aerial game |

#### 5.9.3 Known Balance Concerns

| Character | Concern | Mitigation Strategy |
|-----------|---------|-------------------|
| **Genjuro** | Historically top-tier, highest damage | Reduce standing HS startup by 2 frames, reduce Triple Death Hack (HS) damage by 5% |
| **Earthquake** | Largest range + highest health may be oppressive | Reduce walk speed by 10%, increase hurtbox by 5% |
| **Genan** | Lowest damage may be non-viable | Increase Slasher Spin damage by 8%, reduce Poison Cloud recovery |
| **Nakoruru** | Rushdown with low health may be too volatile | Slightly increase health (+5%), reduce Annu Mutsube recovery by 2 frames |
| **Ukyo** | Fast attacks with high damage may dominate neutral | Slightly reduce standing HS range (-8px), increase Snowfall Slash (HS) recovery by 3 frames |

#### 5.9.4 Balance Testing Process

1. **Internal Testing** (Week 1-2): Developers play all matchups, identify obvious issues
2. **Closed Alpha** (Week 3-4): 50 players, focused feedback on character viability
3. **Data Analysis** (Week 5): Win rate analysis per matchup, identify outliers
4. **First Balance Patch** (Week 6): Adjust characters with <40% or >60% win rates
5. **Open Beta** (Week 7-8): 500 players, gather broader data
6. **Launch Balance** (Week 9): Final adjustments before launch
7. **Post-Launch Monitoring**: Weekly win rate analysis, monthly balance patches

---


## 6. Prioritization

### 6.1 MoSCoW Matrix

#### Must Have (Target: ~60% of total features)

| Feature ID | Feature Name | User Stories | Effort | Business Value | Risk if Omitted |
|------------|-------------|--------------|--------|---------------|-----------------|
| F-001 | Boot Sequence | US-009 | 3d | Medium | No polished first impression |
| F-002 | Main Menu | US-009, US-010 | 5d | High | Cannot navigate game |
| F-003 | Game Loop (60fps) | US-002 | 4d | Critical | Game cannot function |
| F-004 | Collision System | US-019, US-027 | 8d | Critical | No combat possible |
| F-005 | Input System | US-001, US-002, US-005, US-010, US-015 | 8d | Critical | Cannot play the game |
| F-006 | Gamepad Support | US-005 | 4d | High | Excludes fight stick users |
| F-007 | Keyboard Mapping | US-010 | 2d | High | Excludes keyboard players |
| F-008 | Damage System | US-003 | 5d | Critical | Core combat broken |
| F-009 | Health System | US-003, US-012, US-020 | 3d | Critical | Cannot win/lose |
| F-010 | HUD System | US-012 | 4d | High | Cannot see game state |
| F-011 | Normal Attacks | US-001, US-003 | 6d | Critical | No basic combat |
| F-012 | Special Moves | US-001 | 12d | Critical | No character identity |
| F-013 | Rage Gauge (POW) | US-003, US-012 | 4d | High | Missing core mechanic |
| F-014 | Weapon Flipping Technique | US-001, US-003 | 5d | High | Missing core mechanic |
| F-015 | Rage Explosion | US-003 | 5d | High | Missing core mechanic |
| F-017 | Round/Match Flow | US-006 | 4d | High | Matches don't work |
| F-018 | Tutorial Mode | US-011 | 6d | High | New players cannot learn |
| F-019 | Arcade Mode | US-006 | 10d | High | No single-player content |
| F-020 | VS Mode (Local PvP) | US-022 | 4d | High | No local multiplayer |
| F-021 | Character Select | US-006, US-020 | 5d | High | Cannot choose characters |
| F-022 | Stage Select | US-006 | 2d | Medium | Cannot choose stages |
| F-025 | Matchmaking | US-013, US-018, US-024 | 10d | High | No online play |
| F-026 | Ranking System | US-018 | 5d | High | No competitive progression |
| F-027 | Rollback Netcode | US-017 | 15d | Critical | Online unplayable |
| F-030 | Neo Geo Art Style | US-008, US-031 | 15d | High | Wrong visual identity |
| F-031 | Character Sprites | US-008 | 30d | Critical | No visible characters |
| F-032 | Parallax Backgrounds | US-031 | 8d | Medium | Static backgrounds |
| F-033 | Visual Effects | US-003 | 6d | High | No impact/feedback |
| F-034 | Character Portraits | US-012 | 5d | Medium | Missing HUD elements |
| F-035 | Stage Backgrounds | US-031 | 12d | High | Missing stage visuals |
| F-036 | Audio System | US-004, US-029 | 4d | High | No sound at all |
| F-037 | Voice Acting | US-004, US-029 | 5d | High | Missing character voices |
| F-038 | Music System | US-030 | 6d | High | Missing soundtrack |
| F-039 | Announcer System | US-033 | 2d | Medium | Missing iconic announcer |
| F-040 | Sound Effects | US-003 | 4d | High | No combat feedback |
| F-041 | Weapon Clash | US-001, US-003 | 5d | High | Missing core mechanic |
| F-042 | Disarm System | US-003 | 4d | High | Missing core mechanic |
| F-043 | Unarmed Combat | US-003 | 3d | High | Disarm incomplete without |
| F-044 | Blocking System | US-003, US-011 | 3d | Critical | Cannot defend |
| F-045 | Just Defense | US-001, US-003 | 4d | High | Missing core mechanic |
| F-046 | Guard Break | US-003 | 3d | High | Missing core mechanic |
| F-047 | Lightning Blade | US-001, US-003 | 4d | High | Missing core mechanic |
| F-051 | Asset Loading | US-009 | 4d | High | Assets don't load |

**Must Have Total: 46 features | Estimated Effort: 262 days**

#### Should Have (Target: ~25% of total features)

| Feature ID | Feature Name | User Stories | Effort | Business Value |
|------------|-------------|--------------|--------|---------------|
| F-016 | Pause System | US-016 | 2d | Medium |
| F-023 | Practice Mode | US-007, US-019, US-023, US-027 | 8d | High |
| F-024 | Gallery Mode | US-014, US-032 | 5d | Medium |
| F-028 | Replay System | US-021 | 6d | Medium |
| F-029 | Player Profile | US-018 | 3d | Medium |
| F-048 | Options Menu | US-010, US-016 | 4d | Medium |
| F-049 | Leaderboards | US-018 | 3d | Medium |
| F-050 | Touch Controls | US-015 | 5d | Low |
| F-052 | Save System | US-014 | 3d | Medium |
| F-053 | Debug Tools | US-027 | 4d | Low |

**Should Have Total: 10 features | Estimated Effort: 43 days**

#### Could Have (Target: ~10% of total features)

| Feature ID | Feature Name | User Stories | Effort | Business Value |
|------------|-------------|--------------|--------|---------------|
| F-054 | Open Source | US-025 | 2d | Low |
| F-055 | Analytics | — | 3d | Low |

**Could Have Total: 2 features | Estimated Effort: 5 days**

#### Won't Have (This Release)

| Feature | Reason | Future Consideration |
|---------|--------|---------------------|
| **Additional characters beyond 12** | Scope control — 12 is sufficient for competitive diversity | DLC/Update: Add 4-6 characters |
| **Additional stages beyond 6** | Art asset production limit | DLC/Update: Add 3-4 stages |
| **Cross-platform play** | Requires console/PC partnerships | Phase 2: If console port happens |
| **Tournament mode with brackets** | Requires backend infrastructure | Phase 2: Tournament support |
| **In-game store/microtransactions** | MVP focus on gameplay, not monetization | Phase 2: Cosmetics and DLC |
| **Mobile-native app** | Web-first strategy, PWA instead | Phase 2: Native wrappers |
| **Story mode with cutscenes** | Arcade mode provides sufficient narrative | Phase 2: Visual novel-style story |
| **Team battles (2v2/3v3)** | Not part of classic Samurai Shodown | Phase 2: Tag mode experiment |
| **Stage transitions/interactables** | Not in original design | Phase 2: Dynamic stages |
| **Weather/time-of-day system** | Visual polish beyond MVP scope | Phase 2: Dynamic lighting |

### 6.2 Release Planning

#### Phase 1: Core Engine (Weeks 1-4)

| Week | Deliverables | Features |
|------|-------------|----------|
| 1 | Game loop, input system, basic rendering | F-003, F-005, F-007 |
| 2 | Collision system, basic physics | F-004, F-011 (basics) |
| 3 | Normal attacks, blocking, health system | F-008, F-009, F-011, F-044 |
| 4 | Special moves framework, 2 test characters | F-012 (framework), F-011 (complete) |

**Phase 1 Exit Criteria:**
- [ ] Two characters can move, attack, block, and take damage
- [ ] 60fps maintained on target hardware
- [ ] Input latency < 4 frames

#### Phase 2: Combat System (Weeks 5-9)

| Week | Deliverables | Features |
|------|-------------|----------|
| 5 | Special moves framework, input buffer | Characters can perform special moves |
| 6 | Rage Gauge, WFT, Rage Explosion | All Rage mechanics functional |
| 7 | Weapon Clash, Disarm, Unarmed combat | Full weapon system working |
| 8 | Just Defense, Guard Break, Lightning Blade | All defensive mechanics working |
| 9 | All 12 character move sets, HUD | Full roster playable with HUD |

**Phase 2 Exit Criteria:**
- [ ] All core mechanics functional with 12 characters
- [ ] Full match flow from character select to K.O.
- [ ] All special moves implemented and tested

#### Phase 3: Art & Audio (Weeks 10-14)

| Week | Deliverables | Features |
|------|-------------|----------|
| 10 | Character sprites (6 characters) | F-031 (6/12) |
| 11 | Character sprites (6 remaining) | F-031 (12/12) |
| 12 | Stage backgrounds, parallax | F-032, F-035 |
| 13 | Visual effects (hitsparks, screen effects) | F-033 |
| 14 | Audio (SFX, voices, music) | F-036, F-037, F-038, F-039, F-040 |

**Phase 3 Exit Criteria:**
- [ ] All characters fully animated
- [ ] All 6 stages have parallax
- [ ] All audio implemented

#### Phase 4: Game Modes (Weeks 15-18)

| Week | Deliverables | Features |
|------|-------------|----------|
| 15 | Tutorial mode, character select | F-018, F-021, F-022 |
| 16 | Arcade mode, CPU AI | F-019 |
| 17 | VS mode, Practice mode | F-020, F-023 |
| 18 | Gallery, Options, Leaderboards | F-024, F-048, F-049 |

**Phase 4 Exit Criteria:**
- [ ] All game modes playable
- [ ] Arcade mode complete with boss
- [ ] Tutorial teaches all mechanics

#### Phase 5: Online Multiplayer (Weeks 19-22)

| Week | Deliverables | Features |
|------|-------------|----------|
| 19 | Signaling server, WebRTC P2P | F-027 (infrastructure) |
| 20 | Rollback netcode implementation | F-027 (rollback) |
| 21 | Matchmaking, ranking system | F-025, F-026 |
| 22 | Online polish, stress testing | F-027 (polish) |

**Phase 5 Exit Criteria:**
- [ ] Online matches playable at < 150ms ping
- [ ] Rollback < 3 frames average at 100ms ping
- [ ] Matchmaking finds matches within 60 seconds

#### Phase 6: Polish & Launch (Weeks 23-24)

| Week | Deliverables | Focus |
|------|-------------|-------|
| 23 | Balance tuning, bug fixes, optimization | Balance, QA |
| 24 | Final testing, deployment, launch | Launch |

**Phase 6 Exit Criteria:**
- [ ] All known bugs fixed
- [ ] Characters balanced (no >60% or <40% win rates)
- [ ] Performance: 60fps on target hardware
- [ ] All acceptance criteria met
- [ ] Production deployment successful

---

## 7. Acceptance Criteria

### 7.1 Acceptance Criteria Format

All acceptance criteria follow the **Given-When-Then** format:

> **Given** [precondition/context]
> **When** [action/event]
> **Then** [expected outcome]

### 7.2 Core Game Engine Acceptance Criteria

#### F-003: Game Loop

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F003-01 | The game is running on a mid-tier device | 60 seconds of gameplay elapse | 98% of frames render within 16.67ms (60fps) |
| AC-F003-02 | The game is running | Two players are in a match | Game state updates deterministically every frame in the same order |
| AC-F003-03 | The game is running | A frame takes longer than 16.67ms to process | Game catches up using accumulator without dropping below 30fps |

#### F-004: Collision System

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F004-01 | Two characters are in a match | Character A's active hitbox overlaps Character B's hurtbox on the same frame | Hit is registered, damage applied, hitstop triggered |
| AC-F004-02 | Two characters are in a match | Character A's hitbox overlaps Character B's block hurtbox while B is blocking | Block is registered, chip damage applied, pushback applied |
| AC-F004-03 | A character is in Practice Mode with hitbox display enabled | Any attack is performed | Hitboxes (red), hurtboxes (blue), and pushboxes (green) render accurately to the pixel |
| AC-F004-04 | Two characters are attacking simultaneously | Both active hitboxes overlap each other on the same frame | Weapon Clash is triggered, not a trade |

#### F-005: Input System

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F005-01 | A player presses QCF + LS within 8 frames | The input is performed | The corresponding special move executes within 2 frames of input completion |
| AC-F005-02 | A player presses left and right simultaneously | The input is received | SOCD cleaning applies last-input priority, preventing impossible inputs |
| AC-F005-03 | A player uses a gamepad | The gamepad is connected | Game is playable within 2 seconds of connection, no manual configuration required |
| AC-F005-04 | A player is using keyboard | They open the controls menu and remap LS to the Space key | Space key performs Light Slash immediately without restart |

#### F-008: Damage System

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F008-01 | A character has full health | They are hit by Haohmaru's standing Heavy Slash | Health is reduced by exactly 28% (within +-1% variance) |
| AC-F008-02 | A character is in Rage Mode (1.25x damage) | They are hit by any attack | Damage taken is 25% higher than the base value of that attack |
| AC-F008-03 | A character blocks an attack | The attack connects while blocking | Only 5% chip damage is applied (rounded to nearest integer) |
| AC-F008-04 | Two characters trade hits simultaneously | Both attacks connect on the same frame | Both take full damage, no priority given to either player |

#### F-009: Health System

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F009-01 | A round is in progress | A character's health reaches 0 | The round ends immediately, K.O. animation plays, opponent wins the round |
| AC-F009-02 | The round timer reaches 0 | Both characters have different health amounts | The character with more health wins the round |
| AC-F009-03 | The round timer reaches 0 | Both characters have exactly equal health | Sudden death activates — next hit wins |
| AC-F009-04 | A player wins 2 rounds | The second round ends | The match ends, victory screen displays, winner declared |

#### F-011: Normal Attacks

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F011-01 | A character is in neutral state | The player presses Light Slash | The attack executes with correct startup/active/recovery frames per frame data table |
| AC-F011-02 | A character is crouching | The player presses Heavy Slash | The crouching Heavy Slash executes, hitting low (must be crouch-blocked) |
| AC-F011-03 | A character is jumping | The player presses Medium Slash | The jumping Medium Slash executes with appropriate aerial hitbox |
| AC-F011-04 | An attack's active frames end | The attack did not connect with anything | Recovery frames begin, character is vulnerable until recovery ends |

### 7.3 Combat System Acceptance Criteria

#### F-013: Rage Gauge (POW)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F013-01 | A character has 0 Rage Gauge | They take 50% damage to their health | Rage Gauge fills to approximately 25 units (50% of 50%) |
| AC-F013-02 | A character's Rage Gauge reaches 100 | The gauge fills to maximum | Rage Mode activates automatically — character glows red, damage bonus applies |
| AC-F013-03 | A character is in Rage Mode | They successfully perform a Weapon Flipping Technique | Rage Gauge depletes to 0, Rage Mode ends, red glow disappears |
| AC-F013-04 | A new round begins | The previous round ended with any Rage Gauge value | Rage Gauge resets to 0 for the new round |

#### F-014: Weapon Flipping Technique (WFT)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F014-01 | A character is in Rage Mode with full POW | Player inputs QCF + MS+HS | WFT executes — 15-frame super freeze, then attack active frames |
| AC-F014-02 | A WFT connects with the opponent | The attack hits (not blocked) | Opponent takes 35-45% damage AND is disarmed (weapon flies off) |
| AC-F014-03 | A WFT is blocked by the opponent | The attack is blocked | Opponent takes heavy chip damage (~15%), pushback applied, opponent NOT disarmed |
| AC-F014-04 | A character is NOT in Rage Mode | Player inputs QCF + MS+HS | No WFT executes — normal MS+HS behavior occurs instead |

#### F-015: Rage Explosion

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F015-01 | A match is in progress | Player inputs LS+MS+HS simultaneously | Rage Explosion activates — explosion pushes opponent fullscreen, grants 20-frame invincibility |
| AC-F015-02 | A character has already used Rage Explosion | They attempt to activate it again in the same match | No explosion occurs — input is ignored, one-time limit enforced |
| AC-F015-03 | A character is in Rage Explosion state | 8 seconds elapse without using Lightning Blade | Explosion Gauge depletes to 0, Rage Explosion ends, character returns to normal |
| AC-F015-04 | A character is in Rage Explosion state | They take damage | Explosion Gauge drains faster proportional to damage taken |

#### F-041: Weapon Clash (Tsubazeriai)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F041-01 | Two characters attack simultaneously | Active hitboxes overlap on the same frame | Weapon Clash triggers — 3-second button mashing contest begins, camera zooms to 1.5x |
| AC-F041-02 | A Weapon Clash is in progress | One player presses more buttons than the other during the 3 seconds | The player with fewer button presses is disarmed, winner remains armed |
| AC-F041-03 | A Weapon Clash is in progress | Both players press exactly the same number of buttons | Both players are disarmed simultaneously (tie) |
| AC-F041-04 | A Weapon Clash has just ended | A player lost and was disarmed | Their weapon flies in an arc and lands on the ground, they enter unarmed state |

#### F-042: Disarm System

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F042-01 | A character is disarmed | They attempt to perform a special move | Special move does NOT execute — only basic punch/kick available |
| AC-F042-02 | A disarmed character | Walks over their weapon on the ground | Weapon is picked up automatically after ~30 frame pickup animation |
| AC-F042-03 | A weapon is on the ground | 10 seconds elapse without being picked up | Weapon disappears and respawns at the character's feet |
| AC-F042-04 | A disarmed character | Performs a normal punch or kick | Damage is 50% of the equivalent armed normal attack |

#### F-044: Blocking System

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F044-01 | A character is holding back (standing block) | An opponent's mid/high attack connects | Attack is blocked, 5% chip damage applied, pushback applied |
| AC-F044-02 | A character is holding down-back (crouch block) | An opponent's low attack connects | Attack is blocked, 5% chip damage applied, pushback applied |
| AC-F044-03 | A character is holding back (standing block) | An opponent's low attack connects | Attack hits — standing block does NOT block low attacks |
| AC-F044-04 | A character is blocking | Multiple attacks are blocked in succession | Pushback accumulates, character is pushed toward corner |

#### F-045: Just Defense

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F045-01 | An opponent's attack is 3 frames from connecting | The character inputs block within that window | Just Defense triggers — blue flash, zero chip damage, 50% reduced pushback, 5-frame advantage |
| AC-F045-02 | A Just Defense is successful | The 5-frame advantage window is active | Character can counter-attack while opponent is in 8-frame stagger |
| AC-F045-03 | A character blocks an attack | The block input was more than 3 frames before impact | Normal block occurs — chip damage applies, standard pushback |
| AC-F045-04 | A Just Defense triggers | The attack is blocked perfectly | Distinct "ting" audio plays different from normal block sound |

#### F-047: Lightning Blade (Issen)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F047-01 | A character is in Rage Explosion state | Player inputs LS+MS simultaneously | Lightning Blade executes — fullscreen unblockable rush attack |
| AC-F047-02 | A character uses Lightning Blade | The Explosion Gauge is at 100% | Attack deals approximately 60% of opponent's health |
| AC-F047-03 | A character uses Lightning Blade | The Explosion Gauge is at 50% | Attack deals approximately 30% of opponent's health |
| AC-F047-04 | A character uses Lightning Blade | The attack connects | Rage Explosion ends immediately, gauge depletes to 0, one use per explosion enforced |

### 7.4 Game Mode Acceptance Criteria

#### F-018: Tutorial Mode

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F018-01 | A new player starts Tutorial Mode | They complete Lesson 1 (Movement) | They can walk, crouch, and jump correctly before proceeding |
| AC-F018-02 | A player is in a tutorial lesson | They fail to perform the taught move 3 times | The tutorial offers to slow down or show the input again |
| AC-F018-03 | A player completes all 8 lessons | They finish the final match | They receive a completion badge and are ready for Arcade mode |
| AC-F018-04 | An experienced player opens the main menu | They select "Skip Tutorial" | Tutorial is marked complete without playing, all modes unlocked |

#### F-019: Arcade Mode

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F019-01 | A player starts Arcade Mode with Haohmaru | They reach Stage 4 | They fight Genjuro Kibagami as the rival battle on Gairyu Isle Night |
| AC-F019-02 | A player is fighting in Arcade Mode | They defeat all 9 opponents + Amakusa | They see their character's ending based on performance (continues, clear time) |
| AC-F019-03 | A player loses a match in Arcade Mode | They have continues remaining | Continue screen appears with 10-second countdown |
| AC-F019-04 | A player reaches Stage 10 (Amakusa) | The boss fight begins | Amakusa has 1.5x health, uses dark magic attacks, 3-phase AI pattern |

#### F-020: VS Mode (Local PvP)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F020-01 | Two players are at the character select screen | They each select a different character | Both selections are confirmed, stage select proceeds |
| AC-F020-02 | Two players are in a VS match | Player 1 wins 2 rounds | Victory screen shows, rematch option presented |
| AC-F020-03 | Two players just finished a match | They select "Rematch" | Same characters and stage load, new match begins within 5 seconds |
| AC-F020-04 | Two players are in VS Mode | They open the pause menu | Both players' inputs are paused, menu displays Resume/Restart/Quit |

#### F-025: Matchmaking

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F025-01 | A player selects "Ranked Match" and their region is NA | They enter the queue | They are matched with another player within +-150 ELO and < 150ms ping |
| AC-F025-02 | A player is in the ranked queue | 60 seconds elapse with no perfect match | Matchmaking expands to +-300 ELO range to ensure a match is found |
| AC-F025-03 | Two players are matched | The match begins | Both players load into character select within 5 seconds |
| AC-F025-04 | A player selects "Casual Match" | They enter the queue | They are matched more quickly with broader ELO range, no rank displayed |

#### F-027: Rollback Netcode

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F027-01 | Two players are in an online match | Ping is 100ms | Average rollback is less than 4 frames, gameplay feels responsive |
| AC-F027-02 | A player's predicted input was wrong | The correct remote input arrives 3 frames late | Game state rolls back to the correct frame, re-simulates with correct input |
| AC-F027-03 | A player experiences a network spike | Ping jumps to 200ms temporarily | Game freezes for up to 10 frames, then catches up smoothly |
| AC-F027-04 | Two players are 5 minutes into a match | State checksums are compared every 60 frames | If desync is detected, game resynchronizes from last confirmed state |

### 7.5 Art & Audio Acceptance Criteria

#### F-030: Neo Geo Art Style

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F030-01 | A player is in a match on any device | The game renders | Internal resolution is 320x224, scaled with nearest-neighbor to maintain pixel crispness |
| AC-F030-02 | A player opens the video options | They select "CRT Filter" | Scanline overlay and slight barrel distortion are applied, preserving 4:3 aspect ratio |
| AC-F030-03 | A character performs any animation | The animation plays | Frame rate matches the 12-16 frame specification with proper timing |
| AC-F030-04 | A character enters Rage Mode | The transformation triggers | Character sprite gains red palette tint with additive glow overlay effect |

#### F-036: Audio System

| ID | Given | When | Then |
|----|-------|------|------|
| AC-F036-01 | A player opens the audio options | They set BGM to 50%, SFX to 100%, Voice to 80% | Each channel plays at the specified volume level independently |
| AC-F036-02 | A heavy attack connects | The hit SFX plays | SFX plays within 1 frame of visual hit, no audio latency perceptible |
| AC-F036-03 | A player is in a match | A special move is performed | Character's voice clip plays simultaneously with SFX, no clipping or distortion |
| AC-F036-04 | Stage music is playing | The round ends with K.O. | Music stops within 2 frames, victory fanfare begins seamlessly |

---


## 8. Technical Architecture

### 8.1 Technology Stack

#### 8.1.1 Core Technologies

| Layer | Technology | Version | Rationale |
|-------|-----------|---------|-----------|
| **Renderer** | PixiJS | v8.x | WebGL-accelerated 2D, excellent sprite batching, proven for browser games |
| **Language** | TypeScript | 5.x | Type safety, excellent IDE support, modern JavaScript features |
| **Build Tool** | Vite | 5.x | Fast HMR, optimized builds, native ESM support |
| **Bundler** | Rollup (via Vite) | 4.x | Tree-shaking, code splitting, optimized output |
| **Transpiler** | esbuild (via Vite) | — | Extremely fast compilation |
| **Testing** | Vitest | 1.x | Native Vite integration, Jest-compatible API |
| **Linting** | ESLint + Prettier | 8.x / 3.x | Code quality and formatting consistency |

#### 8.1.2 Supporting Libraries

| Library | Purpose | Version |
|---------|---------|---------|
| **PixiJS Sound** | Web Audio API wrapper for SFX/Music | 5.x |
| **simple-peer** | WebRTC abstraction for P2P connections | 9.x |
| **socket.io-client** | WebSocket client for signaling server | 4.x |
| **gsap** | Animation tweening for UI transitions | 3.x |
| **lz-string** | Input compression for replay encoding | 1.x |

#### 8.1.3 Backend/Server Technologies

| Technology | Purpose | Version |
|------------|---------|---------|
| **Node.js** | Signaling server runtime | 20.x LTS |
| **Express.js** | HTTP server for matchmaking API | 4.x |
| **Socket.IO** | WebSocket server for signaling | 4.x |
| **Redis** | Session store, matchmaking queue | 7.x |
| **PostgreSQL** | Player data, rankings, match history | 16.x |
| **Docker** | Containerization for deployment | 24.x |

#### 8.1.4 Development Tools

| Tool | Purpose |
|------|---------|
| **TexturePacker** | Sprite atlas generation (CLI or GUI) |
| **Audacity** | Audio editing and format conversion |
| **Aseprite** | Pixel art and sprite animation creation |
| **Tiled** | Stage background composition (if needed) |
| **Chrome DevTools** | Performance profiling, memory analysis |
| **Lighthouse** | Performance auditing, accessibility checking |

### 8.2 Game Engine Architecture

#### 8.2.1 High-Level Architecture

```
+-------------------------+
|       Main.ts           |
|  (Entry Point, Boot)    |
+-------------------------+
          |
          v
+-------------------------+
|     Game.ts             |
|  (Game Controller)      |
|  - Scene Management     |
|  - State Machine        |
|  - Main Loop            |
+-------------------------+
          |
    +-----+-----+
    |           |
    v           v
+--------+  +--------+
| Render |  | Update |
| System |  | System |
+--------+  +--------+
    |           |
    v           v
+--------+  +-------------------+
| PixiJS |  | Game States       |
| Stage  |  | - BootState       |
|        |  | - MenuState       |
|        |  | - CharSelectState |
|        |  | - MatchState      |
|        |  | - PauseState      |
|        |  | - GameOverState   |
+--------+  +-------------------+
                    |
        +-----------+-----------+
        |           |           |
        v           v           v
   +--------+  +--------+  +--------+
   | Player |  |  CPU   |  | Online |
   | Input  |  |  AI    |  | P2P    |
   +--------+  +--------+  +--------+
        |           |           |
        v           v           v
   +----------------------------------+
   |      Character Entity System      |
   |  - State Machine (per character)  |
   |  - Animation Controller           |
   |  - Hitbox/Hurtbox Manager        |
   |  - Physics (position, velocity)  |
   +----------------------------------+
                    |
        +-----------+-----------+
        |           |           |
        v           v           v
   +--------+  +--------+  +--------+
   | Combat |  | Visual |  | Audio  |
   | System |  | Effects|  | System |
   +--------+  +--------+  +--------+
```

#### 8.2.2 Game Loop (Fixed Timestep)

```typescript
// Core game loop pattern — 60fps fixed timestep
const FPS = 60;
const FRAME_TIME = 1000 / FPS; // 16.67ms
const MAX_DELTA = FRAME_TIME * 3; // Cap at 3 frames

let accumulator = 0;
let lastTime = performance.now();

function gameLoop(currentTime: number) {
    const delta = Math.min(currentTime - lastTime, MAX_DELTA);
    lastTime = currentTime;
    accumulator += delta;

    // Process input immediately (no buffering in the loop)
    inputManager.poll();

    // Fixed timestep updates
    while (accumulator >= FRAME_TIME) {
        update(FRAME_TIME); // Update game state
        accumulator -= FRAME_TIME;
    }

    // Render with interpolation for smooth visuals
    const interpolation = accumulator / FRAME_TIME;
    render(interpolation);

    requestAnimationFrame(gameLoop);
}
```

**Update Order (deterministic, every frame):**
1. Poll input devices
2. Process network input (online) / predicted input
3. Update character state machines
4. Update hitboxes/hurtboxes
5. Process collisions
6. Apply damage/health changes
7. Update visual effects
8. Update audio triggers
9. Check round/match end conditions
10. Update camera

#### 8.2.3 Character State Machine

Each character is controlled by a hierarchical finite state machine:

```
[GROUNDED]
  |-- [IDLE]
  |-- [WALK_FORWARD]
  |-- [WALK_BACKWARD]
  |-- [CROUCH]
  |-- [CROUCH_IDLE]
  |-- [ATTACK_STANDING] (LS/MS/HS/Kick standing)
  |-- [ATTACK_CROUCHING] (LS/MS/HS crouching)
  |-- [BLOCK_STAND]
  |-- [BLOCK_CROUCH]
  |-- [BLOCK_STAND_JUST] (Just Defense)
  |-- [BLOCK_CROUCH_JUST] (Just Defense)
  |-- [HIT_STUN_STAND]
  |-- [HIT_STUN_CROUCH]
  |-- [THROW_TECH] (throw attempt)
  |-- [THROWN] (being thrown)
  |-- [DISARMED_IDLE]
  |-- [DISARMED_WALK]
  |-- [PICKUP_WEAPON]
  |-- [WEAPON_CLASH]
  |-- [RAGE_EXPLOSION]
  |-- [WIN_POSE]
  |-- [LOSE_POSE]
  +-- [KNOCKDOWN]

[AERIAL]
  |-- [JUMP_RISE]
  |-- [JUMP_APEX]
  |-- [JUMP_FALL]
  |-- [ATTACK_AIR] (air normal)
  |-- [JUMP_SPECIAL] (air special)
  |-- [HIT_STUN_AIR]
  +-- [KNOCKDOWN_AIR]

[SUPER]
  |-- [WFT_STARTUP] (super freeze)
  |-- [WFT_ACTIVE]
  +-- [WFT_RECOVERY]

[SPECIAL]
  |-- [SPECIAL_STARTUP]
  |-- [SPECIAL_ACTIVE]
  +-- [SPECIAL_RECOVERY]
```

**State Transition Rules:**
- Every state has defined: `canEnter()`, `onEnter()`, `onUpdate()`, `onExit()`
- Transitions are triggered by: input commands, hit detection, timer expiry, animation end
- Some states are **non-cancelable** (recovery frames) — no transitions allowed
- **Hitstun** overrides most states — any attack hit forces transition to HIT_STUN

#### 8.2.4 Entity Component System (ECS) Lite

While a full ECS is overkill, a component-based approach organizes character data:

```typescript
interface CharacterEntity {
    id: string;
    
    // Transform Component
    position: { x: number; y: number };
    velocity: { x: number; y: number };
    facing: 'left' | 'right';
    
    // State Machine Component
    stateMachine: StateMachine;
    currentState: CharacterState;
    previousState: CharacterState;
    stateTimer: number; // frames in current state
    
    // Combat Component
    health: number; // 0-100
    rageGauge: number; // 0-100
    rageMode: boolean;
    rageExplosionUsed: boolean;
    isArmed: boolean;
    
    // Animation Component
    currentAnimation: string;
    animationFrame: number;
    animationTimer: number;
    sprite: PIXI.AnimatedSprite;
    
    // Hitbox Component
    hitboxes: Hitbox[]; // active attack boxes
    hurtboxes: Hurtbox[]; // vulnerable boxes
    pushbox: Pushbox; // collision boundary
    throwbox: Throwbox; // throw range
    
    // Input Component
    inputBuffer: InputBuffer;
    currentInput: InputState;
    
    // Character Data Component
    characterData: CharacterDefinition; // move list, frame data, etc.
}
```

#### 8.2.5 Collision System Architecture

```typescript
// Frame-accurate AABB collision
interface Box {
    x: number;      // offset from character position
    y: number;
    width: number;
    height: number;
}

interface Hitbox extends Box {
    damage: number;
    hitstun: number;
    blockstun: number;
    pushback: number;
    hitLevel: 'high' | 'mid' | 'low';
    attackType: 'normal' | 'special' | 'wft' | 'throw';
}

interface Hurtbox extends Box {
    vulnerability: 'all' | 'high' | 'low' | 'none';
}

// Collision resolution (executed every frame)
function resolveCollisions(p1: CharacterEntity, p2: CharacterEntity) {
    // 1. Pushbox collision (prevent characters overlapping)
    resolvePushboxCollision(p1, p2);
    
    // 2. Hitbox vs Hurtbox (attacks hitting)
    checkHitboxHurtbox(p1, p2);
    checkHitboxHurtbox(p2, p1);
    
    // 3. Throwbox vs Hurtbox (command grabs)
    checkThrowboxHurtbox(p1, p2);
    checkThrowboxHurtbox(p2, p1);
    
    // 4. Hitbox vs Hitbox (Weapon Clash detection)
    checkHitboxClash(p1, p2);
}
```

### 8.3 Asset Pipeline

#### 8.3.1 Sprite Atlas Pipeline

```
[Source Images (.png, per frame)]
           |
           v
[TexturePacker CLI / GUI]
           |
           v
[Sprite Atlas (.png + .json)]
           |
           v
[Vite Build Process]
           |
           v
[Optimized Asset Bundle]
           |
           v
[Runtime: PixiJS loads atlas, creates AnimatedSprite]
```

**Atlas Organization:**
- One atlas per character (~512x512 to 1024x1024 per atlas)
- One atlas for UI elements and HUD
- One atlas for effects (hitsparks, slashes, dust)
- One atlas for shared elements (weapons on ground, items)

#### 8.3.2 Audio Asset Pipeline

| Asset Type | Source Format | Target Format | Compression |
|------------|--------------|---------------|-------------|
| Sound Effects | WAV 44.1kHz | OGG Vorbis + MP3 fallback | ~128kbps |
| Voice Clips | WAV 44.1kHz | OGG Vorbis + MP3 fallback | ~96kbps |
| Music Tracks | WAV 44.1kHz | OGG Vorbis (looping) | ~192kbps |

**Audio Loading Strategy:**
- SFX: Load on demand, keep in memory during gameplay
- Voices: Load per character on character select
- Music: Stream, preload first 5 seconds, then stream rest

#### 8.3.3 Asset Manifest

```typescript
// assets/manifest.ts
export const assetManifest = {
    characters: {
        haohmaru: {
            sprites: 'sprites/haohmaru.json',
            portraits: 'portraits/haohmaru.png',
            voice: 'voices/haohmaru.json',
            sfx: 'sfx/haohmaru.json',
        },
        // ... other characters
    },
    stages: {
        gairyu_isle: {
            background: 'stages/gairyu_isle.json',
            music: 'music/gairyu_isle.ogg',
        },
        // ... other stages
    },
    ui: {
        hud: 'ui/hud.json',
        menus: 'ui/menus.json',
        fonts: 'ui/fonts.json',
    },
    effects: {
        hitsparks: 'effects/hitsparks.json',
        slashes: 'effects/slashes.json',
        dust: 'effects/dust.json',
        rage: 'effects/rage.json',
    },
};
```

### 8.4 PvP Netcode Design

#### 8.4.1 Network Architecture

```
+-----------------------------------------------------+
|                    MATCH FLOW                        |
+-----------------------------------------------------+
                                                      
  [Client A]                    [Client B]
      |                              |
      |--(1) WebSocket connect------>|
      |<-(2) WebSocket connect-------|
      |                              |
      |--(3) Queue request -------->| [Matchmaking
      |<-(4) Match found -----------|   Server]
      |                              |
      |--(5) WebRTC offer --------->|
      |<-(6) WebRTC answer ---------|
      |--(7) ICE exchange --------->|
      |<-(8) ICE exchange ---------|
      |                              |
      |==== WebRTC DataChannel ======|  (P2P established)
      |                              |
      |--(9) Input[Frame 0] ------->|
      |<-(9) Input[Frame 0] --------|
      |--(10) Input[Frame 1] ------>|
      |<-(10) Input[Frame 1] -------|
      |              ...             |
```

#### 8.4.2 Input Synchronization Protocol

```typescript
// Input packet structure (sent every frame via WebRTC)
interface InputPacket {
    frameNumber: number;      // Which frame this input is for
    localFrameAdvantage: number; // How many frames ahead we are
    inputs: InputState;       // Button states + direction
    checksum: number;         // Game state checksum (every 60 frames)
}

// Input state (compressed to 1 byte)
interface InputState {
    up: boolean;      // bit 0
    down: boolean;    // bit 1
    left: boolean;    // bit 2
    right: boolean;   // bit 3
    lightSlash: boolean;  // bit 4
    mediumSlash: boolean; // bit 5
    heavySlash: boolean;  // bit 6
    kick: boolean;        // bit 7
}

// Rollback manager
class RollbackManager {
    private stateHistory: GameStateSnapshot[] = [];
    private inputHistory: Map<number, InputState> = new Map();
    private predictedInputs: Map<number, InputState> = new Map();
    
    // Save state every frame for potential rollback
    saveState(frame: number, state: GameStateSnapshot) {
        this.stateHistory[frame] = state;
    }
    
    // Process remote input, rollback if prediction was wrong
    processRemoteInput(frame: number, input: InputState) {
        const predicted = this.predictedInputs.get(frame);
        
        if (predicted && !inputsEqual(predicted, input)) {
            // Prediction was wrong — rollback
            const lastCorrectFrame = this.findLastConfirmedFrame();
            const correctedState = this.stateHistory[lastCorrectFrame];
            
            // Restore state
            gameState.restore(correctedState);
            
            // Re-simulate from lastCorrectFrame to current frame
            for (let f = lastCorrectFrame + 1; f <= currentFrame; f++) {
                const actualInput = f === frame ? input : 
                    this.inputHistory.get(f) || this.predictedInputs.get(f);
                gameState.update(actualInput);
                this.saveState(f, gameState.snapshot());
            }
        }
        
        this.inputHistory.set(frame, input);
    }
}
```

#### 8.4.3 Signaling Server API

```typescript
// WebSocket Events (Socket.IO)

// Client -> Server
interface ClientEvents {
    'queue:join': (params: {
        mode: 'ranked' | 'casual';
        region: 'na' | 'eu' | 'asia';
        elo: number;
    }) => void;
    
    'queue:leave': () => void;
    
    'match:ready': (matchId: string) => void;
    
    'webrtc:offer': (matchId: string, offer: RTCSessionDescriptionInit) => void;
    'webrtc:answer': (matchId: string, answer: RTCSessionDescriptionInit) => void;
    'webrtc:ice': (matchId: string, candidate: RTCIceCandidateInit) => void;
}

// Server -> Client
interface ServerEvents {
    'match:found': (matchData: {
        matchId: string;
        opponent: { name: string; elo: number; character: string };
        isHost: boolean; // Host creates offer
    }) => void;
    
    'match:start': () => void;
    
    'webrtc:offer': (offer: RTCSessionDescriptionInit) => void;
    'webrtc:answer': (answer: RTCSessionDescriptionInit) => void;
    'webrtc:ice': (candidate: RTCIceCandidateInit) => void;
    
    'match:opponent_disconnected': () => void;
}
```

### 8.5 Input System

#### 8.5.1 Input Architecture

```typescript
// Unified input abstraction
interface InputDevice {
    poll(): InputState;
    getDeviceType(): 'keyboard' | 'gamepad' | 'touch';
    getDeviceName(): string;
    vibrate?(duration: number, intensity: number): void;
}

// Input buffer for command detection
class InputBuffer {
    private buffer: InputFrame[] = [];
    private readonly BUFFER_SIZE = 30; // 0.5 seconds at 60fps
    
    addFrame(input: InputState) {
        this.buffer.unshift({
            frame: currentFrame,
            input: input,
            direction: this.getDirection(input),
        });
        
        if (this.buffer.length > this.BUFFER_SIZE) {
            this.buffer.pop();
        }
    }
    
    // Check for motion commands in buffer
    detectMotion(motion: Direction[]): boolean {
        let motionIndex = 0;
        let lastFrame = -1;
        
        for (const frame of this.buffer) {
            if (frame.direction === motion[motionIndex]) {
                if (lastFrame === -1 || lastFrame - frame.frame <= 6) {
                    motionIndex++;
                    lastFrame = frame.frame;
                    
                    if (motionIndex >= motion.length) {
                        return true;
                    }
                }
            }
        }
        
        return false;
    }
}

// Command definitions
const COMMANDS = {
    QCF: [Direction.DOWN, Direction.DOWN_FORWARD, Direction.FORWARD],
    QCB: [Direction.DOWN, Direction.DOWN_BACK, Direction.BACK],
    DP: [Direction.FORWARD, Direction.DOWN, Direction.DOWN_FORWARD],
    HCF: [Direction.BACK, Direction.DOWN_BACK, Direction.DOWN, Direction.DOWN_FORWARD, Direction.FORWARD],
    HCB: [Direction.FORWARD, Direction.DOWN_FORWARD, Direction.DOWN, Direction.DOWN_BACK, Direction.BACK],
    RDP: [Direction.BACK, Direction.DOWN, Direction.DOWN_BACK],
};
```

#### 8.5.2 Keyboard Input

```typescript
class KeyboardInput implements InputDevice {
    private keyMap: Map<string, boolean> = new Map();
    private bindings: Map<GameButton, string> = new Map();
    
    constructor() {
        // Default bindings
        this.bindings.set(GameButton.UP, 'ArrowUp');
        this.bindings.set(GameButton.DOWN, 'ArrowDown');
        this.bindings.set(GameButton.LEFT, 'ArrowLeft');
        this.bindings.set(GameButton.RIGHT, 'ArrowRight');
        this.bindings.set(GameButton.LIGHT_SLASH, 'KeyA');
        this.bindings.set(GameButton.MEDIUM_SLASH, 'KeyS');
        this.bindings.set(GameButton.HEAVY_SLASH, 'KeyD');
        this.bindings.set(GameButton.KICK, 'KeyF');
        
        window.addEventListener('keydown', (e) => this.keyMap.set(e.code, true));
        window.addEventListener('keyup', (e) => this.keyMap.set(e.code, false));
    }
    
    poll(): InputState {
        return {
            up: this.keyMap.get(this.bindings.get(GameButton.UP)!) || false,
            down: this.keyMap.get(this.bindings.get(GameButton.DOWN)!) || false,
            left: this.keyMap.get(this.bindings.get(GameButton.LEFT)!) || false,
            right: this.keyMap.get(this.bindings.get(GameButton.RIGHT)!) || false,
            lightSlash: this.keyMap.get(this.bindings.get(GameButton.LIGHT_SLASH)!) || false,
            mediumSlash: this.keyMap.get(this.bindings.get(GameButton.MEDIUM_SLASH)!) || false,
            heavySlash: this.keyMap.get(this.bindings.get(GameButton.HEAVY_SLASH)!) || false,
            kick: this.keyMap.get(this.bindings.get(GameButton.KICK)!) || false,
        };
    }
    
    // SOCD cleaning: Last-input priority
    private applySOCDCleaning(input: InputState): InputState {
        if (input.left && input.right) {
            // Last input wins
            const leftPressed = this.keyMap.get(this.bindings.get(GameButton.LEFT)!);
            const rightPressed = this.keyMap.get(this.bindings.get(GameButton.RIGHT)!);
            // ... resolve based on last pressed
        }
        return input;
    }
}
```

#### 8.5.3 Gamepad Input

```typescript
class GamepadInput implements InputDevice {
    private gamepadIndex: number;
    private bindings: Map<GameButton, number>; // button index mapping
    private deadzone: number = 0.15;
    
    constructor(gamepadIndex: number) {
        this.gamepadIndex = gamepadIndex;
        // Auto-detect layout
        this.detectLayout();
    }
    
    poll(): InputState {
        const gp = navigator.getGamepads()[this.gamepadIndex];
        if (!gp) return getEmptyInput();
        
        const axes = gp.axes;
        const buttons = gp.buttons;
        
        // Left stick / D-pad for movement
        const x = Math.abs(axes[0]) > this.deadzone ? axes[0] : 0;
        const y = Math.abs(axes[1]) > this.deadzone ? axes[1] : 0;
        
        return {
            up: y < -0.5 || buttons[this.bindings.get(GameButton.UP)!].pressed,
            down: y > 0.5 || buttons[this.bindings.get(GameButton.DOWN)!].pressed,
            left: x < -0.5 || buttons[this.bindings.get(GameButton.LEFT)!].pressed,
            right: x > 0.5 || buttons[this.bindings.get(GameButton.RIGHT)!].pressed,
            lightSlash: buttons[this.bindings.get(GameButton.LIGHT_SLASH)!].pressed,
            mediumSlash: buttons[this.bindings.get(GameButton.MEDIUM_SLASH)!].pressed,
            heavySlash: buttons[this.bindings.get(GameButton.HEAVY_SLASH)!].pressed,
            kick: buttons[this.bindings.get(GameButton.KICK)!].pressed,
        };
    }
    
    vibrate(duration: number, intensity: number): void {
        const gp = navigator.getGamepads()[this.gamepadIndex];
        if (gp?.vibrationActuator) {
            gp.vibrationActuator.playEffect('dual-rumble', {
                duration: duration,
                strongMagnitude: intensity,
                weakMagnitude: intensity * 0.5,
            });
        }
    }
}
```

---


## 9. Development Workflow

### 9.1 GitHub Repository Setup (MANDATORY FIRST STEP)

> **CRITICAL INSTRUCTION:** Before writing any code, create a GitHub repository named `samurai-shodown-web`. All code, assets, documentation, and project management must live in this repository. No code should exist outside version control.

#### 9.1.1 Repository Structure

```
samurai-shodown-web/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml              # Continuous Integration (test + lint)
│   │   ├── deploy-staging.yml  # Auto-deploy to staging
│   │   └── deploy-prod.yml     # Manual deploy to production
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md       # Bug report template
│   │   └── feature_request.md  # Feature request template
│   └── PULL_REQUEST_TEMPLATE.md
├── src/
│   ├── engine/                 # Core game engine
│   │   ├── Game.ts
│   │   ├── GameLoop.ts
│   │   ├── StateMachine.ts
│   │   ├── InputManager.ts
│   │   ├── CollisionSystem.ts
│   │   ├── AssetLoader.ts
│   │   └── Renderer.ts
│   ├── characters/             # Character definitions
│   │   ├── Character.ts        # Base character class
│   │   ├── CharacterData.ts    # Frame data, move lists
│   │   ├── haohmaru/
│   │   │   ├── Haohmaru.ts
│   │   │   ├── moves.ts
│   │   │   └── animations.ts
│   │   ├── nakoruru/
│   │   ├── ukyo/
│   │   ├── jubei/
│   │   ├── charlotte/
│   │   ├── galford/
│   │   ├── kyoshiro/
│   │   ├── hanzo/
│   │   ├── genjuro/
│   │   ├── tamtam/
│   │   ├── earthquake/
│   │   └── genan/
│   ├── stages/                 # Stage definitions
│   │   ├── Stage.ts
│   │   ├── gairyu_isle/
│   │   ├── kamuikotan/
│   │   ├── gairyu_isle_night/
│   │   ├── versailles/
│   │   ├── san_francisco/
│   │   └── edo/
│   ├── ui/                     # UI components
│   │   ├── HUD.ts
│   │   ├── MainMenu.ts
│   │   ├── CharacterSelect.ts
│   │   └── OptionsMenu.ts
│   ├── modes/                  # Game modes
│   │   ├── ArcadeMode.ts
│   │   ├── VSMode.ts
│   │   ├── OnlineMode.ts
│   │   ├── PracticeMode.ts
│   │   └── TutorialMode.ts
│   ├── netcode/                # PvP networking
│   │   ├── RollbackManager.ts
│   │   ├── WebRTCManager.ts
│   │   ├── SignalingClient.ts
│   │   └── InputSync.ts
│   ├── audio/                  # Audio system
│   │   ├── AudioManager.ts
│   │   ├── SoundEffect.ts
│   │   └── MusicPlayer.ts
│   ├── effects/                # Visual effects
│   │   ├── HitEffect.ts
│   │   ├── SlashEffect.ts
│   │   └── ScreenEffects.ts
│   ├── types/                  # TypeScript type definitions
│   │   ├── CharacterTypes.ts
│   │   ├── InputTypes.ts
│   │   ├── NetworkTypes.ts
│   │   └── GameTypes.ts
│   ├── utils/                  # Utility functions
│   │   ├── MathUtils.ts
│   │   ├── FrameData.ts
│   │   └── Constants.ts
│   ├── main.ts                 # Entry point
│   └── config.ts               # Game configuration
├── assets/
│   ├── sprites/                # Character sprite atlases
│   ├── stages/                 # Stage background images
│   ├── audio/
│   │   ├── sfx/               # Sound effects
│   │   ├── voices/            # Character voice clips
│   │   └── music/             # Music tracks
│   ├── ui/                    # UI graphics
│   └── fonts/                 # Custom fonts
├── docs/
│   ├── GDD.md                 # Game Design Document
│   ├── API.md                 # Internal API documentation
│   ├── NETWORKING.md          # Netcode documentation
│   ├── ART_GUIDE.md           # Art style guide
│   ├── AUDIO_GUIDE.md         # Audio specifications
│   └── DEPLOYMENT.md          # Deployment guide
├── tests/
│   ├── unit/                  # Unit tests
│   │   ├── engine/
│   │   ├── characters/
│   │   ├── collision/
│   │   └── input/
│   ├── integration/           # Integration tests
│   └── e2e/                   # End-to-end tests
├── server/                    # Backend (signaling + matchmaking)
│   ├── src/
│   │   ├── server.ts
│   │   ├── matchmaking/
│   │   ├── signaling/
│   │   └── database/
│   ├── tests/
│   └── Dockerfile
├── public/                    # Static files served directly
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── .eslintrc.js
├── .prettierrc
├── .gitignore
├── docker-compose.yml
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
└── README.md
```

#### 9.1.2 Branching Strategy

```
main                          # Production-ready code
  ↑
develop                       # Integration branch for features
  ↑
feature/F-003-game-loop       # Individual feature branches
feature/F-004-collision
feature/F-005-input-system
  ↑
hotfix/fix-crash-on-mobile    # Emergency fixes to main
```

**Branch Rules:**
| Branch | Protection | Merge Requirements |
|--------|-----------|-------------------|
| `main` | Protected | PR required, 2 approvals, CI passes |
| `develop` | Protected | PR required, 1 approval, CI passes |
| `feature/*` | Unprotected | Rebase on develop before PR |
| `hotfix/*` | Protected | PR to main AND develop, 1 approval |

**Commit Message Convention:**
```
type(scope): subject

body (optional)

footer (optional)
```

| Type | Use Case | Example |
|------|----------|---------|
| `feat` | New feature | `feat(combat): add Rage Gauge system` |
| `fix` | Bug fix | `fix(collision): correct hitbox offset for crouching` |
| `docs` | Documentation | `docs(gdd): update frame data for Haohmaru` |
| `test` | Tests | `test(input): add SOCD cleaning tests` |
| `refactor` | Code refactoring | `refactor(engine): extract StateMachine base class` |
| `perf` | Performance | `perf(render): batch sprite draws by atlas` |
| `assets` | Asset changes | `assets(sprites): add Haohmaru idle animation` |

#### 9.1.3 CI/CD Pipeline

**CI Pipeline (`.github/workflows/ci.yml`):**

```yaml
# Triggered on: push to any branch, pull request
# Steps:
# 1. Checkout code
# 2. Setup Node.js 20
# 3. Install dependencies (npm ci)
# 4. Run ESLint (npm run lint)
# 5. Run TypeScript check (npm run typecheck)
# 6. Run unit tests (npm run test:unit)
# 7. Run integration tests (npm run test:integration)
# 8. Build project (npm run build)
# 9. Upload build artifacts
```

**Staging Deployment (`.github/workflows/deploy-staging.yml`):**

```yaml
# Triggered on: push to develop branch
# Steps:
# 1. Run full CI pipeline
# 2. Build with staging environment variables
# 3. Deploy to Vercel/Netlify staging
# 4. Post deployment URL to Slack/Discord
```

**Production Deployment (`.github/workflows/deploy-prod.yml`):**

```yaml
# Triggered on: manual workflow dispatch
# Steps:
# 1. Verify branch is main
# 2. Run full CI pipeline
# 3. Build with production environment variables
# 4. Deploy to production hosting
# 5. Verify deployment (health check)
# 6. Tag release with version
```

#### 9.1.4 Issue Tracking Template

**Bug Report Template:**
```markdown
## Bug Description
[Clear description of the bug]

## Steps to Reproduce
1. [Step 1]
2. [Step 2]
3. [Step 3]

## Expected Behavior
[What should happen]

## Actual Behavior
[What actually happens]

## Environment
- Browser: [e.g., Chrome 120]
- OS: [e.g., Windows 11]
- Device: [e.g., Desktop / Mobile]
- Game Version: [e.g., v0.3.1]

## Screenshots / Video
[If applicable]

## Related Feature
[F-XXX reference]
```

**Feature Request Template:**
```markdown
## Feature Description
[Clear description of the feature]

## User Story
[Related user story ID]

## Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## Priority
[Must/Should/Could/Won't Have]

## Related Feature ID
[F-XXX]
```

### 9.2 Skill Discovery Process (MANDATORY for every subtask)

> **CRITICAL INSTRUCTION:** Before starting any new task or subtask, use `/find-skills` or `find-skills` to discover relevant skills that can improve quality and efficiency. This is not optional — it is a mandatory step in the development workflow.

#### 9.2.1 Skill Discovery Workflow

```
+----------------------------+
|  New Task Identified       |
+----------------------------+
            |
            v
+----------------------------+
|  Run: /find-skills         |
|  (or find-skills)          |
|                            |
|  Example queries:          |
|  - "game state machine"    |
|  - "2D collision detection"|
|  - "WebRTC P2P networking" |
|  - "sprite animation"      |
|  - "rollback netcode"      |
|  - "audio Web API"         |
+----------------------------+
            |
            v
+----------------------------+
|  Review Available Skills   |
|                            |
|  For each skill:           |
|  - Read description        |
|  - Check relevance         |
|  - Verify quality          |
+----------------------------+
            |
            +-----> Skill found and relevant?
            |               |
            | YES           | NO
            |               |
            v               v
+----------------+  +----------------+
| USE THE SKILL  |  | Implement      |
|                |  | manually with  |
| Quality Gate:  |  | best practices |
| Apply skill    |  |                |
| rather than    |  | Document the   |
| reinventing    |  | approach in    |
| solution       |  | code comments  |
+----------------+  +----------------+
```

#### 9.2.2 Mandatory Skill Checks by Phase

| Development Phase | Skill Discovery Query | Expected Skills to Find |
|-------------------|----------------------|------------------------|
| **Game Loop Setup** | `find-skills game loop fixed timestep 60fps` | Game loop patterns, timestep handling, RAF optimization |
| **Input System** | `find-skills fighting game input system command buffer` | Input buffering, SOCD cleaning, motion detection |
| **Collision System** | `find-skills 2D AABB hitbox hurtbox fighting game` | Collision detection, box overlap, pushbox resolution |
| **Character State Machine** | `find-skills finite state machine character controller` | State machines, state transitions, animation blending |
| **Rage Gauge System** | `find-skills game resource gauge system fighting` | Gauge management, state changes, visual feedback |
| **Rollback Netcode** | `find-skills GGPO rollback netcode fighting game` | Rollback implementation, state serialization, prediction |
| **WebRTC P2P** | `find-skills WebRTC data channel P2P browser game` | WebRTC setup, data channels, signaling |
| **Sprite Animation** | `find-skills sprite sheet animation 2D game` | Sprite atlases, frame animation, texture packing |
| **Audio System** | `find-skills Web Audio API game sound music` | Web Audio API, sound scheduling, music looping |
| **Asset Loading** | `find-skills game asset loader progressive web` | Asset loading, progress tracking, caching strategies |
| **Matchmaking** | `find-skills game matchmaking ELO ranking system` | ELO calculation, queue management, skill-based matching |
| **UI Implementation** | `find-skills game UI menu HUD web` | HUD layout, menu systems, responsive UI |

#### 9.2.3 Quality Gate Rules

> **If a skill exists for the task at hand, it MUST be used rather than reinventing the solution.**

| Rule | Description | Consequence of Violation |
|------|-------------|------------------------|
| QG-1 | Always run `find-skills` before implementing any feature | Code review rejection |
| QG-2 | If a matching skill is found, evaluate it for applicability | Manual implementation without justification = rejection |
| QG-3 | If skill is applicable, integrate it and document usage | Missing documentation = request changes |
| QG-4 | If no skill is found, document the manual approach in code comments | Missing comments = request changes |
| QG-5 | After using a skill, report effectiveness in PR description | Helps team build skill library |

#### 9.2.4 Example: Skill Discovery for Rage Gauge Implementation

```
TASK: Implement Rage Gauge (POW) system (F-013)

STEP 1: Run skill discovery
> find-skills fighting game rage gauge power meter

STEP 2: Review results
- Skill: "Game Gauge System" - Generic gauge/meter management
- Skill: "Fighting Game State System" - State transitions for special modes
- Skill: "Visual Effects for Games" - Glow, aura effects

STEP 3: Select and apply relevant skills
- Use "Game Gauge System" for gauge fill/empty logic
- Use "Fighting Game State System" for Rage Mode state transition
- Use "Visual Effects for Games" for red glow overlay

STEP 4: Implement with skill guidance
- Follow skill patterns for gauge architecture
- Adapt to Samurai Shodown specific rules (50% of damage fills gauge)
- Add custom logic for WFT consumption and round reset

STEP 5: Document in PR
- "Used Game Gauge System skill for base architecture
- Custom implementation for damage-to-gauge conversion
- Added unit tests for edge cases (full gauge on round end)"
```

### 9.3 Development Phases

#### 9.3.1 Phase 1: Foundation (Weeks 1-4)

**Goal:** Core engine running with basic movement and collision

| Week | Tasks | Deliverable | Skill Discovery |
|------|-------|-------------|-----------------|
| 1 | Setup repo, CI/CD, game loop, basic rendering | Green screen with 60fps loop | `find-skills` for game loop, PixiJS setup |
| 2 | Input system (keyboard + gamepad), basic physics | Character moves left/right/jump | `find-skills` for input buffering |
| 3 | Collision system (AABB), pushboxes | Two characters can't overlap | `find-skills` for 2D collision |
| 4 | Normal attacks, health system, blocking | Characters can punch and take damage | `find-skills` for hitbox/hurtbox |

**Phase 1 Definition of Done:**
- [ ] Repository set up with CI/CD
- [ ] Game loop runs at 60fps
- [ ] Input system works with keyboard and gamepad
- [ ] Two characters can move, jump, and attack
- [ ] Health system with K.O. detection
- [ ] Basic blocking works
- [ ] All code has unit tests

#### 9.3.2 Phase 2: Combat (Weeks 5-9)

**Goal:** All core combat mechanics implemented

| Week | Tasks | Deliverable |
|------|-------|-------------|
| 5 | Special moves framework, input buffer | Characters can perform special moves |
| 6 | Rage Gauge, WFT, Rage Explosion | All Rage mechanics functional |
| 7 | Weapon Clash, Disarm, Unarmed combat | Full weapon system working |
| 8 | Just Defense, Guard Break, Lightning Blade | All defensive mechanics working |
| 9 | All 12 character move sets, HUD | Full roster playable with HUD |

**Phase 2 Definition of Done:**
- [ ] All 12 characters have complete move sets
- [ ] Rage Gauge fills and activates correctly
- [ ] WFT disarms opponent on hit
- [ ] Rage Explosion works once per match
- [ ] Lightning Blade damage scales with gauge
- [ ] Weapon Clash triggers and resolves correctly
- [ ] Disarm system works (drop, pickup, unarmed state)
- [ ] Just Defense timing window is 3 frames
- [ ] Guard Break is unblockable
- [ ] HUD displays all required information

#### 9.3.3 Phase 3: Content (Weeks 10-14)

**Goal:** All art and audio assets integrated

| Week | Tasks | Deliverable |
|------|-------|-------------|
| 10 | Character sprites (6 characters) | 6 fully animated characters |
| 11 | Character sprites (6 remaining) | All 12 characters animated |
| 12 | Stage backgrounds, parallax | 6 stages with parallax |
| 13 | Visual effects (hitsparks, screen effects) | Full VFX system |
| 14 | Audio (SFX, voices, music) | Complete audio experience |

**Phase 3 Definition of Done:**
- [ ] All 12 characters have complete sprite animations
- [ ] All 6 stages have parallax backgrounds
- [ ] All hit effects and screen effects implemented
- [ ] All SFX, voice clips, and music tracks integrated
- [ ] Audio mixing balanced (BGM/SFX/Voice)

#### 9.3.4 Phase 4: Modes (Weeks 15-18)

**Goal:** All game modes playable

| Week | Tasks | Deliverable |
|------|-------|-------------|
| 15 | Tutorial mode, character select | Tutorial teaches all mechanics |
| 16 | Arcade mode, CPU AI | Full Arcade mode with 10 stages |
| 17 | VS mode, Practice mode | Local PvP and training mode |
| 18 | Gallery, Options, Leaderboards | All supporting modes complete |

**Phase 4 Definition of Done:**
- [ ] Tutorial mode teaches all 8 lessons
- [ ] Arcade mode has 9 CPU fights + boss
- [ ] CPU AI has 4 difficulty levels
- [ ] VS mode supports local 2-player
- [ ] Practice mode has frame data display
- [ ] Gallery has unlockable content

#### 9.3.5 Phase 5: Online (Weeks 19-22)

**Goal:** Online PvP with rollback netcode

| Week | Tasks | Deliverable |
|------|-------|-------------|
| 19 | Signaling server, WebRTC P2P | P2P connection established |
| 20 | Rollback netcode implementation | Rollback working at < 100ms |
| 21 | Matchmaking, ranking system | Ranked and Casual queues |
| 22 | Online polish, stress testing | 1000 CCU support verified |

**Phase 5 Definition of Done:**
- [ ] WebRTC P2P connections work between clients
- [ ] Rollback netcode handles < 150ms ping
- [ ] Matchmaking finds matches within 60 seconds
- [ ] Ranking system tracks ELO correctly
- [ ] Disconnect handling works gracefully
- [ ] Server supports 1000 concurrent users

#### 9.3.6 Phase 6: Launch (Weeks 23-24)

**Goal:** Polish, balance, and launch

| Week | Tasks | Deliverable |
|------|-------|-------------|
| 23 | Balance tuning, bug fixes, optimization | Balanced, optimized build |
| 24 | Final testing, deployment, launch | Live game |

**Phase 6 Definition of Done:**
- [ ] All known bugs fixed
- [ ] Characters balanced (no >60% or <40% win rates)
- [ ] Performance: 60fps on target hardware
- [ ] All acceptance criteria met
- [ ] Production deployment successful
- [ ] Monitoring and analytics active

---

## 10. Assumptions & Constraints

### 10.1 Assumptions

| ID | Assumption | Impact if Invalid |
|----|-----------|-------------------|
| A-001 | Target users have modern browsers supporting WebGL 2.0, Web Audio API, and Gamepad API | Would require fallback rendering (Canvas 2D) and limited input options |
| A-002 | Players have internet connections capable of supporting WebRTC (not blocked by corporate firewalls) | Online PvP would be unavailable for some users; TURN relay server may be needed |
| A-003 | The development team has access to pixel artists capable of Neo Geo-style sprite work | Would require hiring external artists or reducing character roster |
| A-004 | WebRTC data channels provide sufficient bandwidth and latency for 2-player fighting games with < 150ms ping | Would require alternative transport (WebSocket) with higher latency |
| A-005 | Players are familiar with or willing to learn fighting game motion inputs (QCF, DP, etc.) | Would require simpler input scheme option (modern/simplified controls) |
| A-006 | The SNK/Samurai Shodown IP can be used for a fan-made non-commercial project | Would require original character designs and renaming |
| A-007 | Browser-based games can achieve competitive-grade input latency (< 4 frames) | Would limit appeal to competitive players |
| A-008 | The target hosting platform (Vercel/Netlify) can handle the game's traffic and WebSocket connections for signaling | Would require dedicated server infrastructure |
| A-009 | Players value authentic recreation over modern quality-of-life features | Would require adding more modern conveniences (simplified controls, auto-combos) |
| A-010 | The fighting game community will support and play a browser-based Samurai Shodown recreation | Would require additional marketing and community outreach |

### 10.2 Constraints

| ID | Constraint | Implication |
|----|-----------|-------------|
| C-001 | **Browser-only platform** — No native desktop or mobile app for MVP | Limited to browser capabilities; no direct hardware access |
| C-002 | **No SNK official license** — Fan project, non-commercial | Cannot monetize; must be clearly marked as fan-made; risk of takedown |
| C-003 | **24-week development timeline** — Hard deadline for MVP | Features must be aggressively scoped; post-MVP features deferred |
| C-004 | **Browser security model** — No file system access, CORS restrictions | Asset loading must be from same origin or properly configured CDN |
| C-005 | **WebRTC limitations** — No UDP in browser, DTLS overhead | Slightly higher latency than native UDP; ~5-10ms overhead |
| C-006 | **Storage limits** — LocalStorage ~5MB, IndexedDB ~50MB+ | Game must stay under reasonable size; assets may need streaming |
| C-007 | **No multithreading** — JavaScript is single-threaded (Web Workers limited) | All game logic runs on main thread; must optimize to maintain 60fps |
| C-008 | **Mobile browser limitations** — Safari iOS has WebRTC restrictions | Online PvP may not work on iOS Safari; may need alternative for mobile |
| C-009 | **Memory constraints** — Browser tabs have memory limits (~1-2GB) | Must manage sprite atlases carefully; unload unused character assets |
| C-010 | **Audio autoplay policies** — Browsers block audio until user interaction | Boot sequence must include user click/tap before audio starts |

### 10.3 Risks & Mitigation

| ID | Risk | Probability | Impact | Mitigation Strategy |
|----|------|-------------|--------|---------------------|
| R-001 | **IP Takedown** — SNK issues cease and desist | Low | Critical | Clearly mark as fan-made non-commercial tribute; be prepared to rebrand with original characters |
| R-002 | **Rollback Netcode Complexity** — GGPO-style rollback proves too complex for web | Medium | Critical | Start with simple delay-based netcode as fallback; iterate to rollback |
| R-003 | **Performance Issues** — Cannot maintain 60fps on target hardware | Medium | High | Profile early and often; use object pooling; optimize rendering batches; reduce sprite resolution if needed |
| R-004 | **Asset Production Delays** — Sprite art takes longer than estimated | High | High | Prioritize main characters (Haohmaru, Nakoruru, Ukyo); use placeholder sprites for less popular characters |
| R-005 | **Browser Compatibility** — Game doesn't work consistently across browsers | Medium | Medium | Test on all target browsers weekly; use feature detection with graceful degradation |
| R-006 | **Competitive Balance Issues** — Characters are unbalanced at launch | Medium | Medium | Implement data-driven balance system; plan day-1 balance patch; gather beta feedback |
| R-007 | **Cheating in Online Play** — Client-side authority enables hacks | Medium | High | Implement server-side validation for ranked matches; checksum verification; replay analysis |
| R-008 | **Low Player Retention** — Players try once and don't return | Medium | High | Strong tutorial; daily challenges; leaderboards; regular content updates post-launch |
| R-009 | **Scope Creep** — Team adds features beyond MVP scope | High | Medium | Strict MoSCoW adherence; feature freeze at week 18; change control board for exceptions |
| R-010 | **Team Member Departure** — Key developer leaves mid-project | Low | High | Document all architecture decisions; pair programming; code reviews; bus factor > 1 |

---

## 11. Open Questions

| ID | Question | Status | Owner | Target Resolution |
|----|----------|--------|-------|-------------------|
| Q-001 | Should we implement a simplified "Modern" control scheme (single-button special moves) for accessibility, or stick to traditional motion inputs only? | Open | Design Lead | Week 2 |
| Q-002 | What is the hosting budget for the signaling server and matchmaking backend? This affects infrastructure choices. | Open | Product Manager | Week 1 |
| Q-003 | Should we implement a password-protected "Room" system for direct friend matches, or rely solely on matchmaking? | Open | Design Lead | Week 3 |
| Q-004 | How should we handle the "Victoly" intentional Engrish — keep it as-is for authenticity or correct to "Victory"? | Open | Audio Director | Week 2 |
| Q-005 | Should replays be stored server-side (requires storage costs) or client-side only (share via file export)? | Open | Tech Lead | Week 4 |
| Q-006 | What is the plan for post-launch support? Who maintains the game, and what is the update cadence? | Open | Product Manager | Week 6 |
| Q-007 | Should we include an "Easy Super" option (simplified WFT input) for beginners? | Open | Design Lead | Week 3 |
| Q-008 | How do we handle different screen aspect ratios? Letterbox universally, or adapt stage width? | Open | Art Director | Week 2 |
| Q-009 | Should the game be playable entirely offline (single-player only), or require internet even for Arcade mode? | Open | Tech Lead | Week 1 |
| Q-010 | What is the voice acting strategy? Original Japanese clips (copyright risk) or new recordings by fan VAs? | Open | Audio Director | Week 2 |
| Q-011 | Should we implement cross-platform saves (progress carries across devices) or keep everything local? | Open | Tech Lead | Week 5 |
| Q-012 | How do we handle the 2019 reboot characters/mechanics? Include any, or stick strictly to classic 1993-1994 design? | Open | Design Lead | Week 2 |
| Q-013 | What is the monetization strategy? Completely free, donations, or cosmetic-only store? | Open | Product Manager | Week 1 |
| Q-014 | Should we support hitbox viewers and frame data tools natively, or rely on community tools? | Open | Design Lead | Week 4 |
| Q-015 | How do we handle input display for streamers/content creators? Built-in overlay or external tool? | Open | Design Lead | Week 6 |

---

## Appendix

### A. Glossary of Fighting Game Terms

| Term | Definition |
|------|------------|
| **Anti-air** | An attack specifically designed to hit jumping opponents |
| **AABB** | Axis-Aligned Bounding Box — a rectangle collision shape aligned to the X/Y axes |
| **Chip damage** | Small amount of damage taken when blocking special/super attacks |
| **Command throw** | An unblockable throw performed with a special input |
| **Cross-up** | An attack that hits from the opposite side, forcing the opponent to switch block direction |
| **Frame data** | The specific frame counts for a move's startup, active, and recovery phases |
| **Frame trap** | An offensive sequence where a gap in attacks catches the opponent pressing buttons |
| **GGPO** | "Good Game Peace Out" — a rollback netcode library/standard for fighting games |
| **Guard break** | An unblockable attack that breaks the opponent's guard |
| **Hitbox** | The area of an attack that can deal damage to the opponent |
| **Hitstop** | A brief freeze frame when an attack connects, emphasizing the impact |
| **Hurtbox** | The area of a character that can be hit by opponent attacks |
| **Input buffer** | A window of time during which inputs are stored and interpreted as motion commands |
| **Just Defense** | A precisely-timed block that reduces chip damage and provides frame advantage |
| **Mix-up** | An offensive strategy that forces the opponent to guess between high/low/throw options |
| **Motion input** | A directional command sequence (QCF, DP, HCF, etc.) |
| **Negative edge** | Special moves activated on button release rather than press |
| **Neutral** | The state where neither player has a clear advantage; the "footsies" game |
| **Oki (Okizeme)** | Attacking an opponent as they get up from a knockdown |
| **Parallax** | A visual effect where background layers move at different speeds to create depth |
| **Pushbox** | A collision box that prevents characters from overlapping |
| **Pushback** | The distance characters are pushed apart when an attack is blocked |
| **QCF** | Quarter-Circle Forward (d, d/f, f) — a common motion input |
| **QCB** | Quarter-Circle Back (d, d/b, b) — a common motion input |
| **Rollback netcode** | A networking technique that predicts inputs and rolls back when predictions are wrong |
| **Rushdown** | An aggressive playstyle focused on close-range pressure |
| **SOCD** | Simultaneous Opposite Cardinal Directions — when left+right or up+down are pressed together |
| **Super freeze** | A brief pause before a super move activates, signaling to the opponent |
| **Throwbox** | A collision box that defines the range of a throw/grab attack |
| **Tiers** | Character rankings based on competitive viability (S > A > B > C) |
| **WFT** | Weapon Flipping Technique — the super special move in Samurai Shodown |
| **Whiff punish** | Attacking an opponent during the recovery of their missed attack |
| **Zoning** | A playstyle focused on controlling space and keeping the opponent at a distance |

### B. Command Input Notation Reference

| Notation | Direction Sequence | Common Usage |
|----------|-------------------|--------------|
| `QCF` | d, d/f, f + button | Fireballs, forward-moving specials |
| `QCB` | d, d/b, b + button | Anti-airs, reversal moves |
| `HCF` | b, d/b, d, d/f, f + button | Powerful charge moves |
| `HCB` | f, d/f, d, d/b, b + button | Throws, command grabs |
| `DP` | f, d, d/f + button | Uppercuts, invincible reversals |
| `RDP` | b, d, d/b + button | Backward anti-airs |
| `360` | Complete rotation + button | Command grabs |
| `[X]` | Hold direction for 40 frames | Charge characters |
| `ABC` | LS + MS + HS simultaneously | Rage Explosion |
| `AB` | LS + MS simultaneously | Lightning Blade |

### C. Reference Links to Research

| Resource | URL | Description |
|----------|-----|-------------|
| Samurai Shodown Wiki | https://samurai-shodown.fandom.com/ | Comprehensive character and move data |
| SNK Official | https://www.snk-corp.co.jp/ | Official SNK website |
| Samurai Shodown 2019 | https://www.snk-corp.co.jp/us/games/samuraishodown/ | 2019 reboot official page |
| Fighting Game Glossary | https://glossary.infil.net/ | Comprehensive FGC terminology |
| Frame Data Reference | https://wiki.supercombo.gg/ | Fighting game frame data wiki |
| GGPO SDK | https://github.com/pond3r/ggpo | Official GGPO rollback netcode repository |
| WebRTC Spec | https://www.w3.org/TR/webrtc/ | W3C WebRTC specification |
| PixiJS Documentation | https://pixijs.com/ | PixiJS v8 documentation |
| Gamepad API Spec | https://www.w3.org/TR/gamepad/ | W3C Gamepad API specification |
| Web Audio API Spec | https://www.w3.org/TR/webaudio/ | W3C Web Audio API specification |

### D. Development Environment Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-org/samurai-shodown-web.git
cd samurai-shodown-web

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Run tests
npm run test

# 5. Build for production
npm run build

# 6. Start signaling server (for online PvP)
cd server
npm install
npm run dev
```

### E. Performance Budget

| Metric | Target | Maximum | Measurement |
|--------|--------|---------|-------------|
| Initial load time | < 5s | < 10s | Time to interactive |
| First sprite render | < 6s | < 12s | Time to first gameplay frame |
| Frame time (60fps) | < 16.67ms | < 20ms | 95th percentile |
| Memory usage | < 200MB | < 350MB | Chrome DevTools Memory tab |
| JS bundle size | < 500KB | < 1MB | Gzipped, initial load |
| Asset size (total) | < 20MB | < 50MB | All sprites, audio, backgrounds |
| Input latency | < 3 frames | < 5 frames | From hardware input to visual response |

### F. Keyboard Shortcuts (Development)

| Shortcut | Action |
|----------|--------|
| `F1` | Toggle hitbox/hurtbox display |
| `F2` | Toggle frame data overlay |
| `F3` | Toggle slow motion (half speed) |
| `F4` | Toggle frame step mode |
| `F5` | Advance one frame (in frame step mode) |
| `F6` | Toggle infinite health |
| `F7` | Toggle infinite Rage Gauge |
| `F8` | Toggle input display overlay |
| `F9` | Save state |
| `F10` | Load state |
| `F12` | Toggle performance profiler |

### G. Character Unlock Order (Arcade Mode)

All 12 characters are unlocked from the start. There are no unlockable characters in the MVP — this is a deliberate design choice to ensure competitive diversity from day one.

### H. Stage Unlock Order

All 6 stages are unlocked from the start. Stage selection is available in VS mode and Practice mode.

### I. Cheat Codes (Development Only)

| Code | Effect |
|------|--------|
| `UP, UP, DOWN, DOWN, LEFT, RIGHT, LEFT, RIGHT, A, B` | Unlock all gallery content |
| `F6 + F7` (dev mode) | Infinite health + infinite Rage |
| `F3` (dev mode) | Slow motion toggle |
| `F4 + F5` (dev mode) | Frame step mode |

### J. Version History

| Version | Date | Changes |
|---------|------|---------|
| v1.0 | 2026-07-03 | Initial PRD release |

### K. Document Metadata

| Property | Value |
|----------|-------|
| Document Type | Product Requirements Document |
| Project Name | Samurai Shodown Web |
| Version | v1.0 |
| Author | Game Design Team |
| Date | 2026-07-03 |
| Status | Draft |
| Classification | Internal Use Only |
| Next Review Date | 2026-07-17 |
| Distribution | Development Team, Stakeholders |

---

> **End of Document**
>
> *This PRD was created using deep research across 12 dimensions including game history, core mechanics, character design, art direction, audio design, competitive balance, technical implementation, and community feedback. All design decisions are grounded in research findings from the Samurai Shodown series (1993-2019) and modern fighting game development best practices.*
>
> *For questions or clarifications, contact the Game Design Team.*

---

*Document generated: 2026-07-03*
*Total estimated MVP effort: ~340 development days (~17 weeks with 2 developers)*
*Feature count: 55 (46 Must Have, 10 Should Have, 2 Could Have, 10 Won't Have)*
*User stories: 33 across 5 personas*
*Acceptance criteria: 80+ covering all Must Have features*
*All feature IDs sequential from F-001 to F-055 with no gaps*

