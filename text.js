// Every line anybody says in Curmudgeon, and all the flavour text.
// The game reads these as its defaults. The page at /script/ edits them; saved edits are loaded over the top.
// A list is one line per entry. Words in {curly brackets} are filled in by the game: leave them as they are.
const TXT = {
  // ----- what the children shout -----
  'shout.normal': ['Bludgeon that curmudgeon!', 'Get that old man!!', 'He smells like menthols!!!', 'My grandma hits harder than you!', 'Nice hat, grandpa!', 'Go back to the museum!', 'We\'re gonna get you!', 'Old geezer balls!', 'Get that granddad!', 'It\'s past your bedtime, geezer!!!', 'He\'s freaking ancient!', 'Is that Methuselah?', 'Ew, he\'s so gross!', 'I\'ve never seen anything like him!', 'Is he even allowed to be here?', 'I hope I never get that old!', 'Go back to your pyramid!', 'This guy\'s older than George Washington\'s dad!', 'This lady\'s 600 years old!', 'Ew, what is he wearing?'],
  'shout.feral': ['RAAAGH!', 'I feel RAAAAGE', 'Bite his ankles!', 'I have not eaten since recess!', 'He looks slow!', 'Mine! The hat is mine!'],
  'shout.horned': ['I will taste his elder blood.', 'Old bones break brittle.', 'We were never children.', 'Your pension is ours.', 'The park remembers you, old man.', 'Sit down. Forever.', 'We know about the ducks.'],
  'shout.rich': ['My daddy owns this park!', 'Do you know who my dad is?', 'You will hear from our lawyers!', 'That coat is polyester!', 'I have a trust fund and a grudge!'],
  'shout.toddler': ['UP! UP!', 'MINE!', 'No nap!', 'Again!', 'Why?'],
  'shout.flying': ['I can see your bald spot!', 'From above you look even older!', 'CAW.', 'The sky hates you too!'],

  // ----- what the old people say -----
  'banter': ['"Let\'s just go to an IHOP."', '"Does anybody know a good pharmacist?"', '"Ow. My hip."', '"It was never this loud in my day."', '"I had a hat like that. It was stolen. By a child."', '"Is it Tuesday? It feels like a Tuesday."', '"Somebody should write to the council."', '"I left the kettle on. I am almost sure."', '"Slow down. Some of us have knees."', '"In my day a park was for sitting."', '"Who\'s raising these kids?"', '"My son never calls me anymore."'],
  'banter.low': ['"I cannot do this much longer."', '"Ow. My other hip."', '"That is it. I am writing a letter."', '"Is there an IHOP near here? I am serious now."', '"I should have stayed in."'],
  'mutter': ['A hot dog was a nickel. A nickel.', '"Eight dollars," he says, to the pond.', 'He remembers when insoles came with the shoes.', 'In his day a dollar bought the whole cart.', 'He counts it twice. It is still not enough for anything.', 'His first house cost less than this, he is fairly sure.'],
  'memory': ['The pond was bigger then. Or he was smaller.', 'His father taught him to skip stones here. Four skips was the record. It still is.', 'He met Margaret by this bench. She was feeding ducks he had been told not to feed.', 'They brought the boy here on Sundays. The boy liked the swings. He liked the quiet.', 'The boy moved to Vancouver. He calls on birthdays, mostly.', 'Margaret chose this bench at the end. She said it got the morning sun.', 'He comes for the sun. That is all. He has told everyone that is all.', 'Nothing comes to mind. He sits anyway.'],
  'part.alone': ['He has had enough. He goes home.', 'That will do. There is soup at home.', 'He has a letter to write to the council.'],
  'part.gang': ['"We are off to another park," they say, more or less together.', '"Bridge starts at four," they agree, and leave.', '"Back to the home. It is soup night."', '"This park has gone downhill," they say, as one, and go.', '"The garden centre has a café," says one of them. That settles it.'],
  'rest': '"It is time to rest now," he tells {name}. {name} goes home, slowly, which is the only speed available.',
  'join': '{name} falls in behind him, with the {gear}.',
  'full': 'Five is already a lot of opinions for one walk. Somebody would have to go home.',
  'full.keep': 'nobody; walk on',

  // ----- the run getting stranger -----
  'stage.1': 'The children are not as he remembers children.',
  'stage.2': 'He is fairly sure that one has horns.',
  'stage.3': 'Something is flying. Children did not use to fly.',
  'level': 'Bonking has taught them something. Whose gear gets the benefit?',
  'level.max': 'A sit down',
  'level.max.does': 'nothing left to improve; a little patience back',
  'grudge': 'He adds one to the list. Grudges: {n}.',
  'yoyo': 'He confiscates a yo-yo. He has {n}.',

  // ----- the hot dog boy -----
  'vendor.hello': '"Duuude," says the hot dog boy, eventually. "Dogs are, like, eight bucks now. Inflation or whatever."',
  'vendor.customer': 'He has bought something, so he is a customer now, and customers do not swat.',
  'vendor.swat': '${n} falls out. "Get him," says the hot dog boy, from the ground.',
  'shop.dog': 'Hot dog: restores patience',
  'shop.ferrule': 'Rubber ferrule: everyone attacks faster',
  'shop.insoles': 'Orthopaedic insoles: everyone walks faster',
  'shop.magnet': 'Horseshoe magnet: pulls coins from far off',
  'shop.rub': 'Vapour rub: a menthol cloud no child will come near, for a while',
  'shop.candy': 'Bag of sweets: thrown ahead; they all pile onto it',
  'shop.cake': 'Fruitcake: nobody has ever eaten one. Thrown ahead, it lands hard',
  'item.rub': 'rub',
  'item.candy': 'sweets',
  'item.cake': 'cake',
  'litter': ['"No littering!"', '"Pick that up!"', '"There is a bin. It is right there."', '"Wrappers. Everywhere. This is why."'],
  'tooth': 'A baby tooth. It was coming out anyway. He pockets it without a single question',

  // ----- the goths -----
  'goth.intro': "A teenager in black is failing to enjoy the park. \"We hate them too,\" she says, to nobody. \"Bring us their baby teeth. Ten. And bring something that is already as good as you can make it. We make it worse.\"",
  'tent.text': "There are tents. The tents are black. So is the bunting. \"Teeth,\" says a voice. \"Ten. For one of you. Not all of you.\"",
  'tent.ask': "They have {n} baby teeth. The goths will only touch gear that is already at its best.",
  'tent.none': "The tents again. They have done what they can for this lot, and say so, without moving.",
  'tent.wait': 'nobody; walk on',

  // ----- the old people: who they are, what they carry, how it improves, and what the goths do to it -----
  'g.him.name': 'the man with the umbrella',
  'g.him.meet': 'A man with an umbrella is looking at the pond as though it owes him money. He nods. That is the whole conversation.',
  'g.him.gear': 'umbrella',
  'g.him.does': 'A swat in front. It bats away anything thrown at him.',
  'g.him.up': ["Sprung ribs: a wider swat", "Backhand: he swats behind him as well", "It opens: the umbrella pops open mid-swat and scoops them up"],
  'g.him.mod': "taser umbrella",
  'g.him.modtext': "She tapes something to the tip of the umbrella. \"Do not lick it.\" Every swat now carries on through the children standing nearest.",

  'g.gerald.name': 'Gerald',
  'g.gerald.meet': 'Gerald has been standing here since Tuesday. "I hook them," he says, "and send them over my shoulder. I have stopped caring where they land."',
  'g.gerald.gear': 'cane',
  'g.gerald.does': 'Hooks one child and throws them over his shoulder, through whoever is behind.',
  'g.gerald.up': ["Longer cane: hooks from further off", "Second helping: hooks two at a time", "Brass handle: hooks three, and throws them harder"],
  'g.gerald.mod': "wallet chain",
  'g.gerald.modtext': "A wallet chain is fixed to the cane. \"It is from my good trousers,\" says the goth, and looks away. Gerald now hooks from a very long way off.",

  'g.mabel.name': 'Mabel',
  'g.mabel.meet': 'Mabel does not look up. "Hip is finished. The frame is not. I bring it down hard. They never expect the floor."',
  'g.mabel.gear': 'walking frame',
  'g.mabel.does': 'Comes down hard, all the way round her. Slow.',
  'g.mabel.up': ["Tennis balls on the feet: a bigger slam", "Lighter alloy: slams more often", "Both hips: bigger again, and harder"],
  'g.mabel.mod': "studs and an amp",
  'g.mabel.modtext': "The frame comes back with studs on it and a small amplifier in the basket. Mabel says it is too loud. Mabel is smiling. Every slam is much bigger.",

  'g.walter.name': 'Walter',
  'g.walter.meet': 'Walter was asked to leave the bowls club over this. "Aim low," he says. "Everything is low."',
  'g.walter.gear': 'lawn bowl',
  'g.walter.does': 'Rolls in a straight line through everybody.',
  'g.walter.up': ["Heavier wood: a bigger bowl", "Bias: a second bowl, slightly left", "Club champion, 1987: bowls much more often"],
  'g.walter.mod': "eight balls",
  'g.walter.modtext': "They have painted his bowls black with a small white eight. Walter does not play pool. He now bowls three at a time.",

  'g.agnes.name': 'Agnes',
  'g.agnes.meet': 'Agnes is wearing one slipper. "The other one comes back," she says. "They always come back."',
  'g.agnes.gear': 'slipper',
  'g.agnes.does': 'Flies out a long way and comes back. For the ones who stand off and throw things.',
  'g.agnes.up': ["Good wrist: flies further", "The other slipper: throws two", "Thrown in anger: quicker"],
  'g.agnes.mod': "platform boots",
  'g.agnes.modtext': "They give her platform boots with eleven buckles each. They still come back. Nothing they meet gets up.",

  'g.norman.name': 'Norman',
  'g.norman.meet': 'Norman taught geography for forty-one years and has not finished. "If I may," he says. He may not. He does anyway.',
  'g.norman.gear': 'lecture',
  'g.norman.does': 'Talks at everyone in front of him until they stop moving. Told twice, they give up and lie down.',
  'g.norman.up': ["Louder: carries further", "Digressions: wider", "And another thing: longer, and more often"],
  'g.norman.mod': "megaphone",
  'g.norman.modtext': "Somebody hands Norman a megaphone covered in stickers. This is the worst thing that has ever happened to the park. He can now be heard in every direction.",

  'g.stan.name': 'Stan',
  'g.stan.meet': 'Stan has fished this pond for thirty years and caught nothing, because there is nothing in it. "Children, though," he says. "Children bite."',
  'g.stan.gear': 'fishing rod',
  'g.stan.does': 'Hooks one a long way off and reels them in, through everyone on the way.',
  'g.stan.up': ["Longer line: casts further", "Quicker reel: casts more often", "Reinforced rod: he gives the child a shake on arrival"],
  'g.stan.mod': "fishnet",
  'g.stan.modtext': "They tie fishnet to the line. \"It was a stocking,\" says one of them. Nobody asks whose. Stan now lands three at a time.",

  'g.clive.name': 'Clive',
  'g.clive.meet': 'Clive is banned from four courses. "Never the green," he says. "I aim for the heads. It bounces better."',
  'g.clive.gear': 'golf club',
  'g.clive.does': 'One ball, three heads.',
  'g.clive.up': ["Rubberised ball: five heads", "Follow-through: tees off more often", "All rubber: seven heads"],
  'g.clive.mod': "studded ball",
  'g.clive.modtext': "The ball comes back black, with studs. Clive addresses it for some time. It is not a legal ball. It does not stop at seven.",

  'g.doris.name': 'Doris',
  'g.doris.meet': 'Doris is knitting something with too many arms. "It is for all of them," she says, and nods at the children.',
  'g.doris.gear': 'wool',
  'g.doris.does': 'Throws a ball of wool. It flattens the first child and tangles the rest.',
  'g.doris.up': ["Chunky wool: a bigger tangle", "Double knit: holds them longer", "Quick hands: more often"],
  'g.doris.mod': "black wool",
  'g.doris.modtext': "They give her black wool. It is wiry and smells of bonfires. \"Lovely,\" says Doris, and means it. Whoever is in the middle of it does not get up.",

  'g.edith.name': 'Edith',
  'g.edith.meet': 'Edith feeds the pigeons bread she has aged herself. "I hit one of them with the loaf," she says. "The birds do the rest."',
  'g.edith.gear': 'stale loaf',
  'g.edith.does': 'One stunned child, then pigeons.',
  'g.edith.up': ["More pigeons: a wider flock", "Seeded: the flock stays longer", "Day-old baguette: more often"],
  'g.edith.mod': "ravens",
  'g.edith.modtext': "The goths know some ravens. Introductions are made. The ravens are bigger than pigeons, and quicker, and hold grudges.",

  'g.reg.name': 'Reg',
  'g.reg.meet': 'Reg has a bulldog called Clement. Clement has opinions. "He goes where he likes," says Reg. "I just hold the lead."',
  'g.reg.gear': 'bulldog',
  'g.reg.does': 'Clement goes out, bites whoever is nearest, and comes back.',
  'g.reg.up': ["Longer lead: Clement goes further", "Skipped breakfast: bites faster", "Second wind: stays out longer"],
  'g.reg.mod': "spiked collar",
  'g.reg.modtext': "Clement is fitted with a spiked collar. He looks at himself in the pond for a long time. He goes out more often now, and stays out.",

  // ----- cards and screens -----
  'title.sub': 'some old people, a park, some children',
  'pause': 'They stop for a moment.',
  'stand.sub': 'He keeps score. He has always kept score.',
  'over.keeps': 'What he keeps, he keeps for next time.',
  'serene': 'The park, as it turns out, is full of perfectly ordinary children.',
  'coat': ['plain coats', 'tweed', 'pinstripe', 'tartan'],
  'sign.old': 'somebody old',
  'sign.goth': 'a teenager',
  'sign.tents': 'tents',
  'sign.vendor': 'hot dogs',
  'sign.bench': 'bench',
  'sign.pond': 'pond',
  'sign.n': 'bandstand',
  'sign.s': 'gates',
  'sign.e': 'playground',
  'sign.w': 'woods'
};
// headings for the script page
const TXT_GROUPS = [
  ['shout', 'What the children shout'], ['banter', 'What the old people say while walking'], ['mutter', 'At the hot dog cart, to himself'], ['memory', 'Benches (in order)'], ['part', 'Going home'],
  ['rest', 'Sending someone home'], ['join', 'Someone joins'], ['full', 'Gang is full'], ['stage', 'The children get worse'], ['level', 'Levelling up'],
  ['grudge', 'Grudges and yo-yos'], ['yoyo', 'Grudges and yo-yos'], ['vendor', 'The hot dog boy'], ['shop', 'The hot dog cart'], ['item', 'The hot dog cart'], ['litter', 'After the sweets'], ['tooth', 'Baby teeth'], ['goth', 'The goths'], ['tent', 'The goths'],
  ['g', 'The old people'], ['title', 'Screens'], ['pause', 'Screens'], ['stand', 'Screens'], ['over', 'Screens'], ['serene', 'Screens'], ['coat', 'Screens'], ['sign', 'Signposts']
];
if (typeof module !== 'undefined') module.exports = { TXT, TXT_GROUPS };
