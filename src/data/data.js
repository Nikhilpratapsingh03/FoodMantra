  export const popularCategory = [
    {
    id: '1',
      name: "Pizza",
      textColor: 'rgba(254, 0, 254, 0.6)',
      color: "rgba(240, 200, 240, 0.6)"
    },
    {
    id: '2',
      name: "Burger",
      textColor: "rgba(17, 81, 79, 0.6)",
      color: "rgba(150, 228, 225, 0.6)"
    },
    {
    id: '3',
      name: "Golgappe",
      textColor: 'rgba(78, 119, 3, 0.6)',
      color: "rgba(150, 200, 55, 0.6)"
    },

    {
    id: '4',
      name: "Momos",
      textColor: 'rgba(115, 42, 5, 0.6)',
      color: "rgba(200, 100, 50, 0.6)"
    },
  ];

  export const cities = [
    'Delhi',
    'Mumbai',
    'Bangalore',
    'Pune',
    'Hyderabad',
    'Etawah',
  ];

  export const foods = [
    { id: '1', name: 'Pizza' },
    { id: '2', name: 'Burger' },
    { id: '3', name: 'Pasta' },
    { id: '4', name: 'Meat' },
    { id: '5', name: 'Momos' },
    { id: '6', name: 'Sandwich' },
  ];

   export const popularfood = [
    {
      id: '1',
      foodImage:
        'https://i.pinimg.com/736x/3f/4e/2e/3f4e2e8d73a51499cae29647ba21b599.jpg',
      foodName: 'Burger',
      variety: 'Cheesy Classic',
      bgColor: 'rgba(240, 200, 240, 0.6)',
    },

    {
      id: '2',
      foodImage:
        'https://i.pinimg.com/736x/e5/06/39/e50639b8a9323a6f7689c26758554950.jpg',
      foodName: 'Sandwich',
      variety: 'Cheesy Classic',
      bgColor: 'rgba(150, 228, 225, 0.6)',
    },

    {
      id: '3',
      foodImage:
        'https://i.pinimg.com/736x/83/ee/f2/83eef25ae4e40961d87dc85995905809.jpg',
      foodName: 'Golgappe',
      variety: 'Cheesy Classic',
      bgColor: 'rgba(150, 200, 55, 0.6)',
    },
    {
      id: '4',
      foodImage:
        'https://i.pinimg.com/736x/49/ce/b4/49ceb490f8ea16a870e43078a497b232.jpg',
      foodName: 'Momos',
      variety: 'Cheesy Classic',
      bgColor: 'rgba(200, 100, 50, 0.6)',
    },
    {
      id: '5',
      foodImage:
        'https://i.pinimg.com/736x/cf/63/7d/cf637da6ea699845769cc6c26ac8935b.jpg',
      foodName: 'Pizza',
      variety: 'Cheesy Classic',
      bgColor: 'rgba(180, 108, 200, 0.6)',
    },

    {
      id: '6',
      foodImage:
        'https://i.pinimg.com/736x/d9/12/27/d91227066b4779848a289cd68a085c87.jpg',
      foodName: 'Chowmien',
      variety: 'Cheesy Classic',
      bgColor: 'rgba(0, 100, 155, 0.6)',
    },
  ];

  export const RecomFoods = [
   {
    id: "1",
    image: require("../assets/burger.jpg"),
    rating: '⭐4.9',
    price: '$99',
    foodName: 'Burger',
    foodIngredients: 'Soft toasted buns layered with a juicy grilled patty, melted cheese, fresh lettuce........',
    tagTxt: 'Premium',
    tagtxt2: 'Best Seller'
   },
   {
    "id": '2',
    image: require("../assets/sandwich.jpg"),
    rating: '⭐ 4.8',
    foodName: 'Sandwich',
    price: '$59',
    foodIngredients: 'Freshly toasted bread filled with crisp lettuce, juicy tomatoes, crunchy cucumber......',
    tagTxt: 'Premium',
    tagtxt2: 'Best Seller'
   },
   {
    "id": '3',
    image: require("../assets/momos.jpg"),
    rating: '⭐4.7',
    foodName: 'Momos',
    price: '$99',
    foodIngredients: 'Delicate handmade dumplings stuffed with finely chopped vegetables or tender meat.......',
    tagTxt: 'Premium',
    tagtxt2: 'Best Seller'
   },
  ];

  export const favFood = [
    {
     id: '1',
     faviImage: require("../assets/roll.jpg"),
     favFoodName: 'Taco Maxicano',
     price: '$20',
     reviews: '⭐ 4.6 (249 Reviews)',
     txt1: 'Premium',
     txt2: 'Vegan',
     bgColor: 'rgba(222, 90, 222, 0.6)',
   },

   {
    id: '2',
    faviImage: require("../assets/roll1.jpg"),
    favFoodName: 'Roll Meat',
    price: '$15',
    reviews: '⭐ 4.8 (109 Reviews)',
    txt1: 'High-Protien',
    txt2: 'Vegan',
    bgColor: 'rgba(219, 205, 8, 0.6)',
  },
     {
      id: '3',
      faviImage: require("../assets/favBurger.jpg"),
      favFoodName: 'Double Coated Burger',
      price: '$24',
      reviews: '⭐ 4.8 (259 Reviews)',
      txt1: 'Organic',
      txt2: 'Vegan',
      bgColor: 'rgba(120, 100, 120, 6)',
    },

     {
      id: '4',
      faviImage: require("../assets/noodles.jpg"),
      favFoodName: 'Noodles',
      price: '$19',
      reviews: '⭐ 4.7 (209 Reviews)',
      txt1: 'Organic',
      txt2: 'NonVegan',
      bgColor: 'rgba(187, 142, 8, 0.6)',
    },
  ];

  export const menuSection = [
    {
      id: '1',
      title: 'My Orders',
      leftIcon: 'document-text',
      bgColor: '#dfeee7',
      iconColor: '#3d6b55',
    },
    {
      id: '2',
      title: 'Payment Methods',
      leftIcon: 'card',
      bgColor: '#f6e7c1',
      iconColor: '#9c6b00',
    },
    {
      id: '3',
      title: 'Delivery Addresses',
      leftIcon: 'navigate',
      bgColor: '#dfeee7',
      iconColor: '#3d6b55',
    },
    {
      id: '4',
      title: 'Settings',
      leftIcon: 'settings',
      bgColor: '#eeeeee',
      iconColor: '#555',
    },
    {
      id: '5',
      title: 'Help Center',
      leftIcon: 'help-circle',
      bgColor: '#eeeeee',
      iconColor: '#555',
    },
  ];