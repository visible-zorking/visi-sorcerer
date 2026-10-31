import { unpack_address } from '../visi/gametypes';
import { GnustoEngine, ZStatePlus } from '../visi/zstate';
import { gamedat_routine_names, gamedat_global_names, gamedat_string_map } from '../visi/gamedat';
import { ExtraToggle } from '../visi/map';

export function show_commentary_hook(topic: string, engine: GnustoEngine): string|null
{
    return null;
}

export function map_adjustments(zstate: ZStatePlus): ExtraToggle[]
{
    let cla = 'Unselect';
    if (zstate.globals[0] == 255) {  // HERE == GLASS-MAZE
        cla = 'Select' + zstate.globals[54];  // ROOM-NUMBER
    }
    
    let ls = [ { id: 'gmazecubes', class: cla } ];
    
    return ls;
}

