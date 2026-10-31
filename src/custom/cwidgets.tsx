import React from 'react';
import { useState, useContext, createContext } from 'react';

import { ZStatePlus, ZObject } from '../visi/zstate';
import { ObjectData, GlobalData } from '../visi/gametypes';
import { ReactCtx, StackCallCtx } from '../visi/context';
import { ArgShowObject, ArgShowProperty } from '../visi/actshowers';
import { VarShowObject, VarShowProperty, VarShowAction } from '../visi/globshow';
import { gamedat_ids, gamedat_distances, gamedat_object_treesort } from '../visi/gamedat';

export function contains_label(obj: ObjectData) : string
{
    if (!obj.isroom) {
        if (obj.onum == gamedat_ids.PROTAGONIST
            || obj.onum == gamedat_ids.HAWKER
            || obj.onum == gamedat_ids.YOUNGER_SELF
            || obj.onum == gamedat_ids.OLDER_SELF)
            return 'carries';
        else
            return 'contains'
    }
    return '';
}

export function sorter_for_key(key: number, zstate: ZStatePlus) : (roots:ZObject[], map:Map<number, ZObject>) => void
{
    let originobj: number = gamedat_ids.PROTAGONIST;

    return function(roots: ZObject[], map: Map<number, ZObject>) {
        let advroom = originobj;

        while (true) {
            let tup = map.get(advroom);
            if (!tup || tup.parent == 0 || tup.parent == gamedat_ids.ROOMS)
                break;
            advroom = tup.parent;
        }
        
        if (!gamedat_distances[advroom])
            advroom = gamedat_ids.STARTROOM;
        let distmap = gamedat_distances[advroom];

        roots.sort((o1, o2) => {
            let sort1 = gamedat_object_treesort.get(o1.onum) ?? 0;
            let sort2 = gamedat_object_treesort.get(o2.onum) ?? 0;
            if (sort1 != sort2)
                return sort1 - sort2;
            if (sort1 == 1 && distmap !== undefined)
                return distmap[o1.onum] - distmap[o2.onum];
            return (o1.onum - o2.onum);
        });
    }
}

export function ObjListSorter({ followKey, setFollowKey } : { followKey:number, setFollowKey:(v:number)=>void })
{
    return (
        <div>
            (Following Protagonist)
        </div>
    );
}

export function global_value_display(tag: string, value: number, glo: GlobalData) : JSX.Element|null
{
    switch (tag) {
        
    case 'PRSO':
        let rctx = useContext(ReactCtx);
        if (rctx.zstate.globals[110] == 147) {  /* PRSA == WALK */
            return (
                <VarShowProperty value={ value } />
            );
        }
        return (
            <VarShowObject value={ value } />
        );

    case 'XYZMAZE':
        return (
            <VarShowMazeCoord value={ value } />
        );

    case 'MOVETABLE1':
        return (
            <VarShowCoalMoveTable value={ value } index={ 1 } />
        );

    case 'MOVETABLE2':
        return (
            <VarShowCoalMoveTable value={ value } index={ 2 } />
        );

    case 'MOVETABLE3':
        return (
            <VarShowCoalMoveTable value={ value } index={ 3 } />
        );
    }
    
    return null;
}

export function property_value_display(tag: string, values: number[]) : JSX.Element|null
{
    return null;
}

export function stack_call_arg_display(tag: string, value: number) : JSX.Element|null
{
    switch (tag) {
        
    case 'PERFORMO':
        let ctx = useContext(StackCallCtx);
        if (ctx.args[0] == 147) {      /* action WALK */
            return (
                <ArgShowProperty value={ value } />
            );
        }
        return (
            <ArgShowObject value={ value } />
        );
        
    case 'PERFORMI':
        return (
            <ArgShowObject value={ value } />
        );
        
    case 'XYZMAZE':
        return (
            <VarShowMazeCoord value={ value } />
        );
    }

    return null;
}

const maze_coord_labels = [
    'none',
    'NWD', 'ND', 'NED',
     'WD', 'OD',  'ED',
    'SWD', 'SD', 'SED',
    'NW-', 'N-', 'NE-',
     'W-', 'O-',  'E-',
    'SW-', 'S-', 'SE-',
    'NWU', 'NU', 'NEU',
     'WU', 'OU',  'EU',
    'SWU', 'SU', 'SEU',
];

function VarShowMazeCoord({ value }: { value:number })
{
    if (value < 0 || value > 27) {
        return (
            <span>{ value }:<i>???</i></span>
        );
    }
    
    return (
        <span>{ value }:<i>{ maze_coord_labels[value] }</i></span>
    );
}

function VarShowCoalMoveTable({ value, index }: { value:number, index:number })
{
    let rctx = useContext(ReactCtx);
    let move = rctx.zstate.specifics.move_table[index-1];

    return (
        <span>
            { (move[0] == 0) 
              ? <i>no-action</i>
              : <VarShowAction value={ move[0] } />
            }
            {' '}
            {
                (move[0] == 147)  // WALK
                ? <VarShowProperty value={ move[1] } />
                : <VarShowObject value={ move[1] } />
            }
            {' '}
            <VarShowObject value={ move[2] } />
        </span>
    );
}
