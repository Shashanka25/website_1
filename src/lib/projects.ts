import { photo } from './photos';

export const categories = ['Residential', 'Commercial', 'Interior', 'Cultural'] as const;
export type Category = (typeof categories)[number];

export type Project = {
  title: string;
  category: Category;
  /** Shown after the category: a place or a year. */
  detail: string;
  image: string;
  alt: string;
};

/** The first four are also on the home page. */
export const projects: Project[] = [
  {
    title: 'Villa Aether',
    category: 'Residential',
    detail: 'Malibu',
    image: photo('1613490493576-7fde63acd811'),
    alt: 'White two-storey villa with a swimming pool',
  },
  {
    title: 'The Nexus',
    category: 'Commercial',
    detail: 'London',
    image: photo('1431576901776-e539bd916ba2'),
    alt: 'Glass office towers seen from the ground',
  },
  {
    title: 'Obsidian House',
    category: 'Interior',
    detail: 'New York',
    image: photo('1618221195710-dd6b41faaea6'),
    alt: 'Living room in warm, dark tones',
  },
  {
    title: 'Lumina Pavilion',
    category: 'Cultural',
    detail: 'Tokyo',
    image: photo('1487958449943-2429e8be8625'),
    alt: 'Angular white facade against the sky',
  },
  {
    title: 'The Glass Pavilion',
    category: 'Residential',
    detail: '2023',
    image: photo('1512917774080-9991f1c4c750'),
    alt: 'Low white house with glass walls beside a pool',
  },
  {
    title: 'Aura Headquarters',
    category: 'Commercial',
    detail: '2022',
    image: photo('1497366216548-37526070297c'),
    alt: 'Bright office corridor',
  },
  {
    title: 'Apex Museum of Arts',
    category: 'Cultural',
    detail: '2024',
    image: photo('1518005020951-eccb494ad742'),
    alt: 'Curved facade of a modern museum',
  },
  {
    title: 'Residence 04',
    category: 'Interior',
    detail: '2021',
    image: photo('1556911220-bff31c812dba'),
    alt: 'Minimalist white kitchen',
  },
];
