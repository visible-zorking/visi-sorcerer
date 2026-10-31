import { unpack_address } from '../visi/gametypes';
import { GnustoEngine, ZState } from '../visi/zstate';
import { gamedat_routine_names, gamedat_global_names, gamedat_string_map } from '../visi/gamedat';
import { ExtraToggle, ScrollCenterInfo } from '../visi/map';

export type SpecificSorcerer = {
    move_table: number[][];
};

export function get_specifics(engine: GnustoEngine, state: ZState): SpecificSorcerer
{
    let mt1 = state.globals[131]; // MOVE-ONE-TABLE
    let mt2 = state.globals[168]; // MOVE-TWO-TABLE
    let mt3 = state.globals[140]; // MOVE-THREE-TABLE
    
    let move_table: number[][] = [
        [ engine.getWord(mt1+2), engine.getWord(mt1+4), engine.getWord(mt1+6) ],
        [ engine.getWord(mt2+2), engine.getWord(mt2+4), engine.getWord(mt2+6) ],
        [ engine.getWord(mt3+2), engine.getWord(mt3+4), engine.getWord(mt2+6) ],
    ];

    return { move_table };
}

export function show_commentary_hook(topic: string, engine: GnustoEngine): string|null
{
    return null;
}

export function scroll_center(zstate:ZState, locname:string): ScrollCenterInfo
{
    if (zstate.globals[0] == 255) {  // HERE == GLASS-MAZE
        return { pos: { x: 460, y: 119 } };
    }

    return null;
}

export function map_adjustments(zstate: ZState): ExtraToggle[]
{
    let cla = 'Unselect';
    if (zstate.globals[0] == 255) {  // HERE == GLASS-MAZE
        cla = 'Select' + zstate.globals[54];  // ROOM-NUMBER
    }

    let precla = zstate.globals[57] ? 'Hidden' : 'Visible';  // MAZE-CROSSED
    let postcla = zstate.globals[57] ? 'Visible' : 'Hidden';  // MAZE-CROSSED
    
    let ls = [
        { id: 'gmaze-cubes', class: cla },
        { id: 'gmaze-pre', class: precla },
        { id: 'gmaze-post', class: postcla },
    ];
    
    return ls;
}

