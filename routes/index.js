var express = require('express');
var router = express.Router();

router.get('/', function (req, res) {
  res.render('index', { title: 'Home' });
});

router.get('/menu', function (req, res) {
  res.render('menu', {
    title: 'Menu',
    donuts: [
      { name: 'Classic Glazed', price: '$2.50', desc: 'Our legendary original: light, fluffy, and perfectly glazed.' },
      { name: 'Maple Bacon Bar', price: '$3.75', desc: 'Rich maple glaze topped with crispy applewood bacon.' },
      { name: 'Boston Cream', price: '$3.50', desc: 'Bavarian cream filling, dark chocolate ganache topping.' },
      { name: 'Blueberry Cake', price: '$3.25', desc: 'Dense cake donut bursting with fresh blueberries.' },
      { name: 'Cinnamon Sugar Twist', price: '$2.75', desc: 'Hand-twisted and tossed in cinnamon sugar.' },
      { name: 'Strawberry Frosted', price: '$3.00', desc: 'Vanilla donut with strawberry glaze and rainbow sprinkles.' },
      { name: 'Chocolate Old Fashioned', price: '$3.25', desc: 'Sour cream donut with rich chocolate glaze.' },
      { name: 'Lemon Poppy Seed', price: '$3.50', desc: 'Bright lemon glaze with poppy seed crunch.' },
      { name: 'Dulce de Leche', price: '$3.75', desc: 'Caramel cream filled, drizzled with dulce de leche.' },
      { name: 'PB & J', price: '$3.75', desc: 'Peanut butter glaze with raspberry jam filling.' }
    ],
    coffee: [
      { name: 'Drip Coffee', prices: ['$2.25', '$2.75', '$3.25'], desc: 'House blend or single origin.' },
      { name: 'Cold Brew', prices: ['$3.50', '$4.00', '$4.50'], desc: 'Slow-steeped 18 hours, smooth and bold.' },
      { name: 'Espresso', prices: ['$3.00', null, null], desc: 'Double shot pulled to order.' },
      { name: 'Americano', prices: ['$3.25', '$3.75', '$4.25'], desc: 'Espresso and hot water, classic and clean.' },
      { name: 'Latte', prices: ['$4.25', '$4.75', '$5.25'], desc: 'Espresso with steamed milk, choice of milk.' },
      { name: 'Cappuccino', prices: ['$4.25', '$4.75', '$5.25'], desc: 'Equal parts espresso, steamed milk, foam.' },
      { name: 'Mocha', prices: ['$4.75', '$5.25', '$5.75'], desc: 'Espresso, chocolate, steamed milk, whipped cream.' },
      { name: 'Vanilla Chai Latte', prices: ['$4.50', '$5.00', '$5.50'], desc: 'Spiced chai with vanilla and steamed milk.' }
    ],
    otherDrinks: [
      { name: 'Fresh Squeezed OJ', price: '$3.50' },
      { name: 'Hot Chocolate', price: '$3.75' },
      { name: 'Iced Tea (Sweet / Unsweet)', price: '$2.50' },
      { name: 'Lemonade', price: '$2.75' },
      { name: 'Milk (Whole, Chocolate, Strawberry)', price: '$2.00' },
      { name: 'Apple Cider (Seasonal)', price: '$3.50' }
    ],
    breakfast: [
      { name: 'Egg & Cheese Croissant', price: '$5.50' },
      { name: 'Bacon Breakfast Sandwich', price: '$6.25' },
      { name: 'Avocado Toast', price: '$5.75' },
      { name: 'Yogurt Parfait', price: '$4.50' }
    ]
  });
});

router.get('/about', function (req, res) {
  res.render('about', { title: 'About Us' });
});

router.get('/comments', function (req, res) {
  res.render('comments', { title: 'Customer Comments' });
});

module.exports = router;