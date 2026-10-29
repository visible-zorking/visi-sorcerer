import React from 'react';
import { useRef } from 'react';

import { ExtWebLink } from './about';
import { infotater_text, InfoCell } from './info';

export function FeeliesPage()
{
    return (
        <div className="ScrollContent">
            <div className="FeeliesPage">
                <h2>How to do magic</h2>
                <p>
                    The magic of the <i>Enchanter</i> trilogy is lifted from
                    Dungeons &amp; Dragons (which, as everyone knows,
                    lifted it from Jack Vance).
                </p>
                <h3>Your spell book</h3>
                <p>
                    To cast a spell, you must first memorize it from your
                    spell book. Type <code>READ BOOK</code> to see the list
                    of spells at your disposal. Then you might type{' '}
                    <code>LEARN IZYUK</code> to absorb the <code>IZYUK</code>
                    {' '}spell (&#x201C;fly like a bird&#x201D;) into your
                    mind.
                </p>
                <p>
                    Type <code>SPELLS</code> to check the spells you
                    currently have ready in mind. In fact you begin your
                    quest with three spells permanently memorized.
                </p>
                <p>
                    Now it&#x2019;s time to make magic. You could type
                    {' '}<code>CAST IZYUK ON ME</code>, or just
                    {' '}<code>IZYUK ME</code> for short.
                </p>
                <p>
                    Once loosed, the puissant syllables of power fly from
                    your mind and are lost! You must <code>LEARN</code>
                    {' '}the spell again to cast it again.
                </p>
                <p>
                    Initially you can hold only four spells in your
                    mind at a time. (Duplicates are allowed.) As you progress,
                    the limit will increase.
                </p>
                <h3>Spell scrolls</h3>
                <p>
                    In your travels you will undoubtedly discover scrolls
                    containing new and potent spells. <code>READ SCROLL</code>
                    {' '}to see the spell&#x2019;s name and effect.
                </p>
                <p>
                    You can cast a spell directly from a scroll in your hand.
                    However, this is wasteful! Just like spells in your
                    mind, a scroll spell disappears when cast &#x2014;
                    taking the scroll with it.
                </p>
                <p>
                    Instead, you should copy the spell into your book with
                    the <code>GNUSTO</code> spell. If you discover a{' '}
                    <code>GASPAR</code> scroll, for example, you would
                    type <code>GNUSTO GASPAR</code>. Once the spell is in your
                    spell book, you can <code>LEARN</code> it and cast it
                    as many times as you want.
                </p>
                <p>
                    Note that you know the <code>GNUSTO</code>,{' '}
                    <code>FROTZ</code>, and <code>REZROV</code>{' '}
                    spells by heart. (You&#x2019;ve leveled up since{' '}
                    <i>Enchanter!</i>)
                    You will never forget these spells, so you never
                    have to <code>LEARN</code> them.
                </p>
                <p>
                    A few scrolls are so powerful that they cannot be copied
                    with <code>GNUSTO</code>. Such a spell can <em>only</em>
                    {' '}be cast from its scroll &#x2014; which means you can
                    only cast it once. Choose your opportunity wisely.
                </p>
                <h3>Other useful commands</h3>
                <p>
                    <code>TIME</code>: Show the approximate time of day.
                    <br/>
                    <code>DIAGNOSE</code>: Show your physical condition.
                    <br/>
                    <code>SPELLS</code>: List the spells you have memorized.
                    <br/>
                </p>
                <p>
                    For a scan of the complete manual, visit the{' '}
                    <ExtWebLink url={ 'https://infodoc.plover.net/manuals/temp/sorcerer.pdf' } text={ 'InfoDoc Project' } />.
                    For high-resolution scans, visit the{' '}
                    <ExtWebLink url={ 'https://archive.org/details/Infocom_Sorcerer/' } text={ 'Internet Archive' } />.
                </p>
                <h2>The Infotater</h2>
                <p>
                    <i>Sorcerer</i> originally came with an
                    &#x201C;Infotater&#x201D;, a code-wheel describing
                    twelve magical creatures found around Antharia.
                    As you turned the cardboard wheel, the name,
                    description, and coloring of each beast showed through
                    little windows.
                </p>
                <p>
                    (This sort of rotary chart is called a <i>volvelle</i> &#x2014;
                    a much nicer word than &#x201C;infotater&#x201D; &#x2014;
                    which I always thought should be spelled
                    &#x201C;infotator&#x201D; anyhow. But never mind.)
                </p>
                <p>
                    The Infotater both helped set the stage and served
                    as a copy-protection device.
                    As you might expect, the information shown here is crucial
                    to certain puzzles.
                </p>
                <hr />
                <p className="WheelBlurb">
                    The majesty of a fully-functional Infotater is hard
                    to convey, but you can use the buttons or click-and-drag
                    to rotate this simulation. Or, if that&#x2019;s too much
                    work, read the full text below.
                </p>
                <WheelFrame />
                <hr />
                <InfotatorText />
            </div>
        </div>
    );
}

export function InfotatorText()
{
    let ells = infotater_text.map((entry) => {
        let colorstr = entry.colors.join(' - ');
        let index = 0;
        let keys = entry.colors.map((wd) => {
            return (
                <span key={ index++ } className={ 'KeyLetter Key_'+wd }>{ wd[0].toUpperCase() }</span>
            );
        });
        return (
            <React.Fragment key={ entry.name }>
                <div className="InfoKey InfoKeyRight">{ keys }</div>
                <dt>{ entry.name }</dt>
                <dd>
                    { entry.text }{' '}
                    <i>{ colorstr }</i>.
                </dd>
            </React.Fragment>
        );
    });
    
    return (
        <dl className="InfoText">
            { ells }
        </dl>
    );
}

const infotater_order = [ 0, 9, 11, 6, 10, 7, 2, 4, 1, 8, 5, 3 ];
const wheel_radius = 700;

// This is not React-clean, but whatever.
let angle = 0;
let angle2 = 0;

export function WheelFrame()
{
    let wheelref = useRefDiv();
    let wheel2ref = useRefDiv();

    let dragging = false;
    let dragstartx = 0;
    let anglestart = 0;
    
    let num = 0;
    let wlls: JSX.Element[] = [];
    while (num < 12) {
        let entry = infotater_text[infotater_order[num % 12]];
        wlls.push(
            <WheelEntry key={ num } angle={ num*30 } entry={ entry } />
        );
        num++;
    }

    function evhan_down(ev: PointerEv) {
        ev.preventDefault();
        if (wheelref.current) {
            wheelref.current.setPointerCapture(ev.pointerId);
            dragging = true;
            dragstartx = ev.clientX;
            anglestart = angle;
        }
    }
    
    function evhan_up(ev: PointerEv) {
        dragging = false;
    }
    
    function evhan_move(ev: PointerEv) {
        if (dragging) {
            ev.preventDefault();
            angle = anglestart + 0.12 * (ev.clientX - dragstartx);
            if (wheelref.current) {
                wheelref.current.style.transform = `rotate(${angle}deg)`;
            }
        }
    }

    function evhan_rotate(delta: number) {
        angle2 += delta;
        if (wheel2ref.current) {
            wheel2ref.current.style.transform = `rotate(${angle2}deg)`;
        }
    }
    
    const inittransform = { transform: `rotate(${angle}deg)` };
    const inittransform2 = { transform: `rotate(${angle2}deg)` };

    return (
        <>
            <div className="WheelButtonRow">
                <button className="WheelButton" onClick={ (ev) => evhan_rotate(-30) }>&#x2190;</button>
                <button className="WheelButton" onClick={ (ev) => evhan_rotate(30) }>&#x2192;</button>
            </div>
            <div className="WheelFrame" onPointerDown={ evhan_down } onPointerUp={ evhan_up } onPointerMove={ evhan_move }>
                <div className="WheelAnchor">
                    <div className="Wheel" style={ inittransform } ref={ wheelref }>
                        <div className="Wheel2" style={ inittransform2 } ref={ wheel2ref }>
                            { wlls }
                        </div>
                    </div>
                    <img className="WheelOverlay" src="pic/wheel-overlay.png" />
                </div>
            </div>
        </>
    );
}

export function WheelEntry({ entry, angle }: { entry:InfoCell, angle:number })
{
    let filename = 'pic-'+entry.name.toLowerCase()+'.png';
    let colorstr = entry.colors.join(' - ');
    let mtrans = { transform: `translate(0px, ${wheel_radius}px) rotate(${angle}deg) translate(0px, -${wheel_radius}px)` };

    let index = 0;
    let keys = entry.colors.map((wd) => {
        return (
            <span key={ index++ } className={ 'KeyLetter Key_'+wd }>{ wd[0].toUpperCase() }</span>
        );
    });
    
    return (
        <div className="WheelEntry" style={ mtrans }>
            <div className="Name">{ entry.name }</div>
            <div className="InfoKey">{ keys }</div>
            <div className="Text">{ entry.text } <i>{ colorstr }</i>.</div>
            <img className="Image" src={ 'pic/'+filename } />
        </div>
    );
}

const useRefDiv = () => useRef<HTMLDivElement>(null);
type PointerEv = React.PointerEvent<HTMLDivElement>;
