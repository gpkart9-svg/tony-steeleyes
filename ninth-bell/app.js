(()=>{var Kl={words:"auto",pace:"normal",keyboard:"auto",hints:"on",sound:.8,music:.6,vibration:!0,quality:"auto",brightness:"normal",flashes:"on",textSize:"normal"},ln={letters:{name:"Letters",blurb:"Single letters and tiny words. Best on a phone.",sample:"k  ox  fog",tiny:[1,1],small:[1,1],mid:[1,2],big:[2,3],huge:[3,4],maxActive:5},short:{name:"Short",blurb:"Two to five letters. Quick thumbs.",sample:"eel  rope  ghost",tiny:[1,1],small:[2,3],mid:[3,4],big:[4,5],huge:[5,6],maxActive:4},standard:{name:"Standard",blurb:"Everyday words. Good on a keyboard or a fast thumb.",sample:"lantern  shadow",tiny:[1,2],small:[3,4],mid:[4,6],big:[6,7],huge:[7,10],maxActive:4},long:{name:"Long",blurb:"Long words and whole phrases. For a real keyboard.",sample:"the fog remembers your name",tiny:[2,3],small:[4,5],mid:[6,8],big:[9,12],huge:"phrase",maxActive:4}},jl=["letters","short","standard","long"],Yn={gentle:{name:"Gentle",speed:.72,lunge:2.4,time:1.45,flames:5},normal:{name:"Normal",speed:1,lunge:1.7,time:1,flames:4},grim:{name:"Grim",speed:1.28,lunge:1.25,time:.78,flames:3}},Ql=6,Vi={walker:{role:"mid",speed:1.2,h:1.75,score:100},runner:{role:"small",speed:3,h:1.7,score:120},crawler:{role:"small",speed:2,h:.6,score:110},brute:{role:"big",speed:.85,h:2.5,score:220},thrower:{role:"mid",speed:1.1,h:1.8,score:160},flyer:{role:"tiny",speed:3.4,h:.4,score:60}},ec=[{segs:[[30,0,0],[22,35,0],[28,0,0],[22,-50,0],[120,0,0]],half:5.5},{segs:[[24,0,0],[12,90,0],[26,0,0],[12,-90,0],[22,0,0],[12,-90,0],[110,0,0]],half:4.2},{segs:[[30,0,0],[24,40,0],[20,-40,0],[26,0,0],[110,0,0]],half:4.6},{segs:[[26,0,0],[10,90,0],[24,0,0],[10,90,0],[20,0,0],[10,-90,0],[110,0,0]],half:3.4},{segs:[[14,0,0],[10,0,5],[6,90,0],[12,0,6],[6,90,0],[12,0,6],[6,90,0],[12,0,6],[6,90,0],[10,0,5],[6,90,0],[20,0,0],[90,0,0]],half:3}],vt=(s,e,t=13,n=.9)=>({k:s,n:e,d:Math.min(t,13),delay:n});function tc(s){let e=s,t=i=>s*5+i,n=[];return n.push(["text","start"]),n.push(["move",10]),n.push(["wave",[vt("walker",3,13,1.3)]]),n.push(["move",12,[["oil",.6,1]]]),n.push(["wave",[vt("walker",3+(e>>1),14,1.1),vt("crawler",1+(e>1?1:0),11,2.4)]]),n.push(["move",10,[["page",.55,-1,t(0)]]]),n.push(["wave",[vt("runner",2,15,1.4),vt("walker",2+(e>>1),13,1)]]),n.push(["move",10]),n.push(["text","mid1"]),n.push(["rescue",s]),n.push(["move",12,[["hush",.5,1],["page",.85,-1,t(1)]]]),n.push(["wave",[vt("thrower",1+(e>2?1:0),14,1.5),vt("walker",3,13,1.4),vt("runner",e>0?1:0,15,2.5)]]),n.push(["move",10,[["coin",.5,1]]]),n.push(["swarm",6+e]),n.push(["move",10,[["page",.6,1,t(2)]]]),n.push(["wave",[vt("crawler",2+(e>>1),12,.9),vt("walker",3,14,1),vt("thrower",e>1?1:0,15,3)]]),n.push(["move",8]),n.push(["text","mid2"]),n.push(["challenge",{need:8+e*2,time:30,kinds:e>1?["walker","runner","crawler"]:["walker","crawler"]}]),n.push(["move",12,[["oil",.45,-1],["page",.8,1,t(3)]]]),n.push(["wave",[vt("brute",1,15,0),vt("walker",3+(e>>1),13,1.3),vt("crawler",e>1?2:1,11,2.2)]]),n.push(["move",10,[["coin",.4,-1]]]),n.push(["swarm",5+e]),n.push(["wave",[vt("runner",2+(e>>1),15,1),vt("thrower",1,14,2.5),vt("walker",3+(e>2?1:0),13,1.2),vt("brute",e>1?1:0,16,4)]]),n.push(["move",12,[["page",.6,1,t(4)]]]),n.push(["wave",[vt("brute",1+(e>2?1:0),15,2),vt("runner",2,15,1.2),vt("walker",3,13,1),vt("crawler",2,11,1.5)]]),n.push(["move",12,[["oil",.5,1]]]),n.push(["text","boss"]),n.push(["boss",s]),n}var sr={oil:{role:"mid",score:150},hush:{role:"mid",score:150},coin:{role:"big",score:500},page:{role:"mid",score:300}};var rr=class{constructor(e){this.half=e.half;let t=[0],n=[0],i=[0],r=[0],o=0,a=0,l=0,c=0;for(let[h,u,d]of e.segs){let f=Math.max(1,Math.round(h/.5)),m=u*Math.PI/180/f,y=d/f;for(let p=0;p<f;p++)c+=m/2,o+=-Math.sin(c)*.5,l+=-Math.cos(c)*.5,c+=m/2,a+=y,t.push(o),n.push(a),i.push(l),r.push(c)}this.xs=t,this.ys=n,this.zs=i,this.hs=r,this.length=(t.length-1)*.5}at(e,t=0,n={}){let i=Math.max(0,Math.min(this.xs.length-1.001,e/.5)),r=Math.floor(i),o=i-r,a=this.hs[r]+(this.hs[r+1]-this.hs[r])*o,l=this.xs[r]+(this.xs[r+1]-this.xs[r])*o,c=this.ys[r]+(this.ys[r+1]-this.ys[r])*o,h=this.zs[r]+(this.zs[r+1]-this.zs[r])*o;return n.x=l+Math.cos(a)*t,n.y=c,n.z=h-Math.sin(a)*t,n.h=a,n}heading(e){return this.at(e).h}};var Nu=`
an at be by do go he if in is it me my no of on or so to up us we ox ax ah oh hi yo
act add age ago aid aim air all and ant any ape arc arm art ash ask ate awe axe bad bag ban bar bat bay bed bee beg bet bib big bin bit bog bow box boy bud bug bun bus but buy cab can cap car cat cob cod cog cot cow cry cub cup cut dab dam day den dew did dig dim dip dog dot dry due dug dye ear eat ebb eel egg elf elk elm emu end era eve ewe eye fan far fat fed fee fen few fig fin fir fit fix flu fly foe fog for fox fry fun fur gap gas gel gem get gig gin gnu god got gum gut guy gym had ham has hat hay hen her hew hid him hip his hit hog hop hot how hub hue hug hum hut ice icy ill imp ink inn ion ire irk ivy jab jam jar jaw jay jet jig job jog jot joy jug keg ken key kid kin kit lab lad lag lap law lay led leg let lid lie lip lit log lot low lug mad man map mat maw may men met mid mix mob mod mop mow mud mug nab nag nap net new nib nil nip nod nor not now nun nut oak oar oat odd ode off oft oil old one opt orb ore our out owe owl own pad pal pan pat paw pay pea peg pen pet pie pig pin pit ply pod pop pot pry pub pun pup put rag ram ran rap rat raw ray red rib rid rig rim rip rob rod roe rot row rub rug rum run rut rye sad sag sap sat saw say sea see set sew shy sip sir sit six ski sky sly sob sod son sow soy spa spy sty sub sum sun sup tab tag tan tap tar tea ten the tie tin tip toe ton too top tow toy try tub tug two urn use van vat vet via vow wad wag war was wax way web wed wet who why wig win wit woe won wry yak yam yap yaw yen yes yet yew you zap zip zoo
able ache acid acre aged airy ajar alarm alas also amid arch area army aunt auto avid away axle back bait bake bald bale ball band bank bare bark barn base bath bead beak beam bean bear beat bell belt bend best bike bill bind bird bite blot blow blue blur boat body bold bolt bone book boot bore boss both bowl brim brow bulb bulk bull bump burn bury bush busy cage cake calf call calm came camp cane cape card care cart case cash cast cave cell chin chip chop cite city clam clap claw clay clip clog club clue coal coat code coil coin cold colt comb come cone cook cool cope copy cord core cork corn cost cove crab crew crop crow cube cuff curb cure curl damp dare dark darn dart dash dawn days dead deaf deal dear deck deed deep deer dent desk dial dice dine dirt dish dive dock does dome done doom door dose dove down doze drag draw drip drop drum dual duck dull dune dusk dust duty each earn ease east easy echo edge else envy epic even ever evil exit face fact fade fail fair fall fame fang farm fast fate fawn fear feast feed feel fell felt fern file fill film find fine fire firm fish fist five flag flak flap flat flaw flea fled flip flit flock flow foam fold folk fond font food fool foot fork form fort foul four fowl free frog from fuel full fume fuse gait gale game gang gate gave gaze gear germ gift gild gill give glad glee glow glue gnaw goal goat gold golf gone good gown grab gray grew grim grin grip grit grow gulf gull gust hail hair half hall halt hand hang hard harm harp hash haste hate haul have hawk haze head heal heap hear heat heel held helm help herb herd here hero hide high hike hill hilt hint hive hold hole holy home hood hook hope horn hose host hour howl huge hull hump hung hunt hurl hurt hush hymn icon idea idle inch iron isle item jade jail jest join joke jolt jump just keen keep kelp kept kick kind king kiss kite knee knew knit knob knot know lace lack lady laid lake lamb lame lamp land lane lard lark lash last late lava lawn lazy lead leaf leak lean leap left lend lens less liar lice lick life lift like lily limb lime limp line link lint lion list live load loaf loan lock loft lone long look loom loop lord lore lose loss lost loud love luck lull lump lung lure lurk lush mail main make male mall malt mane many mare mark mash mask mass mast mate maze meal mean meat meek meet melt memo mend menu mere mesh mild mile milk mill mind mine mint mist mitt moan moat mock mode mold mole monk mood moon moor more moss most moth move much mule muse must mute myth nail name nape navy near neat neck need nest news next nice nine node none noon norm nose note noun nude oath obey odor omen once only onto ooze open oval oven over pace pack page paid pail pain pair pale palm pane park part pass past path pave peak pear peat peel peer pest pick pier pike pile pine pink pipe plan play plea plot plow plug plum plus poem poet pole poll pond pony pool poor pore pork port pose post pour pray prey prop prow pull pulp pump pure push quay quit quiz race rack raft rage raid rail rain rake ramp rang rank rare rash rate rave read real reap rear reed reef reel rely rent rest rice rich ride rift rind ring rink riot rise risk road roam roar robe rock rode role roll roof room root rope rose rosy rude ruin rule rung rush rust sack safe sage said sail sake salt same sand sane sang sank seal seam seat seed seek seem seen self sell send sent shed ship shoe shop shot show shut sick side sift sigh sign silk sill silo sing sink site size skid skin skip slab slam slap sled slid slim slip slit slot slow slug snag snap snow soak soap soar sock soda sofa soft soil sold sole some song soon soot sore sort soul soup sour span spin spit spot spur stab stag star stay stem step stew stir stop stub such suit sulk sung sunk sure surf swan sway swim tack tail take tale talk tall tame tank tape task team tear tell tend tent term test text than that thaw them then they thin this thud thus tick tide tidy tile till time tint tiny tire toad told toll tomb tone took tool torn toss tour town trap tray tree trim trip true tube tuck tune turn tusk twig twin type ugly undo unit upon urge used vain vale vane vase vast veil vein verb very vest veto view vine void vole vote wade wage wail wait wake walk wall wand want ward warm warn warp wary wash wasp watt wave wavy weak wear weed week weep weld well went were west what when whim whip wick wide wife wild will wilt wind wine wing wink wipe wire wise wish wisp with woke wolf womb wood wool word wore work worm worn wove wrap wren yard yarn yawn year yell yoke yolk your zero zinc zone
about above abyss acorn actor adapt adobe adult after again agent agile aglow agree ahead aisle alarm album alert algae alike alive alley allow alone along aloud altar amber amble ample angel anger angle ankle annex anvil apart apple apron arbor arena argue arise armor aroma arrow ashen aside asked atlas attic audio avoid awake award aware awful bacon badge bagel baker banjo barge basil basin batch bathe beach beard beast began begin being belly below bench berry birch black blade blame blank blast blaze bleak blend bless blind blink bliss block bloom blown bluff blunt blurt blush board boast bonus boost booth bound brace braid brain brake brand brass brave bread break brick bride brief brine bring brink brisk broad broil broke brook broom broth brown brush buggy build built bulge bunch bunny burly burnt burst cabin cable cadet camel canal candy canoe caper cargo carol carry carve catch cause cedar chain chair chalk champ chant chaos charm chart chase cheap check cheek cheer chess chest chick chief child chill chime chirp choir chord chore chose cider cigar civic claim clamp clash clasp class clean clear cleft clerk click cliff climb cling cloak clock close cloth cloud clown coach coast cobra cocoa colon color comet comic coral couch cough count court cover crack craft crane crank crash crate crawl craze creak cream creek creep crest crisp croak crook cross crowd crown crude cruel crumb crush crust crypt cubic curly curve cycle daily dairy daisy dance dated dealt decay decoy delay delta dense depth derby devil diary dimly diner dingy dirty ditch dizzy dodge doing donor doubt dough dowel dozen draft drain drake drama drank drape drawn dread dream dress dried drift drill drink drive droll drone droop drove drown dusty dwell eager eagle early earth easel eaten eerie eight elbow elder elect elegy elite elope ember empty enemy enjoy enter entry equal error essay event every exact exile exist extra fable faint fairy faith false fancy fatal fault feast fence ferry fetch fever fiber field fiend fifth fifty fight final first flail flame flank flare flash flask fleet flesh flick fling flint float flood floor flora flour fluid flung flush flute focus foggy folly force forge forth forty forum found frail frame frank fraud freak fresh friar fried frill frisk frock frond front frost froze fruit fudge fungi funny gauze gavel ghost giant given gland glare glass glaze gleam glide glint gloom glory gloss glove gnash gnome goose gorge gourd grace grade grain grand grant grape grasp grass grate grave gravy graze great greed green greet grief grill grime grind groan groom grope gross group grove growl grown gruel gruff grunt guard guess guest guide guild guilt gully gusto habit haunt haven hazel heard heart heath heavy hedge heist hello hence heron hinge hippo hitch hoard hoist holly honey honor horse hotel hound house hover human humid humor hurry husky hymns icing icily igloo image inlet inner irony ivory jelly jewel joint joust judge juice jumpy kayak knack knead kneel knife knock known label lance large laser latch later laugh layer leafy learn lease leash least leave ledge lemon level lever light lilac limit linen liner lodge lofty logic loose lucky lunar lunch lurch lyric magic major maker manor maple march marsh match mayor medal mercy merit merry metal midst might mimic mince minor minty mirth misty model moist money month moody moose moral mossy motel motor motto mound mount mourn mouse mouth mover movie muddy mural murky music musty naive nasty naval nerve never newly night ninth noble noise north notch novel nurse nymph oaken ocean offer often olive onion onset opera orbit order organ other otter ought ounce outer owner oxide paddy paint panel panic paper parch party pasta patch pause peace peach pearl pedal penny perch peril petal phase phone photo piano piece pilot pinch piper pitch pivot pixel pizza place plaid plain plane plank plant plate plaza plead pleat pluck plumb plume plump plunge poach point poker polar porch pouch pound power press price pride prime print prior prism prize probe prone proof prose proud prowl prune psalm pulse punch pupil puppy purse quail quake qualm query quest quick quiet quill quilt quota quote radar radio rainy raise rally ranch range rapid raven reach react ready realm rebel recap reign relax relic remix repay reply rider ridge rifle right rigid rinse ripen risen risky rival river roast robin robot rocky rogue roost rough round route rover royal rugby ruler rumor rusty sable saint salad salty salve sandy satin sauce scald scale scalp scant scare scarf scene scent scoff scold scone scoop scope score scorn scout scowl scrap scrub sedan sense serve seven shack shade shady shaft shake shaky shall shame shape share shark sharp shawl sheaf shear sheen sheep sheer sheet shelf shell shift shine shiny shire shirt shock shone shore short shout shove shown shrub shrug sight sigma silky silly since sinew siren sixth sixty skate skull slate sleek sleep sleet slept slice slide slime sling slope slosh sloth slump slush small smart smash smear smell smile smirk smith smock smoke snack snail snake snare sneak sniff snore snout snowy sober solar solid solve sonar sorry sound south space spade spare spark spawn speak spear speck spell spend spent spice spicy spike spill spine spire spite splat split spoke spoon sport spout spray spree sprig spurt squad squat squid stack staff stage stain stair stake stale stalk stall stamp stand stare stark start stash state steam steel steep steer stern stick stiff still sting stink stoic stole stomp stone stood stool stoop store stork storm story stout stove straw stray strip strut stuck study stuff stump stung stunt style sugar suite sunny super surge swamp swarm swear sweat sweep sweet swell swept swift swing swirl sword swore sworn table taken talon tango taper tardy taunt teach tease teeth tempo tense tenth thank theft their theme there these thick thief thigh thing think third thorn those three threw throb throw thumb thump tiara tidal tiger tight timer timid titan toast today token tonic tooth topic torch total touch tough towel tower toxic trace track trade trail train trait tramp trash tread treat trend trial tribe trick tried troll troop trout truck truly trunk trust truth tulip tumor tutor twice twine twirl twist udder ultra uncle under undue unfit union unite unity until upper upset urban usage usher usual utter vague valid valor value valve vapor vault venom venue verge verse vicar video vigil vigor villa vinyl viola viper virus visit visor vital vivid vocal vodka voice voter vouch vowel wafer wager wagon waist waltz watch water weary weave wedge weird whale wharf wheat wheel where which whiff while whine whirl whisk white whole whose widen widow width wield windy witch witty woken woman woods woody world worry worse worst worth would wound woven wrath wreck wrist write wrong wrote yacht yearn yeast yield young youth zebra
absent accept access accord across action active actual advice afford afraid agenda almost always amount anchor animal annual answer anyone anyway appeal appear arcade argued around arrive artist ascend asleep aspect assist assume attach attack attend august author autumn avenue awaken bakery ballad bamboo banner barely barrel basket battle beacon beauty become before behalf behave behind belong beside better beyond binder biscuit bishop bitter blanket blazer blight blinds blithe bloody bobbin bodily boiler bonnet border borrow bottle bottom bounce bounty branch breath breeze bridge bright brittle broken bronze brooch bubble bucket buckle budget bundle burden bureau burrow button bygone cabbage cactus called camera candle canopy canvas carbon career carpet carton casket castle casual cattle caught causal cellar cement center chalet chance change chapel charge cheese cherry chisel choice chorus chosen church cinder circle citrus clever client climax clinic closet clumsy clutch cobweb coffee coffin collar column combat comedy common copper corner cotton county cougar couple course cousin cradle crater crayon create credit crisis critic crouch crutch cuddle cursed custom dagger damage dampen danger daring debris decade decide deeper defeat defend degree demand depart depend deputy desert design desire detail detour device devour dialog differ dimmer dinner direct divide docile doctor domain donkey double dragon drawer dreary driven drover duffel during easily eating effort eighth either eleven embark emblem emerge empire employ enable endure energy engine enough ensure entire escape estate evolve exceed except excuse expand expect expert export extend fabric facade factor fading fairly falcon fallen family famous farmer faster father fathom faucet feeble fellow fender ferret fiddle fierce figure filter finger finish flight flimsy floral flower fluent flurry follow forest forget formal fossil foster fourth frenzy fridge friend fright frozen fumble funnel futile gadget gallon galore gamble garage garden garlic gather gentle ghosts giggle ginger glider global gloomy goblet goblin golden gospel gossip govern gravel grieve grotto ground growth guitar gutter hammer hamper handle hanger harbor hardly harvest hatred hazard header health hearth heaven height helmet hermit hidden hollow honest hoodie hornet horror hunger hunter hurdle hurled hustle hybrid icicle ignite impact indeed infant inform inject inmate insect inside intent invent island itself jacket jagged jangle jersey jigsaw jingle jockey jostle jungle junior kennel kernel kettle kidney kindle kitten knight ladder lagoon lament lantern lately latter launch lawyer layout league ledger legend lender length lesson letter lights lily limber linger liquid listen little lively lizard locker lonely loosen lovely lumber lunacy magnet maiden mallet mammal manage mantle marble margin marine market marrow mascot master matter meadow medium mellow member memory menace mental merely method middle mildew miller mingle minute mirror misery mitten mobile modern modest moment monkey mortal mosaic mostly mother motion mumble murmur muscle museum muzzle myself narrow nation nature nearby nearly needle nephew nibble nickel nimble nobody noodle normal notice number object obtain occupy ocelot office offset online oppose option oracle orange orchid origin outfit outlaw oyster packet paddle palace pantry parade parcel pardon parent parlor parrot pastry pebble pencil pepper permit person pewter phrase picnic pigeon pillar pillow pirate pistol planet plaque plenty plunge pocket poetry poison police polish pollen ponder poodle potato powder praise prayer pretty prince prison profit prompt proper public puddle puffin pulley pumice puppet purple pursue puzzle quarry rabbit racket radish raffle ragged random ransom rarely rattle ravine reader really reason recall recent recipe record reduce reform refuge regard region relate relief remain remote render repair repeat report rescue resist result retire return reveal review reward rhythm ribbon riddle ripple ritual robust rocket rotten rubber rubble rudder rugged ruined runner rustle sacred saddle safety sailor salmon sample sandal saucer savage scenic school scream screen scroll season second secret select sender senior settle shadow shiver shovel shower shrimp shrine shroud signal silent silver simple singer single sister sketch skimpy slight slogan sneeze soccer social socket soften solemn sorrow source sparse speech sphere spider spinal spirit splash spoken sponge spooky spring sprout square squash stable stance static statue steady stitch strand stream street stress strict stride string stripe strong studio submit subtle suburb sudden suffer summer summit sunken sunset supper supply surely survey swivel symbol tablet tackle talent tangle target teapot temple tender tennis terror thirst thirty thread thrill throne thrown thrust ticket tiptoe tissue toffee tomato tongue toward tragic travel trophy trowel tumble tundra tunnel turkey turtle twelve twenty unfold unique unlock unseen unwind update upward useful valley velvet vendor verify vessel vision volume voyage waffle waiter walnut walrus wander wardrobe warmth wealth weapon weasel weekly weight whisky whisper wicked widely window winter wisdom within wizard wobble wonder wooden worthy wreath writer yellow zenith zipper
abandon ability absence academy account achieve acrobat actress address advance adviser airport alchemy alright amazing ancient angrily another anxiety anybody anymore apology apparel applaud approve archive arrange arrival article artwork attempt attract auction average awkward balcony bandage bargain baronet battery bedtime belfry believe beneath benefit between bicycle billion biology blanket blister blossom blunder borough bracket brewery brigade brother buffalo builder burglar butcher cabinet calcium caravan cardinal carcass careful cartoon cascade catcher caution ceiling central century certain chamber channel chapter charity chimney chorale citizen clarity classic climate closing cluster coaster collect college comfort command comment company compass complex concert conduct confirm connect consent contain content contest context control convert correct costume cottage council counter country courage crackle created creator crimson crucial cruelly crystal cuisine culture curious current curtain cushion cutlass darling daytime dealing decided declare decline deliver density deposit desktop despair dessert destiny develop diagram diamond digital dignity dilemma discuss disease dismiss display distant diverse dolphin drawing dreamer driving drought dungeon dweller dynasty eclipse economy edition elderly element elevate embrace emerald emotion empathy endless enforce engaged enhance enquire episode equally erosion essence evening evident exactly examine example excited exhibit expense explain explore express extreme factory faculty failure fashion feather feature federal feeling fiction fifteen finally finance fishing fitness flannel foliage foolish football foreign forever formula fortune forward freedom frontal fulfill furnace further gallery garment general genuine gesture getting glimmer glimpse gondola gorilla gradual grammar granite gravity grimace grocery habitat halibut hallway harmony harvest haunted heading healthy hearing heavily helpful heritage herself highway himself history hobbled holiday horizon hostage housing however hundred hunting husband illness imagine improve include initial inquiry insight inspire install instant instead intense invalid inverse invited isolate jasmine journal journey justice justify kingdom kitchen knuckle lacquer landing lantern largely laundry lawsuit leading learned leather lecture leopard liberty library license limited lineage literal loyalty machine madness magical mailbox mammoth manager mansion maritime marquee massive meaning measure medical meeting mention message midnight migrate million mineral minimum miracle mission mistake mixture monarch monitor monster morning musical mustard mystery narrows natural neither nervous network neutral nostril nothing nowhere nuclear nursery obscure observe obvious octopus officer offline opening operate opinion orbital orchard ordered organic orphan ostrich outdoor outlook outside overall overlap pacific package painter palette pancake panther parable parasol parking partial partner passage passion passive pasture patient pattern payment peacock peasant pelican penalty penguin pension percent perfect perhaps phantom pianist picture pilgrim pioneer plaster plastic platter playful pleased plumber pointer popular portion postage pottery poverty prairie predict premier prepare present prevent primary printer privacy problem process produce product program project promise prophet protect protein provide publish pudding pumpkin purpose pyramid quarter quickly radiant railway rainbow rambler readily reality realize receipt recruit reflect refrain regular related release remains removal replace reptile request require reserve resolve respect restore retreat reunion revenge rewrite rhubarb riddled roadway rooster roughly roundly routine rubbish running sadness sailing salvage sapling satchel satisfy sausage scarlet scenery scholar science scratch seaside section serpent servant serving session setting shelter sheriff shimmer shingle shuffle sidewalk silence silicon similar sincere sixteen skeleton sketchy slender slumber smuggle snorkel society soldier someone spatula special sponsor squeeze stadium stamina standby station stomach storage strange stretch student subject succeed success suggest summary sunbeam sunrise support supreme surface surgeon surplus survive suspect sustain swallow sweater swollen symptom tadpole tangent tapioca teacher tempest terrace texture theater therapy thicket thimble thinker through thunder tighten timber tonight torment tornado tourist towards tragedy trailer trainer transit trapeze treason trellis tribute trinket triumph trouble trumpet tsunami tuesday turbine twilight typical umbrella uniform unknown unusual upright upstairs utility utopia vacancy vampire vanilla variety vehicle venison veranda version veteran victory village vintage violent virtual visible visitor vitamin volcano voltage vulture wagging walking warrior wealthy weather website wedding weekend welcome welfare western whisker whistle widower willing windmill winning without witness wording workers worship wrapped writing written yardarm yearly younger zealous
`,Ou=`
abandoned absurdity accordion adventure afterglow alchemist alongside ambergris anchorage apparatus apparition arrowhead astronomy atmosphere avalanche backwater balladeer barnacles battering beachcomber beekeeper bellringer benevolent bewildered blackberry blindfold blizzard boardwalk bookshelf bottleneck breakwater brimstone butterfly calendar candlelight candlewick carnation catacombs cathedral cauldron celebrate chandelier character chocolate clockwork cobblestone collector companion condition confusion considerate constable copperplate corridors courtyard crossroads curiosity cuttlefish dangerous daydreamer december declutter delicious departure desperate detective direction discovery doorframe dragonfly driftwood drizzling earthquake efficient elsewhere embroider emergency encounter enchanted endurance enveloped equipment evergreen everybody excursion explosion fairground fathoming fingertip firelight fireplace fisherman flagstone flashlight floodgate flowerpot footlights footprint forgotten framework frostbite furniture galvanize gardening gathering gingerbread glasshouse grandfather grandmother graveyard greenhouse grindstone groundswell guardrail gunpowder handwritten harbormaster harmonica headlamp heartbeat hedgehog helicopter hereafter hibernate highlands hourglass household hurricane identical illuminate imaginary immediate important impossible incoming inkwell innocence insomnia inspector intention invisible ironworks jellyfish journeyman kerosene keyboard labyrinth lamplight lamplighter landscape lighthouse limestone lionheart longitude lullabies mackerel magnitude mainspring marigold marmalade masquerade meanwhile melancholy memorable messenger midsummer milestone millstone mischief moonlight moonstone motionless mousetrap mysterious narrative navigator nectarine neighbor nightfall nightingale nightshade nocturnal northwest notebook objection obsidian octagonal orchestra organizer otherwise overboard overgrown overnight paintbrush pancakes paperback parchment passenger patchwork peppermint perfectly persimmon pineapple pinwheel playhouse plentiful pocketwatch porcelain portrait potholder prescribe primrose procession professor promenade quicksand quicksilver raincoat rattlesnake recollect reflection remember reservoir riverbank rosewater rowboat sandcastle saltwater sanctuary scarecrow schoolyard scrapbook searchlight seashells secondhand sentiment shipwreck shoreline sideboard signature silhouette sleepwalk slumbering snowflake somewhere spearmint spiderweb spotlight springtime stargazer statement stepladder stillness stonework storehouse storyteller strawberry streetlamp submarine sunflower surrender sweetheart telescope tenderness thousands threshold thumbtack thunderclap timepiece tombstone toothbrush trapdoor treasure tremendous tributary trumpeter turnstile typewriter umbrella underfoot undertow unwritten vagabond valentine vegetable venetian waistcoat wallpaper wanderer warehouse watchtower waterfall wavelength weathervane wheelbarrow whirlpool whispering wilderness windowsill wintertime wonderland woodpecker workbench wristwatch yesterday
`,Fu=`
the fog remembers your name
keep the lamp lit
nine bells and no ringer
the tide took the long way home
do not answer the knock
something is wearing my coat
the gulls have stopped singing
count the steps going down
the lighthouse blinked twice
my shadow is running late
the kettle is whistling alone
salt on the windowsill
the clocks are all one minute fast
who left the cellar door open
the moon is low tonight
the ledger is missing a page
there is mud on the stairs
it followed me from the pier
the rain sounds like footsteps
leave the porch light on
the nets are full of letters
i heard my name in the drain
the bell rope is still swinging
the boats are rowing themselves
a candle for every window
the cannery whistle blew at midnight
fish do not blink
the conveyor never stops
punch out before the ninth hour
the boiler hums a lullaby
the ferns are leaning closer
do not water the black roses
the glass is fogging from inside
roots under the floorboards
the gardener went to sleep standing
the books are breathing
return all overdue memories
ink stains never wash out
the index lists your name
silence in the reading room
the archivist took a long lunch
every page is the last page
the stairs go up forever
the bell is heavier tonight
ring once for yes
the rope is made of whispers
nine names on the brass
dawn is almost here
the tower leans toward the sea
no one rings the ninth bell
the mailbox is full of sand
my umbrella is afraid of the rain
the soup is looking at me
please wipe your feet twice
the parrot knows too much
the piano tuned itself
a goose is following me
my socks are damp with dread
the crabs are holding a meeting
the toaster is unplugged and warm
the scarecrow moved to the porch
somebody ate the last biscuit
the cat is counting the stairs
the radio only plays static and sighs
the mirror is a little behind
i forgot what the wallpaper looked like
the attic is louder than usual
the jam jar is humming
an owl asked me the time
the welcome mat says leave
the pumpkin is grinning wider
the eels are unionizing
the lantern hates the dark too
mind the gap in the fog
the ferry runs on regret
do not feed the shadows after dark
the anchor is still dropping
the pier is longer at night
smell of tar and old pennies
the harbor is holding its breath
the tide charts are wrong again
there is a knock in the walls
cold hands on a warm handrail
the foghorn knows a second song
every window shows a different night
the doll has new shoes
the well has an echo of its own
my reflection waved first
the hallway is longer than the house
three knocks and then a fourth
the candle burned backward
the clock struck thirteen and apologized
write your name in the dust
it was only the wind this time
the dog will not go past the gate
the water is too still
listen for the second footstep
the ledger balances at dawn
`,nc=["tide pier dock rope net hull keel mast sail gull eel brine salt kelp buoy wharf ferry oar anchor harbor fog wave reef cove crab shell ship skiff dinghy barnacle lantern foghorn seawall tar plank","cog belt gear tin can lid crank valve steam boiler shift clock punch whistle siren foreman cannery conveyor rivet bolt hook press smoke vat label gauge piston lever furnace chain pulley","fern moss root vine leaf seed pod stem thorn bloom petal pollen spore pane glass frond ivy orchid bulb soil pot trowel lily rose moth mulch sapling greenhouse tendril bramble","ink page book quill shelf scroll index tome folio spine lamp desk ledger vellum stamp quiet hush reader archive margin chapter verse library inkwell bookmark binder catalog","bell rope tower stair brass toll chime clapper steeple gear wind dawn spire ladder bolt crow ring belfry rafter slate weather echo knell ringer clockwork beam mortar"],Bu=new Set("nude womb tumor vodka whisky bloody god gospel inmate lunacy madness cigar gun".split(" ")),zu=[...new Set((Nu+" "+Ou+" "+nc.join(" ")).split(/\s+/).filter(s=>/^[a-z]+$/.test(s)&&!Bu.has(s)))],Wa=Fu.split(`
`).map(s=>s.trim()).filter(s=>/^[a-z ]+$/.test(s)&&s.length>6),ic=nc.map(s=>[...new Set(s.split(/\s+/).filter(Boolean))]),Es=new Map;for(let s of zu){let e=s.length;Es.has(e)||Es.set(e,[]),Es.get(e).push(s)}function sc(s,e){let t=[];for(let n=s;n<=e;n++)Es.has(n)&&t.push(...Es.get(n));return t}var Xa="abcdefghijklmnoprstuvwy".split("");function or(s=Math.random()*2**31|0){let e=s>>>0,t=()=>{e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return t.pick=n=>n[Math.floor(t()*n.length)],t.range=(n,i)=>n+t()*(i-n),t.int=(n,i)=>n+Math.floor(t()*(i-n+1)),t}var ar=class{constructor(e,t,n){this.mode=ln[e]?e:"short",this.m=ln[this.mode],this.r=n,this.theme=ic[t]||[],this.recent=[],this.cache=new Map}range(e){return this.m[e]||this.m.mid}pool(e,t){let n=e+":"+t;return this.cache.has(n)||this.cache.set(n,sc(e,t)),this.cache.get(n)}remember(e){this.recent.push(e),this.recent.length>80&&this.recent.shift()}ok(e,t){return!this.recent.includes(e)&&!(t&&t.has(e[0]))}letter(e){for(let t=0;t<30;t++){let n=this.r.pick(Xa);if(!e||!e.has(n))return n}return this.r.pick(Xa)}pick(e,t){let n=this.range(e);if(n==="phrase"){for(let c=0;c<40;c++){let h=this.r.pick(Wa);if(this.ok(h,t))return this.remember(h),h}return this.r.pick(Wa)}let[i,r]=n;if(this.r.int(i,r)===1)return this.letter(t);let a=this.theme.filter(c=>c.length>=Math.max(2,i)&&c.length<=r),l=this.pool(Math.max(2,i),r);for(let c=0;c<60;c++){let h=a.length&&this.r()<.35?a:l,u=this.r.pick(h);if(u&&this.ok(u,t))return this.remember(u),u}return this.letter(t)}};var rc=["Saltmarrow keeps a bell in the Tollhouse tower. Nine townsfolk cast it a hundred years ago from the brass of a wrecked ship, so its voice would guide sailors home through the fog.","Tonight it rang on its own. Once. And the people who heard it began to forget their own names.","You are the Night Keeper of the Harbor Ledger. Your ward lamp burns whatever you spell. Words of light remind the Hollow who they were, and then they can rest.","Climb to the bell before it rings nine times."],vi=[{id:0,name:"Low Tide",place:"Saltmarrow Docks",toll:"The bell rings twice.",intro:"The last ferry left without you. The fog came in behind it, and something in the fog is walking up the pier.",blurb:"Rain, fog and a pier that is longer at night.",sky:["#1b2633","#0a0f18"],boss:"The Netted Widow"},{id:1,name:"Night Shift",place:"Pellow & Sons Cannery",toll:"The bell rings three times.",intro:"The cannery whistle blew at midnight, and the night shift never clocked out. The belts are still running.",blurb:"Steam, chains and a clock that never stops.",sky:["#1d2a22","#0a100c"],boss:"The Foreman of Hours"},{id:2,name:"Glasshouse",place:"The Marrow Hill Conservatory",toll:"The bell rings four times.",intro:"The conservatory glass is fogging from the inside. Roots have pushed up through the tiles, looking for warmth.",blurb:"Moonlight through broken panes. The ferns lean closer.",sky:["#14282a","#061012"],boss:"The Rootmother"},{id:3,name:"The Archive",place:"Hall of Records",toll:"The bell rings five times.",intro:"Every name in Saltmarrow was written down here once. Tonight the ink is running off the pages.",blurb:"Candles, flooded stacks and a reader who asks questions.",sky:["#2a2016","#0e0905"],boss:"The Scrivener"},{id:4,name:"The Tollhouse",place:"The Bell Tower",toll:"Dawn is close.",intro:"The stairs go up and up. Above you, the bell is swinging with no one on the rope.",blurb:"Climb the tower and answer the bell.",sky:["#2a1420","#0c0508"],boss:"The Ninth Bell"}],qa={0:{start:"The ferry is gone. The fog is not.",mid1:"Barking. Near the fish market.",mid2:"The tide charts were wrong again.",boss:"The water by the last pier is moving against the tide."},1:{start:"The belts are still running. Nobody is at them.",mid1:"Someone is shouting from the label room.",mid2:"Every clock in here is one minute fast.",boss:"Heavy footsteps. Keeping perfect time."},2:{start:"It smells like wet earth and old pennies.",mid1:"A voice under the ferns. Mr. Osei?",mid2:"Do not water the black roses.",boss:"The floor is breathing."},3:{start:"Quiet. Even the rain is quiet in here.",mid1:"Bram is still at his desk. Something is reading over his shoulder.",mid2:"The index lists my name. In fresh ink.",boss:"A pen is scratching in the dark. It knows I am here."},4:{start:"Count the steps going up. Do not count them going down.",mid1:"The lamplighter. Hale is on the landing.",mid2:"Almost there. The rope is still swinging.",boss:"Nine names on the brass. One of them is glowing."}},Ts={0:{who:"Mochi",what:"a stray Shiba on a fish crate",save:"Mochi jumps down and pads along beside you. She will bark when something comes close.",fail:"Mochi bolts into the fog, barking. She sounded more angry than scared."},1:{who:"Dot Pellow",what:"the night-shift foreman's daughter",save:'"Thank you. Here, take this oil. The boiler room keeps spares."',fail:"Dot runs for the loading door and is gone. You hear the bolt slam behind her."},2:{who:"Mr. Osei",what:"the old gardener",save:'"Roots go where it is warm. Keep your lamp high, Keeper."',fail:"Mr. Osei backs into the ferns, and the ferns close behind him."},3:{who:"Bram",what:"the archivist",save:'"The Scrivener wants questions answered. Answer honestly, and quickly."',fail:"Bram's lamp goes out. When it lights again, his chair is empty."},4:{who:"Hale",what:"the lamplighter",save:'"Nine names on the bell. Read them back to it. That is all it ever wanted."',fail:"Hale slips down the stairwell into the fog. You hope he knows the way out."}},lr={0:{intro:"The Netted Widow rises from the harbor, still waiting for a ship that will not come.",down:"The nets go slack. The Widow sinks, humming."},1:{intro:"The Foreman of Hours. He has been keeping time since the cannery fire.",down:"His clock stops at nine. He sits down for the first time in a century."},2:{intro:"The Rootmother. Everything that was planted here grew toward her.",down:"The blossoms close. The roots let go of the floor."},3:{intro:"The Scrivener. He has read every page in Saltmarrow, and he has questions.",down:"The pen drops. Every page goes blank, then fills again with names."},4:{intro:"The Ninth Bell. It wants to be answered, one name at a time.",down:"The bell swings once more, softly, and is still."}},ac=[["ada","ada merrow"],["eli","eli thorne"],["ines","ines varga"],["oren","oren calloway"],["mae","mae fenwick"],["abe","abe ashby"],["ivy","ivy locke"],["gus","gus pellow"],["nell","nell osei"]],cr=[{q:"How many times must the bell ring?",a:["nine","seven","twelve"],ok:0},{q:"What was the bell cast from?",a:["brass","iron","glass"],ok:0},{q:"What does your lamp burn?",a:["words","oil","candle"],ok:0},{q:"What grew up through the glasshouse floor?",a:["roots","bones","coins"],ok:0},{q:"What is missing from the bell?",a:["name","clapper","rope"],ok:0},{q:"Will you keep the lamp lit?",a:["yes","no","maybe"],ok:0},{q:"What do you fear most?",a:["dark","silence","mirrors"],ok:-1},{q:"What was the ship called? The Merrow's ...",a:["promise","anchor","lantern"],ok:0},{q:"Who keeps time in the cannery?",a:["foreman","gardener","widow"],ok:0},{q:"What do the Hollow forget?",a:["names","faces","roads"],ok:0}],As=[{t:"Harbor Ledger, entry one",b:"The Merrow's Promise struck the reef in fog. Forty-one souls aboard. The town took the brass from her fittings and the timber from her hull. The crew we did not take. The sea kept them."},{t:"Notice on the ferry office",b:"NO SAILINGS AFTER DARK DURING FOG. If you hear the bell from the water, do not row toward it. It is not calling you."},{t:"A fisherman's note",b:"Pulled up the nets at four bells. Full of letters. Wet paper, all the same word over and over. I could not read it. I burned the lot."},{t:"Torn tide chart",b:"Someone has written along the margin in pencil: the tide goes out twice on the night the bell rings. The second time, it takes the names with it."},{t:"Letter, never sent",b:"My dear, I stood on the last pier until the lamps went out. I will wait for you every year. I will wait until I forget why."},{t:"Cannery time card",b:"Name: (smudged). In: 11:59. Out: (blank). The card has been punched in nine hundred times."},{t:"Safety poster",b:"A TIDY LINE IS A SAFE LINE. Keep hands, sleeves and memories clear of the conveyor at all times."},{t:"Memo from management",b:"Following the boiler fire, the night shift will not be paid for the hours after midnight. The Foreman objected. The Foreman has not clocked out since."},{t:"Child's drawing",b:"A tall man with a clock for a chest, holding hands with a smaller man. Underneath, in crayon: Grandpa works late."},{t:"Boiler room log",b:"The boiler hums a lullaby when the pressure is high. The men say it is the same one their mothers sang. Every man says a different song."},{t:"Planting record",b:"Bed nine: black roses, from seed brought off the wreck. Do not water. They take what they need from the air. And from the gardener."},{t:"Visitor's card",b:"Lovely ferns. One of them followed us to the gate. My husband says it was the wind. There was no wind."},{t:"Osei's notebook",b:"Roots go where it is warm. Under the floor it is warmest beneath the old fountain. Something there is warmer than it should be."},{t:"Glazier's invoice",b:"Replaced 41 panes, all broken outward. Customer requests we stop asking why."},{t:"Pressed flower",b:"A white bloom, flat and dry, tucked into a page. On the back: picked the night the bell rang. It is still warm."},{t:"Library rule card",b:"Silence in the reading room. Return all overdue memories to the front desk. Fines are paid in years."},{t:"Index card",b:"MERROW'S PROMISE, crew of. See: (no entry). See also: (no entry). Someone has filed this card nine times."},{t:"Bram's ledger",b:"The Scrivener was a clerk who tried to write the crew's names down. He ran out of ink, then out of pages, then out of himself."},{t:"Marginal note",b:"Every page in this building is the last page of something. Read slowly."},{t:"Founding record",b:"Nine names were cast on the bell: Merrow, Thorne, Varga, Calloway, Fenwick, Ashby, Locke, Pellow, Osei. The crew was to be the tenth. The mold cracked before it could be poured."},{t:"Bell ringer's rules",b:"Ring once for a ship sighted. Twice for a ship in trouble. Nine times for nothing. Never nine times."},{t:"Scratched into the stair",b:"I counted 312 steps going up. I counted 313 going down. I did not look at the extra one."},{t:"Hale's lamp tag",b:"Lamplighter's oil, tower issue. Keep the lamp lit and the bell has no one to call."},{t:"Old rope ticket",b:"Bell rope, hemp, replaced. The old rope was found knotted into letters. The rope maker would not say what they spelled."},{t:"Unsigned prayer card",b:"Let the bell remember them, so we do not have to. Let the names be enough."}],$a={dawn:{title:"Dawn",lines:["You read the last name back to the bell, and then a tenth one: the crew of the Merrow's Promise.","The bell rings once more. It is a different sound. The fog lifts off the harbor like a sheet off a sleeping face.","Down in the town, lamps come on in the windows. People call to each other by name. Mochi is asleep across your boots.","The ledger is complete. Saltmarrow remembers."]},grey:{title:"Grey Morning",lines:["The bell goes quiet. A crack runs through the brass from rim to crown.","Morning comes grey and thin. Most of the town wakes up knowing who they are. Some do not, and walk down to the pier to wait.","You keep the lamp lit. There are still names to find."]},tenth:{title:"The Tenth Bell",lines:["The bell is still. The tower is still. The town below is very still.","You start down the stairs and count them. 312. 313.","Somewhere in the fog, a voice is calling a name. You think it might be yours.","You are almost sure."]}};var Hu=1e5,ja={letters:.95,short:.78,standard:.6,long:.46},xi=class{constructor(e,t,n,i,r=0){this.g=e,this.name=t,this.hp=n,this.maxHp=n,this.u=e.camS+i,this.v=0,this.h=r,this.state="rise",this.t=0,this.dead=!1,this.anim="rise",this.cycle=0,this.hurtT=0}set(e){this.state=e,this.t=0}time(e,t=2.2){let n=this.g;return(t+e.length*ja[n.mode])*n.pace.time}part(e,t,n,i={}){let r=this.g,o=i.u!=null?i.u:this.u,a=Object.assign({id:Hu++,kind:"part",word:e,typed:0,alive:!0,u:o,v:t,h:n,style:"boss"},i),l=r.world(o,t,n);return a.x=l.x,a.y=l.y,a.z=l.z,r.parts.push(a),r.ev("part",{p:a}),a}clearParts(){let e=this.g;for(let t of e.parts)t.alive=!1;e.parts=[],e.lock&&e.lock.kind==="part"&&(e.lock=null)}damage(e=1){let t=this.g;this.hp=Math.max(0,this.hp-e),this.hurtT=1,t.ev("bossHit",{boss:this}),t.addScore(600*e,{x:0}),this.hp<=.001&&this.die()}die(){if(this.dead)return;let e=this.g;this.dead=!0,this.anim="down",this.clearParts();for(let t of e.liveEnemies())e.killEnemy(t,!1);for(let t of e.projs)t.alive=!1;e.ev("bossDown",{boss:this}),e.addScore(3e3,null)}pos(){return this.g.world(this.u,this.v,this.h)}tick(e){this.t+=e,this.hurtT=Math.max(0,this.hurtT-e)}word(e){return this.g.newWord(e,null)}},hr=class extends xi{constructor(e){super(e,"The Netted Widow",3,14,0),this.rise=0}update(e){let t=this.g;if(this.tick(e),!this.dead)switch(this.state){case"rise":this.anim="rise",this.rise=Math.min(1,this.t/3),this.t>3.2&&this.set("cast");break;case"cast":{this.anim="attack";let n=3+(t.mode==="letters"?1:0)+Math.min(2,this.cycle),i=Math.floor(this.t/(1.1*t.pace.time));for(;(this.thrown||0)<Math.min(n,i+1);){this.thrown=(this.thrown||0)+1;let r=t.world(this.u,this.thrown%2?-1.4:1.4,2.6);t.spawnProj(r,"tiny",{style:"net"})}this.thrown>=n&&!t.projs.length&&(this.thrown=0,this.set("veil"));break}case"veil":{if(this.anim="idle",this.t>.8&&!this.veil){let n=this.word("huge");this.veil=this.part(n,0,3.3,{timer:this.time(n),T:this.time(n),style:"veil",onDone:()=>{this.veil=null,this.damage(1),this.cycle++,this.set("recoil")},onFail:()=>{this.veil=null,t.ev("scream"),t.hurt("scream",this),this.set("recoil")}})}break}case"recoil":if(this.anim="hurt",this.t>1.8){if(this.cycle%2===1&&t.activeCount()<2)for(let n=0;n<2;n++)t.spawnEnemy("walker",0,(n?1:-1)*2.2,{u:this.u-2});this.set("cast")}break}}},Ya=class extends xi{constructor(e){super(e,"The Foreman of Hours",3,13,0)}chainLen(){return{letters:4,short:5,standard:6,long:8}[this.g.mode]}update(e){let t=this.g;if(this.tick(e),!this.dead)switch(this.state){case"rise":this.anim="rise",this.t>2.8&&this.set("clock");break;case"clock":{if(this.anim="attack",!this.chain){let n=this.chainLen(),i="",r=new Set;for(;i.length<n;){let a=t.words.letter(r);r.add(a),i+=a}let o=(1.6+n*.85)*t.pace.time;this.chain=this.part(i,0,2.2,{timer:o,T:o,style:"chain",onDone:()=>{this.chain=null,t.ev("chainBreak"),this.set("card")},onFail:()=>{this.chain=null,t.ev("chainSwing"),t.hurt("chain",this),this.set("reset")}}),t.activeCount()<1+(this.cycle>0?1:0)&&t.spawnEnemy("runner",0,(t.r()<.5?-1:1)*2,{u:this.u-1})}break}case"card":{if(this.anim="idle",this.t>.5&&!this.card){let n=this.word("huge");this.card=this.part(n,0,1.7,{timer:this.time(n),T:this.time(n),style:"card",onDone:()=>{this.card=null,this.damage(1),this.cycle++,this.set("reset")},onFail:()=>{this.card=null,t.hurt("chain",this),this.set("reset")}})}break}case"reset":this.anim=this.hurtT>0?"hurt":"idle",this.t>1.8&&this.set("clock");break}}},Za=class extends xi{constructor(e){super(e,"The Rootmother",3,14,0)}update(e){let t=this.g;if(this.tick(e),!this.dead)switch(this.state){case"rise":this.anim="rise",this.t>3&&this.set("roots");break;case"roots":{if(this.anim="attack",!this.roots){this.roots=[];let n=2+(this.cycle>0?1:0);for(let i=0;i<n;i++){let r=this.word("mid"),o=this.time(r,4.5)+i*1.2,a=(i-(n-1)/2)*1.6;this.roots.push(this.part(r,a,.9,{u:t.camS+5.5+t.r()*1.5,timer:o,T:o,style:"root",onFail:()=>{t.ev("lash"),t.hurt("root",this)}}))}}this.roots.every(n=>!n.alive)&&(this.roots=null,this.set("bloom"));break}case"bloom":{if(this.anim="idle",!this.blooms&&this.t>.6){let n=[this.word("big"),this.word("big"),this.word("big")],i=(3.5+n.join("").length*ja[t.mode])*t.pace.time,r=!1,o=()=>{if(!r){r=!0,t.ev("spores"),t.hurt("spores",this);for(let a of this.blooms)a.alive=!1}};this.blooms=n.map((a,l)=>this.part(a,(l-1)*1.9,l===1?4.2:3.4,{timer:i,T:i,style:"bloom",onFail:o}))}if(this.blooms&&this.blooms.every(n=>!n.alive)){let n=this.blooms.every(i=>i.typed>=i.word.length);this.blooms=null,n&&(this.damage(1),this.cycle++),this.set("rest")}break}case"rest":this.anim=this.hurtT>0?"hurt":"idle",this.t>1.6&&this.set("roots");break}}},Ja=class extends xi{constructor(e){super(e,"The Scrivener",5,12,0),this.asked=[],this.wrong=0}update(e){let t=this.g;if(this.tick(e),!this.dead)switch(this.state){case"rise":this.anim="rise",this.t>2.6&&this.set("ask");break;case"ask":{if(this.anim="idle",!this.answers){let n=cr.map((c,h)=>h).filter(c=>!this.asked.includes(c)),i=n.length?n[Math.floor(t.r()*n.length)]:Math.floor(t.r()*cr.length);this.asked.push(i);let r=cr[i],o=(8+Math.max(...r.a.map(c=>c.length))*ja[t.mode]*1.5)*t.pace.time;t.question={q:r.q,T:o,t:o};let a=c=>{for(let h of this.answers)h.alive=!1;this.answers=null,t.question=null,r.ok<0||r.ok===c?(t.ev("answer",{ok:!0}),this.damage(1)):(this.wrong++,t.inkT=2.6,t.ev("answer",{ok:!1}),t.ev("ink"),this.damage(.5)),this.set("strike")},l=[0,1,2].sort(()=>t.r()-.5);this.answers=l.map((c,h)=>this.part(r.a[c],(h-1)*1.9,1.15,{u:this.u-3.5,style:"answer",timer:o,T:o,onDone:()=>a(c),onFail:()=>{if(this.answers){for(let u of this.answers)u.alive=!1;this.answers=null,t.question=null,t.ev("ink"),t.inkT=2,t.hurt("ink",this),this.set("strike")}}}))}t.question&&(t.question.t=this.answers&&this.answers[0]?this.answers[0].timer:0);break}case"strike":{if(this.anim="attack",this.t>1&&!this.lines){let n=this.cycle%2?2:1;this.lines=[];for(let i=0;i<n;i++){let r=this.word("big"),o=this.time(r,3)+i*1.5;this.lines.push(this.part(r,(i?1:-1)*1.6*(n>1?1:0),2.6-i*.6,{timer:o,T:o,style:"ink",onFail:()=>{t.ev("ink"),t.inkT=1.6,t.hurt("ink",this)}}))}}this.lines&&this.lines.every(n=>!n.alive)&&(this.lines=null,this.cycle++,this.set("ask"));break}}}},Ka=class extends xi{constructor(e){super(e,"The Ninth Bell",9,12,3.2),this.toll=0}nameFor(e){let t=this.g,[n,i]=ac[e];return t.mode==="letters"||t.mode==="short"?n:i}update(e){let t=this.g;if(this.tick(e),this.dead){this.finale(e);return}switch(this.state){case"rise":this.anim="rise",this.t>2.5&&this.set("toll");break;case"toll":{if(this.anim="attack",this.t<.05&&!this.rung&&(this.rung=!0,t.ev("toll",{n:this.toll+1})),this.t>.8&&!this.namePart){let n=1+Math.floor(this.toll/3);for(let o=0;o<n;o++)t.spawnProj(t.world(this.u,(o-(n-1)/2)*1.6,this.h+1),"tiny",{style:"shard",T:3.2+o*.6});let i=this.nameFor(this.toll),r=this.time(i,4)+n*1.8*t.pace.time;this.namePart=this.part(i,0,this.h-.2,{timer:r,T:r,style:"name",onDone:()=>{this.namePart=null,this.toll++,this.rung=!1,this.damage(1),this.dead||this.set("swing")},onFail:()=>{this.namePart=null,this.rung=!1,t.hurt("toll",this),this.set("swing")}})}break}case"swing":this.anim="idle",this.t>1.3&&!t.projs.length&&this.set("toll");break}}die(){super.die();let e=this.g;this.ft=0,Gu(()=>{let t=e.mode==="letters"?"crew":e.mode==="short"?"the crew":e.mode==="standard"?"the crew of the promise":"the crew of the merrows promise";this.tenth=this.part(t,0,this.h-.4,{timer:this.time(t,7),T:this.time(t,7),style:"name",onDone:()=>{e.tenth=!0,e.ev("tenth")},onFail:()=>{e.ev("tenthMissed")}}),e.ev("tenthShow")},this)}finale(e){this.ft=(this.ft||0)+e,this.pending&&(this.pending(),this.pending=null)}get finished(){return this.dead&&(!this.tenth||!this.tenth.alive)}};function Gu(s,e){e.pending=s}function oc(s,e){let t=[hr,Ya,Za,Ja,Ka][s]||hr;return new t(e)}var Vu=1.62,ur=1,Rs=class{constructor(e){this.opts=e,this.chapter=e.chapter|0,this.mode=ln[e.mode]?e.mode:"short",this.pace=Yn[e.pace]||Yn.normal,this.vigil=e.vigil||!1,this.r=or(e.seed),this.words=new ar(this.mode,this.chapter,this.r),this.path=new rr(ec[this.chapter]),this.maxActive=ln[this.mode].maxActive-(this.chapter===0&&!this.vigil?1:0),this.camS=0,this.camSpeed=0,this.lookV=0,this.lookVT=0,this.enemies=[],this.projs=[],this.items=[],this.parts=[],this.civs=[],this.fx=[],this.lock=null,this.events=[],this.flames=this.pace.flames,this.maxFlames=Ql,this.score=0,this.combo=0,this.hushT=0,this.snuffT=0,this.inkT=0,this.shake=0,this.stats={keys:0,miss:0,kills:0,maxCombo:0,rescued:!1,rescueTried:!1,pages:[],hurt:0,continues:0,active:0,time:0,closeCalls:0,items:0},this.mochi=!!(e.carry&&e.carry.mochi),this.phase="play",this.over=!1,this.done=!1,this.t=0,this.boss=null,this.stepIdx=-1,this.step=null,this.aspectTan=.5,this.script=this.vigil?null:tc(this.chapter),this.vigilWave=0,this.vigil&&(this.camS=20),this.nextStep()}setAspect(e){this.aspectTan=e}ev(e,t={}){return t.k=e,this.events.push(t),t}camPos(e={}){let t=this.path.at(this.camS,0,e);return t.y+=Vu,t}world(e,t,n=0,i={}){let r=this.path.at(e,t,i);return r.y+=n,r}lateral(e){return Math.max(.6,Math.min(this.path.half-.6,e*this.aspectTan*.72))}targets(){let e=[];for(let t of this.enemies)t.alive&&t.word&&t.state!=="dying"&&e.push(t);for(let t of this.projs)t.alive&&e.push(t);for(let t of this.items)t.alive&&t.visible&&e.push(t);for(let t of this.parts)t.alive&&e.push(t);return e}firstLetters(e){let t=new Set;for(let n of this.targets())n!==e&&t.add(n.word[n.typed]||n.word[0]);return t}avoidFor(e){let t=this.firstLetters(e);return this.lock&&this.lock!==e&&t.add(this.lock.word[this.lock.typed]),t}newWord(e,t){return this.words.pick(e,this.avoidFor(t))}key(e){if(this.phase!=="play"||this.over||this.done)return;let t=e.toLowerCase();if(t===" "&&!this.lock||!/^[a-z ]$/.test(t))return;let n=this.lock;if(n&&n.alive){if(n.word[n.typed]===t){this.advance(n);return}let o=this.targets().find(a=>a.isLunge&&a.word[a.typed]===t);if(o){this.advance(o);return}this.missKey(t);return}this.lock=null;let i=this.targets().filter(o=>o.word[o.typed]===t);if(!i.length){this.missKey(t);return}i.sort((o,a)=>this.priority(o)-this.priority(a));let r=i[0];this.advance(r),r.alive&&r.typed<r.word.length&&(this.lock=r,this.ev("lock",{t:r}))}priority(e){return e.isLunge?-100+(e.lungeT||0):e.kind==="proj"?-50+(e.T-e.t):e.kind==="part"?-20+(e.order||0):e.kind==="enemy"?(e.u-this.camS)*(e.rescueFor?.6:1):e.kind==="item"?40+(e.u-this.camS):60}release(){this.lock&&(this.lock.typed=0,this.ev("release",{t:this.lock})),this.lock=null}lockOn(e){!e||!e.alive||(this.lock&&this.lock!==e&&(this.lock.typed=0),this.lock=e,this.ev("lock",{t:e}))}advance(e){e.typed++,this.stats.keys++,this.ev("key",{t:e,ch:e.word[e.typed-1]}),e.typed>=e.word.length&&(this.lock===e&&(this.lock=null),this.complete(e))}missKey(e){this.stats.miss++,this.combo>=3&&this.ev("comboLost",{n:this.combo}),this.combo=0,this.ev("miss",{ch:e,t:this.lock})}mult(){return 1+Math.min(3,Math.floor(this.combo/4)*.5)}addScore(e,t){if(this.vigil==="practice")return;let n=Math.round(e*this.mult());this.score+=n,this.ev("score",{n,at:t})}bumpCombo(){this.combo++,this.combo>this.stats.maxCombo&&(this.stats.maxCombo=this.combo)}complete(e){switch(e.kind){case"enemy":{this.bumpCombo(),e.isLunge?(this.stats.closeCalls++,this.addScore(60,e),this.ev("closeCall",{t:e})):this.addScore(Vi[e.type].score+e.word.length*12,e),this.killEnemy(e,!0);break}case"proj":this.bumpCombo(),this.addScore(40+e.word.length*10,e),e.alive=!1,this.ev("projDown",{t:e});break;case"item":this.takeItem(e);break;case"part":this.bumpCombo(),e.alive=!1,e.onDone&&e.onDone(this,e);break}}spawnEnemy(e,t,n,i={}){let r=Vi[e],o=i.u!=null?i.u:this.camS+t,a={id:ur++,kind:"enemy",type:e,u:o,v:n,h:0,alive:!0,state:"rise",st:0,typed:0,speed:r.speed*this.pace.speed*(.9+this.r()*.2)*(1+this.chapter*.06),word:"",role:r.role,skin:this.chapter,seed:this.r(),throwT:2.5+this.r()*2,post:Math.max(9,t-3)};return e==="flyer"&&(a.h=1.6+this.r()*1.6,a.state="fly",a.phase0=this.r()*6),Object.assign(a,i),a.word=this.newWord(i.role||r.role,a),this.enemies.push(a),this.ev("spawn",{e:a}),a}killEnemy(e,t){e.state="dying",e.st=0,e.word="",this.lock===e&&(this.lock=null),t?(this.stats.kills++,this.ev("kill",{e})):this.ev("fade",{e}),this.step&&this.step.onKill&&this.step.onKill(e,t)}liveEnemies(){return this.enemies.filter(e=>e.alive&&e.state!=="dying")}activeCount(){return this.liveEnemies().filter(e=>e.type!=="flyer").length}updateEnemies(e){let t=this.hushT>0?.3:1;for(let n of this.enemies){if(!n.alive)continue;if(n.st+=e,n.state==="dying"){n.st>1.1&&(n.alive=!1);continue}let i=n.rescueFor&&n.rescueFor.state==="wait"?n.rescueFor:null,r=i?i.u:this.camS,o=i?i.v:0,a=n.u-r;if(n.state==="rise"){n.st>.7&&(n.state=n.type==="flyer"?"fly":"walk",n.st=0);continue}if(n.state==="recoil"){n.u+=e*3.2,n.st>.6&&(n.state="walk",n.st=0);continue}if(n.type==="flyer"){n.u-=n.speed*t*e,n.v+=Math.sin(this.t*2.3+n.phase0)*e*1.2,n.h=Math.max(1,n.h-e*.12)+Math.sin(this.t*4+n.phase0)*.004;let d=this.lateral(Math.max(2,a));n.v=Math.max(-d,Math.min(d,n.v)),a<.9&&this.snuff(n);continue}if(n.state==="lunge"){if(n.lungeT-=e*(this.hushT>0?.5:1),n.lungeT<=0){if(i){this.takeCiv(i,n);continue}this.hurt("strike",n),n.isLunge=!1,n.state="recoil",n.st=0,n.typed=0,n.word=this.newWord(n.role,n),this.lock===n&&(this.lock=null)}continue}if(n.type==="thrower"&&!i){a>n.post?n.u-=n.speed*t*e:(n.throwT-=e*t,n.state==="windup"?n.st>.7&&(this.throwFrom(n),n.state="walk",n.st=0,n.throwT=5.2/this.pace.speed+this.r()*1.5):n.throwT<=0&&(n.state="windup",n.st=0,this.ev("windup",{e:n}))),n.v+=(Math.max(-this.lateral(a),Math.min(this.lateral(a),n.v))-n.v)*Math.min(1,e);continue}let l=n.speed*t*e*(n.type==="crawler"?1+.35*Math.sin(this.t*5+n.seed*9):1);n.u-=l;let c=o+(n.v-o)*Math.min(1,Math.max(0,(a-1.5)/7));n.v+=(c-n.v)*Math.min(1,e*.7);let h=i?this.path.half-.5:this.lateral(Math.max(2,a));n.v=Math.max(-h,Math.min(h,n.v)),a<=(i?1:2.5)&&this.startLunge(n,i)}this.enemies=this.enemies.filter(n=>n.alive)}startLunge(e,t){if(t){e.state="lunge",e.lungeT=1.4*this.pace.time,e.st=0;return}let n=this.lock&&this.lock!==e?this.lock.word[this.lock.typed]:null,i=this.avoidFor(e);n&&i.add(n),e.state="lunge",e.st=0,e.lungeT=this.pace.lunge+(this.mode==="letters"?.3:0),e.isLunge=!0,e.typed=0,e.word=this.words.letter(i),this.lock===e&&(this.lock=null),this.ev("lunge",{e}),this.mochi&&this.ev("bark",{side:Math.sign(e.v)})}snuff(e){e.alive=!1,e.word="",this.snuffT=2.2,this.combo=0,this.ev("snuff",{e}),this.lock===e&&(this.lock=null)}throwFrom(e){let t=this.world(e.u,e.v,Vi[e.type].h*.9);this.spawnProj(t,"tiny",{style:this.chapter})}spawnProj(e,t,n={}){let i=this.camPos(),r=(this.r()-.5)*.8,o={id:ur++,kind:"proj",alive:!0,typed:0,t:0,from:{x:e.x,y:e.y,z:e.z},to:{x:i.x+r,y:i.y-.25,z:i.z},arc:1.2+this.r()*.8,spin:this.r()*6,style:n.style??this.chapter,x:e.x,y:e.y,z:e.z};return o.word=n.word||this.newWord(t,o),o.T=(n.T||2.4+.32*o.word.length)*this.pace.time,this.projs.push(o),this.ev("throw",{p:o}),o}updateProjs(e){let t=this.hushT>0?.4:1;for(let n of this.projs){if(!n.alive)continue;n.t+=e*t;let i=Math.min(1,n.t/n.T);n.x=n.from.x+(n.to.x-n.from.x)*i,n.z=n.from.z+(n.to.z-n.from.z)*i,n.y=n.from.y+(n.to.y-n.from.y)*i+Math.sin(i*Math.PI)*n.arc,i>=1&&(n.alive=!1,this.lock===n&&(this.lock=null),this.hurt("proj",n))}this.projs=this.projs.filter(n=>n.alive)}placeItem(e,t,n,i){let r={id:ur++,kind:"item",type:e,u:t,v:n,h:1.05+this.r()*.5,alive:!0,visible:!1,typed:0,pageId:i};return e==="page"&&this.opts.foundPages&&this.opts.foundPages.includes(i)&&(r.seen=!0),r.word=this.newWord(sr[e].role,r),this.items.push(r),r}updateItems(){for(let e of this.items){if(!e.alive)continue;let t=e.u-this.camS,n=e.visible;e.visible=t>1.2&&t<24,e.visible&&!n&&(e.word=this.newWord(sr[e.type].role,e),e.typed=0,this.ev("itemShow",{it:e})),t<1.2&&(e.alive=!1,this.lock===e&&(this.lock=null))}this.items=this.items.filter(e=>e.alive)}takeItem(e){switch(e.alive=!1,this.stats.items++,e.type){case"oil":this.flames<this.maxFlames?this.flames++:this.addScore(300,e);break;case"hush":this.hushT=7;break;case"coin":break;case"page":this.stats.pages.includes(e.pageId)||this.stats.pages.push(e.pageId);break}this.addScore(sr[e.type].score,e),this.ev("item",{it:e,type:e.type,page:e.type==="page"?As[e.pageId]:null})}hurt(e,t){this.ev("hurt",{why:e,src:t}),this.shake=1,this.vigil!=="practice"&&(this.flames--,this.stats.hurt++,this.combo>=3&&this.ev("comboLost",{n:this.combo}),this.combo=0,this.flames<=0&&(this.flames=0,this.over=!0,this.ev("dead")))}continueGame(){if(this.over){this.over=!1,this.stats.continues++,this.flames=Math.max(2,this.pace.flames-1);for(let e of this.enemies)e.alive&&e.state!=="dying"&&(e.u=Math.max(e.u,this.camS+8),e.isLunge&&(e.isLunge=!1,e.state="walk",e.word=this.newWord(e.role,e),e.typed=0));for(let e of this.projs)e.alive=!1;this.projs=[],this.lock=null,this.ev("continue")}}takeCiv(e,t){if(e.state==="wait"){e.state="flee",e.st=0;for(let n of this.enemies)n.rescueFor===e&&(n.rescueFor=null,n.state==="lunge"&&(n.state="walk",n.isLunge=!1));this.ev("rescue",{ok:!1,c:e,line:Ts[this.chapter]&&Ts[this.chapter].fail})}}nextStep(){if(this.vigil){this.step=this.vigilStep(),this.step.start&&this.step.start();return}this.stepIdx++;let e=this.script[this.stepIdx];if(!e){this.finish();return}this.step=this.makeStep(e),this.step.start&&this.step.start()}finish(){this.done||(this.done=!0,this.ev("clear"))}makeStep(e){let t=this,[n,i,r]=e;switch(n){case"text":return{start(){let o=qa[t.chapter]&&qa[t.chapter][i];o&&t.ev("caption",{text:o})},update(){return!0}};case"move":return{start(){this.from=t.camS,this.to=t.camS+i;for(let[o,a,l,c]of r||[]){let h=this.from+i*a+6,u=l*Math.min(t.path.half-.8,2.6);t.placeItem(o,h,u,c)}},update(o){let a=this.to-t.camS,l=t.camS-this.from,c=Math.min(2.4,.6+l*.8,.4+a*.9);return t.camSpeed+=(c-t.camSpeed)*Math.min(1,o*3),t.camS=Math.min(this.to,t.camS+t.camSpeed*o),t.camS>=this.to-.01}};case"wave":return{start(){t.camSpeed=0,this.q=[];let o=.3;for(let a of i)for(let l=0;l<a.n;l++)this.q.push({k:a.k,d:a.d+t.r()*3,at:o}),o+=a.delay;this.q.sort((a,l)=>a.at-l.at),this.t=0,t.ev("wave")},update(o){for(this.t+=o;this.q.length&&this.q[0].at<=this.t&&t.activeCount()<t.maxActive;){let a=this.q.shift(),l=t.lateral(a.d);t.spawnEnemy(a.k,a.d,(t.r()*2-1)*l)}return this.q.length&&this.q[0].at<=this.t&&(this.t=this.q[0].at),!this.q.length&&!t.liveEnemies().length&&!t.projs.length}};case"swarm":return{start(){t.camSpeed=0,this.left=i,this.t=0,t.ev("swarm")},update(o){if(this.t+=o,this.left>0&&this.t>.55){this.t=0,this.left--;let a=15+t.r()*4;t.spawnEnemy("flyer",a,(t.r()*2-1)*t.lateral(a))}return this.left<=0&&!t.liveEnemies().length}};case"rescue":return{start(){t.camSpeed=0,t.stats.rescueTried=!0;let o=t.r()<.5?-1:1,a=Ts[t.chapter],l={id:ur++,kind:"civ",who:a.who,dog:t.chapter===0,u:t.camS+9,v:o*Math.min(2.4,t.path.half-1.2),state:"wait",st:0,alive:!0};t.civs.push(l),this.c=l,t.lookVT=o*.35;let c=2+(t.chapter>=2?1:0);for(let h=0;h<c;h++){let u=h===c-1&&t.chapter>0?"crawler":"walker",d=t.spawnEnemy(u,0,l.v+(t.r()-.5)*2.2,{u:l.u+4.5+h*1.8+t.r(),rescueFor:l});d.speed*=.55}t.ev("rescueStart",{c:l,who:a.who,what:a.what})},update(){let o=this.c;return o.state==="wait"&&!t.enemies.some(a=>a.rescueFor===o&&a.alive&&a.state!=="dying")&&(o.state="saved",o.st=0,t.stats.rescued=!0,t.chapter===0&&(t.mochi=!0),t.flames<t.maxFlames&&t.flames++,t.addScore(1e3,o),t.ev("rescue",{ok:!0,c:o,line:Ts[t.chapter].save})),o.state!=="wait"&&!t.liveEnemies().length?(t.lookVT=0,!0):!1}};case"challenge":return{start(){t.camSpeed=0,this.t=i.time*(t.pace.time>1?1.2:1),this.T=this.t,this.need=i.need,this.got=0,this.spawnT=.5,t.ev("challenge",{need:i.need,time:this.t})},onKill(o,a){a&&!o.isLungeKill&&this.got++},update(o){if(t.challenge={got:this.got,need:this.need,t:this.t,T:this.T},this.t>0){if(this.t-=o,this.spawnT-=o,this.got>=this.need){this.t=0,t.addScore(800,null),t.ev("challengeDone",{ok:!0});for(let a of t.liveEnemies())t.killEnemy(a,!1)}else if(this.t<=0){t.ev("challengeDone",{ok:!1});for(let a of t.liveEnemies())t.killEnemy(a,!1)}else if(this.spawnT<=0&&t.activeCount()<Math.min(t.maxActive,3)){this.spawnT=1.4/t.pace.speed;let a=13+t.r()*5;t.spawnEnemy(t.r.pick(i.kinds),a,(t.r()*2-1)*t.lateral(a))}return!1}return t.challenge=null,!t.liveEnemies().length&&!t.projs.length}};case"boss":return{start(){t.camSpeed=0,t.boss=oc(i,t),t.ev("bossIntro",{line:lr[i].intro,name:t.boss.name})},update(o){return t.boss.update(o),!!(t.boss.dead&&(t.boss.finished===void 0||t.boss.finished)&&(this.outro=(this.outro||0)+o,this.outro>3.2))}}}return{update(){return!0}}}vigilStep(){let e=this;e.vigilWave++;let t=e.vigilWave;if(t%4===0)return this.makeStep(["swarm",4+Math.min(10,t>>1)]);let n=["walker","walker","crawler","runner","thrower","brute"].slice(0,Math.min(6,2+(t>>1))),i=3+Math.min(12,Math.floor(t*.9)),r=[];for(let o=0;o<i;o++)r.push({k:e.r.pick(n),n:1,d:14+e.r()*5,delay:Math.max(.5,2.2-t*.08)});if(t%3===0){let o=e.camS+10;e.placeItem(e.r()<.5?"oil":"hush",o,(e.r()<.5?-1:1)*2.2)}return e.ev("banner",{text:"Wave "+t,sub:null}),this.makeStep(["wave",r])}update(e){if(e=Math.min(e,.05),this.over||this.done&&!this.boss){this.flushFx(e);return}this.t+=e,this.stats.time+=e,this.camSpeed<.2&&(this.stats.active+=e);let t=this.enemies.some(i=>i.isLunge&&i.st<.35)?.55:1,n=e*t;this.hushT=Math.max(0,this.hushT-e),this.snuffT=Math.max(0,this.snuffT-e),this.inkT=Math.max(0,this.inkT-e),this.shake=Math.max(0,this.shake-e*2.5),this.lookV+=(this.lookVT-this.lookV)*Math.min(1,e*1.5);for(let i of this.civs)i.st+=e,i.state==="saved"&&(i.u+=e*.6*(i.st>2?1:0)),i.state==="flee"&&(i.u+=e*3,i.st>3&&(i.alive=!1));this.civs=this.civs.filter(i=>i.alive&&i.u>this.camS-2),this.updateEnemies(n),this.updateProjs(n),this.updateItems();for(let i of this.parts)i.alive&&i.timer!=null&&(i.timer-=n,i.timer<=0&&(i.alive=!1,this.lock===i&&(this.lock=null),i.onFail&&i.onFail(this,i)));this.parts=this.parts.filter(i=>i.alive),this.lock&&!this.lock.alive&&(this.lock=null),this.step&&!this.over&&this.step.update(n)&&!this.done&&this.nextStep()}flushFx(){}result(){let e=this.stats,t=e.keys?e.keys/(e.keys+e.miss):0,n=Math.max(.2,e.active/60),i=Math.round(e.keys/5/n),r=t*60+(e.rescued?15:0)+Math.max(0,15-e.hurt*4)+Math.min(10,e.maxCombo/2)-e.continues*15,o=r>=92?"S":r>=80?"A":r>=66?"B":r>=52?"C":r>=38?"D":"E";return{score:this.score,acc:t,wpm:i,grade:o,kills:e.kills,combo:e.maxCombo,rescued:e.rescued,pages:e.pages.slice(),hurt:e.hurt,continues:e.continues,time:e.time,closeCalls:e.closeCalls,mochi:this.mochi}}};var Wu=0,lc=1,Xu=2;var Vh=1,qu=2,On=3,oi=0,Ft=1,ut=2,ii=0,si=1,Tn=2,cc=3,hc=4,$u=5,Ai=100,Yu=101,Zu=102,uc=103,dc=104,Ju=200,Ku=201,ju=202,Qu=203,Fo=204,Bo=205,ed=206,td=207,nd=208,id=209,sd=210,rd=211,ad=212,od=213,ld=214,cd=0,hd=1,ud=2,Hr=3,dd=4,fd=5,pd=6,md=7,xa=0,gd=1,yd=2,ri=0,Cl=1,vd=2,xd=3,_d=4,bd=5,wd=6,Md=7;var Wh=300,ps=301,ms=302,zo=303,Ho=304,_a=306,Vs=1e3,mn=1001,Go=1002,Wt=1003,fc=1004;var Cs=1005;var $t=1006,Qa=1007;var Ci=1008;var ai=1009,Sd=1010,Ed=1011,Pl=1012,Xh=1013,ni=1014,Bn=1015,Ws=1016,qh=1017,$h=1018,Li=1020,Td=1021,gn=1023,Ad=1024,Rd=1025,Ii=1026,gs=1027,Cd=1028,Yh=1029,Pd=1030,Zh=1031,Jh=1033,eo=33776,to=33777,no=33778,io=33779,pc=35840,mc=35841,gc=35842,yc=35843,Kh=36196,vc=37492,xc=37496,_c=37808,bc=37809,wc=37810,Mc=37811,Sc=37812,Ec=37813,Tc=37814,Ac=37815,Rc=37816,Cc=37817,Pc=37818,Lc=37819,Ic=37820,kc=37821,so=36492,Dc=36494,Uc=36495,Ld=36283,Nc=36284,Oc=36285,Fc=36286;var Gr=2300,Vr=2301,ro=2302,Bc=2400,zc=2401,Hc=2402;var Id=3200,kd=3201,Ll=0,Dd=1,ti="",Xt="srgb",fi="srgb-linear",Il="display-p3",ba="display-p3-linear",Wr="linear",at="srgb",Xr="rec709",qr="p3";var Wi=7680;var Gc=519,Ud=512,Nd=513,Od=514,jh=515,Fd=516,Bd=517,zd=518,Hd=519,Vo=35044;var Vc="300 es",Wo=1035,zn=2e3,$r=2001,li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wc=1234567,Fs=Math.PI/180,Xs=180/Math.PI;function Hn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[s&255]+Ut[s>>8&255]+Ut[s>>16&255]+Ut[s>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Ct(s,e,t){return Math.max(e,Math.min(t,s))}function kl(s,e){return(s%e+e)%e}function Gd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Vd(s,e,t){return s!==e?(t-s)/(e-s):0}function Bs(s,e,t){return(1-t)*s+t*e}function Wd(s,e,t,n){return Bs(s,e,1-Math.exp(-t*n))}function Xd(s,e=1){return e-Math.abs(kl(s,e*2)-e)}function qd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function $d(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Yd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Zd(s,e){return s+Math.random()*(e-s)}function Jd(s){return s*(.5-Math.random())}function Kd(s){s!==void 0&&(Wc=s);let e=Wc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jd(s){return s*Fs}function Qd(s){return s*Xs}function Xo(s){return(s&s-1)===0&&s!==0}function ef(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yr(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function tf(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function yn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function et(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Qh={DEG2RAD:Fs,RAD2DEG:Xs,generateUUID:Hn,clamp:Ct,euclideanModulo:kl,mapLinear:Gd,inverseLerp:Vd,lerp:Bs,damp:Wd,pingpong:Xd,smoothstep:qd,smootherstep:$d,randInt:Yd,randFloat:Zd,randFloatSpread:Jd,seededRandom:Kd,degToRad:jd,radToDeg:Qd,isPowerOfTwo:Xo,ceilPowerOfTwo:ef,floorPowerOfTwo:Yr,setQuaternionFromProperEuler:tf,normalize:et,denormalize:yn},ae=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],y=i[0],p=i[3],g=i[6],w=i[1],v=i[4],M=i[7],C=i[2],E=i[5],A=i[8];return r[0]=o*y+a*w+l*C,r[3]=o*p+a*v+l*E,r[6]=o*g+a*M+l*A,r[1]=c*y+h*w+u*C,r[4]=c*p+h*v+u*E,r[7]=c*g+h*M+u*A,r[2]=d*y+f*w+m*C,r[5]=d*p+f*v+m*E,r[8]=d*g+f*M+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(i*c-h*n)*y,e[2]=(a*n-i*o)*y,e[3]=d*y,e[4]=(h*t-i*l)*y,e[5]=(i*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ao.makeScale(e,t)),this}rotate(e){return this.premultiply(ao.makeRotation(-e)),this}translate(e,t){return this.premultiply(ao.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ao=new He;function eu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Zr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nf(){let s=Zr("canvas");return s.style.display="block",s}var Xc={};function tu(s){s in Xc||(Xc[s]=!0,console.warn(s))}var qc=new He().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),$c=new He().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),dr={[fi]:{transfer:Wr,primaries:Xr,toReference:s=>s,fromReference:s=>s},[Xt]:{transfer:at,primaries:Xr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ba]:{transfer:Wr,primaries:qr,toReference:s=>s.applyMatrix3($c),fromReference:s=>s.applyMatrix3(qc)},[Il]:{transfer:at,primaries:qr,toReference:s=>s.convertSRGBToLinear().applyMatrix3($c),fromReference:s=>s.applyMatrix3(qc).convertLinearToSRGB()}},sf=new Set([fi,ba]),tt={enabled:!0,_workingColorSpace:fi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!sf.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=dr[e].toReference,i=dr[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return dr[s].primaries},getTransfer:function(s){return s===ti?Wr:dr[s].transfer}};function ds(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function oo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xi,Jr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xi===void 0&&(Xi=Zr("canvas")),Xi.width=e.width,Xi.height=e.height;let n=Xi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Xi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ds(t[n]/255)*255):t[n]=ds(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rf=0,Kr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Hn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(lo(i[o].image)):r.push(lo(i[o]))}else r=lo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function lo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var af=0,Qt=class s extends li{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=mn,i=mn,r=$t,o=Ci,a=gn,l=ai,c=s.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Hn(),this.name="",this.source=new Kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vs:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vs:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Wh;Qt.DEFAULT_ANISOTROPY=1;var ht=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(f+1)/2,C=(g+1)/2,E=(h+d)/4,A=(u+y)/4,k=(m+p)/4;return v>M&&v>C?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=A/n):M>C?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=k/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=A/r,i=k/r),this.set(n,i,r,t),this}let w=Math.sqrt((p-m)*(p-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(p-m)/w,this.y=(u-y)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends li{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new Qt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Kr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jr=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $o=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=y;return}if(u!==y||l!==d||c!==f||h!==m){let p=1-a,g=l*d+c*f+h*m+u*y,w=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let C=Math.sqrt(v),E=Math.atan2(C,g*w);p=Math.sin(p*E)/C,a=Math.sin(a*E)/C}let M=a*w;if(l=l*p+d*M,c=c*p+f*M,h=h*p+m*M,u=u*p+y*M,p===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return co.copy(this).projectOnVector(e),this.sub(co)}reflect(e){return this.sub(co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},co=new R,Yc=new An,ki=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)),fr.applyMatrix4(e.matrixWorld),this.union(fr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),pr.subVectors(this.max,Ps),qi.subVectors(e.a,Ps),$i.subVectors(e.b,Ps),Yi.subVectors(e.c,Ps),Zn.subVectors($i,qi),Jn.subVectors(Yi,$i),_i.subVectors(qi,Yi);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-_i.z,_i.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,_i.z,0,-_i.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-_i.y,_i.x,0];return!ho(t,qi,$i,Yi,pr)||(t=[1,0,0,0,1,0,0,0,1],!ho(t,qi,$i,Yi,pr))?!1:(mr.crossVectors(Zn,Jn),t=[mr.x,mr.y,mr.z],ho(t,qi,$i,Yi,pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},In=[new R,new R,new R,new R,new R,new R,new R,new R],dn=new R,fr=new ki,qi=new R,$i=new R,Yi=new R,Zn=new R,Jn=new R,_i=new R,Ps=new R,pr=new R,mr=new R,bi=new R;function ho(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){bi.fromArray(s,r);let a=i.x*Math.abs(bi.x)+i.y*Math.abs(bi.y)+i.z*Math.abs(bi.z),l=e.dot(bi),c=t.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var of=new ki,Ls=new R,uo=new R,Di=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):of.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);let t=Ls.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ls,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(uo)),this.expandByPoint(Ls.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},kn=new R,fo=new R,gr=new R,Kn=new R,po=new R,yr=new R,mo=new R,qs=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fo.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(fo);let r=e.distanceTo(t)*.5,o=-this.direction.dot(gr),a=Kn.dot(this.direction),l=-Kn.dot(gr),c=Kn.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fo).addScaledVector(gr,d),f}intersectSphere(e,t){kn.subVectors(e.center,this.origin);let n=kn.dot(this.direction),i=kn.dot(kn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,i,r){po.subVectors(t,e),yr.subVectors(n,e),mo.crossVectors(po,yr);let o=this.direction.dot(mo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kn.subVectors(this.origin,e);let l=a*this.direction.dot(yr.crossVectors(Kn,yr));if(l<0)return null;let c=a*this.direction.dot(po.cross(Kn));if(c<0||l+c>o)return null;let h=-a*Kn.dot(mo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,m,y,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,m,y,p)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,m,y,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Zi.setFromMatrixColumn(e,0).length(),r=1/Zi.setFromMatrixColumn(e,1).length(),o=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,y=c*u;t[0]=d+y*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=y-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lf,e,cf)}lookAt(e,t,n){let i=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),jn.crossVectors(n,Kt),jn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),jn.crossVectors(n,Kt)),jn.normalize(),vr.crossVectors(Kt,jn),i[0]=jn.x,i[4]=vr.x,i[8]=Kt.x,i[1]=jn.y,i[5]=vr.y,i[9]=Kt.y,i[2]=jn.z,i[6]=vr.z,i[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],y=n[6],p=n[10],g=n[14],w=n[3],v=n[7],M=n[11],C=n[15],E=i[0],A=i[4],k=i[8],W=i[12],_=i[1],T=i[5],Z=i[9],V=i[13],P=i[2],G=i[6],B=i[10],q=i[14],X=i[3],$=i[7],ee=i[11],ie=i[15];return r[0]=o*E+a*_+l*P+c*X,r[4]=o*A+a*T+l*G+c*$,r[8]=o*k+a*Z+l*B+c*ee,r[12]=o*W+a*V+l*q+c*ie,r[1]=h*E+u*_+d*P+f*X,r[5]=h*A+u*T+d*G+f*$,r[9]=h*k+u*Z+d*B+f*ee,r[13]=h*W+u*V+d*q+f*ie,r[2]=m*E+y*_+p*P+g*X,r[6]=m*A+y*T+p*G+g*$,r[10]=m*k+y*Z+p*B+g*ee,r[14]=m*W+y*V+p*q+g*ie,r[3]=w*E+v*_+M*P+C*X,r[7]=w*A+v*T+M*G+C*$,r[11]=w*k+v*Z+M*B+C*ee,r[15]=w*W+v*V+M*q+C*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],y=e[7],p=e[11],g=e[15];return m*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+y*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+p*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+g*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],y=e[13],p=e[14],g=e[15],w=u*p*c-y*d*c+y*l*f-a*p*f-u*l*g+a*d*g,v=m*d*c-h*p*c-m*l*f+o*p*f+h*l*g-o*d*g,M=h*y*c-m*u*c+m*a*f-o*y*f-h*a*g+o*u*g,C=m*u*l-h*y*l-m*a*d+o*y*d+h*a*p-o*u*p,E=t*w+n*v+i*M+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=w*A,e[1]=(y*d*r-u*p*r-y*i*f+n*p*f+u*i*g-n*d*g)*A,e[2]=(a*p*r-y*l*r+y*i*c-n*p*c-a*i*g+n*l*g)*A,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*A,e[4]=v*A,e[5]=(h*p*r-m*d*r+m*i*f-t*p*f-h*i*g+t*d*g)*A,e[6]=(m*l*r-o*p*r-m*i*c+t*p*c+o*i*g-t*l*g)*A,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*f+t*l*f)*A,e[8]=M*A,e[9]=(m*u*r-h*y*r-m*n*f+t*y*f+h*n*g-t*u*g)*A,e[10]=(o*y*r-m*a*r+m*n*c-t*y*c-o*n*g+t*a*g)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*A,e[12]=C*A,e[13]=(h*y*i-m*u*i+m*n*d-t*y*d-h*n*p+t*u*p)*A,e[14]=(m*a*i-o*y*i-m*n*l+t*y*l+o*n*p-t*a*p)*A,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,y=o*h,p=o*u,g=a*u,w=l*c,v=l*h,M=l*u,C=n.x,E=n.y,A=n.z;return i[0]=(1-(y+g))*C,i[1]=(f+M)*C,i[2]=(m-v)*C,i[3]=0,i[4]=(f-M)*E,i[5]=(1-(d+g))*E,i[6]=(p+w)*E,i[7]=0,i[8]=(m+v)*A,i[9]=(p-w)*A,i[10]=(1-(d+y))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Zi.set(i[0],i[1],i[2]).length(),o=Zi.set(i[4],i[5],i[6]).length(),a=Zi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],fn.copy(this);let c=1/r,h=1/o,u=1/a;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,t.setFromRotationMatrix(fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=zn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,m;if(a===zn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===$r)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=zn){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*c,f=(n+i)*h,m,y;if(a===zn)m=(o+r)*u,y=-2*u;else if(a===$r)m=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zi=new R,fn=new it,lf=new R(0,0,0),cf=new R(1,1,1),jn=new R,vr=new R,Kt=new R,Zc=new it,Jc=new An,en=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jc.setFromEuler(this),this.setFromQuaternion(Jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hf=0,Kc=new R,Ji=new An,Dn=new it,xr=new R,Is=new R,uf=new R,df=new An,jc=new R(1,0,0),Qc=new R(0,1,0),eh=new R(0,0,1),ff={type:"added"},pf={type:"removed"},go={type:"childadded",child:null},yo={type:"childremoved",child:null},Pt=class s extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new R,t=new en,n=new An,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new it},normalMatrix:{value:new He}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis(Qc,e)}rotateZ(e){return this.rotateOnAxis(eh,e)}translateOnAxis(e,t){return Kc.copy(e).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis(Qc,e)}translateZ(e){return this.translateOnAxis(eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Is,xr,this.up):Dn.lookAt(xr,Is,this.up),this.quaternion.setFromRotationMatrix(Dn),i&&(Dn.extractRotation(i.matrixWorld),Ji.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ff),go.child=e,this.dispatchEvent(go),go.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pf),yo.child=e,this.dispatchEvent(yo),yo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,uf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Pt.DEFAULT_UP=new R(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new R,Un=new R,vo=new R,Nn=new R,Ki=new R,ji=new R,th=new R,xo=new R,_o=new R,bo=new R,Pi=class s{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),pn.subVectors(e,t),i.cross(pn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){pn.subVectors(i,t),Un.subVectors(n,t),vo.subVectors(e,t);let o=pn.dot(pn),a=pn.dot(Un),l=pn.dot(vo),c=Un.dot(Un),h=Un.dot(vo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(o,Nn.y),l.addScaledVector(a,Nn.z),l)}static isFrontFacing(e,t,n,i){return pn.subVectors(n,t),Un.subVectors(e,t),pn.cross(Un).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),pn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ki.subVectors(i,n),ji.subVectors(r,n),xo.subVectors(e,n);let l=Ki.dot(xo),c=ji.dot(xo);if(l<=0&&c<=0)return t.copy(n);_o.subVectors(e,i);let h=Ki.dot(_o),u=ji.dot(_o);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ki,o);bo.subVectors(e,r);let f=Ki.dot(bo),m=ji.dot(bo);if(m>=0&&f<=m)return t.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(ji,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return th.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(th,a);let g=1/(p+y+d);return o=y*g,a=d*g,t.copy(n).addScaledVector(Ki,o).addScaledVector(ji,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},_r={h:0,s:0,l:0};function wo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=kl(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wo(o,r,e+1/3),this.g=wo(o,r,e),this.b=wo(o,r,e-1/3)}return tt.toWorkingColorSpace(this,i),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return tt.fromWorkingColorSpace(Nt.copy(this),e),Math.round(Ct(Nt.r*255,0,255))*65536+Math.round(Ct(Nt.g*255,0,255))*256+Math.round(Ct(Nt.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Nt.copy(this),t);let n=Nt.r,i=Nt.g,r=Nt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Xt){tt.fromWorkingColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,i=Nt.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(_r);let n=Bs(Qn.h,_r.h,t),i=Bs(Qn.s,_r.s,t),r=Bs(Qn.l,_r.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Se;Se.NAMES=nu;var mf=0,vn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=si,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=Bo,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==si&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fo&&(n.blendSrc=this.blendSrc),this.blendDst!==Bo&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qt=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mt=new R,br=new ae,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return tu("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array),r=et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vo&&(e.usage=this.usage),e}};var ea=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ta=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},gf=0,cn=new it,Mo=new Pt,Qi=new R,jt=new ki,ks=new ki,Rt=new R,mt=class s extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eu(e)?ta:ea)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Mo.lookAt(e),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new je(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(jt.min,ks.min),jt.expandByPoint(Rt),Rt.addVectors(jt.max,ks.max),jt.expandByPoint(Rt)):(jt.expandByPoint(ks.min),jt.expandByPoint(ks.max))}jt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Rt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Rt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Rt.fromBufferAttribute(a,c),l&&(Qi.fromBufferAttribute(e,c),Rt.add(Qi)),i=Math.max(i,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let k=0;k<n.count;k++)a[k]=new R,l[k]=new R;let c=new R,h=new R,u=new R,d=new ae,f=new ae,m=new ae,y=new R,p=new R;function g(k,W,_){c.fromBufferAttribute(n,k),h.fromBufferAttribute(n,W),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,k),f.fromBufferAttribute(r,W),m.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(T),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(T),a[k].add(y),a[W].add(y),a[_].add(y),l[k].add(p),l[W].add(p),l[_].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let k=0,W=w.length;k<W;++k){let _=w[k],T=_.start,Z=_.count;for(let V=T,P=T+Z;V<P;V+=3)g(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let v=new R,M=new R,C=new R,E=new R;function A(k){C.fromBufferAttribute(i,k),E.copy(C);let W=a[k];v.copy(W),v.sub(C.multiplyScalar(C.dot(W))).normalize(),M.crossVectors(E,W);let T=M.dot(l[k])<0?-1:1;o.setXYZW(k,v.x,v.y,v.z,T)}for(let k=0,W=w.length;k<W;++k){let _=w[k],T=_.start,Z=_.count;for(let V=T,P=T+Z;V<P;V+=3)A(e.getX(V+0)),A(e.getX(V+1)),A(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new bt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nh=new it,wi=new qs,wr=new Di,ih=new R,es=new R,ts=new R,ns=new R,So=new R,Mr=new R,Sr=new ae,Er=new ae,Tr=new ae,sh=new R,rh=new R,ah=new R,Ar=new R,Rr=new R,nt=class extends Pt{constructor(e=new mt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Mr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(So.fromBufferAttribute(u,e),o?Mr.addScaledVector(So,h):Mr.addScaledVector(So.sub(t),h))}t.add(Mr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),wi.copy(e.ray).recast(e.near),!(wr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(wr,ih)===null||wi.origin.distanceToSquared(ih)>(e.far-e.near)**2))&&(nh.copy(r).invert(),wi.copy(e.ray).applyMatrix4(nh),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let p=d[m],g=o[p.materialIndex],w=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=w,C=v;M<C;M+=3){let E=a.getX(M),A=a.getX(M+1),k=a.getX(M+2);i=Cr(this,g,e,n,c,h,u,E,A,k),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let w=a.getX(p),v=a.getX(p+1),M=a.getX(p+2);i=Cr(this,o,e,n,c,h,u,w,v,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let p=d[m],g=o[p.materialIndex],w=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=w,C=v;M<C;M+=3){let E=M,A=M+1,k=M+2;i=Cr(this,g,e,n,c,h,u,E,A,k),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let w=p,v=p+1,M=p+2;i=Cr(this,o,e,n,c,h,u,w,v,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function yf(s,e,t,n,i,r,o,a){let l;if(e.side===Ft?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===oi,a),l===null)return null;Rr.copy(a),Rr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Rr);return c<t.near||c>t.far?null:{distance:c,point:Rr.clone(),object:s}}function Cr(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,es),s.getVertexPosition(l,ts),s.getVertexPosition(c,ns);let h=yf(s,e,t,n,es,ts,ns,Ar);if(h){i&&(Sr.fromBufferAttribute(i,a),Er.fromBufferAttribute(i,l),Tr.fromBufferAttribute(i,c),h.uv=Pi.getInterpolation(Ar,es,ts,ns,Sr,Er,Tr,new ae)),r&&(Sr.fromBufferAttribute(r,a),Er.fromBufferAttribute(r,l),Tr.fromBufferAttribute(r,c),h.uv1=Pi.getInterpolation(Ar,es,ts,ns,Sr,Er,Tr,new ae)),o&&(sh.fromBufferAttribute(o,a),rh.fromBufferAttribute(o,l),ah.fromBufferAttribute(o,c),h.normal=Pi.getInterpolation(Ar,es,ts,ns,sh,rh,ah,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new R,materialIndex:0};Pi.getNormal(es,ts,ns,u.normal),h.face=u}return h}var Vn=class s extends mt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function m(y,p,g,w,v,M,C,E,A,k,W){let _=M/A,T=C/k,Z=M/2,V=C/2,P=E/2,G=A+1,B=k+1,q=0,X=0,$=new R;for(let ee=0;ee<B;ee++){let ie=ee*T-V;for(let fe=0;fe<G;fe++){let Ne=fe*_-Z;$[y]=Ne*w,$[p]=ie*v,$[g]=P,c.push($.x,$.y,$.z),$[y]=0,$[p]=0,$[g]=E>0?1:-1,h.push($.x,$.y,$.z),u.push(fe/A),u.push(1-ee/k),q+=1}}for(let ee=0;ee<k;ee++)for(let ie=0;ie<A;ie++){let fe=d+ie+G*ee,Ne=d+ie+G*(ee+1),z=d+(ie+1)+G*(ee+1),K=d+(ie+1)+G*ee;l.push(fe,Ne,K),l.push(Ne,z,K),X+=6}a.addGroup(f,X,W),f+=X,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ys(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Vt(s){let e={};for(let t=0;t<s.length;t++){let n=ys(s[t]);for(let i in n)e[i]=n[i]}return e}function vf(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function iu(s){return s.getRenderTarget()===null?s.outputColorSpace:tt.workingColorSpace}var xf={clone:ys,merge:Vt},_f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},na=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=new R,oh=new ae,lh=new ae,Ot=class extends na{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,oh,lh),t.subVectors(lh,oh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=-90,ss=1,Yo=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ot(is,ss,e,t);i.layers=this.layers,this.add(i);let r=new Ot(is,ss,e,t);r.layers=this.layers,this.add(r);let o=new Ot(is,ss,e,t);o.layers=this.layers,this.add(o);let a=new Ot(is,ss,e,t);a.layers=this.layers,this.add(a);let l=new Ot(is,ss,e,t);l.layers=this.layers,this.add(l);let c=new Ot(is,ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ia=class extends Qt{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ps,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zo=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ia(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Vn(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:ii});r.uniforms.tEquirect.value=t;let o=new nt(i,r),a=t.minFilter;return t.minFilter===Ci&&(t.minFilter=$t),new Yo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Eo=new R,wf=new R,Mf=new He,Fn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Eo.subVectors(n,t).cross(wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Eo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mf.getNormalMatrix(e),i=this.coplanarPoint(Eo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new Di,Pr=new R,$s=class{constructor(e=new Fn,t=new Fn,n=new Fn,i=new Fn,r=new Fn,o=new Fn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],y=i[10],p=i[11],g=i[12],w=i[13],v=i[14],M=i[15];if(n[0].setComponents(l-r,d-c,p-f,M-g).normalize(),n[1].setComponents(l+r,d+c,p+f,M+g).normalize(),n[2].setComponents(l+o,d+h,p+m,M+w).normalize(),n[3].setComponents(l-o,d-h,p-m,M-w).normalize(),n[4].setComponents(l-a,d-u,p-y,M-v).normalize(),t===zn)n[5].setComponents(l+a,d+u,p+y,M+v).normalize();else if(t===$r)n[5].setComponents(a,u,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Pr.x=i.normal.x>0?e.max.x:e.min.x,Pr.y=i.normal.y>0?e.max.y:e.min.y,Pr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function su(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Sf(s,e){let t=e.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,d=c.usage,f=u.byteLength,m=s.createBuffer();s.bindBuffer(h,m),s.bufferData(h,u,d),c.onUploadCallback();let y;if(u instanceof Float32Array)y=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)y=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=s.SHORT;else if(u instanceof Uint32Array)y=s.UNSIGNED_INT;else if(u instanceof Int32Array)y=s.INT;else if(u instanceof Int8Array)y=s.BYTE;else if(u instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,m=h.updateRanges;if(s.bindBuffer(u,c),f.count===-1&&m.length===0&&s.bufferSubData(u,0,d),m.length!==0){for(let y=0,p=m.length;y<p;y++){let g=m[y];t?s.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count):s.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d.subarray(g.start,g.start+g.count))}h.clearUpdateRanges()}f.count!==-1&&(t?s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Wn=class s extends mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],y=[],p=[];for(let g=0;g<h;g++){let w=g*d-o;for(let v=0;v<c;v++){let M=v*u-r;m.push(M,-w,0),y.push(0,0,1),p.push(v/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<a;w++){let v=w+c*g,M=w+c*(g+1),C=w+1+c*(g+1),E=w+1+c*g;f.push(v,M,E),f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Of=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Yf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,vp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_p=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ep=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Lp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Up=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Hp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
			uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		#endif
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,em=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_m=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Im=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,km=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Dm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Wm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$m=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ym=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Km=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,e0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,i0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,s0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ze={alphahash_fragment:Ef,alphahash_pars_fragment:Tf,alphamap_fragment:Af,alphamap_pars_fragment:Rf,alphatest_fragment:Cf,alphatest_pars_fragment:Pf,aomap_fragment:Lf,aomap_pars_fragment:If,batching_pars_vertex:kf,batching_vertex:Df,begin_vertex:Uf,beginnormal_vertex:Nf,bsdfs:Of,iridescence_fragment:Ff,bumpmap_pars_fragment:Bf,clipping_planes_fragment:zf,clipping_planes_pars_fragment:Hf,clipping_planes_pars_vertex:Gf,clipping_planes_vertex:Vf,color_fragment:Wf,color_pars_fragment:Xf,color_pars_vertex:qf,color_vertex:$f,common:Yf,cube_uv_reflection_fragment:Zf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:Kf,displacementmap_vertex:jf,emissivemap_fragment:Qf,emissivemap_pars_fragment:ep,colorspace_fragment:tp,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:ap,envmap_physical_pars_fragment:vp,envmap_vertex:op,fog_vertex:lp,fog_pars_vertex:cp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:dp,lightmap_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:yp,lights_toon_fragment:xp,lights_toon_pars_fragment:_p,lights_phong_fragment:bp,lights_phong_pars_fragment:wp,lights_physical_fragment:Mp,lights_physical_pars_fragment:Sp,lights_fragment_begin:Ep,lights_fragment_maps:Tp,lights_fragment_end:Ap,logdepthbuf_fragment:Rp,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Lp,map_fragment:Ip,map_pars_fragment:kp,map_particle_fragment:Dp,map_particle_pars_fragment:Up,metalnessmap_fragment:Np,metalnessmap_pars_fragment:Op,morphinstance_vertex:Fp,morphcolor_vertex:Bp,morphnormal_vertex:zp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Gp,normal_fragment_begin:Vp,normal_fragment_maps:Wp,normal_pars_fragment:Xp,normal_pars_vertex:qp,normal_vertex:$p,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:jp,opaque_fragment:Qp,packing:em,premultiplied_alpha_fragment:tm,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:sm,roughnessmap_fragment:rm,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:om,shadowmap_pars_vertex:lm,shadowmap_vertex:cm,shadowmask_pars_fragment:hm,skinbase_vertex:um,skinning_pars_vertex:dm,skinning_vertex:fm,skinnormal_vertex:pm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:ym,tonemapping_pars_fragment:vm,transmission_fragment:xm,transmission_pars_fragment:_m,uv_pars_fragment:bm,uv_pars_vertex:wm,uv_vertex:Mm,worldpos_vertex:Sm,background_vert:Em,background_frag:Tm,backgroundCube_vert:Am,backgroundCube_frag:Rm,cube_vert:Cm,cube_frag:Pm,depth_vert:Lm,depth_frag:Im,distanceRGBA_vert:km,distanceRGBA_frag:Dm,equirect_vert:Um,equirect_frag:Nm,linedashed_vert:Om,linedashed_frag:Fm,meshbasic_vert:Bm,meshbasic_frag:zm,meshlambert_vert:Hm,meshlambert_frag:Gm,meshmatcap_vert:Vm,meshmatcap_frag:Wm,meshnormal_vert:Xm,meshnormal_frag:qm,meshphong_vert:$m,meshphong_frag:Ym,meshphysical_vert:Zm,meshphysical_frag:Jm,meshtoon_vert:Km,meshtoon_frag:jm,points_vert:Qm,points_frag:e0,shadow_vert:t0,shadow_frag:n0,sprite_vert:i0,sprite_frag:s0},ne={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},En={basic:{uniforms:Vt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Vt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Se(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Vt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Vt([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Vt([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new Se(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Vt([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Vt([ne.points,ne.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Vt([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Vt([ne.common,ne.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Vt([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Vt([ne.sprite,ne.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Vt([ne.common,ne.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Vt([ne.lights,ne.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};En.physical={uniforms:Vt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var Lr={r:0,b:0,g:0},Si=new en,r0=new it;function a0(s,e,t,n,i,r,o){let a=new Se(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(p,g){let w=!1,v=g.isScene===!0?g.background:null;v&&v.isTexture&&(v=(g.backgroundBlurriness>0?t:e).get(v)),v===null?y(a,l):v&&v.isColor&&(y(v,1),w=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||w)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===_a)?(h===void 0&&(h=new nt(new Vn(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:ys(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Si.copy(g.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(r0.makeRotationFromEuler(Si)),h.material.toneMapped=tt.getTransfer(v.colorSpace)!==at,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new nt(new Wn(2,2),new Rn({name:"BackgroundMaterial",uniforms:ys(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=tt.getTransfer(v.colorSpace)!==at,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function y(p,g){p.getRGB(Lr,iu(s)),n.buffers.color.setClear(Lr.r,Lr.g,Lr.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(p,g=1){a.set(p),l=g,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,y(a,l)},render:m}}function o0(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function u(P,G,B,q,X){let $=!1;if(o){let ee=y(q,B,G);c!==ee&&(c=ee,f(c.object)),$=g(P,q,B,X),$&&w(P,q,B,X)}else{let ee=G.wireframe===!0;(c.geometry!==q.id||c.program!==B.id||c.wireframe!==ee)&&(c.geometry=q.id,c.program=B.id,c.wireframe=ee,$=!0)}X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,k(P,G,B,q),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(P){return n.isWebGL2?s.bindVertexArray(P):r.bindVertexArrayOES(P)}function m(P){return n.isWebGL2?s.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function y(P,G,B){let q=B.wireframe===!0,X=a[P.id];X===void 0&&(X={},a[P.id]=X);let $=X[G.id];$===void 0&&($={},X[G.id]=$);let ee=$[q];return ee===void 0&&(ee=p(d()),$[q]=ee),ee}function p(P){let G=[],B=[],q=[];for(let X=0;X<i;X++)G[X]=0,B[X]=0,q[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:B,attributeDivisors:q,object:P,attributes:{},index:null}}function g(P,G,B,q){let X=c.attributes,$=G.attributes,ee=0,ie=B.getAttributes();for(let fe in ie)if(ie[fe].location>=0){let z=X[fe],K=$[fe];if(K===void 0&&(fe==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),fe==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),z===void 0||z.attribute!==K||K&&z.data!==K.data)return!0;ee++}return c.attributesNum!==ee||c.index!==q}function w(P,G,B,q){let X={},$=G.attributes,ee=0,ie=B.getAttributes();for(let fe in ie)if(ie[fe].location>=0){let z=$[fe];z===void 0&&(fe==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),fe==="instanceColor"&&P.instanceColor&&(z=P.instanceColor));let K={};K.attribute=z,z&&z.data&&(K.data=z.data),X[fe]=K,ee++}c.attributes=X,c.attributesNum=ee,c.index=q}function v(){let P=c.newAttributes;for(let G=0,B=P.length;G<B;G++)P[G]=0}function M(P){C(P,0)}function C(P,G){let B=c.newAttributes,q=c.enabledAttributes,X=c.attributeDivisors;B[P]=1,q[P]===0&&(s.enableVertexAttribArray(P),q[P]=1),X[P]!==G&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,G),X[P]=G)}function E(){let P=c.newAttributes,G=c.enabledAttributes;for(let B=0,q=G.length;B<q;B++)G[B]!==P[B]&&(s.disableVertexAttribArray(B),G[B]=0)}function A(P,G,B,q,X,$,ee){ee===!0?s.vertexAttribIPointer(P,G,B,X,$):s.vertexAttribPointer(P,G,B,q,X,$)}function k(P,G,B,q){if(n.isWebGL2===!1&&(P.isInstancedMesh||q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let X=q.attributes,$=B.getAttributes(),ee=G.defaultAttributeValues;for(let ie in $){let fe=$[ie];if(fe.location>=0){let Ne=X[ie];if(Ne===void 0&&(ie==="instanceMatrix"&&P.instanceMatrix&&(Ne=P.instanceMatrix),ie==="instanceColor"&&P.instanceColor&&(Ne=P.instanceColor)),Ne!==void 0){let z=Ne.normalized,K=Ne.itemSize,de=t.get(Ne);if(de===void 0)continue;let Pe=de.buffer,xe=de.type,pe=de.bytesPerElement,Qe=n.isWebGL2===!0&&(xe===s.INT||xe===s.UNSIGNED_INT||Ne.gpuType===Xh);if(Ne.isInterleavedBufferAttribute){let Le=Ne.data,D=Le.stride,It=Ne.offset;if(Le.isInstancedInterleavedBuffer){for(let be=0;be<fe.locationSize;be++)C(fe.location+be,Le.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let be=0;be<fe.locationSize;be++)M(fe.location+be);s.bindBuffer(s.ARRAY_BUFFER,Pe);for(let be=0;be<fe.locationSize;be++)A(fe.location+be,K/fe.locationSize,xe,z,D*pe,(It+K/fe.locationSize*be)*pe,Qe)}else{if(Ne.isInstancedBufferAttribute){for(let Le=0;Le<fe.locationSize;Le++)C(fe.location+Le,Ne.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Ne.meshPerAttribute*Ne.count)}else for(let Le=0;Le<fe.locationSize;Le++)M(fe.location+Le);s.bindBuffer(s.ARRAY_BUFFER,Pe);for(let Le=0;Le<fe.locationSize;Le++)A(fe.location+Le,K/fe.locationSize,xe,z,K*pe,K/fe.locationSize*Le*pe,Qe)}}else if(ee!==void 0){let z=ee[ie];if(z!==void 0)switch(z.length){case 2:s.vertexAttrib2fv(fe.location,z);break;case 3:s.vertexAttrib3fv(fe.location,z);break;case 4:s.vertexAttrib4fv(fe.location,z);break;default:s.vertexAttrib1fv(fe.location,z)}}}}E()}function W(){Z();for(let P in a){let G=a[P];for(let B in G){let q=G[B];for(let X in q)m(q[X].object),delete q[X];delete G[B]}delete a[P]}}function _(P){if(a[P.id]===void 0)return;let G=a[P.id];for(let B in G){let q=G[B];for(let X in q)m(q[X].object),delete q[X];delete G[B]}delete a[P.id]}function T(P){for(let G in a){let B=a[G];if(B[P.id]===void 0)continue;let q=B[P.id];for(let X in q)m(q[X].object),delete q[X];delete B[P.id]}}function Z(){V(),h=!0,c!==l&&(c=l,f(c.object))}function V(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:Z,resetDefaultState:V,dispose:W,releaseStatesOfGeometry:_,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:M,disableUnusedAttributes:E}}function l0(s,e,t,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,m;if(i)f=s,m="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d;m++)this.render(h[m],u[m]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let m=0;for(let y=0;y<d;y++)m+=u[y];t.update(m,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function c0(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),g=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,M=o||e.has("OES_texture_float"),C=v&&M,E=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:p,maxVaryings:g,maxFragmentUniforms:w,vertexTextures:v,floatFragmentTextures:M,floatVertexTextures:C,maxSamples:E}}function h0(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Fn,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||m===null||m.length===0||r&&!p)r?h(null):c();else{let w=r?0:n,v=w*4,M=g.clippingState||null;l.value=M,M=h(m,d,v,f);for(let C=0;C!==v;++C)M[C]=t[C];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let g=f+y*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,M=f;v!==y;++v,M+=4)o.copy(u[v]).applyMatrix4(w,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function u0(s){let e=new WeakMap;function t(o,a){return a===zo?o.mapping=ps:a===Ho&&(o.mapping=ms),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===zo||a===Ho)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Zo(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var sa=class extends na{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hs=4,ch=[.125,.215,.35,.446,.526,.582],Ri=20,To=new sa,hh=new Se,Ao=null,Ro=0,Co=0,Ti=(1+Math.sqrt(5))/2,rs=1/Ti,uh=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,Ti,rs),new R(0,Ti,-rs),new R(rs,0,Ti),new R(-rs,0,Ti),new R(Ti,rs,0),new R(-Ti,rs,0)],ra=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ao,Ro,Co),e.scissorTest=!1,Ir(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Ws,format:gn,colorSpace:fi,depthBuffer:!1},i=dh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d0(r)),this._blurMaterial=f0(r,e,t)}return i}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,To)}_sceneToCubeUV(e,t,n,i){let a=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(hh),h.toneMapping=ri,h.autoClear=!1;let f=new qt({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),m=new nt(new Vn,f),y=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,y=!0):(f.color.copy(hh),y=!0);for(let g=0;g<6;g++){let w=g%3;w===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):w===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let v=this._cubeSize;Ir(i,w*v,g>2?v:0,v,v),h.setRenderTarget(i),y&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ps||e.mapping===ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ir(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,To)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=uh[(i-1)%uh.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new nt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),y=r/m,p=isFinite(r)?1+Math.floor(h*y):Ri;p>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ri}`);let g=[],w=0;for(let A=0;A<Ri;++A){let k=A/y,W=Math.exp(-k*k/2);g.push(W),A===0?w+=W:A<p&&(w+=2*W)}for(let A=0;A<g.length;A++)g[A]=g[A]/w;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let M=this._sizeLods[i],C=3*M*(i>v-hs?i-v+hs:0),E=4*(this._cubeSize-M);Ir(t,C,E,3*M,2*M),l.setRenderTarget(t),l.render(u,To)}};function d0(s){let e=[],t=[],n=[],i=s,r=s-hs+1+ch.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-hs?l=ch[o-s+hs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,y=3,p=2,g=1,w=new Float32Array(y*m*f),v=new Float32Array(p*m*f),M=new Float32Array(g*m*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,k=E>2?0:-1,W=[A,k,0,A+2/3,k,0,A+2/3,k+1,0,A,k,0,A+2/3,k+1,0,A,k+1,0];w.set(W,y*m*E),v.set(d,p*m*E);let _=[E,E,E,E,E,E];M.set(_,g*m*E)}let C=new mt;C.setAttribute("position",new bt(w,y)),C.setAttribute("uv",new bt(v,p)),C.setAttribute("faceIndex",new bt(M,g)),e.push(C),i>hs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function dh(s,e,t){let n=new Gn(s,e,t);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ir(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function f0(s,e,t){let n=new Float32Array(Ri),i=new R(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function fh(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function ph(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Dl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function p0(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===zo||l===Ho,h=l===ps||l===ms;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new ra(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new ra(s));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function m0(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function g0(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let y=d.morphAttributes[m];for(let p=0,g=y.length;p<g;p++)e.remove(y[p])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let y=f[m];for(let p=0,g=y.length;p<g;p++)e.update(y[p],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,y=0;if(f!==null){let w=f.array;y=f.version;for(let v=0,M=w.length;v<M;v+=3){let C=w[v+0],E=w[v+1],A=w[v+2];d.push(C,E,E,A,A,C)}}else if(m!==void 0){let w=m.array;y=m.version;for(let v=0,M=w.length/3-1;v<M;v+=3){let C=v+0,E=v+1,A=v+2;d.push(C,E,E,A,A,C)}}else return;let p=new(eu(d)?ta:ea)(d,1);p.version=y;let g=r.get(u);g&&e.remove(g),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function y0(s,e,t,n){let i=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,m){s.drawElements(r,m,a,f*l),t.update(m,r,1)}function u(f,m,y){if(y===0)return;let p,g;if(i)p=s,g="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,m,a,f*l,y),t.update(m,r,y)}function d(f,m,y){if(y===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<y;g++)this.render(f[g]/l,m[g]);else{p.multiDrawElementsWEBGL(r,m,0,a,f,0,y);let g=0;for(let w=0;w<y;w++)g+=m[w];t.update(g,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function v0(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function x0(s,e){return s[0]-e[0]}function _0(s,e){return Math.abs(e[1])-Math.abs(s[1])}function b0(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new ht,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=f!==void 0?f.length:0,y=r.get(h);if(y===void 0||y.count!==m){let Z=function(){_.dispose(),r.delete(h),h.removeEventListener("dispose",Z)};y!==void 0&&y.texture.dispose();let p=h.morphAttributes.position!==void 0,g=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),w===!0&&(E=3);let A=h.attributes.position.count*E,k=1;A>e.maxTextureSize&&(k=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let W=new Float32Array(A*k*4*m),_=new jr(W,A,k,m);_.type=Bn,_.needsUpdate=!0;let T=E*4;for(let V=0;V<m;V++){let P=v[V],G=M[V],B=C[V],q=A*k*4*V;for(let X=0;X<P.count;X++){let $=X*T;p===!0&&(o.fromBufferAttribute(P,X),W[q+$+0]=o.x,W[q+$+1]=o.y,W[q+$+2]=o.z,W[q+$+3]=0),g===!0&&(o.fromBufferAttribute(G,X),W[q+$+4]=o.x,W[q+$+5]=o.y,W[q+$+6]=o.z,W[q+$+7]=0),w===!0&&(o.fromBufferAttribute(B,X),W[q+$+8]=o.x,W[q+$+9]=o.y,W[q+$+10]=o.z,W[q+$+11]=B.itemSize===4?o.w:1)}}y={count:m,texture:_,size:new ae(A,k)},r.set(h,y),h.addEventListener("dispose",Z)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let p=0;for(let w=0;w<d.length;w++)p+=d[w];let g=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",g),u.getUniforms().setValue(s,"morphTargetInfluences",d)}u.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),u.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}else{let f=d===void 0?0:d.length,m=n[h.id];if(m===void 0||m.length!==f){m=[];for(let v=0;v<f;v++)m[v]=[v,0];n[h.id]=m}for(let v=0;v<f;v++){let M=m[v];M[0]=v,M[1]=d[v]}m.sort(_0);for(let v=0;v<8;v++)v<f&&m[v][1]?(a[v][0]=m[v][0],a[v][1]=m[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(x0);let y=h.morphAttributes.position,p=h.morphAttributes.normal,g=0;for(let v=0;v<8;v++){let M=a[v],C=M[0],E=M[1];C!==Number.MAX_SAFE_INTEGER&&E?(y&&h.getAttribute("morphTarget"+v)!==y[C]&&h.setAttribute("morphTarget"+v,y[C]),p&&h.getAttribute("morphNormal"+v)!==p[C]&&h.setAttribute("morphNormal"+v,p[C]),i[v]=E,g+=E):(y&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}let w=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(s,"morphTargetBaseInfluence",w),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function w0(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var aa=class extends Qt{constructor(e,t,n,i,r,o,a,l,c,h){if(h=h!==void 0?h:Ii,h!==Ii&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ii&&(n=ni),n===void 0&&h===gs&&(n=Li),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Wt,this.minFilter=l!==void 0?l:Wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ru=new Qt,au=new aa(1,1);au.compareFunction=jh;var ou=new jr,lu=new $o,cu=new ia,mh=[],gh=[],yh=new Float32Array(16),vh=new Float32Array(9),xh=new Float32Array(4);function _s(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=mh[i];if(r===void 0&&(r=new Float32Array(i),mh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function St(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Et(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function wa(s,e){let t=gh[e];t===void 0&&(t=new Int32Array(e),gh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function M0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function S0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2fv(this.addr,e),Et(t,e)}}function E0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;s.uniform3fv(this.addr,e),Et(t,e)}}function T0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4fv(this.addr,e),Et(t,e)}}function A0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;xh.set(n),s.uniformMatrix2fv(this.addr,!1,xh),Et(t,n)}}function R0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;vh.set(n),s.uniformMatrix3fv(this.addr,!1,vh),Et(t,n)}}function C0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;yh.set(n),s.uniformMatrix4fv(this.addr,!1,yh),Et(t,n)}}function P0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function L0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2iv(this.addr,e),Et(t,e)}}function I0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3iv(this.addr,e),Et(t,e)}}function k0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4iv(this.addr,e),Et(t,e)}}function D0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function U0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2uiv(this.addr,e),Et(t,e)}}function N0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3uiv(this.addr,e),Et(t,e)}}function O0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4uiv(this.addr,e),Et(t,e)}}function F0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?au:ru;t.setTexture2D(e||r,i)}function B0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||lu,i)}function z0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||cu,i)}function H0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ou,i)}function G0(s){switch(s){case 5126:return M0;case 35664:return S0;case 35665:return E0;case 35666:return T0;case 35674:return A0;case 35675:return R0;case 35676:return C0;case 5124:case 35670:return P0;case 35667:case 35671:return L0;case 35668:case 35672:return I0;case 35669:case 35673:return k0;case 5125:return D0;case 36294:return U0;case 36295:return N0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return H0}}function V0(s,e){s.uniform1fv(this.addr,e)}function W0(s,e){let t=_s(e,this.size,2);s.uniform2fv(this.addr,t)}function X0(s,e){let t=_s(e,this.size,3);s.uniform3fv(this.addr,t)}function q0(s,e){let t=_s(e,this.size,4);s.uniform4fv(this.addr,t)}function $0(s,e){let t=_s(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Y0(s,e){let t=_s(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Z0(s,e){let t=_s(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function J0(s,e){s.uniform1iv(this.addr,e)}function K0(s,e){s.uniform2iv(this.addr,e)}function j0(s,e){s.uniform3iv(this.addr,e)}function Q0(s,e){s.uniform4iv(this.addr,e)}function eg(s,e){s.uniform1uiv(this.addr,e)}function tg(s,e){s.uniform2uiv(this.addr,e)}function ng(s,e){s.uniform3uiv(this.addr,e)}function ig(s,e){s.uniform4uiv(this.addr,e)}function sg(s,e,t){let n=this.cache,i=e.length,r=wa(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||ru,r[o])}function rg(s,e,t){let n=this.cache,i=e.length,r=wa(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||lu,r[o])}function ag(s,e,t){let n=this.cache,i=e.length,r=wa(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||cu,r[o])}function og(s,e,t){let n=this.cache,i=e.length,r=wa(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ou,r[o])}function lg(s){switch(s){case 5126:return V0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return $0;case 35675:return Y0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return j0;case 35669:case 35673:return Q0;case 5125:return eg;case 36294:return tg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}var Jo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=G0(t.type)}},Ko=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lg(t.type)}},jo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Po=/(\w+)(\])?(\[|\.)?/g;function _h(s,e){s.seq.push(e),s.map[e.id]=e}function cg(s,e,t){let n=s.name,i=n.length;for(Po.lastIndex=0;;){let r=Po.exec(n),o=Po.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){_h(t,c===void 0?new Jo(a,s,e):new Ko(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new jo(a),_h(t,u)),t=u}}}var fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);cg(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function bh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var hg=37297,ug=0;function dg(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function fg(s){let e=tt.getPrimaries(tt.workingColorSpace),t=tt.getPrimaries(s),n;switch(e===t?n="":e===qr&&t===Xr?n="LinearDisplayP3ToLinearSRGB":e===Xr&&t===qr&&(n="LinearSRGBToLinearDisplayP3"),s){case fi:case ba:return[n,"LinearTransferOETF"];case Xt:case Il:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function wh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+dg(s.getShaderSource(e),o)}else return i}function pg(s,e){let t=fg(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function mg(s,e){let t;switch(e){case Cl:t="Linear";break;case vd:t="Reinhard";break;case xd:t="OptimizedCineon";break;case _d:t="ACESFilmic";break;case wd:t="AgX";break;case Md:t="Neutral";break;case bd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function gg(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(us).join(`
`)}function yg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function vg(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xg(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function us(s){return s!==""}function Mh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(s){return s.replace(_g,wg)}var bg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function wg(s,e){let t=ze[e];if(t===void 0){let n=bg.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qo(t)}var Mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(s){return s.replace(Mg,Sg)}function Sg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Th(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	`;return s.isWebGL2&&(e+=`precision ${s.precision} sampler3D;
		precision ${s.precision} sampler2DArray;
		precision ${s.precision} sampler2DShadow;
		precision ${s.precision} samplerCubeShadow;
		precision ${s.precision} sampler2DArrayShadow;
		precision ${s.precision} isampler2D;
		precision ${s.precision} isampler3D;
		precision ${s.precision} isamplerCube;
		precision ${s.precision} isampler2DArray;
		precision ${s.precision} usampler2D;
		precision ${s.precision} usampler3D;
		precision ${s.precision} usamplerCube;
		precision ${s.precision} usampler2DArray;
		`),s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Eg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Vh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===qu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function Tg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ps:case ms:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ag(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ms&&(e="ENVMAP_MODE_REFRACTION"),e}function Rg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case xa:e="ENVMAP_BLENDING_MULTIPLY";break;case gd:e="ENVMAP_BLENDING_MIX";break;case yd:e="ENVMAP_BLENDING_ADD";break}return e}function Cg(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Pg(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Eg(t),c=Tg(t),h=Ag(t),u=Rg(t),d=Cg(t),f=t.isWebGL2?"":gg(t),m=yg(t),y=vg(r),p=i.createProgram(),g,w,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(us).join(`
`),g.length>0&&(g+=`
`),w=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(us).join(`
`),w.length>0&&(w+=`
`)):(g=[Th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),w=[f,Th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?ze.tonemapping_pars_fragment:"",t.toneMapping!==ri?mg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,pg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(us).join(`
`)),o=Qo(o),o=Mh(o,t),o=Sh(o,t),a=Qo(a),a=Mh(a,t),a=Sh(a,t),o=Eh(o),a=Eh(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,w=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let M=v+g+o,C=v+w+a,E=bh(i,i.VERTEX_SHADER,M),A=bh(i,i.FRAGMENT_SHADER,C);i.attachShader(p,E),i.attachShader(p,A),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function k(Z){if(s.debug.checkShaderErrors){let V=i.getProgramInfoLog(p).trim(),P=i.getShaderInfoLog(E).trim(),G=i.getShaderInfoLog(A).trim(),B=!0,q=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,E,A);else{let X=wh(i,E,"vertex"),$=wh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+Z.name+`
Material Type: `+Z.type+`

Program Info Log: `+V+`
`+X+`
`+$)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(P===""||G==="")&&(q=!1);q&&(Z.diagnostics={runnable:B,programLog:V,vertexShader:{log:P,prefix:g},fragmentShader:{log:G,prefix:w}})}i.deleteShader(E),i.deleteShader(A),W=new fs(i,p),_=xg(i,p)}let W;this.getUniforms=function(){return W===void 0&&k(this),W};let _;this.getAttributes=function(){return _===void 0&&k(this),_};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(p,hg)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ug++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=A,this}var Lg=0,el=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tl(e),t.set(e,n)),n}},tl=class{constructor(e){this.id=Lg++,this.code=e,this.usedTimes=0}};function Ig(s,e,t,n,i,r,o){let a=new Qr,l=new el,c=new Set,h=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,f=i.vertexTextures,m=i.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,T,Z,V,P){let G=V.fog,B=P.geometry,q=_.isMeshStandardMaterial?V.environment:null,X=(_.isMeshStandardMaterial?t:e).get(_.envMap||q),$=X&&X.mapping===_a?X.image.height:null,ee=y[_.type];_.precision!==null&&(m=i.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));let ie=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,fe=ie!==void 0?ie.length:0,Ne=0;B.morphAttributes.position!==void 0&&(Ne=1),B.morphAttributes.normal!==void 0&&(Ne=2),B.morphAttributes.color!==void 0&&(Ne=3);let z,K,de,Pe;if(ee){let st=En[ee];z=st.vertexShader,K=st.fragmentShader}else z=_.vertexShader,K=_.fragmentShader,l.update(_),de=l.getVertexShaderID(_),Pe=l.getFragmentShaderID(_);let xe=s.getRenderTarget(),pe=P.isInstancedMesh===!0,Qe=P.isBatchedMesh===!0,Le=!!_.map,D=!!_.matcap,It=!!X,be=!!_.aoMap,We=!!_.lightMap,Me=!!_.bumpMap,Ye=!!_.normalMap,Ge=!!_.displacementMap,Xe=!!_.emissiveMap,xt=!!_.metalnessMap,S=!!_.roughnessMap,x=_.anisotropy>0,H=_.clearcoat>0,Y=_.iridescence>0,j=_.sheen>0,J=_.transmission>0,Oe=x&&!!_.anisotropyMap,Te=H&&!!_.clearcoatMap,se=H&&!!_.clearcoatNormalMap,oe=H&&!!_.clearcoatRoughnessMap,Fe=Y&&!!_.iridescenceMap,Q=Y&&!!_.iridescenceThicknessMap,wt=j&&!!_.sheenColorMap,qe=j&&!!_.sheenRoughnessMap,_e=!!_.specularMap,me=!!_.specularColorMap,ge=!!_.specularIntensityMap,Ze=J&&!!_.transmissionMap,ke=J&&!!_.thicknessMap,ot=!!_.gradientMap,L=!!_.alphaMap,re=_.alphaTest>0,N=!!_.alphaHash,te=!!_.extensions,le=ri;_.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(le=s.toneMapping);let $e={isWebGL2:u,shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:z,fragmentShader:K,defines:_.defines,customVertexShaderID:de,customFragmentShaderID:Pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:Qe,instancing:pe,instancingColor:pe&&P.instanceColor!==null,instancingMorph:pe&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:fi,alphaToCoverage:!!_.alphaToCoverage,map:Le,matcap:D,envMap:It,envMapMode:It&&X.mapping,envMapCubeUVHeight:$,aoMap:be,lightMap:We,bumpMap:Me,normalMap:Ye,displacementMap:f&&Ge,emissiveMap:Xe,normalMapObjectSpace:Ye&&_.normalMapType===Dd,normalMapTangentSpace:Ye&&_.normalMapType===Ll,metalnessMap:xt,roughnessMap:S,anisotropy:x,anisotropyMap:Oe,clearcoat:H,clearcoatMap:Te,clearcoatNormalMap:se,clearcoatRoughnessMap:oe,iridescence:Y,iridescenceMap:Fe,iridescenceThicknessMap:Q,sheen:j,sheenColorMap:wt,sheenRoughnessMap:qe,specularMap:_e,specularColorMap:me,specularIntensityMap:ge,transmission:J,transmissionMap:Ze,thicknessMap:ke,gradientMap:ot,opaque:_.transparent===!1&&_.blending===si&&_.alphaToCoverage===!1,alphaMap:L,alphaTest:re,alphaHash:N,combine:_.combine,mapUv:Le&&p(_.map.channel),aoMapUv:be&&p(_.aoMap.channel),lightMapUv:We&&p(_.lightMap.channel),bumpMapUv:Me&&p(_.bumpMap.channel),normalMapUv:Ye&&p(_.normalMap.channel),displacementMapUv:Ge&&p(_.displacementMap.channel),emissiveMapUv:Xe&&p(_.emissiveMap.channel),metalnessMapUv:xt&&p(_.metalnessMap.channel),roughnessMapUv:S&&p(_.roughnessMap.channel),anisotropyMapUv:Oe&&p(_.anisotropyMap.channel),clearcoatMapUv:Te&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:se&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:qe&&p(_.sheenRoughnessMap.channel),specularMapUv:_e&&p(_.specularMap.channel),specularColorMapUv:me&&p(_.specularColorMap.channel),specularIntensityMapUv:ge&&p(_.specularIntensityMap.channel),transmissionMapUv:Ze&&p(_.transmissionMap.channel),thicknessMapUv:ke&&p(_.thicknessMap.channel),alphaMapUv:L&&p(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ye||x),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(Le||L),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:P.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ne,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&Z.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Le&&_.map.isVideoTexture===!0&&tt.getTransfer(_.map.colorSpace)===at,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ut,flipSided:_.side===Ft,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:te&&_.extensions.derivatives===!0,extensionFragDepth:te&&_.extensions.fragDepth===!0,extensionDrawBuffers:te&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:te&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:te&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:te&&_.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function w(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let Z in _.defines)T.push(Z),T.push(_.defines[Z]);return _.isRawShaderMaterial===!1&&(v(T,_),M(T,_),T.push(s.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function v(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function M(_,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.instancingMorph&&a.enable(4),T.matcap&&a.enable(5),T.envMap&&a.enable(6),T.normalMapObjectSpace&&a.enable(7),T.normalMapTangentSpace&&a.enable(8),T.clearcoat&&a.enable(9),T.iridescence&&a.enable(10),T.alphaTest&&a.enable(11),T.vertexColors&&a.enable(12),T.vertexAlphas&&a.enable(13),T.vertexUv1s&&a.enable(14),T.vertexUv2s&&a.enable(15),T.vertexUv3s&&a.enable(16),T.vertexTangents&&a.enable(17),T.anisotropy&&a.enable(18),T.alphaHash&&a.enable(19),T.batching&&a.enable(20),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.alphaToCoverage&&a.enable(20),_.push(a.mask)}function C(_){let T=y[_.type],Z;if(T){let V=En[T];Z=xf.clone(V.uniforms)}else Z=_.uniforms;return Z}function E(_,T){let Z;for(let V=0,P=h.length;V<P;V++){let G=h[V];if(G.cacheKey===T){Z=G,++Z.usedTimes;break}}return Z===void 0&&(Z=new Pg(s,T,_,r),h.push(Z)),Z}function A(_){if(--_.usedTimes===0){let T=h.indexOf(_);h[T]=h[h.length-1],h.pop(),_.destroy()}}function k(_){l.remove(_)}function W(){l.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:C,acquireProgram:E,releaseProgram:A,releaseShaderCache:k,programs:h,dispose:W}}function kg(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function Dg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ah(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Rh(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,y,p){let g=s[e];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:y,group:p},s[e]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=y,g.group=p),e++,g}function a(u,d,f,m,y,p){let g=o(u,d,f,m,y,p);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):t.push(g)}function l(u,d,f,m,y,p){let g=o(u,d,f,m,y,p);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):t.unshift(g)}function c(u,d){t.length>1&&t.sort(u||Dg),n.length>1&&n.sort(d||Ah),i.length>1&&i.sort(d||Ah)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Ug(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Rh,s.set(n,[o])):i>=r.length?(o=new Rh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ng(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Se};break;case"SpotLight":t={position:new R,direction:new R,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function Og(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Fg=0;function Bg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function zg(s,e){let t=new Ng,n=Og(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new R);let r=new R,o=new it,a=new it;function l(h,u){let d=0,f=0,m=0;for(let Z=0;Z<9;Z++)i.probe[Z].set(0,0,0);let y=0,p=0,g=0,w=0,v=0,M=0,C=0,E=0,A=0,k=0,W=0;h.sort(Bg);let _=u===!0?Math.PI:1;for(let Z=0,V=h.length;Z<V;Z++){let P=h[Z],G=P.color,B=P.intensity,q=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=G.r*B*_,f+=G.g*B*_,m+=G.b*B*_;else if(P.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(P.sh.coefficients[$],B);W++}else if(P.isDirectionalLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity*_),P.castShadow){let ee=P.shadow,ie=n.get(P);ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.directionalShadow[y]=ie,i.directionalShadowMap[y]=X,i.directionalShadowMatrix[y]=P.shadow.matrix,M++}i.directional[y]=$,y++}else if(P.isSpotLight){let $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(G).multiplyScalar(B*_),$.distance=q,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[g]=$;let ee=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,ee.updateMatrices(P),P.castShadow&&k++),i.spotLightMatrix[g]=ee.matrix,P.castShadow){let ie=n.get(P);ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.spotShadow[g]=ie,i.spotShadowMap[g]=X,E++}g++}else if(P.isRectAreaLight){let $=t.get(P);$.color.copy(G).multiplyScalar(B),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=$,w++}else if(P.isPointLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity*_),$.distance=P.distance,$.decay=P.decay,P.castShadow){let ee=P.shadow,ie=n.get(P);ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,ie.shadowCameraNear=ee.camera.near,ie.shadowCameraFar=ee.camera.far,i.pointShadow[p]=ie,i.pointShadowMap[p]=X,i.pointShadowMatrix[p]=P.shadow.matrix,C++}i.point[p]=$,p++}else if(P.isHemisphereLight){let $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(B*_),$.groundColor.copy(P.groundColor).multiplyScalar(B*_),i.hemi[v]=$,v++}}w>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ne.LTC_FLOAT_1,i.rectAreaLTC2=ne.LTC_FLOAT_2):(i.rectAreaLTC1=ne.LTC_HALF_1,i.rectAreaLTC2=ne.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ne.LTC_FLOAT_1,i.rectAreaLTC2=ne.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ne.LTC_HALF_1,i.rectAreaLTC2=ne.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=m;let T=i.hash;(T.directionalLength!==y||T.pointLength!==p||T.spotLength!==g||T.rectAreaLength!==w||T.hemiLength!==v||T.numDirectionalShadows!==M||T.numPointShadows!==C||T.numSpotShadows!==E||T.numSpotMaps!==A||T.numLightProbes!==W)&&(i.directional.length=y,i.spot.length=g,i.rectArea.length=w,i.point.length=p,i.hemi.length=v,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=E+A-k,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=W,T.directionalLength=y,T.pointLength=p,T.spotLength=g,T.rectAreaLength=w,T.hemiLength=v,T.numDirectionalShadows=M,T.numPointShadows=C,T.numSpotShadows=E,T.numSpotMaps=A,T.numLightProbes=W,i.version=Fg++)}function c(h,u){let d=0,f=0,m=0,y=0,p=0,g=u.matrixWorldInverse;for(let w=0,v=h.length;w<v;w++){let M=h[w];if(M.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(g),d++}else if(M.isSpotLight){let C=i.spot[m];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let C=i.rectArea[y];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),a.identity(),o.copy(M.matrixWorld),o.premultiply(g),a.extractRotation(o),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let C=i.point[f];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let C=i.hemi[p];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:l,setupView:c,state:i}}function Ch(s,e){let t=new zg(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Hg(s,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Ch(s,e),t.set(r,[l])):o>=a.length?(l=new Ch(s,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var nl=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Wg(s,e,t){let n=new $s,i=new ae,r=new ae,o=new ht,a=new nl({depthPacking:kd}),l=new il,c={},h=t.maxTextureSize,u={[oi]:Ft,[Ft]:oi,[ut]:ut},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Gg,fragmentShader:Vg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new mt;m.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new nt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vh;let g=this.type;this.render=function(E,A,k){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let W=s.getRenderTarget(),_=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(ii),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let V=g!==On&&this.type===On,P=g===On&&this.type!==On;for(let G=0,B=E.length;G<B;G++){let q=E[G],X=q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let $=X.getFrameExtents();if(i.multiply($),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,X.mapSize.y=r.y)),X.map===null||V===!0||P===!0){let ie=this.type!==On?{minFilter:Wt,magFilter:Wt}:{};X.map!==null&&X.map.dispose(),X.map=new Gn(i.x,i.y,ie),X.map.texture.name=q.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let ee=X.getViewportCount();for(let ie=0;ie<ee;ie++){let fe=X.getViewport(ie);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),Z.viewport(o),X.updateMatrices(q,ie),n=X.getFrustum(),M(A,k,X.camera,q,this.type)}X.isPointLightShadow!==!0&&this.type===On&&w(X,k),X.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(W,_,T)};function w(E,A){let k=e.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Gn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,k,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,k,f,y,null)}function v(E,A,k,W){let _=null,T=k.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)_=T;else if(_=k.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let Z=_.uuid,V=A.uuid,P=c[Z];P===void 0&&(P={},c[Z]=P);let G=P[V];G===void 0&&(G=_.clone(),P[V]=G,A.addEventListener("dispose",C)),_=G}if(_.visible=A.visible,_.wireframe=A.wireframe,W===On?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,k.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let Z=s.properties.get(_);Z.light=k}return _}function M(E,A,k,W,_){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===On)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld);let V=e.update(E),P=E.material;if(Array.isArray(P)){let G=V.groups;for(let B=0,q=G.length;B<q;B++){let X=G[B],$=P[X.materialIndex];if($&&$.visible){let ee=v(E,$,W,_);E.onBeforeShadow(s,E,A,k,V,ee,X),s.renderBufferDirect(k,null,V,ee,E,X),E.onAfterShadow(s,E,A,k,V,ee,X)}}}else if(P.visible){let G=v(E,P,W,_);E.onBeforeShadow(s,E,A,k,V,G,null),s.renderBufferDirect(k,null,V,G,E,null),E.onAfterShadow(s,E,A,k,V,G,null)}}let Z=E.children;for(let V=0,P=Z.length;V<P;V++)M(Z[V],A,k,W,_)}function C(E){E.target.removeEventListener("dispose",C);for(let k in c){let W=c[k],_=E.target.uuid;_ in W&&(W[_].dispose(),delete W[_])}}}function Xg(s,e,t){let n=t.isWebGL2;function i(){let L=!1,re=new ht,N=null,te=new ht(0,0,0,0);return{setMask:function(le){N!==le&&!L&&(s.colorMask(le,le,le,le),N=le)},setLocked:function(le){L=le},setClear:function(le,$e,st,kt,an){an===!0&&(le*=kt,$e*=kt,st*=kt),re.set(le,$e,st,kt),te.equals(re)===!1&&(s.clearColor(le,$e,st,kt),te.copy(re))},reset:function(){L=!1,N=null,te.set(-1,0,0,0)}}}function r(){let L=!1,re=null,N=null,te=null;return{setTest:function(le){le?pe(s.DEPTH_TEST):Qe(s.DEPTH_TEST)},setMask:function(le){re!==le&&!L&&(s.depthMask(le),re=le)},setFunc:function(le){if(N!==le){switch(le){case cd:s.depthFunc(s.NEVER);break;case hd:s.depthFunc(s.ALWAYS);break;case ud:s.depthFunc(s.LESS);break;case Hr:s.depthFunc(s.LEQUAL);break;case dd:s.depthFunc(s.EQUAL);break;case fd:s.depthFunc(s.GEQUAL);break;case pd:s.depthFunc(s.GREATER);break;case md:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}N=le}},setLocked:function(le){L=le},setClear:function(le){te!==le&&(s.clearDepth(le),te=le)},reset:function(){L=!1,re=null,N=null,te=null}}}function o(){let L=!1,re=null,N=null,te=null,le=null,$e=null,st=null,kt=null,an=null;return{setTest:function(rt){L||(rt?pe(s.STENCIL_TEST):Qe(s.STENCIL_TEST))},setMask:function(rt){re!==rt&&!L&&(s.stencilMask(rt),re=rt)},setFunc:function(rt,Ht,Sn){(N!==rt||te!==Ht||le!==Sn)&&(s.stencilFunc(rt,Ht,Sn),N=rt,te=Ht,le=Sn)},setOp:function(rt,Ht,Sn){($e!==rt||st!==Ht||kt!==Sn)&&(s.stencilOp(rt,Ht,Sn),$e=rt,st=Ht,kt=Sn)},setLocked:function(rt){L=rt},setClear:function(rt){an!==rt&&(s.clearStencil(rt),an=rt)},reset:function(){L=!1,re=null,N=null,te=null,le=null,$e=null,st=null,kt=null,an=null}}}let a=new i,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},m=new WeakMap,y=[],p=null,g=!1,w=null,v=null,M=null,C=null,E=null,A=null,k=null,W=new Se(0,0,0),_=0,T=!1,Z=null,V=null,P=null,G=null,B=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,$=0,ee=s.getParameter(s.VERSION);ee.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(ee)[1]),X=$>=1):ee.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),X=$>=2);let ie=null,fe={},Ne=s.getParameter(s.SCISSOR_BOX),z=s.getParameter(s.VIEWPORT),K=new ht().fromArray(Ne),de=new ht().fromArray(z);function Pe(L,re,N,te){let le=new Uint8Array(4),$e=s.createTexture();s.bindTexture(L,$e),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let st=0;st<N;st++)n&&(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)?s.texImage3D(re,0,s.RGBA,1,1,te,0,s.RGBA,s.UNSIGNED_BYTE,le):s.texImage2D(re+st,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,le);return $e}let xe={};xe[s.TEXTURE_2D]=Pe(s.TEXTURE_2D,s.TEXTURE_2D,1),xe[s.TEXTURE_CUBE_MAP]=Pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(xe[s.TEXTURE_2D_ARRAY]=Pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xe[s.TEXTURE_3D]=Pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),pe(s.DEPTH_TEST),l.setFunc(Hr),Ge(!1),Xe(lc),pe(s.CULL_FACE),Me(ii);function pe(L){d[L]!==!0&&(s.enable(L),d[L]=!0)}function Qe(L){d[L]!==!1&&(s.disable(L),d[L]=!1)}function Le(L,re){return f[L]!==re?(s.bindFramebuffer(L,re),f[L]=re,n&&(L===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=re),L===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=re)),!0):!1}function D(L,re){let N=y,te=!1;if(L){N=m.get(re),N===void 0&&(N=[],m.set(re,N));let le=L.textures;if(N.length!==le.length||N[0]!==s.COLOR_ATTACHMENT0){for(let $e=0,st=le.length;$e<st;$e++)N[$e]=s.COLOR_ATTACHMENT0+$e;N.length=le.length,te=!0}}else N[0]!==s.BACK&&(N[0]=s.BACK,te=!0);if(te)if(t.isWebGL2)s.drawBuffers(N);else if(e.has("WEBGL_draw_buffers")===!0)e.get("WEBGL_draw_buffers").drawBuffersWEBGL(N);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function It(L){return p!==L?(s.useProgram(L),p=L,!0):!1}let be={[Ai]:s.FUNC_ADD,[Yu]:s.FUNC_SUBTRACT,[Zu]:s.FUNC_REVERSE_SUBTRACT};if(n)be[uc]=s.MIN,be[dc]=s.MAX;else{let L=e.get("EXT_blend_minmax");L!==null&&(be[uc]=L.MIN_EXT,be[dc]=L.MAX_EXT)}let We={[Ju]:s.ZERO,[Ku]:s.ONE,[ju]:s.SRC_COLOR,[Fo]:s.SRC_ALPHA,[sd]:s.SRC_ALPHA_SATURATE,[nd]:s.DST_COLOR,[ed]:s.DST_ALPHA,[Qu]:s.ONE_MINUS_SRC_COLOR,[Bo]:s.ONE_MINUS_SRC_ALPHA,[id]:s.ONE_MINUS_DST_COLOR,[td]:s.ONE_MINUS_DST_ALPHA,[rd]:s.CONSTANT_COLOR,[ad]:s.ONE_MINUS_CONSTANT_COLOR,[od]:s.CONSTANT_ALPHA,[ld]:s.ONE_MINUS_CONSTANT_ALPHA};function Me(L,re,N,te,le,$e,st,kt,an,rt){if(L===ii){g===!0&&(Qe(s.BLEND),g=!1);return}if(g===!1&&(pe(s.BLEND),g=!0),L!==$u){if(L!==w||rt!==T){if((v!==Ai||E!==Ai)&&(s.blendEquation(s.FUNC_ADD),v=Ai,E=Ai),rt)switch(L){case si:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Tn:s.blendFunc(s.ONE,s.ONE);break;case cc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case si:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Tn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case cc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,C=null,A=null,k=null,W.set(0,0,0),_=0,w=L,T=rt}return}le=le||re,$e=$e||N,st=st||te,(re!==v||le!==E)&&(s.blendEquationSeparate(be[re],be[le]),v=re,E=le),(N!==M||te!==C||$e!==A||st!==k)&&(s.blendFuncSeparate(We[N],We[te],We[$e],We[st]),M=N,C=te,A=$e,k=st),(kt.equals(W)===!1||an!==_)&&(s.blendColor(kt.r,kt.g,kt.b,an),W.copy(kt),_=an),w=L,T=!1}function Ye(L,re){L.side===ut?Qe(s.CULL_FACE):pe(s.CULL_FACE);let N=L.side===Ft;re&&(N=!N),Ge(N),L.blending===si&&L.transparent===!1?Me(ii):Me(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),a.setMask(L.colorWrite);let te=L.stencilWrite;c.setTest(te),te&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),S(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?pe(s.SAMPLE_ALPHA_TO_COVERAGE):Qe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(L){Z!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),Z=L)}function Xe(L){L!==Wu?(pe(s.CULL_FACE),L!==V&&(L===lc?s.cullFace(s.BACK):L===Xu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Qe(s.CULL_FACE),V=L}function xt(L){L!==P&&(X&&s.lineWidth(L),P=L)}function S(L,re,N){L?(pe(s.POLYGON_OFFSET_FILL),(G!==re||B!==N)&&(s.polygonOffset(re,N),G=re,B=N)):Qe(s.POLYGON_OFFSET_FILL)}function x(L){L?pe(s.SCISSOR_TEST):Qe(s.SCISSOR_TEST)}function H(L){L===void 0&&(L=s.TEXTURE0+q-1),ie!==L&&(s.activeTexture(L),ie=L)}function Y(L,re,N){N===void 0&&(ie===null?N=s.TEXTURE0+q-1:N=ie);let te=fe[N];te===void 0&&(te={type:void 0,texture:void 0},fe[N]=te),(te.type!==L||te.texture!==re)&&(ie!==N&&(s.activeTexture(N),ie=N),s.bindTexture(L,re||xe[L]),te.type=L,te.texture=re)}function j(){let L=fe[ie];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Oe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function wt(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qe(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(L){K.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function ge(L){de.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),de.copy(L))}function Ze(L,re){let N=u.get(re);N===void 0&&(N=new WeakMap,u.set(re,N));let te=N.get(L);te===void 0&&(te=s.getUniformBlockIndex(re,L.name),N.set(L,te))}function ke(L,re){let te=u.get(re).get(L);h.get(re)!==te&&(s.uniformBlockBinding(re,te,L.__bindingPointIndex),h.set(re,te))}function ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},ie=null,fe={},f={},m=new WeakMap,y=[],p=null,g=!1,w=null,v=null,M=null,C=null,E=null,A=null,k=null,W=new Se(0,0,0),_=0,T=!1,Z=null,V=null,P=null,G=null,B=null,K.set(0,0,s.canvas.width,s.canvas.height),de.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:pe,disable:Qe,bindFramebuffer:Le,drawBuffers:D,useProgram:It,setBlending:Me,setMaterial:Ye,setFlipSided:Ge,setCullFace:Xe,setLineWidth:xt,setPolygonOffset:S,setScissorTest:x,activeTexture:H,bindTexture:Y,unbindTexture:j,compressedTexImage2D:J,compressedTexImage3D:Oe,texImage2D:qe,texImage3D:_e,updateUBOMapping:Ze,uniformBlockBinding:ke,texStorage2D:Q,texStorage3D:wt,texSubImage2D:Te,texSubImage3D:se,compressedTexSubImage2D:oe,compressedTexSubImage3D:Fe,scissor:me,viewport:ge,reset:ot}}function qg(s,e,t,n,i,r,o){let a=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ae,u=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(S,x){return m?new OffscreenCanvas(S,x):Zr("canvas")}function p(S,x,H,Y){let j=1,J=xt(S);if((J.width>Y||J.height>Y)&&(j=Y/Math.max(J.width,J.height)),j<1||x===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let Oe=x?Yr:Math.floor,Te=Oe(j*J.width),se=Oe(j*J.height);d===void 0&&(d=y(Te,se));let oe=H?y(Te,se):d;return oe.width=Te,oe.height=se,oe.getContext("2d").drawImage(S,0,0,Te,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Te+"x"+se+")."),oe}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),S;return S}function g(S){let x=xt(S);return Xo(x.width)&&Xo(x.height)}function w(S){return a?!1:S.wrapS!==mn||S.wrapT!==mn||S.minFilter!==Wt&&S.minFilter!==$t}function v(S,x){return S.generateMipmaps&&x&&S.minFilter!==Wt&&S.minFilter!==$t}function M(S){s.generateMipmap(S)}function C(S,x,H,Y,j=!1){if(a===!1)return x;if(S!==null){if(s[S]!==void 0)return s[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let J=x;if(x===s.RED&&(H===s.FLOAT&&(J=s.R32F),H===s.HALF_FLOAT&&(J=s.R16F),H===s.UNSIGNED_BYTE&&(J=s.R8)),x===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.R8UI),H===s.UNSIGNED_SHORT&&(J=s.R16UI),H===s.UNSIGNED_INT&&(J=s.R32UI),H===s.BYTE&&(J=s.R8I),H===s.SHORT&&(J=s.R16I),H===s.INT&&(J=s.R32I)),x===s.RG&&(H===s.FLOAT&&(J=s.RG32F),H===s.HALF_FLOAT&&(J=s.RG16F),H===s.UNSIGNED_BYTE&&(J=s.RG8)),x===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RG8UI),H===s.UNSIGNED_SHORT&&(J=s.RG16UI),H===s.UNSIGNED_INT&&(J=s.RG32UI),H===s.BYTE&&(J=s.RG8I),H===s.SHORT&&(J=s.RG16I),H===s.INT&&(J=s.RG32I)),x===s.RGBA){let Oe=j?Wr:tt.getTransfer(Y);H===s.FLOAT&&(J=s.RGBA32F),H===s.HALF_FLOAT&&(J=s.RGBA16F),H===s.UNSIGNED_BYTE&&(J=Oe===at?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function E(S,x,H){return v(S,H)===!0||S.isFramebufferTexture&&S.minFilter!==Wt&&S.minFilter!==$t?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function A(S){return S===Wt||S===fc||S===Cs?s.NEAREST:s.LINEAR}function k(S){let x=S.target;x.removeEventListener("dispose",k),_(x),x.isVideoTexture&&u.delete(x)}function W(S){let x=S.target;x.removeEventListener("dispose",W),Z(x)}function _(S){let x=n.get(S);if(x.__webglInit===void 0)return;let H=S.source,Y=f.get(H);if(Y){let j=Y[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&T(S),Object.keys(Y).length===0&&f.delete(H)}n.remove(S)}function T(S){let x=n.get(S);s.deleteTexture(x.__webglTexture);let H=S.source,Y=f.get(H);delete Y[x.__cacheKey],o.memory.textures--}function Z(S){let x=n.get(S);if(S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let j=0;j<x.__webglFramebuffer[Y].length;j++)s.deleteFramebuffer(x.__webglFramebuffer[Y][j]);else s.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)s.deleteFramebuffer(x.__webglFramebuffer[Y]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let H=S.textures;for(let Y=0,j=H.length;Y<j;Y++){let J=n.get(H[Y]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(H[Y])}n.remove(S)}let V=0;function P(){V=0}function G(){let S=V;return S>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+i.maxTextures),V+=1,S}function B(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function q(S,x){let H=n.get(S);if(S.isVideoTexture&&Ge(S),S.isRenderTargetTexture===!1&&S.version>0&&H.__version!==S.version){let Y=S.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(H,S,x);return}}t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+x)}function X(S,x){let H=n.get(S);if(S.version>0&&H.__version!==S.version){de(H,S,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+x)}function $(S,x){let H=n.get(S);if(S.version>0&&H.__version!==S.version){de(H,S,x);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+x)}function ee(S,x){let H=n.get(S);if(S.version>0&&H.__version!==S.version){Pe(H,S,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+x)}let ie={[Vs]:s.REPEAT,[mn]:s.CLAMP_TO_EDGE,[Go]:s.MIRRORED_REPEAT},fe={[Wt]:s.NEAREST,[fc]:s.NEAREST_MIPMAP_NEAREST,[Cs]:s.NEAREST_MIPMAP_LINEAR,[$t]:s.LINEAR,[Qa]:s.LINEAR_MIPMAP_NEAREST,[Ci]:s.LINEAR_MIPMAP_LINEAR},Ne={[Ud]:s.NEVER,[Hd]:s.ALWAYS,[Nd]:s.LESS,[jh]:s.LEQUAL,[Od]:s.EQUAL,[zd]:s.GEQUAL,[Fd]:s.GREATER,[Bd]:s.NOTEQUAL};function z(S,x,H){if(x.type===Bn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===$t||x.magFilter===Qa||x.magFilter===Cs||x.magFilter===Ci||x.minFilter===$t||x.minFilter===Qa||x.minFilter===Cs||x.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),H?(s.texParameteri(S,s.TEXTURE_WRAP_S,ie[x.wrapS]),s.texParameteri(S,s.TEXTURE_WRAP_T,ie[x.wrapT]),(S===s.TEXTURE_3D||S===s.TEXTURE_2D_ARRAY)&&s.texParameteri(S,s.TEXTURE_WRAP_R,ie[x.wrapR]),s.texParameteri(S,s.TEXTURE_MAG_FILTER,fe[x.magFilter]),s.texParameteri(S,s.TEXTURE_MIN_FILTER,fe[x.minFilter])):(s.texParameteri(S,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(S,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(S===s.TEXTURE_3D||S===s.TEXTURE_2D_ARRAY)&&s.texParameteri(S,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(x.wrapS!==mn||x.wrapT!==mn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(S,s.TEXTURE_MAG_FILTER,A(x.magFilter)),s.texParameteri(S,s.TEXTURE_MIN_FILTER,A(x.minFilter)),x.minFilter!==Wt&&x.minFilter!==$t&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(s.texParameteri(S,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(S,s.TEXTURE_COMPARE_FUNC,Ne[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Wt||x.minFilter!==Cs&&x.minFilter!==Ci||x.type===Bn&&e.has("OES_texture_float_linear")===!1||a===!1&&x.type===Ws&&e.has("OES_texture_half_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(S,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function K(S,x){let H=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",k));let Y=x.source,j=f.get(Y);j===void 0&&(j={},f.set(Y,j));let J=B(x);if(J!==S.__cacheKey){j[J]===void 0&&(j[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),j[J].usedTimes++;let Oe=j[S.__cacheKey];Oe!==void 0&&(j[S.__cacheKey].usedTimes--,Oe.usedTimes===0&&T(x)),S.__cacheKey=J,S.__webglTexture=j[J].texture}return H}function de(S,x,H){let Y=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=s.TEXTURE_3D);let j=K(S,x),J=x.source;t.bindTexture(Y,S.__webglTexture,s.TEXTURE0+H);let Oe=n.get(J);if(J.version!==Oe.__version||j===!0){t.activeTexture(s.TEXTURE0+H);let Te=tt.getPrimaries(tt.workingColorSpace),se=x.colorSpace===ti?null:tt.getPrimaries(x.colorSpace),oe=x.colorSpace===ti||Te===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Fe=w(x)&&g(x.image)===!1,Q=p(x.image,Fe,!1,i.maxTextureSize);Q=Xe(x,Q);let wt=g(Q)||a,qe=r.convert(x.format,x.colorSpace),_e=r.convert(x.type),me=C(x.internalFormat,qe,_e,x.colorSpace,x.isVideoTexture);z(Y,x,wt);let ge,Ze=x.mipmaps,ke=a&&x.isVideoTexture!==!0&&me!==Kh,ot=Oe.__version===void 0||j===!0,L=J.dataReady,re=E(x,Q,wt);if(x.isDepthTexture)me=s.DEPTH_COMPONENT,a?x.type===Bn?me=s.DEPTH_COMPONENT32F:x.type===ni?me=s.DEPTH_COMPONENT24:x.type===Li?me=s.DEPTH24_STENCIL8:me=s.DEPTH_COMPONENT16:x.type===Bn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===Ii&&me===s.DEPTH_COMPONENT&&x.type!==Pl&&x.type!==ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=ni,_e=r.convert(x.type)),x.format===gs&&me===s.DEPTH_COMPONENT&&(me=s.DEPTH_STENCIL,x.type!==Li&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=Li,_e=r.convert(x.type))),ot&&(ke?t.texStorage2D(s.TEXTURE_2D,1,me,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,me,Q.width,Q.height,0,qe,_e,null));else if(x.isDataTexture)if(Ze.length>0&&wt){ke&&ot&&t.texStorage2D(s.TEXTURE_2D,re,me,Ze[0].width,Ze[0].height);for(let N=0,te=Ze.length;N<te;N++)ge=Ze[N],ke?L&&t.texSubImage2D(s.TEXTURE_2D,N,0,0,ge.width,ge.height,qe,_e,ge.data):t.texImage2D(s.TEXTURE_2D,N,me,ge.width,ge.height,0,qe,_e,ge.data);x.generateMipmaps=!1}else ke?(ot&&t.texStorage2D(s.TEXTURE_2D,re,me,Q.width,Q.height),L&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,qe,_e,Q.data)):t.texImage2D(s.TEXTURE_2D,0,me,Q.width,Q.height,0,qe,_e,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ke&&ot&&t.texStorage3D(s.TEXTURE_2D_ARRAY,re,me,Ze[0].width,Ze[0].height,Q.depth);for(let N=0,te=Ze.length;N<te;N++)ge=Ze[N],x.format!==gn?qe!==null?ke?L&&t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,N,0,0,0,ge.width,ge.height,Q.depth,qe,ge.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,N,me,ge.width,ge.height,Q.depth,0,ge.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?L&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,N,0,0,0,ge.width,ge.height,Q.depth,qe,_e,ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,N,me,ge.width,ge.height,Q.depth,0,qe,_e,ge.data)}else{ke&&ot&&t.texStorage2D(s.TEXTURE_2D,re,me,Ze[0].width,Ze[0].height);for(let N=0,te=Ze.length;N<te;N++)ge=Ze[N],x.format!==gn?qe!==null?ke?L&&t.compressedTexSubImage2D(s.TEXTURE_2D,N,0,0,ge.width,ge.height,qe,ge.data):t.compressedTexImage2D(s.TEXTURE_2D,N,me,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?L&&t.texSubImage2D(s.TEXTURE_2D,N,0,0,ge.width,ge.height,qe,_e,ge.data):t.texImage2D(s.TEXTURE_2D,N,me,ge.width,ge.height,0,qe,_e,ge.data)}else if(x.isDataArrayTexture)ke?(ot&&t.texStorage3D(s.TEXTURE_2D_ARRAY,re,me,Q.width,Q.height,Q.depth),L&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,qe,_e,Q.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,me,Q.width,Q.height,Q.depth,0,qe,_e,Q.data);else if(x.isData3DTexture)ke?(ot&&t.texStorage3D(s.TEXTURE_3D,re,me,Q.width,Q.height,Q.depth),L&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,qe,_e,Q.data)):t.texImage3D(s.TEXTURE_3D,0,me,Q.width,Q.height,Q.depth,0,qe,_e,Q.data);else if(x.isFramebufferTexture){if(ot)if(ke)t.texStorage2D(s.TEXTURE_2D,re,me,Q.width,Q.height);else{let N=Q.width,te=Q.height;for(let le=0;le<re;le++)t.texImage2D(s.TEXTURE_2D,le,me,N,te,0,qe,_e,null),N>>=1,te>>=1}}else if(Ze.length>0&&wt){if(ke&&ot){let N=xt(Ze[0]);t.texStorage2D(s.TEXTURE_2D,re,me,N.width,N.height)}for(let N=0,te=Ze.length;N<te;N++)ge=Ze[N],ke?L&&t.texSubImage2D(s.TEXTURE_2D,N,0,0,qe,_e,ge):t.texImage2D(s.TEXTURE_2D,N,me,qe,_e,ge);x.generateMipmaps=!1}else if(ke){if(ot){let N=xt(Q);t.texStorage2D(s.TEXTURE_2D,re,me,N.width,N.height)}L&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,qe,_e,Q)}else t.texImage2D(s.TEXTURE_2D,0,me,qe,_e,Q);v(x,wt)&&M(Y),Oe.__version=J.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Pe(S,x,H){if(x.image.length!==6)return;let Y=K(S,x),j=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,S.__webglTexture,s.TEXTURE0+H);let J=n.get(j);if(j.version!==J.__version||Y===!0){t.activeTexture(s.TEXTURE0+H);let Oe=tt.getPrimaries(tt.workingColorSpace),Te=x.colorSpace===ti?null:tt.getPrimaries(x.colorSpace),se=x.colorSpace===ti||Oe===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let oe=x.isCompressedTexture||x.image[0].isCompressedTexture,Fe=x.image[0]&&x.image[0].isDataTexture,Q=[];for(let N=0;N<6;N++)!oe&&!Fe?Q[N]=p(x.image[N],!1,!0,i.maxCubemapSize):Q[N]=Fe?x.image[N].image:x.image[N],Q[N]=Xe(x,Q[N]);let wt=Q[0],qe=g(wt)||a,_e=r.convert(x.format,x.colorSpace),me=r.convert(x.type),ge=C(x.internalFormat,_e,me,x.colorSpace),Ze=a&&x.isVideoTexture!==!0,ke=J.__version===void 0||Y===!0,ot=j.dataReady,L=E(x,wt,qe);z(s.TEXTURE_CUBE_MAP,x,qe);let re;if(oe){Ze&&ke&&t.texStorage2D(s.TEXTURE_CUBE_MAP,L,ge,wt.width,wt.height);for(let N=0;N<6;N++){re=Q[N].mipmaps;for(let te=0;te<re.length;te++){let le=re[te];x.format!==gn?_e!==null?Ze?ot&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,te,0,0,le.width,le.height,_e,le.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,te,ge,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?ot&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,te,0,0,le.width,le.height,_e,me,le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,te,ge,le.width,le.height,0,_e,me,le.data)}}}else{if(re=x.mipmaps,Ze&&ke){re.length>0&&L++;let N=xt(Q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,L,ge,N.width,N.height)}for(let N=0;N<6;N++)if(Fe){Ze?ot&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,0,0,Q[N].width,Q[N].height,_e,me,Q[N].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,ge,Q[N].width,Q[N].height,0,_e,me,Q[N].data);for(let te=0;te<re.length;te++){let $e=re[te].image[N].image;Ze?ot&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,te+1,0,0,$e.width,$e.height,_e,me,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,te+1,ge,$e.width,$e.height,0,_e,me,$e.data)}}else{Ze?ot&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,0,0,_e,me,Q[N]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,ge,_e,me,Q[N]);for(let te=0;te<re.length;te++){let le=re[te];Ze?ot&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,te+1,0,0,_e,me,le.image[N]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,te+1,ge,_e,me,le.image[N])}}}v(x,qe)&&M(s.TEXTURE_CUBE_MAP),J.__version=j.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function xe(S,x,H,Y,j,J){let Oe=r.convert(H.format,H.colorSpace),Te=r.convert(H.type),se=C(H.internalFormat,Oe,Te,H.colorSpace);if(!n.get(x).__hasExternalTextures){let Fe=Math.max(1,x.width>>J),Q=Math.max(1,x.height>>J);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,J,se,Fe,Q,x.depth,0,Oe,Te,null):t.texImage2D(j,J,se,Fe,Q,0,Oe,Te,null)}t.bindFramebuffer(s.FRAMEBUFFER,S),Ye(x)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,j,n.get(H).__webglTexture,0,Me(x)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,j,n.get(H).__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(S,x,H){if(s.bindRenderbuffer(s.RENDERBUFFER,S),x.depthBuffer&&!x.stencilBuffer){let Y=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(H||Ye(x)){let j=x.depthTexture;j&&j.isDepthTexture&&(j.type===Bn?Y=s.DEPTH_COMPONENT32F:j.type===ni&&(Y=s.DEPTH_COMPONENT24));let J=Me(x);Ye(x)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J,Y,x.width,x.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,J,Y,x.width,x.height)}else s.renderbufferStorage(s.RENDERBUFFER,Y,x.width,x.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,S)}else if(x.depthBuffer&&x.stencilBuffer){let Y=Me(x);H&&Ye(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,s.DEPTH24_STENCIL8,x.width,x.height):Ye(x)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Y,s.DEPTH24_STENCIL8,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,S)}else{let Y=x.textures;for(let j=0;j<Y.length;j++){let J=Y[j],Oe=r.convert(J.format,J.colorSpace),Te=r.convert(J.type),se=C(J.internalFormat,Oe,Te,J.colorSpace),oe=Me(x);H&&Ye(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,se,x.width,x.height):Ye(x)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,se,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,se,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Qe(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);let Y=n.get(x.depthTexture).__webglTexture,j=Me(x);if(x.depthTexture.format===Ii)Ye(x)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0);else if(x.depthTexture.format===gs)Ye(x)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Le(S){let x=n.get(S),H=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Qe(x.__webglFramebuffer,S)}else if(H){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]=s.createRenderbuffer(),pe(x.__webglDepthbuffer[Y],S,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=s.createRenderbuffer(),pe(x.__webglDepthbuffer,S,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function D(S,x,H){let Y=n.get(S);x!==void 0&&xe(Y.__webglFramebuffer,S,S.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Le(S)}function It(S){let x=S.texture,H=n.get(S),Y=n.get(x);S.addEventListener("dispose",W);let j=S.textures,J=S.isWebGLCubeRenderTarget===!0,Oe=j.length>1,Te=g(S)||a;if(Oe||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=x.version,o.memory.textures++),J){H.__webglFramebuffer=[];for(let se=0;se<6;se++)if(a&&x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer[se]=[];for(let oe=0;oe<x.mipmaps.length;oe++)H.__webglFramebuffer[se][oe]=s.createFramebuffer()}else H.__webglFramebuffer[se]=s.createFramebuffer()}else{if(a&&x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer=[];for(let se=0;se<x.mipmaps.length;se++)H.__webglFramebuffer[se]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Oe)if(i.drawBuffers)for(let se=0,oe=j.length;se<oe;se++){let Fe=n.get(j[se]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=s.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&S.samples>0&&Ye(S)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let se=0;se<j.length;se++){let oe=j[se];H.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[se]);let Fe=r.convert(oe.format,oe.colorSpace),Q=r.convert(oe.type),wt=C(oe.internalFormat,Fe,Q,oe.colorSpace,S.isXRRenderTarget===!0),qe=Me(S);s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,wt,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,H.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),S.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),pe(H.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),z(s.TEXTURE_CUBE_MAP,x,Te);for(let se=0;se<6;se++)if(a&&x.mipmaps&&x.mipmaps.length>0)for(let oe=0;oe<x.mipmaps.length;oe++)xe(H.__webglFramebuffer[se][oe],S,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,oe);else xe(H.__webglFramebuffer[se],S,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);v(x,Te)&&M(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let se=0,oe=j.length;se<oe;se++){let Fe=j[se],Q=n.get(Fe);t.bindTexture(s.TEXTURE_2D,Q.__webglTexture),z(s.TEXTURE_2D,Fe,Te),xe(H.__webglFramebuffer,S,Fe,s.COLOR_ATTACHMENT0+se,s.TEXTURE_2D,0),v(Fe,Te)&&M(s.TEXTURE_2D)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(a?se=S.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(se,Y.__webglTexture),z(se,x,Te),a&&x.mipmaps&&x.mipmaps.length>0)for(let oe=0;oe<x.mipmaps.length;oe++)xe(H.__webglFramebuffer[oe],S,x,s.COLOR_ATTACHMENT0,se,oe);else xe(H.__webglFramebuffer,S,x,s.COLOR_ATTACHMENT0,se,0);v(x,Te)&&M(se),t.unbindTexture()}S.depthBuffer&&Le(S)}function be(S){let x=g(S)||a,H=S.textures;for(let Y=0,j=H.length;Y<j;Y++){let J=H[Y];if(v(J,x)){let Oe=S.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Te=n.get(J).__webglTexture;t.bindTexture(Oe,Te),M(Oe),t.unbindTexture()}}}function We(S){if(a&&S.samples>0&&Ye(S)===!1){let x=S.textures,H=S.width,Y=S.height,j=s.COLOR_BUFFER_BIT,J=[],Oe=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=n.get(S),se=x.length>1;if(se)for(let oe=0;oe<x.length;oe++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let oe=0;oe<x.length;oe++){J.push(s.COLOR_ATTACHMENT0+oe),S.depthBuffer&&J.push(Oe);let Fe=Te.__ignoreDepthValues!==void 0?Te.__ignoreDepthValues:!1;if(Fe===!1&&(S.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),S.stencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),se&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[oe]),Fe===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Oe]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Oe])),se){let Q=n.get(x[oe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Q,0)}s.blitFramebuffer(0,0,H,Y,0,0,H,Y,j,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,J)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let oe=0;oe<x.length;oe++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,Te.__webglColorRenderbuffer[oe]);let Fe=n.get(x[oe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,Fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}}function Me(S){return Math.min(i.maxSamples,S.samples)}function Ye(S){let x=n.get(S);return a&&S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ge(S){let x=o.render.frame;u.get(S)!==x&&(u.set(S,x),S.update())}function Xe(S,x){let H=S.colorSpace,Y=S.format,j=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===Wo||H!==fi&&H!==ti&&(tt.getTransfer(H)===at?a===!1?e.has("EXT_sRGB")===!0&&Y===gn?(S.format=Wo,S.minFilter=$t,S.generateMipmaps=!1):x=Jr.sRGBToLinear(x):(Y!==gn||j!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),x}function xt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(h.width=S.naturalWidth||S.width,h.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(h.width=S.displayWidth,h.height=S.displayHeight):(h.width=S.width,h.height=S.height),h}this.allocateTextureUnit=G,this.resetTextureUnits=P,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=$,this.setTextureCube=ee,this.rebindTextures=D,this.setupRenderTarget=It,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ye}function $g(s,e,t){let n=t.isWebGL2;function i(r,o=ti){let a,l=tt.getTransfer(o);if(r===ai)return s.UNSIGNED_BYTE;if(r===qh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===$h)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Sd)return s.BYTE;if(r===Ed)return s.SHORT;if(r===Pl)return s.UNSIGNED_SHORT;if(r===Xh)return s.INT;if(r===ni)return s.UNSIGNED_INT;if(r===Bn)return s.FLOAT;if(r===Ws)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Td)return s.ALPHA;if(r===gn)return s.RGBA;if(r===Ad)return s.LUMINANCE;if(r===Rd)return s.LUMINANCE_ALPHA;if(r===Ii)return s.DEPTH_COMPONENT;if(r===gs)return s.DEPTH_STENCIL;if(r===Wo)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Cd)return s.RED;if(r===Yh)return s.RED_INTEGER;if(r===Pd)return s.RG;if(r===Zh)return s.RG_INTEGER;if(r===Jh)return s.RGBA_INTEGER;if(r===eo||r===to||r===no||r===io)if(l===at)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===eo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===to)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===no)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===io)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===eo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===to)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===no)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===io)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===pc||r===mc||r===gc||r===yc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===pc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===mc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===yc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Kh)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===vc||r===xc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===vc)return l===at?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===xc)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===_c||r===bc||r===wc||r===Mc||r===Sc||r===Ec||r===Tc||r===Ac||r===Rc||r===Cc||r===Pc||r===Lc||r===Ic||r===kc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===_c)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===bc)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===wc)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Mc)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Sc)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ec)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Tc)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ac)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Rc)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Cc)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Pc)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Lc)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ic)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===kc)return l===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===so||r===Dc||r===Uc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===so)return l===at?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Dc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Uc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ld||r===Nc||r===Oc||r===Fc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===so)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Nc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Oc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Fc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Li?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var sl=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ke=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Qt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}render(e,t){if(this.texture!==null){if(this.mesh===null){let n=t.cameras[0].viewport,i=new Rn({extensions:{fragDepth:!0},vertexShader:Zg,fragmentShader:Jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new nt(new Wn(20,20),i)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},al=class extends li{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,y=new rl,p=t.getContextAttributes(),g=null,w=null,v=[],M=[],C=new ae,E=null,A=new Ot;A.layers.enable(1),A.viewport=new ht;let k=new Ot;k.layers.enable(2),k.viewport=new ht;let W=[A,k],_=new sl;_.layers.enable(1),_.layers.enable(2);let T=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=v[z];return K===void 0&&(K=new zs,v[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=v[z];return K===void 0&&(K=new zs,v[z]=K),K.getGripSpace()},this.getHand=function(z){let K=v[z];return K===void 0&&(K=new zs,v[z]=K),K.getHandSpace()};function V(z){let K=M.indexOf(z.inputSource);if(K===-1)return;let de=v[K];de!==void 0&&(de.update(z.inputSource,z.frame,c||o),de.dispatchEvent({type:z.type,data:z.inputSource}))}function P(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",G);for(let z=0;z<v.length;z++){let K=M[z];K!==null&&(M[z]=null,v[z].disconnect(K))}T=null,Z=null,y.reset(),e.setRenderTarget(g),f=null,d=null,u=null,i=null,w=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",P),i.addEventListener("inputsourceschange",G),p.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(C),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,K),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Gn(f.framebufferWidth,f.framebufferHeight,{format:gn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let K=null,de=null,Pe=null;p.depth&&(Pe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=p.stencil?gs:Ii,de=p.stencil?Li:ni);let xe={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(xe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Gn(d.textureWidth,d.textureHeight,{format:gn,type:ai,depthTexture:new aa(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0});let pe=e.properties.get(w);pe.__ignoreDepthValues=d.ignoreDepthValues}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ne.setContext(i),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function G(z){for(let K=0;K<z.removed.length;K++){let de=z.removed[K],Pe=M.indexOf(de);Pe>=0&&(M[Pe]=null,v[Pe].disconnect(de))}for(let K=0;K<z.added.length;K++){let de=z.added[K],Pe=M.indexOf(de);if(Pe===-1){for(let pe=0;pe<v.length;pe++)if(pe>=M.length){M.push(de),Pe=pe;break}else if(M[pe]===null){M[pe]=de,Pe=pe;break}if(Pe===-1)break}let xe=v[Pe];xe&&xe.connect(de)}}let B=new R,q=new R;function X(z,K,de){B.setFromMatrixPosition(K.matrixWorld),q.setFromMatrixPosition(de.matrixWorld);let Pe=B.distanceTo(q),xe=K.projectionMatrix.elements,pe=de.projectionMatrix.elements,Qe=xe[14]/(xe[10]-1),Le=xe[14]/(xe[10]+1),D=(xe[9]+1)/xe[5],It=(xe[9]-1)/xe[5],be=(xe[8]-1)/xe[0],We=(pe[8]+1)/pe[0],Me=Qe*be,Ye=Qe*We,Ge=Pe/(-be+We),Xe=Ge*-be;K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Xe),z.translateZ(Ge),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();let xt=Qe+Ge,S=Le+Ge,x=Me-Xe,H=Ye+(Pe-Xe),Y=D*Le/S*xt,j=It*Le/S*xt;z.projectionMatrix.makePerspective(x,H,Y,j,xt,S),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function $(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;y.texture!==null&&(z.near=y.depthNear,z.far=y.depthFar),_.near=k.near=A.near=z.near,_.far=k.far=A.far=z.far,(T!==_.near||Z!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,Z=_.far,A.near=T,A.far=Z,k.near=T,k.far=Z,A.updateProjectionMatrix(),k.updateProjectionMatrix(),z.updateProjectionMatrix());let K=z.parent,de=_.cameras;$(_,K);for(let Pe=0;Pe<de.length;Pe++)$(de[Pe],K);de.length===2?X(_,A,k):_.projectionMatrix.copy(A.projectionMatrix),ee(z,_,K)};function ee(z,K,de){de===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(de.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Xs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return y.texture!==null};let ie=null;function fe(z,K){if(h=K.getViewerPose(c||o),m=K,h!==null){let de=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Pe=!1;de.length!==_.cameras.length&&(_.cameras.length=0,Pe=!0);for(let pe=0;pe<de.length;pe++){let Qe=de[pe],Le=null;if(f!==null)Le=f.getViewport(Qe);else{let It=u.getViewSubImage(d,Qe);Le=It.viewport,pe===0&&(e.setRenderTargetTextures(w,It.colorTexture,d.ignoreDepthValues?void 0:It.depthStencilTexture),e.setRenderTarget(w))}let D=W[pe];D===void 0&&(D=new Ot,D.layers.enable(pe),D.viewport=new ht,W[pe]=D),D.matrix.fromArray(Qe.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(Qe.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(Le.x,Le.y,Le.width,Le.height),pe===0&&(_.matrix.copy(D.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Pe===!0&&_.cameras.push(D)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")){let pe=u.getDepthInformation(de[0]);pe&&pe.isValid&&pe.texture&&y.init(e,pe,i.renderState)}}for(let de=0;de<v.length;de++){let Pe=M[de],xe=v[de];Pe!==null&&xe!==void 0&&xe.update(Pe,K,c||o)}y.render(e,_),ie&&ie(z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let Ne=new su;Ne.setAnimationLoop(fe),this.setAnimationLoop=function(z){ie=z},this.dispose=function(){}}},Ei=new en,Kg=new it;function jg(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,iu(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,w,v,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,w,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ft&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ft&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let w=e.get(g),v=w.envMap,M=w.envMapRotation;if(v&&(p.envMap.value=v,Ei.copy(M),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),p.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(Ei)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap){p.lightMap.value=g.lightMap;let C=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=g.lightMapIntensity*C,t(g.lightMap,p.lightMapTransform)}g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,w,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=v*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),e.get(g).envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,w){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ft&&p.clearcoatNormalScale.value.negate())),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let w=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Qg(s,e,t,n){let i={},r={},o=[],a=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(w,v){let M=v.program;n.uniformBlockBinding(w,M)}function c(w,v){let M=i[w.id];M===void 0&&(m(w),M=h(w),i[w.id]=M,w.addEventListener("dispose",p));let C=v.program;n.updateUBOMapping(w,C);let E=e.render.frame;r[w.id]!==E&&(d(w),r[w.id]=E)}function h(w){let v=u();w.__bindingPointIndex=v;let M=s.createBuffer(),C=w.__size,E=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,C,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,M),M}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let v=i[w.id],M=w.uniforms,C=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,A=M.length;E<A;E++){let k=Array.isArray(M[E])?M[E]:[M[E]];for(let W=0,_=k.length;W<_;W++){let T=k[W];if(f(T,E,W,C)===!0){let Z=T.__offset,V=Array.isArray(T.value)?T.value:[T.value],P=0;for(let G=0;G<V.length;G++){let B=V[G],q=y(B);typeof B=="number"||typeof B=="boolean"?(T.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,Z+P,T.__data)):B.isMatrix3?(T.__data[0]=B.elements[0],T.__data[1]=B.elements[1],T.__data[2]=B.elements[2],T.__data[3]=0,T.__data[4]=B.elements[3],T.__data[5]=B.elements[4],T.__data[6]=B.elements[5],T.__data[7]=0,T.__data[8]=B.elements[6],T.__data[9]=B.elements[7],T.__data[10]=B.elements[8],T.__data[11]=0):(B.toArray(T.__data,P),P+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Z,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(w,v,M,C){let E=w.value,A=v+"_"+M;if(C[A]===void 0)return typeof E=="number"||typeof E=="boolean"?C[A]=E:C[A]=E.clone(),!0;{let k=C[A];if(typeof E=="number"||typeof E=="boolean"){if(k!==E)return C[A]=E,!0}else if(k.equals(E)===!1)return k.copy(E),!0}return!1}function m(w){let v=w.uniforms,M=0,C=16;for(let A=0,k=v.length;A<k;A++){let W=Array.isArray(v[A])?v[A]:[v[A]];for(let _=0,T=W.length;_<T;_++){let Z=W[_],V=Array.isArray(Z.value)?Z.value:[Z.value];for(let P=0,G=V.length;P<G;P++){let B=V[P],q=y(B),X=M%C;X!==0&&C-X<q.boundary&&(M+=C-X),Z.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=M,M+=q.storage}}}let E=M%C;return E>0&&(M+=C-E),w.__size=M,w.__cache={},this}function y(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function p(w){let v=w.target;v.removeEventListener("dispose",p);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let w in i)s.deleteBuffer(i[w]);o=[],i={},r={}}return{bind:l,update:c,dispose:g}}var Ys=class{constructor(e={}){let{canvas:t=nf(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),m=new Int32Array(4),y=null,p=null,g=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xt,this._useLegacyLights=!1,this.toneMapping=ri,this.toneMappingExposure=1;let v=this,M=!1,C=0,E=0,A=null,k=-1,W=null,_=new ht,T=new ht,Z=null,V=new Se(0),P=0,G=t.width,B=t.height,q=1,X=null,$=null,ee=new ht(0,0,G,B),ie=new ht(0,0,G,B),fe=!1,Ne=new $s,z=!1,K=!1,de=null,Pe=new it,xe=new ae,pe=new R,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Le(){return A===null?q:1}let D=n;function It(b,I){for(let O=0;O<b.length;O++){let F=b[O],U=t.getContext(F,I);if(U!==null)return U}return null}try{let b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r162"),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",re,!1),D===null){let I=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&I.shift(),D=It(I,b),D===null)throw It(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let be,We,Me,Ye,Ge,Xe,xt,S,x,H,Y,j,J,Oe,Te,se,oe,Fe,Q,wt,qe,_e,me,ge;function Ze(){be=new m0(D),We=new c0(D,be,e),be.init(We),_e=new $g(D,be,We),Me=new Xg(D,be,We),Ye=new v0(D),Ge=new kg,Xe=new qg(D,be,Me,Ge,We,_e,Ye),xt=new u0(v),S=new p0(v),x=new Sf(D,We),me=new o0(D,be,x,We),H=new g0(D,x,Ye,me),Y=new w0(D,H,x,Ye),Q=new b0(D,We,Xe),se=new h0(Ge),j=new Ig(v,xt,S,be,We,me,se),J=new jg(v,Ge),Oe=new Ug,Te=new Hg(be,We),Fe=new a0(v,xt,S,Me,Y,d,l),oe=new Wg(v,Y,We),ge=new Qg(D,Ye,We,Me),wt=new l0(D,be,Ye,We),qe=new y0(D,be,Ye,We),Ye.programs=j.programs,v.capabilities=We,v.extensions=be,v.properties=Ge,v.renderLists=Oe,v.shadowMap=oe,v.state=Me,v.info=Ye}Ze();let ke=new al(v,D);this.xr=ke,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=be.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=be.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(b){b!==void 0&&(q=b,this.setSize(G,B,!1))},this.getSize=function(b){return b.set(G,B)},this.setSize=function(b,I,O=!0){if(ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,B=I,t.width=Math.floor(b*q),t.height=Math.floor(I*q),O===!0&&(t.style.width=b+"px",t.style.height=I+"px"),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(G*q,B*q).floor()},this.setDrawingBufferSize=function(b,I,O){G=b,B=I,q=O,t.width=Math.floor(b*O),t.height=Math.floor(I*O),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(_)},this.getViewport=function(b){return b.copy(ee)},this.setViewport=function(b,I,O,F){b.isVector4?ee.set(b.x,b.y,b.z,b.w):ee.set(b,I,O,F),Me.viewport(_.copy(ee).multiplyScalar(q).round())},this.getScissor=function(b){return b.copy(ie)},this.setScissor=function(b,I,O,F){b.isVector4?ie.set(b.x,b.y,b.z,b.w):ie.set(b,I,O,F),Me.scissor(T.copy(ie).multiplyScalar(q).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(b){Me.setScissorTest(fe=b)},this.setOpaqueSort=function(b){X=b},this.setTransparentSort=function(b){$=b},this.getClearColor=function(b){return b.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(b=!0,I=!0,O=!0){let F=0;if(b){let U=!1;if(A!==null){let he=A.texture.format;U=he===Jh||he===Zh||he===Yh}if(U){let he=A.texture.type,ye=he===ai||he===ni||he===Pl||he===Li||he===qh||he===$h,we=Fe.getClearColor(),Ae=Fe.getClearAlpha(),Ve=we.r,Ie=we.g,De=we.b;ye?(f[0]=Ve,f[1]=Ie,f[2]=De,f[3]=Ae,D.clearBufferuiv(D.COLOR,0,f)):(m[0]=Ve,m[1]=Ie,m[2]=De,m[3]=Ae,D.clearBufferiv(D.COLOR,0,m))}else F|=D.COLOR_BUFFER_BIT}I&&(F|=D.DEPTH_BUFFER_BIT),O&&(F|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Oe.dispose(),Te.dispose(),Ge.dispose(),xt.dispose(),S.dispose(),Y.dispose(),me.dispose(),ge.dispose(),j.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",an),ke.removeEventListener("sessionend",rt),de&&(de.dispose(),de=null),Ht.stop()};function ot(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let b=Ye.autoReset,I=oe.enabled,O=oe.autoUpdate,F=oe.needsUpdate,U=oe.type;Ze(),Ye.autoReset=b,oe.enabled=I,oe.autoUpdate=O,oe.needsUpdate=F,oe.type=U}function re(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function N(b){let I=b.target;I.removeEventListener("dispose",N),te(I)}function te(b){le(b),Ge.remove(b)}function le(b){let I=Ge.get(b).programs;I!==void 0&&(I.forEach(function(O){j.releaseProgram(O)}),b.isShaderMaterial&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,O,F,U,he){I===null&&(I=Qe);let ye=U.isMesh&&U.matrixWorld.determinant()<0,we=Iu(b,I,O,F,U);Me.setMaterial(F,ye);let Ae=O.index,Ve=1;if(F.wireframe===!0){if(Ae=H.getWireframeAttribute(O),Ae===void 0)return;Ve=2}let Ie=O.drawRange,De=O.attributes.position,_t=Ie.start*Ve,Jt=(Ie.start+Ie.count)*Ve;he!==null&&(_t=Math.max(_t,he.start*Ve),Jt=Math.min(Jt,(he.start+he.count)*Ve)),Ae!==null?(_t=Math.max(_t,0),Jt=Math.min(Jt,Ae.count)):De!=null&&(_t=Math.max(_t,0),Jt=Math.min(Jt,De.count));let At=Jt-_t;if(At<0||At===1/0)return;me.setup(U,F,we,O,Ae);let Ln,pt=wt;if(Ae!==null&&(Ln=x.get(Ae),pt=qe,pt.setIndex(Ln)),U.isMesh)F.wireframe===!0?(Me.setLineWidth(F.wireframeLinewidth*Le()),pt.setMode(D.LINES)):pt.setMode(D.TRIANGLES);else if(U.isLine){let Be=F.linewidth;Be===void 0&&(Be=1),Me.setLineWidth(Be*Le()),U.isLineSegments?pt.setMode(D.LINES):U.isLineLoop?pt.setMode(D.LINE_LOOP):pt.setMode(D.LINE_STRIP)}else U.isPoints?pt.setMode(D.POINTS):U.isSprite&&pt.setMode(D.TRIANGLES);if(U.isBatchedMesh)pt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else if(U.isInstancedMesh)pt.renderInstances(_t,At,U.count);else if(O.isInstancedBufferGeometry){let Be=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,za=Math.min(O.instanceCount,Be);pt.renderInstances(_t,At,za)}else pt.render(_t,At)};function $e(b,I,O){b.transparent===!0&&b.side===ut&&b.forceSinglePass===!1?(b.side=Ft,b.needsUpdate=!0,ir(b,I,O),b.side=oi,b.needsUpdate=!0,ir(b,I,O),b.side=ut):ir(b,I,O)}this.compile=function(b,I,O=null){O===null&&(O=b),p=Te.get(O),p.init(),w.push(p),O.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),b!==O&&b.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights(v._useLegacyLights);let F=new Set;return b.traverse(function(U){let he=U.material;if(he)if(Array.isArray(he))for(let ye=0;ye<he.length;ye++){let we=he[ye];$e(we,O,U),F.add(we)}else $e(he,O,U),F.add(he)}),w.pop(),p=null,F},this.compileAsync=function(b,I,O=null){let F=this.compile(b,I,O);return new Promise(U=>{function he(){if(F.forEach(function(ye){Ge.get(ye).currentProgram.isReady()&&F.delete(ye)}),F.size===0){U(b);return}setTimeout(he,10)}be.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let st=null;function kt(b){st&&st(b)}function an(){Ht.stop()}function rt(){Ht.start()}let Ht=new su;Ht.setAnimationLoop(kt),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(b){st=b,ke.setAnimationLoop(b),b===null?Ht.stop():Ht.start()},ke.addEventListener("sessionstart",an),ke.addEventListener("sessionend",rt),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(I),I=ke.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,I,A),p=Te.get(b,w.length),p.init(),w.push(p),Pe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Ne.setFromProjectionMatrix(Pe),K=this.localClippingEnabled,z=se.init(this.clippingPlanes,K),y=Oe.get(b,g.length),y.init(),g.push(y),Sn(b,I,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(X,$),this.info.render.frame++,z===!0&&se.beginShadows();let O=p.state.shadowsArray;if(oe.render(O,b,I),z===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1)&&Fe.render(y,b),p.setupLights(v._useLegacyLights),I.isArrayCamera){let F=I.cameras;for(let U=0,he=F.length;U<he;U++){let ye=F[U];Xl(y,b,ye,ye.viewport)}}else Xl(y,b,I);A!==null&&(Xe.updateMultisampleRenderTarget(A),Xe.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(v,b,I),me.resetDefaultState(),k=-1,W=null,w.pop(),w.length>0?p=w[w.length-1]:p=null,g.pop(),g.length>0?y=g[g.length-1]:y=null};function Sn(b,I,O,F){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)O=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ne.intersectsSprite(b)){F&&pe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Pe);let ye=Y.update(b),we=b.material;we.visible&&y.push(b,ye,we,O,pe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ne.intersectsObject(b))){let ye=Y.update(b),we=b.material;if(F&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),pe.copy(b.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),pe.copy(ye.boundingSphere.center)),pe.applyMatrix4(b.matrixWorld).applyMatrix4(Pe)),Array.isArray(we)){let Ae=ye.groups;for(let Ve=0,Ie=Ae.length;Ve<Ie;Ve++){let De=Ae[Ve],_t=we[De.materialIndex];_t&&_t.visible&&y.push(b,ye,_t,O,pe.z,De)}}else we.visible&&y.push(b,ye,we,O,pe.z,null)}}let he=b.children;for(let ye=0,we=he.length;ye<we;ye++)Sn(he[ye],I,O,F)}function Xl(b,I,O,F){let U=b.opaque,he=b.transmissive,ye=b.transparent;p.setupLightsView(O),z===!0&&se.setGlobalState(v.clippingPlanes,O),he.length>0&&Lu(U,he,I,O),F&&Me.viewport(_.copy(F)),U.length>0&&nr(U,I,O),he.length>0&&nr(he,I,O),ye.length>0&&nr(ye,I,O),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Lu(b,I,O,F){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;let he=We.isWebGL2;de===null&&(de=new Gn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")?Ws:ai,minFilter:Ci,samples:he?4:0})),v.getDrawingBufferSize(xe),he?de.setSize(xe.x,xe.y):de.setSize(Yr(xe.x),Yr(xe.y));let ye=v.getRenderTarget();v.setRenderTarget(de),v.getClearColor(V),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear();let we=v.toneMapping;v.toneMapping=ri,nr(b,O,F),Xe.updateMultisampleRenderTarget(de),Xe.updateRenderTargetMipmap(de);let Ae=!1;for(let Ve=0,Ie=I.length;Ve<Ie;Ve++){let De=I[Ve],_t=De.object,Jt=De.geometry,At=De.material,Ln=De.group;if(At.side===ut&&_t.layers.test(F.layers)){let pt=At.side;At.side=Ft,At.needsUpdate=!0,ql(_t,O,F,Jt,At,Ln),At.side=pt,At.needsUpdate=!0,Ae=!0}}Ae===!0&&(Xe.updateMultisampleRenderTarget(de),Xe.updateRenderTargetMipmap(de)),v.setRenderTarget(ye),v.setClearColor(V,P),v.toneMapping=we}function nr(b,I,O){let F=I.isScene===!0?I.overrideMaterial:null;for(let U=0,he=b.length;U<he;U++){let ye=b[U],we=ye.object,Ae=ye.geometry,Ve=F===null?ye.material:F,Ie=ye.group;we.layers.test(O.layers)&&ql(we,I,O,Ae,Ve,Ie)}}function ql(b,I,O,F,U,he){b.onBeforeRender(v,I,O,F,U,he),b.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(v,I,O,F,b,he),U.transparent===!0&&U.side===ut&&U.forceSinglePass===!1?(U.side=Ft,U.needsUpdate=!0,v.renderBufferDirect(O,I,F,U,b,he),U.side=oi,U.needsUpdate=!0,v.renderBufferDirect(O,I,F,U,b,he),U.side=ut):v.renderBufferDirect(O,I,F,U,b,he),b.onAfterRender(v,I,O,F,U,he)}function ir(b,I,O){I.isScene!==!0&&(I=Qe);let F=Ge.get(b),U=p.state.lights,he=p.state.shadowsArray,ye=U.state.version,we=j.getParameters(b,U.state,he,I,O),Ae=j.getProgramCacheKey(we),Ve=F.programs;F.environment=b.isMeshStandardMaterial?I.environment:null,F.fog=I.fog,F.envMap=(b.isMeshStandardMaterial?S:xt).get(b.envMap||F.environment),F.envMapRotation=F.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Ve===void 0&&(b.addEventListener("dispose",N),Ve=new Map,F.programs=Ve);let Ie=Ve.get(Ae);if(Ie!==void 0){if(F.currentProgram===Ie&&F.lightsStateVersion===ye)return Yl(b,we),Ie}else we.uniforms=j.getUniforms(b),b.onBuild(O,we,v),b.onBeforeCompile(we,v),Ie=j.acquireProgram(we,Ae),Ve.set(Ae,Ie),F.uniforms=we.uniforms;let De=F.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(De.clippingPlanes=se.uniform),Yl(b,we),F.needsLights=Du(b),F.lightsStateVersion=ye,F.needsLights&&(De.ambientLightColor.value=U.state.ambient,De.lightProbe.value=U.state.probe,De.directionalLights.value=U.state.directional,De.directionalLightShadows.value=U.state.directionalShadow,De.spotLights.value=U.state.spot,De.spotLightShadows.value=U.state.spotShadow,De.rectAreaLights.value=U.state.rectArea,De.ltc_1.value=U.state.rectAreaLTC1,De.ltc_2.value=U.state.rectAreaLTC2,De.pointLights.value=U.state.point,De.pointLightShadows.value=U.state.pointShadow,De.hemisphereLights.value=U.state.hemi,De.directionalShadowMap.value=U.state.directionalShadowMap,De.directionalShadowMatrix.value=U.state.directionalShadowMatrix,De.spotShadowMap.value=U.state.spotShadowMap,De.spotLightMatrix.value=U.state.spotLightMatrix,De.spotLightMap.value=U.state.spotLightMap,De.pointShadowMap.value=U.state.pointShadowMap,De.pointShadowMatrix.value=U.state.pointShadowMatrix),F.currentProgram=Ie,F.uniformsList=null,Ie}function $l(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=fs.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Yl(b,I){let O=Ge.get(b);O.outputColorSpace=I.outputColorSpace,O.batching=I.batching,O.instancing=I.instancing,O.instancingColor=I.instancingColor,O.instancingMorph=I.instancingMorph,O.skinning=I.skinning,O.morphTargets=I.morphTargets,O.morphNormals=I.morphNormals,O.morphColors=I.morphColors,O.morphTargetsCount=I.morphTargetsCount,O.numClippingPlanes=I.numClippingPlanes,O.numIntersection=I.numClipIntersection,O.vertexAlphas=I.vertexAlphas,O.vertexTangents=I.vertexTangents,O.toneMapping=I.toneMapping}function Iu(b,I,O,F,U){I.isScene!==!0&&(I=Qe),Xe.resetTextureUnits();let he=I.fog,ye=F.isMeshStandardMaterial?I.environment:null,we=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:fi,Ae=(F.isMeshStandardMaterial?S:xt).get(F.envMap||ye),Ve=F.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ie=!!O.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),De=!!O.morphAttributes.position,_t=!!O.morphAttributes.normal,Jt=!!O.morphAttributes.color,At=ri;F.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(At=v.toneMapping);let Ln=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pt=Ln!==void 0?Ln.length:0,Be=Ge.get(F),za=p.state.lights;if(z===!0&&(K===!0||b!==W)){let on=b===W&&F.id===k;se.setState(F,b,on)}let lt=!1;F.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==za.state.version||Be.outputColorSpace!==we||U.isBatchedMesh&&Be.batching===!1||!U.isBatchedMesh&&Be.batching===!0||U.isInstancedMesh&&Be.instancing===!1||!U.isInstancedMesh&&Be.instancing===!0||U.isSkinnedMesh&&Be.skinning===!1||!U.isSkinnedMesh&&Be.skinning===!0||U.isInstancedMesh&&Be.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Be.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Be.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Be.instancingMorph===!1&&U.morphTexture!==null||Be.envMap!==Ae||F.fog===!0&&Be.fog!==he||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==se.numPlanes||Be.numIntersection!==se.numIntersection)||Be.vertexAlphas!==Ve||Be.vertexTangents!==Ie||Be.morphTargets!==De||Be.morphNormals!==_t||Be.morphColors!==Jt||Be.toneMapping!==At||We.isWebGL2===!0&&Be.morphTargetsCount!==pt)&&(lt=!0):(lt=!0,Be.__version=F.version);let gi=Be.currentProgram;lt===!0&&(gi=ir(F,I,U));let Zl=!1,Ss=!1,Ha=!1,Dt=gi.getUniforms(),yi=Be.uniforms;if(Me.useProgram(gi.program)&&(Zl=!0,Ss=!0,Ha=!0),F.id!==k&&(k=F.id,Ss=!0),Zl||W!==b){Dt.setValue(D,"projectionMatrix",b.projectionMatrix),Dt.setValue(D,"viewMatrix",b.matrixWorldInverse);let on=Dt.map.cameraPosition;on!==void 0&&on.setValue(D,pe.setFromMatrixPosition(b.matrixWorld)),We.logarithmicDepthBuffer&&Dt.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Dt.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),W!==b&&(W=b,Ss=!0,Ha=!0)}if(U.isSkinnedMesh){Dt.setOptional(D,U,"bindMatrix"),Dt.setOptional(D,U,"bindMatrixInverse");let on=U.skeleton;on&&(We.floatVertexTextures?(on.boneTexture===null&&on.computeBoneTexture(),Dt.setValue(D,"boneTexture",on.boneTexture,Xe)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}U.isBatchedMesh&&(Dt.setOptional(D,U,"batchingTexture"),Dt.setValue(D,"batchingTexture",U._matricesTexture,Xe));let Ga=O.morphAttributes;if((Ga.position!==void 0||Ga.normal!==void 0||Ga.color!==void 0&&We.isWebGL2===!0)&&Q.update(U,O,gi),(Ss||Be.receiveShadow!==U.receiveShadow)&&(Be.receiveShadow=U.receiveShadow,Dt.setValue(D,"receiveShadow",U.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(yi.envMap.value=Ae,yi.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),Ss&&(Dt.setValue(D,"toneMappingExposure",v.toneMappingExposure),Be.needsLights&&ku(yi,Ha),he&&F.fog===!0&&J.refreshFogUniforms(yi,he),J.refreshMaterialUniforms(yi,F,q,B,de),fs.upload(D,$l(Be),yi,Xe)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(fs.upload(D,$l(Be),yi,Xe),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Dt.setValue(D,"center",U.center),Dt.setValue(D,"modelViewMatrix",U.modelViewMatrix),Dt.setValue(D,"normalMatrix",U.normalMatrix),Dt.setValue(D,"modelMatrix",U.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let on=F.uniformsGroups;for(let Va=0,Uu=on.length;Va<Uu;Va++)if(We.isWebGL2){let Jl=on[Va];ge.update(Jl,gi),ge.bind(Jl,gi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return gi}function ku(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function Du(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,I,O){Ge.get(b.texture).__webglTexture=I,Ge.get(b.depthTexture).__webglTexture=O;let F=Ge.get(b);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=O===void 0,F.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,I){let O=Ge.get(b);O.__webglFramebuffer=I,O.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,O=0){A=b,C=I,E=O;let F=!0,U=null,he=!1,ye=!1;if(b){let Ae=Ge.get(b);Ae.__useDefaultFramebuffer!==void 0?(Me.bindFramebuffer(D.FRAMEBUFFER,null),F=!1):Ae.__webglFramebuffer===void 0?Xe.setupRenderTarget(b):Ae.__hasExternalTextures&&Xe.rebindTextures(b,Ge.get(b.texture).__webglTexture,Ge.get(b.depthTexture).__webglTexture);let Ve=b.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ye=!0);let Ie=Ge.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ie[I])?U=Ie[I][O]:U=Ie[I],he=!0):We.isWebGL2&&b.samples>0&&Xe.useMultisampledRTT(b)===!1?U=Ge.get(b).__webglMultisampledFramebuffer:Array.isArray(Ie)?U=Ie[O]:U=Ie,_.copy(b.viewport),T.copy(b.scissor),Z=b.scissorTest}else _.copy(ee).multiplyScalar(q).floor(),T.copy(ie).multiplyScalar(q).floor(),Z=fe;if(Me.bindFramebuffer(D.FRAMEBUFFER,U)&&We.drawBuffers&&F&&Me.drawBuffers(b,U),Me.viewport(_),Me.scissor(T),Me.setScissorTest(Z),he){let Ae=Ge.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae.__webglTexture,O)}else if(ye){let Ae=Ge.get(b.texture),Ve=I||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.__webglTexture,O||0,Ve)}k=-1},this.readRenderTargetPixels=function(b,I,O,F,U,he,ye){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),we){Me.bindFramebuffer(D.FRAMEBUFFER,we);try{let Ae=b.texture,Ve=Ae.format,Ie=Ae.type;if(Ve!==gn&&_e.convert(Ve)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let De=Ie===Ws&&(be.has("EXT_color_buffer_half_float")||We.isWebGL2&&be.has("EXT_color_buffer_float"));if(Ie!==ai&&_e.convert(Ie)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ie===Bn&&(We.isWebGL2||be.has("OES_texture_float")||be.has("WEBGL_color_buffer_float")))&&!De){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-F&&O>=0&&O<=b.height-U&&D.readPixels(I,O,F,U,_e.convert(Ve),_e.convert(Ie),he)}finally{let Ae=A!==null?Ge.get(A).__webglFramebuffer:null;Me.bindFramebuffer(D.FRAMEBUFFER,Ae)}}},this.copyFramebufferToTexture=function(b,I,O=0){let F=Math.pow(2,-O),U=Math.floor(I.image.width*F),he=Math.floor(I.image.height*F);Xe.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,O,0,0,b.x,b.y,U,he),Me.unbindTexture()},this.copyTextureToTexture=function(b,I,O,F=0){let U=I.image.width,he=I.image.height,ye=_e.convert(O.format),we=_e.convert(O.type);Xe.setTexture2D(O,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment),I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,F,b.x,b.y,U,he,ye,we,I.image.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,F,b.x,b.y,I.mipmaps[0].width,I.mipmaps[0].height,ye,I.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,F,b.x,b.y,ye,we,I.image),F===0&&O.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),Me.unbindTexture()},this.copyTextureToTexture3D=function(b,I,O,F,U=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let he=Math.round(b.max.x-b.min.x),ye=Math.round(b.max.y-b.min.y),we=b.max.z-b.min.z+1,Ae=_e.convert(F.format),Ve=_e.convert(F.type),Ie;if(F.isData3DTexture)Xe.setTexture3D(F,0),Ie=D.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)Xe.setTexture2DArray(F,0),Ie=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let De=D.getParameter(D.UNPACK_ROW_LENGTH),_t=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Jt=D.getParameter(D.UNPACK_SKIP_PIXELS),At=D.getParameter(D.UNPACK_SKIP_ROWS),Ln=D.getParameter(D.UNPACK_SKIP_IMAGES),pt=O.isCompressedTexture?O.mipmaps[U]:O.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,pt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,b.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,b.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,b.min.z),O.isDataTexture||O.isData3DTexture?D.texSubImage3D(Ie,U,I.x,I.y,I.z,he,ye,we,Ae,Ve,pt.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Ie,U,I.x,I.y,I.z,he,ye,we,Ae,pt.data):D.texSubImage3D(Ie,U,I.x,I.y,I.z,he,ye,we,Ae,Ve,pt),D.pixelStorei(D.UNPACK_ROW_LENGTH,De),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_t),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Jt),D.pixelStorei(D.UNPACK_SKIP_ROWS,At),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ln),U===0&&F.generateMipmaps&&D.generateMipmap(Ie),Me.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?Xe.setTextureCube(b,0):b.isData3DTexture?Xe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Xe.setTexture2DArray(b,0):Xe.setTexture2D(b,0),Me.unbindTexture()},this.resetState=function(){C=0,E=0,A=null,Me.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Il?"display-p3":"srgb",t.unpackColorSpace=tt.workingColorSpace===ba?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ol=class extends Ys{};ol.prototype.isWebGL1Renderer=!0;var oa=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var la=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ca=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return tu("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gt=new R,Zs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array),r=et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ci=class extends vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},as,Ds=new R,os=new R,ls=new R,cs=new ae,Us=new ae,hu=new it,kr=new R,Ns=new R,Dr=new R,Ph=new ae,Lo=new ae,Lh=new ae,Ui=class extends Pt{constructor(e=new ci){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ca(t,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new Zs(n,3,0,!1)),as.setAttribute("uv",new Zs(n,2,3,!1))}this.geometry=as,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),hu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ls.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Ur(kr.set(-.5,-.5,0),ls,o,os,i,r),Ur(Ns.set(.5,-.5,0),ls,o,os,i,r),Ur(Dr.set(.5,.5,0),ls,o,os,i,r),Ph.set(0,0),Lo.set(1,0),Lh.set(1,1);let a=e.ray.intersectTriangle(kr,Ns,Dr,!1,Ds);if(a===null&&(Ur(Ns.set(-.5,.5,0),ls,o,os,i,r),Lo.set(0,1),a=e.ray.intersectTriangle(kr,Dr,Ns,!1,Ds),a===null))return;let l=e.ray.origin.distanceTo(Ds);l<e.near||l>e.far||t.push({distance:l,point:Ds.clone(),uv:Pi.getInterpolation(Ds,kr,Ns,Dr,Ph,Lo,Lh,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ur(s,e,t,n,i,r){cs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Us.x=r*cs.x-i*cs.y,Us.y=i*cs.x+r*cs.y):Us.copy(cs),s.copy(e),s.x+=Us.x,s.y+=Us.y,s.applyMatrix4(hu)}var Js=class extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ih=new R,kh=new R,Dh=new it,Io=new qs,Nr=new Di,ll=class extends Pt{constructor(e=new mt,t=new Js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ih.fromBufferAttribute(t,i-1),kh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ih.distanceTo(kh);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(i),Nr.radius+=r,e.ray.intersectsSphere(Nr)===!1)return;Dh.copy(i).invert(),Io.copy(e.ray).applyMatrix4(Dh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new R,h=new R,u=new R,d=new R,f=this.isLineSegments?2:1,m=n.index,p=n.attributes.position;if(m!==null){let g=Math.max(0,o.start),w=Math.min(m.count,o.start+o.count);for(let v=g,M=w-1;v<M;v+=f){let C=m.getX(v),E=m.getX(v+1);if(c.fromBufferAttribute(p,C),h.fromBufferAttribute(p,E),Io.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let k=e.ray.origin.distanceTo(d);k<e.near||k>e.far||t.push({distance:k,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let g=Math.max(0,o.start),w=Math.min(p.count,o.start+o.count);for(let v=g,M=w-1;v<M;v+=f){if(c.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),Io.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let E=e.ray.origin.distanceTo(d);E<e.near||E>e.far||t.push({distance:E,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Uh=new R,Nh=new R,ha=class extends ll{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Uh.fromBufferAttribute(t,i),Nh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Uh.distanceTo(Nh);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ni=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oh=new it,cl=new qs,Or=new Di,Fr=new R,vs=class extends Pt{constructor(e=new mt,t=new Ni){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(i),Or.radius+=r,e.ray.intersectsSphere(Or)===!1)return;Oh.copy(i).invert(),cl.copy(e.ray).applyMatrix4(Oh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,y=f;m<y;m++){let p=c.getX(m);Fr.fromBufferAttribute(u,p),Fh(Fr,p,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,y=f;m<y;m++)Fr.fromBufferAttribute(u,m),Fh(Fr,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fh(s,e,t,n,i,r,o){let a=cl.distanceSqToPoint(s);if(a<t){let l=new R;cl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Ks=class extends Qt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ae:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,i=[],r=[],o=[],a=new R,l=new it;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ct(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ct(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ua=class extends xn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends ua{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ul(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Br=new R,ko=new Ul,Do=new Ul,Uo=new Ul,js=class extends xn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Br.subVectors(i[0],i[1]).add(i[0]),c=Br);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Br.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Br),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),ko.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,y,p),Do.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,y,p),Uo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,y,p)}else this.curveType==="catmullrom"&&(ko.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Do.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Uo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ko.calc(l),Do.calc(l),Uo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function ey(s,e){let t=1-s;return t*t*e}function ty(s,e){return 2*(1-s)*s*e}function ny(s,e){return s*s*e}function Hs(s,e,t,n){return ey(s,e)+ty(s,t)+ny(s,n)}function iy(s,e){let t=1-s;return t*t*t*e}function sy(s,e){let t=1-s;return 3*t*t*s*e}function ry(s,e){return 3*(1-s)*s*s*e}function ay(s,e){return s*s*s*e}function Gs(s,e,t,n,i){return iy(s,e)+sy(s,t)+ry(s,n)+ay(s,i)}var ul=class extends xn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gs(e,i.x,r.x,o.x,a.x),Gs(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends xn{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gs(e,i.x,r.x,o.x,a.x),Gs(e,i.y,r.y,o.y,a.y),Gs(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends xn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends xn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends xn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Hs(e,i.x,r.x,o.x),Hs(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends xn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Hs(e,i.x,r.x,o.x),Hs(e,i.y,r.y,o.y),Hs(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Bh(a,l.x,c.x,h.x,u.x),Bh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}},oy=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:js,CubicBezierCurve:ul,CubicBezierCurve3:dl,EllipseCurve:ua,LineCurve:fl,LineCurve3:pl,QuadraticBezierCurve:ml,QuadraticBezierCurve3:da,SplineCurve:gl});var fa=class s extends mt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ct(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new R,d=new ae,f=new R,m=new R,y=new R,p=0,g=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:p=e[w+1].x-e[w].x,g=e[w+1].y-e[w].y,f.x=g*1,f.y=-p,f.z=g*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:p=e[w+1].x-e[w].x,g=e[w+1].y-e[w].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(m)}for(let w=0;w<=t;w++){let v=n+w*h*i,M=Math.sin(v),C=Math.cos(v);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*M,u.y=e[E].y,u.z=e[E].x*C,o.push(u.x,u.y,u.z),d.x=w/t,d.y=E/(e.length-1),a.push(d.x,d.y);let A=l[3*E+0]*M,k=l[3*E+1],W=l[3*E+0]*C;c.push(A,k,W)}}for(let w=0;w<t;w++)for(let v=0;v<e.length-1;v++){let M=v+w*e.length,C=M,E=M+e.length,A=M+e.length+1,k=M+1;r.push(C,E,k),r.push(A,k,E)}this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("uv",new je(a,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var pa=class s extends mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new R,h=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bt=class s extends mt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],p=n/2,g=0;w(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function w(){let M=new R,C=new R,E=0,A=(t-e)/n;for(let k=0;k<=r;k++){let W=[],_=k/r,T=_*(t-e)+e;for(let Z=0;Z<=i;Z++){let V=Z/i,P=V*l+a,G=Math.sin(P),B=Math.cos(P);C.x=T*G,C.y=-_*n+p,C.z=T*B,u.push(C.x,C.y,C.z),M.set(G,A,B).normalize(),d.push(M.x,M.y,M.z),f.push(V,1-_),W.push(m++)}y.push(W)}for(let k=0;k<i;k++)for(let W=0;W<r;W++){let _=y[W][k],T=y[W+1][k],Z=y[W+1][k+1],V=y[W][k+1];h.push(_,T,V),h.push(T,Z,V),E+=6}c.addGroup(g,E,0),g+=E}function v(M){let C=m,E=new ae,A=new R,k=0,W=M===!0?e:t,_=M===!0?1:-1;for(let Z=1;Z<=i;Z++)u.push(0,p*_,0),d.push(0,_,0),f.push(.5,.5),m++;let T=m;for(let Z=0;Z<=i;Z++){let P=Z/i*l+a,G=Math.cos(P),B=Math.sin(P);A.x=W*B,A.y=p*_,A.z=W*G,u.push(A.x,A.y,A.z),d.push(0,_,0),E.x=G*.5+.5,E.y=B*.5*_+.5,f.push(E.x,E.y),m++}for(let Z=0;Z<i;Z++){let V=C+Z,P=T+Z;M===!0?h.push(P,P+1,V):h.push(P+1,P,V),k+=3}c.addGroup(g,k,M===!0?1:2),g+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hi=class s extends Bt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Oi=class s extends mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,d=new R,f=[],m=[],y=[],p=[];for(let g=0;g<=n;g++){let w=[],v=g/n,M=0;g===0&&o===0?M=.5/t:g===n&&l===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){let E=C/t;u.x=-e*Math.cos(i+E*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+E*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(E+M,1-v),w.push(c++)}h.push(w)}for(let g=0;g<n;g++)for(let w=0;w<t;w++){let v=h[g][w+1],M=h[g][w],C=h[g+1][w],E=h[g+1][w+1];(g!==0||o>0)&&f.push(v,M,E),(g!==n-1||l<Math.PI)&&f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ui=class s extends mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let y=m/i*r,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(y),u.y=(e+t*Math.cos(p))*Math.sin(y),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let y=(i+1)*f+m-1,p=(i+1)*(f-1)+m-1,g=(i+1)*(f-1)+m,w=(i+1)*f+m;o.push(y,p,w),o.push(p,g,w)}this.setIndex(o),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ma=class s extends mt{constructor(e=new da(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new ae,h=new R,u=[],d=[],f=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function y(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),w(),g()}function p(v){h=e.getPointAt(v/t,h);let M=o.normals[v],C=o.binormals[v];for(let E=0;E<=i;E++){let A=E/i*Math.PI*2,k=Math.sin(A),W=-Math.cos(A);l.x=W*M.x+k*C.x,l.y=W*M.y+k*C.y,l.z=W*M.z+k*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=t;v++)for(let M=1;M<=i;M++){let C=(i+1)*(v-1)+(M-1),E=(i+1)*v+(M-1),A=(i+1)*v+M,k=(i+1)*(v-1)+M;m.push(C,E,k),m.push(E,A,k)}}function w(){for(let v=0;v<=t;v++)for(let M=0;M<=i;M++)c.x=v/t,c.y=M/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new oy[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var di=class extends vn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Se(16777215),this.specular=new Se(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _n=class extends vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function zr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ly(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var xs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends xs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case zc:r=e,a=2*t-n;break;case Hc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zc:o=e,l=2*n-t;break;case Hc:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),y=m*m,p=y*m,g=-d*p+2*d*y-d*m,w=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*m+1,v=(-1-f)*p+(1.5+f)*y+.5*m,M=f*p-f*y;for(let C=0;C!==a;++C)r[C]=g*o[h+C]+w*o[c+C]+v*o[l+C]+M*o[u+C];return r}},vl=class extends xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},xl=class extends xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zr(t,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zr(e.times,Array),values:zr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case Vr:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Vr;case this.InterpolantFactoryMethodSmooth:return ro}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&ly(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ro,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let y=t[u+m];if(y!==t[d+m]||y!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Vr;var Fi=class extends bn{};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Gr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends bn{};_l.prototype.ValueTypeName="color";var bl=class extends bn{};bl.prototype.ValueTypeName="number";var wl=class extends xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)An.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qs=class extends bn{InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.DefaultInterpolation=Vr;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends bn{};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Gr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends bn{};Ml.prototype.ValueTypeName="vector";var Sl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},cy=new Sl,El=class{constructor(e){this.manager=e!==void 0?e:cy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ga=class extends er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},No=new it,zh=new R,Hh=new R,ya=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(zh),Hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hh),t.updateMatrixWorld(),No.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(No),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(No)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Gh=new it,Os=new R,Oo=new R,Tl=class extends ya{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Os.setFromMatrixPosition(e.matrixWorld),n.position.copy(Os),Oo.copy(n.position),Oo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Oo),n.updateMatrixWorld(),i.makeTranslation(-Os.x,-Os.y,-Os.z),Gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh)}},zi=class extends er{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Tl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Al=class extends ya{constructor(){super(new sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Al}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Nl="\\[\\]\\.:\\/",hy=new RegExp("["+Nl+"]","g"),Ol="[^"+Nl+"]",uy="[^"+Nl.replace("\\.","")+"]",dy=/((?:WC+[\/:])*)/.source.replace("WC",Ol),fy=/(WCOD+)?/.source.replace("WCOD",uy),py=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),my=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),gy=new RegExp("^"+dy+fy+py+my+"$"),yy=["material","materials","bones","map"],Rl=class{constructor(e,t,n){let i=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hy,"")}static parseTrackName(e){let t=gy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);yy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=Rl;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");function du(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new mt,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=uu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let m=uu(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function uu(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new bt(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let y=h.getComponent(d,m);a.setComponent(d+u,m,y)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}var Fl=new Map;function fu(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function nn(s){let e=s*9973+7;return()=>(e=e*16807%2147483647,e/2147483647)}function tn(s,e,t,n,i,r=.12,o=.07){let a=nn(i);for(let l=0;l<n;l++){let c=a();s.fillStyle=c<.55?`rgba(0,0,0,${r*a()})`:`rgba(255,255,255,${o*a()})`,s.fillRect(a()*e,a()*t,1+a()*3,1+a()*3)}}function Tt(s,e,t,n,{repeat:i=!0,srgb:r=!0}={}){if(Fl.has(s))return Fl.get(s);let o=fu(e,t),a=o.getContext("2d");n(a,e,t);let l=new Ks(o);return i&&(l.wrapS=l.wrapT=Vs),r&&(l.colorSpace=Xt),l.anisotropy=4,Fl.set(s,l),l}function Cn(s,e,t){let n=s.clone();return n.repeat.set(e,t),n.needsUpdate=!0,n}var Ue={planks:()=>Tt("planks",256,256,(s,e,t)=>{let n=nn(3);for(let i=0;i<8;i++){let r=26+n()*22;s.fillStyle=`rgb(${r+18},${r+8},${r-2})`,s.fillRect(i*32,0,32,t),s.fillStyle="rgba(0,0,0,0.55)",s.fillRect(i*32,0,3,t);for(let o=0;o<2;o++){let a=n()*t;s.fillRect(i*32,a,32,2)}}s.strokeStyle="rgba(0,0,0,0.25)";for(let i=0;i<60;i++){s.beginPath();let r=n()*e;s.moveTo(r,n()*t),s.lineTo(r+(n()-.5)*4,n()*t),s.stroke()}tn(s,e,t,900,4)}),brick:()=>Tt("brick",256,256,(s,e,t)=>{s.fillStyle="#1c1512",s.fillRect(0,0,e,t);let n=nn(5);for(let i=0;i<16;i++)for(let r=0;r<5;r++){let o=i%2?26:0,a=40+n()*30;s.fillStyle=`rgb(${a+30},${a+6},${a-6})`,s.fillRect(r*52+o-26,i*16+1,49,13)}tn(s,e,t,1500,6,.2,.05),s.fillStyle="rgba(30,60,30,0.25)";for(let i=0;i<12;i++)s.fillRect(n()*e,t*.7+n()*t*.3,2+n()*6,10+n()*30)}),concrete:()=>Tt("conc",256,256,(s,e,t)=>{s.fillStyle="#3a3a38",s.fillRect(0,0,e,t),tn(s,e,t,3e3,7,.18,.06),s.strokeStyle="rgba(0,0,0,0.4)",s.lineWidth=2,s.strokeRect(0,0,e,t),s.fillStyle="rgba(0,0,0,0.25)";let n=nn(8);for(let i=0;i<6;i++)s.beginPath(),s.ellipse(n()*e,n()*t,20+n()*30,10+n()*16,n()*3,0,7),s.fill()}),tiles:()=>Tt("tiles",256,256,(s,e,t)=>{for(let i=0;i<8;i++)for(let r=0;r<8;r++)s.fillStyle=(i+r)%2?"#3c4442":"#7c8078",s.fillRect(i*32,r*32,32,32);tn(s,e,t,2500,9,.25,.05),s.strokeStyle="rgba(0,0,0,0.4)";let n=nn(10);for(let i=0;i<8;i++){s.beginPath();let r=n()*e,o=n()*t;s.moveTo(r,o);for(let a=0;a<5;a++)r+=(n()-.5)*30,o+=(n()-.5)*30,s.lineTo(r,o);s.stroke()}}),stone:()=>Tt("stone",256,256,(s,e,t)=>{s.fillStyle="#2a2628",s.fillRect(0,0,e,t);let n=nn(11);for(let i=0;i<8;i++)for(let r=0;r<4;r++){let o=i%2?32:0,a=50+n()*25;s.fillStyle=`rgb(${a},${a-4},${a-2})`,s.fillRect(r*64+o-32+2,i*32+2,60,28)}tn(s,e,t,2500,12,.25,.06)}),books:()=>Tt("books",256,256,(s,e,t)=>{s.fillStyle="#1a120c",s.fillRect(0,0,e,t);let n=nn(13),i=["#5a1e1a","#2a3a22","#1e2a44","#5a4422","#3a2a3a","#6a5a3a","#2a2a2a","#7a3a1a"];for(let r=0;r<4;r++){let o=r*64;s.fillStyle="#3a2614",s.fillRect(0,o+58,e,6);let a=0;for(;a<e;){let l=5+n()*9,c=36+n()*20;s.fillStyle=i[Math.floor(n()*i.length)],s.fillRect(a,o+58-c,l-1,c),s.fillStyle="rgba(220,180,90,0.5)",n()<.6&&s.fillRect(a+1,o+58-c+6,l-3,2),s.fillStyle="rgba(0,0,0,0.3)",s.fillRect(a+l-2,o+58-c,1,c),a+=l}}tn(s,e,t,800,14,.2,.04)}),bark:()=>Tt("bark",128,256,(s,e,t)=>{s.fillStyle="#2a2016",s.fillRect(0,0,e,t);let n=nn(15);for(let i=0;i<40;i++){s.strokeStyle=`rgba(${10+n()*30},${8+n()*20},${4+n()*10},0.8)`,s.lineWidth=2+n()*5,s.beginPath();let r=n()*e;s.moveTo(r,0);for(let o=0;o<t;o+=16)r+=(n()-.5)*8,s.lineTo(r,o);s.stroke()}tn(s,e,t,800,16)}),metal:()=>Tt("metal",128,128,(s,e,t)=>{let n=s.createLinearGradient(0,0,e,0);n.addColorStop(0,"#5a5e62"),n.addColorStop(.5,"#8a8e92"),n.addColorStop(1,"#4a4e52"),s.fillStyle=n,s.fillRect(0,0,e,t),s.fillStyle="rgba(110,50,20,0.35)";let i=nn(17);for(let r=0;r<40;r++)s.fillRect(i()*e,i()*t,2+i()*8,2+i()*14);tn(s,e,t,600,18)}),belt:()=>Tt("belt",64,64,(s,e,t)=>{s.fillStyle="#1a1a1a",s.fillRect(0,0,e,t);for(let n=0;n<t;n+=8)s.fillStyle="#2c2c2c",s.fillRect(0,n,e,4);tn(s,e,t,200,19)}),water:()=>Tt("water",256,256,(s,e,t)=>{s.fillStyle="#808080",s.fillRect(0,0,e,t);let n=nn(20);for(let i=0;i<160;i++){s.strokeStyle=`rgba(255,255,255,${.1+n()*.25})`,s.lineWidth=1+n()*2,s.beginPath();let r=n()*e,o=n()*t;s.moveTo(r,o),s.quadraticCurveTo(r+8,o-3,r+16+n()*20,o),s.stroke()}}),windows:(s=1)=>Tt("win"+s,128,256,(e,t,n)=>{e.fillStyle="#121416",e.fillRect(0,0,t,n);let i=nn(s+30);for(let r=14;r<n;r+=36)for(let o=10;o<t;o+=30){let a=i()<.12;e.fillStyle=a?"#e8b060":"#0a0c10",e.fillRect(o,r,16,22),e.fillStyle="rgba(80,80,90,0.5)",e.fillRect(o-2,r+22,20,3)}tn(e,t,n,900,s+31,.3,.05)}),slit:()=>Tt("slit",128,256,(s,e,t)=>{s.fillStyle="#2a2628",s.fillRect(0,0,e,t),tn(s,e,t,1600,33,.25,.06),s.fillStyle="#0c0a14",s.fillRect(56,60,16,110),s.fillStyle="rgba(120,120,200,0.35)",s.fillRect(60,64,8,102)}),rag:(s=1)=>Tt("rag"+s,128,128,(e,t,n)=>{let i=nn(s+40);e.fillStyle="#fff",e.fillRect(0,0,t,n*.7);for(let r=0;r<t;r+=6){let o=n*.6+i()*n*.4;e.fillRect(r,0,6,o)}e.globalCompositeOperation="destination-out";for(let r=0;r<14;r++)e.beginPath(),e.arc(i()*t,i()*n,2+i()*6,0,7),e.fill()},{srgb:!1}),net:()=>Tt("net",128,128,(s,e,t)=>{s.strokeStyle="#fff",s.lineWidth=2;for(let n=0;n<=e;n+=16)s.beginPath(),s.moveTo(n,0),s.lineTo(n+8,t),s.stroke(),s.beginPath(),s.moveTo(0,n),s.lineTo(e,n+4),s.stroke()},{srgb:!1}),fern:()=>Tt("fern",128,256,(s,e,t)=>{s.strokeStyle="#fff",s.fillStyle="#fff",s.lineWidth=3,s.beginPath(),s.moveTo(64,t),s.quadraticCurveTo(70,t/2,60,6),s.stroke();for(let n=0;n<18;n++){let i=n/18,r=t-i*(t-10),o=50*(1-i*.7);for(let a of[-1,1])s.beginPath(),s.ellipse(64+a*o/2,r-6,o/2,5,a*.4,0,7),s.fill()}},{srgb:!1,repeat:!1}),glow:()=>Tt("glow",64,64,(s,e,t)=>{let n=s.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.2,"rgba(255,255,255,0.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=n,s.fillRect(0,0,e,t)},{repeat:!1}),smoke:()=>Tt("smoke",64,64,(s,e,t)=>{let n=nn(50);for(let i=0;i<10;i++){let r=s.createRadialGradient(20+n()*24,20+n()*24,0,32,32,30);r.addColorStop(0,"rgba(255,255,255,0.25)"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,e,t)}},{repeat:!1}),page:()=>Tt("page",64,80,(s,e,t)=>{s.fillStyle="#e8dcc0",s.fillRect(0,0,e,t),s.fillStyle="rgba(60,40,20,0.6)";for(let n=10;n<t-6;n+=6)s.fillRect(6,n,e-12-(n%18?0:14),2);tn(s,e,t,200,51,.15,0)},{repeat:!1}),clock:()=>{let s=fu(256,256),e=new Ks(s);return e.colorSpace=Xt,e.userData={c:s},e},bellRim:()=>Tt("bellRim",1024,128,(s,e,t)=>{s.fillStyle="#4a3418",s.fillRect(0,0,e,t);let n=s.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,220,140,0.25)"),n.addColorStop(1,"rgba(0,0,0,0.3)"),s.fillStyle=n,s.fillRect(0,0,e,t),s.font="bold 30px Georgia, serif",s.fillStyle="rgba(30,18,6,0.9)",s.textBaseline="middle";let i=["MERROW","THORNE","VARGA","CALLOWAY","FENWICK","ASHBY","LOCKE","PELLOW","OSEI"],r=12;for(let o of i)s.fillText(o,r,t/2),r+=s.measureText(o).width+24;tn(s,e,t,3e3,52,.25,.08)})};var hv=new it,pu=new An,mu=new en,vy=new R,xy=new R;function Re(s,e,t,n=0,i=1,r=1,o=1,a=0,l=0){return mu.set(a,n,l,"YXZ"),pu.setFromEuler(mu),new it().compose(vy.set(s,e,t),pu,xy.set(i,r,o))}var zl=class{constructor(){this.m=new Map}add(e,t,n){let i=t.clone();i.applyMatrix4(n),this.m.has(e)||this.m.set(e,[]),this.m.get(e).push(i)}build(e){for(let[t,n]of this.m){let i=du(n,!1);if(!i)continue;let r=new nt(i,t);r.matrixAutoUpdate=!1,e.add(r);for(let o of n)o.dispose()}}},dt=new Vn(1,1,1),Bl=new Bt(.5,.5,1,10,1),Xn=new Bt(.5,.5,1,6,1),Sa=new Oi(.5,10,8),_y=new hi(.5,1,8,1,!0),gu=new Wn(1,1),sn=[{fog:3359572,density:.032,hemi:[10138832,2761760,1.6],moon:[11585768,.9],lamp:16760954,accent:16756832,eyes:8060888},{fog:3161132,density:.034,hemi:[11192480,2761760,1.5],moon:[12640432,.6],lamp:16763024,accent:12124058,eyes:16751162},{fog:2703423,density:.03,hemi:[10145992,2107424,1.6],moon:[12118271,1],lamp:16765066,accent:14221194,eyes:15269722},{fog:4206623,density:.036,hemi:[13676688,2760728,1.45],moon:[16767136,.5],lamp:16758888,accent:16752704,eyes:10143999},{fog:4204079,density:.032,hemi:[13148336,2627616,1.5],moon:[13678847,.7],lamp:16756848,accent:16740432,eyes:16730682}],Ea=class{constructor(e,t,n,i){this.scene=e,this.path=t,this.ch=n,this.q=i,this.root=new Ke,e.add(this.root),this.anim=[],this.lampSpots=[],this.r=or(1e3+n);let r=sn[n];e.fog=new oa(r.fog,r.density),e.background=new Se(r.fog),this.hemi=new ga(r.hemi[0],r.hemi[1],r.hemi[2]),this.root.add(this.hemi),this.moon=new va(r.moon[0],r.moon[1]),this.moon.position.set(-30,60,-20),this.root.add(this.moon),this.pool=[];for(let o=0;o<(i==="low"?1:3);o++){let a=new zi(r.accent,0,14,1.6);this.root.add(a),this.pool.push(a)}this.kit=new zl,this.mats={},[this.docks,this.cannery,this.glasshouse,this.archive,this.tower][n].call(this),this.kit.build(this.root),this.particles()}m(e,t){return this.mats[e]||(this.mats[e]=t()),this.mats[e]}lambert(e,t){return this.m(e,()=>new _n(t))}glowSprite(e,t,n,i,r,o=.8){let a=new ci({map:Ue.glow(),color:i,transparent:!0,opacity:o,depthWrite:!1,blending:Tn,fog:!0}),l=new Ui(a);return l.position.set(e,t,n),l.scale.set(r,r,1),this.root.add(l),l}lampAt(e,t,n,i=sn[this.ch].lamp,r=!0,o=1.6){let a=this.path.at(e,t),l=this.lambert("bulb"+i,{color:0,emissive:i,emissiveIntensity:1});this.kit.add(l,Sa,Re(a.x,a.y+n,a.z,0,.22,.28,.22)),r&&this.kit.add(this.lambert("iron",{color:1710620}),Xn,Re(a.x,a.y+n/2,a.z,0,.1,n,.1)),this.glowSprite(a.x,a.y+n,a.z,i,o),this.lampSpots.push({x:a.x,y:a.y+n-.2,z:a.z,s:e})}walls(e,t,n=.5,i=2,r=0){let o=this.path.half+n;for(let a=0;a<this.path.length;a+=i)for(let l of[-1,1]){let c=this.path.at(a+i/2,l*o);this.kit.add(e,dt,Re(c.x,c.y+t/2+r,c.z,c.h,.4,t,i+.06))}}floor(e,t=1,n=-.02,i=2){let r=(this.path.half+t)*2;for(let o=-4;o<this.path.length;o+=i){let a=this.path.at(Math.max(0,o+i/2));this.kit.add(e,dt,Re(a.x,a.y+n-.1,a.z,a.h,r,.2,i+.05))}}ceiling(e,t,n=.5,i=2){let r=(this.path.half+n)*2;for(let o=-4;o<this.path.length;o+=i){let a=this.path.at(Math.max(0,o+i/2));this.kit.add(e,dt,Re(a.x,a.y+t,a.z,a.h,r,.25,i+.05))}}docks(){let e=this.r,t=this.path.half,n=this.lambert("deck",{map:Cn(Ue.planks(),2,1),color:9075306});this.floor(n,.6,0,2);let i=this.lambert("pile",{color:2760728,map:Ue.bark()}),r=this.lambert("rope",{color:6969920});for(let p=0;p<this.path.length;p+=3)for(let g of[-1,1]){let w=this.path.at(p,g*(t+.4));if(this.kit.add(i,Bl,Re(w.x,-.8,w.z,0,.32,2.6,.32)),g===1&&p%12<6){let v=this.path.at(p+1.5,g*(t+.4));this.kit.add(r,dt,Re(v.x,.9,v.z,v.h,.05,.05,3))}}let o=Cn(Ue.water(),40,40),a=new nt(new Wn(400,400),new di({color:660504,specular:6982304,shininess:60,map:o,transparent:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,-1.1,-100),this.root.add(a),this.anim.push(p=>{o.offset.set(p*.01,p*.006)});let l=this.lambert("crate",{color:5915696,map:Ue.planks()}),c=this.lambert("barrel",{color:4863008,map:Ue.planks()});for(let p=6;p<this.path.length;p+=4+e()*6){let g=e()<.5?-1:1,w=this.path.at(p,g*(t-.6-e()*.6));if(e()<.55){let v=1+Math.floor(e()*3);for(let M=0;M<v;M++)this.kit.add(l,dt,Re(w.x+(e()-.5)*.4,.45+M*.9,w.z+(e()-.5)*.4,e()*3,.9,.9,.9))}else for(let v=0;v<2;v++)this.kit.add(c,Bl,Re(w.x+v*.7,.5,w.z,0,.6,1,.6))}let h=this.lambert("ware",{map:Ue.windows(2),color:9079440}),u=this.lambert("hull",{color:1841170,map:Ue.planks()});for(let p=0;p<this.path.length;p+=14){let g=Math.floor(p/14)%2?1:-1,w=this.path.at(p,g*(t+9+e()*4)),v=7+e()*6;this.kit.add(h,dt,Re(w.x,v/2-1,w.z,w.h,9,v,12)),this.kit.add(this.lambert("roof",{color:1314830}),dt,Re(w.x,v-.5,w.z,w.h,9.6,.6,12.6,0,g*.2));let M=this.path.at(p+7,-g*(t+3.5+e()*2));this.kit.add(u,dt,Re(M.x,-.7,M.z,M.h+.2,2.2,1.1,6)),this.kit.add(u,Xn,Re(M.x,2,M.z,0,.12,5,.12))}for(let p=8;p<this.path.length;p+=14)this.lampAt(p,(p/14%2>1?1:-1)*(t-.3),3.4);let d=new qt({color:16773312,transparent:!0,opacity:.045,blending:Tn,depthWrite:!1,side:ut,fog:!1}),f=new nt(new hi(6,90,16,1,!0),d);f.rotation.z=Math.PI/2,f.position.y=45;let m=new Ke,y=this.path.at(this.path.length*.97,80);m.position.set(y.x,18,y.z),m.add(f),this.root.add(m),this.glowSprite(y.x,18,y.z,16773312,8,.6),this.anim.push(p=>{m.rotation.y=p*.5}),this.rain=!0}cannery(){let e=this.r,t=this.path.half;this.floor(this.lambert("conc",{map:Cn(Ue.concrete(),2,1),color:10132116}),.6),this.walls(this.lambert("brick",{map:Cn(Ue.brick(),1,3),color:10128e3}),6.5,.6,2),this.ceiling(this.lambert("ceil",{color:1447183}),6.5);let n=this.lambert("steel",{map:Ue.metal(),color:9079434}),i=Cn(Ue.belt(),1,6),r=new _n({map:i,color:10132122});this.anim.push(l=>{i.offset.y=-l*.4});for(let l=0;l<this.path.length;l+=4){let c=this.path.at(l,-t),h=this.path.at(l,t);this.kit.add(n,dt,Re((c.x+h.x)/2,6,(c.z+h.z)/2,c.h+Math.PI/2,t*2+1.2,.35,.25))}for(let l=0;l<this.path.length;l+=2){let c=this.path.at(l+1,-(t-.9));this.kit.add(r,dt,Re(c.x,.95,c.z,c.h,1,.12,2.04)),this.kit.add(n,dt,Re(c.x,.45,c.z,c.h,.9,.9,1.6))}let o=this.lambert("chain",{color:3815994});for(let l=3;l<this.path.length;l+=3.5){let c=this.path.at(l,(e()-.5)*t*1.4),h=1.5+e()*2.5;this.kit.add(o,Xn,Re(c.x,6-h/2,c.z,0,.05,h,.05)),this.kit.add(o,new ui(.16,.035,5,10,Math.PI*1.4),Re(c.x,6-h-.12,c.z,e()*3,1,1,1,0,Math.PI))}for(let l=5;l<this.path.length;l+=9){let c=this.path.at(l,t-1.1);this.kit.add(n,Bl,Re(c.x,1.4,c.z,0,1.6,2.8,1.6)),this.kit.add(n,Xn,Re(c.x,4.2,c.z,0,.25,3,.25))}for(let l=0;l<this.path.length;l+=2){let c=this.path.at(l+1,t+.2);this.kit.add(n,Xn,Re(c.x,4.6,c.z,c.h,.2,2.04,.2,Math.PI/2)),this.kit.add(n,Xn,Re(c.x,5,c.z,c.h,.12,2.04,.12,Math.PI/2))}let a=this.lambert("shade",{color:2106908,side:ut});for(let l=6;l<this.path.length;l+=10){let c=this.path.at(l,0);this.kit.add(a,_y,Re(c.x,5.2,c.z,0,.9,.5,.9)),this.lampAt(l,0,4.9,14221232,!1,2.4)}this.steam=!0}glasshouse(){let e=this.r,t=this.path.half;this.floor(this.lambert("tile",{map:Cn(Ue.tiles(),2,1),color:9083536}),2);let n=this.lambert("iron2",{color:1975330}),i=this.m("glass",()=>new _n({color:9095360,transparent:!0,opacity:.12,depthWrite:!1,side:ut,emissive:662040}));for(let h=0;h<this.path.length;h+=2.5){for(let u of[-1,1]){let d=this.path.at(h,u*(t+1.6));this.kit.add(n,dt,Re(d.x,2.6,d.z,d.h,.12,5.2,.12));let f=this.path.at(h+1.25,u*(t+1.6));e()>.18&&this.kit.add(i,gu,Re(f.x,2.6,f.z,f.h+Math.PI/2,2.5,5.2,1))}if(h%5<2.5){let u=this.path.at(h,0);this.kit.add(n,new ui(t+1.6,.08,5,20,Math.PI),Re(u.x,5.2,u.z,u.h+Math.PI/2,1,.55,1))}}let r=this.lambert("planter",{color:2760728,map:Ue.planks()}),o=this.m("fern",()=>new _n({color:2775604,alphaMap:Ue.fern(),transparent:!0,alphaTest:.4,side:ut})),a=this.lambert("leaf",{color:1980964}),l=this.lambert("rose",{color:656390,emissive:2097160});for(let h=0;h<this.path.length;h+=2)for(let u of[-1,1]){let d=this.path.at(h+1,u*(t+.6));if(this.kit.add(r,dt,Re(d.x,.35,d.z,d.h,1.3,.7,2.04)),e()<.7)for(let f=0;f<2;f++){let m=1+e()*1.4;this.kit.add(o,gu,Re(d.x+(e()-.5),.7+m/2,d.z+(e()-.5),e()*3,m*.6,m,1,-u*.3))}if(e()<.35&&this.kit.add(a,Sa,Re(d.x,1.2,d.z,0,1.2+e(),1+e(),1.2+e())),e()<.12)for(let f=0;f<3;f++)this.kit.add(l,Sa,Re(d.x+(e()-.5),.9+e()*.5,d.z+(e()-.5),0,.18,.18,.18))}let c=this.lambert("trunk",{color:1446414,map:Ue.bark()});for(let h=0;h<this.path.length;h+=7)for(let u of[-1,1]){let d=this.path.at(h+e()*4,u*(t+6+e()*6)),f=8+e()*6;this.kit.add(c,Xn,Re(d.x,f/2,d.z,0,.6,f,.6)),this.kit.add(a,Sa,Re(d.x,f,d.z,0,5,4,5))}for(let h=6;h<this.path.length;h+=12)this.lampAt(h,(Math.floor(h/12)%2?1:-1)*(t-.2),2.4,16773296);this.spores=!0}archive(){let e=this.r,t=this.path.half;this.floor(this.m("wetwood",()=>new di({map:Cn(Ue.planks(),2,1),color:6969930,specular:3813408,shininess:40})),.6),this.walls(this.lambert("shelf",{map:Cn(Ue.books(),1,2),color:11575440}),5,.5,2),this.ceiling(this.lambert("ceil2",{color:920072}),7);let n=this.lambert("desk",{color:3810838,map:Ue.planks()}),i=this.lambert("wax",{color:15260864,emissive:2234890});for(let o=0;o<this.path.length;o+=4){let a=this.path.at(o,0);for(let l of[-1,1]){let c=this.path.at(o,l*(t+.2));this.kit.add(n,dt,Re(c.x,3.5,c.z,c.h,.6,7,.5))}this.kit.add(n,dt,Re(a.x,6.4,a.z,a.h+Math.PI/2,t*2+1,.3,.4))}for(let o=7;o<this.path.length;o+=9){let a=e()<.5?-1:1,l=this.path.at(o,a*(t-.9));this.kit.add(n,dt,Re(l.x,.8,l.z,l.h,1.2,.08,2));for(let c of[-.5,.5])for(let h of[-.9,.9]){let u=this.path.at(o+h,a*(t-.9)+c);this.kit.add(n,dt,Re(u.x,.4,u.z,0,.08,.8,.08))}this.kit.add(this.lambert("paper",{color:13155488}),dt,Re(l.x,.86,l.z,l.h+.3,.5,.04,.7));for(let c=0;c<3;c++){let h=this.path.at(o+(c-1)*.3,a*(t-.7)),u=.15+e()*.2;this.kit.add(i,Xn,Re(h.x,.84+u/2,h.z,0,.06,u,.06)),this.glowSprite(h.x,.84+u+.06,h.z,16756816,.5,.9)}r(o)&&this.lampSpots.push({x:l.x,y:1.4,z:l.z,s:o})}function r(o){return!0}for(let o=3;o<this.path.length;o+=11){let a=e()<.5?-1:1,l=this.path.at(o,a*(t-.2));this.kit.add(n,dt,Re(l.x,2.4,l.z,l.h,.06,4.8,.6,0,a*.12));for(let c=0;c<10;c++)this.kit.add(n,dt,Re(l.x,.3+c*.45,l.z,l.h,.05,.05,.6))}for(let o=5;o<this.path.length;o+=13)this.lampAt(o,0,5.4,16754768,!1,2.2);this.pages=!0}tower(){let e=this.path.half,t=this.lambert("stone",{map:Cn(Ue.stone(),1,1),color:10128016});for(let a=-3;a<this.path.length;a+=.5){let l=this.path.at(Math.max(0,a)),h=this.path.at(Math.max(0,a+.5)).y-l.y>.05;this.kit.add(t,dt,Re(l.x,l.y-(h?.25:.15),l.z,l.h,e*2+1.2,h?.5:.3,.56))}let n=this.lambert("slitwall",{map:Ue.slit(),color:11051184});for(let a=0;a<this.path.length;a+=2)for(let l of[-1,1]){let c=this.path.at(a+1,l*(e+.6));this.kit.add(Math.floor(a/2)%3===1?n:t,dt,Re(c.x,c.y+4.5,c.z,c.h,.5,10,2.06))}let i=this.lambert("beam",{color:2759698,map:Ue.planks()}),r=this.lambert("rope2",{color:8022602}),o=this.lambert("gear",{color:4866104,map:Ue.metal()});for(let a=2;a<this.path.length;a+=6){let l=this.path.at(a,0);this.kit.add(i,dt,Re(l.x,l.y+6,l.z,l.h+Math.PI/2,e*2+1.4,.4,.4));let c=this.path.at(a+1,(a%12<6?1:-1)*(e-.5));this.kit.add(r,Xn,Re(c.x,c.y+3.2,c.z,0,.05,6,.05))}for(let a=9;a<this.path.length;a+=18){let l=a%36<18?1:-1,c=this.path.at(a,l*(e+.3)),h=new nt(new Bt(1.2,1.2,.2,20),new _n({color:4866104,map:Ue.metal()}));h.position.set(c.x,c.y+3,c.z),h.rotation.set(0,c.h+Math.PI/2,Math.PI/2),h.rotation.order="YXZ",this.root.add(h);for(let u=0;u<12;u++){let d=new nt(dt,h.material),f=u/12*Math.PI*2;d.position.set(Math.cos(f)*1.3,0,Math.sin(f)*1.3),d.scale.set(.3,.2,.25),d.rotation.y=-f,h.add(d)}this.anim.push(u=>{h.rotation.y=l*u*.3})}for(let a=5;a<this.path.length;a+=9)this.lampAt(a,(Math.floor(a/9)%2?1:-1)*(e-.15),2.6,16751200);this.ash=!0}particles(){let e=this.q==="low"?500:1300,t=new Float32Array(e*3),n=new Float32Array(e);for(let f=0;f<e;f++)t[f*3]=(Math.random()-.5)*30,t[f*3+1]=Math.random()*10,t[f*3+2]=(Math.random()-.5)*30,n[f]=.5+Math.random();let i=new mt;i.setAttribute("position",new bt(t,3));let r=10137800,o=.05,a=9,l=.3,c=.5;this.steam&&(r=12636336,o=.06,a=-.4,l=.4,c=.35),this.spores&&(r=15269786,o=.07,a=.15,l=.5,c=.6),this.pages&&(r=16760944,o=.05,a=-.2,l=.3,c=.55),this.ash&&(r=16747114,o=.05,a=.6,l=1.2,c=.5);let h=new Ni({color:r,size:o,transparent:!0,opacity:c,depthWrite:!1,blending:this.rain?si:Tn,sizeAttenuation:!0}),u=new vs(i,h);if(u.frustumCulled=!1,this.root.add(u),this.parts={pts:u,pos:t,vel:n,n:e,fall:a,drift:l},this.rain){h.size=.04;let f=this.q==="low"?300:700,m=new Float32Array(f*6),y=new mt;y.setAttribute("position",new bt(m,3));let p=new ha(y,new Js({color:9085112,transparent:!0,opacity:.35}));p.frustumCulled=!1,this.root.add(p);for(let g=0;g<f;g++)m[g*6]=(Math.random()-.5)*30,m[g*6+1]=Math.random()*12,m[g*6+2]=(Math.random()-.5)*30;this.rainLines={lines:p,lp:m,ln:f}}let d=new ci({map:Ue.smoke(),color:sn[this.ch].fog,transparent:!0,opacity:.5,depthWrite:!1});d.color.offsetHSL(0,0,.12),this.banks=[];for(let f=0;f<(this.q==="low"?4:10);f++){let m=new Ui(d);m.scale.set(14,6,1),this.root.add(m),this.banks.push({sp:m,s:Math.random()*40,v:(Math.random()-.5)*10,y:.8+Math.random()*1.5})}}update(e,t,n,i){for(let l of this.anim)l(t);let r=this.parts;if(r){let l=r.pos;for(let c=0;c<r.n;c++){let h=l[c*3],u=l[c*3+1],d=l[c*3+2];u-=r.fall*r.vel[c]*e,h+=Math.sin(t*.7+c)*r.drift*e,d+=Math.cos(t*.5+c*1.3)*r.drift*e,u<n.y-3&&(u+=12),u>n.y+9&&(u-=12),h<n.x-15&&(h+=30),h>n.x+15&&(h-=30),d<n.z-15&&(d+=30),d>n.z+15&&(d-=30),l[c*3]=h,l[c*3+1]=u,l[c*3+2]=d}r.pts.geometry.attributes.position.needsUpdate=!0}let o=this.rainLines;if(o){let l=o.lp;for(let c=0;c<o.ln;c++){let h=l[c*6],u=l[c*6+1]-14*e,d=l[c*6+2];u<n.y-3&&(u+=14),h<n.x-15&&(h+=30),h>n.x+15&&(h-=30),d<n.z-15&&(d+=30),d>n.z+15&&(d-=30),l[c*6]=h,l[c*6+1]=u,l[c*6+2]=d,l[c*6+3]=h+.05,l[c*6+4]=u+.45,l[c*6+5]=d}o.lines.geometry.attributes.position.needsUpdate=!0}for(let l of this.banks){let c=this.path.at(i+6+(l.s+t*.4)%30,l.v+Math.sin(t*.1+l.s)*2);l.sp.position.set(c.x,c.y+l.y,c.z),l.sp.material.opacity=.35}let a=this.lampSpots.filter(l=>l.s>i-4&&l.s<i+30).sort((l,c)=>l.s-c.s);for(let l=0;l<this.pool.length;l++){let c=this.pool[l],h=a[l];h?(c.position.set(h.x,h.y,h.z),c.intensity=(this.ch===3?5:7)*(.9+.1*Math.sin(t*13+l*5)*Math.sin(t*7.3+l))):c.intensity=0}}dispose(){this.scene.remove(this.root),this.root.traverse(e=>{e.geometry&&e.geometry.dispose()})}};var by=[{coat:3029570,skin:9083556,cloth:4082256},{coat:4079154,skin:10129532,cloth:7235666},{coat:2768428,skin:8032886,cloth:4084274},{coat:2236974,skin:6974596,cloth:3026496},{coat:4334634,skin:9072754,cloth:5386292}];function ve(s,e={}){return new _n(Object.assign({color:s,transparent:!0,opacity:1},e))}var ue={cyl:new Bt(.5,.5,1,8,1),taper:new Bt(.42,.5,1,8,1),sph:new Oi(.5,12,9),sphLo:new Oi(.5,8,6),box:new Vn(1,1,1),coat:new Bt(.26,.42,1,10,1,!0),cone:new hi(.5,1,8),plane:new Wn(1,1)};function ce(s,e,t=0,n=0,i=0,r=1,o=1,a=1){let l=new nt(s,e);return l.position.set(t,n,i),l.scale.set(r,o,a),l}function hn(s,e,t,n,i){let r=new Ke;r.position.set(n,i,0);let o=ce(ue.cyl,s,0,-e/2,0,t,e,t);return r.add(o),r}function Yt(s,e,t=.9,n=!0){let i=new Ui(new ci({map:Ue.glow(),color:s,transparent:!0,opacity:t,depthWrite:!1,blending:Tn,fog:n}));return i.scale.set(e,e,1),i}function yu(s){let e=s.skin,t=by[e],n=sn[e].eyes,i=new Ke,r=new Ke;i.add(r);let o=(V,P)=>new Se(V).multiplyScalar(P).getHex(),a={coat:ve(t.coat,{emissive:o(t.coat,.6)}),skin:ve(t.skin,{emissive:o(t.skin,.55)}),cloth:ve(t.cloth,{emissive:o(t.cloth,.55)}),eye:new qt({color:n,transparent:!0}),rag:ve(t.coat,{emissive:o(t.coat,.6),alphaMap:Ue.rag(Math.floor(s.seed*5)),alphaTest:.35,side:ut})},l={root:i,body:r,mats:a};if(s.type==="flyer"){let V=[1710618,5918784,6978112,14208176,920074][e],P=ve(V),G=ve(V,{side:ut});e===3&&(G.color.set(14208176),G.map=Ue.page()),r.add(ce(ue.sph,P,0,0,0,.14,.12,.3));let B=new Ke,q=new Ke;B.add(ce(ue.plane,G,-.28,0,0,.56,.3,1)),q.add(ce(ue.plane,G,.28,0,0,.56,.3,1)),B.rotation.x=q.rotation.x=-Math.PI/2,r.add(B,q);let X=ce(ue.sphLo,a.eye,0,.03,-.14,.06,.06,.06);return r.add(X),Object.assign(l,{wl:B,wr:q,eyeMesh:X,flyer:!0}),a.coat=P,a.cloth=G,l}let c=s.type==="brute"?1.35:1,h=s.type==="runner"?.85:1,u=.82,d=.62,f=new Ke;f.position.y=u,r.add(f);let m=hn(a.cloth,u,.13,-.11,0),y=hn(a.cloth,u,.13,.11,0);f.add(m,y);let p=new Ke;f.add(p),p.add(ce(ue.taper,a.cloth,0,d/2,0,.42*h*c,d,.26*c));let g=ce(ue.coat,a.rag,0,d*.35,0,h*c*1.05,d+.75,c);p.add(g);let w=new Ke;w.position.y=d+.02,p.add(w);let v=new Ke;v.position.y=.16,w.add(v),v.add(ce(ue.sph,a.skin,0,0,0,.24,.29,.25)),v.add(ce(ue.sph,a.coat,0,.07,.07,.27,.25,.26));let M=ce(ue.sphLo,a.eye,-.055,.01,-.115,.045,.03,.03),C=ce(ue.sphLo,a.eye,.055,.01,-.115,.045,.03,.03);v.add(M,C);let E=Yt(n,.75,.6,!1);E.position.set(0,.01,-.16),v.add(E),l.eyeGlow=E;let A=hn(a.skin,.72,.09,-.27*h*c,d-.06),k=hn(a.skin,.72,.09,.27*h*c,d-.06);if(p.add(A,k),s.type==="brute"){let V=[()=>ce(ue.box,ve(2760728),0,.5,.35,.6,.7,.4),()=>ce(ue.cyl,ve(4868676),0,.5,.35,.5,.7,.5),()=>ce(ue.sph,ve(1714708),0,.6,.35,.8,.7,.6),()=>ce(ue.box,ve(3808788),0,.5,.35,.6,.6,.4),()=>ce(ue.cone,ve(5914656),0,.5,.35,.6,.6,.6)][e]();p.add(V)}if(s.type==="thrower"){let V=Hl({style:e}).root;V.scale.setScalar(.8),V.position.set(0,-.72,0),k.add(V),l.held=V}let W=new qt({color:n,side:Ft,transparent:!0,opacity:.55,fog:!1,depthWrite:!1});a.edge=W;let _=(V,P)=>{let G=new nt(V.geometry,W);G.position.copy(V.position),G.scale.copy(V.scale).multiplyScalar(P),V.parent.add(G)};_(g,1.07),_(v.children[1],1.1);let T=Yt(n,2.5,.35,!1);T.position.set(0,s.type==="crawler"?.45:1.15,.45),T.renderOrder=-1,r.add(T),l.halo=T;let Z=(s.type==="brute"?1.35:s.type==="runner"?.98:1)*(.95+s.seed*.12);return r.scale.setScalar(Z*1.12),s.type==="crawler"?(f.position.y=.32,p.rotation.x=-1.25,m.rotation.x=y.rotation.x=1.3,w.rotation.x=1):p.rotation.x=-.18-(s.type==="runner"?.22:0),Object.assign(l,{hips:f,torso:p,head:v,neck:w,legL:m,legR:y,armL:A,armR:k,eyes:[M,C],coat:g,scale:Z,crawl:s.type==="crawler"}),l}function vu(s){let e=new Ke;if(s.dog){let u=ve(13132842),d=ve(15786184),f=ve(1708560),m=new Ke;e.add(m),m.add(ce(ue.sph,u,0,.36,0,.32,.3,.6)),m.add(ce(ue.sph,d,0,.31,-.1,.26,.22,.4));let y=new Ke;y.position.set(0,.6,-.3),m.add(y),y.add(ce(ue.sph,u,0,0,0,.3,.27,.28)),y.add(ce(ue.sph,d,0,-.05,-.12,.2,.14,.2)),y.add(ce(ue.sph,f,0,-.03,-.22,.05,.04,.04));for(let w of[-1,1]){let v=ce(ue.cone,u,w*.09,.15,0,.1,.14,.06);y.add(v),y.add(ce(ue.sphLo,f,w*.07,.04,-.13,.035,.035,.035))}for(let[w,v]of[[-.12,-.2],[.12,-.2],[-.12,.2],[.12,.2]])m.add(ce(ue.cyl,u,w,.13,v,.08,.26,.08));let p=new nt(new ui(.1,.05,6,10,Math.PI*1.6),u);p.position.set(0,.55,.28),p.rotation.y=Math.PI/2,m.add(p);let g=ce(ue.box,ve(4864040,{map:Ue.planks()}),0,-.45,0,.9,.9,.9);return e.add(g),m.position.y=0,e.userData.lift=.9,{root:e,body:m,head:y,tail:p,dog:!0}}let t=ve([0,6969920,4872762,5917242,3820122][s.chapter||1]||6969920),n=ve(13148296),i=ve(2763312),r=new Ke;e.add(r);let o=hn(i,.82,.13,-.1,.82),a=hn(i,.82,.13,.1,.82);r.add(o,a),r.add(ce(ue.taper,t,0,1.12,0,.42,.62,.26)),r.add(ce(ue.sph,n,0,1.6,0,.22,.27,.23)),r.add(ce(ue.sph,ve(3811872),0,1.68,.03,.24,.17,.24));let l=hn(t,.7,.09,-.27,1.38),c=hn(t,.7,.09,.27,1.38);r.add(l,c),l.rotation.x=-1.6,c.rotation.x=-1.2,l.rotation.z=.4;let h=Yt(16760944,.9);return h.position.set(.27,.68,-.2),r.add(h),{root:e,body:r,legL:o,legR:a,armL:l,armR:c}}function Hl(s){let e=new Ke,t=16777215;switch(s.style){case 0:e.add(ce(ue.cyl,ve(2775610,{emissive:663568}),0,0,0,.12,.32,.12)),e.add(ce(ue.cyl,ve(2775610),0,.2,0,.05,.12,.05)),t=8060888;break;case 1:{let i=new nt(new Bt(.2,.2,.07,10),ve(6974058,{map:Ue.metal()}));i.rotation.x=Math.PI/2,e.add(i);for(let r=0;r<8;r++){let o=ce(ue.box,i.material,Math.cos(r*.785)*.23,Math.sin(r*.785)*.23,0,.08,.08,.07);e.add(o)}t=16751162;break}case 2:e.add(ce(ue.sph,ve(3820058,{emissive:1714688}),0,0,0,.22,.3,.22)),t=15269722;break;case 3:e.add(ce(ue.box,ve(4857368),0,0,0,.3,.06,.4)),e.add(ce(ue.box,ve(14208176),.01,0,0,.27,.05,.38)),t=10143999;break;case 4:case"shard":e.add(ce(ue.cone,ve(9071152,{emissive:2759168}),0,0,0,.2,.42,.12)),t=16740432;break;case"net":e.add(ce(ue.sph,ve(10137760,{alphaMap:Ue.net(),alphaTest:.3,side:ut}),0,0,0,.5,.5,.5)),t=8060888;break;default:e.add(ce(ue.sph,ve(6974058),0,0,0,.25,.25,.25))}let n=Yt(t,.9,.5);return e.add(n),{root:e,glow:n}}function xu(s){let e=new Ke,t=new Ke;e.add(t);let n=16765040;switch(s.type){case"oil":t.add(ce(ue.sph,ve(16752688,{emissive:6959104}),0,0,0,.22,.26,.22)),t.add(ce(ue.cyl,ve(3811866),0,.18,0,.07,.12,.07)),n=16752704;break;case"hush":t.add(ce(ue.cone,ve(14200912,{emissive:4861952}),0,0,0,.26,.3,.26)),t.add(ce(ue.sph,ve(14200912),0,.17,0,.06,.06,.06)),n=16773280;break;case"coin":{let r=new nt(new Bt(.2,.2,.04,16),ve(15253584,{emissive:4861952}));r.rotation.x=Math.PI/2,t.add(r),n=16769136;break}case"page":t.add(ce(ue.plane,ve(16777215,{map:Ue.page(),side:ut,emissive:3813408}),0,0,0,.34,.42,1)),n=16773312;break}let i=Yt(n,1.3,.7);return e.add(i),{root:e,inner:t,glow:i}}function _u(s){let e=new Ke,t={root:e,i:s},n=sn[s].eyes;if(s===0){let i=new nt(new hi(1.6,4.2,16,1,!0),ve(1714734,{alphaMap:Ue.net(),alphaTest:.25,side:ut}));i.position.y=2.1,e.add(i),e.add(ce(ue.cone,ve(922646),0,2,0,1.3,4,1.3));let r=ce(ue.taper,ve(2372666),0,4.4,0,.7,1.1,.45);e.add(r);let o=ce(ue.sph,ve(6978176),0,5.2,0,.5,.6,.5);e.add(o);let a=ce(ue.plane,ve(10137776,{opacity:.55,side:ut,depthWrite:!1}),0,5,-.32,.9,1.3,1);e.add(a);for(let h of[-1,1])e.add(ce(ue.sphLo,new qt({color:n}),h*.12,5.25,-.24,.08,.05,.05));let l=[];for(let h of[-1,1]){let u=hn(ve(5925488),2,.14,h*.45,4.85);e.add(u),l.push(u)}let c=Yt(n,1.6,.5);c.position.set(0,5.25,-.3),e.add(c),Object.assign(t,{arms:l,veil:a,head:o,eyeGlow:c,sink:!0})}else if(s===1){let i=ve(2762272),r=ve(6971474);e.add(ce(ue.cyl,i,-.45,1,0,.45,2,.45)),e.add(ce(ue.cyl,i,.45,1,0,.45,2,.45));let o=ce(new Bt(.5,.42,1,12),i,0,3,0,2.4,2.3,1.3);e.add(o),e.add(ce(ue.box,ve(4864552),0,2.3,-.5,1.6,1.6,.1));let a=Ue.clock(),l=ce(new pa(.85,32),new qt({map:a}),0,3.05,-.66);l.rotation.y=Math.PI,e.add(l),e.add(ce(ue.sph,r,0,4.5,0,.7,.75,.7)),e.add(ce(ue.cyl,ve(13148208),0,4.9,0,.9,.3,.9));for(let d of[-1,1])e.add(ce(ue.sphLo,new qt({color:n}),d*.18,4.55,-.32,.1,.07,.07));let c=[];for(let d of[-1,1]){let f=hn(i,2.1,.32,d*1.25,3.8);e.add(f),c.push(f)}let h=new Ke;for(let d=0;d<10;d++){let f=new nt(new ui(.12,.035,5,8),ve(4868682));f.position.y=-d*.2,f.rotation.y=d%2?Math.PI/2:0,h.add(f)}h.position.set(0,-2.1,0),c[1].add(h);let u=Yt(n,1.4,.4);u.position.set(0,4.55,-.4),e.add(u),Object.assign(t,{arms:c,face:l,clockTex:a,chain:h,eyeGlow:u})}else if(s===2){let i=ve(2760726,{map:Ue.bark()});e.add(ce(new Bt(.6,1.3,4.2,10),i,0,2.1,0)),e.add(ce(ue.sph,ve(3820080),0,4.6,0,1.1,1.3,1));for(let l of[-1,1])e.add(ce(ue.sphLo,new qt({color:n}),l*.24,4.7,-.48,.12,.08,.08));let r=[];for(let l=0;l<9;l++){let c=l/9*Math.PI*2,h=[new R(0,.4,0),new R(Math.cos(c)*1.5,.3,Math.sin(c)*1.5),new R(Math.cos(c)*3.2,.05,Math.sin(c)*3.2-1)],u=new nt(new ma(new js(h),8,.16,5),i);e.add(u),r.push(u)}let o=[];for(let l of[-1,1]){let c=hn(i,2.4,.3,l*.7,3.8);c.rotation.z=l*2.2,e.add(c),o.push(c)}let a=[];for(let[l,c]of[[-1.9,3.4],[0,4.2],[1.9,3.4]]){let h=new Ke;h.position.set(l,c,-.6),e.add(h);for(let d=0;d<6;d++){let f=ce(ue.sph,ve(15261896,{emissive:3813408}),0,0,0,.2,.42,.08),m=new Ke;m.rotation.z=d/6*Math.PI*2,f.position.y=.22,m.add(f),h.add(m)}h.add(ce(ue.sphLo,new qt({color:16769152}),0,0,-.05,.18,.18,.18));let u=Yt(15269786,1.4,0);h.add(u),a.push({g:h,gl:u})}Object.assign(t,{arms:o,roots:r,blooms:a})}else if(s===3){let i=new di({color:789528,emissive:1317428,specular:9079498,shininess:80,transparent:!0});e.add(ce(ue.cone,i,0,1.8,0,1.4,3.6,1.2)),e.add(ce(ue.taper,i,0,3.9,0,.6,1,.4));let r=ce(ue.sph,i,0,4.7,0,.45,.62,.45);e.add(r);for(let d of[-1,1])e.add(ce(ue.sphLo,new qt({color:n}),d*.12,4.72,-.38,.07,.04,.04));let o=[];for(let d of[-1,1]){let f=hn(i,1.9,.12,d*.42,4.3);e.add(f),o.push(f)}let a=ce(ue.cone,ve(15261904),0,-2,0,.06,.7,.06);o[1].add(a);let l=new Ke;l.position.set(0,0,-1.2),e.add(l),l.add(ce(ue.box,ve(2759182,{map:Ue.planks()}),0,.6,0,1.4,1.2,.8));let c=ce(ue.plane,ve(16777215,{map:Ue.page(),side:ut,emissive:2761750}),0,1.25,-.05,1.1,.7,1);c.rotation.x=-1.2,l.add(c);let h=[];for(let d=0;d<12;d++){let f=Yt(10143999,.35,.8);e.add(f),h.push(f)}let u=Yt(n,1.2,.5);u.position.set(0,4.72,-.45),e.add(u),Object.assign(t,{arms:o,letters:h,head:r,eyeGlow:u,ink:i})}else{let i=[new ae(.01,2.75),new ae(.6,2.72),new ae(.92,2.6)];for(let d=1;d<=14;d++){let f=d/14;i.push(new ae(.95+.3*f+.95*Math.pow(f,5),2.6-f*2.6))}i.push(new ae(2.05,-.05));let r=new di({color:9071152,specular:16767120,shininess:50,side:ut}),o=new Ke;o.position.y=4.4,e.add(o);let a=new nt(new fa(i,28),r);a.position.y=-2.6,o.add(a);let l=Ue.bellRim();l.repeat.set(1,1);let c=new nt(new Bt(1.52,1.68,.42,28,1,!0),new _n({map:l,side:ut,emissive:0}));c.position.y=-2.15,o.add(c);let h=ce(ue.sph,ve(3811864),0,-2.5,0,.35,.5,.35);o.add(h);let u=Yt(n,2.2,.6);u.position.set(0,-2.4,0),o.add(u),e.add(ce(ue.box,ve(2759698,{map:Ue.planks()}),0,4.6,0,7,.5,.6));for(let d of[-1,1])e.add(ce(ue.box,ve(2759698),d*3.3,1.2,0,.5,7.2,.5));Object.assign(t,{swing:o,band:c,eye:u,bell:a})}return e.traverse(i=>{let r=i.material;r&&r.emissive&&r.emissive.getHex()===0&&!r.map&&r.emissive.copy(r.color).multiplyScalar(.3)}),s===0&&e.scale.setScalar(1.45),s===3&&e.scale.setScalar(1.3),t}var pi={a:{},b:{}},bu={dim:.85,normal:1.25,bright:1.6,max:2},Ta=class{constructor(e,t){this.settings=t,this.canvas=e;try{this.renderer=new Ys({canvas:e,antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Xt,this.renderer.toneMapping=Cl}catch{this.renderer=null,this.noGL=!0}this.scene=new la,this.camera=new Ot(62,1,.08,140),this.scene.add(this.camera),this.lamp=new zi(16758888,24,32,1),this.lamp.position.set(.3,-.25,-.2),this.camera.add(this.lamp),this.lampSprite=Yt(16756832,.5,0),this.lampSprite.position.set(.32,-.32,-.8),this.camera.add(this.lampSprite),this.objs=new Map,this.g=null,this.world=null,this.boss=null,this.t=0,this.sparks=[],this.bursts=this.makeBursts(),this.v3=new R,this.w=1,this.h=1,this.bob=0}quality(){let e=this.settings.quality;return e!=="auto"?e:navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<500?"low":"high"}resize(e,t){this.w=e,this.h=t;let n=this.quality()==="low"?1.25:1.75;this.renderer&&(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,n)),this.renderer.setSize(e,t,!1)),this.camera.aspect=e/t,this.camera.fov=e/t<.8?70:60,this.camera.updateProjectionMatrix()}hTan(){return Math.tan(Qh.degToRad(this.camera.fov/2))*this.camera.aspect}setGame(e){for(let[,t]of this.objs)this.scene.remove(t.root);this.objs.clear(),this.boss&&(this.scene.remove(this.boss.root),this.boss=null),this.world&&this.world.dispose(),this.g=e,this.world=new Ea(this.scene,e.path,e.chapter,this.quality()),this.lamp.color.set(sn[e.chapter].lamp);for(let t of this.sparks)t.sp.visible=!1}makeBursts(){let t=new Float32Array(1800),n=new Float32Array(600*3),i=new mt;i.setAttribute("position",new bt(t,3)),i.setAttribute("color",new bt(n,3));let r=new Ni({size:.09,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1,blending:Tn}),o=new vs(i,r);o.frustumCulled=!1,this.scene.add(o);let a=new Float32Array(600),l=new Float32Array(600*3);for(let c=0;c<600;c++)t[c*3+1]=-999;return{pts:o,pos:t,col:n,life:a,vel:l,n:600,i:0}}burst(e,t,n,i,r=40,o=1.6,a=1.2){let l=this.bursts,c=new Se(i);for(let h=0;h<r;h++){let u=l.i;l.i=(l.i+1)%l.n,l.pos[u*3]=e+(Math.random()-.5)*.5,l.pos[u*3+1]=t+Math.random()*1.4,l.pos[u*3+2]=n+(Math.random()-.5)*.5,l.vel[u*3]=(Math.random()-.5)*o,l.vel[u*3+1]=Math.random()*a+.3,l.vel[u*3+2]=(Math.random()-.5)*o,l.life[u]=.8+Math.random()*.9;let d=Math.random()<.5;l.col[u*3]=d?1:c.r,l.col[u*3+1]=d?.8:c.g,l.col[u*3+2]=d?.5:c.b}}spark(e,t=16765056){let n=this.sparks.find(r=>!r.sp.visible);if(!n){if(this.sparks.length>24)return;n={sp:Yt(t,.35,1)},this.scene.add(n.sp),this.sparks.push(n)}let i=this.lampSprite.getWorldPosition(new R);n.from=i,n.to=new R(e.x,e.y,e.z),n.t=0,n.sp.visible=!0,n.sp.material.color.set(t)}project(e,t,n){let i=this.v3.set(e,t,n).project(this.camera);return{x:(i.x+1)/2*this.w,y:(1-i.y)/2*this.h,on:i.z<1&&Math.abs(i.x)<1.15&&Math.abs(i.y)<1.2,z:i.z}}labelPos(e){let t=this.g;if(e.kind==="enemy"){let n=Vi[e.type],i=this.objs.get(e.id),r=i&&i.scale?i.scale:1;return t.world(e.u,e.v,(e.h||0)+(e.type==="flyer"?.35:n.h*r+.25),pi.a)}return e.kind==="item"?t.world(e.u,e.v,e.h+.5,pi.a):e.kind==="proj"?{x:e.x,y:e.y+.35,z:e.z}:{x:e.x,y:e.y,z:e.z}}onEvent(e){let t=this.g;if(t)switch(e.k){case"key":{let n=this.labelPos(e.t);this.spark(n);break}case"kill":{let n=e.e,i=t.world(n.u,n.v,n.h||0);this.burst(i.x,i.y,i.z,sn[t.chapter].eyes,n.type==="flyer"?18:46);break}case"projDown":{let n=e.t;this.burst(n.x,n.y-.4,n.z,16765056,22,2.2,.6);break}case"item":{let n=e.it,i=t.world(n.u,n.v,n.h-.4);this.burst(i.x,i.y,i.z,16769152,30,1.2,1.4);break}case"bossHit":{let n=t.boss,i=t.world(n.u,n.v,1.5);this.burst(i.x,i.y,i.z,sn[t.chapter].eyes,70,3,2);break}case"bossDown":{let n=t.boss,i=t.world(n.u,n.v,1);this.burst(i.x,i.y,i.z,16777215,140,3.5,3);break}}}render(e,t=!0){let n=this.g;if(!n){this.renderer&&this.renderer.render(this.scene,this.camera);return}this.t+=e;let i=this.t,r=n.camPos(pi.b),o=n.camSpeed>.2;this.bob+=e*n.camSpeed*4.2;let a=o?Math.sin(this.bob)*.035:Math.sin(i*1.3)*.012,l=n.shake*n.shake*.12*(this.settings.flashes==="soft"?.4:1);this.camera.position.set(r.x+(Math.random()-.5)*l,r.y+a+(Math.random()-.5)*l,r.z+(Math.random()-.5)*l);let c=n.path.at(n.camS+9,n.lookV*8,pi.a),h=n.boss&&n.chapter===4?r.y+1.2:n.boss?r.y+.6:r.y-.25;this.camera.lookAt(c.x,h+(c.y-(r.y-1.62))*.6,c.z);let u=.88+.08*Math.sin(i*17)*Math.sin(i*5.3)+.04*Math.random(),d=n.snuffT>0?.25+.75*(1-n.snuffT/2.2)*0+.2:1;this.lamp.intensity=24*u*d*(.7+.3*Math.min(1,n.flames/3)),this.lampSprite.material.opacity=0,this.world.update(e,i,this.camera.position,n.camS),this.renderer&&(this.renderer.toneMappingExposure=bu[this.settings.brightness]||bu.normal);let f=new Set;for(let y of n.enemies)y.alive&&(f.add(y.id),this.syncEnemy(y,e,r));for(let y of n.projs)f.add(y.id),this.syncProj(y,e);for(let y of n.items)y.visible&&(f.add(y.id),this.syncItem(y,e));for(let y of n.civs)f.add(y.id),this.syncCiv(y,e,r);for(let[y,p]of this.objs)f.has(y)||(this.scene.remove(p.root),this.objs.delete(y));this.syncBoss(e,r);for(let y of this.sparks)if(y.sp.visible){if(y.t+=e/.14,y.t>=1){y.sp.visible=!1;continue}y.sp.position.lerpVectors(y.from,y.to,y.t),y.sp.scale.setScalar(.25+y.t*.2)}let m=this.bursts;for(let y=0;y<m.n;y++)if(!(m.life[y]<=0)){if(m.life[y]-=e,m.life[y]<=0){m.pos[y*3+1]=-999;continue}m.pos[y*3]+=m.vel[y*3]*e,m.pos[y*3+1]+=m.vel[y*3+1]*e,m.pos[y*3+2]+=m.vel[y*3+2]*e,m.vel[y*3+1]+=.4*e}m.pts.geometry.attributes.position.needsUpdate=!0,m.pts.geometry.attributes.color.needsUpdate=!0,this.renderer?this.renderer.render(this.scene,this.camera):this.camera.updateMatrixWorld()}syncEnemy(e,t,n){let i=this.g,r=this.objs.get(e.id);r||(r=yu(e),r.phase=e.seed*10,r.lastU=e.u,this.scene.add(r.root),this.objs.set(e.id,r));let o=i.world(e.u,e.v,e.h||0,pi.a);r.root.position.set(o.x,o.y,o.z);let a=n.x-o.x,l=n.z-o.z;r.root.rotation.y=Math.atan2(-a,-l);let c=Math.abs(r.lastU-e.u);r.lastU=e.u,r.phase+=c*4.5+t*.6;let h=1;if(e.state==="rise"){let m=Math.min(1,e.st/.7);h=m,r.flyer||(r.body.position.y=-(1-m)*.6)}else r.flyer||(r.body.position.y=0);if(e.state==="dying"){let m=Math.min(1,e.st/1);h=1-m,r.body.scale.y=(r.scale||1)*(1-m*.5),r.flyer||(r.body.position.y=-m*.3)}for(let m in r.mats)r.mats[m].opacity=h;if(r.mats.edge){let m=Math.hypot(n.x-o.x,n.z-o.z);r.mats.edge.opacity=h*Math.max(.12,Math.min(.6,(m-2)/8))}if(r.flyer){let m=Math.sin(this.t*18+e.seed*10)*.9;r.wl.rotation.y=m,r.wr.rotation.y=-m,r.body.rotation.z=Math.sin(this.t*3+e.seed)*.3;return}let u=Math.sin(r.phase),d=e.state==="lunge";if(r.crawl)r.armL.rotation.x=-1.4+u*.6,r.armR.rotation.x=-1.4-u*.6,r.legL.rotation.x=1.3-u*.3,r.legR.rotation.x=1.3+u*.3;else{r.legL.rotation.x=u*.5,r.legR.rotation.x=-u*.5;let m=d?-1.9:-1.25+Math.sin(this.t*1.3+e.seed*7)*.12;r.armL.rotation.x=m+u*.15,r.armR.rotation.x=m-u*.15,r.armL.rotation.z=.15,r.armR.rotation.z=-.15,e.state==="windup"&&(r.armR.rotation.x=1.8+e.st*2),r.hips.rotation.z=Math.sin(r.phase*.5)*.06}if(r.neck.rotation.z=Math.sin(this.t*.7+e.seed*9)*.25,r.head.rotation.x=d?-.3:.15,r.torso.rotation.x=(r.crawl?-1.25:-.18)+(d?-.25:0),d){let y=.2*Math.min(1,e.st/.3)+Math.sin(this.t*30)*.02;r.root.position.x+=a*y/Math.max(1,Math.hypot(a,l)),r.root.position.z+=l*y/Math.max(1,Math.hypot(a,l))}let f=e.state==="dying"?0:.85+.15*Math.sin(this.t*9+e.seed*30);r.mats.eye.opacity=f*h,r.mats.eye.color.set(d?16732224:sn[i.chapter].eyes),r.halo&&(r.halo.material.opacity=(d?.5:.35)*h),r.eyeGlow&&(r.eyeGlow.material.opacity=.5*f*h,r.eyeGlow.material.color.set(d?16732224:sn[i.chapter].eyes)),r.held&&(r.held.visible=e.state!=="dying")}syncProj(e,t){let n=this.objs.get(e.id);n||(n=Hl(e),this.scene.add(n.root),this.objs.set(e.id,n)),n.root.position.set(e.x,e.y,e.z),n.root.rotation.set(this.t*5+e.spin,this.t*3,0),n.glow.material.opacity=.4+.3*Math.sin(this.t*12)}syncItem(e,t){let n=this.g,i=this.objs.get(e.id);i||(i=xu(e),this.scene.add(i.root),this.objs.set(e.id,i));let r=n.world(e.u,e.v,e.h+Math.sin(this.t*2+e.id)*.06,pi.a);i.root.position.set(r.x,r.y,r.z),i.inner.rotation.y=this.t*1.5,i.glow.material.opacity=.5+.2*Math.sin(this.t*4)}syncCiv(e,t,n){let i=this.g,r=this.objs.get(e.id);r||(r=vu(Object.assign({},e,{chapter:i.chapter})),this.scene.add(r.root),this.objs.set(e.id,r));let o=i.world(e.u,e.v,r.root.userData.lift||0,pi.a);r.root.position.set(o.x,o.y,o.z);let a=n.x-o.x,l=n.z-o.z;r.root.rotation.y=Math.atan2(-a,-l),r.dog?(r.tail.rotation.x=Math.sin(this.t*(e.state==="saved"?18:5))*.4,r.head.rotation.z=Math.sin(this.t*3)*.15,r.body.position.y=e.state==="wait"?Math.abs(Math.sin(this.t*6))*.05:Math.abs(Math.sin(this.t*9))*.08,e.state!=="wait"&&(r.root.userData.lift=Math.max(0,(r.root.userData.lift||0)-t*2))):(r.body.position.x=e.state==="wait"?Math.sin(this.t*2)*.04:0,e.state==="saved"&&(r.armR.rotation.x=-2.6+Math.sin(this.t*8)*.3)),e.state==="flee"&&r.root.traverse(c=>{c.material&&(c.material.transparent=!0,c.material.opacity=Math.max(0,1-e.st/2))})}syncBoss(e,t){let n=this.g,i=n.boss;if(!i){this.boss&&(this.scene.remove(this.boss.root),this.boss=null);return}if(!this.boss){this.boss=_u(n.chapter),this.scene.add(this.boss.root),this.bossFade=1;let d=new zi(n.chapter===4?16760960:sn[n.chapter].eyes,30,16,1.2);d.position.set(0,3.5,-3),this.boss.root.add(d),this.boss.light=d}let r=this.boss,o=this.t,a=n.world(i.u,i.v,0,pi.a);r.root.position.set(a.x,a.y,a.z);let l=t.x-a.x,c=t.z-a.z;r.root.rotation.y=Math.atan2(-l,-c);let h=i.hurtT>0?Math.sin(o*40)*.08*i.hurtT:0;r.root.position.x+=h,i.dead&&(this.bossFade=Math.max(0,this.bossFade-e*.35),r.root.position.y-=(1-this.bossFade)*(r.i===4?0:3),r.root.traverse(d=>{d.material&&!d.isSprite&&(d.material.transparent=!0,d.material.opacity=Math.max(0,this.bossFade))}));let u=n.parts;switch(r.i){case 0:{r.root.position.y+=-5*(1-(i.rise||0))+Math.sin(o*.8)*.1,r.arms[0].rotation.z=.5+Math.sin(o*1.1)*.2,r.arms[1].rotation.z=-.5-Math.sin(o*1.3)*.2;let d=i.anim==="attack";r.arms[0].rotation.x=d?-1.6+Math.sin(o*4)*.6:-.3,r.arms[1].rotation.x=d?-1.6-Math.sin(o*4)*.6:-.3;let f=u.some(m=>m.style==="veil");r.veil.rotation.x=f?-1.1:Math.sin(o*2)*.1,r.veil.position.y=f?5.6:5,r.eyeGlow.material.opacity=f?.9:.35;break}case 1:{let d=u.find(m=>m.style==="chain"),f=d?1-d.timer/d.T:o*.05%1;this.drawClock(r.clockTex,f,d?d.word:"",d?d.typed:0),r.arms[1].rotation.x=i.anim==="attack"?-.8+Math.sin(o*3)*.5:-.2,r.arms[0].rotation.x=-.3+Math.sin(o*.9)*.1,r.chain.rotation.z=Math.sin(o*3)*(i.anim==="attack"?.8:.2),r.root.position.y+=i.anim==="rise"?Math.abs(Math.sin(o*4))*.1:0;break}case 2:{let d=u.filter(f=>f.style==="bloom");for(let f=0;f<3;f++){let m=r.blooms[f],y=d.find(g=>Math.abs(g.v-(f-1)*1.9)<.1),p=y?1:.25;m.g.scale.lerp(new R(p,p,p),Math.min(1,e*4)),m.gl.material.opacity=y?.6+.2*Math.sin(o*5):0}r.roots.forEach((f,m)=>{f.rotation.y=Math.sin(o*.8+m)*.05}),r.arms[0].rotation.x=Math.sin(o*.7)*.3,r.arms[1].rotation.x=-Math.sin(o*.8)*.3,r.root.position.y+=i.anim==="rise"?-2*Math.max(0,1-i.t/3):0;break}case 3:{r.letters.forEach((d,f)=>{let m=o*.6+f/r.letters.length*Math.PI*2;d.position.set(Math.cos(m)*2.2,3+Math.sin(m*2+f)*1.2,Math.sin(m)*1.2),d.material.opacity=.4+.4*Math.sin(o*3+f)}),r.arms[1].rotation.x=i.anim==="attack"?-1.2+Math.sin(o*12)*.2:-.6+Math.sin(o*6)*.1,r.arms[0].rotation.x=-.4,r.head.rotation.z=Math.sin(o*.5)*.2,r.eyeGlow.material.opacity=n.question?.9:.4,r.root.position.y+=i.anim==="rise"?-4*Math.max(0,1-i.t/2.6):0;break}case 4:{let d=u.find(m=>m.style==="name");r.swingA=(r.swingA||0)+e*(i.anim==="attack"?2.2:1.2);let f=i.dead?.05*this.bossFade:i.anim==="attack"?.35:.15;r.swing.rotation.z=Math.sin(r.swingA)*f,r.band.material.emissive.setRGB(d?.5+.3*Math.sin(o*6):.05,d?.3:.03,0),r.eye.material.opacity=i.dead?.1:.4+.3*Math.sin(o*3);break}}}drawClock(e,t,n,i){let r=e.userData.c,o=r.getContext("2d"),a=r.width;o.fillStyle="#d8ccb0",o.fillRect(0,0,a,a),o.fillStyle="#2a2016",o.beginPath(),o.arc(a/2,a/2,a/2-4,0,7),o.lineWidth=8,o.strokeStyle="#3a2a16",o.stroke(),o.font="bold 26px Georgia, serif",o.textAlign="center",o.textBaseline="middle";for(let c=1;c<=12;c++){let h=c/12*Math.PI*2-Math.PI/2;o.fillText(String(c),a/2+Math.cos(h)*98,a/2+Math.sin(h)*98)}let l=t*Math.PI*2-Math.PI/2;o.strokeStyle="#7a1a10",o.lineWidth=7,o.beginPath(),o.moveTo(a/2,a/2),o.lineTo(a/2+Math.cos(l)*92,a/2+Math.sin(l)*92),o.stroke(),o.strokeStyle="#1a1008",o.lineWidth=9,o.beginPath(),o.moveTo(a/2,a/2),o.lineTo(a/2+Math.cos(this.t*.2)*60,a/2+Math.sin(this.t*.2)*60),o.stroke(),e.needsUpdate=!0}};var un='Georgia, "Times New Roman", serif',tr='"Roboto Condensed", "Arial Narrow", Roboto, sans-serif',Aa=Math.PI*2,Ra=class{constructor(e,t,n){this.cv=e,this.x=e.getContext("2d"),this.view=t,this.settings=n,this.banners=[],this.toasts=[],this.caption=null,this.t=0,this.hurtT=0,this.plates=[],this.bark=null,this.missT=0,this.flashT=0,this.inkBlots=[],this.pops=[]}resize(e,t,n){this.W=e,this.H=t,this.dpr=n,this.cv.width=Math.round(e*n),this.cv.height=Math.round(t*n),this.u=Math.min(e,t)/100}setGame(e){this.g=e,this.banners=[],this.toasts=[],this.caption=null,this.pops=[],this.hurtT=0,this.bossShow=0}banner(e,t,n=2.2,i="#f2e6c8"){this.banners.push({text:e,sub:t,t:0,T:n,color:i})}toast(e,t="#ffd27a",n=3){this.toasts.push({text:e,color:t,t:0,T:n})}onEvent(e){switch(e.k){case"caption":this.caption={text:e.text,t:0,T:4.5};break;case"hurt":this.hurtT=1;break;case"miss":this.missT=.25;break;case"comboLost":this.toast("Chain of "+e.n+" broken","#ff9a7a",1.4);break;case"closeCall":this.pop("CLOSE CALL",e.t,"#ff8a6a");break;case"score":e.at&&e.at.kind&&this.pop("+"+e.n,e.at,this.g.mult()>1?"#9ae8ff":"#f2e6c8");break;case"item":{let t={oil:"Lamp oil: +1 flame",hush:"Hush charm: they slow down",coin:"Old coin",page:"Page found"}[e.type];this.toast(e.page?"Page found: "+e.page.t:t,"#ffd27a",2.6);break}case"snuff":this.toast("A wing brushed your lamp","#9ab0c8",1.4);break;case"rescueStart":this.banner("Rescue",e.who+", "+e.what,2.4,"#ffd27a");break;case"rescue":this.toast(e.line,e.ok?"#bfe8a8":"#d8a8a8",5);break;case"challenge":this.banner("Hold the line","Banish "+e.need+" before the bell",2.2,"#ffd27a");break;case"challengeDone":this.banner(e.ok?"Line held":"They slipped away",e.ok?"+800":null,1.8,e.ok?"#bfe8a8":"#d8a8a8");break;case"swarm":this.toast("Wings in the fog. Single letters!","#9ab0c8",2);break;case"bossIntro":this.banner(e.name,null,3,"#ff9a7a"),this.caption={text:e.line,t:0,T:5},this.bossShow=.001;break;case"bossDown":this.banner("Laid to rest",null,3,"#bfe8a8");break;case"bark":this.bark={side:e.side||1,t:0};break;case"ink":this.makeInk();break;case"toll":this.banner("Toll "+e.n,null,1.4,"#ffb070");break;case"tenthShow":this.caption={text:"One name is missing from the bell. Give it back.",t:0,T:6};break;case"banner":this.banner(e.text,e.sub,1.6);break;case"continue":this.hurtT=0;break}}pop(e,t,n){let i=this.view.labelPos(t),r=this.view.project(i.x,i.y,i.z);r.on&&this.pops.push({text:e,x:r.x,y:r.y-10,t:0,color:n})}makeInk(){this.inkBlots=[];for(let e=0;e<7;e++)this.inkBlots.push({x:Math.random(),y:Math.random()*.8+.1,r:.06+Math.random()*.12,k:Math.random()})}hit(e,t){for(let n of this.plates)if(e>=n.x-8&&e<=n.x+n.w+8&&t>=n.y-8&&t<=n.y+n.h+8)return n.t;return null}draw(e){let t=this.g,n=this.x,i=this.W,r=this.H;if(this.t+=e,n.setTransform(this.dpr,0,0,this.dpr,0,0),n.clearRect(0,0,i,r),!t)return;let o=this.u,a=this.settings.textSize==="large"?1.22:1,l=n.createRadialGradient(i/2,r*.48,Math.min(i,r)*.25,i/2,r*.5,Math.max(i,r)*.75);l.addColorStop(0,"rgba(0,0,0,0)");let c={dim:.55,normal:.4,bright:.28,max:.18}[this.settings.brightness]??.4;if(l.addColorStop(1,`rgba(0,0,0,${c+(t.snuffT>0?.3:0)})`),n.fillStyle=l,n.fillRect(0,0,i,r),t.snuffT>0&&(n.fillStyle=`rgba(0,0,0,${.35*Math.min(1,t.snuffT)})`,n.fillRect(0,0,i,r)),t.hushT>0&&(n.fillStyle=`rgba(90,130,200,${.12*Math.min(1,t.hushT)})`,n.fillRect(0,0,i,r)),t.inkT>0)for(let m of this.inkBlots){n.fillStyle=`rgba(4,4,12,${.92*Math.min(1,t.inkT)})`,n.beginPath();for(let y=0;y<9;y++){let p=y/9*Aa,g=m.r*Math.min(i,r)*(.75+.35*Math.sin(y*3.1+m.k*9));n.lineTo(m.x*i+Math.cos(p)*g,m.y*r+Math.sin(p)*g)}n.fill()}this.drawPlates(n,t,o,a);let h=(this.safeTop||0)+8;for(let m=0;m<t.maxFlames;m++)this.flame(n,16+m*22,h+16,m<t.flames,m);n.textAlign="right",n.textBaseline="top",n.fillStyle="#f2e6c8",n.font=`700 ${Math.round(20*a)}px ${un}`,t.vigil!=="practice"&&n.fillText(t.score.toLocaleString(),i-14,h+4),t.combo>=2&&(n.font=`italic 700 ${Math.round(14*a)}px ${un}`,n.fillStyle=t.mult()>1?"#9ae8ff":"#c8bca0",n.fillText(`chain ${t.combo}${t.mult()>1?"  x"+t.mult():""}`,i-14,h+28*a));let u=t.boss;if(u&&!u.dead){this.bossShow=Math.min(1,this.bossShow+e*2);let m=Math.min(i*.62,360),y=(i-m)/2,p=h+44*a;n.globalAlpha=this.bossShow,n.textAlign="center",n.fillStyle="#ffb8a0",n.font=`italic 700 ${Math.round(14*a)}px ${un}`,n.fillText(u.name,i/2,p-18*a),n.fillStyle="rgba(0,0,0,0.6)",n.fillRect(y-2,p-2,m+4,10),n.fillStyle="#c8402a",n.fillRect(y,p,m*(u.hp/u.maxHp),6),n.globalAlpha=1}else if(!t.vigil&&t.script){let m=Math.min(1,t.stepIdx/(t.script.length-1)),y=Math.min(i*.4,220),p=(i-y)/2;n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(p,h+6,y,3),n.fillStyle="rgba(255,210,122,0.7)",n.fillRect(p,h+6,y*m,3)}t.challenge&&t.challenge.t>0&&(n.textAlign="center",n.fillStyle="#ffd27a",n.font=`700 ${Math.round(17*a)}px ${un}`,n.fillText(`${t.challenge.got} / ${t.challenge.need}   \xB7   ${Math.ceil(t.challenge.t)}s`,i/2,h+16)),t.question&&this.drawQuestion(n,t,o,a,h),t.vigil&&(n.textAlign="left",n.fillStyle="#c8bca0",n.font=`italic 600 ${Math.round(13*a)}px ${un}`,n.fillText(t.vigil==="practice"?"Practice":"Vigil \xB7 wave "+t.vigilWave,14,h+34)),this.banners=this.banners.filter(m=>(m.t+=e)<m.T);let d=this.banners[0];if(d){let m=Math.min(1,d.t*3,(d.T-d.t)*2);n.globalAlpha=m,n.textAlign="center",n.textBaseline="middle";let y=Math.min(46,i/10)*a;n.font=`italic 700 ${y}px ${un}`,n.shadowColor="rgba(0,0,0,0.9)",n.shadowBlur=14,n.fillStyle=d.color,n.fillText(d.text,i/2,r*.3),d.sub&&(n.font=`italic 400 ${Math.round(y*.42)}px ${un}`,n.fillStyle="#e8dcc0",this.wrap(n,d.sub,i/2,r*.3+y*.85,i*.86,y*.5)),n.shadowBlur=0,n.globalAlpha=1}if(this.caption){let m=this.caption;m.t+=e,m.t>m.T?this.caption=null:(n.globalAlpha=Math.min(1,m.t*2,(m.T-m.t)*1.5),n.textAlign="center",n.textBaseline="bottom",n.font=`italic 400 ${Math.round(Math.min(18,i/24)*a)}px ${un}`,n.shadowColor="#000",n.shadowBlur=8,n.fillStyle="#e8dcc0",this.wrap(n,m.text,i/2,r-14-(this.safeBottom||0),i*.9,22*a,!0),n.shadowBlur=0,n.globalAlpha=1)}this.toasts=this.toasts.filter(m=>(m.t+=e)<m.T);let f=h+66*a;for(let m of this.toasts.slice(-3))n.globalAlpha=Math.min(1,m.t*4,(m.T-m.t)*2),n.textAlign="center",n.textBaseline="top",n.font=`italic 600 ${Math.round(15*a)}px ${un}`,n.shadowColor="#000",n.shadowBlur=6,n.fillStyle=m.color,f=this.wrap(n,m.text,i/2,f,i*.9,19*a)+4,n.shadowBlur=0,n.globalAlpha=1;this.pops=this.pops.filter(m=>(m.t+=e)<.9);for(let m of this.pops)n.globalAlpha=1-m.t/.9,n.textAlign="center",n.font=`700 ${Math.round(14*a)}px ${tr}`,n.fillStyle=m.color,n.fillText(m.text,m.x,m.y-m.t*30),n.globalAlpha=1;if(this.bark){let m=this.bark;m.t+=e,m.t>1.2?this.bark=null:(n.globalAlpha=1-m.t/1.2,n.font=`italic 700 ${Math.round(18*a)}px ${un}`,n.fillStyle="#ffb070",n.textAlign=m.side<0?"left":"right",n.fillText("Woof!",m.side<0?14:i-14,r*.55),n.globalAlpha=1)}if(this.hurtT>0){this.hurtT=Math.max(0,this.hurtT-e*1.6);let m=this.settings.flashes==="soft"?.4:1,y=n.createRadialGradient(i/2,r/2,Math.min(i,r)*.2,i/2,r/2,Math.max(i,r)*.7);y.addColorStop(0,"rgba(120,0,0,0)"),y.addColorStop(1,`rgba(150,10,0,${.7*this.hurtT*m})`),n.fillStyle=y,n.fillRect(0,0,i,r)}this.missT>0&&(this.missT-=e,n.strokeStyle=`rgba(255,80,60,${this.missT*2})`,n.lineWidth=4,n.strokeRect(2,2,i-4,r-4))}drawPlates(e,t,n,i){let r=[],o=Math.max(15,Math.min(24,Math.min(this.W,this.H)/22))*i;for(let c of t.targets()){let h=this.view.labelPos(c),u=this.view.project(h.x,h.y,h.z);u.on&&r.push({t:c,sx:u.x,sy:u.y})}let a=t;r.sort((c,h)=>a.priority(h.t)-a.priority(c.t));let l=[];this.plates=[];for(let c of r){let h=c.t;if(h.isLunge){let M=o*1.35+8,C=Math.max(M,Math.min(this.W-M,c.sx)),E=Math.max(M+40,Math.min(this.H-M,c.sy+20));for(let A=0;A<8;A++){let k=l.find(W=>W.lunge&&Math.hypot(W.cx-C,W.cy-E)<M*2);if(!k)break;C=k.cx+(C>=k.cx?1:-1)*M*2.1,(C>this.W-M||C<M)&&(C=Math.max(M,Math.min(this.W-M,C)),E=k.cy+M*2.1)}l.push({x:C-M,y:E-M,w:M*2,h:M*2,lunge:!0,cx:C,cy:E}),this.drawLunge(e,h,C,E,o),this.plates.push({t:h,x:C-M,y:E-M,w:M*2,h:M*2});continue}let u=h.kind==="part"?h.style:h.kind,d=o*(h.kind==="proj"?.9:u==="name"||u==="veil"||u==="card"?1.12:1);u==="chain"&&(d*=1.25),e.font=`700 ${Math.round(d)}px ${tr}`;let f=u==="chain"?h.word.split("").join(" "):h.word,m=e.measureText(f).width+16,y=d+12,p=this.W-12,g=d;m>p&&(g=d*p/m,m=p);let w=Math.max(6,Math.min(this.W-m-6,c.sx-m/2)),v=Math.max((this.safeTop||0)+40,Math.min(this.H-y-6,c.sy-y));for(let M=0;M<8;M++){let C=l.find(E=>w<E.x+E.w&&w+m>E.x&&v<E.y+E.h&&v+y>E.y);if(!C)break;v=C.y-y-3,v<40&&(v=C.y+C.h+3)}l.push({x:w,y:v,w:m,h:y}),this.plates.push({t:h,x:w,y:v,w:m,h:y}),this.drawPlate(e,h,u,w,v,m,y,g,f)}}drawPlate(e,t,n,i,r,o,a,l,c){let h=this.g.lock===t,u={enemy:["rgba(8,6,10,0.82)","rgba(255,255,255,0.18)"],proj:["rgba(40,8,6,0.85)","rgba(255,120,90,0.6)"],item:["rgba(40,30,8,0.85)","rgba(255,210,122,0.8)"],veil:["rgba(8,20,24,0.88)","rgba(122,255,216,0.7)"],card:["rgba(30,24,10,0.88)","rgba(255,200,120,0.7)"],chain:["rgba(24,8,6,0.9)","rgba(255,120,60,0.9)"],root:["rgba(14,20,8,0.88)","rgba(200,255,120,0.6)"],bloom:["rgba(30,24,20,0.88)","rgba(255,240,200,0.8)"],answer:["rgba(60,48,30,0.92)","rgba(255,230,180,0.9)"],ink:["rgba(6,6,20,0.9)","rgba(154,200,255,0.8)"],name:["rgba(40,20,8,0.9)","rgba(255,180,100,0.9)"],boss:["rgba(10,8,10,0.85)","rgba(255,255,255,0.3)"]}[n]||["rgba(8,6,10,0.82)","rgba(255,255,255,0.2)"];e.fillStyle=u[0],this.rr(e,i,r,o,a,7),e.fill(),e.lineWidth=h?2.5:1.2,e.strokeStyle=h?"#ffd27a":t.rescueFor?"rgba(255,90,70,0.85)":u[1],e.stroke(),h&&(e.shadowColor="#ffb050",e.shadowBlur=12,e.stroke(),e.shadowBlur=0,e.fillStyle="#ffd27a",e.beginPath(),e.moveTo(i+o/2-6,r+a),e.lineTo(i+o/2+6,r+a),e.lineTo(i+o/2,r+a+7),e.fill()),e.font=`700 ${Math.round(l)}px ${tr}`,e.textBaseline="middle",e.textAlign="left";let d=i+8,f=t.typed,m=0;for(let y=0;y<c.length;y++){let p=c[y],g=n==="chain"?p===" "?-1:m++:y;e.fillStyle=g>=0&&g<f?"#ffb85a":n==="answer"?"#fff4dc":"#ffffff",g>=0&&g===f&&h&&(e.fillStyle="#ffffff",e.fillRect(d,r+a-6,e.measureText(p===" "?"_":p).width,2)),e.fillText(p,d,r+a/2+1),p===" "&&n!=="chain"&&g>=f&&(e.fillStyle="rgba(255,255,255,0.25)",e.fillRect(d+2,r+a/2+l*.32,e.measureText(" ").width-3,1.5)),d+=e.measureText(p).width}if(t.kind==="item"&&(e.font=`italic 600 ${Math.round(l*.55)}px ${un}`,e.fillStyle="#ffd27a",e.textAlign="center",e.fillText({oil:"oil",hush:"hush",coin:"coin",page:"page"}[t.type],i+o/2,r-l*.35)),t.rescueFor&&(e.font=`900 ${Math.round(l*.8)}px ${tr}`,e.fillStyle="#ff6a50",e.textAlign="right",e.fillText("!",i-3,r+a/2)),t.timer!=null&&t.T){let y=Math.max(0,t.timer/t.T);e.fillStyle="rgba(0,0,0,0.6)",e.fillRect(i+4,r+a+2,o-8,4),e.fillStyle=y<.3?"#ff5a3a":"#ffd27a",e.fillRect(i+4,r+a+2,(o-8)*y,4)}if(t.kind==="proj"){let y=Math.max(0,1-t.t/t.T);e.fillStyle=y<.35?"#ff5a3a":"rgba(255,140,100,0.8)",e.fillRect(i+4,r+a+2,(o-8)*y,3)}}drawLunge(e,t,n,i,r){let o=Math.max(0,t.lungeT/(this.g.pace.lunge+(this.g.mode==="letters"?.3:0))),a=r*1.35,l=1+.06*Math.sin(this.t*20);e.fillStyle="rgba(60,0,0,0.85)",e.beginPath(),e.arc(n,i,a*l,0,Aa),e.fill(),e.strokeStyle="#ff4a30",e.lineWidth=4,e.beginPath(),e.arc(n,i,a*l+5,-Math.PI/2,-Math.PI/2+Aa*o),e.stroke(),e.fillStyle="#ffffff",e.font=`900 ${Math.round(r*1.5)}px ${tr}`,e.textAlign="center",e.textBaseline="middle",e.fillText(t.word.toUpperCase(),n,i+2)}drawQuestion(e,t,n,i,r){let o=t.question,a=this.W,l=Math.min(20,a/20)*i;e.font=`italic 600 ${Math.round(l)}px ${un}`;let c=Math.min(a-24,460),h=(a-c)/2,u=r+62*i,d=this.lines(e,o.q,c-24),f=d.length*l*1.25+22;e.fillStyle="rgba(40,30,18,0.9)",this.rr(e,h,u,c,f,10),e.fill(),e.strokeStyle="rgba(255,220,160,0.6)",e.lineWidth=1.5,e.stroke(),e.fillStyle="#f6ead0",e.textAlign="center",e.textBaseline="top",d.forEach((y,p)=>e.fillText(y,a/2,u+10+p*l*1.25));let m=Math.max(0,o.t/o.T);e.fillStyle=m<.3?"#ff5a3a":"#ffd27a",e.fillRect(h+10,u+f-6,(c-20)*m,3)}flame(e,t,n,i,r){let o=i?1+.08*Math.sin(this.t*11+r*2):1;e.save(),e.translate(t,n),i&&(e.shadowColor="#ffa040",e.shadowBlur=10),e.fillStyle=i?"#ffb040":"rgba(255,255,255,0.14)",e.beginPath(),e.moveTo(0,-11*o),e.quadraticCurveTo(8,-2,6,4),e.quadraticCurveTo(0,10,-6,4),e.quadraticCurveTo(-8,-2,0,-11*o),e.fill(),i&&(e.fillStyle="#fff0c0",e.beginPath(),e.ellipse(0,3,2.5,4,0,0,Aa),e.fill()),e.restore()}rr(e,t,n,i,r,o){e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+i,n,t+i,n+r,o),e.arcTo(t+i,n+r,t,n+r,o),e.arcTo(t,n+r,t,n,o),e.arcTo(t,n,t+i,n,o),e.closePath()}lines(e,t,n){let i=t.split(" "),r=[],o="";for(let a of i){let l=o?o+" "+a:a;e.measureText(l).width>n&&o?(r.push(o),o=a):o=l}return o&&r.push(o),r}wrap(e,t,n,i,r,o,a=!1){let l=this.lines(e,t,r);return a?(l.reverse().forEach((c,h)=>e.fillText(c,n,i-h*o)),i):(l.forEach((c,h)=>e.fillText(c,n,i+h*o)),i+l.length*o)}};var wy=["qwertyuiop","asdfghjkl","zxcvbnm"],Ca=class{constructor(e,t,n,i){this.el=e,this.field=t,this.settings=n,this.cb=i,this.enabled=!1,this.physical=!1,this.buttons=new Map,this.build(),window.addEventListener("keydown",r=>this.onKeyDown(r)),this.prev="",this.composing=!1,t.addEventListener("compositionstart",()=>{this.composing=!0}),t.addEventListener("compositionend",()=>{this.composing=!1,this.readField(),this.resetField()}),t.addEventListener("input",()=>{this.readField(),!this.composing&&t.value.length>24&&this.resetField()}),t.addEventListener("keydown",r=>{r.key==="Backspace"&&!t.value&&this.cb.release()}),t.addEventListener("blur",()=>{this.enabled&&this.mode()==="phone"&&this.cb.blurred&&this.cb.blurred()})}build(){this.el.innerHTML="";for(let e=0;e<4;e++){let t=document.createElement("div");if(t.className="kr",e<3)for(let n of wy[e])t.appendChild(this.key(n,n.toUpperCase()));if(e===2){let n=this.key("release","\u232B");n.classList.add("wide"),t.appendChild(n)}if(e===3){let n=this.key("pause","II");n.classList.add("wide"),t.appendChild(n);let i=this.key(" ","space");i.classList.add("space"),t.appendChild(i)}this.el.appendChild(t)}}key(e,t){let n=document.createElement("button");n.className="k",n.textContent=t,n.dataset.k=e;let i=r=>{r.preventDefault(),!(!this.enabled&&e!=="pause")&&(n.classList.add("down"),setTimeout(()=>n.classList.remove("down"),90),e==="release"?this.cb.release():e==="pause"?this.cb.pause():this.cb.char(e,"touch"))};return n.addEventListener("pointerdown",i),n.addEventListener("contextmenu",r=>r.preventDefault()),this.buttons.set(e,n),n}mode(){let e=this.settings.keyboard;return e!=="auto"?e:this.physical?"physical":navigator.maxTouchPoints>0||"ontouchstart"in window?"game":"physical"}onKeyDown(e){if(e.target!==this.field&&!(e.ctrlKey||e.metaKey||e.altKey)){if(e.key==="Escape"){this.cb.pause(),e.preventDefault();return}if(this.enabled){if(e.key==="Backspace"||e.key==="Delete"){this.cb.release(),e.preventDefault();return}e.key.length===1&&/[a-zA-Z ]/.test(e.key)&&(e.preventDefault(),this.physical||(this.physical=!0,this.cb.modeChanged&&this.cb.modeChanged()),this.cb.char(e.key.toLowerCase(),"physical"))}}}readField(){let e=this.field.value;if(!this.enabled){this.prev=e;return}if(e.startsWith(this.prev))for(let t of e.slice(this.prev.length))/[a-zA-Z ]/.test(t)&&this.cb.char(t.toLowerCase(),"phone");else if(e.length<this.prev.length)e.length||this.cb.release();else{let t=e[e.length-1];t&&/[a-zA-Z ]/.test(t)&&this.cb.char(t.toLowerCase(),"phone")}this.prev=e}resetField(){this.field.value="",this.prev=""}focusField(){try{this.field.focus({preventScroll:!0})}catch{this.field.focus()}}hints(e,t,n){let i=this.settings.hints==="on";for(let[r,o]of this.buttons)o.classList.toggle("next",i&&r===e),o.classList.toggle("start",i&&!e&&t.has(r)),o.classList.toggle("danger",i&&n.has(r))}};var Pa=class{constructor(e){this.settings=e,this.ctx=null,this.amb=[],this.last={},this.beat=0,this.mech=0,this.drip=0,this.music=null}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.connect(t.destination),this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-16,this.comp.ratio.value=4,this.comp.connect(this.master),this.sfx=t.createGain(),this.sfx.connect(this.comp),this.mus=t.createGain(),this.mus.connect(this.comp),this.verb=t.createConvolver(),this.verb.buffer=this.impulse(2.8,2.2);let n=t.createGain();n.gain.value=.35,this.verb.connect(n),n.connect(this.comp);let i=t.sampleRate*2,r=t.createBuffer(1,i,t.sampleRate),o=r.getChannelData(0);for(let a=0;a<i;a++)o[a]=Math.random()*2-1;this.noise=r,this.setVolumes()}this.ctx.state==="suspended"&&this.ctx.resume()}impulse(e,t){let n=this.ctx,i=Math.floor(n.sampleRate*e),r=n.createBuffer(2,i,n.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let l=0;l<i;l++)a[l]=(Math.random()*2-1)*Math.pow(1-l/i,t)}return r}setVolumes(){this.ctx&&(this.sfx.gain.value=this.settings.sound,this.mus.gain.value=this.settings.music*.7)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}ok(){return this.ctx&&this.ctx.state==="running"}nz(e,t,{f:n=2e3,q:i=.8,type:r="lowpass",g:o=.5,a=.003,f2:l,verb:c=0,out:h,rate:u=1}={}){let d=this.ctx,f=d.createBufferSource();f.buffer=this.noise,f.playbackRate.value=u*(.8+Math.random()*.4);let m=d.createBiquadFilter();m.type=r,m.frequency.setValueAtTime(n,e),l&&m.frequency.exponentialRampToValueAtTime(l,e+t),m.Q.value=i;let y=d.createGain();if(y.gain.setValueAtTime(1e-4,e),y.gain.exponentialRampToValueAtTime(o,e+a),y.gain.exponentialRampToValueAtTime(1e-4,e+t),f.connect(m),m.connect(y),y.connect(h||this.sfx),c){let p=d.createGain();p.gain.value=c,y.connect(p),p.connect(this.verb)}f.start(e,Math.random(),t+.05)}tone(e,t,{f:n=440,f2:i,type:r="sine",g:o=.3,a=.005,out:l,verb:c=0,detune:h=0}={}){let u=this.ctx,d=u.createOscillator();d.type=r,d.frequency.setValueAtTime(n,e),i&&d.frequency.exponentialRampToValueAtTime(i,e+t),d.detune.value=h;let f=u.createGain();if(f.gain.setValueAtTime(1e-4,e),f.gain.exponentialRampToValueAtTime(o,e+a),f.gain.exponentialRampToValueAtTime(1e-4,e+t),d.connect(f),f.connect(l||this.sfx),c){let m=u.createGain();m.gain.value=c,f.connect(m),m.connect(this.verb)}d.start(e),d.stop(e+t+.05)}bell(e,t=110,n=.5,i){let r=[[.5,1,7],[1,.8,5],[1.19,.5,4],[1.5,.45,3.2],[2,.35,2.6],[2.52,.22,2],[3.01,.15,1.6],[4.07,.08,1.1]];for(let[o,a,l]of r)this.tone(e,l,{f:t*o,g:n*a*.4,a:.004,out:i,verb:.6,detune:(Math.random()-.5)*6});this.nz(e,.08,{f:3e3,type:"bandpass",q:2,g:n*.3,out:i})}play(e,t={}){if(!this.ok())return;let n=this.ctx.currentTime,i={key:.012,miss:.05,kill:.04,score:.05}[e]||0;if(i&&this.last[e]&&n-this.last[e]<i)return;this.last[e]=n;let r=n+.004;switch(e){case"key":this.nz(r,.035,{f:2400+Math.random()*900,type:"bandpass",q:3,g:.35}),this.tone(r,.04,{f:140,f2:70,type:"triangle",g:.18}),this.tone(r+.01,.12,{f:1400+(t.n||0)*60,f2:2400,g:.035,verb:.2});break;case"miss":this.tone(r,.16,{f:110,f2:70,type:"square",g:.06}),this.nz(r,.08,{f:400,g:.25});break;case"kill":this.nz(r,.5,{f:700,f2:3500,type:"bandpass",q:1.2,g:.3,verb:.6}),this.tone(r+.05,.9,{f:660,g:.06,verb:.8}),this.tone(r+.12,.9,{f:990,g:.04,verb:.8}),this.nz(r+.05,.7,{f:600,f2:300,type:"bandpass",q:6,g:.09,verb:.5,rate:.5});break;case"closeCall":this.nz(r,.25,{f:4e3,f2:600,type:"bandpass",q:1,g:.4}),this.tone(r,.3,{f:300,f2:900,type:"sawtooth",g:.06});break;case"lunge":this.tone(r,.45,{f:220,f2:880,type:"sawtooth",g:.08,verb:.4}),this.tone(r,.45,{f:233,f2:930,type:"sawtooth",g:.06}),this.nz(r,.4,{f:1800,type:"bandpass",q:4,g:.15});break;case"hurt":this.tone(r,.6,{f:70,f2:30,type:"sine",g:.7}),this.nz(r,.4,{f:1200,f2:200,g:.5,verb:.5}),this.nz(r,.06,{f:6e3,type:"highpass",g:.2});break;case"throw":this.nz(r,.35,{f:500,f2:1600,type:"bandpass",q:2,g:.18});break;case"projDown":this.nz(r,.12,{f:3200,type:"bandpass",q:2,g:.35}),this.tone(r,.15,{f:1800,f2:900,type:"triangle",g:.05});break;case"item":[0,.08,.16].forEach((o,a)=>this.tone(r+o,.6,{f:[784,988,1319][a],g:.07,verb:.6}));break;case"page":this.nz(r,.25,{f:3e3,type:"highpass",g:.15}),this.nz(r+.12,.2,{f:2500,type:"highpass",g:.12}),this.tone(r+.1,1.2,{f:523,g:.05,verb:.8}),this.tone(r+.2,1.2,{f:784,g:.04,verb:.8});break;case"rescue":[261.6,329.6,392,523.3].forEach((o,a)=>this.tone(r+a*.09,1.6,{f:o,g:.06,verb:.8,type:"triangle"}));break;case"fail":this.tone(r,1.4,{f:196,f2:98,type:"triangle",g:.1,verb:.7}),this.tone(r,1.4,{f:207,f2:103,type:"triangle",g:.08});break;case"toll":this.bell(r,t.base||98,.9);break;case"smallBell":this.bell(r,392,.35);break;case"scream":this.tone(r,1,{f:880,f2:1320,type:"sawtooth",g:.07,verb:.8}),this.tone(r,1,{f:932,f2:1250,type:"sawtooth",g:.06}),this.nz(r,1,{f:2500,type:"bandpass",q:3,g:.25,verb:.6});break;case"chain":for(let o=0;o<5;o++)this.nz(r+o*.05,.08,{f:4e3+Math.random()*2e3,type:"bandpass",q:8,g:.18});break;case"lash":this.nz(r,.3,{f:300,f2:2500,type:"bandpass",q:1,g:.4});break;case"spores":this.nz(r,1,{f:800,f2:200,g:.35,verb:.6});break;case"ink":this.nz(r,.3,{f:500,f2:120,g:.5}),this.tone(r,.3,{f:90,f2:50,g:.3});break;case"bark":[0,.16].forEach(o=>{this.tone(r+o,.09,{f:520,f2:380,type:"square",g:.06}),this.nz(r+o,.08,{f:900,type:"bandpass",q:3,g:.2})});break;case"bossHit":this.bell(r,147,.4),this.nz(r,.8,{f:400,f2:2e3,type:"bandpass",q:1,g:.35,verb:1});break;case"bossDown":this.bell(r,73.4,.8),[196,247,294,392].forEach((o,a)=>this.tone(r+.4+a*.15,3,{f:o,g:.05,verb:1,type:"triangle"}));break;case"click":this.nz(r,.03,{f:2e3,type:"bandpass",q:3,g:.2});break;case"wave":this.tone(r,2.2,{f:55,f2:52,type:"sawtooth",g:.08,verb:.5}),this.nz(r,2,{f:300,f2:120,g:.15,verb:.6});break;case"heart":this.tone(r,.18,{f:60,f2:40,g:.35}),this.tone(r+.22,.18,{f:55,f2:38,g:.25});break;case"dead":this.bell(r,55,.9);break}}onEvent(e){switch(e.k){case"key":this.play("key",{n:e.t.typed});break;case"miss":this.play("miss");break;case"kill":this.play("kill");break;case"closeCall":this.play("closeCall");break;case"lunge":this.play("lunge");break;case"hurt":this.play("hurt");break;case"throw":this.play("throw");break;case"projDown":this.play("projDown");break;case"item":this.play(e.type==="page"?"page":e.type==="hush"?"smallBell":"item");break;case"rescue":this.play(e.ok?"rescue":"fail");break;case"toll":this.play("toll",{base:98-e.n*2});break;case"scream":this.play("scream");break;case"chainSwing":case"chainBreak":this.play("chain");break;case"lash":this.play("lash");break;case"spores":this.play("spores");break;case"ink":this.play("ink");break;case"bark":this.play("bark");break;case"bossHit":this.play("bossHit");break;case"bossDown":this.play("bossDown"),this.stopMusic();break;case"bossIntro":this.play("toll",{base:65}),this.startMusic();break;case"wave":case"challenge":this.play("wave");break;case"dead":this.play("dead");break;case"windup":break}}startAmbience(e){if(this.stopAmbience(),!this.ctx)return;let t=this.ctx;this.ch=e;let n=t.createGain();n.gain.value=0,n.gain.setTargetAtTime(1,t.currentTime,1.5),n.connect(this.mus),this.ambBus=n;let i=[41.2,43.65,46.25,38.9,36.7];for(let[h,u,d]of[[1,0,"sawtooth"],[1.5,7,"sine"],[2,-5,"triangle"]]){let f=t.createOscillator();f.type=d,f.frequency.value=i[e]*h,f.detune.value=u;let m=t.createBiquadFilter();m.type="lowpass",m.frequency.value=180;let y=t.createGain();y.gain.value=d==="sawtooth"?.05:.035;let p=t.createOscillator();p.frequency.value=.07+Math.random()*.05;let g=t.createGain();g.gain.value=60,p.connect(g),g.connect(m.frequency),f.connect(m),m.connect(y),y.connect(n),f.start(),p.start(),this.amb.push(f,p)}let r=t.createBufferSource();r.buffer=this.noise,r.loop=!0;let o=t.createBiquadFilter();o.type=e===0?"highpass":"bandpass",o.frequency.value=e===0?2500:500,o.Q.value=e===0?.5:.8;let a=t.createGain();a.gain.value=e===0?.06:e===4?.07:.035;let l=t.createOscillator();l.frequency.value=.11;let c=t.createGain();c.gain.value=e===0?400:250,l.connect(c),c.connect(o.frequency),r.connect(o),o.connect(a),a.connect(n),r.start(),l.start(),this.amb.push(r,l)}stopAmbience(){for(let e of this.amb)try{e.stop()}catch{}this.amb=[],this.ambBus&&(this.ambBus.disconnect(),this.ambBus=null),this.stopMusic()}startMusic(){this.ctx&&(this.musicOn=!0,this.mstep=0,this.mnext=this.ctx.currentTime+.5)}stopMusic(){this.musicOn=!1}update(e,t){if(!this.ok()||!t)return;let n=this.ctx.currentTime;if(this.mech-=e,this.drip-=e,this.beat-=e,this.ch===1&&this.mech<=0&&(this.mech=.85,this.tone(n,.25,{f:50,f2:35,g:.18,out:this.ambBus}),this.nz(n+.42,.12,{f:1800,type:"bandpass",q:3,g:.05,out:this.ambBus})),this.drip<=0&&(this.drip=1.5+Math.random()*4,(this.ch===2||this.ch===3)&&this.tone(n,.3,{f:1500+Math.random()*1500,f2:900,g:.03,verb:.6,out:this.ambBus}),this.ch===4&&this.nz(n,.6,{f:300+Math.random()*200,type:"bandpass",q:12,g:.06,verb:.3,out:this.ambBus}),this.ch===0&&Math.random()<.3&&this.tone(n,3.5,{f:82,f2:80,type:"sawtooth",g:.035,verb:.8,out:this.ambBus})),(t.enemies.some(r=>r.isLunge)||t.flames<=1&&!t.over)&&this.beat<=0&&(this.beat=t.flames<=1?.75:.6,this.play("heart")),this.musicOn)for(;this.mnext<n+.2;){let o=[0,0,3,0,7,0,6,3][this.mstep%8],a=55*Math.pow(2,o/12);this.tone(this.mnext,.28,{f:a,type:"sawtooth",g:.07,out:this.mus}),this.mstep%4===0&&this.nz(this.mnext,.3,{f:120,g:.25,out:this.mus}),this.mstep%16===8&&this.tone(this.mnext,3,{f:a*4,type:"triangle",g:.025,verb:.8,out:this.mus}),this.mstep++,this.mnext+=.3}}};var Hi=typeof window<"u"?window.NinthBellNative:null,Ba={get(s){try{let e=Hi?Hi.load(s):localStorage.getItem("ninthbell."+s);return e?JSON.parse(e):null}catch{return null}},set(s,e){try{let t=JSON.stringify(e);Hi?Hi.save(s,t):localStorage.setItem("ninthbell."+s,t)}catch{}}},Lt=Object.assign({},Kl,Ba.get("settings")||{}),Ce=Object.assign({unlocked:1,best:{},pages:[],endings:[],rescued:[!1,!1,!1,!1,!1],vigil:{},seenIntro:!1},Ba.get("progress")||{}),bs=()=>Ba.set("progress",Ce),Gl=()=>Ba.set("settings",Lt),La=s=>{if(Lt.vibration)try{Hi&&Hi.vibrate?Hi.vibrate(s):navigator.vibrate&&navigator.vibrate(s)}catch{}},Sy=()=>navigator.maxTouchPoints>0||"ontouchstart"in window,Eu=()=>(yt?yt.mode():Sy()?"game":"physical")==="physical"?"standard":"short",Pn=()=>Lt.words==="auto"?Eu():Lt.words,Zt=s=>document.querySelector(s),Tu=Zt("#stage"),Ey=Zt("#gl"),Ty=Zt("#hud"),ka=Zt("#ui"),Da=Zt("#kb"),Au=Zt("#field"),Ay=Zt("#tap"),rn=new Ta(Ey,Lt),Mn=new Ra(Ty,rn,Lt),gt=new Pa(Lt),Ee=null,ft="title",$n=!1,qn=null,Vl=!1,Oa=0,ws=null,yt=null;yt=new Ca(Da,Au,Lt,{char:s=>{Ee&&ft==="play"&&!$n&&(gt.unlock(),Ee.key(s))},release:()=>{Ee&&ft==="play"&&Ee.release()},pause:()=>{ft==="play"?Gi():ft==="pause"&&Fa()},modeChanged:()=>Ms(),blurred:()=>{ft==="play"&&(Zt("#typeHint").style.display="flex")}});function Ry(){let s=getComputedStyle(Zt("#safe"));return{top:parseFloat(s.paddingTop)||0,bottom:parseFloat(s.paddingBottom)||0}}function Ms(){let s=window.visualViewport,e=window.innerWidth,t=window.innerHeight,n=yt.mode(),i=ft==="play"||ft==="pause";n==="phone"&&s&&(t=Math.min(t,s.height));let r=0,o=Ry(),a=i&&n==="game";a&&(r=Math.round(Math.min(t*(e>t?.46:.4),e*.62,320))+o.bottom),Da.style.display=a?"flex":"none",Da.style.height=r+"px",Da.style.paddingBottom=o.bottom+"px";let l=Math.max(120,t-r);Tu.style.height=l+"px";let c=Math.min(window.devicePixelRatio||1,2);rn.resize(e,l),Mn.resize(e,l,c),Mn.safeTop=o.top,Mn.safeBottom=a?0:o.bottom,Ee&&Ee.setAspect(rn.hTan()),document.body.classList.toggle("kbon",a)}window.addEventListener("resize",Ms);window.visualViewport&&window.visualViewport.addEventListener("resize",Ms);var Je=(s,e,t="")=>`<button class="btn ${t}" data-a="${s}">${e}</button>`;function zt(s,e,t=""){ft=s,ka.innerHTML=e?`<div class="panel ${s} ${t}">${e}</div>`:"",ka.style.pointerEvents=e?"auto":"none",ka.scrollTop=0,Zt("#pauseBtn").style.display=s==="play"&&yt.mode()!=="game"?"block":"none",Zt("#typeHint").style.display="none",Ms()}ka.addEventListener("click",s=>{let e=s.target.closest("[data-a]");e&&(gt.unlock(),gt.play("click"),Wl(e.dataset.a,e))});Zt("#pauseBtn").addEventListener("click",()=>{gt.unlock(),Gi()});Zt("#typeHint").addEventListener("pointerdown",s=>{s.preventDefault(),yt.focusField(),Zt("#typeHint").style.display="none"});function Ua(){$n=!1,yt.enabled=!1,ky();let s=Object.keys(Ce.best).length;zt("title",`<div class="logo"><span class="the">The</span><span>Ninth Bell</span></div>
    <div class="tag">Spell the dark away</div>
    ${Je("story",Ce.unlocked>1?"Continue the Story":"Begin the Story","big gold")}
    ${Je("chapters","Chapters")}
    <div class="row">${Je("vigil","Vigil")}${Je("practice","Practice")}</div>
    <div class="row">${Je("journal","Journal","small")}${Je("how","How to Play","small")}${Je("settings","Settings","small")}</div>
    ${rn.noGL?`<div class="note">This browser can't show 3D graphics, so the scenery stays dark. The words still work.</div>`:""}<div class="ver">${ln[Pn()].name} words \xB7 ${Yn[Lt.pace].name} pace \xB7 v${"1.1"}</div>`)}function Ia(s){let e=Pn(),t=Eu();zt("words",`<h2>Word Length</h2><div class="sub">Pick what suits your keyboard. You can change it any time in Settings.</div>
    ${jl.map(n=>`<button class="card ${n===e?"on":""}" data-a="pickword:${n}:${s}"><div class="cn">${ln[n].name}${n===t?' <span class="rec">suggested here</span>':""}</div><div class="cb">${ln[n].blurb}</div><div class="cs">${ln[n].sample}</div></button>`).join("")}
    <div class="opt"><span>Pace</span><div class="seg">${Object.keys(Yn).map(n=>`<button data-a="pace:${n}:${s}" class="${Lt.pace===n?"on":""}">${Yn[n].name}</button>`).join("")}</div></div>
    ${Je("go:"+s,"Continue","gold")}${Je("title","Back","small")}`)}function Cy(){zt("story",`<h2>Saltmarrow</h2>${rc.map(s=>`<p class="story">${s}</p>`).join("")}${Je("chapterIntro:"+(Ce.unlocked-1>=5?0:Math.min(4,Ce.unlocked-1)),"Light the lamp","gold big")}${Je("title","Back","small")}`,"read")}function wu(s){let e=vi[s];Cu(),rn.setGame(Ru(s)),gt.unlock(),gt.startAmbience(s),zt("intro",`<div class="kicker">Chapter ${s+1}</div><h2>${e.name}</h2><div class="place">${e.place}</div><p class="story">${e.intro}</p>
    <div class="sub">${ln[Pn()].name} words \xB7 ${Yn[Lt.pace].name} pace</div>
    ${Je("play:"+s,"Begin","gold big")}${Je("title","Back","small")}`,"read")}function Py(){zt("chapters","<h2>Chapters</h2>"+vi.map((s,e)=>{let t=e<Ce.unlocked,n=Ce.best[Pn()+":"+e];return`<button class="chap" ${t?`data-a="chapterIntro:${e}"`:"disabled"} style="--c1:${s.sky[0]};--c2:${s.sky[1]}">
      <div class="cn">Chapter ${e+1}${Ce.rescued[e]?" \xB7 rescued "+["Mochi","Dot","Mr. Osei","Bram","Hale"][e]:""}</div><div class="cm">${t?s.name:"Locked"}</div>
      <div class="cb">${t?s.blurb:"Finish the chapter before it."}</div>${n?`<div class="cs">Best ${n.score.toLocaleString()} \xB7 grade ${n.grade}</div>`:""}</button>`}).join("")+Je("title","Back","small"))}function Ly(){zt("how",`<h2>How to Play</h2><div class="howto">
    <p><b>Type the word</b> over a Hollow to burn it away with your lamp. Start typing any word and the lamp locks on. Typed letters turn amber.</p>
    <p><b>Wrong key</b> breaks your chain and costs score, but you stay locked on. <b>Backspace</b> (or the \u232B key) lets go so you can pick another word. On a phone you can also tap a word.</p>
    <p><b class="red">Red circle:</b> a Hollow is right on top of you. Type that one letter fast for a close call, or lose a flame.</p>
    <p><b>Thrown things</b> carry short words. Type them before they land.</p>
    <p><b class="gold">Gold words</b> are items: lamp oil (+1 flame), the hush charm (everything slows), old coins and lost pages of the town's story.</p>
    <p><b>Rescues:</b> type down the Hollow closing in on someone before they reach them. Who you save changes the ending.</p>
    <p><b>Bosses</b> each play differently: read the line behind a veil, break a chain of letters, answer questions, read names back to the bell.</p>
    <p>On a phone, play upright: the playfield sits above the keyboard. <b>Letters</b> and <b>Short</b> word lengths are made for thumbs. <b>Long</b> is for a real keyboard.</p></div>`+Je(ws||"title","Got it","gold"))}var wn=(s,e,t)=>`<div class="opt"><span>${e}</span><div class="seg">${t.map(([n,i])=>`<button data-a="set:${s}:${n}" class="${String(Lt[s])===String(n)?"on":""}">${i}</button>`).join("")}</div></div>`;function Mu(){zt("settings",`<h2>Settings</h2>
    ${wn("words","Word length",[["auto","Auto"],["letters","Letters"],["short","Short"],["standard","Standard"],["long","Long"]])}
    ${wn("pace","Pace",[["gentle","Gentle"],["normal","Normal"],["grim","Grim"]])}
    ${wn("keyboard","Keyboard",[["auto","Auto"],["game","Game keys"],["phone","Phone keyboard"],["physical","Real keyboard"]])}
    ${wn("hints","Light up the next key",[["on","On"],["off","Off"]])}
    ${wn("sound","Sound",[[0,"Off"],[.5,"Low"],[.8,"High"]])}
    ${wn("music","Music and ambience",[[0,"Off"],[.35,"Low"],[.6,"High"]])}
    ${wn("vibration","Vibration",[["true","On"],["false","Off"]])}
    ${wn("brightness","Brightness",[["dim","Darker"],["normal","Normal"],["bright","Brighter"],["max","Brightest"]])}
    ${wn("textSize","Word size",[["normal","Normal"],["large","Large"]])}
    ${wn("flashes","Screen flashes and shake",[["on","Full"],["soft","Soft"]])}
    ${wn("quality","Graphics",[["auto","Auto"],["high","High"],["low","Low"]])}
    <div class="note">Auto word length picks Short on touch screens and Standard with a real keyboard. Game keys is an on-screen keyboard built for this game, with no autocorrect.</div>
    ${Je(ws||"title","Done","gold")}`)}function Iy(){let s=As.map((t,n)=>Ce.pages.includes(n)?`<details class="page"><summary>${n+1}. ${t.t}</summary><p>${t.b}</p></details>`:`<div class="page lost">${n+1}. ???</div>`).join(""),e=Object.entries($a).map(([t,n])=>`<div class="end ${Ce.endings.includes(t)?"":"lost"}">${Ce.endings.includes(t)?n.title:"???"}</div>`).join("");zt("journal",`<h2>Journal</h2><div class="sub">Pages found: ${Ce.pages.length} of ${As.length}</div><div class="pages">${s}</div><h3>Endings</h3><div class="ends">${e}</div>${Je("title","Back","gold")}`,"read")}function Su(s){zt("vigilpick",`<h2>${s==="vigil"?"Vigil":"Practice"}</h2><div class="sub">${s==="vigil"?"Endless waves. How long can you keep the lamp lit?":"Endless waves with no damage and no score. Good for warming up."}</div>`+vi.map((e,t)=>`<button class="chap small" data-a="vigilGo:${s}:${t}" style="--c1:${e.sky[0]};--c2:${e.sky[1]}"><div class="cm">${e.name}</div>${s==="vigil"&&Ce.vigil[Pn()+":"+t]?`<div class="cs">Best ${Ce.vigil[Pn()+":"+t].toLocaleString()}</div>`:""}</button>`).join("")+Je("title","Back","small"))}function Ru(s){let e=new Rs({chapter:s,mode:Pn(),pace:Lt.pace,vigil:"practice",seed:1});return e.step={update(){return!1}},e.enemies=[],e.camS=2,e}function ky(){Vl=!0;let s=Ru(0);s.camS=4,rn.setGame(s),Mn.setGame(null),Ee=null,mi=s}var mi=null;function Cu(){Vl=!1,mi=null}function Na(s,e={}){Cu(),$n=!1;let t=Pn();Ee=new Rs({chapter:s,mode:t,pace:Lt.pace,vigil:e.vigil||!1,carry:{mochi:qn?qn.mochi:Ce.rescued[0]},foundPages:Ce.pages}),rn.setGame(Ee),Mn.setGame(Ee),Ee.setAspect(rn.hTan()),gt.unlock(),gt.startAmbience(s),yt.enabled=!0,yt.resetField(),zt("play",""),s===0&&!e.vigil&&!Ce.tipSeen&&(Ce.tipSeen=!0,bs(),Mn.toast(yt.mode()==="game"?"Tap the letters of a word to burn it away. The lit key is the one you need.":"Type the word over a Hollow to burn it away. Backspace lets go of a word.","#ffd27a",7)),yt.mode()==="phone"&&yt.focusField(),Ms(),Ee.setAspect(rn.hTan())}function Gi(){ft!=="play"||!Ee||($n=!0,gt.suspend(),yt.enabled=!1,Au.blur(),ws="pauseMenu",zt("pause",`<h2>Paused</h2>${Ee.vigil?"":`<div class="sub">${vi[Ee.chapter].name} \xB7 score ${Ee.score.toLocaleString()}</div>`}
    ${Je("resume","Resume","gold big")}${Je("restart",Ee.vigil?"Start over":"Restart chapter")}<div class="row">${Je("how","How to Play","small")}${Je("settings","Settings","small")}</div>${Je("quit","Quit to title","small")}`))}function Fa(){Ee&&(ws=null,$n=!1,gt.resume(),yt.enabled=!0,zt("play",""),yt.mode()==="phone"&&yt.focusField(),Oa=performance.now())}function Dy(){if(yt.enabled=!1,Ee.vigil==="score"){let s=Pn()+":"+Ee.chapter;Ce.vigil[s]=Math.max(Ce.vigil[s]||0,Ee.score),bs(),zt("over",`<h2>The lamp went out</h2><div class="big-num">${Ee.score.toLocaleString()}</div><div class="sub">Vigil reached wave ${Ee.vigilWave}. Best ${Ce.vigil[s].toLocaleString()}.</div>${Je("restart","Try again","gold big")}${Je("quit","Quit to title","small")}`);return}zt("over",`<h2>The lamp went out</h2><div class="sub">The fog closes in. You can light it again and carry on from here.</div>${Je("continue","Light it again","gold big")}${Je("restart","Restart chapter")}${Je("quit","Quit to title","small")}`)}function Uy(){yt.enabled=!1;let s=Ee,e=s.result(),t=s.chapter;Ce.rescued[t]=e.rescued;for(let o of e.pages)Ce.pages.includes(o)||Ce.pages.push(o);Ce.unlocked=Math.max(Ce.unlocked,Math.min(5,t+2)),t===4&&(Ce.unlocked=5);let n=Pn()+":"+t;(!Ce.best[n]||Ce.best[n].score<e.score)&&(Ce.best[n]={score:e.score,grade:e.grade}),qn&&(qn.score+=e.score,qn.rescues[t]=e.rescued,t===0&&(qn.mochi=e.rescued)),bs();let i=Math.floor(e.time/60)+":"+String(Math.floor(e.time%60)).padStart(2,"0"),r=t<4?Je("chapterIntro:"+(t+1),"Next chapter","gold big"):Je("ending","Climb down","gold big");zt("clear",`<div class="kicker">${vi[t].toll}</div><h2>${vi[t].name}</h2><div class="sub">${lr[t].down}</div>
    <div class="grade g${e.grade}">${e.grade}</div><div class="big-num">${e.score.toLocaleString()}</div>
    <div class="stats"><div><span>Accuracy</span><b>${Math.round(e.acc*100)}%</b></div><div><span>Words a minute</span><b>${e.wpm}</b></div>
    <div><span>Longest chain</span><b>${e.combo}</b></div><div><span>Laid to rest</span><b>${e.kills}</b></div>
    <div><span>Rescue</span><b>${e.rescued?"Saved":"Lost"}</b></div><div><span>Pages</span><b>${e.pages.length} / 5</b></div>
    <div><span>Flames lost</span><b>${e.hurt}</b></div><div><span>Time</span><b>${i}</b></div></div>
    ${r}${Je("restart","Play it again","small")}${Je("quit","Title","small")}`)}function Ny(){let s=Ce.rescued.filter(Boolean).length,t=Ee&&Ee.tenth&&s>=3?"dawn":s<=1?"tenth":"grey";Ce.endings.includes(t)||Ce.endings.push(t),bs();let n=$a[t];zt("ending",`<div class="kicker">Ending</div><h2>${n.title}</h2>${n.lines.map(i=>`<p class="story">${i}</p>`).join("")}
    <div class="sub">People you saved: ${s} of 5 \xB7 pages found: ${Ce.pages.length} of 25</div>
    ${t!=="dawn"?'<div class="note">Save more people, and give the bell its tenth name, for a different morning.</div>':'<div class="note">Thank you for playing.</div>'}
    ${Je("title","Title","gold big")}`,"read"),qn=null}function Wl(s){let[e,t,n]=s.split(":");switch(e){case"title":ws=null,gt.stopAmbience(),Ua();break;case"story":Ia("story");break;case"chapters":Ia("chapters");break;case"pickword":Lt.words=t,Gl(),Ia(n);break;case"pace":Lt.pace=t,Gl(),Ia(n);break;case"go":t==="story"?(qn={score:0,rescues:[],mochi:Ce.rescued[0]},!Ce.seenIntro||Ce.unlocked<=1?(Ce.seenIntro=!0,bs(),Cy()):wu(Ce.endings.length&&Ce.unlocked>=5?0:Math.min(4,Ce.unlocked-1))):Py();break;case"chapterIntro":wu(+t);break;case"play":Na(+t);break;case"vigil":Su("vigil");break;case"practice":Su("practice");break;case"vigilGo":Na(+n,{vigil:t==="vigil"?"score":"practice"});break;case"journal":Iy();break;case"how":Ly();break;case"settings":Mu();break;case"pauseMenu":Gi();break;case"set":{let i=n;i==="true"?i=!0:i==="false"?i=!1:!isNaN(+i)&&i!==""&&(i=+i),Lt[t]=i,Gl(),gt.setVolumes(),t==="quality"&&Ee&&rn.setGame(Ee),Mu();break}case"resume":Fa();break;case"continue":Ee.continueGame(),gt.resume(),Fa();break;case"restart":{let i=Ee;if(!i){Ua();break}let r=i.chapter,o=i.vigil;gt.resume(),Na(r,{vigil:o});break}case"quit":Ee=null,$n=!1,gt.resume(),gt.stopAmbience(),qn=null,Ua();break;case"ending":Ny();break}}Ay.addEventListener("pointerdown",s=>{if(gt.unlock(),ft!=="play"||!Ee)return;yt.mode()==="phone"&&yt.focusField();let e=Tu.getBoundingClientRect(),t=Mn.hit(s.clientX-e.left,s.clientY-e.top);t&&Ee.lockOn(t)});window.onNativeBack=()=>ft==="play"?(Gi(),!0):ft==="pause"?(Fa(),!0):ft==="title"?!1:["how","settings"].includes(ft)&&ws==="pauseMenu"?(Gi(),!0):(ft==="over"||ft==="clear"||Wl("title"),!0);window.onNativePause=()=>{ft==="play"&&Gi(),gt.suspend()};window.onNativeResume=()=>{ft!=="play"&&gt.resume()};document.addEventListener("visibilitychange",()=>{document.hidden?(ft==="play"&&Gi(),gt.suspend()):ft!=="pause"&&gt.resume()});function Pu(s){requestAnimationFrame(Pu);let e=Math.min(.05,Math.max(0,(s-Oa)/1e3));if(Oa=s,Ee&&ft==="play"&&!$n){Ee.update(e);for(let n of Ee.events)rn.onEvent(n),Mn.onEvent(n),gt.onEvent(n),n.k==="hurt"?La(180):n.k==="kill"?La(14):n.k==="lunge"?La(40):n.k==="miss"&&La(8),n.k==="item"&&n.type==="page"&&!Ce.pages.includes(n.it.pageId)&&(Ce.pages.push(n.it.pageId),bs());if(Ee.events.length=0,gt.update(e,Ee),Ee.over&&ft==="play"?Dy():Ee.done&&ft==="play"&&(Ee.vigil||Uy()),yt.mode()==="game"){let n=Ee.lock,i=n&&n.alive?n.word[n.typed]:null,r=new Set,o=new Set;for(let a of Ee.targets())a.isLunge?o.add(a.word[0]):a.typed||r.add(a.word[0]);yt.hints(i,r,o)}}Vl&&mi&&(mi.camS=4+Math.sin(s/9e3)*3,mi.lookVT=Math.sin(s/7e3)*.3,mi.lookV=mi.lookVT),(Ee||mi)&&rn.render(Ee&&$n?0:e),Ee?Mn.draw($n?0:e):Mn.draw(0)}Ms();Ua();window.__nbStarted=!0;requestAnimationFrame(s=>{Oa=s,Pu(s)});window.__nb={get game(){return Ee},get screen(){return ft},act:Wl,begin:Na,settings:Lt,prog:Ce,keys:yt,hud:Mn,view:rn};})();
