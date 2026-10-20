
/* Return the initial sourceloc to display. */
export function sourceloc_start() : string
{
    return 'I:200:1:203:0';  // 'misc.zil', lines 200-202
}

// Presentation order. Filenames must match game-info!
export const sourcefile_presentation_list: string[] = [
    'game.zil',
    //...more files...
];
