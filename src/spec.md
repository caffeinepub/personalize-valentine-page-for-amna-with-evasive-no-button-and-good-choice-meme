# Specification

## Summary
**Goal:** Personalize a simple, romantic Valentine prompt page for Amna with an evasive “No” button and a “Good choice ❤️” meme shown after clicking “Yes”.

**Planned changes:**
- Update all user-facing copy to address “Amna” and ensure the page’s only purpose is asking: “Amna, will you be my Valentine?” with only “Yes” and “No” options.
- Implement an unclickable “No” button that moves away on hover (desktop) and touch-start (iPad/mobile), while keeping “Yes” stationary and easy to tap.
- On “Yes” click, replace the prompt with a success view displaying a meme image that contains the text “Good choice ❤️” within the image.
- Apply/maintain a simple romantic pink-and-white theme and ensure all interactions work in the existing React single-page app (no backend calls).

**User-visible outcome:** The page asks “Amna, will you be my Valentine?” with “Yes” and an evasive “No”; tapping “Yes” shows a “Good choice ❤️” meme on a romantic-themed success screen that works in Chrome on iPad.
