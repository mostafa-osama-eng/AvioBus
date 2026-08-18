# ADR-003: AvioBus 3D Experience Architecture

## Status

Accepted

## Date

2026-08-18

## Context

AvioBus is intended to become an interactive aircraft information platform.
The A320 experience should not be a decorative 3D visualization. The aircraft
should act as a spatial interface to aircraft systems, components, and
relationships.

The application therefore needs a separation between:

1. User interface
2. 3D rendering and interaction
3. Aircraft knowledge

## Decision

AvioBus will use a layered architecture:

```text
Experience Layer
        │
        ▼
3D Experience Layer
        │
        ▼
Knowledge Layer
