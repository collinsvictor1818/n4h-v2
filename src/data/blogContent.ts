export interface BlogPostItem {
  slug: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  content: string;
}

export interface BlogContent {
  posts: BlogPostItem[];
}

export const blogContent: BlogContent = {
  posts: [
    {
      slug: "acting-locally-for-global-impact",
      title: "Acting locally, for global impact: marking International Day for Biological Diversity at the Nairobi Safari Walk",
      author: "Nature4 Health",
      date: "25 May 2026",
      excerpt: "What does pandemic prevention look like in practice? It looks like healthy ecosystems, indigenous land rights, and advanced wildlife genetics. Marking the International Day for Biological Diversity 2026 at the Nairobi Safari Walk, UNEP, KWS, and Nature for Health (N4H) showcase how Kenya is leading the shift toward upstream pandemic prevention—stopping outbreaks at the source by protecting the natural world.",
      content: "What does pandemic prevention look like in practice? It looks like healthy ecosystems, indigenous land rights, and advanced wildlife genetics. Marking the International Day for Biological Diversity 2026 at the Nairobi Safari Walk, UNEP, KWS, and Nature for Health (N4H) showcase how Kenya is leading the shift toward upstream pandemic prevention—stopping outbreaks at the source by protecting the natural world.\n\nBy ensuring that environmental monitoring and wildlife protection are linked directly to public health systems, we create a secure front line that benefits local communities first and, by extension, the entire global population. Upstream prevention is more than a strategy—it is a community partnership rooted in nature.",
    },
    {
      slug: "technical-advisory-group-brings-independent-expert-lens",
      title: "Technical Advisory Group (TAG) brings independent expert lens to N4H",
      author: "Maudie Fraser",
      date: "6 Jul 2023",
      excerpt: "Charged with bringing an independent and expert voice to Nature for Health (N4H), the Technical Advisory Group (TAG) is a dynamic and engaging group of people and a significant asset to N4H.",
      content: "Charged with bringing an independent and expert voice to Nature for Health (N4H), the Technical Advisory Group (TAG) is a dynamic and engaging group of people and a significant asset to N4H. Established in October 2022, the TAG is already adding value to N4H's work by asking questions, challenging assumptions and sharing insights. Bringing a wealth of experience and expertise, the mandate of the TAG is to provide technical and strategic advice to the N4H Steering Committee.\n\nComposed of diverse specialists in epidemiology, law, environmental sciences, and veterinary medicine, the TAG ensures that N4H's local projects remain grounded in cutting-edge science and ethical, participatory community models.",
    },
    {
      slug: "global-appetite-for-primary-prevention-revealed",
      title: "Global Appetite for Primary Prevention Revealed",
      author: "Maudie Fraser",
      date: "9 May 2023",
      excerpt: "Over 60 applications for the first phase of the N4H Multi-Partner Trust Fund demonstrate a massive, underserved demand for preventative environmental and health interventions.",
      content: "Over 60 applications for the first phase of the N4H Multi-Partner Trust Fund demonstrate a massive, underserved demand for preventative environmental and health interventions.\n\nFrom remote islands to transboundary watershed alliances, low- and middle-income countries are seeking the resources and coordination mechanisms to establish upstream prevention. This overwhelming response highlights the need for sustained international climate and development financing directed at the environment-health nexus.",
    },
    {
      slug: "advancing-animal-health-agenda-under-one-health",
      title: "Advancing the animal health agenda under One Health",
      author: "Jillian Reichenbach Ott",
      date: "1 May 2023",
      excerpt: "Interview with Chadia Wannous, One Health Global Coordinator, World Organisation for Animal Health (WOAH).",
      content: "In this exclusive interview, Dr. Chadia Wannous, One Health Global Coordinator at WOAH, explains the critical importance of animal health surveillance and wildlife disease reporting systems.\n\n'Zoonotic spillover happens at the interface,' Wannous explains. 'By tracking disease vectors in wildlife and ensuring that veterinary services are integrated into local and national public health responses, we can stop spillovers before they reach human populations. WOAH is proud to support N4H country partners in realizing these preventative linkages.'",
    },
    {
      slug: "championing-implementation-of-preventative-one-health",
      title: "Championing the implementation of preventative One Health",
      author: "Jillian Reichenbach Ott",
      date: "3 Apr 2023",
      excerpt: "Interview with Elke Steinmetz, Head of Division for International Cooperation on Biodiversity at Germany's Federal Ministry (BMUV).",
      content: "Elke Steinmetz shares her vision for Germany's seed funding of N4H. 'We need a complete paradigm shift from treating diseases to protecting ecosystems,' Steinmetz highlights.\n\n'By funding nature restoration, we prevent biodiversity loss and reduce the likelihood of contact between wildlife pathogens and domestic animals. This is the core of upstream pandemic prevention, and Germany is thrilled to catalyze this work through the Multi-Partner Trust Fund.'",
    },
    {
      slug: "facilitating-biodiversity-mainstreaming-one-health",
      title: "Facilitating biodiversity mainstreaming into One Health",
      author: "Jillian Reichenbach Ott",
      date: "23 Mar 2023",
      excerpt: "Interview with Jihyun Lee, Director of Science, Society and Sustainable Futures, Secretariat of the Convention on Biological Diversity.",
      content: "Jihyun Lee discusses how the CBD is working to mainstream biodiversity into health policy frameworks globally. The Convention on Biological Diversity's alignment with One Health principles ensures that biodiversity protection becomes a prerequisite for pandemic prevention strategies.\n\n'Without healthy ecosystems, we cannot have healthy humans or animals,' Lee explains. 'The CBD's framework directly supports N4H's mission by establishing the international normative foundation for these cross-cutting approaches.'",
    },
    {
      slug: "leveraging-potential-nature-based-solutions",
      title: "Leveraging the potential of nature-based solutions",
      author: "Jillian Reichenbach Ott",
      date: "27 Feb 2023",
      excerpt: "Interview with Mr Ali Raza Rizvi, Head of Climate Change at IUCN.",
      content: "Ali Raza Rizvi highlights how nature-based solutions can simultaneously address climate change and pandemic risk reduction. IUCN's work on ecosystem restoration offers a blueprint for how investing in healthy landscapes creates resilient communities and reduces the risk of zoonotic spillover.\n\n'Nature-based solutions aren't just about carbon,' Rizvi explains. 'They're about creating buffers between wildlife and human populations, reducing habitat fragmentation, and building the ecological resilience that keeps dangerous pathogens in check.'",
    },
    {
      slug: "shifting-one-health-agenda-discussion-to-action",
      title: "Shifting the One Health agenda from discussion to action first",
      author: "Jillian Reichenbach Ott",
      date: "22 Feb 2023",
      excerpt: "Interview with William Karesh, EcoHealth Alliance.",
      content: "William Karesh of EcoHealth Alliance calls for urgent, concrete action on pandemic prevention rather than continued planning and deliberation. Drawing on decades of field experience across Southeast Asia and Africa, Karesh argues that community-led approaches to wildlife health monitoring are the most cost-effective means of early detection.\n\n'We have all the knowledge we need,' Karesh argues. 'What we need now is political will and sustained international financing to turn that knowledge into community-level prevention programs.'",
    },
    {
      slug: "nature-first",
      title: "Nature first",
      author: "Guest User",
      date: "5 Dec 2022",
      excerpt: "Interview with Doreen Robinson, Head of Biodiversity at UNEP.",
      content: "Doreen Robinson from UNEP emphasizes that protecting biodiversity is the foundational strategy for preventing future pandemics. As Head of Biodiversity at UNEP, she oversees programs that link ecosystem health directly to human and animal well-being.\n\n'When we protect biodiversity hotspots, we protect the natural barriers that prevent dangerous pathogens from jumping into human populations,' Robinson explains. 'Nature is our first line of defense, and UNEP is committed to ensuring that global environmental governance reflects this reality.'",
    },
    {
      slug: "putting-people-at-the-heart-of-one-health",
      title: "Putting people at the heart of One Health",
      author: "Guest User",
      date: "2 Dec 2022",
      excerpt: "Interview with Mandeep Dhaliwal, Director for the HIV and Health Group at UNDP.",
      content: "Mandeep Dhaliwal stresses the importance of equity and community inclusion in One Health approaches, arguing that pandemic prevention strategies must center the needs and knowledge of local communities.\n\n'One Health without equity is incomplete,' Dhaliwal states. 'Low-income communities often live at the precise interfaces where spillover is most likely—and they are simultaneously the most vulnerable and the most knowledgeable. N4H's country-level approach recognizes this and builds programs that put people, their rights, and their livelihoods at the center.'",
    },
  ],
};
