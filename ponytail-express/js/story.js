/* STORY: missions, lines, cars, rivals of the clock. $P becomes whatever name the ponytail girl goes by. */
'use strict';
const CARS=[
 {id:0,n:'The Dumpling',sub:'1.2 litres, four cylinders, one opinion',b:'Tops out about where the others wake up. Skinny, so it slips through gaps the big car has to wait for.',vm:.70,ac:.60,gr:.92,w:1.42,base:62,st:[2,2,3,5]},
 {id:1,n:'The Kumquat',sub:'Little roadster, big fan of corners',b:'Light, quick to turn and hard to upset. The sweet one to weave with.',vm:.85,ac:.84,gr:1.28,w:1.6,base:54,st:[3,3,5,4]},
 {id:2,n:'The Marchesa 12',sub:'Twelve cylinders and no cup holders',b:'As wide as a sofa and faster than your judgment. Brake early. Then earlier.',vm:1,ac:1.12,gr:1,w:1.88,base:42,st:[5,5,3,1]}];
const X=(a,b)=>RIV.cross(a,b),ND=(lon,lat)=>RIV.near(...LL(lon,lat));
const MISSIONS=[
 {id:'rewind',n:'Be Nice, Rewind',when:'Friday, golden hour',from:'Riverside Ave',to:'Video Barn, downtown',clock:[19,49],end:[20,0],env:[[0,'golden'],[1,'sunset']],by:'t',sun:4.95,song:0,tr:.55,
  brief:'The video store closes at 8. The tape is due today, and the late fee is two whole dollars.',
  trip:()=>trip('rewind',[{c:[X('Riverside Ave','Arlington Ave'),X('Magnolia Ave','Jurupa Ave'),X('Market St','14th St'),X('Mission Inn Ave','Lime St')],like:['Riverside Ave','Magnolia Ave','Market St','Mission Inn Ave']}]),t:1.38,
  talk:[['penny','The tape is due at eight. It is currently not not-eight.'],['yuki','Did you rewind it?'],['penny','...Drive.']],
  mid:[[.3,'yuki','Magnolia Ave. I can smell the orange blossoms.'],[.62,'penny','Two dollars, Yuki. TWO.'],[.86,'yuki','I see it! I see the barn!']],
  win:['yuki','"Next time, rewind it," he said. We never rewind it.'],lose:['penny','Two dollars. We could have bought a taco and a half.']},
 {id:'paper',n:'The Paper Route',when:'Sunday, 5:40 in the morning',from:'Palm Ave',to:'Brockton Ave',clock:[5,38],end:[6,0],env:[[0,'predawn'],[1,'dawn']],by:'t',sun:1.1,song:2,tr:.25,papers:26,need:16,
  brief:"The paperboy has the flu. Drive close to the mailboxes with the red flags up and the papers throw themselves. Well, one of them does the throwing.",
  trip:()=>trip('paper',[{c:[X('Palm Ave','Central Ave'),X('Palm Ave','14th St'),X('Brockton Ave','14th St'),X('Brockton Ave','Jurupa Ave')],like:['Palm Ave','14th St','Brockton Ave']}]),t:1.42,
  talk:[['yuki','Everyone wants the paper by six.'],['penny','Everyone is asleep.'],['yuki','They want it AT them by six.']],
  mid:[[.12,'penny','Get me close to the red flags. I have an arm like a cannon.'],[.55,'yuki','That one was a cat door.'],[.8,'penny','Sorry, Mrs. Alvarez!']],
  win:['penny','Sixteen houses, no windows. Personal best.'],lose:['yuki','The news is old now. It is just olds.']},
 {id:'nine',n:'Caller Number Nine',when:'Saturday, high noon',from:'Arlington Ave',to:'KRVR 99.1',clock:[11,52],end:[12,0],env:[[0,'day'],[1,'day']],by:'t',sun:3.3,song:2,tr:.6,booths:3,
  brief:'KRVR gives the ninth caller two tickets. Find a pay phone that works before the song ends. Brake to a stop beside the arrow.',
  trip:()=>trip('nine',[{c:[X('Arlington Ave','Streeter Ave'),X('Central Ave','Magnolia Ave'),X('Magnolia Ave','14th St'),X('University Ave','Lemon St')],like:['Streeter Ave','Central Ave','Magnolia Ave','14th St','Lemon St']}]),t:1.36,
  talk:[['yuki','"Be caller number nine!" Nine! That is on our license plate!'],['penny','It is a sign.'],['yuki','It is a license plate.']],
  booth:[['penny','Out of order. Someone put gum in it. Next one!'],['yuki','It only speaks to Fontana. Next one!'],['yuki','It is ringing! It is RINGING!']],
  mid:[[.08,'yuki','Pull over at the arrow. Come to a full stop.']],
  win:['yuki','We were caller nine! We won tickets! To a boat show!'],lose:['penny','Caller nine was a man named Dennis. I hope he enjoys the boats, Dennis.']},
 {id:'cake',n:'Something Borrowed',when:'June, 3:20 in the afternoon',from:'March Field',to:'The chapel, downtown',clock:[15,18],end:[16,0],env:[[0,'day'],[1,'day']],by:'t',sun:4.3,song:0,tr:.7,cake:1,
  brief:'Three tiers of cake, one wedding, no lid. Van Buren to the 91 to downtown. Sliding, scraping and bumping all cost frosting.',
  trip:()=>trip('cake',[{f:'VB',a:XY.MF,b:XY.VB91},{f:'91',a:XY.VB91,b:XY.DT91,to:['north','Riverside']},{c:[X('14th St','Vine St'),X('14th St','Market St'),X('Mission Inn Ave','Orange St')],like:['14th St','Market St','Mission Inn Ave']}],{k:.21}),t:1.42,
  talk:[['yuki','I am not saying drive slow. I am saying drive like there is a cake.'],['penny','There IS a cake.'],['yuki','Then you understand.']],
  mid:[[.05,'penny','Bombers on the left, frosting on the right.'],[.33,'yuki','Orange groves! Do NOT look at the orange groves.'],[.52,'penny','Here comes the 91. Merge like a lady.'],[.85,'yuki','The bells are ringing!']],
  win:['yuki','The bride cried. The good kind. I checked.'],lose:['penny','They had doughnuts. Honestly? People loved it.']},
 {id:'wave',n:'The Green Wave',when:'Tuesday, 11:41 in the morning',from:'Magnolia Ave',to:'The clock tower',clock:[11,41],end:[12,0],env:[[0,'day'],[1,'day']],by:'t',sun:3.1,song:2,tr:.4,wave:27.7,
  brief:"Grandpa Glenn's clock needs one gear before noon. The lights are timed: hold about %W and every one turns green for you. Greens add time. Running a red costs you.",
  trip:()=>trip('wave',[{c:[X('Magnolia Ave','Jurupa Ave'),X('Magnolia Ave','14th St'),X('Market St','6th St')],like:['Magnolia Ave','Market St']}]),t:1.34,
  talk:[['yuki','He says the lights on Magnolia have a rhythm.'],['penny','He says that about his knees.'],['yuki','Hold the number and trust the man.']],
  mid:[[.5,'penny','This is the smoothest I have ever broken the speed limit.']],
  win:['yuki','Twelve bongs, right on time. He only cried at nine of them.'],lose:['penny','The clock struck something. Not noon.']},
 {id:'golden',n:'Golden Hour',when:'Midsummer, just before sunset',from:'Downtown Riverside',to:'Downtown, the long way around',clock:[19,20],end:[20,4],env:[[0,'golden'],[.55,'sunset'],[1,'dusk']],by:'t',sun:5.2,song:1,tr:.62,sunclock:1,
  brief:'A photographer in Corona, a lab in Mira Loma, a deadline in Riverside. The 91 to the 15 to the 60 and home. No clock on this one: you have until the sun goes down.',
  trip:()=>trip('golden',[{f:'91',a:XY.DT91,b:XY.CO,to:['west','Corona']},{f:'15',a:XY.CO,b:XY.ML,to:['north','Ontario']},{f:'60',a:XY.ML,b:XY.MK60,to:['east','Riverside']},{c:[X('Market St','3rd St'),X('Market St','Mission Inn Ave')],like:['Market St']}],{k:.21}),t:1.40,
  talk:[['penny','He wants the light to be perfect.'],['yuki','And the light leaves at 8:04.'],['penny','Then so do we. Backwards. You know what I mean.']],
  mid:[[.10,'yuki','The 91 is moving. Write that down. Nobody will believe us.'],[.34,'penny','15 north. Horses on both sides. Hello, Norco.'],[.6,'yuki','60 east! Look at the mirror. The whole sky is orange.'],[.85,'penny','I see Rubidoux. I can see the cross.']],
  win:['yuki','He took one picture. It was of the car.'],lose:['penny','It got dark. We told him it was "moody."']},
 {id:'spring',n:'Spring Forward',when:'The last Sunday in April, 1:22 a.m.',from:'University Ave',to:'A party in Jurupa',clock:[1,22],end:[3,30],env:[[0,'night'],[1,'night']],by:'t',sun:0,song:1,tr:.55,jump:1,
  brief:"One keg of root beer, due at 3:30. North on the 215, west on the 10, down the 15, home on the 60. It's 1:22. That's loads of time. Isn't it?",
  trip:()=>trip('spring',[{f:'215',a:[-117.3395,33.9755],b:XY.SB,to:['north','San Bernardino']},{f:'10',a:XY.SB,b:XY.ON,to:['west','Los Angeles']},{f:'15',a:XY.ON,b:XY.ML,to:['south','San Diego']},{f:'60',a:XY.ML,b:[-117.437,34.0095],to:['east','Riverside']}],{k:.155}),t:1.36,
  talk:[['yuki','Three-thirty. We have two whole hours.'],['penny','We could stop for pie.'],['yuki','We could stop for TWO pies.']],
  mid:[[.12,'penny','So relaxing. I love having extra time.'],[.33,'yuki','Why does the radio man sound worried?'],[.72,'penny','Who do I speak to about this? Congress?']],
  win:['yuki','We made it with an hour to spare. Then somebody took the hour.'],lose:['penny','The party ended an hour ago. Or it has not started. Nobody knows.']},
 {id:'comet',n:'The Comet',when:'April, 3:50 in the morning',from:'Downtown Riverside',to:'Box Springs summit',clock:[4,16],end:[4,52],env:[[0,'night'],[.14,'fog'],[.60,'fog'],[.74,'stars'],[1,'stars']],by:'s',sun:0,song:3,tr:.3,comet:2.7,
  brief:'Every seventy-six years, for a few minutes. Grandpa Glenn is on Box Springs with a telescope and no eyepiece. The city is under fog. He is above it. Go up.',
  trip:()=>trip('comet',[{c:[X('Market St','6th St'),X('Market St','14th St'),X('14th St','Vine St')],like:['Market St','14th St']},{f:'91',a:XY.DT91,b:XY.EI,to:['north','San Bernardino']},{f:'215',a:XY.EI,b:XY.BX,to:['south','San Diego']}],{k:.32}),t:1.36,
  talk:[['yuki','He saw it when he was four. On his father\'s shoulders.'],['penny','And the next one is in 2061.'],['yuki','So we are not going to be late.']],
  mid:[[.2,'penny','I cannot see a thing. I am going by the lights.'],[.45,'yuki','Keep climbing. It has to end somewhere.'],[.68,'yuki','Oh.'],[.8,'penny','...Oh.']],
  win:['yuki','He looked for a long time. Then he made us look. Then he said, "There. That is all of us."'],lose:['penny','It set behind the hill. He said it was still up there. He said that part is always true.']}];
/* the open-road network: where each junction leads. Every road comes home. */
const ROADS=[['DT','EI','91',XY.DT91,XY.EI,'North','San Bernardino'],['DT','VB','91',XY.DT91,XY.VB91,'West','Beach Cities'],['VB','CO','91',XY.VB91,XY.CO,'West','Corona'],['CO','ML','15',XY.CO,XY.ML,'North','Ontario'],['ML','MK','60',XY.ML,XY.MK60,'East','Riverside'],['MK','EI','60',XY.MK60,XY.EI,'East','Moreno Valley'],['EI','BX','215',XY.EI,XY.BX,'South','Box Springs'],['BX','MF','215',XY.BX,XY.MF,'South','March Field'],['MF','VB','VB',XY.MF,XY.VB91,'West','Van Buren'],['EI','SB','215',XY.EI,XY.SB,'North','San Bernardino'],['SB','ON','10',XY.SB,XY.ON,'West','Ontario'],['ON','ML','15',XY.ON,XY.ML,'South','Corona'],['MK','DT','city',0,0,'','Market St']];
const FLIP={North:'South',South:'North',East:'West',West:'East'};
const PLACE={DT:'Downtown Riverside',EI:'the 60/91/215',VB:'Van Buren and the 91',CO:'Corona',ML:'Mira Loma',MK:'Market St and the 60',BX:'Box Springs',MF:'March Field',SB:'San Bernardino',ON:'Ontario'};
const REV={'91':{EI:'San Bernardino',DT:'Riverside',VB:'Riverside',CO:'Corona'},'60':{ML:'Los Angeles',MK:'Riverside'},'215':{EI:'Riverside',BX:'Riverside'},'10':{SB:'San Bernardino'},'15':{CO:'Corona',ON:'Ontario'},VB:{MF:'March Field'}};
const CHAT=[['penny','Left or right. I trust you. Mostly.'],['yuki','I have a braid. The sign says ponytail. I have made peace with it.'],['penny','I can taste the freeway.'],['yuki','Smell that? Somebody is watering a lemon tree.'],['penny','That truck is just oranges. All oranges. All the way down.'],['yuki','If we get lost, we follow Rubidoux. Everybody does.'],['penny','Scarf is holding. Hair is holding. We are holding.'],['yuki','This is my song. Every song is my song.']];
const BUMPS=[['penny','Hey! Hair!'],['yuki','Sorry! Sorry! Not sorry! Sorry!'],['penny','That was his fault. Spiritually.'],['yuki','We are fine! Everybody wave!'],['penny','Paint is a renewable resource.']];
const SPINS=[['yuki','Wheeeee! Oh no.'],['penny','I have hair in places I did not have hair.'],['yuki','Nobody is hurt. My dignity is hurt.']];
const RED=[['yuki','That was a red one.'],['penny','That was orange. Dark orange.']];
