// Everything on the site that changes week to week lives here.
// Edit, then run:  node source/build.mjs

export const business = {
  name: 'Fallside Brewing',
  phone: '(518) 203-6392', tel: '+15182036392',
  email: 'info@fallsidebrewing.com',
  street: '151 Saratoga St', city: 'Cohoes', state: 'NY', zip: '12047',
  facebook: 'https://www.facebook.com/Fallsidecohoes',
  giftCards: 'https://309n64852273072.s4shops.com/giftcard.html',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=Fallside+Brewing%2C+151+Saratoga+St%2C+Cohoes%2C+NY+12047',
};

// Index 0 is Sunday. null means closed. [opens, closes] in 24-hour time.
export const hours = [
  ['12:00', '18:00'], null, ['17:00', '20:00'], ['17:00', '21:00'],
  ['16:00', '22:00'], ['16:00', '23:00'], ['12:00', '23:00'],
];

export const taps = [
  { name: 'Blonde', price: 6, style: 'Blonde ale', abv: '5.1' },
  { name: 'Greenbriar', price: 6, style: 'Red ale', abv: '4.5' },
  { name: 'Taylor', price: 6, style: 'Chocolate coffee stout', abv: '5.1' },
  { name: 'Fusion Theory Cranberry Grape', price: 8, style: 'Sour ale', abv: '5.2' },
  { name: 'Christmas in Cohoes V2', price: 7, style: 'American pale ale', abv: '5.5', note: 'Fundraiser collaboration with Smith’s and Signal 30, Cheers for Children' },
  { name: 'Ghost Orchard', price: 7, style: 'Pale ale', abv: '5.1', note: 'Citra, Nectaron' },
  { name: 'Echoes in Eternity', price: 8, style: 'IPA', abv: '6.4', note: 'Citra, Nelson, Hallertau Blanc' },
  { name: 'Claimed by Ghosts', price: 8, style: 'Double IPA', abv: '8.5', note: 'Citra, Nectaron' },
  { name: 'Broken Promise Ring', price: 8, style: 'Double IPA', abv: '8.5', note: 'Citra, Nelson, El Dorado, Motueka' },
  { name: 'Tragic Vision', price: 8, style: 'Double IPA', abv: '8.3', note: 'Citra, Rakau, Nelson, NZ Cascade' },
  { name: 'Midnight on Fire', price: 8, style: 'Triple IPA', abv: '10.0', note: 'Nelson, Riwaka, Southern Cross' },
];

export const cans = [
  { name: 'Tragic Vision', img: 'tragic-vision', style: 'Double IPA', abv: '8.3', hops: 'Citra, Rakau, Nelson, NZ Cascade', available: true, isNew: true },
  { name: 'Midnight on Fire', img: 'midnight-on-fire', style: 'Triple IPA', abv: '10.0', hops: 'Riwaka, Nelson, Southern Cross', available: false },
  { name: 'Claimed by Ghosts', img: 'claimed-by-ghosts', style: 'Double IPA', abv: '8.5', hops: 'Citra, Nectaron', available: false },
  { name: 'Echoes in Eternity', img: 'echoes-in-eternity', style: 'IPA', abv: '6.4', hops: 'Citra, Nelson, Hallertau Blanc', available: false },
];

const chicken = ['Add grilled chicken +$5', 'Add crispy chicken +$7'];
export const food = [
  { title: 'Appetizers', photos: [['empanadas', 'Empanadas'], ['spindle-spuds', 'Spindle Spuds'], ['fried-mozz', 'Fried Mozz'], ['pickles', 'Beer Battered Pickles']], items: [
    { name: 'Basket of Fries', price: 7, tags: ['Vegan', 'Gluten-friendly'], desc: 'Hand cut fries, soaked, blanched and finished upon your request', extras: ['Loaded with cheese and bacon +$10', 'Add vegan cheese +$3'] },
    { name: 'Beer Battered Pickles', price: 13, desc: 'House made beer battered pickle chips, Cajun remoulade, bacon pimento cheese' },
    { name: 'Chicken Strips', price: 16, desc: 'House brined for 24 hours, served with fries and your choice of sauce' },
    { name: 'Empanadas', price: 16, desc: 'Rojo braised chicken, potato and cheese blend over house salsa, chili lime creme, verde sauce, feta' },
    { name: 'Fried Mozz', price: 15, desc: 'House made mozzarella, hand breaded in our signature seasoning blend, with marinara or melba' },
    { name: 'Spindle Spuds', price: 15, desc: 'Crispy fingerling potatoes, house cheese sauce, Michigan sauce, sour cream, lardon, chives' },
  ] },
  { title: 'Salads', dark: true, photos: [['wedge-salad', 'Wedge Salad'], ['house-salad', 'House Salad']], items: [
    { name: 'House Salad', price: 12, tags: ['Vegan', 'Gluten-friendly'], desc: 'Arugula, cucumber, tomato, onion, crispy garlic, apple cider vinaigrette', extras: chicken },
    { name: 'Strawberry Goat Cheese Salad', price: 17, desc: 'Fresh strawberry, arugula, candied walnuts, goat cheese, dried cherry, hot honey vinaigrette', extras: chicken },
    { name: 'Wedge Salad', price: 16, desc: 'Iceberg lettuce, blue cheese dressing, pickled red onion, garlic parm crunch', extras: chicken },
  ] },
  { title: 'Handhelds', dark: true, photos: [['smash-classic', 'Smash Classic'], ['down-rodeo', 'Down Rodeo'], ['forester', 'The Forester'], ['southern-chicken', 'Southern Chicken'], ['falafel-burger', 'Falafel Burger'], ['grilled-chicken-sandwich', 'Grilled Chicken']], items: [
    { name: 'Smash Classic', price: 16, desc: 'Two locally sourced smash patties, pickles, American cheese, lettuce, tomato, onion, Fallside sauce', extras: ['Oklahoma style +$0.50'] },
    { name: 'Down Rodeo', price: 18, desc: 'Two locally sourced smash patties, cowboy candy, smoked cheddar, bacon jam, crispy onion, house made BBQ sauce', extras: ['Oklahoma style +$0.50'] },
    { name: 'The Forester', price: 18, desc: 'Two locally sourced smash patties, caramelized onions, Swiss cheese, sautéed mushrooms, truffle aioli, fried shallots' },
    { name: 'Falafel Burger', price: 16, tags: ['Vegan'], desc: 'House made falafel patty, tossed arugula, tomato chutney, tzatziki, red onion' },
    { name: 'Southern Chicken Sandwich', price: 16, desc: 'Crispy seasoned thigh, cowboy candy, slaw, Fallside sauce' },
    { name: 'Grilled Chicken Sandwich', price: 16, desc: 'Seasoned breast, arugula, feta, tomato chutney' },
    { name: 'Popper Grilled Cheese', price: 15, desc: 'Toasted challah, jalapeño popper spread, al pastor sauce' },
  ] },
  { title: 'Wings', dark: true, photos: [['wings-boneless', 'Boneless Wings'], ['wings-bone-in', 'Bone-in Wings'], ['chicken-strips', 'Chicken Strips']], items: [
    { name: 'Bone-in Wings', price: 14, desc: 'Ten jumbo wings tossed in one of our twelve sauces' },
    { name: 'Boneless Wings', price: 14, desc: 'Crispy boneless wings tossed in any one of our wing sauces' },
  ], lists: [['Wing sauces', 'BBQ, Buffalo Garlic Parm, Cajun, Garlic Parm, Honey BBQ, Hot, Mango Habanero, Medium, Mild, Stingin’ Honey Garlic, Stingin’ Jerk, XXX-Hot']] },
  { title: 'Pizza', items: [
    { name: 'Classic Pizza', price: 14, desc: 'A quarter sheet pan pizza topped with Grande cheese and house made sauce' },
    { name: 'Cheese on Bottom', price: 14, desc: 'Avorio fresh mozzarella topped with strips of our house made pizza sauce' },
    { name: 'Cowboy', price: 20, desc: 'Pepperoni, candied jalapeños, hot honey' },
    { name: 'Imposter', price: 15, desc: 'Imposter plant based melted mozzarella with our house made sauce' },
  ], lists: [
    ['Sauce', 'Traditional red, or white with a garlic and Parmesan base. A gluten free crust is available.'],
    ['Toppings, $2 each', 'Bacon, breaded chicken, cherry peppers, mushrooms, onions, pepperoni, peppers, ricotta, sausage, tomatoes'],
  ] },
];

// Weekly and monthly nights. week: null = every week, 1 = first of the month, 3 = third.
export const nights = [
  { name: 'Vinyl Record Night', when: 'Every Tuesday', time: '5pm', day: 2, week: null },
  { name: 'Friendly Feud', when: 'First Wednesday of the month', time: '7pm', day: 3, week: 1 },
  { name: 'Music Bingo', when: 'Third Wednesday of the month', time: '7pm', day: 3, week: 3 },
];

// Live music. Past dates drop off the page by themselves.
const fb = id => `https://www.facebook.com/events/${id}/`;
export const music = [
  ['2027-01-08', 'Colin McCarthy', fb('1117124187569513')],
  ['2027-01-15', 'One Heart Band', fb('2192855267958944')],
  ['2027-01-29', 'Will Pedicone', fb('1007625472376871')],
  ['2027-02-05', 'North Allen Duo', fb('1501503164680412')],
  ['2027-02-12', 'Sticks and Stones', fb('1589824816491308')],
  ['2027-02-19', 'The Hawthornes', fb('1098799192921228')],
  ['2027-02-26', 'Earth to Joe', fb('2142123663331431')],
  ['2027-03-05', 'Hammer and Nail', fb('2595635670941409')],
  ['2027-03-12', '2 Broke Beths with Dave Hall', fb('2064067544292038')],
  ['2027-03-19', 'Dave McCarthy & The Very Deep', fb('3102522200099765')],
  ['2027-04-02', 'Matty D', fb('2173938583201222')],
  ['2027-04-09', 'Derrick Forget', fb('28955993210678343')],
  ['2027-04-16', 'Off The Record Trio', fb('1410175094434462')],
  ['2027-04-23', 'Are.Sham.Bow', fb('1691720905702057')],
  ['2027-04-30', 'Code Blue', fb('1035612746220639')],
  ['2027-05-07', 'Stop 13', fb('2480659252423468')],
];
