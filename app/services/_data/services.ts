/** One PATh service: its page and the summary shown wherever services are listed. */
export type Service = {
  title: string;
  href: string;
  excerpt: string;
  /** One sentence for search results, which cut off at about 160 characters. */
  metaDescription: string;
};

/** Every service page, in the order the services index lists them. */
export const SERVICES: Service[] = [
  {
    title: "NRP's Collaboration with PATh",
    href: '/services/nrp/',
    metaDescription:
      'How PATh and the National Research Platform (NRP) work together to build open cyberinfrastructure and expand services for US academic research.',
    excerpt:
      "PATh and National Research Platform (NRP) collaborate and share a common mission to build open cyberinfrastructure and expand services for scientific research affiliated with US academic institutions. Both projects are supported by the National Science Foundation (NSF)\u2019s Office of Advanced Cyberinfrastructure (OAC) award.",
  },
  {
    title: 'PATh Facility Credit Accounts',
    href: '/services/credit-accounts/',
    metaDescription:
      'PATh credit accounts give NSF-funded researchers computing capacity on the PATh Facility, as part of the PATh fabric of capacity services.',
    excerpt:
      'The Partnership to Advance Throughput Computing (PATh) project is funded by the NSF to advance High Throughput Computing (HTC) and its impact on research and education. To achieve this goal, PATh operates a fabric of capacity services that ranges from Research Computing Facilitation to Access Points capable of managing distributed HTC workloads. PATh has added to its fabric of services support for capacity credit accounts.',
  },
  {
    title: 'Meet the Facilitation Team',
    href: '/services/facilitation/',
    metaDescription:
      'Meet the PATh Research Computing Facilitators, who help researchers and campuses put distributed High Throughput Computing to work.',
    excerpt:
      'Facilitation Services leverage the CHTC-pioneered principles of Research Computing Facilitation to accelerate dHTC uptake by campus researchers and collaborations via the Open Science Federation and OSG-Operated Access Points, and by campuses and other organizations interested in advancing their own dHTC and dHTC Facilitation capabilities.',
  },
  {
    title: 'Support for CC* Campuses',
    href: '/services/research-computing/',
    metaDescription:
      'PATh and the OSG Consortium help campuses with an NSF Campus Cyberinfrastructure (CC*) award deploy and run their computing and data storage systems.',
    excerpt:
      'Campuses that hold a National Science Foundation Campus Cyberinfrastructure (CC*) award play an important role in supporting open science. PATh and the OSG Consortium support CC* campuses through the deployment and operation of their computing and data storage systems.',
  },
  {
    title: 'Software Development',
    href: '/services/software-development/',
    metaDescription:
      'The PATh Software Development team builds and supports the HTCondor Software Suite (HTCSS) for distributed High Throughput Computing.',
    excerpt:
      'The Software Development Team supports, sustains, and enhances the HTCondor Software Suite (HTCSS) to enable the potential of distributed High Throughput Computing. This suite of software tools includes HTCondor, components to build both on-premise HTCondor compute clusters for use by independent academic, commercial, and government campuses, and components to support the federation of processing and data resources across the OSG.',
  },
  {
    title: 'Production Services',
    href: '/services/production-services/',
    metaDescription:
      'The PATh Production Services team runs the compute, data, identity, monitoring and accounting services that deliver science on OSG Consortium resources.',
    excerpt:
      'The Production Services team, as part of the Fabric of Capacity Services (FoCaS), maintains services essential to delivering science using OSG Consortium resources.  The Compute Management services allow for sharing of computing resources, provisioning pools of computing resources, job execution management. Data Management services provide for serving and pre-placing data in support of workflows. Additionally, services such as identity management, monitoring, and accounting enhance and secure the fabric.',
  },
  {
    title: 'Global Infrastructure Laboratory',
    href: '/services/gil/',
    metaDescription:
      'The Global Infrastructure Lab (GIL) tests and evaluates infrastructure software from inside and outside the partnership for use in PATh services.',
    excerpt:
      'PATh is committed to openness in the science and institutions we support, in innovation of technologies and methodologies, and in interfaces to the broader ecosystem of NSF-funded CI services, especially as the fabric of coordination services evolves. To facilitate ingestion of ideas into HTCSS, and services into FoCaS, the Global Infrastructure Lab (GIL) tests and evaluate infrastructure software from inside and outside the partnership.',
  },
];
