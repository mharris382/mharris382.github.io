---
# ============================================================
# SCAFFOLD — City Sample: A PCG Workflow Study
# Status: Incomplete. Complete all [Add ...] placeholders,
# or set draft: true before publishing to GitHub Pages.
# ============================================================

title: "City Sample: A PCG Workflow Study"

summary: "Personal study recreating techniques from Epic’s City Sample using Unreal Engine PCG and data assets."

studyType: "technical-study"
# Options: technical-study | recreation | experiment | prototype

focusAreas:
  - PCG
  - Procedural Generation
  # Add or remove areas as appropriate

tools:
  - Unreal Engine
  - PCG Framework
  # Add engine version and any other tools when known, e.g. "Unreal Engine 5.4"

dates: "[Add period, e.g. Early 2025 or Month Year]"

startingPoint: "Epic Games' City Sample project (supplied assets, map, and original generation systems)."
# Describe what already existed before your work.
# Do NOT imply you created City Sample or its original generation approach.

thumbnail: "/media/city-sample-pcg/thumbnail.jpg"
# Remove this line to show a placeholder until you add the image.

thumbnailAlt: "Buildings and sidewalk generated using my techniques"

hero: "/media/city-sample-pcg/hero.jpg"
# Remove to use a placeholder. Add heroVideo/heroVideoPoster for a demo clip.

heroAlt: "Buildings are generated using tagged cubes and PCG Grammer Cross Section"

# heroVideo: "/media/city-sample-pcg/demo.mp4"
# heroVideoPoster: "/media/city-sample-pcg/poster.jpg"

references:
  - label: "City Sample — Epic Games"
    url: "https://www.unrealengine.com/marketplace/en-US/product/city-sample"
    attribution: "City Sample assets, map, and original generation systems are the property of Epic Games."
  # Add additional references: tutorials, papers, or other sources you consulted.
  # Example:
  # - label: "PCG Framework Documentation — Unreal Engine"
  #   url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/procedural-content-generation-overview"

links:
  artstation: "https://www.artstation.com/artwork/EzeYq2"
  # source: null
  # demo: null

featured: true
# Controls whether this study appears in the homepage Studies & Experiments section.

order: 1
# Lower numbers appear first. This study is the only one, so 1 is fine.

draft: false
# IMPORTANT: This is an incomplete scaffold. Set draft: true to hide it from
# production builds, or complete all [Add ...] placeholders before publishing.
---


## Question and Scope

<!-- 50–80 words. What did you want to understand or demonstrate? Why this exercise? What was outside its scope? -->

This was an independent study focused on understanding and replicating AAA procedural environment techniques. I chose the City Sample Project because the buildings are similar in appearance but have minor differences. Reverse engineering the pipeline helped me understand and experiment with PCG Grammar and how it can be used to quickly make a large realistic city.

## Starting Point and My Contribution

<!-- 60–90 words. What existed already? What did you personally implement, adapt, or change? Credit original creators. -->

This study used Epic Games' City Sample as a starting point. City Sample is a publicly available Unreal Engine sample project; its supplied assets, map, and original generation systems are the property of Epic Games and are not presented as my own work.

![PCG Grammar stages generating city sample buildings](/media/city-sample-pcg/building-gen.gif)
*Visualization of the PCG Grammar Stages used to generate the city sample buildings*

I rebuilt the building generation system using a subdivision approach (2–4 recursive splits) which was able to reproduce the majority of sample buildings with minimal rules. A Data Asset defines the PCG grammars and a Data Table is used to define modules for that grammar. The city buildings are generated using tagged cubes and PCG Grammar Cross Section.

![Creating corners at any angle using mesh instancing](/media/city-sample-pcg/corner-mesh-instancing.jpg)

I also reverse-engineered two sidewalk corner techniques used in the sample:
- A right-triangle mesh pair scaled using trigonometry to fit any corner angle.
- A binary-angle corner system (90° → 2°) capable of approximating curved corners within 1° error.

<!-- [Describe what you personally implemented, adapted, or built on top of the supplied project — 40–60 words. Be specific about which parts are your contribution.] -->

<!--

## Approach

 120–180 words. Key steps and one important implementation decision. Explain the rationale and relevant tradeoff. 

[Describe the main steps of your investigation and one implementation decision — 120–180 words. Explain why you made that choice and what the tradeoff was.]
-->
<!-- 
## Findings

90–130 words. What happened? What worked, failed, or differed from expectations? 

[Describe what you observed — 90–130 words. Distinguish what you demonstrated from what you assumed. Note anything that did not work as expected.]
-->
<!-- 
## Limitations and Next Experiment

50–80 words. What remains unresolved? What would you test or change next?

[Add what remains unresolved and what you would investigate next — 50–80 words.]

  -->

## References and Resources

- [City Sample — ArtStation presentation](https://www.artstation.com/artwork/EzeYq2)
- City Sample assets and original project: Epic Games ([Marketplace](https://www.unrealengine.com/marketplace/en-US/product/city-sample))
<!-- Add any other tutorials, papers, or asset credits here. -->
