/** One item on the "Donations to the IOA" page. */
export interface DonationItem {
  title: string;
  /** File name in public/images/donations/. */
  image: string;
  imageAlt: string;
  /** Short facts shown as a list, in order. */
  details: { label: string; value: string }[];
  /** "Additional information" paragraphs. */
  info: string[];
}

const wornBook =
  "Timeworn condition with signs of age including yellowing of pages. Text block remains mostly intact, but text pages have separated from main cover. The book is quite fragile, so please handle with care.";

export const donations: DonationItem[] = [
  {
    title: "Traité contenant les secrets du premier livre",
    image: "contenant.jpeg",
    imageAlt: "Worn brown cover of Traité contenant les secrets du premier livre",
    details: [
      { label: "Author", value: "Henry de Sainct Didier" },
      { label: "Edition", value: "Original edition, 1573" },
      { label: "Publisher", value: "Société du livre d’art ancien et moderne, Paris" },
      { label: "Language", value: "Old French" },
      { label: "Physical condition", value: wornBook },
    ],
    info: [
      "This book is widely recognized as the first book on fencing written in the French language. It covers épée, foil, sabre, and several lesser-known weapons of the time, and it is considered the foundational text of French fencing and duelling technique. It is a unique book that offers insight into the secret methods of duelling and personal combat in 1573, which laid the foundation for modern fencing.",
      "This book is also not widely circulated, with only 100 copies in circulation. This copy is marked with official stamps of royal certification, and is recorded as copy number 57. I acquired this rare piece during my time as a student at the National Institute of Sports, Paris from an antique book dealer.",
    ],
  },
  {
    title: "L’Escrime Du Sabre",
    image: "sabre.jpeg",
    imageAlt: "Cover of L’Escrime Du Sabre, showing a masked fencer lunging with a sabre",
    details: [
      { label: "Author", value: "Luigi Barbasetti" },
      { label: "Edition", value: "Original edition, 1936" },
      { label: "Publisher", value: "Librairie J. Rothschild, 13 Rue Des Saints-Pères" },
      { label: "Language", value: "French" },
      { label: "Physical condition", value: wornBook },
    ],
    info: [
      "This book is the cornerstone of defensive and offensive illustration of fencing techniques, specifically in sabre fencing. It is a unique book which not only features insights into traditional French fencing techniques, but also provides insight into historical fencing equipment and attire through its detailed illustrations. I acquired this rare piece during my time as a student at the National Institute of Sports, Paris from an antique book dealer.",
    ],
  },
  {
    title: "Traité d’Escrime Moderne",
    image: "moderne.jpeg",
    imageAlt: "Cover of Traité d’Escrime Moderne with red title lettering",
    details: [
      { label: "Author", value: "J. Joseph-Renaud" },
      { label: "Edition", value: "Original edition, 1928" },
      { label: "Publisher", value: "Léon Delevoye" },
      { label: "Language", value: "French" },
      { label: "Physical condition", value: wornBook },
    ],
    info: [
      "This book primarily covers the advice and teachings surrounding competition and competitive fencing technique. This book was one of the few highly recommended to me by my teachers and masters when I was first learning. It set the foundation for competitive strategy for me, and all my future students.",
      "The book focuses on the proper technique and form of holding the weapon, the en-garde position, forward and back offensive and defensive movement, defensive techniques around protecting the body, and how to avoid an opponent’s attack on your blade. This piece of literature offers all-encompassing advice for the competitive fencer. I acquired this rare piece during my time as a student at the National Institute of Sports, Paris from an antique book dealer.",
    ],
  },
  {
    title: "L’Épée",
    image: "lEpee.jpeg",
    imageAlt: "Cover of L’Épée, showing a standing fencer holding an épée",
    details: [
      { label: "Author", value: "Claude La Marche" },
      { label: "Edition", value: "Original edition, circa 1884" },
      { label: "Publisher", value: "Imprimerie Lahure, rue de Fleurus, 9" },
      { label: "Language", value: "French" },
      { label: "Physical condition", value: wornBook },
    ],
    info: [
      "This book is often recognized as the best illustrative manual for modern épée technique. The narration regarding technique, attack and defence, and philosophy of strategy for competing against varying fencing styles is one of the best that I have found. Furthermore, the writings by Claude La Marche regarding the teaching of these methodologies are of the highest calibre, and strongly follow the traditional French fencing culture. I acquired this rare piece during my time as a student at the National Institute of Sports, Paris from an antique book dealer.",
    ],
  },
  {
    title: "FENCING: Competitive Training and Practice — The Foil, The Épée, The Sabre",
    image: "fencing.jpeg",
    imageAlt: "Red hard cover of Fencing by Bac H. Tau",
    details: [
      { label: "Author", value: "Bac H. Tau" },
      { label: "Edition", value: "Original edition, 1995" },
      { label: "Publisher", value: "Matiff International Enterprise Ltd." },
      { label: "Language", value: "English" },
      { label: "Physical condition", value: "New condition. Perfect binding with hard cover." },
    ],
    info: [
      "This book is the accumulation of ten years of work and dedication by Bac Tau. It takes knowledge, teaching and reference from four pieces of traditional French fencing literature, specifically Traité contenant les secrets du premier livre by Henry de Sainct Didier, L’Épée by Claude La Marche, L’Escrime Du Sabre by Luigi Barbasetti, and Traité d’Escrime Moderne by J. Joseph-Renaud. As this book serves as a testament of classical and modern fencing knowledge, I believe it deserves a home where many others could learn from the knowledge held within the pages.",
    ],
  },
  {
    title: "Antique Sabre Fencing Mask",
    image: "mask.jpeg",
    imageAlt: "Antique wire fencing mask with a leather neck guard",
    details: [
      { label: "Age", value: "Unknown" },
      {
        label: "Physical condition",
        value:
          "Antique condition with discolouration, cracking and drying of leather neck guard. The mask is made of small to moderate gauge metal wire in a fence-like pattern. The wire extends from the neck past the top of the head. Within the mask is head padding, made of a weathered burlap-type material.",
      },
    ],
    info: [
      "This mask is an antique, artisanal fencing mask. It was purchased in Paris in the 1970s in a similar condition as it appears today. While an exact manufacturing date is unknown, it is an older sabre fencing design, which shares many characteristics of more modern fencing masks. It is believed to be one of very few in the world.",
    ],
  },
];
