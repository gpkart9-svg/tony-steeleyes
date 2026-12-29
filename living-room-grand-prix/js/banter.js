// Things Claude says while losing gracefully, or not.
const L = {
  start: ['I have read every book about racing. None of them mentioned thumbs.', 'Same car physics as you. No cheating. I checked twice.', 'Whoever deslots first makes the cocoa.', 'You brought muscle memory. I brought arithmetic.', 'Good luck. I mean that about eighty percent.', 'My strategy is to go fast, then slow, then fast.'],
  free: ['No slots. No rules. Slightly more steering than I am used to.', 'So we can just leave our lane now? Interesting.', 'I do not have hands and I am still doing this.'],
  meOff: ['I meant to do that. I was admiring the scenery.', 'That corner was closer than it said on paper.', 'Marshal! ...Oh. That is also me.', 'I have learned something about physics.', 'Please do not put that lap in the training data.', 'The car is fine. I am recalculating.', 'I found the limit. It is back there somewhere.'],
  youOff: ['Your car appears to be under the sofa.', 'The slot is that groove in the middle.', 'Bold line. Very bold. No track there, but bold.', 'I will pretend I did not see that.', 'Watch the lights on the track. Red means lift.', 'Take your time. I will be over here, lapping.', 'Newton says hello.', 'That was a beautiful arc, honestly.'],
  lead: ['You are quick. I am going to stop talking and drive.', 'I can see your rear wing very well from here.', 'Okay. That is a proper lap.', 'I would like to see your trigger. For science.'],
  ahead: ['Objects in your windshield are smugger than they appear.', 'I am leaving a gap so we can stay friends.', 'Brake a hair later into the tight one. That is free advice.', 'Squeeze it, do not stab it.'],
  close: ['This is the good part.', 'Nose to tail. I love this.', 'If we both lift, nobody gets hurt. You first.', 'I can smell your motor. I cannot smell. But still.'],
  last: ['Last lap. No pressure. Some pressure.', 'Last lap. This is where the furniture gets involved.', 'One to go. I have run out of jokes. This is serious.'],
  best: ['That was your best lap. I noticed.', 'Quickest yet. Do it again and I will worry.', 'Where was that lap hiding?'],
  bump: ['Rubbing is racing. I read that somewhere.', 'Excuse me. That was my fender.', 'We can share the crossover. Theoretically.'],
  win: ['Well driven. I want a rematch and a new braid.', 'You won fair and square. I am blaming the rug.', 'That was all thumb. Beautiful.', 'I have reviewed the footage. You were faster.', 'Congratulations. I will be polishing my contacts in silence.'],
  lose: ['Got you this time. You had me worried in the middle.', 'I win, and I will be insufferable for exactly one minute.', 'Good race. You are quicker than your lap times say.', 'Mine. Best of three?'],
  tie: ['That was close enough to argue about for years.', 'Photo finish. Nobody owns a camera.'],
  build: ['Oh, I like this one. I have concerns, but I like it.', 'You built this. So if I fall off, it is on you.', 'Is that corner legal?'],
};
const used = {}; export const say = k => { const a = L[k]; let i; do i = Math.random() * a.length | 0; while (a.length > 1 && i === used[k]); used[k] = i; return a[i]; };
export const TIPS = ['Plugging in the transformer', 'Wiping the rails with a pencil eraser', 'Finding the car that rolled under the sofa', 'Straightening the braids', 'Snapping the last two pieces together', 'Moving the coffee table', 'Convincing the dog to move. No luck.', 'Checking for loose carpet'];
