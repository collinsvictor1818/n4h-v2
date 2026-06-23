export interface ProjectCountry {
  name: string;
  description: string;
  details: string;
  link?: string;
}

export const projectsContent = {
  phase1: {
    title: "Phase 1: Foundation and Learning",
    subtitle: "Reinforcing country resilience in upstream pandemic prevention",
    description: "Following an Expression of Interest (EOI) launched in August 2022, six countries — Ecuador, Ghana, Kenya, Mongolia, Rwanda, and Vietnam — were selected for Phase 1. These countries receive technical support from N4H Partners to implement preventative measures.",
    goals: [
      "Reduce the risk of future zoonotic epidemics and pandemics",
      "Strengthen multi-sectoral governance structures",
      "Implement evidence-based, locally relevant prevention actions",
      "Build capacity for long-term environmental and health resilience",
    ],
    countries: [
      {
        name: "Ecuador",
        description: "Ecuador is one of the most biodiverse countries in the world, but wildlife trafficking and human-wildlife interactions increase the risk of zoonotic diseases.",
        details: "N4H works with the Ministries of Environment, Health, and Agriculture to build an integrated One Health surveillance system, strengthen governance, and develop capacity. The project focuses on five pilot cities (Quito, Guayaquil, Cuenca, Ambato, and Puyo) with results scaled nationwide.",
        link: "https://www.ambiente.gob.ec"
      },
      {
        name: "Ghana",
        description: "Ghana is a hotspot for zoonotic diseases, with risks amplified by land-use changes, wildlife exploitation, livestock expansion, and climate shocks.",
        details: "N4H Ghana works with human, animal, and environmental health partners to implement a One Health approach, strengthen governance, and co-develop policies and interventions to reduce spillover risk.",
        link: "https://www.moh.gov.gh"
      },
      {
        name: "Kenya",
        description: "Kenya’s wildlife-rich savannas, forests, and highlands face growing zoonotic risks due to human-livestock-wildlife interactions, land-use changes, and climate pressures.",
        details: "N4H Kenya works with government, health, and environmental partners to strengthen One Health governance, implement preventative measures, and build local capacity to reduce spillover risk.",
        link: "http://www.health.go.ke"
      },
      {
        name: "Mongolia",
        description: "Mongolia’s biodiversity is under pressure from climate change, human-livestock-wildlife interactions, and past zoonotic outbreaks, including bubonic plague.",
        details: "N4H, in partnership with WOAH and national ministries, strengthens One Health governance, builds capacity, and implements upstream prevention strategies to reduce pandemic risk.",
        link: "https://www.mofa.gov.mn"
      },
      {
        name: "Rwanda",
        description: "Rwanda’s forests and mountain ecosystems are biodiversity hotspots, but land-use changes, human-wildlife interactions, and climate pressures increase zoonotic spillover risk.",
        details: "N4H works with government and local partners to strengthen One Health governance, implement preventive measures, and build capacity for evidence-based, cross-sectoral disease prevention.",
        link: "https://www.moh.gov.rw"
      },
      {
        name: "Vietnam",
        description: "Vietnam’s rich biodiversity is threatened by illegal wildlife trade, habitat loss, and inadequate disease monitoring, increasing zoonotic spillover risk.",
        details: "N4H, in partnership with IUCN and national ministries, implements One Health strategies, strengthens inter-agency coordination, and develops community-based interventions to prevent disease emergence along the wildlife supply chain.",
        link: "https://moh.gov.vn"
      }
    ] as ProjectCountry[]
  },
  phase2: {
    title: "Phase 2: Expansion and Scale",
    subtitle: "Reinforcing Country Resilience in Upstream Pandemic Prevention",
    description: "Building on the success of Phase I, the Nature for Health (N4H) initiative has entered Phase II, expanding its global reach to help more countries implement nature-based, cross-sectoral solutions that reduce health risks while advancing biodiversity and climate goals.",
    announcement: "At the CBD SBSTTA-27 in Panama City, on 21 October 2025, N4H officially announced its six new partner jurisdictions. These jurisdictions are expected to begin their project implementation in early 2026.",
    countries: [
      {
        name: "Angola",
        description: "Submitted by the Ministry of Environment, with endorsements from the Ministries of Health and Agriculture. Angola is the most biodiverse country in Africa, hosting over 2,000 species across 15 ecoregions.",
        details: "Climate-driven droughts, floods, and environmental degradation continue to disrupt ecosystems and heighten vulnerability to zoonotic and vector-borne diseases. In response, Angola seeks to strengthen One Health governance, enhance cross-sector coordination, and engage communities to shift from reactive response to proactive prevention."
      },
      {
        name: "Bhutan",
        description: "Submitted by the Ministry of Agriculture and Livestock, with endorsements from the Ministries of Environment and Health.",
        details: "Bhutan’s landlocked position and porous southern border heighten vulnerability to cross-border zoonotic threats. Climate-driven droughts, floods, and rising temperatures are disrupting ecosystems. Bhutan aims to strengthen governance and cross-sector collaboration to move from reactive control to proactive prevention."
      },
      {
        name: "Madagascar",
        description: "Jointly submitted by the Ministry of Environment and Sustainable Development and the Ministry of Health, with endorsements from both institutions.",
        details: "Madagascar faces high vulnerability to zoonotic and climate-related health threats, particularly in Melaky, Ihorombe, and Atsimo Atsinanana. Deforestation, livestock spillover risks, and biodiversity loss compound these risks. The National One Health Platform aims to strengthen coordination, governance, and prevention."
      },
      {
        name: "State of Campeche (Mexico)",
        description: "Submitted by the Ministry of Environment, Biodiversity, Climate Change & Energy (SEMABICCE) of Campeche, and endorsed by the Ministry of Welfare.",
        details: "The state’s Balam Beh Biological Corridor is a critical area for biodiversity. Deforestation, habitat fragmentation, and agricultural expansion drive zoonotic disease risks. Campeche aims to strengthen cross-sector governance and expand participatory approaches with Indigenous Peoples."
      },
      {
        name: "Pacific Island Countries",
        description: "Submitted by the Secretariat of the Pacific Regional Environment Programme (SPREP), with endorsements from the Department of Science and Capability, Pacific Community.",
        details: "Covers 26 Pacific Island countries and territories. Remote and resource-limited, with ecosystems vulnerable to climate change. Planned actions include co-developing policies, regional coordination, empowering Indigenous Peoples, and data-driven decision-making."
      },
      {
        name: "Uzbekistan",
        description: "Submitted by the Ministry of Ecology, Environmental Protection and Climate Change, with endorsements from the Ministry of Health and the Committee for Veterinary and Livestock Development.",
        details: "Focuses on Karakalpakstan, a region affected by desertification and biodiversity loss linked to the Aral Sea crisis. Uzbekistan aims to move from reactive disease control to proactive, ecosystem-based prevention by strengthening coordination and developing nature-based solutions."
      }
    ] as ProjectCountry[]
  }
};
