export type NewsArticle = {
  slug: string;
  title: string;
  date: string;
  author: string;
  category: string;
  imageId: string;
  content: string;
};

export const newsData: NewsArticle[] = [
  {
    slug: 'new-cardiology-wing',
    title: 'MediConnect Hub Opens State-of-the-Art Cardiology Wing',
    date: '2024-07-15',
    author: 'Dr. Emily Carter',
    category: 'Hospital News',
    imageId: 'news-1',
    content: `MediConnect Hub is thrilled to announce the grand opening of its new Cardiology Wing, a facility designed to provide the highest level of cardiovascular care. Equipped with the latest diagnostic and treatment technologies, the wing is staffed by a team of renowned cardiologists and specialized nurses. "This expansion represents our commitment to fighting heart disease, the leading cause of death globally," said Dr. Emily Carter, Chief of Cardiology. "We can now offer more advanced procedures, reduce wait times, and improve patient outcomes." The new wing features hybrid operating rooms, advanced cardiac imaging systems, and a dedicated cardiac rehabilitation center. Patients will benefit from a more integrated and patient-centric approach to heart health. The project was funded through a combination of hospital investment and generous community donations, reflecting a shared vision for a healthier future. The opening ceremony was attended by local dignitaries and community leaders who praised the hospital's forward-thinking initiatives.`,
  },
  {
    slug: 'breakthrough-in-research',
    title: 'Research Team at MediConnect Hub Announces Breakthrough in Diabetes Research',
    date: '2024-07-10',
    author: 'Dr. Ben Hauser',
    category: 'Research',
    imageId: 'news-2',
    content: `A research team at MediConnect Hub's Research Institute has published a groundbreaking study in the New England Journal of Medicine, detailing a novel approach to managing Type 2 diabetes. The study focuses on a new class of drugs that not only control blood sugar but also promote the regeneration of pancreatic beta cells. "We are on the cusp of a paradigm shift in how we treat diabetes," explained lead researcher Dr. Ben Hauser. "Instead of just managing symptoms, we may soon be able to reverse some of the underlying damage caused by the disease." The research, which has been ongoing for five years, involved a multi-center trial with over 500 participants. The results showed a significant improvement in pancreatic function and a reduction in the need for insulin injections among a majority of participants. The next phase of research will involve larger-scale clinical trials to confirm these findings and explore long-term effects. This breakthrough offers new hope to millions of people living with diabetes worldwide.`,
  },
  {
    slug: 'community-health-fair-success',
    title: 'Annual Community Health Fair A Resounding Success',
    date: '2024-06-28',
    author: 'Jane Doe',
    category: 'Community',
    imageId: 'news-3',
    content: `The MediConnect Hub's annual Community Health Fair, held last Saturday, attracted a record number of attendees. Over 2,000 community members participated in the event, which offered free health screenings, educational workshops, and family-friendly activities. "Our goal is to empower our community with the knowledge and tools they need to lead healthier lives," said Jane Doe, Director of Community Outreach. "Events like this are crucial for preventative care and building strong community relationships." Screenings for blood pressure, cholesterol, and glucose levels were among the most popular services. The fair also featured workshops on nutrition, mental wellness, and exercise, led by MediConnect Hub's top healthcare professionals. Local partners, including fitness centers and organic food markets, also participated, providing a holistic view of health and wellness. The positive feedback has been overwhelming, and plans are already underway for next year's event to be even bigger and better.`,
  },
  {
    slug: 'geriatric-care-program',
    title: 'New Geriatric Care Program Launched to Support Aging Population',
    date: '2024-06-15',
    author: 'Dr. Robert Miller',
    category: 'New Services',
    imageId: 'news-4',
    content: `In response to the growing needs of our aging population, MediConnect Hub has launched a comprehensive Geriatric Care Program. This interdisciplinary program is designed to provide specialized, coordinated care for older adults, focusing on maintaining independence and quality of life. "Caring for older adults requires a unique approach that considers their complex health needs, from chronic disease management to mobility and cognitive function," stated Dr. Robert Miller, the program's director. The program brings together geriatricians, nurses, physical therapists, and social workers to create personalized care plans for each patient. Services include comprehensive geriatric assessments, fall prevention clinics, memory care support, and coordination of home care services. The program aims to reduce hospital readmissions and help seniors age safely and comfortably in their own homes. It's a holistic approach that supports not only the patients but also their families and caregivers.`,
  },
  {
    slug: 'telehealth-expansion',
    title: 'MediConnect Hub Expands Telehealth Services for Greater Accessibility',
    date: '2024-05-30',
    author: 'Sarah Chen',
    category: 'Technology',
    imageId: 'news-5',
    content: `MediConnect Hub is significantly expanding its telehealth platform to provide more convenient and accessible healthcare options for patients. The expansion includes virtual consultations for over 20 different specialties, remote patient monitoring for chronic conditions, and a secure patient portal for managing appointments and medical records. "Telehealth is no longer just a convenience; it's an essential part of modern healthcare delivery," said Sarah Chen, Chief Information Officer. "This expansion allows us to reach patients who may have difficulty traveling to the hospital, whether due to distance, mobility issues, or busy schedules." The upgraded platform features a user-friendly interface, enhanced security protocols, and integration with wearable health devices. Patients can now have follow-up appointments, medication management consultations, and even urgent care visits from the comfort of their homes. The initiative is part of MediConnect Hub's broader strategy to leverage technology to improve patient experience and health outcomes.`,
  },
];
