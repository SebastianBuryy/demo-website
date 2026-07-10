// Sample menu data for the Lisgrey House demo site.
// Edit dishes and prices here; the menu section renders from this file.

export interface MenuItem {
  name: string;
  description?: string;
  price: number;
}

export interface MenuSection {
  title: string;
  note?: string;
  /** Marks the house-signature section; gets the sizzling-slate treatment. */
  signature?: boolean;
  items: MenuItem[];
}

export interface Menu {
  id: string;
  title: string;
  hours: string;
  sections: MenuSection[];
}

const euro = (n: number) => `€${n.toFixed(2)}`;
export { euro };

export const menus: Menu[] = [
  {
    id: 'lunch',
    title: 'Lunch',
    hours: 'Served daily, 12:00pm – 4:00pm',
    sections: [
      {
        title: 'To Start',
        items: [
          {
            name: 'Soup of the Day',
            description: 'Made fresh every morning, served with brown bread',
            price: 6.5,
          },
          {
            name: 'Crispy Chicken Wings',
            description: 'Tossed in hot sauce or BBQ, with celery and blue cheese dip',
            price: 9.5,
          },
          {
            name: 'Garlic Mushrooms',
            description: 'Breaded flat mushrooms with garlic mayo',
            price: 8.0,
          },
        ],
      },
      {
        title: 'Lunch Mains',
        items: [
          {
            name: 'Roast of the Day',
            description: 'Carved to order with roast potatoes, mash, seasonal veg and gravy',
            price: 16.5,
          },
          {
            name: 'Beer-Battered Cod & Chips',
            description: 'Fresh cod in a crisp batter, chunky chips, mushy peas and tartare sauce',
            price: 16.9,
          },
          {
            name: 'Cajun Chicken Pasta',
            description: 'Penne in a creamy Cajun sauce with strips of chicken fillet and garlic bread',
            price: 15.5,
          },
          {
            name: 'Chicken Caesar Salad',
            description: 'Grilled chicken fillet, baby gem, crispy bacon, croutons and parmesan',
            price: 14.5,
          },
          {
            name: 'Lisgrey House Burger',
            description: '8oz Irish beef, smoked bacon, mature cheddar, house relish and chips',
            price: 15.9,
          },
          {
            name: 'Grilled Chicken Fillet',
            description: 'With creamy pepper or mushroom sauce, mash or chips and seasonal veg',
            price: 15.5,
          },
        ],
      },
    ],
  },
  {
    id: 'a-la-carte',
    title: 'À la Carte',
    hours: 'Served daily, 4:30pm – 9:30pm',
    sections: [
      {
        title: 'Starters',
        items: [
          {
            name: 'Soup of the Day',
            description: 'Made fresh every morning, served with brown bread',
            price: 6.9,
          },
          {
            name: 'Crispy Chicken Wings',
            description: 'Hot sauce or BBQ, celery and blue cheese dip',
            price: 9.9,
          },
          {
            name: 'Prawn Cocktail',
            description: 'Atlantic prawns, Marie Rose sauce, brown bread',
            price: 9.5,
          },
          {
            name: 'Garlic Mushrooms',
            description: 'Breaded flat mushrooms with garlic mayo',
            price: 8.5,
          },
        ],
      },
      {
        title: 'From the Slate',
        note: 'Our signature: steaks served sizzling on a hot slate with sautéed onions, mushrooms, chips and your choice of pepper, garlic or whiskey sauce.',
        signature: true,
        items: [
          {
            name: '10oz Sirloin on the Slate',
            description: 'Well-marbled Irish sirloin, aged for flavour',
            price: 27.5,
          },
          {
            name: '8oz Fillet on the Slate',
            description: 'The tenderest cut, cooked exactly to your liking',
            price: 29.95,
          },
          {
            name: '16oz T-Bone on the Slate',
            description: 'For a proper appetite: sirloin and fillet on the bone',
            price: 29.5,
          },
        ],
      },
      {
        title: 'House Favourites',
        items: [
          {
            name: 'Beer-Battered Cod & Chips',
            description: 'Fresh cod in a crisp batter, chunky chips, mushy peas and tartare sauce',
            price: 17.9,
          },
          {
            name: 'Cajun Chicken Pasta',
            description: 'Penne in a creamy Cajun sauce with strips of chicken fillet and garlic bread',
            price: 17.5,
          },
          {
            name: 'Chicken Caesar Salad',
            description: 'Grilled chicken fillet, baby gem, crispy bacon, croutons and parmesan',
            price: 16.5,
          },
          {
            name: 'Lisgrey House Burger',
            description: '8oz Irish beef, smoked bacon, mature cheddar, house relish and chips',
            price: 16.9,
          },
          {
            name: 'Half Roast Chicken',
            description: 'With herb stuffing, creamy mash, seasonal veg and gravy',
            price: 18.5,
          },
        ],
      },
      {
        title: 'Desserts',
        items: [
          {
            name: 'Sticky Toffee Pudding',
            description: 'Warm, with butterscotch sauce and vanilla ice cream',
            price: 7.5,
          },
          {
            name: 'Apple Crumble',
            description: 'With fresh cream or custard',
            price: 7.0,
          },
          {
            name: 'Baked Cheesecake of the Day',
            description: 'Ask your server for today’s flavour',
            price: 7.5,
          },
        ],
      },
    ],
  },
];
