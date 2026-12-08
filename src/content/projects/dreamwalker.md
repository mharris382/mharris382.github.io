---
title: "Dreamwalker"
summary: "A first-person adventure set in mutable dreams, combining procedural worldbuilding tools, responsive traversal, and data-driven gameplay systems built to support a multidisciplinary team."
role: "Lead Programmer, Technical Artist, Game Designer"
dates: "Started November 2023"
teamContext: "Team project with designers, artists, writers, and an audio engineer"
technologies:
  - Unreal Engine 5.5
  - Blueprints
  - PCG Framework
  - Common UI
projectType: "legacy"
featured: false
order: 3
links:
  demo: "https://www.youtube.com/watch?v=lj6Z7pYfPn4"
thumbnail: "/media/dreamwalker/thumbnail.jpg"
hero: "/media/dreamwalker/hero.jpg"
draft: false
---

Dreamwalker began as a game-jam project and grew from an exploration-focused walking simulator into a first-person adventure. I wanted to build distinctive dream environments while keeping scope manageable and giving the team practical tools for creating them. My work spanned procedural environments, character movement, gameplay systems, dialogue integration, and interface development.

[Watch the Dreamwalker demonstration](https://www.youtube.com/watch?v=lj6Z7pYfPn4).

## Personal Contributions

I built PCG tools for temple walls, floors, and spline-driven walkways, with exposed controls for variation, vegetation, and openings. For the desert, I created exclusion-area actors to protect hand-authored locations and spline actors for pathways. In the mushroom forest, I used level-instance point clouds to group meshes with controllable variation, and collaborated with the audio engineer to generate sound actors around rivers and lakes.

I extended player movement with climbing, ledge grabs, sliding, and swimming, and implemented fall resets using valid grounded positions. My world-event system supported both gameplay messaging and story-state persistence, while a data-driven spore-effect system controlled behavior, timing, and visuals.

I integrated a third-party dialogue system, added speaker-specific event calls, and established a Google Sheets-to-CSV authoring workflow for writers. I also implemented controller-compatible interfaces using Common UI and taught designers and artists how to use our project-specific tools.

[Watch the procedural mushroom forest demonstration](https://www.youtube.com/watch?v=B3W4-clTR8Y).

## Technical Challenge: Procedural Detail with Designer Control

The team wanted authored environments, but placing every detail manually would constrain their scale. During a two-week desert-development window, I learned PCG and used hand-placed actors to guide generation. Exclusion areas protected the village, while splines defined navigable paths. This made designer input part of the generation process.

I extended that approach into reusable temple tools. A procedural hole actor let designers remove wall sections for doors and other openings, while floor controls could cut holes or force particular sections to use dirt or bricks. For plank walkways, I separated visible geometry from collision so irregular-looking planks could still support smooth movement. These choices let visual variation coexist with predictable gameplay and editable layouts.

## Outcome and Lesson

The project gave the team procedural worldbuilding controls alongside the traversal, dialogue, and persistence systems needed for an adventure game. Building tools around splines, actor tags, and exposed parameters reinforced the value of reducing repeated designer setup. If I started again, I would reconsider the Blueprint-only implementation: it simplified onboarding during the game jam, but I had not anticipated the project's longer scope. I would weigh that convenience against the needs of a longer-lived codebase.

<!--
Editorial note: The source lists "Nov 2023 - Current" and Unreal Engine 5.5.
Only the start date is shown because the current project status/end date has not
been confirmed. Preserve draft status until the page is reviewed.

The source's C++ WorldEventListener example is illustrative pseudocode for a
Blueprint implementation, not evidence of a C++ implementation of this system.
-->

<!--
Unconverted legacy image includes:
The old image files are not present in this repository. Keep the original
includes and associated metadata below for restoration once media is migrated.
The two video includes were converted to descriptive YouTube links above.
{% include gallery id="gallery_pcg" caption="Procedurally generated stone rooms" %}
{% include figure popup=false image_path="/assets/images/dreamwalker/Fall_Height_Gif.gif" alt="Player falling and resetting" %}
{% include figure-modal.html src="/assets/images/dreamwalker/fall-blueprint.png" caption="Blueprint for resetting the player's position after a long fall" %}
{% include figure-modal.html src="assets/images/dreamwalker/spore-effect-datatable.png" alt="Spore Effect Datable" %}
{% include figure popup=true image_path="assets/images/dreamwalker/spore-visual-decoupling.gif" alt="Spore Visual Decoupling" %}
{% include gallery id="gallery_dialogue_blueprints" %}
{% include gallery id="feature_dialogue_google" type="center" caption="Converting a Google Sheet into an Unreal datatable" %}

Original front matter (including gallery definitions and image paths):
##layout: project
title: Dreamwalker
excerpt: "A journey across mutable dreams"
header:
  teaser: /assets/images/dreamwalker/dreamwalker-thumb-wide.png
  overlay_image: /assets/images/dreamwalker/patch-overlay-horizon.jpg
  overlay_filter: rgba(56, 12, 95, 0.5)
  actions: 
  - label: "Official site"
    url: "https://dreammatterlabs.com/"
sidebar:
    - title: "Role"
    - text: "Lead Programmer, Technical Artist, Game Designer"
    - title: "Project Information"
    - text: "Nov 2023 - Current"
    - text: "**Engine:** Unreal Engine 5.5"
    - text: "**Language:** Blueprints, C++"
    - text: "**Tools:**"
    - text: "PCG Framework, Common UI, Gaia, Blender"
images_folder: assets/images/dreamwalker/
feature_pcg_holes:
    - image_path: "/assets/images/dreamwalker/pcg-holes.png"
      alt: Procedural holes creation
      excerpt: "I also added code in the floor that accounts for holes, which can be set to actually cut holes or to force specific sections to spawn as dirt or bricks."
gallery_pcg:
    - url: /assets/images/dreamwalker/pcg-stone-1.png
      image_path: /assets/images/dreamwalker/pcg-stone-1.png
    - url: /assets/images/dreamwalker/pcg-stone-2.png
      image_path: /assets/images/dreamwalker/pcg-stone-2.png
    - url: /assets/images/dreamwalker/pcg-stone-3.png
      image_path: /assets/images/dreamwalker/pcg-stone-3.png
gallery_dialogue_blueprints:
    - image_path: /assets/images/dreamwalker/dialogue-datatable.png
      url: /assets/images/dreamwalker/dialogue-datatable.png
    - image_path: /assets/images/dreamwalker/dialogue-blueprint.png
      url: /assets/images/dreamwalker/dialogue-blueprint.png
feature_dialogue_google:
    - image_path: /assets/images/dreamwalker/dialogue-google-sheets.png
      url: /assets/images/dreamwalker/dialogue-google-sheets.png
    - image_path: /assets/images/dreamwalker/dialogue-ue-database.png
      url: /assets/images/dreamwalker/dialogue-ue-database.png
-->
