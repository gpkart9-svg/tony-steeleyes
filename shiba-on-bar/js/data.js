// Shiba on Bar: everything the game knows about making drinks.
// Sizes are indexed 0 small, 1 medium, 2 large. Change a number here and the
// coaching, the gauges and the judging all follow it.
'use strict';

const SIZES = {
  hot:  [{n:'Small', oz:12}, {n:'Medium', oz:16}, {n:'Large', oz:20}],
  cold: [{n:'Small', oz:12}, {n:'Medium', oz:16}, {n:'Large', oz:24}],
};

// The bar, left to right. Every entry is about one phone screen of counter.
const STATIONS = [
  {id:'cups',   n:'Cups'},
  {id:'syr1',   n:'Syrups'},
  {id:'syr2',   n:'More syrups'},
  {id:'sauce',  n:'Sauces'},
  {id:'milk',   n:'Milk fridge'},
  {id:'grind',  n:'Grinder'},
  {id:'tamp',   n:'Tamp'},
  {id:'brew',   n:'Espresso'},
  {id:'steam',  n:'Steam wand'},
  {id:'pour',   n:'Pouring mat'},
  {id:'hot',    n:'Hot water, tea'},
  {id:'taps',   n:'Cold taps'},
  {id:'ice',    n:'Ice well'},
  {id:'shake',  n:'Shaker'},
  {id:'blend',  n:'Blender'},
  {id:'foam',   n:'Foams, whip'},
  {id:'finish', n:'Finishing'},
  {id:'lids',   n:'Lids'},
  {id:'pass',   n:'The pass'},
];

// k: {n name, c colour, oz per pump or 0, st station}
const ING = {
  vanilla:   {n:'Vanilla syrup',      s:'Vanilla',      c:'#e9c877', oz:.25, st:'syr1'},
  caramelS:  {n:'Caramel syrup',      s:'Caramel',      c:'#c97a2b', oz:.25, st:'syr1'},
  hazelnut:  {n:'Hazelnut syrup',     s:'Hazelnut',     c:'#a9713c', oz:.25, st:'syr1'},
  brown:     {n:'Brown sugar syrup',  s:'Brown sugar',  c:'#7c431a', oz:.25, st:'syr1'},
  cane:      {n:'Cane syrup',         s:'Cane',         c:'#efe6c8', oz:.25, st:'syr1'},
  irish:     {n:'Irish cream syrup',  s:'Irish cream',  c:'#b98a5a', oz:.25, st:'syr1'},
  coconut:   {n:'Coconut syrup',      s:'Coconut',      c:'#f1ece0', oz:.25, st:'syr2'},
  macadamia: {n:'Macadamia syrup',    s:'Macadamia',    c:'#d7ae6b', oz:.25, st:'syr2'},
  peach:     {n:'Peach syrup',        s:'Peach',        c:'#ff9d57', oz:.25, st:'syr2'},
  straw:     {n:'Strawberry syrup',   s:'Strawberry',   c:'#e5344f', oz:.25, st:'syr2'},
  bluerazz:  {n:'Blue raspberry syrup',s:'Blue razz',   c:'#1f7fe0', oz:.25, st:'syr2'},
  chai:      {n:'Chai concentrate',   s:'Chai',         c:'#9a5526', oz:.5,  st:'syr2'},
  mocha:     {n:'Dark chocolate sauce', s:'Dark choc',  c:'#3a1b10', oz:.5,  st:'sauce'},
  white:     {n:'White chocolate sauce',s:'White choc', c:'#f0dfb4', oz:.5,  st:'sauce'},
  caramel:   {n:'Caramel sauce',      s:'Caramel sauce',c:'#b9661c', oz:.5,  st:'sauce'},
  pumpkin:   {n:'Pumpkin sauce',      s:'Pumpkin',      c:'#d06a1d', oz:.5,  st:'sauce'},
  two:       {n:'2% milk',            s:'2%',           c:'#f7f1e6', st:'milk'},
  whole:     {n:'Whole milk',         s:'Whole',        c:'#faf3e3', st:'milk'},
  oat:       {n:'Oat milk',           s:'Oat',          c:'#e9d9bb', st:'milk'},
  half:      {n:'Half-and-half',      s:'Half & half',  c:'#fbf0d8', st:'milk'},
  choc:      {n:'Chocolate milk',     s:'Choc milk',    c:'#a56f4b', st:'milk'},
  cream:     {n:'Vanilla sweet cream',s:'Sweet cream',  c:'#fdf0d2', st:'milk'},
  water:     {n:'Hot water',          s:'Hot water',    c:'#cfe0e2', st:'hot'},
  earl:      {n:'Earl Grey tea bag',  s:'Earl Grey',    c:'#a65a22', st:'hot', bag:1},
  black:     {n:'Black tea bag',      s:'Black tea',    c:'#8a3b14', st:'hot', bag:1},
  coldbrew:  {n:'Cold brew',          s:'Cold brew',    c:'#2b140b', st:'taps'},
  lemonade:  {n:'Lemonade',           s:'Lemonade',     c:'#f6e27a', st:'taps'},
  fetch:     {n:'Fetch energy soda',  s:'Fetch energy', c:'#f0c94c', st:'taps'},
  cwater:    {n:'Cold water',         s:'Cold water',   c:'#d5e6ea', st:'taps'},
  coffee:    {n:'Chilled coffee',     s:'Chilled coffee',c:'#4a2513', st:'taps'},
  shots:     {n:'Espresso',           s:'Espresso',     c:'#4b230f'},
  ice:       {n:'Ice',                s:'Ice',          c:'#dcecf2', st:'ice'},
  whip:      {n:'Whipped cream',      s:'Whipped cream',c:'#f8f1e3', st:'foam'},
  cfoam:     {n:'Sweet cream cold foam', s:'Cream foam',c:'#fdf1da', st:'foam'},
  sfoam:     {n:'Salted caramel cold foam', s:'Salty caramel', c:'#efcf9d', st:'foam'},
  soft:      {n:'Marshmallow soft foam', s:'Soft foam', c:'#f7f1e6', st:'foam'},
  softs:     {n:'Strawberry soft foam', s:'Strawberry soft', c:'#ffc2cd', st:'foam'},
  dcar:      {n:'Caramel drizzle',    s:'Caramel drizzle', c:'#b9661c', st:'finish'},
  dmoc:      {n:'Chocolate drizzle',  s:'Choc drizzle',  c:'#3a1b10', st:'finish'},
  cinn:      {n:'Cinnamon',           s:'Cinnamon',      c:'#a35a2a', st:'finish', dust:1},
  spice:     {n:'Pumpkin spice dust', s:'Pumpkin spice', c:'#bf6a26', st:'finish', dust:1},
  fruit:     {n:'Strawberry pieces',  s:'Berry pieces',  c:'#d9304a', st:'finish', dust:1},
  pop:       {n:'Popping candy',      s:'Popping candy', c:'#ff5fa2', st:'finish', dust:1},
};

// Standard builds by size.
const P = {hot:[3,4,5], iced:[3,4,6], less:[2,3,4], lessIced:[2,3,5], half:[2,2,3], sauceIced:[3,4,6], one:[1,2,3]};
const SH = {std:[1,2,2], iced:[1,2,3], more:[2,3,4], dbl:[2,2,4], zoom:[4,4,6]};

// Step kinds: pump(k,n) shots(n,ris) steam(k,foam,t) pour(art) fill(k,to) ice(n)
// shake blend top(k) fin(k) lid(k) . 'to' is how full the cup is after that pour.
const s = {
  pump:(k,n)=>({a:'pump',k,n}), shots:(n,ris)=>({a:'shots',n,ris}), steam:(k,foam,t)=>({a:'steam',k,foam,t:t||150}),
  pour:(art)=>({a:'pour',art}), fill:(k,to)=>({a:'fill',k,to}), ice:(n)=>({a:'ice',n:n||3}), shake:()=>({a:'shake'}),
  blend:()=>({a:'blend'}), top:(k)=>({a:'top',k}), fin:(k)=>({a:'fin',k}), bag:(k)=>({a:'bag',k}), lid:(k)=>({a:'lid',k}),
};
const HOTLID=['sleeve','sip'], FLAT=['flat'], DOME=['dome'];

const DRINKS = [
  // ---- The café side
  {id:'americano', m:'cafe', n:'Americano', code:'A', t:'hot', lv:1, lids:HOTLID, b:[s.shots(SH.more),s.fill('water',.9)],
   d:'Espresso stretched with hot water. Nothing to hide behind, so the shots have to be right.',
   note:'Shots first, water second. Pouring water down onto the shots breaks up the crema and mixes the cup.'},
  {id:'vlatte', m:'cafe', n:'Vanilla Latte', code:'VL', t:'hot', lv:1, lids:HOTLID, b:[s.pump('vanilla',P.hot),s.shots(SH.std),s.steam('two','latte'),s.pour(1)],
   d:'Syrup, espresso, silky milk, a thin cap of foam. Learn this one and you know half the menu.',
   note:'Hot shots landing on syrup dissolve it, so you never need to stir.'},
  {id:'capp', m:'cafe', n:'Cappuccino', code:'C', t:'hot', lv:1, lids:HOTLID, b:[s.shots(SH.std),s.steam('two','capp'),s.pour(1)],
   d:'The same parts as a latte with far more air in the milk. It should feel light in the paw.',
   note:'Weight is how baristas check it: a latte is heavy, a cappuccino is about half foam.'},
  {id:'flat', m:'cafe', n:'Flat White', code:'FW', t:'hot', lv:3, lids:HOTLID, b:[s.shots([2,3,3],1),s.steam('whole','flat'),s.pour(1)],
   d:'Short, sweet ristretto shots under whole milk with barely any foam.',
   note:'Ristretto means stopping the shot early. Less water through the coffee gives a sweeter, thicker shot.'},
  {id:'cmac', m:'cafe', n:'Caramel Macchiato', code:'CM', t:'hot', lv:2, lids:HOTLID, b:[s.pump('vanilla',P.less),s.steam('two','latte'),s.pour(0),s.shots(SH.std),s.fin('dcar')],
   d:'A vanilla latte built upside down: milk first, then shots poured through the foam.',
   note:'Macchiato means "marked". The shots go in last so they mark the foam.'},
  {id:'mocha', m:'cafe', n:'Caffè Mocha', code:'M', t:'hot', lv:2, lids:['sleeve','dome'], b:[s.pump('mocha',P.hot),s.shots(SH.std),s.steam('two','flat'),s.pour(0),s.top('whip')],
   d:'Dark chocolate, espresso and milk under whipped cream.',
   note:'Whip replaces the foam, so steam this milk with very little air and leave room at the top.'},
  {id:'pslatte', m:'cafe', n:'Pumpkin Spice Latte', code:'PS', t:'hot', lv:2, lids:['sleeve','dome'], b:[s.pump('pumpkin',P.hot),s.shots(SH.std),s.steam('two','flat'),s.pour(0),s.top('whip'),s.fin('spice')],
   d:'Autumn in a cup, with the dust on top where you smell it first.',
   note:'Sauces are thicker than syrups. Give the pump its full stroke or the count is off.'},
  {id:'chai', m:'cafe', n:'Chai Tea Latte', code:'CH', t:'hot', lv:1, lids:HOTLID, b:[s.pump('chai',P.hot),s.fill('water',.45),s.steam('two','latte'),s.pour(1)],
   d:'Spiced black tea concentrate, a splash of hot water, steamed milk. No espresso to pull.',
   note:'The hot water opens up the concentrate before the milk goes in.'},
  {id:'fog', m:'cafe', n:'London Fog', code:'LF', t:'hot', lv:2, lids:HOTLID, b:[s.bag('earl'),s.pump('vanilla',P.half),s.fill('water',.5),s.steam('two','latte'),s.pour(0)],
   d:'Earl Grey steeped strong, sweetened with vanilla, finished with steamed milk.',
   note:'Bag first, then water straight onto it. Half the cup of water brews it strong enough to stand up to milk.'},
  {id:'icmac', m:'cafe', n:'Iced Caramel Macchiato', code:'ICM', t:'cold', lv:1, lids:FLAT, b:[s.pump('vanilla',P.lessIced),s.fill('two',.58),s.ice(3),s.shots(SH.iced),s.fin('dcar')],
   d:'Layered on purpose: white at the bottom, dark at the top, caramel over the ice.',
   note:'Ice goes in before the shots. It slows the espresso down so it floats instead of sinking.'},
  {id:'iwm', m:'cafe', n:'Iced White Mocha', code:'IWM', t:'cold', lv:2, lids:DOME, b:[s.pump('white',P.sauceIced),s.shots(SH.iced),s.fill('two',.62),s.ice(3),s.top('whip')],
   d:'White chocolate and espresso, chilled, with whipped cream.',
   note:'Pour the hot shots straight onto the cold sauce. That is the only heat it gets, and sauce will not melt in cold milk.'},
  {id:'bsos', m:'cafe', n:'Brown Sugar Oat Shaken Espresso', code:'BSO', t:'cold', lv:3, lids:FLAT, b:[s.pump('brown',P.iced),s.fin('cinn'),s.shots(SH.more),s.ice(3),s.shake(),s.fill('oat',.92)],
   d:'Shots, brown sugar and cinnamon shaken hard over ice, then topped with oat milk.',
   note:'Shaking is the whole drink. It chills the shots fast and whips air into them.'},
  {id:'vcb', m:'cafe', n:'Vanilla Cream Cold Brew', code:'VCB', t:'cold', lv:1, lids:FLAT, b:[s.pump('vanilla',P.one),s.fill('coldbrew',.6),s.ice(3),s.fill('cream',.94)],
   d:'Slow-steeped coffee with a slow pour of vanilla sweet cream.',
   note:'Pour the cream over the ice last and do not stir. The clouds are the point.'},
  {id:'sccb', m:'cafe', n:'Salted Caramel Cold Brew', code:'SCB', t:'cold', lv:2, lids:FLAT, b:[s.pump('caramelS',P.one),s.fill('coldbrew',.62),s.ice(3),s.top('sfoam')],
   d:'Cold brew with a thick salted caramel cold foam.',
   note:'Cold foam is spun from cold cream without steam. Leave a finger of room for it.'},
  {id:'berry', m:'cafe', n:'Strawberry Lemonade Cooler', code:'SL', t:'cold', lv:2, lids:FLAT, b:[s.pump('straw',P.iced),s.fill('lemonade',.62),s.fin('fruit'),s.ice(3),s.shake()],
   d:'Strawberry, lemonade and real fruit, shaken until it frosts the tin.',
   note:'Fruit goes in before the shake so it breaks up and colours the drink.'},
  {id:'cblend', m:'cafe', n:'Caramel Blended Coffee', code:'CBC', t:'cold', lv:3, lids:DOME, b:[s.pump('caramelS',P.less),s.fill('coffee',.25),s.fill('two',.52),s.ice(3),s.blend(),s.top('whip'),s.fin('dcar')],
   d:'Coffee, milk, caramel and ice blended smooth, whip and drizzle on top.',
   note:'Liquids first so the blades catch. Stop when it is smooth: keep going and you are melting ice.'},
  // ---- The drive-up side
  {id:'golden', m:'drive', n:'Golden Retriever', code:'GR', t:'hot', lv:1, lids:HOTLID, b:[s.pump('vanilla',P.less),s.pump('caramel',P.half),s.shots(SH.dbl),s.steam('half','latte',145),s.pour(0),s.fin('dcar')],
   d:'The stand\'s best seller: a vanilla caramel breve. Breve means half-and-half in place of milk.',
   note:'Half-and-half has more fat and foams less, so start stretching right away.'},
  {id:'igolden', m:'drive', n:'Iced Golden Retriever', code:'IGR', t:'cold', lv:1, lids:DOME, b:[s.pump('vanilla',P.less),s.pump('caramel',P.half),s.shots(SH.dbl),s.fill('half',.64),s.ice(3),s.top('soft'),s.fin('dcar')],
   d:'The same breve over ice under marshmallow soft foam.',
   note:'Soft foam is sweet and heavy. Put the drizzle on top of it, not under it.'},
  {id:'squirrel', m:'drive', n:'The Squirrel Chaser', code:'SQ', t:'hot', lv:2, lids:HOTLID, b:[s.pump('mocha',P.half),s.pump('macadamia',P.less),s.shots(SH.dbl),s.steam('half','latte',145),s.pour(0)],
   d:'Chocolate macadamia breve. Rich, nutty and hard to let go of.',
   note:'Two flavours means fewer pumps of each. Full pumps of both would bury the coffee.'},
  {id:'setter', m:'drive', n:'The Irish Setter', code:'IS', t:'hot', lv:1, lids:HOTLID, b:[s.pump('irish',P.hot),s.shots(SH.dbl),s.steam('half','latte',145),s.pour(1)],
   d:'Irish cream breve. Smooth, lightly sweet, no alcohol in it.',
   note:'One syrup, two shots, half-and-half. A good place to practise breve foam.'},
  {id:'lab', m:'drive', n:'The Chocolate Lab', code:'CL', t:'hot', lv:2, lids:['sleeve','dome'], b:[s.pump('caramel',P.less),s.shots(SH.dbl),s.steam('choc','flat',145),s.pour(0),s.top('whip'),s.fin('dmoc')],
   d:'A caramel mocha made the drive-up way, with steamed chocolate milk.',
   note:'The chocolate is already in the milk. Do not add chocolate sauce as well.'},
  {id:'coco', m:'drive', n:'Iced Coco Pup', code:'CP', t:'cold', lv:2, lids:DOME, b:[s.pump('coconut',P.iced),s.shots(SH.dbl),s.fill('choc',.64),s.ice(3),s.top('whip')],
   d:'Coconut mocha over ice. Tastes like a candy bar on a hot day.',
   note:'Chocolate milk settles while it sits, so give the jug a swirl before you pour.'},
  {id:'zoomies', m:'drive', n:'Double Zoomies', code:'DZ', t:'cold', lv:3, lids:FLAT, b:[s.pump('vanilla',P.iced),s.shots(SH.zoom),s.fill('choc',.68),s.ice(3)],
   d:'A vanilla mocha with two extra shots. For people with a very long drive.',
   note:'More than two shots means more than one basket. Knock out, wipe, and dose again for each.'},
  {id:'westie', m:'drive', n:'The Westie', code:'WW', t:'hot', lv:2, lids:HOTLID, b:[s.pump('white',P.less),s.pump('hazelnut',P.half),s.shots(SH.dbl),s.steam('half','latte',145),s.pour(1)],
   d:'White chocolate and hazelnut breve.',
   note:'White chocolate sauce goes in first, so the shots can melt it.'},
  {id:'bluefetch', m:'drive', n:'Blue Fetch', code:'BF', t:'cold', lv:1, lids:DOME, b:[s.ice(3),s.pump('bluerazz',P.less),s.pump('coconut',P.half),s.fill('fetch',.9),s.top('soft')],
   d:'Blue raspberry and coconut energy soda under soft foam. No coffee at all.',
   note:'Ice first, and pour the soda down the side. Falling straight onto ice knocks the bubbles out.'},
  {id:'sunset', m:'drive', n:'Sunset Fetch', code:'SF', t:'cold', lv:2, lids:DOME, b:[s.pump('straw',P.half),s.ice(3),s.pump('peach',P.half),s.fill('fetch',.9),s.top('softs'),s.fin('pop')],
   d:'Strawberry and peach energy soda, strawberry soft foam, popping candy.',
   note:'Candy goes on at the last second. It starts popping the moment it gets wet.'},
  {id:'freeze', m:'drive', n:'Frozen Fetch', code:'FF', t:'cold', lv:2, lids:DOME, b:[s.pump('bluerazz',P.less),s.pump('peach',P.half),s.fill('fetch',.55),s.ice(3),s.blend(),s.top('whip')],
   d:'Energy soda blended into a slush.',
   note:'Bubbles expand in a blender. Never fill it past half with anything fizzy.'},
];
const DR = Object.fromEntries(DRINKS.map(d=>[d.id,d]));
const MENUS = {cafe:{n:'The Café', d:'Corner coffeehouse classics'}, drive:{n:'The Drive-Up', d:'Breves, foams and energy sodas'}};

const LIDS = {sleeve:'Paper sleeve', sip:'Sip lid', flat:'Flat cold lid', dome:'Dome lid'};

// Targets for craft. lo..hi is full marks; it fades to zero over 'f' outside that.
const T = {
  dose:{2:{v:18,lo:17.6,hi:18.4,f:2.5},1:{v:9,lo:8.7,hi:9.3,f:1.8}},
  tamp:{lo:27,hi:34,f:14},
  time:{lo:25,hi:30,f:10},
  yieldStd:{2:{v:36,lo:33.5,hi:38.5,f:12},1:{v:18,lo:16.5,hi:19.5,f:7}},
  yieldRis:{2:{v:24,lo:21.5,hi:26.5,f:10},1:{v:12,lo:10.5,hi:13.5,f:5}},
  foam:{flat:{v:12,lo:6,hi:17,f:16,n:'barely any foam'},latte:{v:25,lo:18,hi:32,f:18,n:'a thin, silky foam'},capp:{v:55,lo:45,hi:66,f:24,n:'deep foam, about half the cup'}},
  shake:{lo:10,hi:22,f:9},
  blend:{lo:18,hi:26,f:12},
  top:{lo:.75,hi:1.15,f:.55},
  drz:{lo:.7,hi:1.3,f:.6},
};

// Why each move matters. Shown in Easy, and in the handbook.
const WHY = {
  cup:'Hot drinks go in paper and iced drinks in clear plastic. The size sets every count after this.',
  pump:'One pump is one full press. Half presses are how drinks end up tasting different every day.',
  grind:'Coffee is weighed because a gram either way changes the whole shot.',
  tamp:'Level first. Water takes the easy way through a lopsided bed and the shot runs thin.',
  brew:'Aim for about twice as much espresso as dry coffee, in 25 to 30 seconds. Faster tastes sour, slower tastes bitter.',
  brewRis:'Same dose, less water. Stop around 24 grams from a double.',
  knock:'Empty the basket while it is hot. Old grounds turn the next shot bitter.',
  pitcher:'Stop near the bottom of the spout. Milk needs room to grow.',
  steam:'Air goes in early, while the milk is under 100°F. After that, sink the tip and let it spin.',
  swirl:'A tap bursts the big bubbles and a swirl folds the foam back in. It should look like wet paint.',
  wipe:'Milk bakes onto the wand in seconds. Wipe it, then purge it, every time.',
  pour:'Start high so milk slips under the crema. Get close to the surface to let the foam float out.',
  pourShots:'Use shots soon after they land. They cool quickly and the crema fades.',
  fill:'Watch the lines on the cup. Too full and there is no room for what comes next.',
  bag:'The bag goes in before the water so it starts steeping at once.',
  ice:'Three scoops in the scoop that matches the cup. Short ice means a warm drink by the second sip.',
  shake:'At least ten hard shakes. You are chilling it and whipping in air.',
  blend:'Blend until the sound goes smooth and even, then stop.',
  top:'Foam and whip sit on top. Make a neat cap that fits under the lid.',
  fin:'A light paw. Finishing touches are smelled and seen before they are tasted.',
  lid:'Press until it clicks all the way round, then check the seam is away from the sip hole.',
  pass:'Look it over, turn the cup the right way, ring the bell.',
};

const HANDBOOK = [
  ['The shot','18 grams of coffee in, about 36 grams of espresso out, in 25 to 30 seconds. Change one thing at a time. If it runs fast and sour, grind finer. If it drags and tastes bitter, grind coarser.'],
  ['The milk','Three parts: stretch, spin, stop. Stretch with the tip just at the surface until the milk feels body-warm. Sink the tip and spin it smooth. Stop around 140 to 155°F. Past 170°F it scalds and loses its sweetness.'],
  ['Foam by drink','Flat white and mocha: almost none. Latte: about a finger. Cappuccino: about half the cup.'],
  ['Breve','Half-and-half in place of milk. Richer and slower to foam, and it tastes best a little cooler, around 145°F.'],
  ['Counting pumps','Hot: 3, 4, 5 for small, medium, large. Iced: 3, 4, 6, because the large iced cup is bigger. Macchiatos drop one. Two-flavour drinks split the count.'],
  ['Counting shots','Most hot drinks here: 1, 2, 2. Iced: 1, 2, 3. Americanos and shaken espressos: 2, 3, 4. Drive-up breves: 2, 2, 4.'],
  ['Order of build','Flavour, shots, milk, ice, topping, for most of the menu. Macchiatos flip it so the shots land last. Ask what should be on top, and that goes in last.'],
  ['Latte art','Pour from high until the cup is a bit over half full. Then drop the spout right to the surface. Hold still for a heart. Rock side to side for a leaf.'],
  ['Clean as you go','Knock out the basket, wipe and purge the wand. The judges notice, and the next drink tastes better.'],
  ['House rules','These are this bar\'s own house recipes, built the way big coffeehouse and drive-thru chains build theirs. Every real shop keeps its own numbers. And none of it is for dogs: coffee and chocolate are both toxic to them. Kohi works for treats.'],
];

const RANKS = [[0,'Trainee'],[60,'Cup stacker'],[160,'Barista'],[340,'Milk whisperer'],[600,'Shift lead'],[950,'Head barista'],[1500,'Legend of the bar']];

// Outfits: bought with tips.
const SHOP = {
  coat:[['red','Red',0],['sesame','Sesame',20],['cream','Cream',35],['tan','Black and tan',50]],
  bandana:[['#7f9150','Sage',0],['#c3202b','Cherry',10],['#2f6fb0','Denim',10],['#f2b632','Marigold',15],['#f2a0b5','Sakura',15]],
  apron:[['#55504b','Slate',0],['#2c4a3b','Forest',10],['#7a3b22','Saddle',15],['#26344f','Navy',15],['#efe4cd','Linen',20]],
  machine:[['#c0141f','Cherry red',0],['#f0e7d6','Ivory',30],['#1f5f5b','Teal',30],['#1b1b1d','Midnight',40],['#e9a5b2','Blossom',45]],
};
