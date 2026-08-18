# ADR-004: AvioBus 3D Asset Strategy

## Status

Accepted

## Date

2026-08-18

## Context

AvioBus requires an interactive A320 representation as a spatial interface
for aircraft knowledge.

The 3D model must not be treated as the authoritative source of aircraft
engineering information.

Third-party A320 models may be useful for prototyping, but their licensing,
polygon complexity, object hierarchy, and engineering accuracy vary.

## Decision

AvioBus will use a two-stage 3D asset strategy.

### Stage 1 — Prototype Asset

A lightweight, appropriately licensed third-party A320 model may be used to
validate:

- rendering
- camera interaction
- model loading
- spatial interaction
- system selection
- information overlays

The prototype asset must be properly attributed according to its license.

### Stage 2 — Production Asset

AvioBus should eventually use a purpose-built aircraft asset designed for
the platform's information architecture.

The production asset should prioritize:

- web performance
- clear object hierarchy
- spatial anchors
- system visualization
- replaceable materials
- scalable levels of detail
- appropriate licensing

## Format

GLB/glTF is the preferred delivery format.

## Optimization

The production pipeline should support:

- geometry optimization
- Draco or Meshopt compression
- KTX2 texture compression where appropriate
- lazy loading
- level of detail

## Knowledge Separation

The aircraft model is a visual/spatial representation.

Aircraft engineering knowledge must remain in the AvioBus knowledge layer.

A model object must never be considered authoritative merely because it exists
in the 3D asset.

## Spatial Mapping

AvioBus will introduce a spatial mapping layer that connects knowledge entities
to spatial anchors in the aircraft representation.

Example:

```text
Knowledge Entity
      ↓
ADIRS
      ↓
Spatial Mapping
      ↓
Avionics Bay / Cockpit
      ↓
3D representation
