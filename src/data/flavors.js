import cola from '../assets/cutout/cola.webp'
import orange from '../assets/cutout/orange.webp'
import berry from '../assets/cutout/strawberry.webp'
import mango from '../assets/cutout/mango.webp'
import diet from '../assets/cutout/diet.webp'
import citrus from '../assets/cutout/lemon.webp'
import guava from '../assets/cutout/guava.webp'

// Single source of truth for every flavour: its id/section anchor,
// display copy, pack info and its two-tone brand colour.
// The colour pair drives the page's flavour-reactive accent system.
export const flavors = [
  {
    id: 'colasec',
    nav: 'YOW! Cola',
    name: 'YOW! Cola',
    tag: 'The original',
    desc: 'A drink that requires no formal introduction. The familiar taste you all know and love in a can you’ve never seen before.',
    pack: '24 × 330ml',
    image: cola,
    accent: '#A11519',
    soft: '#FBD9C4',
  },
  {
    id: 'orangesec',
    nav: 'YOW! Orange',
    name: 'YOW! Citrus — Orange',
    tag: 'Fan favourite',
    desc: 'We all know it takes two to Tango and so our Yo! Citrus range features two fantastic flavours. The orange is a fan favourite that will get your taste buds dancing with joy!',
    pack: '24 × 330ml',
    image: orange,
    accent: '#D04800',
    soft: '#FFDBAE',
  },
  {
    id: 'berrysec',
    nav: 'YOW! Berry',
    name: 'YOW! Berry',
    tag: 'Strawberry flavour',
    desc: 'The strawberry flavoured fizz that will have your tastebuds in a tizz!',
    pack: '24 × 330ml',
    image: berry,
    accent: '#C81E3F',
    soft: '#FFD3DC',
  },
  {
    id: 'mangosec',
    nav: 'YOW! Mango',
    name: 'YOW! Mango',
    tag: 'Exotic sweetness',
    desc: 'No need to wait for mango season to enjoy this exotic drink. Enjoy the sweetness of summer in every sip!',
    pack: '24 × 330ml',
    image: mango,
    accent: '#DE8A00',
    soft: '#FFE6B0',
  },
  {
    id: 'citrussec',
    nav: 'YOW! Lemon',
    name: 'YOW! Citrus — Lemon & Lime',
    tag: 'Leader of the range',
    desc: 'This is the leader of the citrus range. The perfect blend of lemon and lime makes this flavour refreshing on its own but even better when used as a mixer for mocktails.',
    pack: '24 × 330ml',
    image: citrus,
    accent: '#5E9E1F',
    soft: '#E9F6C2',
  },
  {
    id: 'dietsec',
    nav: 'YOW! Diet',
    name: 'YOW! Diet — Cola',
    tag: 'Low / no calorie',
    desc: 'All the taste without the sugar. A low/no calorie alternative to the iconic cola can.',
    pack: '24 × 330ml',
    image: diet,
    accent: '#1A1613',
    soft: '#DCD9D6',
  },
  {
    id: 'guavasec',
    nav: 'YOW! Guava',
    name: 'YOW! Guava',
    tag: 'Sunshine in a sip',
    desc: 'Bursting with the lush, juicy flavor of ripe pink guava and a playful pop of effervescence, this refreshing drink is sunshine in a sip',
    pack: '24 × 330ml',
    image: guava,
    accent: '#D6417A',
    soft: '#FBD9E6',
  },
]
