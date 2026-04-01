
export interface MenuItem {
  id: string;
  name: string;
  bengaliName: string;
  description: string;
  price: string;
  image: string;
  category: 'Fuchkas' | 'Chotpotis' | 'Street Snacks';
  isSpicy?: boolean;
}

export interface EventInfo {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  image: string;
  description: string;
}
