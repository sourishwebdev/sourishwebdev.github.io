// Red Front menus, prices and hours. This is the only file to edit when something changes.
// Item: [name, price, details]. Price table: { cols, rows: [[name, price, price, ...]] }.
const wingCount = ['10', '20', '30', '40', '50', '100'];
const pieToppings = 'Extra sauce, extra cheese, black olives, broccoli, eggplant, garlic, fresh mushrooms, pineapple, onions, roasted red peppers, hot peppers, banana peppers, green and red peppers, sliced tomato, anchovies, bacon, ham, pepperoni, salami, sliced or crumbled sausage, meatballs, ricotta';

const shops = {
  troy: {
    name: 'Troy', street: '71 Division St', city: 'Troy, NY 12180', phones: ['518-272-9241', '518-274-6114'],
    // Sunday first
    hours: ['4pm to 9pm', null, '4pm to 9pm', '4pm to 9pm', '4pm to 9pm', '4pm to 10pm', '4pm to 9pm'],
    pies: [
      { id: '6', label: '6 cut', cols: 3, rows: 2, price: 15, topping: 2 },
      { id: '10', label: '10 cut', cols: 5, rows: 2, price: 17, topping: 2 },
      { id: '24', label: '24 cut', cols: 6, rows: 4, price: 24, topping: 3 },
    ],
    menu: [
      { title: 'Pizza', note: 'Cheese on bottom, traditional, or white with butter, cheese, garlic and oregano. Gluten free 10 inch round, $15.', cols: ['6 cut', '10 cut', '24 cut'], rows: [
        ['Cheese', 15, 17, 24], ['Hawaiian Style', 19, 21, 30], ['Buffalo Chicken', 19, 21, 30], ['Margherita', 19, null, null], ['Grilled Chicken', 20, 24, 35], ['Veggie Lover', 20, 24, 35], ['Chicken Bacon Ranch', 20, 24, 35], ['Meat Lover', 20, 24, 35], ['General Tso', 20, 24, null], ['Each topping', 2, 2, 3]], foot: `Toppings: ${pieToppings}.` },
      { title: 'Soup and salads', items: [['Soup of the Day', 8], ['Side Salad', 6], ['Italian Salad', 10], ['Grilled Chicken Salad', 17], ['Buffalo Chicken Salad', 17], ['Caesar Salad, large', 11, 'Add chicken +$7'], ['Antipasto', 18, 'For two or three']] },
      { title: 'Appetizers', items: [['Garlic Bread', 7, 'With cheese, $9'], ['French Fries', 7], ['Hot Parm Fries', 10], ['Onion Rings', 7], ['Bavarian Pretzel', 7], ['Mac and Cheese Bites (10)', 10], ['Mozzarella Sticks (5)', 10], ['Breaded Mushrooms', 10], ['Fried Ravioli (10)', 10, 'With marinara for dipping'], ['Buffalo Cauliflower', 10], ['Battered Fried Pickles', 10], ['Chicken Tenders', 11], ['Buffalo Chicken Tenders', 13], ['Potato Skins', 12], ['Fried Calamari', 14], ['Steamed Clams', 14], ['Buffalo Shrimp (15)', 14], ['Shrimp Cocktail', 14], ['Meatballs (2)', 5], ['Sausage (2)', 5], ['Spaghetti Sauce', 6, 'Pint. Quart, $10']] },
      { title: 'Dinners', note: 'Choice of spaghetti, ziti or fettuccine, served with bread. Add broccoli +$2 or chicken +$8.', items: [['Pasta with Tomato Sauce', 13], ['Pasta with Butter and Cheese', 13], ['Pasta with Meatballs (2)', 18], ['Pasta with Sausage (2)', 18], ['Pasta with Vodka Sauce', 17], ['Pasta with Alfredo Sauce', 17], ['Pasta with Clam Sauce', 24, 'Red or white'], ['Rigatoni Bolognese', 22, 'Meat sauce'], ['Sausage and Peppers', 18], ['Roman Fingers', 15], ['Baked Ziti', 15], ['Eggplant Parm', 15], ['Chicken Parm', 20], ['Chicken Piccata', 19], ['Sorentino', 23, 'Chicken. Veal, $25'], ['Veal Parm', 22], ['Veal Piccata', 23]] },
      { title: 'Family buckets', note: 'Feeds three. Choice of spaghetti, ziti or fettuccine, with bread. Add broccoli +$2 or chicken +$8.', items: [['Tomato Sauce', 18], ['Butter and Cheese', 18], ['Meatballs (4)', 28], ['Sausage (4)', 28], ['Vodka Sauce', 23], ['Alfredo Sauce', 23], ['Clam Sauce', 28, 'Red or white'], ['Bolognese', 30, 'Meat sauce']] },
      { title: 'Wings', note: 'With carrots and our homemade bleu cheese. Extra bleu cheese, $2 small or $4 large.', cols: wingCount, rows: [['Chicken wings', 16, 32, 48, 64, 80, 160], ['Boneless wings', 13, 26, 39, 52, 65, 130], ['Breaded drummers', 16, 32, 48, 64, 80, 160]], foot: 'Flavors: mild, medium, hot, garlic Parm, BBQ, Memphis Gold, Memphis Gold hot or mild, bourbon, bourbon BBQ, Thai chili. Honey or peanut butter and jelly +$1.' },
      { title: 'Subs and sandwiches', note: 'With chips and a pickle. Hot peppers or roasted red peppers on a cold sub +$2.', items: [['Eggplant Parm Sub', 14], ['Meatball Parm Sub', 14], ['Sausage Parm Sub', 14], ['Chicken Parm Sub', 14], ['Grilled Chicken Sub', 14], ['Philly Steak Sub', 15, 'Peppers, onions, mushrooms and cheese'], ['Italian Mix, cold', 14], ['Turkey, cold', 14, 'Add cheese +$2, bacon +$2.50'], ['BLT', 9, 'White, rye or wheat'], ['Turkey Club', 12, 'White, rye or wheat'], ['Open Faced Hot Turkey', 14, 'With fries']] },
      { title: 'Burgers, steaks and seafood', note: 'Burgers come with fries. Steaks come with pasta, potato or fries. Seafood comes with pasta or potato.', items: [['Hamburger, 8 oz', 12, 'Mushrooms, fried onion or bacon +$2 each'], ['Cheeseburger, 8 oz', 14, 'Mushrooms, fried onion or bacon +$2 each'], ['Delmonico', 31], ['Sliced Sirloin', 34], ['Catch of the Day', 22, 'Broiled or fried'], ['Shrimp and Scallop Scampi', 31], ['Seafood Fra Diavolo', 31]] },
      { title: 'Fried chicken', note: 'With French fries or pasta.', items: [['4 piece', 14], ['8 piece', 18], ['12 piece', 21], ['16 piece', 23]] },
      { title: 'Soda', note: 'Pepsi products.', items: [['2 Liter', 4]] },
    ],
  },
  clifton: {
    name: 'Clifton Park', street: '1747 US 9', city: 'Clifton Park, NY 12065', phones: ['518-280-7008'],
    hours: ['Noon to 7pm', null, null, '11am to 7:30pm', '11am to 7:30pm', '11am to 8:30pm', '11am to 8pm'],
    pies: [
      { id: '8', label: '8 cut round', round: true, price: 16, topping: 1 },
      { id: '10', label: '10 cut square', cols: 5, rows: 2, price: 19, topping: 2 },
      { id: '24', label: '24 cut sheet', cols: 6, rows: 4, price: 28, topping: 3 },
    ],
    menu: [
      { title: 'Pizza', note: 'Cheese on bottom, traditional, or white with butter, cheese, garlic and oregano. Gluten free 12 inch round, $16, toppings 50¢ each. Add grilled chicken +$3.', cols: ['8 cut', '10 cut', '24 cut'], rows: [['Cheese', 16, 19, 28], ['Buffalo Chicken', 19, 22, 31], ['Grilled Chicken', 22, 25, 34], ['Each topping', 1, 2, 3]], foot: `Toppings: ${pieToppings}.` },
      { title: 'Salads', note: 'Bleu cheese, Caesar, Italian, ranch, Russian, honey mustard, or oil and vinegar.', items: [['Italian Salad', 10], ['Side Salad', 6], ['Buffalo Chicken Salad', 14], ['Grilled Chicken Salad', 17], ['Caesar with Breaded Chicken', 16], ['Caesar with Grilled Chicken', 17], ['Chef Salad', 16, 'Ham, turkey, American cheese'], ['Antipasto, large', 18, 'Small, $11']] },
      { title: 'Appetizers', items: [['Garlic Bread', 4, 'With cheese, $5'], ['Buffalo Cauliflower', 12, 'Current special'], ['Large French Fries', 8], ['Onion Rings', 8], ['Breaded Mushrooms', 12], ['Chicken Tenders', 13], ['Fried Ravioli', 12], ['Funnel Fries', 11], ['Macaroni and Cheese Bites', 10], ['Mini Chicken Tacos', 13], ['Mozzarella Sticks', 10], ['Potato Skins', 14], ['Meatballs (2)', 6], ['Sausage (2)', 6], ['Side of Pasta', 6], ['Spaghetti Sauce', 4, 'Pint. Quart, $8']] },
      { title: 'Dinners', note: 'Spaghetti or ziti, with salad, bread and butter.', items: [['Pasta with Tomato Sauce', 16, 'With two meatballs $19, two sausages $20'], ['Pasta with Butter and Parm', 16], ['Pasta with Vodka Sauce', 17, 'With breaded chicken $21, grilled chicken $22'], ['Lasagna', 16], ['Stuffed Shells', 16], ['Baked Ziti', 18], ['Roman Fingers', 16, 'With a side of pasta'], ['Chicken Parmigiana', 18, 'With a side of pasta'], ['Eggplant Parmigiana', 16, 'With a side of pasta'], ['Sausage and Peppers', 16, 'With a side of pasta']] },
      { title: 'Family dinners', note: 'With salad, bread and butter.', items: [['Spaghetti or Ziti', 23, 'With four meatballs $31, four sausages $32'], ['With Vodka Sauce', 27, 'Breaded chicken +$12, grilled chicken +$15']] },
      { title: 'Wings', note: 'With veggies and our homemade bleu cheese. Extra bleu cheese, $2 small or $4 large.', cols: wingCount, rows: [['Chicken wings', 16, 32, 48, 64, 80, 160], ['Boneless wings', 13, 26, 39, 52, 65, 130], ['Breaded wings', 16, 32, 48, 64, 80, 160]], foot: 'Flavors: mild, medium, hot, garlic Parm, BBQ, Memphis Gold, moonshine, bourbon, bourbon BBQ, Nashville hot, honey mustard, sweet Thai chili, Korean. Bacon bourbon +$2. Peanut butter and jelly +$2. Mix two flavors +$1. Add honey +$1.' },
      { title: 'Hot subs', note: 'With chips and a pickle. Bacon +$2.50. Peppers +$1.50. Cheese on grilled chicken +$1.50.', items: [['Chicken Parmigiana', 17], ['Eggplant Parmigiana', 17], ['Meatball Parmigiana', 17], ['Sausage and Peppers Parmigiana', 17], ['Grilled Chicken', 17], ['Lena’s Drunken Chicken Parm', 17, 'Made with vodka sauce'], ['Philly Steak', 17, 'Peppers, onion, mushrooms and cheese, cooked in A1 or spaghetti sauce']] },
      { title: 'Cold subs', note: 'With chips and a pickle. Bacon +$2.50. Peppers +$1.50. Cheese on turkey or tuna +$1.50.', items: [['Ham and Cheese', 16], ['Salami and Provolone', 16], ['American Mixed', 16], ['Italian Mixed', 16], ['Turkey', 16], ['Tuna', 16]] },
      { title: 'Calzones', note: 'Fresh homemade dough, ricotta and mozzarella, with our homemade pizza sauce.', items: [['Any Two Toppings', 16, 'Additional toppings +$1 each'], ['Buffalo Chicken', 19], ['Grilled Chicken', 22]] },
      { title: 'Soda', note: 'Pepsi products.', items: [['20 oz Bottle', 3], ['2 Liter', 4.5]] },
    ],
  },
};

// [name, shape, color, second color]
const toppings = [
  ['Pepperoni', 'disc', '#6f100c', '#e0604a'], ['Sausage', 'chunk', '#8a5230', '#a86a42'], ['Meatballs', 'ball', '#6f3a20', '#8f5431'], ['Bacon', 'strip', '#9c2f26', '#e9a68c'], ['Ham', 'square', '#eb9a94', '#f7bdb6'], ['Salami', 'disc', '#8f2430', '#d98a86'],
  ['Mushrooms', 'cap', '#d9c3a0', '#8d7350'], ['Onions', 'ring', '#f3e6f2', '#c9a3c4'], ['Black olives', 'ring', '#2c2430', '#2c2430'], ['Green and red peppers', 'curl', '#3b8a3a', '#d3271c'], ['Hot peppers', 'ring', '#e2541e', '#e2541e'], ['Banana peppers', 'ring', '#e9d53c', '#b9a51c'], ['Roasted red peppers', 'strip', '#c4200f', '#e8553a'],
  ['Tomato', 'disc', '#e8432e', '#ff8a6b'], ['Broccoli', 'floret', '#2f7a35', '#4f9c46'], ['Eggplant', 'disc', '#4a2850', '#dccba0'], ['Garlic', 'chunk', '#fff3cf', '#e8d49a'], ['Pineapple', 'square', '#ffd23c', '#eeb516'], ['Anchovies', 'strip', '#7d6a62', '#a8958a'], ['Ricotta', 'blob', '#fffdf5', '#f0ead8'], ['Extra cheese', 'none'], ['Extra sauce', 'none'],
];
