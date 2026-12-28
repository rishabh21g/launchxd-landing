/** The crew. Each has its skill in the launchxd repo. */
export const AGENTS: { name: string; skill: string; job: string; soon?: boolean }[] = [
  { name: "Director", skill: "launchxd", job: "Directs and animates the film" },
  { name: "Inspire", skill: "launchxd-inspire", job: "Studies a post you love" },
  { name: "Studio", skill: "launchxd-studio", job: "Effects and kinetic type" },
  { name: "Talking head", skill: "launchxd-talking-head", job: "Cuts you speaking" },
  { name: "Colour", skill: "launchxd-color", job: "Grades the picture" },
  { name: "Sound", skill: "launchxd-sound", job: "Effects, music and mix" },
  { name: "Thumbnail", skill: "launchxd-thumbnail", job: "Designs the cover" },
  { name: "Scout", skill: "launchxd-assets", job: "Finds music, fonts and photos" },
  { name: "Posts", skill: "launchxd-posts", job: "Designs carousels and images", soon: true },
  { name: "Decode", skill: "launchxd-decode", job: "Says why a post works", soon: true },
  { name: "Web", skill: "launchxd-web", job: "Builds web pages in 3D", soon: true },
];
