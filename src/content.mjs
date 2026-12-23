// Everything a new client would change lives here: names, words, prices, projects.
export const FIRM = { name: 'Latch & Lintel', trade: 'Design and build', area: 'north Jersey', phone: '(973) 555-0142', email: 'hello@latchandlintel.example', towns: ['Montclair', 'Glen Ridge', 'Maplewood', 'South Orange', 'Ridgewood', 'Bloomfield', 'Verona', 'Summit'] };
export const SITE = 'https://keres-support.github.io/latch-and-lintel-site/';
export const NOTE = 'Latch & Lintel is a made-up company. Its homes, prices and pictures are samples.';
export const NAV = [['projects/', 'Projects'], ['how-we-work/', 'How we work'], ['studio/', 'Studio']];

const usd = n => '$' + n.toLocaleString('en-US');
export const PROJECTS = [
  { slug: 'blue-kitchen', name: 'The blue kitchen', town: 'Montclair', kind: 'Kitchen', image: 'kitchen', alt: 'Kitchen with deep blue cabinets, a soapstone island and black-framed doors to the garden', size: 260, said: 11, took: 11, agreed: 118400, paid: 118400, before: 'before',
    line: 'A dark room at the back of the house that now opens onto the garden.',
    story: ['The old kitchen had a dropped ceiling, one small window and a solid wall where you would want a view of the maple tree.', 'We took the ceiling back up to the joists, put a steel beam in the back wall and hung four glass doors under it. The cabinets were made in our shop, so they fit a room that is an inch and a half out of square.'],
    asked: 'Could we cook in the dining room while you work?', answer: 'Yes. We set up a sink, a two-ring stove and the old fridge in there on day one.' },
  { slug: 'attic-for-two', name: 'An attic for two teenagers', town: 'Maplewood', kind: 'Attic', image: 'attic', alt: 'Attic bedroom with two beds in the eaves and a long desk under a wide dormer window', size: 520, said: 13, took: 13, agreed: 131000, paid: 131000,
    line: 'Two beds, one long desk and a dormer wide enough for both of them.',
    story: ['Two brothers were sharing the smallest bedroom, under an attic full of boxes.', 'One wide dormer gave the room its height and its light. The beds sit in the low part of the roof, where nobody needs to stand up, and the drawers go back into the space behind the walls.'],
    asked: 'Will it be too hot in August?', answer: 'No. Seven inches of insulation went in between the rafters, and the attic has its own thermostat.' },
  { slug: 'dining-room-for-twelve', name: 'A dining room for twelve', town: 'Ridgewood', kind: 'Addition', image: 'addition', alt: 'Glazed cedar dining room added to the back of a red brick house', size: 340, said: 20, took: 21, agreed: 164500, paid: 163200,
    line: 'A cedar and glass room on the back of a 1920s brick house.',
    story: ['The family wanted one table that everybody could fit around, and the house did not have a room for it.', 'The new room stands on its own foundation and touches the old brick at a narrow gap, so neither one pulls on the other. It ran a week late because the zinc roof edge arrived bent.'],
    asked: 'Who paid for the late week?', answer: 'We did. We took $1,300 off the last bill, which is what a week of our delay costs you in the contract.' },
  { slug: 'green-bathroom', name: 'The green bathroom', town: 'Glen Ridge', kind: 'Bathroom', image: 'bath', alt: 'Bathroom with green tiles, a cast-iron tub under a sash window and brass taps', size: 90, said: 7, took: 7, agreed: 62800, paid: 64100,
    line: 'One bathroom for five people, with nowhere for water to hide.',
    story: ['The floor under the old tub had been wet for years. We rebuilt it before anything pretty went in.', 'The tiles stop at shoulder height and the plaster above them is lime, which dries out by itself. The sinks are far enough apart for two people to brush their teeth without a fight.'],
    asked: 'Why did the price go up?', answer: 'They added a heated floor in week three. We priced it at $1,300, they signed it, and then we did it. Nothing changes without that signature.' },
].map(p => ({ ...p, agreedText: usd(p.agreed), paidText: usd(p.paid) }));

/** One kitchen job, week by week. */
export const WEEKS = [
  { name: 'Take out', from: 1, to: 1, text: 'We seal the kitchen off from the rest of the house and haul the old one away. You get a sink and a stove in the dining room the same day.' },
  { name: 'Framing, pipes and wires', from: 2, to: 3, text: 'The loud part. Walls move, and the plumbing and electrics go in behind them. We stop at 4:30 so homework can happen.' },
  { name: 'Town inspection', from: 4, to: 4, text: 'The inspector looks at everything before it gets covered up. We book the visit and we are there for it.' },
  { name: 'Walls, doors and floor', from: 4, to: 6, text: 'The room starts to look like the drawings. This is a good week to bring your mother over.' },
  { name: 'Cabinets', from: 7, to: 8, text: 'They come from our own shop, already painted. Hanging them takes four days, and scribing them to your walls takes three more.' },
  { name: 'Stone and tile', from: 8, to: 9, text: 'The stone can only be measured once the cabinets are in, and then it takes a week to cut. We say so now so that it isn’t a surprise.' },
  { name: 'Paint and lights', from: 10, to: 10, text: 'Second coat, switches, taps and door handles. The dust sheets come up on Friday.' },
  { name: 'Your list', from: 11, to: 11, text: 'You walk around with a roll of blue tape and mark anything you don’t like. We fix it all before you pay the last ten percent.' },
];
export const STEPS = [
  ['We come and look', 'One visit, about an hour, no charge. The person who comes is the person who will run your job.'],
  ['You get drawings and a range', 'Two weeks later you have a floor plan, a few pictures and a price range you can say no to.'],
  ['We fix the price', 'We open up a wall or two, price every part of it, and give you one number and one finish date. Both go in the contract.'],
  ['We build it', 'The same lead is there every day. On Fridays you get a photo, what was done and what happens next week.'],
  ['You make your list', 'You mark what isn’t right with blue tape. The last ten percent is due when the tape is gone.'],
  ['We come back in a year', 'Wood moves in its first winter. We come back to ease the doors and fill the hairlines, and you don’t pay for it.'],
];
export const QUESTIONS = [
  ['What if you find something bad behind a wall?', 'We look before we fix the price, so it is rare. If it happens, we stop, show you, and give you a price in writing. You decide before we go on.'],
  ['Do we have to move out?', 'For a kitchen, bathroom or attic, no. For a whole house, plan on it for about half of the job.'],
  ['Who gets the permits?', 'We do. The fees are in your price.'],
  ['When do we pay?', 'Ten percent to hold your start date, then thirty, thirty and twenty as the work reaches each stage in your contract. The last ten is due when your list is done.'],
  ['How far ahead are you booked?', 'Usually three to four months. You can have the drawings done while you wait.'],
];
/** Price per square foot at three levels of finish, and how long it takes. */
export const PRICES = {
  kitchen: { name: 'Kitchen', min: 100, max: 420, start: 220, rate: [330, 440, 610], weeks: s => 7 + s / 62 },
  bathroom: { name: 'Bathroom', min: 35, max: 150, start: 75, rate: [520, 690, 960], weeks: s => 4.5 + s / 36 },
  addition: { name: 'Addition', min: 140, max: 900, start: 340, rate: [370, 470, 620], weeks: s => 14 + s / 58 },
  attic: { name: 'Attic', min: 200, max: 900, start: 480, rate: [190, 250, 340], weeks: s => 7.5 + s / 92 },
  house: { name: 'Whole house', min: 1200, max: 4200, start: 2200, rate: [170, 240, 330], weeks: s => 20 + s / 130 },
};
