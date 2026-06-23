export interface WebinarItem {
  title: string;
  speaker?: string;
  description: string;
  youtubeId: string;
  isLatest?: boolean;
}

export const resourcesContent = {
  scopingGuide: {
    hero: {
      title: "The process you use will determine the results you get",
      subtitle: "Scoping Guide"
    },
    intro: {
      title: "Scoping Guide",
      subtitle: "A toolkit for a systemic scoping phase",
      paragraphs: [
        "N4H adopts a systemic approach. This means acknowledging the complexity and unpredictability of evolving conditions and working collaboratively with others to make sense of these complexities. It recognizes that no single entity, institution, government department, or discipline has a comprehensive understanding of the entire system, nor can anyone solve pandemic risk reduction challenges alone.",
        "This Guide seeks to help the N4H implementing partners to embed and use this systemic approach throughout the scoping phase of their work in N4H's partner countries. It may also be of use to conservationists and practitioners in other fields beyond Nature 4 Health."
      ]
    },
    downloadLink: "/s/N4H_Scoping_Guide_2025.pdf",
    feedbackFormLink: "https://forms.gle/s4F9A7vR65MKcB4C6"
  },
  webinars: {
    hero: {
      title: "Webinars & Knowledge Hub",
      subtitle: ""
    },
    latest: {
      title: "Dialogues on Upstream Prevention with Prof. Chris Walzer, ED of Health",
      description: "In the second session of Nature4Health's Dialogues on Upstream Prevention series, Prof. Chris Walzer, Executive Director of Health at the Wildlife Conservation Society (WCS) and Professor of Conservation Medicine at the University of Veterinary Medicine Vienna, presented Prevention at the Source: WCS's Conservation-Centred One Health Approach.\n\nDrawing on more than three decades of work at the wildlife–livestock–human–environment interface, Prof. Walzer shared how WCS applies a conservation-centred One Health approach to address the environmental drivers of disease emergence and advance prevention at the source. The session explores the critical links between biodiversity conservation, ecosystem integrity, and global health security.",
      youtubeId: "tP4EEaWcTqI",
    },
    past: [
      {
        title: "WEBINAR SERIES · Dialogue on Upstream Prevention Before the Spillover with Dr. Paula Ribeiro",
        description: "Dialogue on Upstream Prevention Before the Spillover with Dr. Paula Ribeiro.",
        youtubeId: "Fny-hCDl_xQ",
      },
      {
        title: "N4H EoI Phase II Webinar - May 2025 - English",
        description: "Informational webinar on the Nature4Health Phase II Expression of Interest process.",
        youtubeId: "9eH9uUkErIU",
      },
      {
        title: "N4H webinaire - Français",
        description: "Webinaire d'information sur le processus d'appel à manifestation d'intérêt de Nature4Health Phase II.",
        youtubeId: "IWd3I53lfoU",
      },
    ] as WebinarItem[],
  }
};
