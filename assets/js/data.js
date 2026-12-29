/**
 * WM Development: site data.
 *
 * MEDIA: every picture registered once by id (src = full WebP, thumb = 640px WebP,
 * lqip = tiny blurred preview shown while it loads). Unregistered ids draw the
 * building elevation placeholder, so a project with no photos still looks finished.
 * The pictures here are cropped from WM Development's Instagram grid and enlarged:
 * replace them with the original renders when the client sends them.
 *
 * PROJECTS: order here = order on the site. pin is an approximate [lat, lon] for the
 * schematic map. Only Hosrayel 1107 carries facts, and only the ones WM Development
 * has published (sea view apartments in Hosrayel, starting from $99,000).
 * The other three are buildings shown on their page with no name or place yet.
 */
window.WM_MEDIA = {
  "hosrayel-day": {"src": "assets/media/wm/hosrayel-day.webp", "thumb": "assets/media/wm/hosrayel-day-sm.webp", "lqip": "data:image/webp;base64,UklGRuIAAABXRUJQVlA4INYAAACQBQCdASoUABcAPu1ur1IppiQiqAgBMB2JYwCnFd2hgxOanOBI/wDDSfa0sgkUA2wu4Nj6AAD+6o+TEKJNwj7eYgY4OWsH6TdemSqT8bEeULFsUrq487rIGHCOhtC2bMx1a/E/kGjE/ze23gQ+NqS9oEx5Njya+1pXJXxmb62oZWvBU3d36j1dtKUur/wssaU3saJE7R8LyrzHhqcXHtwx1PDde/oIGsDdTjY8Jlfj9Sc+jq1IuLAmjtWBHcd4UeJQ855Reuu4MATjxySFLz3LzWl3gAAA", "width": 1280, "height": 1476, "alt": "Render of Hosrayel 1107 by day: a stone-clad building with wide terraces on a green slope", "focal": "center 40%"},
  "hosrayel-dusk": {"src": "assets/media/wm/hosrayel-dusk.webp", "thumb": "assets/media/wm/hosrayel-dusk-sm.webp", "lqip": "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAADQBACdASoUABEAPu1sqlEppaOiqAqpMB2JYwC90A0wbFjpT5En1ei86l2zvb8VgAD542E1wNM3ZaT1LWtYpAgGLJMzHOUlFxNdYCsEz42sTesZcX70cdosJKcps2QqK4vgg5ZoTRN6gdiO/+UAn8G5Si3HJ44wrV1V8Xw6PyVQAAAAAAA=", "width": 1280, "height": 1084, "alt": "Render of Hosrayel 1107 at dusk, terraces lit, seen from the road", "focal": "center 45%"},
  "hosrayel-night": {"src": "assets/media/wm/hosrayel-night.webp", "thumb": "assets/media/wm/hosrayel-night-sm.webp", "lqip": "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAADwAwCdASoUAAoAPu1iqU2ppaOiMAgBMB2JQBOmUABVGSjLMzWShqQAAP6jJFEPmnUesUbPs6mQECSoIvwoid57S22cuLBWQce36vidfdq7jgGhdaAef/LPjAliqgAA", "width": 1280, "height": 638, "alt": "Render of Hosrayel 1107 at night, seen through the trees"},
  "hosrayel-terraces": {"src": "assets/media/wm/hosrayel-terraces.webp", "thumb": "assets/media/wm/hosrayel-terraces-sm.webp", "lqip": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAACwAwCdASoUAA0APu1iqU2ppaOiMAgBMB2JYwCdACKhg57GD+hiAAD+6qkKzKDrsrMP1tQuM6dgrDLj+F2b5yfRpoYvpqQRmXseYE3TGrB+dk4rEtbQSt17W4tP3Bw4gcr53e+nICTIwdNWK1K930FX1bqkExnjWR+tR+hP80xGugAA", "width": 1280, "height": 853, "alt": "Close view of the terraces and stone facade of Hosrayel 1107"},
  "hosrayel-street": {"src": "assets/media/wm/hosrayel-street.webp", "thumb": "assets/media/wm/hosrayel-street-sm.webp", "lqip": "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAAAQBACdASoUAA4APu1iqU2ppaOiMAgBMB2JQBUe5YA114uVOMGLIYWagAD+Pc99cJNNWJjgi8hzJ4erAnUX1t+lkz+pgP1ZULPR33uGJQ/9rPQajlsOxR0IhKBljF1TJviiBS9oyJiJ5R520nKHll8cAAA=", "width": 1280, "height": 880, "alt": "Street level of Hosrayel 1107 at dusk: lit stone wall, trees and the parking entrance"},
  "modern-residence": {"src": "assets/media/wm/modern-residence.webp", "thumb": "assets/media/wm/modern-residence-sm.webp", "lqip": "data:image/webp;base64,UklGRtgAAABXRUJQVlA4IMwAAABQBQCdASoUABUAPu1oqVAppaOiqA1RMB2JaACsM5M+AA6OsxWp6qgYLVNc4PN8fLn9RYAAynd9EQFJNidFDiHLg6XeeIW8nK1ZDafLhWwQJnYkraznkteJkqbibdZdZ0jsxX3G4laEAlnb3FYVium5h+4dZzv3EoF5C2W9/MjAIGai2U7Yr8YF6HLVBctz1TiibIwscS68heaT203k8Jtq236vcX5a/eMitR8Lwf0OOhT5irsWd3IAUZFy7x/tIOfwd8+c2G6wAAH4AAA=", "width": 1280, "height": 1358, "alt": "A modern residential building with dark frames and warm lit floors at dusk", "focal": "center 45%"},
  "terracotta-residences": {"src": "assets/media/wm/terracotta-residences.webp", "thumb": "assets/media/wm/terracotta-residences-sm.webp", "lqip": "data:image/webp;base64,UklGRs4AAABXRUJQVlA4IMIAAAAwBQCdASoUABUAPu1ur1IppiQiqAgBMB2JZgCdOUFSIPkyMpAWciBNdl/cgAIYxP+GmAD+xOYB4vdC3kbTxaysU3gJ8M3FxrqsHbwydJx9fmbXhQeUmoCooIaghM7dHK9pvCX+5tQyZZwvMfp4USH8YEJ3a9srK/zKIMiAllty3pSoDAFWOM7rIUdjxQio6p5d7tZ0O1fGSFevbJYMZ8Mw/dLvh0HqL7BtTbAQEX9DqRxoiOae1mFBQ+lrnCh8mrwAAA==", "width": 1280, "height": 1365, "alt": "A row of low-rise residences with terracotta frames and planted roofs", "focal": "center 50%"},
  "built-homes": {"src": "assets/media/wm/built-homes.webp", "thumb": "assets/media/wm/built-homes-sm.webp", "lqip": "data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAADQBACdASoUABEAPu1ur1IppiQiqAgBMB2JZwDM0A920ZKQm22TMTrIEGY3KYaVgAD9avgqRcokXq/4oE9ZpQg7WgUBIjnbtCtxcGHm90wMnX9vjoI7l+sshI89OFBTUPXF+ivUQe830361mSVP9F6d0xcgAKqVnAVe9MMjoY5RbMVqBTSLLzLdYAAAAA==", "width": 1280, "height": 1118, "alt": "Aerial view of residential buildings on a hillside, one finished and one under construction"}
};

window.WM_PROJECTS = [
  {
    slug: "hosrayel-1107",
    pin: [34.1639, 35.6528],
    region: "Hosrayel",
    map: "https://www.google.com/maps/search/?api=1&query=Hosrayel+Jbeil+Lebanon",
    title: "Hosrayel 1107",
    location: "Hosrayel, Jbeil",
    type: "Sea view apartments",
    summary: "Sea view apartments in Hosrayel, starting from $99,000. A stone-clad building with wide terraces, stepped along a green slope.",
    description: "Your new home with a panoramic sea view. Hosrayel 1107 offers sea view apartments in Hosrayel, in the Jbeil district, starting from $99,000.",
    facts: [
      ["Starting price", "$99,000"],
      ["View", "Panoramic sea view"],
      ["Village", "Hosrayel, 220 m above the sea"],
      ["Distance", "44 km north of Beirut"]
    ],
    highlights: ["Stone facade and wide terraces with glass railings", "Planted slope and a lit stone wall on the road", "Price list and floor plans on request"],
    coverId: "hosrayel-day",
    galleryIds: ["hosrayel-day", "hosrayel-dusk", "hosrayel-terraces", "hosrayel-street", "hosrayel-night"],
    plan: true
  },
  {
    slug: "modern-residence",
    title: "Modern residence",
    location: "Location to be added",
    type: "Residential building",
    summary: "Dark frames around warm, glazed floors. Shown on WM Development's page; its name and details will be added here.",
    facts: [["Details", "To be added by WM Development"]],
    highlights: ["Dark frames and full-height glazing", "Deep covered terraces", "Ask us for the details"],
    coverId: "modern-residence",
    galleryIds: ["modern-residence"]
  },
  {
    slug: "terracotta-residences",
    title: "Terracotta residences",
    location: "Location to be added",
    type: "Residential building",
    summary: "A low-rise row with terracotta frames and planted roofs. Shown on WM Development's page; its name and details will be added here.",
    facts: [["Details", "To be added by WM Development"]],
    highlights: ["Terracotta frames and glass railings", "Planted roofs", "Ask us for the details"],
    coverId: "terracotta-residences",
    galleryIds: ["terracotta-residences"]
  },
  {
    slug: "hillside-homes",
    title: "Hillside homes",
    location: "Location to be added",
    type: "Residential buildings",
    summary: "Buildings on a hillside, one finished and one going up. Shown on WM Development's page; names and details will be added here.",
    facts: [["Details", "To be added by WM Development"]],
    highlights: ["One building finished, one under construction", "Solar panels on the roof", "Ask us for the details"],
    coverId: "built-homes",
    galleryIds: ["built-homes"]
  }
];

window.WM_CONTACT = {
  whatsapp: "96179417800",
  phones: [
    { name: "WM Development", display: "+961 79 417 800", wa: "96179417800", tel: "+96179417800" }
  ],
  offices: [
    { name: "Hosrayel 1107", place: "Hosrayel, Jbeil", map: "https://www.google.com/maps/search/?api=1&query=Hosrayel+Jbeil+Lebanon" }
  ],
  instagram: "w.m.development"
};
