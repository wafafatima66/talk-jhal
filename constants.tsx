
import { MenuItem, EventInfo } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'f1',
    name: 'Rastar Fuchka',
    bengaliName: 'রাস্তার ফুচকা',
    description: 'Classic crisp hollow shells filled with spiced potato and chickpea mix, served with our signature tangy tamarind water.',
    price: '$7.00',
    image: '/menu_images/fuchka_rastar_1775012437366.png',
    category: 'Fuchkas',
    isSpicy: true
  },
  {
    id: 'f2',
    name: 'Doi Fuchka',
    bengaliName: 'দই ফুচকা',
    description: 'Crispy shells loaded with spiced mix and smothered in thick sweetened yogurt. Sprinkled with sev for the perfect crunch.',
    price: '$9.00',
    image: '/menu_images/fuchka_doi_1775012478315.png',
    category: 'Fuchkas'
  },
  {
    id: 'f3',
    name: 'Breakup Fuchka',
    bengaliName: 'ব্রেকআপ ফুচকা',
    description: 'Extra spicy and fiery fuchka that will bring tears to your eyes, filled with secret naga chili blend.',
    price: '$8.00',
    image: '/menu_images/fuchka_breakup_1775012498014.png',
    category: 'Fuchkas',
    isSpicy: true
  },
  {
    id: 'c1',
    name: 'Shahi Chotpoti',
    bengaliName: 'শাহী চটপটি',
    description: 'A royal take on the classic street food. Warm, spiced yellow pea stew topped with chopped onions, chilies, egg, and crushed fuchka shells.',
    price: '$10.00',
    image: '/menu_images/chotpoti_shahi_1775012575765.png',
    category: 'Chotpotis'
  },
  {
    id: 'c2',
    name: 'Agun Chotpoti',
    bengaliName: 'আগুন চটপটি',
    description: 'A fiery, heat-packed version of our traditional chotpoti for the true spice lovers.',
    price: '$10.00',
    image: '/menu_images/chotpoti_agun_1775012595981.png',
    category: 'Chotpotis',
    isSpicy: true
  },
  {
    id: 's1',
    name: 'Jamai Bou Jhalmuri',
    bengaliName: 'জামাই বউ ঝালমুড়ি',
    description: 'A romantic twist on Dhaka’s famous spiced puffed rice mix, tossed with mustard oil, chanachur, onion, and green chilies.',
    price: '$7.00',
    image: '/menu_images/jhal-muri.png',
    category: 'Street Snacks'
  },
  {
    id: 's2',
    name: 'Pinik Bhelpuri',
    bengaliName: 'পিনিক ভেলপুরি',
    description: 'A tangy, sweet, and spicy street snack made with puffed rice, fresh diced vegetables, and tangy tamarind chutney.',
    price: '$10.00',
    image: '/menu_images/bhelpuri.png',
    category: 'Street Snacks'
  },
  {
    id: 's3',
    name: 'Genjam Luchi chaap',
    bengaliName: 'গেঞ্জ্যাম লুচি ও চাপ',
    description: 'Golden fried luchi bread served with rich, intensely marinated and slow-cooked meat chaap.',
    price: '$15.00',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Puri_-_Digha_-_East_Midnapore_-_2015-05-03_9778.JPG/960px-Puri_-_Digha_-_East_Midnapore_-_2015-05-03_9778.JPG',
    category: 'Street Snacks'
  },
  {
    id: 's4',
    name: 'Chicken Chinese Platter',
    bengaliName: 'চিকেন চাইনিজ প্লাটার',
    description: 'Bangla-Chinese style fried rice served with sizzling chicken chili, fried chicken, and fresh vegetables.',
    price: '$15.00',
    image: '/menu_images/chicken-chinese.png',
    category: 'Street Snacks'
  },
  {
    id: 's5',
    name: 'Beef Chinese Platter',
    bengaliName: 'বিফ চাইনিজ প্লাটার',
    description: 'Hot and flavorful beef chili served perfectly with Bangla-Chinese style fried rice and crispy sides.',
    price: '$16.00',
    image: '/menu_images/beef-chinese-platter.png',
    category: 'Street Snacks'
  },
  {
    id: 's6',
    name: 'Thai Soup & Wonton',
    bengaliName: 'থাই স্যুপ ও ওয়ানটন',
    description: 'A comforting, thick and creamy Thai-style soup served with crispy golden fried wontons.',
    price: '$10.00',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Pork_Steamed_Wontons.jpg/960px-Pork_Steamed_Wontons.jpg',
    category: 'Street Snacks'
  }
];

export const UPCOMING_EVENTS: EventInfo[] = [
  {
    id: 'e1',
    title: 'Winter Pitha Uthshob',
    date: 'February 15, 2025',
    time: '4:00 PM - 10:00 PM',
    location: 'Talk Jhal Frisco',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop',
    description: 'Experience the magic of Bengali winter. We are serving 15+ varieties of Pithas with live Baul music.'
  },
  {
    id: 'e2',
    title: 'Dhaka Night Market',
    date: 'March 10, 2025',
    time: '6:00 PM - Midnight',
    location: '6300 Flyers Way, Frisco',
    image: 'https://images.unsplash.com/photo-1496333031259-dba8d05c4868?q=80&w=1200&auto=format&fit=crop',
    description: 'A tribute to the chaotic beauty of Dhaka streets. Multiple live counters and smoking hot Chaap.'
  }
];
