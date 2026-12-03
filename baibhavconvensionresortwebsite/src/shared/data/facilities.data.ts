import { Facility } from '@/types';
import { PROPERTY_FACTS } from '@/config';

export const FACILITIES: Facility[] = [
  {
    icon: 'solar:parking-square-bold',
    title: `Parking for ${PROPERTY_FACTS.parkingVehicles} Vehicles`,
    description:
      `Dedicated parking for over ${PROPERTY_FACTS.parkingVehicles.replace('+', '')} cars plus dedicated bus bays — critical for large weddings and corporate events, with valet capability.`,
    image: '/newedit/Entrance 2.avif',
  },
  {
    icon: 'solar:plug-circle-bold',
    title: 'Full Power Backup',
    description:
      'Complete generator backup across halls, lawns, and rooms so your event or stay is never interrupted.',
    image: '/images/gensetpowerbackup.png',
  },
  {
    icon: 'solar:shield-user-bold',
    title: '24/7 Security',
    description:
      'Round-the-clock trained security, CCTV coverage, and controlled entry points for guest safety and event assets.',
    image: '/newedit/gate front.avif',
  },
  {
    icon: 'solar:bus-bold',
    title: 'Driver Rest Areas',
    description:
      'Comfortable rest areas for drivers and bus crews — a thoughtful touch appreciated by every wedding group.',
    image: '/newedit/Waiting area.avif',
  },
  {
    icon: 'solar:wifi-router-bold',
    title: 'High-Speed Wi-Fi',
    description:
      'Dedicated high-speed internet in rooms and a separate event-grade network for conferences and attendees.',
    image: '/newedit/Warm-Lit Luxury Hotel Corridor.avif',
  },
  {
    icon: 'solar:bell-bold',
    title: '24/7 Front Desk & Room Service',
    description:
      'Round-the-clock reception, concierge, and room service to support late arrivals and early check-outs.',
    image: '/newedit/Reciption.avif',
  },
  {
    icon: 'solar:dishwasher-bold',
    title: 'In-House Kitchen & Catering',
    description:
      'A full in-house kitchen producing on-site catering for every meal — from breakfast buffets to grand banquets.',
    image: '/newedit/Minimal Hotel Refreshment Station.avif',
  },
];
