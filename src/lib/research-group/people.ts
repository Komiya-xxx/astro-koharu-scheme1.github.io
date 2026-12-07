import { sitePath } from '@lib/site-path';

export interface Member {
  slug: string;
  name: string;
  group: 'Researchers' | 'Grad Students' | 'Alumni';
  role: string;
  biography?: string;
  interests?: readonly string[];
  education?: readonly string[];
  universityProfile?: string;
}

export const university = 'Sichuan University';

export const groupLead: Member = {
  slug: 'libing-yun',
  name: 'Libing Yun',
  group: 'Researchers',
  role: 'Associate Professor',
  biography:
    'Libing Yun is an associate professor in the Department of Forensic Medicine at Sichuan University’s West China School of Basic Medical Sciences & Forensic Medicine. His teaching, research, and forensic appraisal work cover forensic pathology and clinical forensic medicine. His current research focuses on sudden cardiac death and injuries caused by microorganisms.',
  interests: ['Forensic Pathology', 'Clinical Forensic Medicine', 'Forensic Microbiology'],
  education: [
    'PhD in Forensic Medicine, 2006–2010 · Sichuan University',
    'MSc in Forensic Medicine, 2003–2006 · Sichuan University',
    'BSc in Forensic Medicine, 1998–2003 · West China University of Medical Sciences, Sichuan University',
  ],
  universityProfile: 'https://jcfy.scu.edu.cn/szdw/zrjs/fjs_fyjy_tpfyjy/ylb.htm',
};

export const memberGroups: readonly Member['group'][] = ['Researchers', 'Grad Students', 'Alumni'];

export const members: readonly Member[] = [
  groupLead,
  { slug: 'qikai-wang', name: 'Qikai Wang', group: 'Grad Students', role: 'Graduate Student' },
  {
    slug: 'yuhang-wu',
    name: 'Yuhang Wu',
    group: 'Grad Students',
    role: 'Graduate Student',
    biography: 'Yuhang Wu’s interests include metagenomics, pathology, and data analysis with GNU/Linux, Python, and R.',
    interests: ['Forensic Microbiology', 'Metagenomics', 'Bioinformatics', 'Forensic Pathology'],
    education: [
      'Graduate studies in Basic Medicine, 2023–2026 · Sichuan University',
      'BSc in Forensic Medicine, 2018–2023 · Sichuan University',
    ],
  },
  { slug: 'zeyang-zhang', name: 'Zeyang Zhang', group: 'Grad Students', role: 'Graduate Student' },
  { slug: 'dianyi-zhou', name: 'Dianyi Zhou', group: 'Grad Students', role: 'Graduate Student' },
  { slug: 'xiangwang-he', name: 'Xiangwang He', group: 'Alumni', role: 'Graduated Student' },
  { slug: 'xinyu-huang', name: 'Xinyu Huang', group: 'Alumni', role: 'Graduated Student' },
  { slug: 'linfeng-li', name: 'Linfeng Li', group: 'Alumni', role: 'Graduated Student' },
  { slug: 'juntao-li', name: 'Juntao Li', group: 'Alumni', role: 'Graduated Student' },
  { slug: 'yuntao-sun', name: 'Yuntao Sun', group: 'Alumni', role: 'Graduated Student' },
];

export const membersByName = new Map(members.map((member) => [member.name, member]));

export function memberUrl(member: Member): string {
  return sitePath(`/author/${member.slug}/`);
}
