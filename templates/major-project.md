---
# ============================================================
# MAJOR PROJECT TEMPLATE
# Copy this file into src/content/projects/<your-slug>.md
# Target: approximately 800–1,200 words (excluding captions)
# ============================================================

title: "Your Project Title"
# 2–8 words

slug: "your-project-slug"
# Must match the filename (without .md) and determine the URL:
# /portfolio/your-project-slug/

summary: "One-sentence summary: what this project is and why it matters — 20–35 words."
# This appears in project cards and meta descriptions. Be specific.

role: "Your role (e.g. Solo Developer, Lead Programmer, Tools Programmer)"

dates: "Month Year – Month Year"

status: "Released / In Development / Prototype"

teamContext: "e.g. Solo project / 3-person indie team / Internal tools team"

technologies:
  - Unreal Engine
  - PCG Framework
  # Add more as needed

projectType: "major"
# Controls which case-study layout is used. Keep "major" for this template.

featured: false
# Set to true to feature this project on the homepage.
# Only one project should be featured at a time.

order: 5
# Lower numbers appear first in listings. Use 1 for the most prominent project.

thumbnail: "/images/projects/your-slug/thumbnail.jpg"
# Path relative to /public. Recommended: 800×600 px or 4:3 aspect ratio.
# Remove this line (or leave it out) to use a placeholder until you add the image.

thumbnailAlt: "Brief description of the thumbnail image for screen readers"

hero: "/images/projects/your-slug/hero.jpg"
# Path relative to /public. Recommended: 1600×900 px or 16:9 aspect ratio.
# Remove this line to use a placeholder.

heroAlt: "Brief description of the hero image for screen readers"

links:
  product: null
  # Set to URL string when ready, e.g. "https://www.fab.com/listings/..."
  documentation: null
  # e.g. "https://docs.proceduralarchitect.com/procedural-pipes"
  source: null
  # e.g. "https://github.com/mharris382/..."
  demo: null
  # e.g. "https://youtu.be/..."

draft: false
# Set to true while you are writing. Draft projects are excluded from all
# listings and generated pages until you remove this line or set it to false.
---

<!--
  PERSONAL CONTRIBUTION SUMMARY
  Target: 60–90 words
  Describe your specific role and what you personally built or solved.
  Avoid vague language ("worked on", "helped with"). Be concrete.
  Example: "I designed and implemented the pipe-generation graph from scratch,
  including a custom PCG node for spline-to-mesh conversion and a Blueprint API
  that level designers use to configure pipe density and material variants without
  touching the graph."
-->

[Add your personal contribution summary here — 60–90 words.]

<!--
  VISUAL GUIDANCE
  Opening: add a hero image or optional 10–20 second demonstration (controls + poster required).
  Use MediaPlaceholder in the layout when no asset is ready.
  
  For videos, add an HTML block like this:
  <video controls poster="/images/projects/your-slug/poster.jpg" style="width:100%;border-radius:var(--radius-lg)">
    <source src="/images/projects/your-slug/demo.mp4" type="video/mp4">
  </video>
-->

## Problem and Constraints

<!--
  Target: 100–150 words
  - What problem does this project solve?
  - What constraints shaped your approach (time, team, platform, existing codebase)?
  - What made the problem interesting or difficult?
-->

[Describe the problem this project solved and the constraints you worked within — 100–150 words.]

## Solution Overview

<!--
  Target: 80–120 words
  - What is your solution at a high level?
  - How does it address the constraints above?
  - What is the key architectural idea?
-->

[Describe your solution at a high level — 80–120 words.]

## Technical Decision: [Add a descriptive title]

<!--
  Repeat this section 2–3 times. Target 100–150 words each.
  Structure: requirement → approach → rationale → tradeoff
  Example headings:
    "Using PCG instead of a runtime procedural system"
    "Separating graph authoring from runtime evaluation"
    "Blueprint-first API for designer accessibility"
  
  VISUAL: Consider adding an annotated architecture diagram or cropped PCG graph
  alongside this section. Use a code excerpt only when it demonstrates an idea
  that cannot be explained in prose. Captions: 10–40 words.
-->

[Explain the requirement, the approach you chose, your rationale, and the tradeoff — 100–150 words.]

## Technical Decision: [Add a descriptive title]

[Explain the requirement, the approach you chose, your rationale, and the tradeoff — 100–150 words.]

## Validation and Outcomes

<!--
  Target: 100–150 words
  - How did you validate the solution?
  - What observable or measurable results did you achieve?
  - Who uses this and what is their experience?
  - Avoid unsupported performance claims.
-->

[Describe how the tool was validated and what outcomes resulted — 100–150 words.]

## Reflection

<!--
  Target: 60–100 words
  - What worked well?
  - What would you do differently with more time or in hindsight?
  - What known limitations remain?
  Be honest. Reflective writing reads as professional maturity.
-->

[Add reflection on what worked, what you would change, and known limitations — 60–100 words.]
