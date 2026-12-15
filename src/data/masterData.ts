const FENCING_SINCE = 1965;
const TEACHING_SINCE = 1970;

const year = new Date().getFullYear();
export const yearsFencing = year - FENCING_SINCE;
export const yearsTeaching = year - TEACHING_SINCE;

export const facts = [
  { label: "Weapons", value: "Foil · Épée · Sabre" },
  { label: "Experience", value: `${yearsTeaching} years coaching` },
  { label: "Education", value: [
    "Diplôme de Moniteur d'Escrime from Ligne de l'Académie d'Armes de Paris",
    "Brevet d'Etat de Prévôt d'Escrime from Ecole Interarmée et des Sports in Fontainebleau",
    "Brevet d'Etat de Maître d'Escrime & Education Physique et des Sports from Institut National du Sports et d'Education Physique in Paris",
  ] },
];

export const bio = [
  "Maître Bac began his fencing career in 1965. He went on to earn the Diplôme de Moniteur d'Escrime from Ligne de l'Académie d'Armes de Paris; the Brevet d'Etat de Prévôt d'Escrime from Ecole Interarmée et des Sports in Fontainebleau; and the Brevet d'Etat de Maître d'Escrime & Education Physique et des Sports, the highest qualification awarded a fencing master, from Institut National du Sports et d'Education Physique in Paris in July, 1970.",
  "Maître Bac traces his fencing heritage back to his distinguished fencing masters. Among those of high prestige include Maître J.L. Le Bail, his first fencing master, of Cercle d'Escrime de Rony sous Bois; Maître M. Piot of Association Sportive de la Police de Paris, Section d'Escrime; and Maître L. Prost, J. Godet, Gourgue, Crizoni and P. Lacaze of Ecole de Maître d'Escrime, Institut National du Sports et d'Education Physique.",
  "Maître Bac has extensive and intensive experience as a competitive fencer in all three weapons and had taught in various renowned fencing clubs in Paris. He is currently on the Coaching Commission of the Academie d'Armes Internationale. Highlights of his coaching experience include being the National Coach of the Finnish Fencing Federation and the Modern Pentathlon Federation of Finland, and playing a significant role in Finland's achievements at the Scandinavian Fencing Championship and at the 1972 Munich Olympic Games; being the Provincial Coach of the British Columbia Fencing Association of Canada; and being the Head Coach of the Northern California Fencing Division of the United States Fencing Association. Maître Bac also has experience working with physically challenged fencers, having taught the wheelchair fencers of Association des Paralysées de France, délégation du Val-De-Marne at Créteil. During the past decade, Maître Bac has focused his attention and energy on spreading and perpetuating the spirit of the French school of fencing by initiating novice fencers, training competitive fencers of all levels and working on his books.",
  "Maître Bac did his postgraduate work in Physical Education and Sports at Helsinki University, Finland. His teaching credentials also include Maître d'Armes & d'Education Physique et des Sports, Brevet d'Etat de Professeur de Judo, Jiu-Jitsu et Méthodes de Combat Assimilées, and an instructorship in theatrical fencing, French boxing, weightlifting, swimming, diving, shooting and equestrian skills. His broad knowledge and expertise in a variety of sports have engendered an exceptional understanding into the philosophy and principles of sports. After years of research, compilation, writing and editing, Maître Bac's insight and vision have been encapsulated into his books — The Fundamental Principles and Techniques of Foil (1981); FENCING: Competitive Training and Practice, the Foil, the Epée, the Sabre (1995) and The Manual for the Care and Repair of Electrical Fencing Equipment (1996) which has been translated into German.",
  "While Maître Bac's genre is rooted in the French tradition, the assimilation of his personal study and practice of fencing has transcended one particular school. In light of this versatility, Maître Bac's books are highly recommended by ranking officials of French Fencing Academy (AAF), International Fencing Academy (AAI), International Fencing Federation (FIE), and International Olympic Committee (IOC) as comprehensive references for fencers of all levels and for candidates for a fencing instructorship.",
];
/*
 * Photos on the Master page, shown one at a time with previous/next buttons. The first is shown
 * when the page opens. Files live in public/images/master/.
 * position: which part of the photo to keep when it is cropped to the frame ("50% 50%" = centre).
 */
export const masterPhotos: { file: string; alt: string; position?: string }[] = [
  { file: "master.jpg", alt: "Portrait of Maître Bac Tau in fencing whites, holding a mask" },
  { file: "handshake.jpg", alt: "Maître Bac Tau receiving a diploma", position: "60% 50%" },
  { file: "mask.jpg", alt: "Maître Bac Tau holding an antique fencing mask in front of his books", position: "50% 70%" },
  { file: "group.jpg", alt: "Maître Bac Tau with colleagues at a library table with his books", position: "55% 40%" },
];
