// The compound-word dictionary: every pair [first, second] joins into one real
// English compound word (SUN + FLOWER = SUNFLOWER). Order matters: the first
// part comes first in the word. Written by hand for this game; no list was copied.
export const COMPOUNDS = [
  ['SUN', 'FLOWER'], ['SUN', 'SHINE'], ['SUN', 'SET'], ['SUN', 'RISE'],
  ['SUN', 'BEAM'], ['SUN', 'LIGHT'], ['SUN', 'GLASSES'], ['SUN', 'DIAL'],
  ['SUN', 'ROOF'], ['SUN', 'BURN'], ['SUN', 'STORM'],
  ['MOON', 'LIGHT'], ['MOON', 'SHINE'], ['MOON', 'BEAM'], ['MOON', 'CAKE'],
  ['MOON', 'WALK'], ['MOON', 'STONE'],
  ['STAR', 'FISH'], ['STAR', 'LIGHT'], ['STAR', 'SHIP'], ['STAR', 'DUST'],
  ['STAR', 'BOARD'], ['STAR', 'GAZER'],
  ['FIRE', 'FLY'], ['FIRE', 'WORK'], ['FIRE', 'PLACE'], ['FIRE', 'MAN'],
  ['FIRE', 'BALL'], ['FIRE', 'WOOD'], ['FIRE', 'TRUCK'], ['FIRE', 'PROOF'],
  ['FIRE', 'SIDE'],
  ['WATER', 'FALL'], ['WATER', 'MELON'], ['WATER', 'PROOF'], ['WATER', 'MARK'],
  ['WATER', 'FRONT'], ['WATER', 'SKI'], ['WATER', 'SLIDE'], ['WATER', 'COLOR'],
  ['RAIN', 'BOW'], ['RAIN', 'COAT'], ['RAIN', 'DROP'], ['RAIN', 'STORM'],
  ['RAIN', 'FALL'],
  ['SNOW', 'MAN'], ['SNOW', 'FLAKE'], ['SNOW', 'BALL'], ['SNOW', 'STORM'],
  ['SNOW', 'SHOE'], ['SNOW', 'DROP'],
  ['SEA', 'SHORE'], ['SEA', 'SIDE'], ['SEA', 'FOOD'], ['SEA', 'GULL'],
  ['SEA', 'HORSE'], ['SEA', 'SHELL'], ['SEA', 'WEED'], ['SEA', 'PORT'],
  ['SEA', 'SICK'],
  ['DAY', 'DREAM'], ['DAY', 'LIGHT'], ['DAY', 'TIME'], ['DAY', 'BREAK'],
  ['DAY', 'CARE'],
  ['NIGHT', 'MARE'], ['NIGHT', 'FALL'], ['NIGHT', 'LIGHT'], ['NIGHT', 'TIME'],
  ['NIGHT', 'STAND'], ['NIGHT', 'LIFE'],
  ['BOOK', 'MARK'], ['BOOK', 'WORM'], ['BOOK', 'SHOP'], ['BOOK', 'CASE'],
  ['BOOK', 'SHELF'], ['BOOK', 'STORE'],
  ['KEY', 'BOARD'], ['KEY', 'CHAIN'], ['KEY', 'HOLE'], ['KEY', 'WORD'],
  ['KEY', 'NOTE'], ['KEY', 'STONE'],
  ['FOOT', 'BALL'], ['FOOT', 'PRINT'], ['FOOT', 'STEP'], ['FOOT', 'PATH'],
  ['FOOT', 'HOLD'], ['FOOT', 'NOTE'], ['FOOT', 'STOOL'],
  ['TOOTH', 'BRUSH'], ['TOOTH', 'PASTE'], ['TOOTH', 'ACHE'], ['TOOTH', 'PICK'],
  ['HAIR', 'CUT'], ['HAIR', 'BRUSH'], ['HAIR', 'PIN'], ['HAIR', 'LINE'],
  ['HAIR', 'SPRAY'],
  ['HAND', 'SHAKE'], ['HAND', 'CUFF'], ['HAND', 'MADE'], ['HAND', 'WORK'],
  ['HAND', 'BAG'], ['HAND', 'BALL'], ['HAND', 'STAND'],
  ['BACK', 'PACK'], ['BACK', 'BONE'], ['BACK', 'YARD'], ['BACK', 'STAGE'],
  ['BACK', 'DROP'], ['BACK', 'LOG'], ['BACK', 'GROUND'],
  ['BLACK', 'BERRY'], ['BLACK', 'BIRD'], ['BLACK', 'BOARD'], ['BLACK', 'SMITH'],
  ['BLACK', 'OUT'],
  ['BUTTER', 'FLY'], ['BUTTER', 'CUP'], ['BUTTER', 'MILK'], ['BUTTER', 'NUT'],
  ['WIND', 'MILL'], ['WIND', 'SHIELD'], ['WIND', 'PIPE'], ['WIND', 'FALL'],
  ['WIND', 'SURF'], ['WIND', 'STORM'],
  ['THUNDER', 'STORM'], ['THUNDER', 'BOLT'], ['THUNDER', 'CLAP'],
  ['THUNDER', 'HEAD'],
  ['LIGHT', 'HOUSE'], ['LIGHT', 'NING'], ['LIGHT', 'YEAR'], ['LIGHT', 'WEIGHT'],
  ['LIGHT', 'BULB'], ['LIGHT', 'ROOM'],
  ['DOOR', 'BELL'], ['DOOR', 'KNOB'], ['DOOR', 'STEP'], ['DOOR', 'WAY'],
  ['DOOR', 'MAT'],
  ['BED', 'ROOM'], ['BED', 'TIME'], ['BED', 'SPREAD'], ['BED', 'SIDE'],
  ['BATH', 'ROOM'], ['BATH', 'TUB'], ['BATH', 'ROBE'],
  ['CUP', 'CAKE'], ['CUP', 'BOARD'], ['PAN', 'CAKE'],
  ['ICE', 'CREAM'], ['ICE', 'BERG'], ['ICE', 'BOX'], ['ICE', 'MAN'],
  ['BIRTH', 'DAY'], ['BIRTH', 'PLACE'], ['BIRTH', 'RIGHT'], ['BIRTH', 'MARK'],
  ['EARTH', 'QUAKE'], ['EARTH', 'WORM'], ['EARTH', 'WORK'],
  ['COW', 'BOY'], ['COW', 'GIRL'], ['COW', 'BELL'], ['COW', 'HIDE'],
  ['DOG', 'HOUSE'], ['DOG', 'WOOD'],
  ['CAT', 'FISH'], ['CAT', 'NAP'], ['CAT', 'WALK'], ['CAT', 'TAIL'],
  ['HORSE', 'SHOE'], ['HORSE', 'FLY'], ['HORSE', 'BACK'], ['HORSE', 'MAN'],
  ['HORSE', 'POWER'], ['HORSE', 'PLAY'], ['HORSE', 'RADISH'],
  ['HONEY', 'MOON'], ['HONEY', 'BEE'], ['HONEY', 'COMB'], ['HONEY', 'DEW'],
  ['HONEY', 'POT'],
  ['SAND', 'BOX'], ['SAND', 'MAN'], ['SAND', 'CASTLE'], ['SAND', 'PAPER'],
  ['SAND', 'STORM'],
  ['GRAND', 'MOTHER'], ['GRAND', 'FATHER'], ['GRAND', 'CHILD'], ['GRAND', 'STAND'],
  ['GRAND', 'SON'], ['GRAND', 'DAUGHTER'],
  ['SOME', 'THING'], ['SOME', 'ONE'], ['SOME', 'BODY'], ['SOME', 'WHERE'],
  ['SOME', 'HOW'], ['SOME', 'TIME'],
  ['ANY', 'THING'], ['ANY', 'ONE'], ['ANY', 'BODY'], ['ANY', 'WHERE'],
  ['ANY', 'HOW'], ['ANY', 'TIME'],
  ['NO', 'THING'], ['NO', 'BODY'], ['NO', 'WHERE'], ['NO', 'HOW'],
  ['EVERY', 'THING'], ['EVERY', 'ONE'], ['EVERY', 'BODY'], ['EVERY', 'WHERE'],
  ['EVERY', 'DAY'],
  ['AIR', 'PLANE'], ['AIR', 'PORT'], ['AIR', 'LINE'], ['AIR', 'CRAFT'],
  ['AIR', 'FIELD'],
  ['SPACE', 'SHIP'], ['SPACE', 'CRAFT'], ['SPACE', 'MAN'], ['SPACE', 'SUIT'],
  ['SPACE', 'PORT'],
  ['SKY', 'LIGHT'], ['SKY', 'LINE'], ['SKY', 'SCRAPER'], ['SKY', 'WALK'],
  ['SKY', 'ROCKET'],
  ['LAND', 'MARK'], ['LAND', 'SCAPE'], ['LAND', 'SLIDE'], ['LAND', 'LORD'],
  ['LAND', 'MINE'],
  ['HOME', 'WORK'], ['HOME', 'MADE'], ['HOME', 'LAND'], ['HOME', 'SICK'],
  ['HOME', 'TOWN'],
  ['WORK', 'SHOP'], ['WORK', 'OUT'], ['WORK', 'HORSE'], ['WORK', 'MAN'],
  ['WORK', 'LOAD'], ['WORK', 'PLACE'],
  ['PLAY', 'GROUND'], ['PLAY', 'MATE'], ['PLAY', 'TIME'], ['PLAY', 'HOUSE'],
  ['PLAY', 'ROOM'], ['PLAY', 'THING'],
  ['SCHOOL', 'HOUSE'], ['SCHOOL', 'YARD'], ['SCHOOL', 'ROOM'],
  ['SCHOOL', 'BOOK'], ['SCHOOL', 'MATE'],
  ['HEAD', 'LINE'], ['HEAD', 'PHONE'], ['HEAD', 'ACHE'], ['HEAD', 'BAND'],
  ['HEAD', 'LIGHT'], ['HEAD', 'MASTER'],
  ['HEART', 'BEAT'], ['HEART', 'ACHE'], ['HEART', 'BREAK'],
  ['LIFE', 'TIME'], ['LIFE', 'BOAT'], ['LIFE', 'GUARD'], ['LIFE', 'STYLE'],
  ['LIFE', 'LINE'],
  ['TIME', 'LINE'], ['TIME', 'TABLE'], ['TIME', 'OUT'], ['TIME', 'WORK'],
  ['WEEK', 'END'], ['WEEK', 'DAY'],
  ['CROSS', 'BOW'], ['CROSS', 'WORD'], ['CROSS', 'ROAD'], ['CROSS', 'TALK'],
  ['CROSS', 'FIRE'],
  ['SWEET', 'HEART'], ['SWEET', 'PEA'], ['SWEET', 'CORN'],
  ['CORN', 'FLAKE'], ['CORN', 'BREAD'], ['CORN', 'FIELD'], ['CORN', 'DOG'],
  ['POP', 'CORN'], ['POP', 'GUN'],
  ['CHEESE', 'CAKE'], ['CHEESE', 'BURGER'], ['CHEESE', 'CLOTH'],
  ['CAKE', 'WALK'],
];

/** Every distinct part that appears in the dictionary, in first-seen order. */
export const PARTS = [...new Set(COMPOUNDS.flat())];

/** The compound word for a pair, or null when the pair joins into nothing real. */
export function compoundOf(first, second) {
  for (const [a, b] of COMPOUNDS) {
    if (a === first && b === second) return first + second;
  }
  return null;
}

/** Every valid ordered pair among the rack's parts, as [indexA, indexB, word]. */
export function validPairs(rack) {
  const found = [];
  for (let i = 0; i < rack.length; i += 1) {
    for (let j = 0; j < rack.length; j += 1) {
      if (i === j) continue;
      const word = compoundOf(rack[i], rack[j]);
      if (word !== null) found.push([i, j, word]);
    }
  }
  return found;
}
