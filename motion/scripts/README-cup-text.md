# Fixing the KOUB cup lettering in AI videos

AI video models misdraw the cup's «لكل كوب حكاية» (the outlined «كوب» most of all).
These two scripts replace it with the real artwork from the sleeve design
(`KOUB-Sleeve-Stamps-FULL-flat.pdf`, right half, rendered at 600 dpi).

1. `cup-text-track.py` follows the KOUB wordmark frame by frame (angle, scale, position)
   with rotated template matching, starting from a frame where the cup stands still.
2. `cup-text-refine.py` re-tracks the moving frames finely (1° steps); the render smooths the pose over time.
3. `cup-text-render.py` removes the old letters (inpainting, no patch boxes), draws the
   design letters and wordmark at the tracked pose, and keeps the glove and coffee on top.

Paths and frame boxes inside are set for `docs/marketing/koub-spill-final-1080.mp4`;
adjust them for another video.
