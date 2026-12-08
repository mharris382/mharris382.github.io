---
title: "Procedural Rainbow Tower Experiment"
summary: "A PCG experiment for a planned dream city in ONEiRA, exploring spline-driven tower shapes, spiral window placement, and pulsing rainbow edges inspired by City Sample architecture and gaming LEDs."
studyType: "experiment"
focusAreas:
  - PCG
  - Procedural Architecture
  - Materials
tools:
  - Unreal Engine
  - PCG Framework
  - Material Editor
startingPoint: "Inspired by a spiral tower in Epic Games' City Sample and rainbow LED gaming accessories; window assets are from City Sample."
thumbnail: "/media/procedural-rainbow-tower/hero.png"
thumbnailAlt: "Three window-covered towers with spiral, bent, and upright forms and glowing rainbow edges."
hero: "/media/procedural-rainbow-tower/hero.png"
heroAlt: "Procedural towers with contrasting bends and twists, illuminated windows, and rainbow edges against a purple sky."
references:
  - label: "City Sample — Epic Games"
    attribution: "Source of the window assets and inspiration for the spiral tower form."
links:
  artstation: 'https://www.artstation.com/artwork/ZlQn0w'
  source: null
  demo: null
featured: false
order: 11
draft: false
---

## Question and Scope

I created this small experimental PCG generator for a planned dream city level in ONEiRA. A spiral tower in Epic's City Sample suggested a shape I could explore procedurally, while rainbow LED gaming accessories inspired its illuminated edges. The experiment focused on producing varied tower silhouettes, including deliberately unrealistic bends, and combining those forms with a pulsing material.

## Starting Point and My Contribution

The towers use window assets from Epic Games' City Sample. My work explored the tower generator and rainbow-edge material shown in the breakdowns below. The study combines spline-based shape control, procedural window placement, and material logic for offsetting the pulse timing at each corner.


<style>
.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  max-width: 100%;
  margin: 20px auto;
}

.image-grid img {
  width: 100%;
  height: auto;
  display: block;
}
</style>

<div class="image-grid">

  <a href="/media/image-1.png">
    <img src="/media/procedural-rainbow-tower/spiral-tower.png" alt="Description of image 1">
  </a>

  <a href="/media/image-2.png">
    <img src="/media/procedural-rainbow-tower/tall-and-spiral-buildings.gif" alt="Description of image 2">
  </a>

</div>

<!-->
![A twisting tower with brightly lit windows and glowing spiral edges.](/media/procedural-rainbow-tower/spiral-tower.png)
*The spiral tower combines repeated window assets with illuminated edges that emphasize its twisting silhouette.*
-->
![Tall and short tower variations with different silhouettes and rainbow edge lighting.](/media/procedural-rainbow-tower/tall-and-spiral-buildings.gif)
*Additional variations show contrasting tower proportions and twists using the same visual language.*

## Approach

The PCG graph samples a spline and identifies sharp corners, separating the paths used for windows from those used for the pulsing edges. Window paths are subdivided using grammar, and a vertical stack calculates spin based on progress up the tower. Separate graph sections handle the roof and rainbow edges.

Offsetting the spline from the actor pivot provides another way to change the generated form. The comparison below shows how this relationship affects the silhouette, allowing the experiment to move beyond a conventional upright tower.

![Two tower forms with visible spline controls and different offsets from the actor pivot.](/media/procedural-rainbow-tower/spline-offset-comparison.png)
*Changing the spline's offset from the actor pivot produces different tower shapes, including a pronounced sideways bend.*

<details>
<summary>PCG graph breakdown</summary>

[![Annotated PCG graph showing spline sampling, sharp-corner detection, window generation, roof generation, and rainbow edges.](/media/procedural-rainbow-tower/pcg-graph.png)](/media/procedural-rainbow-tower/pcg-graph.png)

*Open the image at full size to inspect the grouped stages of the tower generator.*

</details>

The edge material uses per-instance custom data calculated in PCG. A normalized corner index offsets pulse timing, while a normalized position along the path locates the pulse vertically. A material function calculates the pulse, and hue-shift logic supplies the rainbow coloring.

<details>
<summary>Rainbow material and pulse function breakdowns</summary>

[![Material graph using per-instance custom data to offset corner pulse timing and drive rainbow emissive coloring.](/media/procedural-rainbow-tower/rainbow-edge-material.png)](/media/procedural-rainbow-tower/rainbow-edge-material.png)

*The material combines corner timing offsets, path position, pulse calculations, and hue shifting.*

[![Pulse material function with time, frequency, width, and height inputs feeding a shaped pulse output.](/media/procedural-rainbow-tower/pulse-function.png)](/media/procedural-rainbow-tower/pulse-function.png)

*The pulse function provides the timing and shape used to illuminate each corner path.*

</details>

## Findings

The generated examples show that the approach supports both spiral towers and more exaggerated, dreamlike bends. Adjusting the spline relative to the pivot creates visibly different shapes, while repeated windows and rainbow edges maintain a consistent appearance across the variations. This remains a small visual experiment for a planned level; the supplied material does not establish city-scale performance or a completed level integration.

<!-- Source: Procedural Rainbow Tower Experiment.docx.
No date, engine version, public resource URLs, performance measurements, or
follow-up plan were supplied. Add a Limitations and Next Experiment section
when there are specific observations or a confirmed next step to describe.
All seven embedded images were retained without modification. -->