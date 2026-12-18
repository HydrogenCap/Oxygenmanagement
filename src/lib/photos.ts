export type SitePhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectGallery = {
  before: SitePhoto;
  plans: SitePhoto;
  progress: SitePhoto;
  rooms: SitePhoto;
  communal: SitePhoto;
};

function photo(file: string, alt: string, width = 1200, height = 900): SitePhoto {
  return { src: `/images/filler/${file}.webp`, alt, width, height };
}

export const photos = {
  heroLiving: photo(
    "hero-living",
    "Open living room with a timber staircase and pale sofa",
    1920,
    1080,
  ),
  studioKitchen: photo("studio-kitchen", "Living room opening onto a small kitchen"),
  platformBedroom: photo("platform-bedroom", "Bedroom with a low platform bed and timber floor"),
  timberBathroom: photo("timber-bathroom", "Bathroom with a timber vanity and a glass shower"),
  windowKitchenette: photo(
    "window-kitchenette",
    "White kitchenette with a timber worktop and a window",
  ),
  brickStaircase: photo("brick-staircase", "Timber staircase beside a brick wall and a tall window"),
  linenBedroom: photo("linen-bedroom", "Bedroom with white linen and a timber floor"),
  doorwayBedroom: photo("doorway-bedroom", "Bedroom with a timber floor seen through a doorway"),
  atticBedroom: photo("attic-bedroom", "Attic bedroom with a brick wall and a round window"),
  finishedAttic: photo(
    "finished-attic",
    "Finished attic bedroom with a brick wall and a timber ceiling",
    1600,
    1000,
  ),
  stoneBathroom: photo("stone-bathroom", "Bathroom with a stone-tiled shower and a freestanding bath"),
  metroShower: photo("metro-shower", "White tiled shower with brass fittings"),
  stoneBasin: photo("stone-basin", "White basin against dark stone tiles"),
  smallKitchenette: photo("small-kitchenette", "Small kitchenette with white cabinets"),
  kitchenetteBath: photo("kitchenette-bath", "Kitchenette beside a white-tiled bathroom"),
  brickShelves: photo("brick-shelves", "Brick wall with timber shelves"),
  brickLiving: photo("brick-living", "Living room with exposed brick and tall windows", 1600, 1000),
  strippedChimney: photo(
    "stripped-chimney",
    "Stripped room with an exposed brick chimney and open ceiling joists",
    1600,
    1000,
  ),
  plasterShell: photo("plaster-shell", "Unfinished rooms with bare plaster and a hanging bulb"),
  emptyRoom: photo("empty-room", "Empty room with a white-painted wall and exposed wiring"),
  paintedDoorway: photo("painted-doorway", "Doorway in a room being painted"),
  stoneBeams: photo("stone-beams", "Unfinished room with stone walls and timber ceiling beams"),
  bathPipes: photo("bath-pipes", "Bathroom basin with the waste pipes still exposed"),
  floorPlan: photo("floor-plan", "Floor plan drawing on a timber table"),
  planTools: photo("plan-tools", "Floor plan with a drill, screws and a spirit level"),
  drawingTable: photo("drawing-table", "Architectural drawing laid on a timber table"),
  brickShell: photo("brick-shell", "Room under construction with exposed brick and an open doorway"),
  renoTools: photo("reno-tools", "Wall with new wiring during a renovation"),
  ladderRoom: photo("ladder-room", "Room being decorated, with a ladder and a timber floor"),
  brickStone: photo("brick-stone", "Close-up of red brick and pale stone"),
  brickRail: photo("brick-rail", "Brick wall beside a metal stair rail"),
} as const;

export const ivyCompare = {
  before: photos.strippedChimney,
  after: photos.finishedAttic,
} as const;
