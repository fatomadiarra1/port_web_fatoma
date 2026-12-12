// ⚠️ Contenu à personnaliser : remplacez les textes entre crochets par vos vraies informations.
// N'indiquez ici aucune donnée confidentielle (ce fichier est public dans le navigateur).
export interface Skill { readonly group: string; readonly items: readonly string[] }
export interface Experience { readonly period: string; readonly role: string; readonly org: string; readonly summary: string }
export interface Certification { readonly name: string; readonly issuer: string; readonly year: string }
export interface Project { readonly title: string; readonly description: string; readonly tags: readonly string[] }

export const profile = {
  name: 'Fatoma Diarra',
  title: '[Votre titre professionnel]',
  tagline: '[Une phrase d’accroche : votre valeur ajoutée pour les banques, télécoms et grandes entreprises.]',
  about: [
    '[Paragraphe 1 : votre parcours, votre expertise et vos domaines d’intervention.]',
    '[Paragraphe 2 : votre approche, vos valeurs, ce qui vous distingue.]',
  ],
  skills: [
    { group: 'Domaine 1', items: ['[Compétence A]', '[Compétence B]', '[Compétence C]'] },
    { group: 'Domaine 2', items: ['[Compétence D]', '[Compétence E]', '[Compétence F]'] },
    { group: 'Domaine 3', items: ['[Compétence G]', '[Compétence H]', '[Compétence I]'] },
  ] satisfies readonly Skill[],
  projects: [
    { title: '[Projet / Expérience 1]', description: '[Contexte, rôle, résultats mesurables.]', tags: ['[Tag]', '[Tag]'] },
    { title: '[Projet / Expérience 2]', description: '[Contexte, rôle, résultats mesurables.]', tags: ['[Tag]', '[Tag]'] },
    { title: '[Projet / Expérience 3]', description: '[Contexte, rôle, résultats mesurables.]', tags: ['[Tag]', '[Tag]'] },
  ] satisfies readonly Project[],
  cvUrl: '/cv-fatoma-diarra.pdf', // Remplacez public/cv-fatoma-diarra.pdf par votre vrai CV
  experiences: [
    { period: '[2023 — Présent]', role: '[Poste actuel]', org: '[Entreprise]', summary: '[Missions clés et résultats.]' },
    { period: '[2020 — 2023]', role: '[Poste précédent]', org: '[Entreprise]', summary: '[Missions clés et résultats.]' },
    { period: '[2016 — 2020]', role: '[Formation / Diplôme]', org: '[Établissement]', summary: '[Spécialité, mention, projets.]' },
  ] satisfies readonly Experience[],
  certifications: [
    { name: '[Certification 1]', issuer: '[Organisme]', year: '[Année]' },
    { name: '[Certification 2]', issuer: '[Organisme]', year: '[Année]' },
    { name: '[Certification 3]', issuer: '[Organisme]', year: '[Année]' },
  ] satisfies readonly Certification[],
} as const;
