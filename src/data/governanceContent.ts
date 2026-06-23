export interface ProfileItem {
  name: string;
  role?: string;
  organization?: string;
  region?: string;
  bio: string;
  isChair?: boolean;
  isCoChair?: boolean;
}

export const governanceContent = {
  hero: {
    title: "Governance",
    subtitle: "Our health depends on the health of our planet"
  },
  bodies: [
    { name: "N4H Partners", id: "partners" },
    { name: "Steering Committee", id: "steering-committee" },
    { name: "Technical Advisory Group (TAG)", id: "tag" },
    { name: "Multi-Partner Trust Fund Office", id: "mptf" },
    { name: "Secretariat", id: "secretariat" }
  ],
  partners: [
    {
      name: "BMUV",
      description: "BMUV (Federal Ministry for the Environment, Nature Conservation, Nuclear Safety and Consumer Protection) is a cabinet-level ministry of the Federal Republic of Germany. For over 30 years, BMUV has worked to protect the public from environmental toxins, promote raw material efficiency, advance climate action, and safeguard biodiversity and habitats."
    },
    {
      name: "Secretariat of the CBD",
      description: "The Secretariat of the Convention on Biological Diversity (SCBD), based in Montreal, Canada, supports the goals of the Convention signed at the 1992 Earth Summit. It assists governments in implementation, services Conferences of the Parties (COP), and coordinates with international bodies."
    },
    {
      name: "UNDP",
      description: "As the UN lead agency on international development, UNDP works in 170 countries to eradicate poverty, reduce inequality, and build resilience to achieve the Sustainable Development Goals, focusing on sustainable development, governance, and climate resilience."
    },
    {
      name: "UN Environment Programme",
      description: "UNEP is the leading global environmental authority that sets the environmental agenda and promotes sustainable development. It focuses on the three planetary crises: climate change, nature and biodiversity loss, and pollution and waste."
    },
    {
      name: "WOAH",
      description: "The World Organisation for Animal Health (WOAH) is an intergovernmental organisation responsible for improving animal health worldwide. Working with 182 Member states, WOAH coordinates the global response to zoonotic diseases and animal emergencies."
    },
    {
      name: "WHO",
      description: "The World Health Organization (WHO) is the UN specialized agency responsible for promoting public health, preventing disease, and coordinating responses to global health emergencies across 150 field offices."
    },
    {
      name: "IUCN",
      description: "The International Union for Conservation of Nature (IUCN) is a membership Union composed of government and civil society organisations, acting as the global authority on the status of the natural world and measures to safeguard it."
    }
  ],
  steeringCommittee: [
    {
      name: "Natalia Linou",
      organization: "UNDP",
      bio: "Natalia Linou is the Deputy Director of UNDP’s HIV and Health Team. She has worked in global development and health equity for two decades, overseeing UNDP's work on social and environmental determinants of health. She holds a doctoral degree in social epidemiology from the Harvard T.H. Chan School of Public Health."
    },
    {
      name: "Sakhile Silitshena",
      organization: "CBD",
      bio: "Sakhile Silitshena has over 20 years of experience in biodiversity management and is Director of the Division of Science, Society and Futures at the SCBD. She previously led the SCBD Biodiversity unit and holds a Master's degree in Environmental Law."
    },
    {
      name: "Diarmid Campbell-Lendrum",
      organization: "WHO",
      bio: "Diarmid Campbell-Lendrum is the Head of the Climate change, Energy and Air Quality Unit at WHO. With a PhD in vector-borne disease transmission from Oxford, he has been a lead author on multiple IPCC reports."
    },
    {
      name: "Ali Raza Rizvi",
      organization: "IUCN",
      bio: "Ali Raza Rizvi is the Head of Climate Change at IUCN’s Centre for Economy and Finance. He has over 25 years of experience in conservation, livelihoods, disaster risk reduction, and Nature-based Solutions."
    },
    {
      name: "Doreen Robinson",
      organization: "UN Environment Programme",
      bio: "Doreen Robinson is the Head of the Biodiversity and Land Branch at UNEP, overseeing a global portfolio of conservation, land management, and nature-positive food systems programs."
    },
    {
      name: "Elke Steinmetz",
      organization: "BMUV",
      bio: "Elke Steinmetz is the Head of Division for International Cooperation on Biodiversity at the German BMUV. A geographer by education, she has spent her career in NGOs, academia, and government."
    },
    {
      name: "Chadia Wannous",
      organization: "WOAH",
      bio: "Chadia Wannous is the One Health Global Coordinator for WOAH, supporting zoonotic disease prevention, animal health welfare, and environmental integration. She holds a PhD in International Health from Tulane University."
    }
  ] as ProfileItem[],
  tag: [
    {
      name: "Nitish Debnath",
      region: "Bangladesh, Pakistan",
      bio: "A veterinarian trained in animal virology and founding Vice Chancellor of Chattogram Veterinary and Animal Sciences University. Nitish led the establishment of 'One Health Bangladesh' in 2008 and is a member of the High-Level Expert Panel for One Health (OHHLEP)."
    },
    {
      name: "Serge Morand",
      region: "France, Europe",
      bio: "An epidemiologist with extensive field experience studying zoonotic spillovers in Southeast Asia. He is appointed in several international scientific bodies, including the One Health High-Level Expert Panel (OHHLEP)."
    },
    {
      name: "Julius Nziza",
      region: "Rwanda, Africa",
      bio: "For 10 years, Julius was Rwanda coordinator for the USAID PREDICT Project. He has participated in One Health operationalisation in Rwanda since 2011 and researches mountain gorilla disease transmission risks."
    },
    {
      name: "Dr. Pag-yendu M. Yentcharé",
      region: "Canada, Africa",
      bio: "Assistant Professor and Socio-Legal Scholar at the Graduate School of Public and International Affairs at the University of Ottawa. Specialist in biotechnology and international environmental law."
    },
    {
      name: "Andrea Chaves",
      region: "Costa Rica, Central America",
      bio: "Costa Rican disease ecologist working on disease transmission at the human-wildlife interface. She leads community engagement projects and champions women in science."
    },
    {
      name: "Dr. Christina Pettan-Brewer",
      region: "Brazil, South America",
      role: "Co-Chair",
      isChair: true,
      bio: "Associate Professor in Comparative Medicine at the University of Washington. Expert in population health and emerging infectious diseases. Fulbright One Health Scholar, founder of Latin American One Health Networks, and Co-Chair of the N4H Technical Advisory Group."
    },
    {
      name: "Rumbidzai Gondo",
      region: "Zimbabwe, Africa",
      bio: "Research consultant specializing in health policy and sustainability. Previously worked with Doctors Without Borders (MSF) on COVID-19, Ebola, and infectious diseases research."
    },
    {
      name: "Alexandre Caron",
      region: "France, Kenya",
      bio: "Veterinarian and wildlife ecologist with Cirad. Spending 18 years in Zimbabwe and Mozambique, he is currently a Joint Appointee at the International Livestock Research Institute (ILRI) in Nairobi."
    },
    {
      name: "Dr. Katie Woolaston",
      region: "Australia, Oceania",
      role: "Chair / Co-Chair",
      isChair: true,
      bio: "Interdisciplinary researcher, lawyer, and Senior Lecturer at QUT. Expert in international wildlife law and the regulation of human-wildlife relationships. Author of 'Ecological Vulnerability: The Law and Governance of Human-Wildlife Relationships'."
    }
  ] as ProfileItem[],
  mptfo: {
    title: "UN Multi-Partner Trust Fund Office (MPTFO)",
    description: "The United Nations Multi-Partner Trust Fund Office is the only UN entity dedicated to the design and administration of multi-stakeholder pooled financing instruments, supporting over 150 pooled funds. The N4H Fund is administered by the MPTFO, which manages receipt of donor contributions and disbursement of funds."
  },
  secretariat: {
    title: "Secretariat",
    description: "The N4H Secretariat is hosted at the UN Environment Programme (UNEP) in Nairobi, Kenya. It is responsible for the day-to-day management of the initiative, including project planning, operations, communications, monitoring and evaluation, and supporting the Steering Committee."
  }
};
