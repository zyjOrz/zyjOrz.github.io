import type { ReactNode } from 'react';

// All homepage content lives in this file. Components only handle layout,
// so adding a news item or a paper never requires touching the markup.

export function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {children}
    </a>
  );
}

function Highlight({ children }: { children: ReactNode }) {
  return <span className="highlight">{children}</span>;
}

/* ------------------------------------------------------------------ profile */

export const profile = {
  name: 'Yujia Zeng',
  email: 'yujiazng@gmail.com',
  portrait: '/images/portrait.webp',
  links: [
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=3hZIwCoAAAAJ' },
    { label: 'GitHub', href: 'https://github.com/zyjOrz' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yujiazng/' },
    { label: 'X', href: 'https://x.com/zyjOrz' },
    { label: 'CV', href: '/Resume.pdf' },
  ],
};

export const bio: ReactNode = (
  <>
    <p>
      I am a fourth-year undergraduate student at the University of Science and Technology of China
      (USTC), majoring in Artificial Intelligence in the School of the Gifted Young (SGY), where I rank
      first in GPA among Artificial Intelligence majors in SGY (1/23). I am currently a visiting student
      at the{' '}
      <ExtLink href="https://msc.berkeley.edu/">MSC Lab</ExtLink>, UC Berkeley, advised by{' '}
      <ExtLink href="https://msc.berkeley.edu/people/tomizuka.html">Prof. Masayoshi Tomizuka</ExtLink>,
      and I also work closely with{' '}
      <ExtLink href="https://hybrid-robotics.berkeley.edu/koushil/">Prof. Koushil Sreenath</ExtLink> at UC
      Berkeley and <ExtLink href="https://yilundu.github.io/">Prof. Yilun Du</ExtLink> at Harvard University.
      Before this, I was an algorithm intern at{' '}
      <ExtLink href="https://www.baidu.com/">Baidu</ExtLink> and{' '}
      <ExtLink href="https://hidreamai.com/home">HiDream.ai</ExtLink>.
    </p>
    <p>
      My research focuses on robotics and computer vision. I am currently seeking PhD
      opportunities for Fall 2027.
    </p>
  </>
);

/* --------------------------------------------------------------------- news */

// `plain` is an optional wording for the /classic page (which shows no award amounts).
export type NewsItem = { date: string; body: ReactNode; plain?: ReactNode };

export const news: NewsItem[] = [
  {
    date: 'Nov 2026',
    body: (
      <>
        Released <ExtLink href="https://finedex.github.io/">FineDex</ExtLink>.
      </>
    ),
  },
  {
    date: 'Oct 2026',
    body: (
      <>
        RoboSTAR received the <Highlight>Best Paper Award</Highlight> at the IROS 2026 NOC Workshop.
      </>
    ),
  },
  {
    date: 'Sep 2026',
    body: (
      <>
        Released <ExtLink href="https://www.yujiazeng.com/RoboSTAR/">RoboSTAR</ExtLink>.
      </>
    ),
  },
  {
    date: 'Jun 2026',
    body: (
      <>
        <ExtLink href="https://ringforcing.com/">Ring Forcing</ExtLink> was accepted to ECCV 2026.
      </>
    ),
  },
  {
    date: 'Apr 2026',
    body: <>ReconNet was accepted to ICIC 2026 as an oral presentation.</>,
  },
  {
    date: 'Mar 2026',
    body: (
      <>
        Arrived at the <ExtLink href="https://msc.berkeley.edu/">MSC Lab</ExtLink>, UC Berkeley, for
        on-site summer research.
      </>
    ),
  },
  { date: 'Mar 2025', body: <>Joined Baidu as a research intern.</> },
  { date: 'Dec 2024', body: <>Won a silver medal at the ICPC Hong Kong Regional.</> },
  {
    date: 'Sep 2024',
    body: <>Awarded the National Scholarship (¥10,000, top 1% GPA).</>,
    plain: <>Awarded the National Scholarship (top 1% GPA).</>,
  },
  { date: 'Apr 2024', body: <>Served as President of the Student Union, School of the Gifted Young.</> },
];

/* ------------------------------------------------------------- publications */

export type Publication = {
  title: string;
  // Mark equal contribution with a trailing "*". The site owner is highlighted automatically.
  // A long list can end with 'et al.' after the site owner.
  authors: string[];
  // Optional: a paper under review without a named venue shows only its status.
  venue?: string;
  venueDetail?: string;
  location?: string;
  highlight?: string;
  status?: string;
  // Both optional: a paper without a figure gets a placeholder, and one without
  // links gets an unlinked title.
  image?: string;
  links: { label: string; href: string }[];
  summary: string;
};

export const SELF = 'Yujia Zeng';

// Co-authors' pages: whatever the papers' project pages link each name to (a
// homepage, or else a GitHub, Scholar, OpenReview, DBLP or LinkedIn profile;
// for GenRec4D, the project pages of the same group's earlier papers). Every
// author name listed here becomes a link on the homepage and on /classic;
// names not listed stay plain text.
export const authorLinks: Record<string, string> = {
  // World Representation Policy
  'Nan Sun': 'https://nansun5410.github.io/',
  // FineDex, RoboSTAR
  'Nathan Jew': 'https://www.linkedin.com/in/nathan-jew-a31314273/',
  'Yuxin Chen': 'https://thomaschen98.github.io/',
  'Yuzhen Song': 'https://yuzhen-song.github.io/',
  'Runhan Huang': 'https://hrh6666.github.io/',
  'Chensheng Peng': 'https://pengchensheng.com/',
  'Yiyang Shao': 'https://yiyangshao2003.github.io/',
  'Alex Shao': 'https://alexshao.net/',
  'Koushil Sreenath': 'https://hybrid-robotics.berkeley.edu/koushil/',
  'Masayoshi Tomizuka': 'https://msc.berkeley.edu/people/tomizuka.html',
  'Yilun Du': 'https://yilundu.github.io/',
  // Ring Forcing
  'Bowen Xue': 'https://bowenxue.me/',
  'Brandon Y. Feng': 'https://brandonyfeng.github.io/',
  'Chenguo Lin': 'https://chenguolin.github.io/',
  'Yuchen Lin': 'https://wgsxm.github.io/',
  'Lvmin Zhang': 'https://lllyasviel.github.io/lvmin_zhang/',
  'Maneesh Agrawala': 'https://graphics.stanford.edu/~maneesh/',
  'Honglei Yan': 'https://dblp.org/pid/282/9638.html',
  'Panwang Pan': 'https://paulpanwang.github.io/',
  // StableWorld
  'Ying Yang': 'https://github.com/xbyym',
  'Zhengyao Lv': 'https://scholar.google.com/citations?user=FkkaUgwAAAAJ&hl=en',
  'Hubery Yin': 'https://openreview.net/profile?id=~Hubery_Yin1',
  'Chen Li': 'https://scholar.google.com/citations?user=WDJL3gYAAAAJ&hl=zh-CN',
  'Tianlin Pan': 'https://tianlinn.com/',
  'Haofan Wang': 'https://haofanwang.github.io/',
  'Binxin Yang': 'https://binxinyang.github.io/',
  'Ziwei Liu': 'https://liuziwei7.github.io/',
  'Chenyang Si': 'https://chenyangsi.top/',
  // GenRec4D
  'Chenpeng Su': 'https://github.com/scpoppin1207',
  'Jiuming Liu': 'https://liujiuming123.github.io/',
  'Chengwei Zhang': 'https://chengweialan.github.io/',
  'Yixiao Wang': 'https://yixiaowang7.github.io/',
  'Chenfeng Xu': 'https://www.chenfengx.com/',
  'Yichen Xie': 'https://yichen928.github.io/',
  'Wenzhao Zheng': 'https://wzzheng.net/',
  'Kurt Keutzer': 'https://people.eecs.berkeley.edu/~keutzer/',
  'Wei Zhan': 'https://zhanwei.site/',
};

export const publications: Publication[] = [
  {
    title: 'FineDex: Bridging Fine-Grained Human–Object Interaction Generation to Dexterous Humanoid Manipulation',
    authors: [
      'Yujia Zeng',
      'Yuxin Chen',
      'Yuzhen Song',
      'Runhan Huang',
      'Chensheng Peng',
      'Yiyang Shao',
      'Koushil Sreenath',
      'Masayoshi Tomizuka',
      'Yilun Du',
    ],
    status: 'Under review',
    image: '/images/pubs/finedex.webp',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2611.34884' },
      { label: 'Project page', href: 'https://finedex.github.io/' },
      { label: 'Dataset', href: 'https://huggingface.co/datasets/yujiazeng/finedex-annotations' },
    ],
    summary:
      'FineDex generates human-object interaction (HOI) motions following fine-grained instructions on hand selection, finger usage, and contacts, guiding an agent to discover physically feasible contact programs through test-time practice in a physics-based digital twin for real-world dexterous humanoid manipulation.',
  },
  {
    title: 'RoboSTAR: Next-Scale Autoregressive Sign Language Translation for Humanoid Robots',
    authors: ['Yujia Zeng*', 'Chensheng Peng*', 'Yuxin Chen*', 'Alex Shao', 'Nathan Jew', 'Masayoshi Tomizuka'],
    venue: 'IROS 2026 Workshop',
    venueDetail: 'Workshop on Nonverbal Cues for Human-Robot Cooperative Intelligence',
    highlight: 'Best Paper Award',
    status: 'Under review',
    image: '/images/pubs/robostar-full.webp',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2609.32250' },
      { label: 'Project page', href: 'https://www.yujiazeng.com/RoboSTAR/' },
      { label: 'Code', href: 'https://github.com/zyjOrz/RoboSTAR' },
      { label: 'Model', href: 'https://huggingface.co/Ivystream/RoboSTAR' },
    ],
    summary:
      'RoboSTAR translates speech/text into continuous sign language motion using part-wise finite scalar quantization and next-scale autoregression, refining synchronized body and hand motion from coarse to fine before retargeting it for humanoid robot execution.',
  },
  {
    title: 'Ring Forcing: Towards Precise Long-Term Memory for Autoregressive Video Diffusion',
    authors: [
      'Bowen Xue',
      'Brandon Y. Feng',
      'Chenguo Lin',
      'Yuchen Lin',
      'Yujia Zeng',
      'Lvmin Zhang',
      'Maneesh Agrawala',
      'Honglei Yan',
      'Panwang Pan',
    ],
    venue: 'ECCV 2026',
    location: 'Malmö, Sweden',
    image: '/images/pubs/ringforcing.webp',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2608.26794' },
      { label: 'Project page', href: 'https://ringforcing.com/' },
    ],
    summary:
      'We present Ring Forcing, an autoregressive video diffusion framework designed to robustly construct and precisely utilize long-term memory, which achieves superior minutes-long coherence and object permanence, significantly outperforming state-of-the-art methods.',
  },
  {
    title: 'ReconNet: Generative Recommendation with Control-Guided Diffusion Models',
    authors: ['Yujia Zeng'],
    venue: 'ICIC 2026',
    location: 'Toronto, Canada',
    highlight: 'Oral',
    image: '/images/pubs/reconnet.webp',
    links: [{ label: 'Paper', href: 'https://link.springer.com/chapter/10.1007/978-981-92-3384-7_1' }],
    summary:
      'This work reformulates sequential recommendation as a control-guided diffusion generation task, allowing user preferences across multiple domains to act as control signals that guide personalized recommendation item generation.',
  },
  {
    title: 'World Representation Policy: Predictive World Modeling for Scalable Robot Learning Beyond Visual Reconstruction',
    authors: [
      'Nan Sun*',
      'Runze Suo*',
      'Yongkun Yang*',
      'Lishan Yang*',
      'Wenxuan Song*',
      'Qinlei Xie',
      'Ryan Ruihan Gao',
      'Yujia Zeng',
      'et al.',
    ],
    status: 'Under review',
    image: '/images/pubs/wrp.webp',
    links: [{ label: 'Paper', href: 'https://arxiv.org/abs/2612.36783' }],
    summary:
      'WRP is a world-action model that predicts the future in semantic, spatiotemporal, and 3D geometric feature spaces instead of reconstructing pixels. Pretraining it on 10,000 hours of egocentric human video alone performs comparably to 1,000 hours of real robot data.',
  },
  {
    title: 'StableWorld: Towards Stable and Consistent Long Interactive Video Generation',
    authors: [
      'Ying Yang',
      'Zhengyao Lv',
      'Yujia Zeng',
      'Tianlin Pan',
      'Haofan Wang',
      'Yueming Lyu',
      'Binxin Yang',
      'Hubery Yin',
      'Chen Li',
      'Jing Lyu',
      'Ziwei Liu',
      'Chenyang Si',
    ],
    venue: 'arXiv 2026',
    image: '/images/pubs/stableworld.webp',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2601.15281' },
      { label: 'Project page', href: 'https://sd-world.github.io/' },
      { label: 'Code', href: 'https://github.com/xbyym/StableWorld' },
    ],
    summary:
      'StableWorld introduces a model-agnostic Dynamic Frame Eviction Mechanism that filters degraded frames while retaining geometrically consistent ones, reducing cumulative drift and improving stability and temporal consistency across interactive video generation frameworks.',
  },
  {
    title: 'GenRec4D: Hybrid 4D Gaussian Reconstruction with Feedforward and Generative Priors',
    authors: [
      'Chensheng Peng',
      'Chenpeng Su',
      'Chengwei Zhang',
      'Jiuming Liu',
      'Yujia Zeng',
      'Yixiao Wang',
      'Chenfeng Xu',
      'Yichen Xie',
      'Thomas Monninger',
      'Zhipeng Mo',
      'Sihao Ding',
      'Wenzhao Zheng',
      'Kurt Keutzer',
      'Masayoshi Tomizuka',
      'Wei Zhan',
    ],
    venue: 'IEEE TPAMI',
    venueDetail: 'IEEE Transactions on Pattern Analysis and Machine Intelligence',
    status: 'Under review',
    image: '/images/pubs/genrec4d.webp',
    links: [],
    summary:
      'GenRec4D reconstructs dynamic urban scenes by combining feedforward Gaussian initialization, pose-conditioned generation of shifted-trajectory views that serve as uncertain appearance priors grounded by projected LiDAR depth, and a short per-scene refinement, cutting per-scene optimization from hours to minutes without 3D bounding-box annotations.',
  },
];

// The papers shown on the homepage and on /classic: "Selected" by default and
// "All" on request, each in its own top-to-bottom order. Each entry is the
// start of a paper's title. A paper missing from `all` is added at its end, so
// a new paper never silently disappears there.
export const paperLists = {
  selected: ['FineDex', 'RoboSTAR'],
  all: ['World Representation Policy', 'FineDex', 'RoboSTAR', 'Ring Forcing', 'GenRec4D', 'StableWorld', 'ReconNet'],
};

// A name that matches no paper fails the build rather than quietly dropping it.
const pickPapers = (names: string[]) =>
  names.map((name) => {
    const paper = publications.find((entry) => entry.title.startsWith(name));
    if (!paper) throw new Error(`paperLists: no publication whose title starts with "${name}"`);
    return paper;
  });

export const selectedPapers = pickPapers(paperLists.selected);
const listedPapers = pickPapers(paperLists.all);
export const allPapers = [...listedPapers, ...publications.filter((paper) => !listedPapers.includes(paper))];

/* --------------------------------------------------------------- experience */

export type Entry = {
  period: string;
  org: string;
  orgUrl?: string;
  place?: string;
  role: string;
  note?: ReactNode;
  /** Square institution logo, shown beside the entry on /classic only. */
  logo?: string;
};

export const experience: Entry[] = [
  {
    period: 'Mar 2026 – Mar 2027',
    org: 'UC Berkeley',
    orgUrl: 'https://msc.berkeley.edu/',
    logo: '/images/logos/berkeley.webp',
    place: 'Berkeley, CA',
    role: 'Visiting Scholar, Mechanical Systems Control Lab',
    note: (
      <>
        Advised by{' '}
        <ExtLink href="https://msc.berkeley.edu/people/tomizuka.html">Prof. Masayoshi Tomizuka</ExtLink>.
      </>
    ),
  },
  {
    period: 'Sep 2026 – Present',
    org: 'Harvard University',
    orgUrl: 'https://www.harvard.edu/',
    logo: '/images/logos/harvard.webp',
    place: 'Cambridge, MA (remote)',
    role: 'Research Intern, Embodied Minds Lab',
    note: (
      <>
        Working with <ExtLink href="https://yilundu.github.io/">Prof. Yilun Du</ExtLink>.
      </>
    ),
  },
  {
    period: 'Oct 2026 – Present',
    org: 'UC Berkeley',
    orgUrl: 'https://hybrid-robotics.berkeley.edu/',
    logo: '/images/logos/berkeley.webp',
    place: 'Berkeley, CA',
    role: 'Research Collaboration',
    note: (
      <>
        Working with{' '}
        <ExtLink href="https://hybrid-robotics.berkeley.edu/koushil/">Prof. Koushil Sreenath</ExtLink>.
      </>
    ),
  },
  {
    period: 'Aug 2024 – Present',
    org: 'University of Science and Technology of China',
    orgUrl: 'https://hexiangnan.github.io/',
    logo: '/images/logos/ustc.webp',
    place: 'Hefei, China',
    role: 'Research Intern, Lab for Data Science',
    note: (
      <>
        Advised by <ExtLink href="https://hexiangnan.github.io/">Prof. Xiangnan He</ExtLink>.
      </>
    ),
  },
  {
    period: 'Aug 2025 – Feb 2026',
    org: 'Nanyang Technological University',
    orgUrl: 'https://www.ntu.edu.sg/',
    logo: '/images/logos/ntu.webp',
    place: 'Singapore (remote)',
    role: 'Remote Research',
    note: (
      <>
        Advised by <ExtLink href="https://chenyangsi.top/">Prof. Chenyang Si</ExtLink> and{' '}
        <ExtLink href="https://liuziwei7.github.io/">Prof. Ziwei Liu</ExtLink>.
      </>
    ),
  },
  {
    period: 'Sep 2025 – Jan 2026',
    org: 'HiDream.ai',
    orgUrl: 'https://hidreamai.com/home',
    logo: '/images/logos/hidream.webp',
    role: 'Algorithm Intern',
  },
  {
    period: 'Mar 2025 – Jul 2025',
    org: 'Baidu',
    orgUrl: 'https://www.baidu.com/',
    logo: '/images/logos/baidu.webp',
    role: 'Algorithm Intern',
  },
];

export const education: Entry[] = [
  {
    period: 'Sep 2023 – Jun 2027',
    org: 'University of Science and Technology of China',
    orgUrl: 'https://sgy.ustc.edu.cn/main.htm',
    place: 'Hefei, China',
    role: 'B.E. in Artificial Intelligence, School of the Gifted Young',
    note: <>Expected June 2027. GPA rank: 1/23 among Artificial Intelligence majors in the School of the Gifted Young.</>,
  },
];

/* ------------------------------------------------------------------- honors */

export const honors: { title: string; detail?: string }[] = [
  {
    title: 'National Scholarship',
    detail: '¥10,000 · top 1% · China’s most prestigious scholarship',
  },
  {
    title: 'Guo Moruo Scholarship Nomination',
    detail: 'most prestigious scholarship at USTC',
  },
  {
    title: 'Yang Ya Alumni Fund Scholarship',
    detail: '¥5,000 · top 5 female students in the School of the Gifted Young',
  },
  {
    title: 'Guangfa Securities Scholarship',
    detail: '¥8,000 · one of 10 recipients recognized for research and competition achievements',
  },
  {
    title: 'AI Elite Class Scholarship',
    detail: '¥5,800 · top 3 students in the Artificial Intelligence major',
  },
  { title: 'Silver Medal, ICPC Hong Kong Regional' },
  { title: 'Bronze Medal, CCPC Regional Contest' },
  {
    title: 'Best Paper Award, IROS 2026 Workshop on Nonverbal Cues for Human-Robot Cooperative Intelligence',
    detail: '$300',
  },
];

/* -------------------------------------------------------------------- games */

// Shown on the homepage only, not on /classic. Banners are 1280 x 460 WebP
// files with clear rounded corners, in public/images/games/.
export type Game = { title: string; genre: string; href: string; banner: string; summary: string };

export const gamesIntro =
  'Small browser games I developed. They open right away on a phone or a computer, in Chinese and English.';

export const games: Game[] = [
  {
    title: 'Moonlit Silks',
    genre: 'Dress-up',
    href: 'https://yuexiayifang.github.io/',
    banner: '/images/games/moonlit-silks.webp',
    summary:
      'An anime-style dress-up game: combine outfits, hairstyles, makeup and accessories, and style looks for story stages and a daily challenge.',
  },
  {
    title: 'Haystack Island',
    genre: '3D harvesting',
    href: 'https://haystackisland.github.io/',
    banner: '/images/games/haystack-island.webp',
    summary:
      'Cut the wheat, stack it sky-high on your back, sell it, and open up new islands with better tools and a crew of helpers.',
  },
  {
    title: 'Volley Bridge',
    genre: '3D army shooter',
    href: 'https://bridgefight.github.io/',
    banner: '/images/games/volley-bridge.webp',
    summary:
      'Lead a small army of archers across a castle bridge: break barrels for more soldiers and stronger arrows, and hold off waves of enemies and giant bosses.',
  },
];

/* ------------------------------------------------------------ miscellaneous */

export const miscellaneous: { label: string; items: ReactNode[] }[] = [
  {
    label: 'Academic Service',
    items: [<>Reviewer for ICLR and RA-L.</>],
  },
  {
    label: 'Student Leadership',
    items: [
      <>President of the Student Union at the School of the Gifted Young.</>,
      <>Deputy Head of the Academic Affairs Department of the USTC Student Union.</>,
      <>Team leader for a summer social practice program in Xinjiang.</>,
    ],
  },
  {
    label: 'Sports',
    items: [
      <>Received the Outstanding Physical Fitness Award (top 1% university-wide).</>,
      <>Won the university badminton team championship.</>,
      <>Placed sixth in the women’s 200 m sprint at the university sports meet.</>,
    ],
  },
  {
    label: 'Arts',
    items: [
      <>I have played the piano for more than ten years and attained Grade 10.</>,
      <>
        I also enjoy drawing; see{' '}
        <ExtLink href="https://github.com/zyjOrz/Hand-drawn-Anime-Style-LoRA-Expand">
          Hand-drawn Anime Style LoRA
        </ExtLink>
        , trained on my own artwork to capture my drawing style.
      </>,
    ],
  },
];
