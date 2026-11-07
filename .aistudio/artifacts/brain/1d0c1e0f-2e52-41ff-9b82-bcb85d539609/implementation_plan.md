# Clean Central Axis Horizontal Process Timeline

Simplify the process section into an elegant, high-clarity horizontal timeline with a single straight glowing center axis, where odd cards (`01`, `03`, `05`) sit below the line and even cards (`02`, `04`, `06`) sit above the line.

## User Review & Critical Decisions

> [!IMPORTANT]
> The following layout details were confirmed in Phase 1:
> - **Single Center Timeline Axis**: A clean, straight continuous glowing neon beam (`from-[#8B5CF6]/30 via-[#c479ff] to-[#0048ff]`) running through the horizontal center of the timeline track.
> - **Alternating Lower/Upper Placement**:
>   - **01 Lower**: Positioned below the center line.
>   - **02 Upper**: Positioned above the center line.
>   - **03 Lower**: Positioned below the center line.
>   - **04 Upper**: Positioned above the center line.
>   - **05 Lower**: Positioned below the center line.
>   - **06 Upper**: Positioned above the center line.
> - **Stage Nodes on Central Axis**: Glowing numbered circular badges (`01` through `06`) anchored directly on the center line with subtle vertical connector stems linking each node to its card.

---

### 1. Overview & Core Concept

- **What It Does**: Replaces the multi-tier stepped lines with an uncluttered, high-end agency timeline. A single horizontal beam serves as the backbone, and cards alternate cleanly above and below it.
- **Visual Diagram**:
  ```
                          ┌──────────────┐         ┌──────────────┐         ┌──────────────┐
                          │   Card 02    │         │   Card 04    │         │   Card 06    │
                          │  Strategize  │         │   Execute    │         │    Scale     │
                          └──────┬───────┘         └──────┬───────┘         └──────┬───────┘
                                 │                        │                        │
  ══════════════════════════════[02]═════════════════════[04]═════════════════════[06]═════════════════> (Neon Line)
           │                                │                        │
    ┌──────┴───────┐                 ┌──────┴───────┐         ┌──────┴───────┐
    │   Card 01    │                 │   Card 03    │         │   Card 05    │
    │   Discover   │                 │    Design    │         │   Optimize   │
    └──────────────┘                 └──────────────┘         └──────────────┘
  ```

---

### 2. User Experience & Visual Design

- **Central Axis Geometry**:
  - A straight glowing horizontal beam spanning the entire track at vertical center.
  - Numbered stage nodes (`01` to `06`) positioned directly on the beam at the horizontal center of each card column.
  - Sleek vertical hairline connector stems (`h-6 w-[1.5px]`) linking the node directly into the adjacent card edge.
- **Card Sizing & Layout**:
  - Consistent compact cards (`w-[310px] sm:w-[350px] lg:w-[370px]`) with dark glass aesthetic (`bg-[#07070F]/90 backdrop-blur-xl border border-white/[0.08] rounded-[22px] p-6`).
  - Even cards (`02`, `04`, `06`) align to the top half above the center axis.
  - Odd cards (`01`, `03`, `05`) align to the bottom half below the center axis.
- **Interactive Navigation**:
  - Top quick-jump stage selector tabs (`01. DISCOVER` through `06. SCALE`).
  - Floating left and right frosted-glass navigation buttons for smooth desktop scrolling.
  - Native momentum touch swipe on mobile devices.

---

### 3. Key Product Decisions & Trade-Offs

- **Decision 1: Straight Center Line vs Stepped Lines**
  - *Chosen Approach*: Single straight center line with alternating card placement.
  - *Why*: Much cleaner visual rhythm, eliminates complex corner joints, and delivers immediate visual hierarchy.
- **Decision 2: Total Track Height**
  - *Chosen Approach*: Track height calibrated to ~640px to comfortably accommodate the top card, center line with nodes, and bottom card without excessive whitespace.

---

### 4. Technical Architecture & Component Mapping

```
src/components/ProcessSection.tsx
├── Section Header (Clean: Title, badge, 3D logo showcase)
├── Stage Filter Tabs (Phase 01 – Phase 06 quick-jump controls)
└── Horizontal Carousel Area
    ├── Center Glowing Neon Line (absolute top-1/2 -translate-y-1/2, full track width)
    ├── Left & Right Navigation Scroll Buttons (desktop/tablet)
    └── Scroll Track (ref={scrollContainerRef}, snap-x, hide-scrollbar)
        └── 6x Columns (each containing Central Node + Upper/Lower Card + Connector stem)
```
