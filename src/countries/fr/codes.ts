/* ============================================================
   Candidate positions: one code per candidate per statement.

     A  agree — has clearly taken that side
     D  disagree — has clearly taken the other side
     N  neutral or mixed — genuinely split, or deliberately vague
     -  no position on record (the default: anything not listed
        here). Left out of that candidate's match entirely.

   Every code carries a dated source. Sources, in order of weight:
   the 2027 programme; what they've said since declaring; the 2024
   legislative platform; their party's votes in the Assembly;
   cross-checks against Le Monde and Institut Montaigne.

   Rules: never fill a gap from party family. When the candidate's
   own words and the party record differ, go with the candidate and
   say so in `note`. Codes stay `provisional` until the campaign has
   had a week to reply and the colleague in France has checked them.
   ============================================================ */

import type { CandidateCode } from "./candidates";

export type Position = "A" | "N" | "D" | "-";

export interface Code {
  p: Exclude<Position, "-">;
  /** where the position is on record */
  src: string;
  /** what the source is, in a few words: "2024 programme, p. 12" */
  label: string;
  /** ISO date of the source */
  date: string;
  provisional?: boolean;
  /** placeholder: a party vote, an older platform or a single remark, not the 2027 programme. Counts, but is flagged, until sharpened. */
  weak?: boolean;
  note?: string;
}

export type Codes = Partial<Record<CandidateCode, Partial<Record<number, Code>>>>;

/* ---- Sources for the first pass (November 2026) ---- */
type S = Pick<Code, "src" | "label" | "date" | "weak">;
const IF: S = { src: "https://www.ifrap.org/comparateurs/presidentielles-2027", label: "Fondation iFRAP, 2027 programme comparator (consulted 13 Nov 2026)", date: "2026-11-13" };
const IM22: S = { src: "https://www.institutmontaigne.org/presidentielle-2022/marine-le-pen/synthese/", label: "Institut Montaigne, Le Pen 2022 programme", date: "2022-04-01" };
const RN24: S = { src: "https://lcp.fr/actualites/legislatives-2024-pouvoir-d-achat-immigration-ecole-jordan-bardella-devoile-le-programme", label: "LCP, RN 2024 legislative programme", date: "2024-06-24" };
const INST22: S = { src: "https://www.publicsenat.fr/actualites/politique/la-reforme-des-institutions-au-coeur-du-duel-macron-le-pen-202480", label: "Public Sénat, Le Pen's institutional reforms", date: "2022-04-13" };
const UKR24: S = { src: "https://voanews.com/a/french-far-right-leader-bardella-backs-ukraine-but-would-not-send-long-range-missiles/7661784.html", label: "VOA, Bardella on Ukraine", date: "2024-06-19" };
const FDV: S = { src: "https://lcp.fr/actualites/aide-a-mourir-qui-a-vote-quoi-a-l-assemblee-nationale-431842", label: "LCP, Assembly vote on assisted dying (party's deputies)", date: "2026-02-25" };

/* ---- Second pass (November 2026): placeholders, flagged `weak` until sharpened ----
   Party votes stand in for the candidate's own position only where the candidate
   leads that party or group; older platforms and single remarks are marked as such. */
const MERV: S = { src: "https://datan.fr/votes/legislature-17/vote_456", label: "Assembly vote opposing the EU–Mercosur deal as it stands (party's deputies)", date: "2024-11-26", weak: true };
const VSAV: S = { src: "https://datan.fr/votes/legislature-16/vote_1274", label: "Assembly vote on algorithmic video surveillance for the 2024 Olympics (party's deputies)", date: "2023-03-23", weak: true };
const PROP25: S = { src: "https://lcp.fr/actualites/proportionnelle-aux-legislatives-francois-bayrou-consulte-les-avis-divergent-sur-le", label: "LCP, parties' positions on proportional representation", date: "2025-04-30", weak: true };
const ISR24: S = { src: "https://www.publicsenat.fr/actualites/international/propos-de-macron-sur-larret-des-ventes-darmes-a-israel-la-droite-deplore-le-timing-la-gauche-salue-la-responsabilite-du-president", label: "Public Sénat, reactions to Macron's call to stop arms deliveries for Gaza", date: "2024-10-07", weak: true };
const CAR24: S = { src: "https://www.tomsguide.fr/fin-des-voitures-thermiques-la-droite-veut-revenir-sur-linterdiction-de-2035/", label: "Tom's Guide, Bardella on the 2035 combustion-car ban", date: "2024-07-03", weak: true };
const ATM25: S = { src: "https://lcp.fr/actualites/delinquance-des-mineurs-la-proposition-de-loi-de-gabriel-attal-pour-restaurer-l-autorite", label: "LCP, Attal's bill on juvenile offenders", date: "2025-02-13" };
const ATI25: S = { src: "https://www.publicsenat.fr/actualites/politique/gabriel-attal-propose-dinterdire-le-voile-pour-les-moins-de-15-ans-et-souhaite-une-nouvelle-loi-separatisme", label: "Public Sénat, Attal's proposals after the Muslim Brotherhood report", date: "2025-05-21", weak: true };
const ATU23: S = { src: "https://www.linfodurable.fr/uniforme-lecole-une-experimentation-de-grande-ampleur-annoncee-sous-peu-dit-attal-42599", label: "L'Info durable, Attal on school uniforms", date: "2023-12-06", weak: true };
const PHE26: S = { src: "https://fr.euronews.com/2026/10/09/presidentielle-2027-edouard-philippe-mise-sur-le-travail-et-la-reduction-des-depenses-publ", label: "Euronews, Philippe's programme", date: "2026-10-09" };
const PCF22: S = { src: "https://www.publicsenat.fr/actualites/politique/presidentielle-fabien-roussel-presente-180-propositions-pour-une-france-des-jours", label: "Public Sénat, Roussel's 2022 programme", date: "2022-01-24", weak: true };
const RUF25: S = { src: "https://datan.fr/votes/legislature-17/vote_2107", label: "Assembly vote on the right to assisted dying, first reading (Ruffin's own vote)", date: "2025-05-27" };
const XB21: S = { src: "https://www.publicsenat.fr/actualites/politique/xavier-bertrand-au-medef-je-trouve-le-gouvernement-febrile-sur-mes-propositions", label: "Public Sénat, 25 Aug 2021: Bertrand at the Medef calls for a bigger cut in production taxes", date: "2021-08-25", weak: true };
const XB19: S = { src: "https://www.publicsenat.fr/actualites/politique/retraites-sans-le-courage-d-une-mesure-d-age-pas-de-justice-selon-bertrand-148191", label: "Public Sénat, 8 Dec 2019: Bertrand calls for retirement at 64 by 2030, then 65", date: "2019-12-08", weak: true };
/* ---- Weekly check, 16 November 2026: LFI's 2027 programme (L'Avenir en commun, 2027 edition) ---- */
const LFI_E2C1: S = { src: "https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre1/", label: "L'Avenir en commun 2027, part 2 ch. 1", date: "2026-11-07" };
const LFI_F6C2: S = { src: "https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre2/", label: "L'Avenir en commun 2027, part 5 ch. 2", date: "2026-11-07" };
const LFI_M6C1: S = { src: "https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre1/", label: "L'Avenir en commun 2027, part 6 ch. 1", date: "2026-11-07" };
const LFI_M6C2: S = { src: "https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre2/", label: "L'Avenir en commun 2027, part 6 ch. 2", date: "2026-11-07" };

/* ---- Statements 54–61, added 18 November 2026 ----
   Party votes stand in only where the candidate leads that party or its group, flagged `weak`. */
const LOY26: S = { src: "https://www.investissement-locatif.com/le-volet-logement-de-lfi-jean-luc-melenchon.html", label: "Investissement-Locatif.com, LFI's housing programme", date: "2026-09-21" };
const RNP24: S = { src: "https://rassemblementnational.fr/documents/202406-programme.pdf", label: "RN 2024 legislative programme: VAT at 5.5% on fuel, gas and electricity", date: "2024-06-24" };
const LRT26: S = { src: "https://www.publicsenat.fr/actualites/politique/essence-energie-logement-travail-bruno-retailleau-promet-daugmenter-le-pouvoir-dachat-des-francais-sans-un-euro-de-dette-en-plus", label: "Public Sénat, Retailleau's purchasing-power plan", date: "2026-09-15" };
const AID26: S = { src: "https://www.connaissancedesenergies.org/afp/la-campagne-dattal-et-de-philippe-percutee-par-la-crise-des-carburants-260922", label: "AFP, Attal and Philippe on fuel prices", date: "2026-09-22" };
const PCFT25: S = { src: "https://www.publicsenat.fr/actualites/politique/le-groupe-communiste-depose-une-proposition-de-loi-pour-reduire-a-55-la-tva-sur-lenergie-pour-eviter-un-massacre-social", label: "Public Sénat, communist senators' bill for 5.5% VAT on energy", date: "2025-07-16", weak: true };
const ZUC25: S = { src: "https://lcp.fr/actualites/budget-2026-la-taxe-zucman-rejetee-par-l-assemblee-nationale-413632", label: "LCP, Assembly vote on the Zucman tax, 2026 budget (party's deputies)", date: "2025-10-31", weak: true };
const DUP25: S = { src: "https://datan.fr/votes/legislature-17/vote_2957", label: "Assembly final vote on the Duplomb law reauthorising neonicotinoids (party's deputies)", date: "2025-07-08", weak: true };
const DEF26: S = { src: "https://lhemicycle.com/theme/defense/", label: "L'Hémicycle, candidates on defence (consulted 18 Nov 2026)", date: "2026-11-18" };
const LFIS26: S = { src: "https://poligraph.fr/elections/presidentielle-2027/mesures/jean-luc-melenchon-ouvrir-la-possibilite-d-un-service-militaire-comme-composante-optionnelle-du-service-citoyen-obligatoire", label: "Poligraph, L'Avenir en commun 2027: compulsory citizen service", date: "2026-11-08" };
const RNS24: S = { src: "https://www.politis.fr/articles/2024/07/elections-legislatives-service-national-universel-les-ambitions-demesurees-du-rn/", label: "Politis, the RN on national service", date: "2024-07-02", weak: true };
const RS26: S = { src: "https://nosparlementaires.fr/actualites/reseaux-sociaux-interdits-15-ans-adoption-definitive", label: "NosParlementaires, final Assembly vote on the under-15 social media ban (party's deputies)", date: "2026-07-21", weak: true };
const V16: S = { src: "https://www.elyseescope.com/le-radar/jean-luc-melenchon-vote-16-ans", label: "ÉlyséeScope, candidates on voting at 16", date: "2026-10-16", weak: true };
const EU26: S = { src: "https://www.sondages-presidentielle2027.fr/themes/europe-presidentielle-2027.html", label: "Sondages Présidentielle 2027, candidates on Europe and the euro (consulted 18 Nov 2026)", date: "2026-11-18", weak: true };
const FV26: S = { src: "https://www.france-vote.fr/theme/europe", label: "France-Vote, candidates on leaving the EU or the euro (consulted 18 Nov 2026)", date: "2026-11-18", weak: true };
const DP26: S = { src: "https://directpolitique.substack.com/p/sujet-star-en-2017-quasi-oublie-en", label: "Direct Politique, sovereigntism in the 2027 campaign", date: "2026-11-01", weak: true };
const NDA26: S = { src: "https://www.timefrance.fr/politique/les-visages-des-presidentielles-2027-nicolas-dupont-aignan-lirreductible-souverainiste-du-frexit/", label: "Time France, Dupont-Aignan profile", date: "2026-11-01", weak: true };
const ETS26: S = { src: "https://lautomobiliste.fr/19/09/2026/le-rn-annonce-15-centimes-de-plus-sur-le-carburant-en-2028-a-cause-de-lue-ce-quils-oublient-de-preciser-change-tout/", label: "L'Automobiliste, how French MEPs voted on ETS2 (2023, 2026)", date: "2026-09-19", weak: true };
const PAL25: S = { src: "https://lcp.fr/index%2Ephp/actualites/la-france-va-reconnaitre-l-etat-de-palestine-ce-lundi-une-decision-contestee-par", label: "LCP, reactions as France recognised Palestine", date: "2025-09-22" };
const PALJ25: S = { src: "https://lcp.fr/actualites/etat-de-palestine-les-principales-reactions-a-l-annonce-de-macron-391199", label: "LCP, reactions to Macron's announcement", date: "2025-07-25" };
const PALJ25W: S = { ...PALJ25, weak: true };
const YAD26: S = { src: "https://lcp.fr/actualites/lutte-contre-l-antisemitisme-une-proposition-de-loi-controversee-a-l-ordre-du-jour-de-l", label: "LCP, the Yadan bill on new forms of antisemitism (party's deputies)", date: "2026-04-09", weak: true };
const YADW26: S = { src: "https://lcp.fr/actualites/antisemitisme-les-deputes-macronistes-retirent-la-proposition-de-loi-yadan-un-projet-de", label: "LCP, the Yadan bill withdrawn for a government bill", date: "2026-04-16" };
/* ---- Weekly check, 23 November 2026 ---- */
const GLU26: S = { src: "https://lcp.fr/actualites/presidentielle-raphael-glucksmann-devoile-les-premieres-lignes-de-son-possible-programme", label: "LCP, Glucksmann's book Nous avons encore envie: first lines of his programme", date: "2026-05-26" };
/* ---- Weekly check, 7 December 2026 ---- */
const IF12: S = { src: "https://www.ifrap.org/comparateurs/presidentielle-2027", label: "Fondation iFRAP, 2027 programme comparator (consulted 7 Dec 2026)", date: "2026-12-07" };
const PH_FIN: S = { src: "https://www.edouardphilippe.fr/programme/comptes-publics", label: "Philippe's 2027 programme, public finances", date: "2026-11-18" };
const PH_TRA: S = { src: "https://www.edouardphilippe.fr/programme/travail", label: "Philippe's 2027 programme, work and wages", date: "2026-11-18" };
const PH_DEF: S = { src: "https://www.edouardphilippe.fr/programme/defense", label: "Philippe's 2027 programme, defence", date: "2026-11-18" };
const PH_SEC: S = { src: "https://www.edouardphilippe.fr/programme/securite", label: "Philippe's 2027 programme, security", date: "2026-11-18" };
const PH_IMM: S = { src: "https://www.edouardphilippe.fr/programme/immigration", label: "Philippe's 2027 programme, immigration", date: "2026-11-18" };
const PH_ECO: S = { src: "https://www.edouardphilippe.fr/programme/ecole", label: "Philippe's 2027 programme, schools", date: "2026-11-18" };
const PH_SAN: S = { src: "https://www.edouardphilippe.fr/programme/sante", label: "Philippe's 2027 programme, health", date: "2026-11-30" };
const PH_LOG: S = { src: "https://www.edouardphilippe.fr/programme/logement", label: "Philippe's 2027 programme, housing", date: "2026-11-20" };
const PH_ENF: S = { src: "https://www.edouardphilippe.fr/programme/protection-de-l-enfance", label: "Philippe's 2027 programme, child protection", date: "2026-11-18" };
const APP26: S = { src: "https://www.publicsenat.fr/actualites/politique/en-direct-suivez-le-grand-oral-des-candidats-a-la-presidentielle-sur-la-liberte-dinformer", label: "Public Sénat, candidates' hearing on press freedom", date: "2026-12-07" };
const AT_TAX: S = { src: "https://attalpresident.fr/programme/mesures/aucune-hausse-impots", label: "Attal's 2027 programme: no tax rises for five years", date: "2026-07-03" };
const AT_TRA: S = { src: "https://attalpresident.fr/programme/travail-salaires", label: "Attal's 2027 programme, work and wages (consulted 7 Dec 2026)", date: "2026-12-07" };
const AT_FRO: S = { src: "https://attalpresident.fr/programme/frontieres", label: "Attal's 2027 programme, borders (consulted 7 Dec 2026)", date: "2026-12-07" };
const AT_JUS: S = { src: "https://attalpresident.fr/actualites/gabriel-attal-dans-le-figaro-appelle-a-une-nouvelle-justice", label: "Attal's campaign site, his justice proposals in Le Figaro", date: "2026-06-12" };
const AT_UKR: S = { src: "https://attalpresident.fr/actualites/gabriel-attal-dans-politico-europe-ukraine-ia-et-finances-publiques-quatre-priorites-pour-preparer-la-france-de-demain", label: "Attal's campaign site, his Politico interview", date: "2026-09-24" };
const AT_RS: S = { src: "https://lcp.fr/index%2Ephp/actualites/interdiction-des-reseaux-sociaux-aux-moins-de-15-ans-a-l-offensive-gabriel-attal-devance", label: "LCP, the under-15 social media bill Attal co-signed", date: "2026-01-12" };
const AT_DP: S = { src: "https://freedom.fr/wp-content/uploads/2026/12/Conference-de-presse-2-decembre.pdf", label: "Attal's press document of 2 Dec 2026 (copy hosted by freedom.fr)", date: "2026-12-02", weak: true };
const LR_INS: S = { src: "https://www.publicsenat.fr/actualites/politique/presidentielle-2027-bruno-retailleau-veut-renverser-la-table-avec-une-profonde-reforme-constitutionnelle", label: "Public Sénat, Retailleau's constitutional reform", date: "2026-09-03" };
const NE_IMM: S = { src: "https://www.unenouvelleenergie.fr/questions/que-propose-david-lisnard-sur-l-immigration/", label: "Nouvelle Énergie, Lisnard on immigration", date: "2026-11-27" };
const NE_STR: S = { src: "https://www.unenouvelleenergie.fr/a-saint-raphael-david-lisnard-lance-sa-campagne-pour-faire-gagner-la-france-qui-fait/", label: "Nouvelle Énergie, Lisnard's campaign launch in Saint-Raphaël", date: "2026-07-10" };
const NE_SP: S = { src: "https://www.unenouvelleenergie.fr/questions/david-lisnard-veut-il-privatiser-les-services-publics/", label: "Nouvelle Énergie, Lisnard on privatisation (franceinfo, 7 May 2026)", date: "2026-05-07" };
const NE_35: S = { src: "https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-assouplir-les-35-heures/", label: "Nouvelle Énergie, Lisnard on the 35-hour week", date: "2026-11-27" };
const NE_NRG: S = { src: "https://www.unenouvelleenergie.fr/lenergie-doit-reconcilier-lindustrie-et-lecologie/", label: "Nouvelle Énergie, interview with Lisnard on energy", date: "2026-10-27" };
const GLUP26: S = { src: "https://lcp.fr/actualites/presidentielle-2027-raphael-glucksmann-promet-la-proportionnelle-avant-de-dissoudre-l", label: "LCP, Glucksmann's Paris rally on institutions", date: "2026-12-07" };
const ROU_RET: S = { src: "https://www.fabienroussel2027.fr/pages/6PvrviL8flP14wf1fPJglI/retraite-a-60-ans", label: "Roussel's 2027 campaign site, pensions (consulted 7 Dec 2026)", date: "2026-12-07" };
const ROU_AUD: S = { src: "https://www.fabienroussel2027.fr/pages/XRvM6DhVKLRek6jmxHS0n/defendre-l-audiovisuel-public-sanctuariser-les-budgets-et-l-independance-des-medias-publics", label: "Roussel's 2027 campaign site, public broadcasting (consulted 7 Dec 2026)", date: "2026-12-07" };
const ACC26: S = { src: "https://lcp.fr/actualites/presidentielle-legislatives-ukraine-6e-republique-ce-que-contient-l-accord-entre-les", label: "LCP, the LFI–Écologistes agreement, awaiting the Écologistes members' vote", date: "2026-12-01", weak: true };
/* ---- Weekly check, 14 December 2026 ---- */
const ACC26R: S = { src: "https://lcp.fr/actualites/presidentielle-legislatives-ukraine-6e-republique-ce-que-contient-l-accord-entre-les", label: "LCP, the LFI–Écologistes agreement (approved by the Écologistes' members on 13 Dec 2026)", date: "2026-12-01" };
const LFI_G4C4: S = { src: "https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre4", label: "L'Avenir en commun 2027, part 4 ch. 4", date: "2026-11-07" };
const NE_LCP: S = { src: "https://lcp.fr/actualites/presidentielle-2027-retraites-immigration-sante-que-propose-david-lisnard-446793", label: "LCP, what Lisnard proposes", date: "2026-12-14" };

/** [statement, position, source, note?] */
type Row = [number, "A" | "N" | "D", S, string?];

const rows = (list: Row[]) =>
  Object.fromEntries(list.map(([id, p, src, note]) => [id, { p, ...src, provisional: true, ...(note ? { note } : {}) }])) as Partial<Record<number, Code>>;

/** First coding pass, all provisional until the colleague in France has checked them. */
export const CODES: Codes = {
  RN: rows([
    [1, "A", IF, "As a tax on financial wealth (IFF) replacing the property-wealth tax"],
    [3, "A", IF12, "Abolish the CFE, C3S and CVAE, €17bn"],
    [5, "D", IF, "Exempts family inheritances of property up to €300,000"],
    [7, "A", IF, "62, and 60 for those who started work before 20"],
    [9, "A", IF, "Benefits suspended for missed monthly check-ins"],
    [11, "A", IF, "200,000 posts cut or not renewed"],
    [13, "A", RN24],
    [14, "A", IF12, "Through a constitutional referendum"],
    [15, "A", IF, "Replaced by emergency-only care"],
    [16, "A", IF12, "A constitutional referendum"],
    [17, "A", RN24, "Systematic removal of foreign offenders"],
    [18, "A", IF, "Family benefits reserved to households with a French parent"],
    [19, "A", IF, "30,000 more places"],
    [20, "A", IF],
    [26, "N", UKR24, "Backs Ukraine's defence but no long-range missiles"],
    [27, "A", IM22, "2022 programme; not restated since"],
    [30, "A", IF, "Exclude agriculture from all free-trade deals"],
    [31, "A", IF],
    [32, "A", IF, "Gradually dismantle existing wind farms"],
    [35, "A", IF, "Allow pesticides where there's no alternative"],
    [38, "A", INST22, "Two-thirds of seats, likely with a majority bonus"],
    [39, "A", INST22, "500,000 signatures"],
    [40, "A", INST22, "Single seven-year term"],
    [43, "D", FDV, "102 of 122 RN deputies voted against"],
    [45, "A", IF, "Primary and middle school"],
    [46, "A", IF, "Legal ban on the Islamic headscarf in public"],
    [48, "A", IM22],
    // second pass
    [22, "A", VSAV, "Voted for algorithmic video surveillance; not facial recognition as such"],
    [33, "A", CAR24, "Bardella wants the 2035 ban reversed"],
    // statements 54–61 (18 Nov 2026)
    [55, "A", RNP24, "Le Pen restated the fuel cut in September 2026 (Sud Radio)"],
    [56, "D", ZUC25, "Party record: RN deputies"],
    [57, "D", DUP25, "Party record: RN deputies voted for the Duplomb law"],
    [59, "A", RNS24, "Prefers 'a real return of military service' to the SNU; Le Pen's 2017 programme had a three-month service"],
    [60, "N", RS26, "Party record: RN deputies mostly abstained (14 abstentions, 2 against)"],
    [61, "D", V16],
    // statements 62–64 (18 Nov 2026)
    [62, "D", DP26, "Leaving the EU is no longer the aim; treaty revision is"],
    [63, "D", EU26, "Stay in the euro; position changed since 2017"],
    [64, "D", ETS26, "Bardella voted against ETS2 in 2023 and against the 2026 text"],
    // statements 65–66 (18 Nov 2026)
    [65, "D", PAL25, "Le Pen: \"le Hamastan et non la Palestine\"; Bardella: no two states while Hamas stands"],
    [66, "A", YAD26, "Party record: RN deputies backed the text in committee"],
    // weekly check, 7 Dec 2026
    [10, "D", IF12, "No increase in weekly working time; tax breaks on overtime"],
  ]),
  LFI: rows([
    [1, "A", IF, "Restore the ISF with a climate component"],
    [4, "A", IF, "Net SMIC to €1,700 at once"],
    [5, "A", IF, "100% above €12m"],
    [7, "A", IF, "62, then 60"],
    [9, "D", IF, "Benefits from day one; end sanctions for missed appointments"],
    [10, "D", IF, "Restore the 35-hour week"],
    [11, "D", IF],
    [13, "D", IF, "Full birthright citizenship, regularise undocumented workers"],
    [14, "D", IF],
    [15, "D", IF, "Guarantee access to AME"],
    [18, "D", IF],
    [21, "D", IF, "Return to the primacy of education (1945 ordinance)"],
    [22, "D", IF, "Ban it in public spaces"],
    [23, "A", IF, "Under a state monopoly"],
    [27, "A", IF],
    [29, "A", IF, "Calls for sanctions on the Netanyahu government"],
    [31, "D", IF, "Close plants progressively, stop EPR2"],
    [32, "D", IF, "45 GW offshore wind by 2050"],
    [37, "A", IF],
    [38, "A", IF],
    [39, "A", IF],
    [41, "A", IF],
    [42, "A", IF, "New Caledonian independence by 2028"],
    [43, "A", FDV, "62 of 71 LFI deputies voted for"],
    [45, "D", IF, "End the uniform experiment"],
    [47, "N", IF, "Repeal the Carle law, penalise segregating private schools"],
    [48, "D", IF, "Elect the heads of public broadcasters"],
    // second pass
    [26, "A", ACC26R, "The agreement commits to delivering weapons while the war lasts; LFI voted against the 2024 security accord"],
    // weekly check, 16 Nov 2026: 2027 programme
    [6, "A", LFI_E2C1, "Public poles in strategic sectors: medicines, transport, banking, energy, arms"],
    [19, "D", LFI_F6C2, "\"Sortir de la logique du tout carcéral\""],
    [25, "N", LFI_M6C1, "EU rules set aside only where less ambitious than French social or green ones; stays in the EU and the euro"],
    [30, "A", LFI_M6C1, "Calls the Mercosur deal destructive; veto on free-trade deals"],
    [53, "A", LFI_M6C2, "Strengthen the UN presence in Lebanon"],
    // statements 54–61 (18 Nov 2026)
    [54, "A", LOY26, "Extend rent control to the whole country"],
    [56, "A", ZUC25, "Party record: LFI deputies"],
    [57, "A", DUP25, "Party record: LFI deputies voted against the Duplomb law"],
    [59, "A", LFIS26, "Compulsory citizen service, with military service as an option within it"],
    [60, "D", RS26, "Party record: LFI deputies voted against as a bloc"],
    [61, "A", IF12],
    // statements 62–64 (18 Nov 2026)
    [62, "D", FV26, "Stay in the EU and disobey the treaties"],
    [64, "D", ETS26, "Party record: LFI MEPs voted against ETS2 in 2023"],
    // statements 65–66 (18 Nov 2026)
    [65, "A", PALJ25, "Mélenchon: a \"victoire morale\", but why wait"],
    [66, "D", YADW26, "Mélenchon welcomed the bill's withdrawal; LFI obstructed it"],
    // weekly check, 14 Dec 2026
    [44, "A", LFI_G4C4, "\"Réguler l'installation des médecins\"; no fixed posting period"],
  ]),
  HOR: rows([
    [3, "A", IF, "Cut production taxes by €50bn a year"],
    [5, "D", IF, "Raise donation allowances, keep the Dutreil pact"],
    [7, "D", IF, "Raise the age to 65"],
    [8, "A", IF, "Early exit for one in three workers, by job hardship"],
    [11, "A", IF, "250,000 posts over five years"],
    [13, "A", IF, "Quotas, restrict family immigration"],
    [14, "N", IF, "Suspend it in Mayotte only"],
    [17, "A", IF, "Immediate expulsion of foreign offenders; return centres"],
    [19, "A", IF],
    [20, "A", IF, "For serious offences"],
    [21, "A", IF, "For drug trafficking: lift the minority excuse"],
    [22, "A", IF, "Targeted use in a 'narco state of emergency'"],
    [31, "A", IF],
    [35, "A", IF, "No over-transposition of EU farm rules"],
    [43, "N", FDV, "Horizons deputies split, 14 for and 18 against"],
    // second pass
    [1, "D", PH_FIN, "No new tax for five years"],
    [2, "A", PHE26, "Spending cuts to carry the budget effort; no deficit figure"],
    [9, "A", PHE26, "Cut maximum benefit period from 18 to 12 months for under-50s"],
    [10, "A", PH_TRA, "35 hours no longer compulsory; firms set working time by agreement"],
    [26, "A", PH_DEF, "Full share of financial and operational support"],
    [30, "A", MERV],
    [38, "D", PROP25, "Defends the current system unless local and national mandates can be combined again"],
    [45, "N", PH_ECO, "School heads could impose uniforms; not a national rule"],
    // statements 54–61 (18 Nov 2026)
    [55, "D", AID26, "Targeted, temporary aid rather than tax cuts"],
    [56, "D", PH_FIN, "No new tax for five years"],
    [57, "D", DUP25, "Party record: Horizons deputies voted for the Duplomb law"],
    [58, "A", DEF26, "3% of GDP"],
    [60, "A", PH_ENF, "Keep the ban but have the law rewritten"],
    // statements 62–64 (18 Nov 2026)
    [62, "D", EU26, "A strong Europe with national sovereignty kept"],
    [63, "D", EU26],
    // statements 65–66 (18 Nov 2026)
    [66, "A", YAD26, "Party record: Horizons deputies backed the text"],
    // weekly check, 7 Dec 2026
    [18, "N", PH_IMM, "Align benefits paid to foreigners with the European average"],
    [24, "A", PH_SEC, "Fight Islamism and 'eradicate' the Muslim Brotherhood"],
    [44, "N", PH_SAN, "One week a year per doctor in short-staffed areas; limits on where doctors set up if talks fail"],
    [48, "D", APP26, "Calls a public information service legitimate and criticises plans to abolish it"],
    [54, "D", PH_LOG, "Leave rent control to each mayor"],
    [59, "A", PH_DEF, "Compulsory, universal national service, military or civilian"],
  ]),
  PP: rows([
    [1, "A", IF, "Zucman tax: 2% minimum on fortunes over €100m"],
    [4, "A", IF, "Net SMIC to €1,700"],
    [5, "A", IF, "Top rate 50% above €1.8m"],
    [7, "A", IF],
    [8, "A", IF, "Job hardship at the centre of any reform"],
    [9, "D", IF, "Repeal the Macron unemployment reform"],
    [13, "D", IF, "Regularise undocumented workers, repeal the 2024 law"],
    [23, "N", IF, "A citizens' convention on drugs, legalisation included"],
    [26, "A", IF, "Drastically increase military aid"],
    [28, "N", IF, "A €500bn European defence fund, not an army"],
    [31, "N", IF, "Extend existing reactors"],
    [36, "D", IF, "Net zero by 2050"],
    [37, "A", IF, "A constituent process"],
    [41, "A", IF, "Replace it with a constructive censure motion"],
    [43, "A", FDV, "Party record: 60 of 69 PS deputies voted for"],
    [47, "N", IF, "Bring private schools into the school map"],
    // second pass
    [22, "D", VSAV, "Party record: PS deputies voted against"],
    [29, "A", ISR24, "Party record: PS senator Hélène Conway-Mouret"],
    [30, "A", MERV, "Party record: PS deputies"],
    // statements 54–61 (18 Nov 2026)
    [56, "A", ZUC25, "Party record: Socialist group deputies, where Place publique sits"],
    [57, "A", DUP25, "Party record: Socialist group deputies voted against the Duplomb law"],
    [60, "N", RS26, "Party record: Socialist group split, 30 for and 28 abstentions"],
    // statements 62–64 (18 Nov 2026)
    [62, "D", EU26, "The most pro-European candidate on the page"],
    [63, "D", EU26, "Keep and reform"],
    [64, "N", ETS26, "Party record: Place publique and Socialist MEPs abstained in 2023"],
    // weekly check, 23 Nov 2026
    [59, "A", GLU26, "A ten-month compulsory civic service for all young people; its military part stays voluntary"],
    // weekly check, 7 Dec 2026
    [34, "A", IF12, "End the kerosene exemptions, raise the ticket tax"],
    [38, "A", GLUP26, "Before any dissolution of the Assembly"],
    [39, "A", GLUP26, "A 'citizens' initiative and deliberative' referendum"],
    [61, "A", IF12],
  ]),
  LR: rows([
    [3, "A", IF, "Cut production taxes by €15bn"],
    [5, "D", IF, "Exemptions for young heirs"],
    [7, "D", IF, "Minimum 63, full pension at 65"],
    [8, "A", IF, "Hardship rules set job by job"],
    [10, "A", IF],
    [11, "A", IF, "Don't replace 600,000 retirements over ten years"],
    [13, "A", IF, "Visa and residence quotas set by law"],
    [14, "A", IF],
    [17, "A", IF, "Mandatory expulsion written into the Constitution"],
    [18, "N", IF, "Benefits after five years of legal residence and work"],
    [20, "A", IF, "For violence against people in authority"],
    [22, "A", IF],
    [25, "A", IF, "In some cases"],
    [31, "A", IF],
    [32, "A", IF, "End subsidies for onshore wind and solar"],
    [35, "A", IF, "Ban over-transposition, scrap the precautionary principle"],
    [39, "A", IF, "Halve the signature threshold"],
    [43, "D", FDV, "Party record: 42 of 49 Droite républicaine deputies voted against"],
    // second pass
    [1, "D", IF12, "Restore public finances with no tax rise"],
    [26, "A", IF12, "Keep aid at its current level"],
    [29, "D", ISR24, "Party record: LR senators Karoutchi and Perrin"],
    [30, "A", MERV],
    [38, "D", PROP25, "Retailleau opposed"],
    // statements 54–61 (18 Nov 2026)
    [55, "D", LRT26, "Cut fuel costs by scrapping energy-saving certificates instead; criticised the 5.5% VAT proposal"],
    [56, "D", IF12, "Restore public finances with no tax rise"],
    [57, "D", DUP25, "Party record: LR deputies voted for the Duplomb law"],
    [58, "A", DEF26, "€100 billion a year by the end of the term, about 3% of GDP"],
    [60, "A", RS26, "Party record: LR deputies"],
    // statements 62–64 (18 Nov 2026)
    [62, "D", EU26, "Pro-European, with more national sovereignty"],
    [63, "D", EU26],
    // statements 65–66 (18 Nov 2026)
    [65, "D", PALJ25W, "Party record: LR leaders called it useless and counterproductive"],
    [66, "A", YAD26, "Party record: Droite républicaine deputies backed and co-signed the text"],
    // weekly check, 7 Dec 2026
    [2, "A", IF12, "€197bn in savings by 2032, €146bn of it to cut the deficit"],
    [9, "A", IF12, "End benefits at the third refusal of a reasonable offer"],
    [15, "A", IF12, "Replaced by emergency aid for vital care only"],
    [16, "A", LR_INS, "A constitutional reform covering immigration caps, put to referendum in autumn 2027"],
    [59, "A", IF12, "A selective compulsory military service"],
  ]),
  NE: rows([
    [1, "D", IF, "Abolish the IFI"],
    [3, "A", IF, "Corporate tax to 20%"],
    [5, "D", IF],
    [7, "D", IF, "Legal age 65"],
    [11, "A", IF, "Cut half of the state's 1,200 agencies"],
    [13, "A", IF, "Quotas by economic need, tighter family reunification"],
    [15, "A", IF],
    [17, "A", IF],
    [18, "N", IF, "After five years of legal residence"],
    [20, "A", IF],
    [21, "A", IF, "Criminal majority at 16"],
    [24, "A", IF, "Ban the Muslim Brotherhood"],
    [25, "A", IF, "Review the hierarchy of norms"],
    [31, "A", IF],
    [35, "A", IF],
    [46, "A", IF],
    [47, "D", IF, "A school allowance usable at private schools"],
    // statements 54–61 (18 Nov 2026)
    [58, "A", DEF26, "3% to 3.5% of GDP"],
    [59, "A", DEF26, "A short compulsory national service, in barracks and uniform"],
    // weekly check, 7 Dec 2026
    [2, "A", IF12, "€200bn in savings by 2032; public spending down 8 points of GDP in ten years"],
    [10, "N", NE_35, "Let any company agreement depart from the legal working week"],
    [14, "A", NE_IMM, "End its automatic character"],
    [16, "A", NE_IMM, "By referendum, put immigration control above the right to family reunification"],
    [19, "A", NE_STR, "20,000 places"],
    [26, "A", IF12, "Keep supporting Ukraine"],
    [36, "D", NE_NRG, "Net zero by 2050, within an international strategy"],
    [39, "A", NE_STR, "A true popular-initiative referendum"],
    [48, "N", NE_SP, "Privatise France 2; close, merge or sell some other channels"],
    // weekly check, 14 Dec 2026
    [44, "D", NE_LCP, "Doctors free to set up where they choose, with incentives for underserved areas"],
  ]),
  REN: rows([
    [2, "A", IF, "A constitutional golden rule on balanced budgets"],
    [3, "A", IF, "Abolish the CVAE"],
    [5, "D", IF],
    [7, "D", IF, "Remove the legal age, keep contribution length"],
    [9, "A", IF, "Reform unemployment insurance to push people into work"],
    [11, "A", IF, "100,000 posts through voluntary departures"],
    [30, "A", IF],
    [31, "A", IF, "One EPR a year"],
    [36, "D", IF, "Net zero by 2050"],
    [43, "A", FDV, "Party record: 64 of 92 EPR deputies voted for"],
    // second pass
    [1, "D", AT_TAX, "No tax rise for five years"],
    [21, "A", ATM25, "Attal's own bill: narrows the 'excuse of minority' for repeat offenders over 16"],
    [22, "A", VSAV, "Party record: Renaissance deputies"],
    [24, "A", ATI25, "A new offence of 'communautarisme'; ban the veil for under-15s in public"],
    [26, "A", AT_UKR, "Europeans should coordinate to supply ground-to-air defences"],
    [29, "N", ISR24, "Macron called for a halt to arms used in Gaza; Yaël Braun-Pivet opposed 'disarming Israel'"],
    [38, "N", PROP25, "Party record: Renaissance sceptical, 'not a priority'"],
    [45, "N", ATU23, "As education minister: 'not yet convinced', backed a large trial"],
    // statements 54–61 (18 Nov 2026)
    [55, "D", AID26, "Targeted, temporary aid rather than tax cuts"],
    [56, "D", AT_TAX, "No tax rise for five years"],
    [57, "D", DUP25, "Party record: EPR deputies voted for the Duplomb law (64 for, 14 against)"],
    [60, "A", AT_RS, "Second signatory of the bill"],
    // statements 62–64 (18 Nov 2026)
    [62, "D", EU26, "Deeper integration"],
    [63, "D", EU26],
    [64, "A", ETS26, "Party record: Renew MEPs voted for ETS2 in 2023"],
    // statements 65–66 (18 Nov 2026)
    [65, "A", PALJ25W, "Party record: EPR deputies called it historic; Caroline Yadan dissented"],
    [66, "A", YAD26, "Party record: EPR deputies, Attal's group, co-signed and championed the text"],
    // weekly check, 7 Dec 2026
    [12, "A", AT_TRA, "Extend profit-sharing to small firms"],
    [13, "A", AT_FRO, "'Take in fewer to take them in better'; quotas, less family reunification"],
    [17, "A", AT_DP, "Ban from French territory for any offence by a foreigner without papers"],
    [19, "A", AT_JUS, "New places through an exceptional law"],
    [58, "A", AT_DP, "3.5% of GDP by 2035"],
  ]),
  ECO: rows([
    [1, "A", IF],
    [5, "A", IF],
    [7, "A", IF, "62, then 60"],
    [8, "A", IF, "Restore the four hardship criteria"],
    [9, "D", IF],
    [13, "D", IF],
    [14, "D", IF],
    [15, "D", IF],
    [19, "D", IF, "Moratorium on new prisons"],
    [21, "D", IF],
    [22, "D", IF],
    [23, "A", IF],
    [26, "A", IF, "\"Support Ukraine\""],
    [30, "A", IF, "No trade deal that fails climate criteria"],
    [31, "D", IF, "Phase out nuclear over 20 years"],
    [37, "A", IF, "A constituent assembly"],
    [41, "A", IF],
    [43, "A", FDV, "Party record: 35 of 38 ecologist deputies voted for"],
    [47, "N", IF, "Cut public funding of private schools to 50%"],
    // second pass
    [29, "A", ISR24, "Party record: ecologist senator Akli Mellouli"],
    [38, "A", IF12, "Fully proportional, no majority bonus"],
    // statements 54–61 (18 Nov 2026)
    [56, "A", ZUC25, "Party record: Écologiste deputies"],
    [57, "A", DUP25, "Party record: Écologiste deputies voted against the Duplomb law"],
    [60, "A", RS26, "Party record: Écologiste deputies, 19 for, 7 against, 7 abstentions"],
    // statements 62–64 (18 Nov 2026)
    [62, "D", EU26, "Stronger European integration"],
    [64, "D", ETS26, "Party record: most Green MEPs voted against the 2023 deal"],
    // statements 65–66 (18 Nov 2026)
    [65, "A", PALJ25W, "Party record: Écologiste group leader called it a duty"],
    // weekly check, 7 Dec 2026
    [4, "A", IF12, "€2,000 gross from 2027"],
    [10, "D", IF12, "32 hours for hard or night jobs, with no pay cut"],
    [27, "A", ACC26, "A gradual exit from NATO, starting with the integrated command"],
    [39, "A", IF12, "To propose or repeal laws"],
    [61, "A", IF12],
  ]),
  REC: rows([
    [1, "D", IF],
    [3, "A", IF],
    [5, "D", IF, "Abolish inheritance duties"],
    [11, "A", IF, "Don't replace 800,000 posts"],
    [13, "A", IF, "Two million fewer immigrants"],
    [14, "A", IF],
    [15, "A", IF],
    [16, "A", IF, "Migration law by referendum"],
    [17, "A", IF],
    [18, "A", IF],
    [19, "A", IF, "100,000 places"],
    [20, "A", IF],
    [31, "A", IF],
    [32, "A", IF, "End public support for renewables"],
    [47, "D", IF],
    [48, "A", IF],
    // statements 54–61 (18 Nov 2026)
    [58, "D", DEF26, "2022 programme: €70 billion a year by 2030, about 2% of GDP"],
    // statements 62–64 (18 Nov 2026)
    [63, "D", EU26, "Stay in the euro, with fewer powers for the ECB"],
    // weekly check, 7 Dec 2026
    [2, "A", IF12, "A €280bn plan to restore public finances and cut spending, with tax cuts"],
    [25, "A", IF12, "New French laws to prevail over earlier international texts (article 55)"],
  ]),
  PCF: rows([
    [1, "A", IF],
    [4, "A", IF, "SMIC to €2,200 gross"],
    [5, "A", IF],
    [6, "A", IF, "Nationalise EDF, Engie and Total"],
    [11, "D", IF, "Recruit 500,000 civil servants"],
    [27, "A", IF, "\"Refuse alignment on NATO\""],
    [29, "A", IF, "Sanctions on the Israeli government"],
    [31, "A", IF],
    [43, "A", FDV, "Party record: 11 of 17 GDR deputies voted for"],
    // second pass
    [3, "D", PCF22, "2022: a new corporate tax, higher for firms that offshore or cut jobs"],
    [7, "A", ROU_RET, "Retirement at 60"],
    [10, "D", PCF22, "2022: move to a 32-hour week"],
    [22, "D", VSAV, "Party record: GDR deputies"],
    [26, "D", IF12, "Keep support at its current level, but no weapons or troops"],
    [30, "A", MERV, "Party record: GDR deputies"],
    [39, "A", PCF22, "2022: referendums triggered by a million citizens"],
    // statements 54–61 (18 Nov 2026)
    [55, "A", PCFT25, "Party record: communist senators' bill"],
    [56, "A", ZUC25, "Party record: GDR deputies"],
    [57, "A", DUP25, "Party record: GDR deputies voted against the Duplomb law"],
    [58, "D", DEF26, "Cancel the planned €36 billion rise in defence spending"],
    [60, "N", RS26, "Party record: GDR deputies split, 6 for, 3 against, 5 abstentions"],
    // statements 62–64 (18 Nov 2026)
    [62, "D", EU26, "European cooperation kept, competition policy criticised"],
    // statements 65–66 (18 Nov 2026)
    [65, "A", PAL25, "Roussel: recognition comes \"bien tardivement\""],
    [66, "D", YAD26, "Party record: communist deputies called it a censorship law"],
    // weekly check, 7 Dec 2026
    [48, "D", ROU_AUD, "Guaranteed long-term funding for public television and radio"],
  ]),
  DLF: rows([
    [1, "A", IF, "On very large fortunes, excluding the main home"],
    [5, "N", IF, "Exempts business transfers only"],
    [13, "A", IF],
    [14, "A", IF, "By referendum"],
    [15, "A", IF],
    [18, "A", IF],
    [19, "A", IF, "40,000 places"],
    [20, "A", IF],
    [25, "A", IF],
    [26, "D", IF, "Seek peace and renew partnership with Russia"],
    [27, "A", IF],
    [30, "A", IF],
    [31, "A", IF],
    [32, "A", IF, "End state aid for wind"],
    [33, "A", IF],
    [45, "A", IF],
    // statements 54–61 (18 Nov 2026)
    [58, "D", DEF26, "2.5% of GDP"],
    [59, "A", DEF26, "Three months' compulsory civic service, with a one-year military option"],
    // statements 62–64 (18 Nov 2026)
    [62, "A", NDA26, "A negotiated exit towards a 'Europe of nations'"],
    [63, "N", FV26, "Leaving the euro 'envisaged'; another comparator lists him as staying"],
    // weekly check, 7 Dec 2026
    [3, "A", IF12, "Cut production taxes"],
    [4, "A", IF12, "€1,600 net, offset by lower employee contributions"],
    [6, "A", IF12, "A bigger state role in the large defence groups"],
    [12, "A", IF12, "Lower corporate tax for firms with employee shareholders"],
    [39, "A", IF12, "For laws and the Constitution"],
  ]),
  DEB: rows([
    [8, "A", IF, "Extra quarters for exposed jobs"],
    // second pass
    [43, "A", RUF25, "Voted for at first reading"],
    // statements 62–64 (18 Nov 2026)
    [62, "D", FV26, "No exit from the EU or the euro"],
    [63, "D", FV26],
  ]),
  XB: rows([
    // second pass: no 2027 programme yet; older statements as placeholders
    [3, "A", XB21, "2021: a bigger cut in production taxes"],
    [7, "D", XB19, "2019: retirement at 64 by 2030, then 65"],
  ]),
};

export function positionOf(code: CandidateCode, id: number, codes: Codes = CODES): Position {
  return codes[code]?.[id]?.p ?? "-";
}

/** Log of every change after the first pass, newest first, as the Israel compass keeps one. */
export const CHANGES: { date: string; candidate: CandidateCode; statement: number; from: Position; to: Position; why: string }[] = [
  { date: "2026-12-07", candidate: "LFI", statement: 26, from: "N", to: "A", why: "LFI's agreement with Les Écologistes commits to delivering weapons to Ukraine while the war lasts (LCP, 1 Dec 2026). Still a placeholder: the Écologistes' members vote on it in mid-December." },
  { date: "2026-12-07", candidate: "HOR", statement: 10, from: "N", to: "A", why: "Philippe's published programme says the 35 hours would no longer be compulsory. It replaces a placeholder from a third-party summary; his position itself hasn't changed." },
];
