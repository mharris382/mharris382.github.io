---
# ============================================================
# STUDY TEMPLATE
# Copy this file into src/content/studies/<your-slug>.md
# Target: approximately 450–700 words (standard study)
#         approximately 200–350 words (small experiment)
# ============================================================

title: "Descriptive Title of the Technique or Investigation"
# 4–10 words. Name the technique or what was investigated.
# Example: "Spline-Driven Corner Approximation with PCG Grammar"

summary: "One-sentence summary explaining what was investigated and what was produced or demonstrated — 25–40 words."
# This appears in study cards and meta descriptions.
# Be specific: state the technique AND what you produced or found.

studyType: "technical-study"
# REQUIRED. One of:
#   technical-study  — systematic investigation of a technique or system
#   recreation       — reimplementing a known result to understand it
#   experiment       — testing an idea with uncertain outcome
#   prototype        — small working implementation of a concept

focusAreas:
  - PCG
  - Procedural Generation
# Topic labels. Appear as card metadata and in the study facts.
# Use 1–4 concise terms (not full sentences).

tools:
  - Unreal Engine 5.4
  - PCG Framework
# Include tool versions when known. These appear in the facts panel.

dates: "Month Year"
# Period during which the study was conducted.
# Examples: "Early 2025", "October 2025", "2024–2025"

startingPoint: "Describe the supplied project, assets, tutorial, or reference you started from."
# REQUIRED when any existing material was used.
# Be specific about what already existed. Credit the original creators.
# Example: "Epic's City Sample sample project (assets, map, and original generation systems)."
# Remove this field if you built entirely from scratch.

thumbnail: "/media/your-slug/thumbnail.jpg"
# Remove this line to show a placeholder until you add the image.
# Recommended: 800×600 px or 4:3 aspect ratio.

thumbnailAlt: "Brief description of the thumbnail image for screen readers."

hero: "/media/your-slug/hero.jpg"
# One strong representative image showing your contribution.
# Recommended: 1600×900 px or 16:9 aspect ratio. Remove to use a placeholder.
# TIP: Lead with a result — show the actual subject of the study, not setup screens.

heroAlt: "Brief description of the hero image for screen readers."

# Optional: replace hero image with a short demonstration video.
# heroVideo: "/media/your-slug/demo.mp4"
# heroVideoPoster: "/media/your-slug/poster.jpg"
# Videos must have controls, a poster, no autoplay with sound.
# Keep clips short (under 60 seconds). Provide a text explanation too.

references:
  - label: "Original project or tutorial title — Author / Organization"
    url: "https://example.com"
    attribution: "Brief credit note, e.g. 'Assets and original generation systems are the property of Epic Games.'"
  # Add one entry per significant source: original project, assets, tutorials, papers.
  # url and attribution are both optional — a reference without a URL still credits the source.
  # Example for a tutorial without a URL:
  # - label: "Procedural Building Generation Tutorial — Instructor Name"
  #   attribution: "Example assets used under course license."

links:
  artstation: null
  # Set to URL string when your ArtStation post is live, e.g. "https://www.artstation.com/artwork/abc123"
  source: null
  # Set to URL if source is public, e.g. "https://github.com/mharris382/..."
  demo: null
  # Set to URL for a live demo or video, e.g. "https://youtu.be/..."

featured: false
# Set to true to show this study in the homepage Studies & Experiments section.
# Up to 3 featured studies appear there, in order of the `order` field.

order: 10
# Lower numbers appear first in listings and in homepage selection.
# Suggested: 1–5 for the most prominent studies, 10+ for others.

draft: false
# Set to true while writing. Draft studies are excluded from all routes,
# listings, and sitemap entries. Remove or set to false to publish.
---

<!--
  WRITING GUIDE — keep this comment in your copy until the study is complete,
  then delete it.

  STRUCTURE
  Use the sections below as a starting point. For a small experiment (200–350
  words), you may combine "Question and Scope" with "Starting Point" and
  collapse "Limitations" into "Findings". Omit sections that do not apply.
  Do not leave empty headings in the published version.

  VISUAL GUIDANCE
  - Lead with a result that shows the actual subject of the study.
  - Use a cropped, annotated graph or diagram to explain one decision.
  - Use a comparison to show how a parameter or rule changes the output.
  - Credit supplied assets visually; distinguish their appearance from your work.
  - Avoid: unreadable full graphs, repeated beauty shots, unrelated decoration.
  - Videos: controls required, poster required, no autoplay with sound.
  - Every essential explanation must also be available as text.
  - Captions should say what to notice, not just what is shown.

  WORD COUNTS (excluding captions and metadata)
  Standard study:  ~450–700 words total
  Small experiment: ~200–350 words total
-->

## Question and Scope

<!-- 50–80 words. What did you want to understand or demonstrate? Why this exercise? What was outside its scope? -->

[What did you want to understand or demonstrate? Why was this exercise worth doing? Name one or two things that were deliberately out of scope.]

## Starting Point and My Contribution

<!-- 60–90 words. What existed already? What did you personally implement, adapt, or change? Credit the original creators. -->

[Describe what already existed (project, assets, tutorial, or reference system) and what you personally built, implemented, or changed. Be specific. Credit original creators clearly. Use the first person for your own work: "I implemented..." not "the system was modified to...".]

<!-- VISUAL: Add one strong representative image here showing your contribution, not just the starting-point material. -->

![Image description](/media/your-slug/your-image.jpg)
*Caption: 15–30 words describing what is visible and what to notice.*

## Approach

<!-- 120–180 words. Explain the key steps and one important implementation decision. Explain the rationale and relevant tradeoff. -->

[Describe the main steps of your investigation. Identify one implementation decision — explain the requirement, the approach you chose, and the tradeoff.]

<!-- Optional: add an annotated diagram or comparison showing a specific decision. -->

## Findings

<!-- 90–130 words. What happened? What worked, failed, or differed from expectations? -->

[Describe what you observed. What worked as expected? What did not? What evidence supports your observations? Distinguish what you demonstrated from what you assumed.]

<!-- Optional: add a comparison or interaction demonstration here. -->

## Limitations and Next Experiment

<!-- 50–80 words. What remains unresolved? What would you test or change next, and why? -->

[What is unresolved? What would you test or change in a follow-up, and why?]

## Application to Other Work

<!-- Optional. 30–60 words. Where was the learning applied? Label potential future applications honestly. -->

[Optional: describe where you applied what you learned, or where you plan to. If this is speculative, say so.]
