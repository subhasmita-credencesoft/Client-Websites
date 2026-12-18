import type { AssetKey } from './assets';

export interface Experience {
  slug: string;
  title: string;
  tag: string;
  when: string;
  blurb: string;
  details: string[];
  image: AssetKey;
  position: string;
}

/** Distances are approximate. Festival dates vary every year. */
export const EXPERIENCES: Experience[] = [
  {
    slug: 'sunrise-puri-beach',
    title: 'Sunrise at Puri Beach',
    tag: 'On your doorstep',
    when: 'Early morning',
    blurb: 'Walk down from Baliapanda as the sky turns gold. Fishermen haul in their nets, the surf is cool and the beach is nearly empty.',
    details: ['Short walk from the hotel', 'Best before 7 am', 'Bring a light layer for the sea breeze'],
    image: 'destination1',
    position: '62%',
  },
  {
    slug: 'jagannath-darshan',
    title: 'Shree Jagannath Temple',
    tag: 'Spiritual heart of Puri',
    when: 'Morning or evening',
    blurb: 'One of the four Char Dham pilgrimage sites. Pilgrims, priests and the famous Grand Road bazaar make the whole neighbourhood feel alive.',
    details: ['Short auto or cab ride', 'Entry to the inner temple is restricted to Hindus', 'Mobile phones and bags are not allowed inside'],
    image: 'destination3',
    position: '40%',
  },
  {
    slug: 'konark-sun-temple',
    title: 'Konark Sun Temple',
    tag: 'UNESCO World Heritage',
    when: 'Half day · ≈ 35 km',
    blurb: 'A 13th-century chariot of stone, carved with wheels, horses and dancers. Take the scenic Marine Drive there and back.',
    details: ['Roughly an hour each way', 'Early morning is the coolest', 'Combine with Chandrabhaga Beach'],
    image: 'destination3',
    position: '55%',
  },
  {
    slug: 'chilika-lake',
    title: 'Chilika Lake boat ride',
    tag: 'Birds and dolphins',
    when: 'Full day · ≈ 50 km',
    blurb: "Asia's largest brackish-water lagoon. Glide past fishing villages and look for Irrawaddy dolphins and, in winter, migratory birds.",
    details: ['Best from November to February', 'Boats leave from Satapada', 'Carry sun protection'],
    image: 'destination1',
    position: '50%',
  },
  {
    slug: 'raghurajpur-artisans',
    title: 'Raghurajpur heritage village',
    tag: 'Pattachitra and palm-leaf art',
    when: 'Half day · ≈ 14 km',
    blurb: 'Every house is a studio. Watch artisans paint pattachitra scrolls and engrave palm-leaf manuscripts, then take a piece home.',
    details: ['Meet the artists at work', 'Fair prices if you ask directly', 'Great for gifts'],
    image: 'destination2',
    position: '50%',
  },
  {
    slug: 'odia-flavours',
    title: 'Odia flavours',
    tag: 'Eat like a local',
    when: 'Any time of day',
    blurb: 'Dalma, fresh seafood and chhena poda, a baked cheese dessert. Ask the front desk for places locals actually eat.',
    details: ['Temple Mahaprasad is a Puri tradition', 'Seafood is freshest near the beach', 'Room service available at the hotel'],
    image: 'destination2',
    position: '50%',
  },
  {
    slug: 'rath-yatra',
    title: 'Rath Yatra',
    tag: 'The great chariot festival',
    when: 'June or July · dates vary',
    blurb: "Giant wooden chariots roll down Grand Road in one of India's biggest festivals. Rooms fill up months ahead, so plan early.",
    details: ['Book as early as you can', 'Expect very large crowds', 'Ask us about travel on the day'],
    image: 'destination3',
    position: '50%',
  },
  {
    slug: 'marine-drive',
    title: 'Marine Drive road trip',
    tag: 'Puri to Konark by the sea',
    when: 'Half day',
    blurb: 'A ribbon of coastal road lined with casuarina trees and empty beaches. Stop wherever the view makes you.',
    details: ['Ask for a cab with a driver', 'Pack water and snacks', 'Golden hour is best'],
    image: 'destination1',
    position: '50%',
  },
];

export interface StoryStep {
  time: string;
  title: string;
  text: string;
  image: AssetKey;
  position: string;
}

export const STORY: StoryStep[] = [
  {
    time: '06:00',
    title: 'Sunrise on the sand',
    text: 'A short walk from the hotel to Puri Beach. The sky turns gold, fishermen head out and the sea is yours.',
    image: 'destination1',
    position: '62%',
  },
  {
    time: '09:00',
    title: 'Darshan at Shree Jagannath',
    text: "Hop in an auto to Grand Road and the 12th-century temple, the spiritual heart of Puri.",
    image: 'destination3',
    position: '40%',
  },
  {
    time: '13:00',
    title: 'Konark and beyond',
    text: "Follow Marine Drive to the Sun Temple, or turn inland to Raghurajpur's painting village.",
    image: 'destination3',
    position: '55%',
  },
  {
    time: '19:00',
    title: 'Evenings by the sea',
    text: 'Come home to dinner, room service and the sea breeze at Baliapanda. Tomorrow, do it all again.',
    image: 'destination2',
    position: '50%',
  },
];
