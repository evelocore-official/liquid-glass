// All liquid glass defaults. Numbers are in px, except fringe.
export const glassConfig = {
  // GlassBox
  box: {
    blur: 1, // middle blur
    radius: 36, // corner radius
    depth: 28, // width of the bending edge
    strength: 40, // how hard the edge bends
  },
  // every glass element
  glass: {
    border: 0.2, // bright rim thickness
    // for sidebar, toolbar, dock, buttons and other controls
    depth: 22,
    strength: 28,
    edgeBlur: 2, // blur of the whole glass, including the edge
    fringe: 0.08, // colour split, 0 to 0.25
  },
};
