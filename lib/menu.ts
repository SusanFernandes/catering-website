// ─────────────────────────────────────────────────────────────
//  Menu data. Edit freely: add cuisines, courses or dishes here.
//  v("A","B") = vegetarian dishes, n("A","B") = non-vegetarian dishes.
// ─────────────────────────────────────────────────────────────

export type Dish = { name: string; veg: boolean };
const v = (...names: string[]): Dish[] => names.map((name) => ({ name, veg: true }));
const n = (...names: string[]): Dish[] => names.map((name) => ({ name, veg: false }));

export const courseMeta = {
  drinks: { label: "Welcome Drinks", icon: "🥤", blurb: "Refreshing coolers and mocktails to greet your guests in style." },
  starters: { label: "Starters", icon: "🔥", blurb: "Hot, crisp and passed around: the perfect start to the evening." },
  main: { label: "Main Course", icon: "🍛", blurb: "Hearty mains cooked fresh and served at the right temperature." },
  breads: { label: "Breads & Rice", icon: "🍚", blurb: "Fragrant rice, biryanis and breads fresh off the tandoor." },
  live: { label: "Live Counters", icon: "🍳", blurb: "Cooked live in front of your guests, always a crowd favourite." },
  desserts: { label: "Desserts", icon: "🍰", blurb: "Classic sweets and global desserts to close on a sweet note." },
} as const;

export type CourseKey = keyof typeof courseMeta;

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=80`;

export const courseImages: Record<CourseKey, string> = {
  drinks: u("photo-1551024709-8f23befc6f87"),
  starters: u("photo-1599487488170-d11ec9c172f0"),
  main: u("photo-1585937421612-70a008356fbe"),
  breads: u("photo-1567188040759-fb8a883dc6d8"),
  live: u("photo-1565299624946-b28f40a0ae38"),
  desserts: u("photo-1464366400600-7168b8af9bc3"),
};

export type Cuisine = {
  key: string;
  label: string;
  emoji: string;
  blurb: string;
  courses: Partial<Record<CourseKey, Dish[]>>;
};

export const cuisineMenus: Cuisine[] = [
  {
    key: "general",
    label: "General",
    emoji: "🍽️",
    blurb: "Our all-round crowd-pleasing menu: a little of everything for mixed guest lists.",
    courses: {
      drinks: v("Kesar Badam Thandai", "Fresh Lime Mint Mojito", "Kokum Sherbet", "Masala Chaas", "Fruit Punch", "Cold Coffee Shots", "Jaljeera", "Blue Lagoon Mocktail", "Watermelon Cooler", "Aam Panna", "Rose Falooda Shots", "Virgin Mojito"),
      starters: [
        ...v("Paneer Tikka Angara", "Hara Bhara Kebab", "Crispy Corn Salt & Pepper", "Mini Dahi Kachori", "Veg Spring Rolls", "Cheese Chilli Toast", "Veg Manchurian Dry", "Stuffed Mushroom", "Aloo Tikki Chaat", "Baby Corn Crispy"),
        ...n("Chicken Tikka", "Fish Fingers with Tartare", "Chicken Lollipop", "Seekh Kebab", "Prawn Koliwada", "Tandoori Chicken Wings"),
      ],
      main: [
        ...v("Paneer Butter Masala", "Dal Makhani", "Veg Kolhapuri", "Malai Kofta", "Kadhai Paneer", "Dal Tadka", "Mix Veg", "Palak Paneer", "Chole Masala", "Veg Jalfrezi", "Methi Matar Malai"),
        ...n("Butter Chicken", "Chicken Curry", "Mutton Rogan Josh", "Fish Curry", "Egg Curry"),
      ],
      breads: [
        ...v("Assorted Tandoori Breads", "Jeera Rice & Raita", "Subz Dum Biryani", "Veg Pulao", "Butter Naan", "Garlic Naan", "Laccha Paratha", "Steamed Rice", "Curd Rice"),
        ...n("Hyderabadi Chicken Biryani", "Mutton Biryani", "Egg Biryani"),
      ],
      live: v("Chaat Counter", "Pav Bhaji Tawa", "Live Pasta Station", "Dosa & Uttapam", "Tandoor Counter", "Chinese Wok Station", "Pani Puri Counter", "Live Pizza Oven", "Momos Station", "Paan Counter", "Hot Jalebi with Rabri", "Live Chaat Papdi"),
      desserts: v("Hot Gulab Jamun with Rabri", "Live Jalebi Counter", "Kulfi Falooda", "Sizzling Brownie", "Phirni in Earthen Pots", "Assorted Mithai Platter", "Rasmalai", "Moong Dal Halwa", "Ice Cream Counter", "Fruit Custard", "Chocolate Fountain", "Gajar Halwa"),
    },
  },
  {
    key: "maharashtrian",
    label: "Maharashtrian",
    emoji: "🪔",
    blurb: "Authentic Maharashtrian flavours, from festive thalis to fiery Kolhapuri and Malvani specialities.",
    courses: {
      drinks: v("Kokum Sherbet", "Solkadhi", "Piyush", "Masala Taak", "Aamras Shots", "Panhe (Raw Mango Cooler)", "Sugarcane Juice"),
      starters: [
        ...v("Kothimbir Vadi", "Sabudana Vada", "Batata Vada", "Misal Pav Shots", "Thalipeeth with Butter", "Kanda Bhaji", "Patti Samosa", "Alu Wadi"),
        ...n("Chicken Malvani Fry", "Bombil Fry", "Surmai Fry", "Prawns Koliwada", "Kolhapuri Chicken Sukka"),
      ],
      main: [
        ...v("Pithla Bhakri", "Matki Usal", "Varan Bhaat", "Vangyache Bharit", "Batatyachi Bhaji", "Zunka", "Kaju Curry", "Kolhapuri Paneer", "Amti", "Bharli Vangi", "Pav Bhaji", "Kolhapuri Misal"),
        ...n("Tambda Rassa (Kolhapuri Mutton)", "Pandhra Rassa", "Chicken Sukka", "Malvani Fish Curry", "Prawns Masala", "Egg Rassa", "Saoji Chicken", "Saoji Mutton"),
      ],
      breads: v("Jwari Bhakri", "Bajra Bhakri", "Puran Poli", "Masale Bhaat", "Varan Bhaat with Ghee", "Tandalachi Bhakri", "Ghavan", "Vada Pav Bun", "Phulka", "Ambemohar Rice"),
      live: v("Misal Pav Counter", "Vada Pav Counter", "Pav Bhaji Station", "Sabudana Khichdi", "Pani Puri & Sev Puri", "Live Puranpoli with Ghee", "Live Jalebi", "Sugarcane Press"),
      desserts: v("Puran Poli with Tup", "Shrikhand", "Aamras Puri", "Modak (Ukadiche)", "Basundi", "Shankarpali", "Karanji", "Kharvas", "Gulab Jamun", "Ladoo Assortment", "Anarsa", "Sheera"),
    },
  },
  {
    key: "north-indian",
    label: "North Indian",
    emoji: "🫓",
    blurb: "Rich gravies, tandoor classics and generous thalis from across the North.",
    courses: {
      drinks: v("Sweet Lassi", "Salted Lassi", "Jaljeera", "Kanji", "Thandai", "Rose Sharbat", "Masala Chaas"),
      starters: [
        ...v("Paneer Tikka", "Dahi Ke Kebab", "Hara Bhara Kebab", "Malai Soya Chaap", "Afghani Paneer", "Tandoori Gobhi", "Aloo Tikki", "Veg Seekh Kebab", "Achari Paneer Tikka"),
        ...n("Chicken Tikka", "Tandoori Chicken", "Malai Chicken Tikka", "Mutton Seekh Kebab", "Tangdi Kebab", "Amritsari Fish Fry", "Galouti Kebab"),
      ],
      main: [
        ...v("Dal Makhani", "Paneer Butter Masala", "Shahi Paneer", "Kadhai Paneer", "Chole Bhature", "Rajma Masala", "Sarson Da Saag", "Malai Kofta", "Dum Aloo Kashmiri", "Baingan Bharta", "Palak Paneer", "Kadhi Pakoda", "Paneer Lababdar"),
        ...n("Butter Chicken", "Chicken Tikka Masala", "Mutton Rogan Josh", "Dal Gosht", "Nihari", "Chicken Korma", "Amritsari Machhi", "Keema Matar"),
      ],
      breads: [
        ...v("Butter Naan", "Garlic Naan", "Tandoori Roti", "Laccha Paratha", "Missi Roti", "Amritsari Kulcha", "Makki Di Roti", "Jeera Rice", "Veg Pulao", "Kashmiri Pulao", "Subz Biryani"),
        ...n("Chicken Dum Biryani", "Mutton Biryani"),
      ],
      live: v("Live Tandoor", "Chaat Station", "Chole Kulche Counter", "Live Paratha Counter", "Dahi Bhalla Counter", "Aloo Tikki Chaat", "Jalebi & Rabri", "Live Lassi Counter"),
      desserts: v("Gajar Halwa", "Gulab Jamun", "Rasmalai", "Moong Dal Halwa", "Rabri Faluda", "Phirni", "Kulfi", "Shahi Tukda", "Jalebi", "Kheer", "Besan Ladoo", "Malpua with Rabri"),
    },
  },
  {
    key: "south-indian",
    label: "South Indian",
    emoji: "🥥",
    blurb: "Banana-leaf feasts, crisp dosas and coastal curries from Tamil Nadu, Kerala, Karnataka and Andhra.",
    courses: {
      drinks: v("Filter Coffee", "Neer Mor (Spiced Buttermilk)", "Tender Coconut Water", "Panakam", "Jigarthanda", "Rose Milk", "Nannari Sherbet"),
      starters: [
        ...v("Medu Vada", "Mysore Bonda", "Gobi 65", "Paneer 65", "Banana Chips", "Mini Idli Sambar Shots", "Onion Pakoda", "Chilli Paneer Dry", "Podi Idli Bites"),
        ...n("Chicken 65", "Chettinad Pepper Chicken", "Andhra Chilli Chicken", "Fish Fry Mangalore Style", "Prawn Ghee Roast"),
      ],
      main: [
        ...v("Sambar", "Rasam", "Avial", "Kerala Veg Stew", "Poriyal Assortment", "Kootu", "Bisi Bele Bath", "Gutti Vankaya", "Pulusu", "Kadala Curry", "Vegetable Korma", "Paneer Chettinad"),
        ...n("Chettinad Chicken Curry", "Kerala Fish Curry", "Mutton Kola Urundai", "Andhra Chicken Curry", "Karimeen Pollichathu", "Nattu Kozhi Curry", "Egg Roast"),
      ],
      breads: [
        ...v("Steamed Rice", "Lemon Rice", "Tamarind Rice (Puliyogare)", "Coconut Rice", "Curd Rice", "Tomato Rice", "Malabar Parotta", "Appam", "Idiyappam", "Veg Biryani Thalassery"),
        ...n("Hyderabadi Dum Biryani", "Ambur Chicken Biryani", "Thalassery Chicken Biryani"),
      ],
      live: v("Live Dosa Counter (Masala, Rava, Set)", "Idli Vada Station", "Uttapam Counter", "Appam & Stew", "Kerala Parotta Counter", "Filter Coffee Station", "Pongal Counter"),
      desserts: v("Payasam (Semiya / Pal / Ada)", "Mysore Pak", "Kesari Bath", "Obbattu / Holige", "Double Ka Meetha", "Unni Appam", "Badam Halwa", "Elaneer Payasam", "Rava Laddu", "Coconut Burfi"),
    },
  },
  {
    key: "gujarati-rajasthani",
    label: "Gujarati & Rajasthani",
    emoji: "🏜️",
    blurb: "Sweet-and-savoury Gujarati thalis and royal Rajasthani dal-baati feasts.",
    courses: {
      drinks: v("Masala Chaas", "Aam Panna", "Thandai", "Kesar Lassi", "Jaljeera", "Bael Sherbet"),
      starters: v("Dhokla", "Khandvi", "Fafda Jalebi", "Khaman", "Patra", "Handvo", "Kachori Pyaaz", "Mirchi Vada", "Dal Pakwan Bites", "Mangodi Pakora", "Methi Thepla Roll"),
      main: v("Undhiyu", "Gujarati Kadhi", "Dal Dhokli", "Sev Tamatar", "Ringna Olo", "Dal Baati Churma", "Gatte Ki Sabzi", "Ker Sangri", "Soya Chaap Laal Maas Style", "Panchmel Dal", "Papad Ki Sabzi", "Lasaniya Batata"),
      breads: v("Bajra Rotla", "Thepla", "Puri", "Bhakri", "Khichdi", "Missi Roti", "Jeera Rice", "Handi Khichdi", "Phulka"),
      live: v("Live Dhokla Counter", "Fafda Jalebi Station", "Dal Baati Live", "Pav Bhaji", "Live Jalebi", "Dabeli Counter", "Ragda Pattice"),
      desserts: v("Shrikhand", "Basundi", "Mohanthal", "Ghewar", "Malpua", "Churma Ladoo", "Mawa Kachori", "Gulab Jamun", "Jalebi", "Doodh Pak", "Sutarfeni"),
    },
  },
  {
    key: "punjabi-mughlai",
    label: "Punjabi & Mughlai",
    emoji: "👑",
    blurb: "Royal Mughlai kebabs and curries alongside hearty Punjabi dhaba favourites.",
    courses: {
      drinks: v("Sweet Lassi", "Kesar Doodh", "Rooh Afza Falooda", "Thandai", "Phirni Shots"),
      starters: [
        ...v("Paneer Malai Tikka", "Soya Chaap Tandoori", "Dahi Ke Sholay", "Tandoori Mushroom", "Amritsari Aloo Kulcha Bites"),
        ...n("Galouti Kebab", "Kakori Kebab", "Mutton Burra", "Chicken Reshmi Kebab", "Tandoori Pomfret", "Tangri Kebab", "Murgh Malai Tikka"),
      ],
      main: [
        ...v("Dal Makhani", "Shahi Paneer", "Paneer Pasanda", "Navratan Korma", "Malai Kofta", "Veg Handi", "Kadhai Paneer"),
        ...n("Butter Chicken", "Murgh Musallam", "Nihari Gosht", "Mutton Korma", "Rogan Josh", "Haleem", "Chicken Changezi", "Keema Kaleji"),
      ],
      breads: [
        ...v("Sheermal", "Rumali Roti", "Butter Naan", "Kulcha", "Zafrani Pulao", "Veg Dum Biryani"),
        ...n("Lucknowi Mutton Biryani", "Chicken Dum Biryani", "Yakhni Pulao"),
      ],
      live: [...v("Live Tandoor", "Kulcha Counter", "Jalebi Counter", "Rabri Counter"), ...n("Live Seekh Kebab Grill", "Galouti Kebab with Ulte Tawe Ka Paratha")],
      desserts: v("Shahi Tukda", "Phirni", "Kheer", "Gajar Halwa", "Sheer Khurma", "Kulfi", "Zarda", "Double Ka Meetha", "Jalebi with Rabri"),
    },
  },
  {
    key: "bengali-east",
    label: "Bengali & East Indian",
    emoji: "🐟",
    blurb: "Bengali, Odia and Assamese flavours, delicate, mustardy and deeply comforting.",
    courses: {
      drinks: v("Aam Pora Shorbot", "Gondhoraj Ghol", "Lassi", "Daab Shorbot", "Jaljeera"),
      starters: [...v("Beguni", "Mochar Chop", "Phuchka", "Aloo Kabli", "Veg Cutlet", "Dhokar Dalna Bites"), ...n("Fish Fry Kolkata Style", "Chicken Kasha Cutlet", "Mutton Chop", "Prawn Cutlet")],
      main: [
        ...v("Shukto", "Chholar Dal", "Aloo Posto", "Dhokar Dalna", "Paneer Kosha", "Cholar Dal with Coconut", "Begun Bhaja", "Dalma (Odia)", "Potol Posto"),
        ...n("Shorshe Ilish", "Chingri Malaikari", "Kosha Mangsho", "Macher Jhol", "Kolkata Chicken Curry", "Bhetki Paturi", "Mutton Kosha", "Egg Kosha"),
      ],
      breads: [...v("Luchi", "Basanti Pulao", "Steamed Rice", "Radhaballabhi", "Khichuri"), ...n("Kolkata Biryani", "Chicken Biryani with Aloo")],
      live: v("Phuchka Counter", "Kathi Roll Station", "Luchi Alur Dom", "Jhalmuri Counter", "Telebhaja Station"),
      desserts: v("Rosogolla", "Sandesh", "Mishti Doi", "Rasmalai", "Pantua", "Chomchom", "Payesh", "Nolen Gur Sandesh", "Malpua", "Chhena Poda"),
    },
  },
  {
    key: "hyderabadi",
    label: "Hyderabadi",
    emoji: "🍲",
    blurb: "Dum-cooked biryanis, slow-simmered curries and the legendary Hyderabadi feast.",
    courses: {
      drinks: v("Irani Chai", "Sharbat-e-Rooh Afza", "Falooda", "Jaljeera", "Badam Milk"),
      starters: [...v("Paneer Tikka Hyderabadi", "Veg Seekh", "Gobi 65", "Mirchi Bajji"), ...n("Chicken 65", "Apollo Fish", "Pathar Ka Gosht", "Hyderabadi Kebab", "Mutton Shami Kebab")],
      main: [
        ...v("Mirchi Ka Salan", "Bagara Baingan", "Dalcha", "Khatti Dal", "Paneer Hyderabadi", "Tamatar Ka Kut"),
        ...n("Hyderabadi Haleem", "Mutton Dalcha", "Chicken Hyderabadi", "Gongura Mutton", "Khubani Chicken", "Egg Masala"),
      ],
      breads: [...v("Veg Dum Biryani", "Bagara Rice", "Sheermal", "Rumali Roti", "Tahari"), ...n("Hyderabadi Dum Ka Chicken Biryani", "Hyderabadi Mutton Biryani", "Egg Biryani")],
      live: [...v("Irani Chai Station", "Live Dosa"), ...n("Live Biryani Handi", "Haleem Counter", "Live Kebab Grill")],
      desserts: v("Double Ka Meetha", "Khubani Ka Meetha", "Qubani Ka Meetha with Ice Cream", "Sheer Khurma", "Gil-e-Firdaus", "Phirni"),
    },
  },
  {
    key: "goan-coastal",
    label: "Goan & Coastal",
    emoji: "🌴",
    blurb: "Sun-soaked Goan, Konkani and Mangalorean flavours with fresh seafood and coconut.",
    courses: {
      drinks: v("Kokum Sherbet", "Feni-style Mocktail", "Tender Coconut Cooler", "Solkadhi", "Sol Kadi Shots"),
      starters: [...v("Cutlet Pav", "Mushroom Xacuti Bites", "Banana Fritters", "Onion Rings"), ...n("Prawn Rechead", "Goan Fish Fry", "Chicken Cafreal", "Calamari Rings", "Crab Cakes")],
      main: [
        ...v("Vegetable Xacuti", "Alsande Tonak", "Goan Dal", "Mushroom Caldin", "Bhaji Usli"),
        ...n("Goan Fish Curry", "Pork Vindaloo", "Chicken Xacuti", "Prawn Balchao", "Sorpotel", "Crab Masala", "Kingfish Rava Fry"),
      ],
      breads: [...v("Coconut Rice", "Steamed Rice", "Sannas", "Poi Bread", "Pao"), ...n("Goan Prawn Pulao", "Chicken Biryani Goan Style")],
      live: [...v("Pao Bhaji Counter", "Coconut Pancakes"), ...n("Live Seafood Grill", "Prawn Rava Fry Counter")],
      desserts: v("Bebinca", "Dodol", "Serradura", "Coconut Ladoo", "Neureos", "Patoleo", "Baath Cake", "Ice Cream with Jaggery"),
    },
  },
  {
    key: "street-food",
    label: "Indian Street Food",
    emoji: "🥘",
    blurb: "All the chaat, tawa and snack counters from Indian streets, live and sizzling.",
    courses: {
      drinks: v("Masala Soda", "Jaljeera", "Sugarcane Juice", "Kala Khatta Gola", "Lassi", "Nimbu Pani"),
      starters: v("Pani Puri", "Sev Puri", "Bhel Puri", "Dahi Puri", "Samosa Chaat", "Papdi Chaat", "Dahi Vada", "Aloo Tikki", "Kachori", "Vada Pav", "Dabeli", "Ragda Pattice"),
      main: v("Pav Bhaji", "Chole Bhature", "Misal Pav", "Pao Bhaji Fondue", "Rajma Chawal", "Kadhi Chawal", "Chole Kulche", "Veg Frankie", "Kathi Rolls"),
      live: [...v("Pani Puri Station", "Tawa Pulao", "Momos Counter", "Frankie Counter", "Live Jalebi", "Kulfi Counter", "Maggi Counter", "Sandwich Station"), ...n("Egg Roll Counter", "Chicken Kathi Roll", "Kebab Paratha Counter")],
      desserts: v("Kulfi Falooda", "Jalebi Rabri", "Gola (Ice Gola)", "Rabdi", "Chocolate Paan", "Ice Cream Sandwich", "Hot Jalebi"),
    },
  },
  {
    key: "chinese",
    label: "Chinese & Indo-Chinese",
    emoji: "🥡",
    blurb: "Wok-fired Indo-Chinese favourites and classic Chinese, cooked live in the wok.",
    courses: {
      drinks: v("Iced Lemon Tea", "Lychee Cooler", "Green Tea", "Virgin Mojito", "Peach Iced Tea"),
      starters: [
        ...v("Veg Spring Rolls", "Veg Manchurian Dry", "Crispy Corn", "Chilli Paneer Dry", "Honey Chilli Potato", "Veg Dimsums", "Veg Momos", "Gobi Manchurian", "Crispy Veg", "Baby Corn Salt & Pepper"),
        ...n("Chilli Chicken Dry", "Chicken Lollipop", "Chicken Dimsum", "Prawns in Garlic", "Fish in Chilli Garlic", "Chicken Satay", "Drums of Heaven"),
      ],
      main: [
        ...v("Veg Manchurian Gravy", "Chilli Paneer Gravy", "Veg in Hot Garlic Sauce", "Veg Thai Curry", "Stir-fried Greens", "Mushroom in Black Bean Sauce", "Tofu in Szechuan Sauce"),
        ...n("Chilli Chicken Gravy", "Kung Pao Chicken", "Chicken in Black Bean Sauce", "Sweet & Sour Prawns", "Fish in Hot Garlic"),
      ],
      breads: [...v("Veg Hakka Noodles", "Veg Fried Rice", "Schezwan Noodles", "Burnt Garlic Rice", "Singapore Noodles", "Triple Schezwan Rice"), ...n("Chicken Hakka Noodles", "Chicken Fried Rice", "Egg Fried Rice", "Prawn Fried Rice")],
      live: v("Live Wok Station", "Live Momos Steamer", "Live Noodles Station", "Dimsum Counter"),
      desserts: v("Date Pancake with Ice Cream", "Honey Noodles with Ice Cream", "Fried Ice Cream", "Darsaan", "Lychee Pudding", "Mango Pudding"),
    },
  },
  {
    key: "italian",
    label: "Italian",
    emoji: "🍝",
    blurb: "Hand-tossed pizzas, fresh pastas and antipasti straight from the Italian table.",
    courses: {
      drinks: v("Italian Soda", "Virgin Sangria", "Iced Peach Tea", "Lemonade Basil", "Cold Coffee", "Affogato Shots"),
      starters: [
        ...v("Bruschetta Pomodoro", "Garlic Bread with Cheese", "Caprese Skewers", "Stuffed Mushrooms", "Arancini", "Mozzarella Sticks", "Minestrone Soup", "Caesar Salad", "Antipasto Platter", "Jalapeño Cheese Poppers"),
        ...n("Chicken Caesar Salad", "Prosciutto Melon Skewers", "Garlic Prawns", "Chicken Wings Italian Herb"),
      ],
      main: [
        ...v("Penne Arrabbiata", "Fettuccine Alfredo", "Spaghetti Aglio e Olio", "Lasagna Verdure", "Mushroom Risotto", "Pesto Pasta", "Penne Pink Sauce", "Gnocchi in Sage Butter", "Baked Ravioli", "Margherita Pizza", "Veg Supreme Pizza"),
        ...n("Spaghetti Bolognese", "Chicken Alfredo", "Chicken Lasagna", "Pepperoni Pizza", "Chicken Parmigiana", "Seafood Linguine"),
      ],
      breads: v("Garlic Focaccia", "Ciabatta", "Breadsticks", "Herb Rice", "Cheese Garlic Bread"),
      live: [...v("Live Pasta Station", "Live Wood-fired Pizza", "Risotto Station", "Bruschetta Bar"), ...n("Live Pasta with Chicken")],
      desserts: v("Tiramisu", "Panna Cotta", "Cannoli", "Gelato Counter", "Affogato", "Chocolate Lava Cake", "Cassata", "Zeppole"),
    },
  },
  {
    key: "mexican",
    label: "Mexican",
    emoji: "🌮",
    blurb: "Tacos, burritos, nachos and zesty salsas with a lively Mexican fiesta feel.",
    courses: {
      drinks: v("Virgin Margarita", "Jamaica (Hibiscus Cooler)", "Horchata", "Watermelon Agua Fresca", "Mango Chilli Cooler", "Virgin Piña Colada"),
      starters: [
        ...v("Nachos with Salsa & Guacamole", "Cheese Quesadilla", "Jalapeño Poppers", "Corn Esquites", "Bean Taquitos", "Loaded Nachos", "Guacamole & Totopos", "Stuffed Jalapeños"),
        ...n("Chicken Quesadilla", "Chicken Flautas", "Buffalo Wings", "Shrimp Cocktail Mexicana"),
      ],
      main: [
        ...v("Veg Burrito", "Bean & Cheese Enchiladas", "Veg Fajitas", "Chilli Sin Carne", "Mexican Rice Bowl", "Veg Tacos", "Stuffed Bell Peppers", "Tostadas", "Burrito Bowl"),
        ...n("Chicken Burrito", "Chicken Fajitas", "Beef Tacos", "Carnitas", "Chicken Enchiladas Verde", "Fish Tacos"),
      ],
      breads: v("Mexican Rice", "Cilantro Lime Rice", "Refried Beans", "Tortillas", "Pico de Gallo Rice"),
      live: [...v("Live Taco Station", "Burrito Bowl Counter", "Nachos Bar", "Quesadilla Grill"), ...n("Live Fajita Sizzler")],
      desserts: v("Churros with Chocolate", "Tres Leches Cake", "Flan", "Sopapillas", "Mexican Hot Chocolate Shots", "Fried Ice Cream"),
    },
  },
  {
    key: "continental",
    label: "Continental & Mediterranean",
    emoji: "🥗",
    blurb: "European classics, grills and Mediterranean mezze for refined plated or buffet dining.",
    courses: {
      drinks: v("Cucumber Mint Cooler", "Blue Lagoon", "Virgin Mojito", "Iced Tea Peach", "Berry Smoothie Shots"),
      starters: [
        ...v("Hummus with Pita", "Falafel", "Greek Salad", "Cream of Mushroom Soup", "Stuffed Mushrooms", "Tabbouleh", "Bruschetta", "Cheese Platter", "Baba Ganoush", "Caesar Salad"),
        ...n("Chicken Skewers", "Grilled Prawns", "Chicken Shawarma Bites", "Smoked Salmon Canapés", "Chicken Tenders"),
      ],
      main: [
        ...v("Veg Au Gratin", "Grilled Vegetables with Herb Rice", "Mac & Cheese", "Veg Stroganoff", "Mushroom Stroganoff", "Spinach Ricotta Cannelloni", "Stuffed Zucchini"),
        ...n("Grilled Chicken in Mushroom Sauce", "Chicken Stroganoff", "Grilled Fish with Lemon Butter", "Herb Roast Chicken", "Lamb Shawarma Platter", "BBQ Ribs"),
      ],
      breads: v("Mashed Potatoes", "Herb Roasted Potatoes", "Garlic Butter Rice", "Pita Bread", "Dinner Rolls", "Buttered Vegetables"),
      live: [...v("Live Salad Bar", "Shawarma Wrap Counter", "Live Crepe Station", "Mezze Bar"), ...n("Live Grill Station", "Carving Station")],
      desserts: v("Chocolate Mousse", "Crème Brûlée", "Apple Pie with Ice Cream", "Cheesecake", "Fruit Tart", "Brownie with Ice Cream", "Baklava", "Opera Cake"),
    },
  },
  {
    key: "asian",
    label: "Thai & Pan-Asian",
    emoji: "🍜",
    blurb: "Thai curries, sushi, ramen and Pan-Asian flavours with fragrant herbs and fresh heat.",
    courses: {
      drinks: v("Thai Iced Tea", "Lemongrass Cooler", "Lychee Soda", "Coconut Water", "Bubble Tea Shots"),
      starters: [
        ...v("Tom Kha Soup", "Veg Sushi Rolls", "Edamame", "Thai Spring Rolls", "Veg Gyoza", "Som Tam Salad", "Tempura Vegetables", "Corn Cakes"),
        ...n("Chicken Satay", "Tom Yum Prawn Soup", "Salmon Sushi", "Chicken Gyoza", "Tempura Prawns", "Thai Fish Cakes"),
      ],
      main: [
        ...v("Thai Green Curry (Veg)", "Thai Red Curry (Veg)", "Pad Thai (Veg)", "Teriyaki Tofu", "Veg Ramen", "Massaman Veg Curry", "Pad See Ew Veg"),
        ...n("Thai Green Curry Chicken", "Pad Thai Chicken", "Chicken Katsu Curry", "Teriyaki Chicken", "Prawn Panang Curry", "Chicken Ramen", "Tom Yum Fried Rice"),
      ],
      breads: [...v("Jasmine Rice", "Veg Fried Rice Thai Basil", "Sticky Rice", "Pad Thai Noodles", "Soba Noodles"), ...n("Thai Basil Chicken Rice", "Chicken Yakisoba")],
      live: [...v("Live Sushi Counter", "Live Pad Thai Station", "Dimsum Steamer", "Ramen Bar"), ...n("Teppanyaki Counter")],
      desserts: v("Mango Sticky Rice", "Coconut Ice Cream", "Matcha Cheesecake", "Mochi Assortment", "Thai Tapioca Pudding", "Banana Fritters with Honey"),
    },
  },
];
