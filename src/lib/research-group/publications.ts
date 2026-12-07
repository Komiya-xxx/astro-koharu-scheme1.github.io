import { sitePath } from '@lib/site-path';

export interface Publication {
  slug: string;
  title: string;
  authors: readonly string[];
  date: string;
  source: string;
  doi: string;
  summary: string;
}

const records: readonly Publication[] = [
  {
    slug: 'fmicb2026',
    title:
      'Intestinal microbiome gone native: gut microbiome shift and resistome diversity in first homecoming giant panda family',
    authors: [
      'Yuhang Wu',
      'Linhua Deng',
      'Xiangwang He',
      'Dianyi Zhou',
      'Shanshan Ling',
      'Ming He',
      'Qian Wang',
      'Chengdong Wang',
      'Minglei Wang',
      'Honglin Wu',
      'Linfeng Li',
      'Desheng Li',
      'Libing Yun',
    ],
    date: '2026-03-26',
    source: 'Frontiers in Microbiology, 17, 1737792',
    doi: '10.3389/fmicb.2026.1737792',
    summary:
      'This study followed changes in the gut microbiome and surveyed antibiotic-resistance genes in a giant panda family after its return to China.',
  },
  {
    slug: 'gb2025',
    title: 'Ancient genomes give insight into 160,000 years of East Asian population dynamics and biological adaptation',
    authors: [
      'Guanglin He',
      'Yuntao Sun',
      'Shuhan Duan',
      'Lintao Luo',
      'Qiuxia Sun',
      'Bowen Li',
      'Libing Yun',
      'Chao Liu',
      'Mengge Wang',
    ],
    date: '2025-12-10',
    source: 'Genome Biology, 26(1), 420',
    doi: '10.1186/s13059-025-03859-1',
    summary:
      'This review uses ancient DNA to trace 160,000 years of East Asian population history. It examines migration, population mixing, and the relationship between changing environments and human adaptation.',
  },
  {
    slug: 'ijms2025',
    title:
      'Risk Factors and Genetic Insights into Coronary Artery Disease-Related Sudden Cardiac Death: A Molecular Analysis of Forensic Investigation',
    authors: ['Xiangwang He', 'Linfeng Li', 'Dianyi Zhou', 'Zhi Yan', 'Min Liu', 'Libing Yun'],
    date: '2025-04-08',
    source: 'International Journal of Molecular Sciences, 26(8), 3470',
    doi: '10.3390/ijms26083470',
    summary:
      'Using autopsy findings and genetic screening, the authors compared people who died suddenly from coronary artery disease with a control group with silent coronary disease. The study examined clinical risk factors and rare genetic variants.',
  },
  {
    slug: 'jgg2024',
    title:
      'Distinguished biological adaptation architecture aggravated population differentiation of Tibeto-Burman-speaking people',
    authors: [
      'Yuntao Sun',
      'Mengge Wang',
      'Qiuxia Sun',
      'Yan Liu',
      'Shuhan Duan',
      'Zhiyong Wang',
      'Yunyu Zhou',
      'Jun Zhong',
      'Yuguo Huang',
      'Xinyu Huang',
      'Qingxin Yang',
      'Xiangping Li',
      'Haoran Su',
      'Yan Cai',
      'Xiucheng Jiang',
      'Jing Chen',
      'Jiangwei Yan',
      'Shengjie Nie',
      'Liping Hu',
      'Junbao Yang',
      'Renkuan Tang',
      'Chuan-Chao Wang',
      'Chao Liu',
      'Xiaohui Deng',
      'Libing Yun',
      'Guanglin He',
    ],
    date: '2024-06-08',
    source: 'Journal of Genetics and Genomics, 51(5), 517–530',
    doi: '10.1016/j.jgg.2023.10.002',
    summary:
      'The authors compared genomic data from Tibeto-Burman-speaking populations to examine population history and how local adaptation contributed to genetic differences between groups.',
  },
  {
    slug: 'fsi2024',
    title:
      'A comparative assessment of time-consuming and laborious diatom analysis: Brief experimentation with suggestion of automatic identification',
    authors: [
      'Yuhang Wu',
      'Lisiteng Luo',
      'Yuyang Li',
      'Yuntao Sun',
      'Xinyu Huang',
      'Yuchi Zhou',
      'Yi Wang',
      'Yongqing Wang',
      'Debing Zeng',
      'Libing Yun',
    ],
    date: '2024-01-17',
    source: 'Forensic Science International, 355, 111939',
    doi: '10.1016/j.forsciint.2024.111939',
    summary:
      'The study compared how researchers with different technical backgrounds identify diatoms in forensic drowning investigations. It discusses the workload and consistency of manual identification and the potential for automation.',
  },
  {
    slug: 'fcvm2022',
    title:
      'Diagnostic value of cardiac miR-126-5p, miR-134-5p, and miR-499a-5p in coronary artery disease-induced sudden cardiac death',
    authors: ['Linfeng Li', 'Xiangwang He', 'Min Liu', 'Libing Yun', 'Bin Cong'],
    date: '2022-08-25',
    source: 'Frontiers in Cardiovascular Medicine, 9, 944317',
    doi: '10.3389/fcvm.2022.944317',
    summary:
      'The authors investigated whether three cardiac microRNAs could support the forensic diagnosis of sudden cardiac death associated with coronary artery disease.',
  },
  {
    slug: 'cmj2022',
    title: 'Epidemiological characteristics of all-cause mortality reviewing out-hospital death under the clouds of COVID-19',
    authors: [
      'Linfeng Li',
      'Weidong Yan',
      'Yongqing Wang',
      'Dezhi Chen',
      'Yuanchang Qiao',
      'Min Liu',
      'Bin Cong',
      'Libing Yun',
    ],
    date: '2022-02-08',
    source: 'Chinese Medical Journal, 135(17), 2113–2115',
    doi: '10.1097/CM9.0000000000002146',
    summary:
      'This letter examines out-of-hospital deaths as a source of evidence about all-cause mortality during the COVID-19 pandemic.',
  },
  {
    slug: 'fsir2021',
    title: 'Forensic aspects about fatal morphine intoxication of an unusual body packer: Case report and literature review',
    authors: ['Juntao Li', 'Fu Zhang', 'Yan Gu', 'Yi Ye', 'Linfeng Li', 'Min Liu', 'Xufu Yi', 'Libing Yun'],
    date: '2021-05-13',
    source: 'Forensic Science International: Reports, 3, 100207',
    doi: '10.1016/j.fsir.2021.100207',
    summary:
      'This forensic case report describes a death from morphine intoxication and reviews published cases to inform medico-legal assessment.',
  },
  {
    slug: 'jflm2021',
    title:
      'Awareness on tetrodotoxin of illegal activity: forensic issue from a rare homicide case report and literature review',
    authors: ['Juntao Li', 'Xiangyu Zhang', 'Yi Ye', 'Xuewen Li', 'Yan Gu', 'Libing Yun'],
    date: '2021-03-22',
    source: 'Journal of Forensic and Legal Medicine, 79, 102152',
    doi: '10.1016/j.jflm.2021.102152',
    summary:
      'The authors report a rare forensic toxicology case involving tetrodotoxin and review its identification in biological specimens.',
  },
];

export const publications = records.toSorted((first, second) => second.date.localeCompare(first.date));

export function publicationUrl(publication: Publication): string {
  return sitePath(`/publication/journal/${publication.slug}/`);
}

export function doiUrl(publication: Publication): string {
  return `https://doi.org/${publication.doi}`;
}
