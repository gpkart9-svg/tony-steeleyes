// The script: who says what on the radio, the paperwork the saucers drop, and the waves at each location.
'use strict';
const CAST = { yuki: 'Mayor Yuki', ani: 'Chief Ani', rob: 'You', kevin: 'Operator 4471 (Kevin)', voss: 'Shift Supervisor Voss', under: 'The Underwriter', bail: 'The Bailiff' };
const INTRO = [
  'December 23. Downtown Riverside switched on its Christmas lights, all few million of them. Somebody in orbit took them for a landing strip.',
  'By four in the afternoon there were eight saucers parked around town. People left their cars in the road and went inside and locked the door.',
  'All but one. He does home loans for a living. He went to the hall closet.' ];
// Waves: c clerk, r courier, s sweeper (gas), p popper (bomb), d comp drones, a appraiser, v servicer, n notary, B bailiff, U underwriter
const WAVES = {
  home: ['c3', 'c5 r2', 'c6 r3 s3'],
  plaza: ['c8', 'c7 r6', 'c8 s6', 'r10 p5', 'c11 r5 s5 p5'],
  flabob: ['d6 c6', 'p10 c8', 'd9 r8', 'c10 s5 v1', 'd12 c8 p6', 'c12 d6 r8 v1'],
  kral: ['c11', 'a3 c9', 'r14 a2', 'd9 a3 c8', 'c10 p8 a3', 'c12 a5 r9 v1'],
  park: ['s10 c7', 'v1 c10', 'r12 s8', 'v2 d9', 'c14 p8', 'v2 c10 r8 s8'],
  rubidoux: ['c12 d3', 'p13 r9', 'n1 c9', 'd12 a4', 'v2 r10 s6', 'n2 c10 p8'],
  downtown: ['c14 r6', 'd12 s6 c8', 'n1 a4 r10', 'v2 p10 c10', 'r16 d9', 'n3 a3 c10', 'B1 c8'],
  navel: ['c14 d6', 'r16 p10', 'v3 a4 s6', 'n3 c12', 'd15 a5 r8', 'n2 v2 c12 p6', 'U1'],
};
const ACTS = [['home'], ['plaza'], ['flabob', 'kral', 'park'], ['rubidoux'], ['downtown'], ['navel']];
const HOUR = { home: ['golden', '4:20 pm'], plaza: ['sunset', '5:05 pm'], act2: [['dusk', '6:10 pm'], ['night', '7:40 pm'], ['night', '9:05 pm']], rubidoux: ['moon', '10:15 pm'], downtown: ['festival', '11:05 pm'], navel: ['moon', '11:41 pm'] };

const SCRIPT = {
  home: {
    start: [['ani', 'This is Chief Ani. All units are hiding. I am also hiding. Who is that standing outside?'], ['rob', "Just me. There's a saucer parked on my street."], ['yuki', "Robert? It's Mayor Yuki. Please be careful. And try not to scratch it, we don't know whose it is."]],
    w1: [['kevin', "Unit 4471 online. Hi! I'm Kevin, I'll be your operator today. Please stand still."], ['ani', "They're remote controlled. Nobody inside, just some guy with a joystick. Shoot all you want."]],
    w2: [['kevin', 'Oh. He broke it. Could somebody send me another one?'], ['ani', 'Couriers coming. Roll when they lunge. Patrol cars still have ammo in the trunk, so help yourself.']],
    w3: [['yuki', 'The little round ones look like my vacuum. Mine never put anybody to sleep. Stay out of the purple.'], ['ani', 'If you get hurt, kick a vending machine. That is official police advice.']],
    clear: [['ani', "It's leaving! We never got through that shield. It just ran out of robots."], ['rob', 'It dropped some paperwork.'], ['yuki', 'Leave it. Nobody likes paperwork.'], ['rob', 'Mayor, I do home loans. Paperwork is the whole job.']],
    next: [['ani', "Next one's down at the Plaza. Take your truck. The roads are a mess, so go around what you can and through what you can't."]] },
  plaza: {
    arrive: [['yuki', "The Plaza! That's my favorite walk in the whole city. Robert, please put it back how you found it."]],
    w1: [['kevin', "4471, unit two. Different robot, same Kevin. No hard feelings about the driveway."]],
    w3: [['ani', 'Sweepers. Pop them at a distance and the gas is their problem, not yours.']],
    w4: [['yuki', 'The red ones blink. Robert, why do they blink?'], ['rob', "Same reason anything blinks. Get back."]],
    clear: [['ani', 'Plaza is clear. The shoe store survived. Morale is through the roof.']],
    next: [['ani', "Three more are down: Flabob, the municipal airport and Fairmount Park. Your call which one first."], ['yuki', 'I made you a map. I drew the little trees myself.']] },
  flabob: { arrive: [['yuki', 'Flabob has airplanes older than anyone I know. Please don\u2019t let them park on one.']], w1: [['ani', 'Drones. They always show up in threes.'], ['rob', "Sure they do. They're comps."]], w4: [['ani', 'Big slow one with treads. It keeps handing out vacuums. Kill it first.']], clear: [['yuki', 'All the old planes are fine! I counted twice.']] },
  kral: { arrive: [['ani', 'Municipal tower says the saucer landed without calling in. That is a violation, on top of the other violations.']], w2: [['ani', 'Tall one with the long lens. When the yellow line finds you, you have about a second. Break its line of sight.'], ['rob', "An appraiser. Figures it'd stand across the street and point."]], clear: [['ani', 'Runway is open. The tower would like you to stop standing on it.']] },
  park: { arrive: [['yuki', 'Something is wrong with the fog at Fairmount. It smells like lavender. Fog should not smell like lavender.']], w2: [['ani', 'That treaded thing is a servicer. Every few seconds it transfers another vacuum to you without asking.']], w4: [['yuki', 'The ducks are asleep. They look very comfortable, honestly.']], clear: [['yuki', 'The ducks are waking up. They seem rested.']] },
  rubidoux: { arrive: [['ani', "Top of Mount Rubidoux. It's relaying orders to every robot in town from up there."], ['yuki', 'People walk up there to look at the lights. It should be quiet. Make it quiet again?']], w1: [['kevin', "It's Kevin. I painted mine blue. Please don't shoot the blue one. I quit about ten minutes ago."]], w3: [['ani', 'That is a notary. When it lifts its hands, get out of the circle.'], ['kevin', 'They stamp everything. They stamped my lunch.']], clear: [['ani', 'The relay is down and you can see the whole city from there. Nice view, Robert?'], ['rob', "Best in the county. One more downtown."]] },
  downtown: { arrive: [['yuki', "I can see you from under my desk! I'm at City Hall. I'm fine. I have crackers."], ['ani', "The lights are what they steered by, so they're thickest here. Hit them hard."]], w1: [['voss', 'Attention, homeowner. This is Shift Supervisor Voss. You have broken ninety units. That is coming out of somebody.']], w3: [['kevin', 'Voss is on the floor yelling. Four operators just took their break at the same time.']], w5: [['yuki', 'The Christmas lights are still on! They missed every single one.']], w7: [['bail', 'YOU HAVE BEEN SERVED.'], ['ani', 'That one is not hiding behind a shield. Put it down!']], clear: [['yuki', 'You did it! I came out from under the desk!'], ['ani', "Me too. I mean, I was never under one."]] },
  navel: { arrive: [['yuki', "There it is. One little tree behind a fence. Nearly every navel orange in California comes from it."], ['rob', "And they've got it listed as collateral. Not tonight."]], w1: [['voss', 'You cannot cancel. Nobody reads the notice. Nobody ever reads the notice.'], ['rob', 'I read them out loud to people. Every week.']], w3: [['kevin', "Everybody's quitting! It's just me, the robots on autopilot, and the big guy."]], w5: [['yuki', "I'm watching from City Hall with binoculars. The tree looks brave."], ['ani', 'It is a tree, Yuki.']], w7: [['under', 'FILE RECEIVED. STATUS: SUSPENDED.'], ['rob', "Hello, Underwriter. I've got something that needs your signature."]], b2: [['under', 'WE WILL NEED ONE MORE CONDITION.']], b3: [['under', 'PLEASE PROVIDE A LETTER OF EXPLANATION.'], ['rob', "Here's your letter."]], clear: [['under', 'CLEAR... TO... CLOSE.']] },
};
// Beats that follow how many saucers are gone, whichever order you pick.
const BEATS = {
  2: { mid: [['kevin', '4471 again. New unit. Quick question while we do this: do you like your job?'], ['rob', 'I do, actually.'], ['kevin', 'Huh.']] },
  3: { mid: [['kevin', "I've lost eleven units to you. They took away my chair."]] },
  4: { mid: [['kevin', "Off the record, the big ones carry the little ones. Get the big ones first. You didn't hear that from me."], ['voss', '4471, who are you talking to?'], ['kevin', 'Nobody.']] },
};
const PAGES = [
  { t: "Notice of trustee's sale", b: ['Property: Riverside, California. All of it.', 'Lender: Reticulan Home Savings.', 'Sale date: December 23, midnight.'], n: "They're not invading. They're foreclosing." },
  { t: 'Appraisal report', b: ['Subject: one city, one river, one small mountain, two airports.', 'Condition: lived in.', 'Comparables: three nearby planets, all bank owned.'], n: "Those comps are nine light-years away. I'd have kicked this back." },
  { t: 'Itemized closing costs', b: ['Landing fee. Shield fee. Robot operator, hourly.', 'Fog, lavender, per acre.', 'Fee for printing this list of fees.'], n: 'Finally, something that looks familiar.' },
  { t: 'Truth in lending', b: ['Annual percentage rate: 9,000%.', 'Term: 400 years.', 'Prepayment penalty: the moon.'], n: "I've quoted some rates this year. Not that one." },
  { t: 'Signature page', b: ['By clicking Accept, the borrower refinances the city.', 'Accepted by: MAYOR_YUKI.', 'Saturday, December 19, 11:58 a.m.'], n: 'Oh, Yuki.', talk: [['yuki', 'I thought it was a cookie banner.'], ['ani', 'Yuki.'], ['yuki', 'It said Accept All! I wanted to read about ducks!'], ['rob', "Hang on. Saturday? It's a refinance. You get three business days to cancel one. Saturday counts and Sunday doesn't, so Monday, Tuesday, Wednesday."], ['ani', "Today's Wednesday."], ['rob', "Then we have until midnight. Where's that last saucer relay?"]] },
  { t: 'Schedule of collateral', b: ['Security for the loan: the Parent Navel Orange Tree, planted 1873, and all its descendants.', 'To be collected at midnight by the Underwriter, in person.'], n: "That's where they're all headed." },
  { t: 'Notice of right to cancel', b: ['You may cancel this transaction within three business days.', 'Sign, date, and deliver to the lender.', 'Copies provided: one.'], n: "One copy. They're supposed to give us two. Sloppy.", talk: [['rob', "This is it. Yuki, sign here. Then somebody has to hand it to the Underwriter before midnight."], ['yuki', 'Somebody?'], ['rob', "I'm already in the truck."]] },
  { t: 'Cancelled', b: ['Received 11:59 p.m.', 'Lender releases all claim to Riverside, its river, its mountain, its airports and its oranges.'], n: "And since they only gave us one copy, we actually had three years." },
];
const ENDING = [
  'The last saucer went straight up at midnight and took the paperwork with it. Down on Magnolia, one orange tree stood behind its fence like nothing had happened.',
  'People came out in their slippers and started looking for their cars. Chief Ani directed traffic. Mayor Yuki brought crackers.',
  'Kevin stayed. He rents a room off Brockton and he has been asking about first-time buyer programs.' ];

const PERKS = {
  mag: ['Bigger magazines', '10 more rounds in each one.', 2], hands: ['Quick hands', 'Reload a third faster.', 2], core: ['Steel core', 'Bullets pass through one more robot.', 2], hot: ['Hot loads', '20% more damage.', 3],
  shoes: ['Good shoes', 'Move 12% faster.', 2], coat: ['Thick jacket', '25 more health.', 3], change: ['Exact change', 'Vending machines heal 25 more.', 2], mask: ['Dust mask', 'Gas works on you half as fast.', 1],
  roll: ['Drop and roll', 'Roll again much sooner.', 1], battery: ['Spare batteries', 'One extra EMP at every wave.', 2], stock: ['Rubber stamp', 'Rifle butt hits three times as hard.', 1], bounce: ['Bank shot', 'One bullet in four jumps to a second robot.', 2], tips: ['Commission', 'Every fourth robot gives back 3 health.', 2],
};
