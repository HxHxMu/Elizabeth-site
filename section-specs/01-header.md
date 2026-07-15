# 01 Header

## Purpose

Give visitors quick orientation without creating a menu-heavy site.

## Content

- Brand: Elizabeth Andrews / Gian Nihal
- Links: Free Meditation, Aura Reset, Events, FAQ
- CTA: Start Free Meditation

## Layout

Mobile:

- Height: 64-72px.
- Brand left.
- CTA right if it fits; otherwise show compact "Start" button.

Desktop:

- Max width: 1160px.
- Brand left.
- Links right.
- Primary CTA far right.

## Wix IDs / Classes

- Section class: `.ea-header`
- Primary CTA ID: `#primaryCTA`

## Behavior

- Links scroll to homepage anchors.
- Header may be sticky, but keep it quiet.
- Add anchor offset: `html { scroll-padding-top: 96px; }` and `section { scroll-margin-top: 96px; }`.
- On mobile, use 72px scroll offset.
- Header must use a solid warm background and high z-index so sections do not slide underneath it.
- Do not add social icons or a large logo.
