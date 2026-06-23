const CDN = 'https://images.squarespace-cdn.com/content/v1/62cec364267f831da371f2b2';
const CDN_ALT = 'https://images.squarespace-cdn.com/content/v1/5ec321c2af33de48734cc929';

export interface PageHero {
  image: string;
  overlayOpacity: number;
  objectPosition?: string;
  titleAlign?: 'left' | 'center' | 'right';
}

export const LOGO_URL = `${CDN}/08c8ace1-7cec-41a3-b3a9-f0fe5b2ed0bc/N4Hlogowhitenostrap.png?format=1500w`;
export const N4H_LOGO_WEB = `${CDN}/8aef63de-b953-4308-b449-3d7af972f836/N4Hlogo_web.png`;

export const pageAssets = {
  home: {
    hero: {
      image: `${CDN}/b8a55994-5892-4609-bc52-b3d352c2dd0a/20251002_UNEP_COE25_CynthiaHouniuhi_Vanuatu_NataliaMroz_001.jpg`,
      overlayOpacity: 0.4,
      titleAlign: 'right' as const,
    },
    whyItMatters: `${CDN}/1774357816301-TX07APAG311CGRWT4AH6/unsplash-image-lECj_ApWuVs.jpg`,
    approach: `${CDN}/1772703191124-8DF3AVBW7YF0N4VTP5YO/unsplash-image-ifR_v_GWliQ.jpg`,
    phase1: `${CDN}/1772701662469-LO1NWFUX8XRM6Q8826N9/unsplash-image-ifR_v_GWliQ.jpg`,
    phase2: `${CDN}/1763027657061-8WAFG2HNGZB85GD9TH62/unsplash-image-DsHFPJ84TpA.jpg`,
    subscribeBg: `${CDN}/b9172a33-9324-4864-b8f9-999003102eee/topo%2Bgrey.png`,
    approachBand: `${CDN}/1774440703766-6L440HD5NDHWJ3M04W7Q/unsplash-image-ifR_v_GWliQ.jpg`,
    phase1Home: `${CDN}/73becb7b-4fd1-4e06-bc82-fe86f1746cd6/IMG_9630.jpeg`,
    phase2Home: `${CDN}/15b7d5ac-37a7-45b9-91c6-3014159fd9c4/CBD_SBI5-4380.jpg`,
    eventCop17: `${CDN}/1a2b9d72-ce89-4589-a07b-c4195fcea7b8/R.jpg`,
  },
  about: {
    hero: {
      image: `${CDN}/49a9a5e2-07d1-4fad-9095-2da29d88ba82/tchad_catttle.jpg`,
      overlayOpacity: 0.15,
      titleAlign: 'right' as const,
    },
    logo: N4H_LOGO_WEB,
  },
  governance: {
    hero: {
      image: `${CDN}/cedd1c65-cc93-4443-a320-1fe511566783/governance_monkeys_1500.jpg`,
      overlayOpacity: 0.15,
      titleAlign: 'right' as const,
    },
    partnerLogos: {
      BMUV: `${CDN}/1677412472221-FV9WIZOFT2J3G3O25HBA/BMUV_Fz_2021_Web_Farbe_en2_500.png`,
      CBD: `${CDN}/1677412472192-J86MUWFXUYISZTO53H4P/CBD_logo_green.png`,
      UNDP: `${CDN}/27cf9e15-dd7e-4863-8c01-e2304fa3df19/undp-logo-blue250-200.png`,
      UNEP: `${CDN}/2969a13a-1972-4d38-a3af-f4d85181d597/unep_500b.png`,
      WOAH: `${CDN}/35650c98-52f9-4a23-a634-9b6a54ae57b1/woah-primary-oie-english-black2.png`,
      WHO: `${CDN}/02ffd1dc-7261-4244-9eb4-c9d870b1f6c5/WHO-EN-C-H500.png`,
      IUCN: `${CDN}/81531c5b-3487-4d1a-af8d-0ea792c1cf06/iucn-logo250.jpg`,
    },
  },
  approach: {
    hero: {
      image: `${CDN}/aabed6f9-404c-403a-a9ef-512555f7db44/lillies_vietnam_1500.jpg`,
      overlayOpacity: 0.33,
      titleAlign: 'right' as const,
    },
  },
  eoi: {
    hero: {
      image: `${CDN}/59612529-d412-4e01-a542-b7771b2345b3/52688386824_e013f785a1_c.jpg`,
      overlayOpacity: 0.41,
      objectPosition: '46.4% 63.2%',
      titleAlign: 'right' as const,
    },
    birdsMigration: `${CDN}/3d1d1ab0-cbdc-422b-b55d-e0d59395a9ff/birds_migration.jpg`,
  },
  phase1: {
    hero: {
      image: `${CDN}/1772710243630-BEDU2W3HSB1DK0EFLIOE/unsplash-image-ifR_v_GWliQ.jpg`,
      overlayOpacity: 0.39,
      titleAlign: 'right' as const,
    },
    countriesMap: `${CDN}/cf3d1e5a-872c-4995-b52a-58526fd3b405/Phase+1+countries.png`,
    countries: {
      Ecuador: `${CDN}/1772701662469-LO1NWFUX8XRM6Q8826N9/unsplash-image-ifR_v_GWliQ.jpg`,
      Ghana: `${CDN}/e3ba6993-1967-4349-9050-df6b5c32ff83/Header_Western+Region_Ghana_Breen_EHA.jpg`,
      Kenya: `${CDN}/1772702440656-NCBQZO8JQD3BPHAVDIB4/unsplash-image-epf1tdtIIkM.jpg`,
      Mongolia: `${CDN}/1772702629351-W4Y8XFCXLXI8Z5SMX5YS/unsplash-image-GLd8ibhf3TE.jpg`,
      Rwanda: `${CDN}/1772702808721-DU9JOOEU1OP4BW33XT6G/unsplash-image--FezT2WMZr4.jpg`,
      Vietnam: `${CDN}/1772780202020-M1EKHKA0G0C0B4GU6WCW/unsplash-image-vcu-OZBxxRk.jpg`,
    },
  },
  phase2: {
    hero: {
      image: `${CDN_ALT}/1589847927443-UHYZ02NANANIITMIK1R6/20140301_Trade-151_0124-copy.jpg`,
      overlayOpacity: 0.15,
      titleAlign: 'right' as const,
    },
    countriesMap: `${CDN}/42d6f496-5bf9-4928-bb66-d07d527835ca/Phase2+countries+%282%29.png`,
    countries: {
      Angola: `${CDN}/1763027657061-8WAFG2HNGZB85GD9TH62/unsplash-image-DsHFPJ84TpA.jpg`,
      Bhutan: `${CDN}/7ec208b1-571b-4441-9455-a9393853d272/Paro-Taktsang-Bhutan.jpg`,
      Madagascar: `${CDN}/1763029098342-B0OROEK6VK9N5GBQC19O/unsplash-image-yPSbirjJWzs.jpg`,
      'State of Campeche (Mexico)': `${CDN}/c76d1069-9631-4c40-b1e0-5c9a2e69b2e0/image_processing20231227-2-p3mcvk.jpg`,
      'Pacific Island Countries': `${CDN}/1762950047685-GAM79YXUVP3TPTOW8I0M/unsplash-image-EJ62n3DuijA.jpg`,
      Uzbekistan: `${CDN}/2f85992d-85ea-480e-9d70-d659bc4a8ac3/nature-3129330_1280.jpg`,
    },
  },
  news: {
    hero: {
      image: `${CDN}/03af0c86-a415-42ff-9407-96c25b762b2c/Screenshot+2022-07-15+at+15.12.49.png`,
      overlayOpacity: 0.15,
      titleAlign: 'right' as const,
    },
  },
  scopingGuide: {
    hero: {
      image: `${CDN}/39f4ae8f-8cf6-44fa-9117-344fca804feb/annie-spratt-1YnBzhJISg4-unsplash.jpg`,
      overlayOpacity: 0.15,
      titleAlign: 'right' as const,
    },
  },
  webinars: {
    hero: {
      image: `${CDN}/abe1d107-7c47-4b81-9e07-844725ccc6f1/05112022_Chobe+National+Park_Kasane+Botswana_UNEP_Giraffe+Sunset_DuncanMoore.jpg`,
      overlayOpacity: 0.15,
      objectPosition: '52.8% 73.6%',
      titleAlign: 'right' as const,
    },
  },
  contact: {
    hero: {
      image: `${CDN}/ada01f1a-b91e-4d0c-bc7c-bb65b41e1099/farmer_india_1500.jpg`,
      overlayOpacity: 0.22,
      objectPosition: '47.3% 24%',
      titleAlign: 'right' as const,
    },
  },
  joinUs: {
    hero: {
      image: `${CDN}/6f2202d3-21d1-49bc-83b7-234235dbe653/Join_us_camel_eritrea_1500.jpg`,
      overlayOpacity: 0.33,
      titleAlign: 'right' as const,
    },
  },
} as const;

export const blogPostImages: Record<string, string> = {
  'acting-locally-for-global-impact': `${CDN}/1779741512601-6AC9J7PIE45FGKCRQUEU/Participants+at+the+Nairobi+Safari+Walk+after+the+marking+of+the+International+Day+for+Biological+Diversity+2026.jpg`,
  'technical-advisory-group-brings-independent-expert-lens': `${CDN}/1688634080812-83WASYSDINQ6ZZQWBZAV/image-asset.jpeg`,
  'global-appetite-for-primary-prevention-revealed': `${CDN}/1684148792297-C9ALDDUD4W6HUQHQBFB0/image-asset.jpeg`,
  'advancing-animal-health-agenda-under-one-health': `${CDN}/1682939735211-LNUVR2CE8Y68EGV8MP1Y/chadiaWannous.jpg`,
  'championing-implementation-of-preventative-one-health': `${CDN}/8986472c-277a-4975-a0f3-f7878aac9e56/ElkeSteinmetz2sq_web.jpg`,
  'facilitating-biodiversity-mainstreaming-one-health': `${CDN}/1679576034757-BBQ3PI5WFNXKPQWKECPG/JihyunLee_cbd_sqWeb.jpg`,
  'leveraging-potential-nature-based-solutions': `${CDN}/1677508957173-YV9R5EGEP3PQYOVC0TVK/Ali-Raza-Rizvi_web.jpg`,
  'shifting-one-health-agenda-discussion-to-action': `${CDN}/1677061490794-GRFFYB76AC0DHCEO85WC/WBK-headshot_web.jpg`,
  'nature-first': `${CDN}/1669720130644-8RRYMBE3SSSQ0K04B4EA/Doreen+UNEP_Photo.png`,
  'putting-people-at-heart-of-one-health': `${CDN}/1669715981347-QU4GNLSGBKUYD2X7D7KS/Mandeep+Dhaliwal+official+photo+2022.jpg`,
};
