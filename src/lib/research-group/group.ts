export const researchAreas = ['Forensic Cardiopathology', 'Forensic Microbiology'] as const;

export const areaSummaries: Record<(typeof researchAreas)[number], string> = {
  'Forensic Cardiopathology':
    'He et al. (2025) compared 241 matched pairs of people with coronary artery disease. Right coronary artery narrowing and unstable plaques were more common in those who died suddenly than in those who died from trauma. Li et al. (2022) also studied three microRNAs in heart tissue from 60 people to see how well they distinguished the two causes of death.',
  'Forensic Microbiology':
    'Wu et al. (2024) studied how experience affects the identification of diatoms in drowning investigations. Examiners reviewed 55 samples from 18 cases using scanning electron microscopy. The groups performed similarly in identifying positive cases, but junior staff and new trainees differed in how they classified diatoms.',
};

export const campusPhotos = {
  bridge: '/img/research-group/campus-bridge.jpg',
  tower: '/img/research-group/campus-tower.jpg',
  rooftops: '/img/research-group/campus-rooftops.jpg',
};
