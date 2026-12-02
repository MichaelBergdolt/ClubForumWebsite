export type LocationFeature = {
  title: string;
  description: string;
  images: string[];
  // So viele Fotos stehen auf der Seite nebeneinander, Standard ist nur das erste
  preview?: number;
};

export const ausstattung: LocationFeature[] = [
  {
    title: "Bar",
    description: "Mit Gläsern, Mehrwegbechern, Kühlschränken und Spülmaschine.",
    images: [
      "/images/location/Bar/Bar_1.jpg",
      "/images/location/Bar/Bar_2.jpg",
      "/images/location/Bar/Bar_3.jpg",
      "/images/location/Bar/Bar_4.jpg",
      "/images/location/Bar/Bar_5.jpg",
      "/images/location/Bar/Bar_6.jpg",
      "/images/location/Bar/Bar_7.jpg",
      "/images/location/Bar/Bar_8.jpg"
    ]
  },
  {
    title: "Gastraum", 
    description: "Zum Sitzen oder für Beerpong. Tische und Stühle kannst du umstellen, wie du sie brauchst.",
    images: [
      "/images/location/Gastraum/Gastraum_1.jpg",
      "/images/location/Gastraum/Gastraum_2.jpg",
      "/images/location/Gastraum/Gastraum_3.jpg"
    ]
  },
  {
    title: "Gewölbekeller",
    description: "Hier wird getanzt. Sound- und Lichtanlage sind drin.",
    images: [
      "/images/location/Gewoelbekeller/Gewoelbekeller_1.jpg",
      "/images/events/past_events/halloween_2025/halloween_2.jpg",
      "/images/events/past_events/stadtfest_2025/Stadtfest_4.jpg"
    ],
    preview: 3
  },
  {
    title: "Küche und WCs",
    description: "Küche mit Herd und Kühlschränken, getrennte WCs.",
    images: ["/images/location/Küche.png"]
  },
  {
    title: "Außenbereich",
    description: "Eine Terrasse zum Draußensitzen.",
    images: ["/images/location/Forum_Außenbereich.jpg"]
  }
];