
/* Return the initial sourceloc to display. */
export function sourceloc_start() : string
{
    return 'I:200:1:203:0';  // 'misc.zil', lines 200-202
}

// Presentation order. Filenames must match game-info!
export const sourcefile_presentation_list: string[] = [
    'sorcerer.zil',
    'belboz.zil',
    'guild.zil',
    'fort.zil',
    'park.zil',
    'maze.zil',
    'coal.zil',
    'end.zil',
    'misc.zil',
    'globals.zil',
    'parser.zil',
    'syntax.zil',
    'verbs.zil',
];

export type InfoCell = {
    name: string,
    text: string,
    colors: string[],
};

export const infotater_text: InfoCell[] = [
    {
        name: 'Bloodworm',
        text: 'Found in shallow underground pools; often mistaken for mossy boulders. Pointy, retractable fangs can extend up to 32\u201D. Most bloodworms are repelled by the smell of boiled chives. Bloodworms are usually',
        colors: ['white', 'gray', 'black', 'red', 'black'],
    },
    {
        name: 'Brogmoid',
        text: 'In rare cases, these squat creatures can achieve intelligence level of a 3-year-old human. Often seen in wild foraging in huge packs for edible rocks. Live much longer in captivity; can even be trained to perform simple tasks. Usually',
        colors: ['red', 'purple', 'red', 'black', 'purple'],
    },
    {
        name: 'Dorn',
        text: 'Can paralyze with a single glare from its powerful eyes (range: roughly 3\u2019 for young beasts to 20\u2019 for adults). Dorns commonly inhabit crags and shadows near cliff bases. According to the last words of dying explorers, dorn beasts are',
        colors: ['gray', 'purple', 'black', 'gray', 'white'],
    },
    {
        name: 'Dryad',
        text: 'Also called \u201Ctree sprite\u201D. Beautifully shy. Many spend lifetime under one tree. If coaxed, may reveal location of forest treasures. Will fight only in self-defense and only in large numbers, pelting foes with tons of rose petals. When awake, dryads are',
        colors: ['black', 'gray', 'white', 'red', 'red'],
    },
    {
        name: 'Grue',
        text: 'A sinister, lurking presence in the dark places of the earth. Favorite snack is unwary Enchanters. Fears light: No grue has ever been seen by the light of day. Toxicologists believe that grues are probably',
        colors: ['black', 'black', 'red', 'black', 'purple'],
    },
    {
        name: 'Hellhound',
        text: 'Fast, fierce, and capable of devouring a human 12 times its size in 3\xBD seconds. Normally inhabits burnt-out or enchanted woods and rarely ventures beyond its own turf, even in pursuit of prey. Hellhounds are',
        colors: ['purple', 'white', 'gray', 'red', 'gray'],
    },
    {
        name: 'Kobold',
        text: 'Lives in small tribes in caverns and very dark forests. Similar to paskald, except middle toe is shorter than toes that flank it; also, far more belligerent. If attacked, will fight back; if not attacked, will fight back anyway. Coloration:',
        colors: ['red', 'purple', 'black', 'purple', 'red'],
    },
    {
        name: 'Nabiz',
        text: 'A nabiz is mostly mouth, and that is mostly teeth. Instinctively attacks enemy\u2019s weak point. Contrary to folklore, cannot fly, but leaps vast distances. Is repulsed by the color blue; hence that color\u2019s popularity in adventurers\u2019 garb. Nabiz are',
        colors: ['purple', 'black', 'black', 'black', 'red'],
    },
    {
        name: 'Orc',
        text: 'Erstwhile warring race who became civilized through their fondness for computer adventure games. Although a small faction (Hi-Res Orcs) enjoy graphics adventures, the vast majority (Orcs of Zork) prefer text games. By the light of a CRT screen, orcs are',
        colors: ['red', 'gray', 'purple', 'gray', 'red'],
    },
    {
        name: 'Rotgrub',
        text: 'Less than 1\u201D long; smells like very cheap old cheese; impervious to all forms of magic. Hides in food until ingested, then burrows straight to victim\u2019s brain and feeds for years before death mercifully arrives. Common household rotgrubs are',
        colors: ['gray', 'red', 'gray', 'purple', 'red'],
    },
    {
        name: 'Surmin',
        text: 'Characterized by malodorous breath, lice-ridden fur, and general repulsiveness. If allowed to approach close enough, can bore its victims to death by reciting Greater Borphee County Penal Codes. A newly-shaved surmin is',
        colors: ['black', 'black', 'purple', 'red', 'black'],
    },
    {
        name: 'Yipple',
        text: 'Master of disguise, able to change form. In the wild, may bite if disturbed. Violently allergic to many kinds of animal wastes. Tame yipples make wonderful pets, but should be kept out of cookie jar when guests visit. On a white background, yipples look',
        colors: ['gray', 'purple', 'white', 'purple', 'black'],
    },
];
