export const WHOLE_SERIES_PRICE = 128
export const STORY_PACK_PRICE = 8

// The fixed paid catalog for Seasons 1 and 2. The first episode is already free.
export const WHOLE_SERIES_SLUGS: ReadonlySet<string> = new Set([
  'qu-yuan-and-dragon-boat-festival',
  'mend-the-sheep-pen',
  'fox-borrows-the-tigers-might',
  'ma-liang-magic-brush-1',
  'ma-liang-magic-brush-2',
  'dragon-gets-its-eyes',
  'adding-feet-on-a-snake',
  'three-morning-four-night',
  'cowherd-and-weaver-girl-1',
  'cowherd-and-weaver-girl-2',
  'farmer-who-waited-for-the-rabbit',
  'hou-yi-shoots-nine-suns',
  'changer-flies-to-the-moon',
  'marriage-of-the-mouses-daughter',
  'stealing-a-bell-with-covered-ears',
  'bed-of-a-hundred-birds',
  'blind-men-and-the-elephant',
  'auntie-tiger',
  'legend-of-lady-meng-jiangnu',
  'ah-qiao-and-the-silkworms',
  'silkworm-goddess',
  'nuwa-creates-people',
  'nuwa-mends-the-sky',
])

export const WHOLE_SERIES_EPISODE_COUNT = WHOLE_SERIES_SLUGS.size + 1
