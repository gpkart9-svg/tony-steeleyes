// Every word in the game lives here.
export const POEM = {
  title: 'In Flanders Fields', by: 'John McCrae, 1915',
  stanzas: [
    ['In Flanders fields the poppies blow', 'Between the crosses, row on row,', 'That mark our place; and in the sky', 'The larks, still bravely singing, fly', 'Scarce heard amid the guns below.'],
    ['We are the Dead. Short days ago', 'We lived, felt dawn, saw sunset glow,', 'Loved and were loved, and now we lie', 'In Flanders fields.'],
    ['Take up our quarrel with the foe:', 'To you from failing hands we throw', 'The torch; be yours to hold it high.', 'If ye break faith with us who die', 'We shall not sleep, though poppies grow', 'In Flanders fields.'],
  ],
};

export const SIDES = {
  ant: {
    key: 'ant', army: 'British', kind: 'Ants', unit: '9th Hill, Flanders Colony',
    blurb: 'Worker ants are all sisters. The whole battalion has the same mother.',
    names: ['Sorrel', 'Nettle', 'Bryony', 'Clover', 'Yarrow', 'Teasel', 'Campion', 'Vetch', 'Bramble', 'Burdock', 'Madder', 'Fennel', 'Betony', 'Mallow', 'Sedge', 'Woodruff', 'Comfrey', 'Dock', 'Rue', 'Tormentil', 'Eyebright', 'Speedwell', 'Bracken', 'Hyssop', 'Lovage', 'Marjoram', 'Pimpernel', 'Ragwort', 'Saffron', 'Thistle', 'Violet', 'Willow', 'Aster', 'Briony', 'Celandine', 'Damson', 'Elder', 'Furze', 'Gorse', 'Hazel'],
    rank: 'Pte.', writer: 'Cpl. Tansy',
    rifle: 'Lee-Enfield', mg: 'Lewis gun', bomb: 'Mills bomb',
  },
  wig: {
    key: 'wig', army: 'German', kind: 'Earwigs', unit: 'Stone 9, Flanders Reserve',
    blurb: 'An earwig mother guards her eggs all winter. These ones were called away.',
    names: ['Jakob', 'Lotte', 'Anton', 'Grete', 'Emil', 'Hanne', 'Otto', 'Ilse', 'Konrad', 'Klara', 'Willi', 'Elsbeth', 'Karl', 'Frieda', 'Paul', 'Trude', 'Ernst', 'Anna', 'Heinrich', 'Liesl', 'Gustav', 'Johanna', 'Fritz', 'Minna', 'August', 'Rosa', 'Hugo', 'Berta', 'Oskar', 'Dora', 'Rudi', 'Helene', 'Franz', 'Magda', 'Ludwig', 'Paula', 'Georg', 'Erna', 'Theo', 'Agnes'],
    rank: 'Musk.', writer: 'Gefr. Marthe',
    rifle: 'Gewehr 98', mg: 'MG 08/15', bomb: 'Stick grenade',
  },
};

// type: hold | run | bearer | hole | spring
export const CHAPTERS = {
  ant: [
    { id: 'ant1', type: 'hold', date: '31 July 1917', title: 'The Poppies', first: 'Nettle',
      letter: ['Dear Mother.', 'They have given us tin hats. You would laugh.', 'The poppies are out, every one of them, and when the sun comes through it is like living inside a lamp.', 'The giants have started again. I do not think it is about us. Our hill was only underneath.', 'We are to hold this ditch until we are told to stop.', 'Do not wait supper.', 'Your Tansy.'],
      order: 'Hold the ditch until relief comes.',
      end: ['Relief came at noon.', 'There were meant to be forty.', 'There were six.'] },
    { id: 'ant2', type: 'run', date: '16 August 1917', title: 'The Runner', first: 'Sorrel',
      letter: ['Dear Mother.', 'The spiders used to run our telephone. One thread, the whole way to the forward post.', 'A shell took it on Tuesday, and took the spiders.', 'So now the words go over by hand. It is eleven paces for a giant. It will take one of us all night.', 'We drew grass for it. Sorrel drew short.', 'She asked me to say she was not frightened, so I am saying it.'],
      order: 'Carry the message across. When a flare is up, keep still.',
      cargo: 'message',
      end: ['The message was opened at the forward post at ten past four.', 'It said: hold on.', 'Nobody is coming.'] },
    { id: 'ant3', type: 'hold', gas: true, date: '20 September 1917', title: 'The Slug', first: 'Teasel',
      letter: ['Dear Mother.', 'We have a slug now. His name is Gerald, and he is on the strength as a private.', 'When the gas is coming he shuts himself up tight, long before we can smell it. Then we have about as long as it takes to say your name.', 'Betony did not get hers on.', 'It is a pretty colour, Mother. Nobody tells you that.', 'It comes along the ground at just our height. The giants can stand up out of it.'],
      order: 'Hold the ditch. Watch Gerald. When he closes, mask on.',
      end: ['The wind went round at three.', 'Gerald opened one eye.', 'We counted. Then we counted again.'] },
    { id: 'ant4', type: 'bearer', date: '9 October 1917', title: 'The Rain', first: 'Clover',
      letter: ['Dear Mother.', 'It has rained since the fourth. There is no ground any more, only places that have not drowned yet.', 'A shell hole is a lake to us, and they are filling.', 'You can hear them calling from the edges.', 'Some of them call in our language and some do not, and in the dark it turns out to be the same word.'],
      order: 'Bring in the wounded before the water does.' },
    { id: 'ant5', type: 'hole', date: '6 November 1917', title: 'The Shell Hole', first: 'Tansy',
      letter: ['Dear Mother.', 'This one I am not writing down. I am saying it, because my hands are too cold.', 'I went out for Clover, and I fell in a hole. The sides are mud, and I cannot get out until there is light to see by.', 'There is somebody else in here.', 'I can hear her breathing.', 'She has stopped, to listen to me.'],
      order: 'Last until morning.',
      shot: ['It was very quiet after that.', 'I had not noticed her breathing until it stopped.'],
      shared: ['At first light I climbed out on my side, and she climbed out on hers.', 'We did not look back.', 'I looked back.'],
      waited: ['We sat there until it was light, and neither of us did anything at all.', 'It is the best thing I have done in this war.'] },
  ],
  wig: [
    { id: 'wig1', type: 'hold', barrage: true, date: '31 July 1917', title: 'Drumfire', first: 'Lotte',
      letter: ['My little ones.', 'You are still eggs, so I will say this plainly, and you can forget it.', 'The giants have been hitting the ground for two weeks.', 'Every morning I turn you over, in my mind, the way I did under the stone. So that you grow evenly.', 'Your mother wears a steel hat now, and lives beside a tobacco tin.', 'When the drumming stops, the others will come through the flowers.', 'I am told that is the easy part.'],
      order: 'Live through the shelling. Then hold the ditch.',
      end: ['When it was over there was one flower left in front of us.', 'Nobody would look at it.'] },
    { id: 'wig2', type: 'run', date: '16 August 1917', title: 'Clean Water', first: 'Jakob',
      letter: ['My little ones.', 'It is strange to be thirsty in a country made of water. But this water has been lying with the dead.', 'There is one clean drop left here. The forward post has sent nothing back since Tuesday, and somebody must carry it out to them.', 'Jakob says he will go, because he is the quickest.', 'Jakob is not the quickest.', 'He is only the kindest.'],
      order: 'Carry the water across. When a flare is up, keep still.',
      cargo: 'water',
      end: ['The forward post had been empty since Tuesday.', 'The runner left the water anyway, where they would see it.'] },
    { id: 'wig3', type: 'hold', gas: true, date: '20 September 1917', title: 'The Wind', first: 'Hanne',
      letter: ['My little ones.', 'This evening our side sent the gas over. We watched it go away from us through the stalks, yellow as pollen, and someone cheered.', 'I did not. I thought, that wind is only visiting.', 'If you ever smell cut hay, out here, do not breathe it in because you are homesick.'],
      order: 'Hold the ditch. When the slug closes, mask on.',
      end: ['It came home at eleven.', 'It had not been anywhere.', 'It had only turned round.'] },
    { id: 'wig4', type: 'bearer', date: '9 October 1917', title: 'The Leaf', first: 'Anton',
      letter: ['My little ones.', 'An earwig can live in the rain. That is what we are for. The cracks, the wet, the dark. But not this.', 'The holes are filling. Ours are in them, and theirs too.', 'Anton said, leave theirs.', 'I said, Anton. Somebody over there is saying, leave theirs.', 'He picked up the other end of the leaf.'],
      order: 'Bring in the wounded before the water does.' },
    { id: 'wig5', type: 'hole', date: '6 November 1917', title: 'The Shell Hole', first: 'Marthe',
      letter: ['My little ones.', 'You will have hatched by now. Somebody else will have turned you over.', 'I came out for Anton, and the edge went, and now I am at the bottom of a hole with the water coming up.', 'There is one of them in here with me. I can see the rim of her hat.', 'She is saying something, quietly, over and over.', 'I think it is a letter.'],
      order: 'Last until morning.',
      shot: ['It was very quiet after that.', 'I never found out who the letter was for.'],
      shared: ['At first light we climbed out, she on her side and I on mine.', 'I did not look back.', 'I would like you to know that she did.'],
      waited: ['We sat there until it was light, and neither of us did anything at all.', 'I would like you to be from people like that.'] },
  ],
};

export const SPRING = {
  id: 'spring', type: 'spring', date: 'The spring after', title: 'Red',
  letter: ['A poppy seed can lie in the dark for a lifetime.', 'It will not grow in quiet ground. The earth has to be broken open first.', 'That spring, all of it came up red.'],
  order: 'There is nothing to hold.',
};

export const FREE = {
  night: { id: 'night', type: 'hold', endless: true, gas: true, date: 'October 1917', title: 'The Long Night', order: 'Nobody is coming. See how long you last.' },
  crossing: { id: 'crossing', type: 'run', endless: true, date: 'October 1917', title: 'The Crossing', order: 'Post to post, for as long as you can.' },
};
