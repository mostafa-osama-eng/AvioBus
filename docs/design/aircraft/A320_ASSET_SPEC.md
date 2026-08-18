# AvioBus A320 Asset Specification

## Purpose

Create the primary 3D aircraft representation for the AvioBus
interactive aviation knowledge platform.

The aircraft is not decorative only.

It will function as an interactive navigation layer for
aircraft systems and educational content.

---

## Aircraft

- Aircraft family: Airbus A320
- Preferred variant: A320-200
- Configuration: Typical passenger aircraft
- Representation: Neutral technical aircraft
- Livery: No airline branding
- Primary use: WebGL / Three.js
- Secondary use: Blender editing and asset production

---

## Visual priorities

1. Overall aircraft proportions
2. Fuselage shape
3. Wing geometry
4. Tail geometry
5. Engine geometry
6. Cockpit geometry
7. Landing gear
8. Control surfaces
9. Doors and major external features
10. Surface details

Geometry accuracy is more important than texture detail.

---

## Required major components

The model should ideally expose or allow separation of:

- Fuselage
- Nose
- Cockpit
- Left wing
- Right wing
- Left engine
- Right engine
- Vertical stabilizer
- Horizontal stabilizers
- Landing gear
- Main doors
- Emergency exits
- Control surfaces

---

## AvioBus interaction zones

The following logical zones must be supported:

- Cockpit
- Avionics Bay
- Forward Fuselage
- Center Fuselage
- Aft Fuselage
- Left Wing
- Right Wing
- Left Engine
- Right Engine
- Tail

The visual mesh does not have to match these zones one-to-one.

Interaction metadata may be maintained separately.

---

## Material direction

Neutral engineering appearance.

Preferred:

- matte white / light aircraft body
- dark cockpit glazing
- neutral metallic engine components
- restrained technical materials
- no airline branding

The aircraft should work with dynamic lighting.

---

## 3D requirements

Master asset:

- high geometric detail
- clean topology where practical
- physically plausible materials
- usable UVs
- separate logical components where possible

Web asset:

- optimized geometry
- compressed textures
- GLB
- suitable for Three.js
- responsive on desktop
- graceful degradation on lower-end devices

---

## Interaction requirements

The aircraft must eventually support:

- hover highlighting
- selected-zone highlighting
- camera focus
- zone labels
- knowledge-module connection
- system visualization overlays

---

## Important constraint

The AI-generated model is a starting point.

It must not be treated as engineering-certified geometry.

AvioBus educational content must not claim that AI-generated
geometry represents exact maintenance or engineering data.

---

## Generation strategy

Use multiple consistent aircraft views.

Preferred reference views:

1. Front
2. Rear
3. Left side
4. Right side
5. Top
6. Bottom
7. Front-left perspective
8. Rear-right perspective

All references should depict the same aircraft configuration.
