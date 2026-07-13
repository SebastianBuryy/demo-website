// Menu data transcribed from the old Lisgrey House website (see menus.md).
// The à la carte wording and prices are reproduced exactly. The lunch menu
// changes daily; the one below is a sample day taken from a photographed menu.

export interface MenuItem {
  name: string;
  description?: string;
  /** Price in euro. Omit when the section carries one price for every dish. */
  price?: number;
  /** Free-form price, e.g. "Starter €7.95 · Main €14.95". Overrides price. */
  priceText?: string;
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
  /** Intro shown under the board header. */
  note?: string;
  sections: MenuSection[];
}

const euro = (n: number) => `€${n.toFixed(2)}`;
export { euro };

export const menus: Menu[] = [
  {
    id: "lunch",
    title: "Lunch",
    hours: "Mon–Sat 12.30–3.30/4.00pm · Sunday 12.30–4.00pm",
    note: "Our Lunch Menu includes the Irish favourites of Beef, Turkey and Ham, and a Fish of the day. Everything else on the menu changes every day, so either give us a call to find out what is on, or call in and see for yourself. \n  Here is a sample day's menu:",
    sections: [
      {
        title: "Starters · €5.00",
        items: [
          { name: "Homemade Cream of Vegetable Soup" },
          { name: "Chicken & Mushroom Vol au Vents" },
          { name: "BBQ Pork Ribs" },
          { name: "Chicken Caesar Salad" },
          { name: "Duck Rolls & Soya Sauce" },
        ],
      },
      {
        title: "Main Course · €14.00",
        items: [
          {
            name: "Roast Rib of Irish Beef",
            description: "Served with potatoes, vegetables & gravy",
          },
          {
            name: "Roast Stuffed Turkey & Ham",
            description: "Served with potatoes, vegetables & gravy",
          },
          {
            name: "Roast Stuffed Chicken & Ham",
            description: "Served with potatoes, vegetables & gravy",
          },
          {
            name: "Salmon",
            description: "Served with potatoes, vegetables, lemon & dill sauce",
          },
          { name: "Beef Stroganoff", description: "Served with rice" },
          { name: "Cajun Chicken Pasta" },
        ],
      },
      {
        title: "Desserts · €5.00",
        items: [
          { name: "Homemade Banoffi Pie" },
          { name: "Warm Apple Crumble" },
          { name: "Cheesecake of the Day" },
          { name: "Homemade Trifle" },
          { name: "Profiteroles & Chocolate Sauce" },
          { name: "Jelly & Ice-Cream" },
          { name: "Tea / Coffee", price: 2.0 },
        ],
      },
    ],
  },
  {
    id: "a-la-carte",
    title: "À la Carte",
    hours: "Mon–Sat 3.00/3.30–10.00pm · Sunday 4.45–10.00pm",
    sections: [
      {
        title: "Starters",
        items: [
          {
            name: "Home Made Soup of the Evening",
            description: "Fresh home made soup served with crispy bread roll",
            price: 4.95,
          },
          {
            name: "Golden Fried Breaded Garlic Mushrooms",
            description:
              "Stuffed with garlic cream cheese on a bed of mixed garden salad",
            price: 7.95,
          },
          {
            name: "Golden Fried Brie Wedge",
            description: "Served with red onion marmalade and house salad",
            price: 7.95,
          },
          {
            name: "Stuffed Potato Skins G.F",
            description:
              "Oven baked potatoes stuffed with bacon and spring onion topped with melted cheese and sour cream and chive dip",
            price: 7.95,
          },
          {
            name: "Seafood Chowder",
            description:
              "A combination of daily fresh fish, bound together in a white wine cream fish velouté served with brown bread",
            price: 8.0,
          },
          {
            name: "Sticky Pork Ribs G.F",
            description:
              "Marinated for 24 hours in a sweet and sticky BBQ sauce cooked slowly and served with house salad",
            price: 8.95,
          },
          {
            name: "Chilli Chicken Wings G.F",
            description: "Served with a cool blue cheese sauce and house salad",
            price: 7.95,
          },
          {
            name: "Warm Chicken Caesar L.F",
            description:
              "Crisp cos lettuce, lardons of bacon, crunchy croutons, and warm chicken tossed together in our Caesar house dressing topped with fresh grated parmesan",
            priceText: "Starter €7.95 · Main €14.95",
          },
          {
            name: "Chicken Satay",
            description:
              "Strips of pan-fried chicken with a peanut and coconut satay sauce served with buttered turmeric rice",
            price: 7.95,
          },
          {
            name: "Clonakilty Black Pudding",
            description: "Served with a sweet onion compote and pine nut salad",
            price: 7.95,
          },
        ],
      },
      {
        title: "From the Steak Grill",
        signature: true,
        note: "The Stone Grill: all of our steaks can be served to your table on a piping hot stone for you to cook to your liking, served with pepper, BBQ and garlic butter sauce, with sauté onions and mushrooms, stir-fry veg and crispy onion rings.",
        items: [
          { name: "10oz Fillet", price: 26.5 },
          { name: "10oz Sirloin", price: 23.95 },
          { name: "8oz Sirloin", price: 20.95 },
          { name: "6oz Sirloin Steak Sandwich", price: 15.95 },
        ],
      },
      {
        title: "From the Grill",
        items: [
          {
            name: "Lisgrey Mixed Grill",
            description:
              "Bacon, egg, sausage, tomato, black & white pudding, liver & pan fried steak piece",
            price: 16.95,
          },
          {
            name: "Mini Grill",
            description: "Bacon, egg, sausage, tomato",
            price: 10.95,
          },
          {
            name: "Lisgrey Style Tower Homemade Beef Burger",
            description:
              "Prime Irish beef mince topped with cheese, bacon, crispy onion ring and served with a rich tomato relish",
            price: 12.5,
          },
        ],
      },
      {
        title: "From the Chicken Run",
        items: [
          {
            name: "Crispy Breast of Chicken Maryland",
            description:
              "Escalope of breaded chicken deep-fried until crispy golden brown served with fruit fritters, grilled tomato and bacon",
            price: 16.95,
          },
          {
            name: "Chicken Pascale",
            description:
              "Succulent breast of chicken, stuffed with a chive and spring onion champ, wrapped with smoked bacon and served with a creamy mushroom white wine sauce",
            price: 16.95,
          },
          {
            name: "Golden Crumbed Goujons of Chicken",
            description: "Served with garlic & chive mayonnaise and BBQ sauce",
            price: 13.95,
          },
          {
            name: "Chargrilled Breast of Chicken G.F / L.F",
            description:
              "Succulent breast of chicken marinated in lemon grass, coriander, garlic, ginger & chilli, pan fried, served with mint yoghurt dressing",
            price: 16.95,
          },
          {
            name: "Chicken Tikka Masala",
            description:
              "Tender strips of chicken breast cooked in a creamy tikka masala sauce, with oriental stir-fry vegetables served with basmati rice",
            price: 13.95,
          },
          {
            name: "Half BBQ Chicken Sizzler G.F",
            description:
              "Tender chicken served on a sizzler dish with oriental vegetables and smothered in BBQ sauce",
            price: 14.95,
          },
          {
            name: "Braised Lamb Shank G.F",
            description:
              "Slowly cooked braised lamb shank served with chive and spring onion champ potato, and roasted vegetables",
            price: 15.95,
          },
          {
            name: "Pan Fried Duck Breast G.F",
            description:
              "Succulent pan fried duck breast served on a bed of oriental mixed vegetables and honey balsamic jus",
            price: 17.95,
          },
        ],
      },
      {
        title: "From Italy",
        items: [
          {
            name: "Italian Gnocchi Pasta (V)",
            description:
              "Bound together in a creamy parmesan sauce & mixed vegetables",
            price: 11.95,
          },
          {
            name: "Creamy Italian Pasta Carbonara",
            description:
              "Freshly cooked pasta, bound in a rich velvet cream with lardons of bacon, served with a house salad and crunchy garlic bread",
            priceText: "€12.50 · Chicken €17.95",
          },
          {
            name: "Penne Pasta Arrabbiata (V)",
            description:
              "Penne pasta bound in a rich spicy tomato and sweet basil sauce served with house salad and crunchy garlic bread",
            price: 12.95,
          },
          {
            name: "Homemade Beef Lasagne",
            description:
              "Prime beef mince layered with freshly cooked lasagne sheets bound in a roasted garlic and sweet basil sauce",
            price: 14.95,
          },
          {
            name: "Cajun Chicken Pasta",
            description: "Light creamy Cajun sauce topped with melted cheese",
            price: 13.95,
          },
        ],
      },
      {
        title: "From the Orient",
        items: [
          {
            name: "Fried King Prawn",
            description:
              "Fried peppers and king prawns with ginger, garlic and oyster sauce served with rice or egg noodles",
            price: 19.95,
          },
          {
            name: "Chicken Kumbo",
            description:
              "Tender pieces of chicken wok fried with young vegetables bound in a sweet chilli and oyster sauce topped with golden oven roasted cashew nuts, served with rice or egg noodles",
            price: 17.5,
          },
          {
            name: "Madras Chicken Curry",
            description:
              "Madras chicken curry served with boiled rice, poppadom and mango chutney",
            price: 13.95,
          },
        ],
      },
      {
        title: "From the Fishing Pool",
        items: [
          {
            name: "Beer Battered Cod",
            description:
              "Tender fillet of cod submerged in a crisp beer batter and served with pea purée and home made tartar sauce",
            price: 14.95,
          },
          {
            name: "Grilled Fillet of Sea Bass",
            description:
              "Grilled fillet of sea bass placed on a bed of pan-fried spaghetti of vegetables",
            price: 20.95,
          },
          {
            name: "Roulade of Salmon",
            description:
              "Oven baked salmon on a bed of mixed vegetables topped with a basil butter",
            price: 17.95,
          },
          {
            name: "Smoked Salmon Pasta",
            description:
              "Strips of smoked salmon in a white wine cream sauce and tagliatelle pasta",
            price: 15.95,
          },
        ],
      },
    ],
  },
];
