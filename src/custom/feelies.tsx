import React from 'react';

import { ExtWebLink } from './about';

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
                <h2>The Infotater</h2>
                <p>
                    <i>Sorcerer</i> originally came with a ###
                </p>
                <dl className="InfoText">
                    <dt>Bloodworm</dt>
                    <dd>
                        Found in shallow underground pools;
                        often mistaken for mossy boulders.
                        Pointy, retractable fangs can extend
                        up to 32". Most bloodworms are
                        repelled by the smell of boiled chives.
                        Bloodworms are usually
                        {' '}<i>white - gray - black - red - black</i>.
                    </dd>
                    <dt>Brogmoid</dt>
                    <dd>
                        In rare cases, these squat creatures can achieve
                        intelligence level of a
                        3-year-old human. Often seen in wild foraging
                        in huge packs for edible
                        rocks. Live much longer in captivity; can even
                        be trained to perform simple tasks. Usually
                        {' '}<i>red - purple - red - black - purple</i>.
                    </dd>
                    <dt>Dorn</dt>
                    <dd>
                        Can paralyze with a single glare from
                        its powerful eyes (range: roughly
                        3' for young beasts to 20' for adults).
                        Dorns commonly inhabit crags and
                        shadows near cliff bases. According to the last
                        words of dying explorers, dorn beasts are
                        {' '}<i>gray - purple - black - gray - white</i>.
                    </dd>
                    <dt>Dryad</dt>
                    <dd>
                        Also called "tree sprite". Beautiful, shy.
                        Many spend lifetime under one
                        tree. If coaxed, may reveal location of
                        forest treasures. Will fight
                        only in self defense and only in large
                        numbers, pelting foes with tons
                        of rose petals. When awake, dryads are 
                        {' '}<i>black - gray - white - red - red</i>.
                    </dd>
                    <dt>Grue</dt>
                    <dd>
                        A sinister, lurking presence in the dark
                        places of the earth. Favorite
                        snack is unwary Enchanters. Fears light:
                        No grue has ever been seen by
                        the light of day. Toxicologists believe that
                        grues are probably 
                        {' '}<i>black - black - red - black - purple</i>.
                    </dd>
                    <dt>Hellhound</dt>
                    <dd>
                        Fast, fierce, and capable of devouring a
                        human 12 times its size in 3.5
                        seconds. Normally inhabits burnt-out or
                        enchanted woods and rarely
                        ventures beyond its own turf, even in
                        pursuit of prey. Hellhounds are
                        {' '}<i>purple - white - gray - red - gray</i>.
                    </dd>
                    <dt>Kobold</dt>
                    <dd>
                        Lives in small tribes in caverns and very
                        dark forests. Similar to
                        paskald, except middle toe is shorter than
                        toes that flank it; also, far
                        more belligerent. If attacked, will fight
                        back; if not attacked, will
                        fight back anyway. Coloration: 
                        {' '}<i>red - purple - black - purple - red</i>.
                    </dd>
                    <dt>Nabiz</dt>
                    <dd>
                        A nabiz is mostly mouth, and that mouth
                        is mostly teeth. Instinctively
                        attack's enemy's weak point. Contrary to
                        folk lore, cannot fly, but
                        leaps vast distances. Is repulsed by the
                        color blue; hence that color's
                        popularity in adventurers' garb. Nabiz are 
                        {' '}<i>purple - black - black - black - red</i>.
                    </dd>
                    <dt>Orc</dt>
                    <dd>
                        Erstwhile warring race who became civilized
                        through their fondness for
                        computer adventure games. Although a small
                        fraction (Hi-Res Orcs) enjoy
                        graphics adventures, the vast majority
                        (Orcs of Zork) prefer text games.
                        By the light of a CRT screen, orcs are 
                        {' '}<i>red - gray - purple - gray - red</i>.
                    </dd>
                    <dt>Rotgrub</dt>
                    <dd>
                        Less than 1" long; smells like very cheap
                        old cheese; impervious to all
                        forms of magic. Hides in food until ingested,
                        then burrows straight to
                        victim's brain and feeds for years before
                        death mercifully arrives.
                        Common household rotgrubs are 
                        {' '}<i>gray - red - gray - purple - red</i>.
                    </dd>
                    <dt>Surmin</dt>
                    <dd>
                        Characterized by malodorous breath, lice-ridden
                        fur, and general
                        repulsiveness. If allowed to approach close
                        enough, can bore its victims
                        to death by reciting Greater Borphee County
                        Penal Codes. A newly-shaved surmin is 
                        {' '}<i>black - black - purple - red - black</i>.
                    </dd>
                    <dt>Yipple</dt>
                    <dd>
                        Master of disguise, able to change form.
                        In the wild, may bite if
                        disturbed. Violently allergic to many kinds
                        of animal wastes. Tame
                        yipples make wonderful pets, but should be
                        kept out of cookie jar when
                        guests visit. On a white background, yipples look 
                        {' '}<i>gray - purple - white - purple - black</i>.
                    </dd>
                </dl>
                <p>
                    For a scan of the complete manual, visit the{' '}
                    <ExtWebLink url={ 'https://infodoc.plover.net/manuals/temp/sorcerer.pdf' } text={ 'InfoDoc Project' } />.
                    For high-resolution scans, visit the{' '}
                    <ExtWebLink url={ 'https://archive.org/details/Infocom_Sorcerer/' } text={ 'Internet Archive' } />.
                </p>
            </div>
        </div>
    );
}
