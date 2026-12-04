/* =============================================================================
   papers.js — the single source of truth for the page.

   • Order of the array = order of the slides (one slide per paper or project).
   • `section` ('research' by default, or 'project') groups the cover contents and the closing list under the
     headings defined in SITE.sections; slides of a later section get a small section badge. Keep the research
     entries first and the project entries after them so that the slide order matches the contents.
   • A project entry has no `bibtex` / `links.pdf` (so no BibTeX / PDF buttons); `org` names the organisation
     behind it, `infoLabel` renames the Abstract button (e.g. 'Details'), `abstractLabel` / `highlightsLabel`
     the headings in that dialog, `links.project` + `links.extra` add link buttons, `thumb` sets the cover thumbnail.
   • `tags` are shown as keyword chips; `topics` are kept for optional filtering later.
   • Every video starts by itself, muted, when its slide is shown and pauses when the slide leaves.
     `media.main`  = long overview / narrated video → plays once, with native controls (unmute there).
     `media.clips` = short demo loops → repeat while the slide is on screen.
     A YouTube video is `{ kind: 'youtube', id: '<video id>', label, duration, caption }` in either place:
     its player loads and starts (muted) when the slide is shown; before that the frame shows the thumbnail.
     `autoplay: false` on any of them keeps that video waiting for a click on its play button.
     `w`/`h` are the encoded pixel size (keeps the layout stable before loading),
     `duration` in seconds, `audio: true` adds an unmute button to a loop.
   • `points`  = the 2–3 bullets shown on the slide; `tldr`/`highlights` only appear in the Abstract dialog.
   • `gallery` = [{src, w, h}] the images from the paper folder (tools/optimize_images.py writes
     web-sized copies to assets/images/ and prints these entries). Small images (long side <= 900 px)
     are placed beside the bullet points, large ones on the board with the videos.
   • `layout` (optional) fixes the slide composition. Every paper here uses `mode: 'stack'` (text band
     above a full-width board) so the text is always read first, on phones too; without `mode` the text
     sits in a column on the left. `text` lists items shown under the bullets; `board.cells` the grid cells (`item` = 'img:N' from `gallery` or 'video:N' from
     media.main + clips, `span` = column span, `rowSpan` = row span); `cols` / `rows` are counts or
     CSS track lists such as '2fr 1fr'.
     Without `layout` the board is composed automatically. Images never shrink below a legible size.
   • `venue` / `status` / `venueFull` are kept as data only (BibTeX); the slides show neither conference nor status.
   • `caption` may contain HTML; everything else is plain text.
   • Lines marked TODO are placeholders to confirm/fill in (also listed in README).
   ============================================================================= */

window.SITE = {
  pageTitle: 'Research Highlights',

  // How slides can be changed. The bottom buttons, the dots, the contents list and the Home button
  // always work. Wheel and swipe are off so that scrubbing a video's progress bar never flips the
  // slide; `keys` keeps ← → PgUp PgDn Space Home End (presentation clickers send these) and the
  // digit shortcuts — arrows are ignored while a video has focus, so they seek the video instead.
  navigation: { keys: true, wheel: false, swipe: false },

  // Cover slide copy. Plain text; `accent` is the grey second half of the headline.
  hero: {
    eyebrow: 'Research highlights \u00b7 Robot skill learning',
    title: 'Robots need skills.',
    accent: 'This work helps them learn.',
    contentsLabel: 'Contents \u00b7 click a paper to jump to it',
    intro: 'A robot is only as capable as the skills it can acquire \u2014 grasping an unfamiliar object, spinning a pen, unfolding a shirt, or picking up a trick a person just showed it. Every project here asks the same question: how can a robot learn such skills faster, more robustly and from fewer trials?',
  },

  // Closing slide.
  closing: {
    eyebrow: 'In short',
    title: 'Three threads run through this work',
    points: [
      { lead: 'Sense the contact, not just the picture.', text: 'Tactile feedback, fingertip closure events and fold\u2013contact affordances expose what a camera alone cannot see.' },
      { lead: 'Make real-world learning affordable.', text: 'Calibration-free keypoint rewards, physics-filtered grasp labels and smarter training resets cut the cost of data and trials.' },
      { lead: 'Bridge people and robots.', text: 'Compositional skill prototypes and intuitive teleoperation move human skill onto robot hardware.' },
    ],
    thanks: 'Thank you \u2014 questions?',
  },

  // Author lists are kept in the data (BibTeX needs them) but are not shown anywhere:
  // not on the slides, not in the abstract dialog. Set to true to show them again.
  showAuthors: false,

  // Sections of the deck, in the order they appear in the cover contents and the closing list. Every entry
  // below carries `section: '<key>'` (entries without one belong to the first section). `label` is the
  // heading, `note` an optional remark shown after it on the cover, `badge` the short tag shown on the slides of the later sections. A section with `divider`
  // gets its own chapter slide (title + intro + its contents) before its first entry; the research part
  // has none because the cover opens it. The cover heading of such a section jumps to that slide.
  sections: {
    research: { label: 'Research', note: 'All first-author work' },
    project: {
      label: 'Projects', badge: 'Project',
      divider: {
        eyebrow: 'Part 2 \u00b7 Projects',
        title: 'Projects.',
        accent: 'From research to real robots.',
        intro: 'The second part turns to robot systems developed with industry labs, where the skill-learning methods above meet real hardware, real users and everyday tasks.',   // TODO: adjust the wording
        contentsLabel: 'In this part \u00b7 click a project to jump to it',
      },
    },
  },

};

window.PAPERS = [

  /* ------------------------------------------------------------------ */
  {
    id: 'object-spin',
    shortTitle: 'Where to Start a Dynamic Skill',
    navTitle: 'Object Spinning',
    title: 'Where to Start a Dynamic Skill: Learning Object Spinning from Contact Transitions',
    venue: 'ICRA 2027',
    venueFull: 'Submitted to the 2027 IEEE International Conference on Robotics and Automation (ICRA) — under double-blind review',
    year: 2027,
    status: { key: 'review', label: 'Under review' },
    authors: [],   // TODO: add the author list once the review period allows it
    authorsNote: 'Author list withheld during double-blind review',
    topics: ['Dexterous Manipulation', 'Reinforcement Learning', 'Real Robot'],
    tags: ['In-hand manipulation', 'Pen spinning', 'Wrench-space analysis', 'Reset distributions', '22-DoF hand'],
    tldr: 'Where a dynamic skill starts matters more than how stable the grasp is. Harvesting the moments when opposing fingertip contacts form during rotation, and using those “catches” as training resets, lifts pen-spinning sustain from 18% to 78% at equal budget — and the same closure certificate shapes rewards without any online wrench-hull construction.',
    highlights: [
      { value: '18% → 78%', label: 'mean simulated sustain with closure-event resets' },
      { value: '8 objects', label: 'deployed on a 22-DoF Sharpa Wave hand' },
      { value: '29%', label: 'of steps have fingertip force closure — closure is intermittent' },
    ],
    abstract: 'Learning dynamic in-hand skills requires initial grasps that allow motion to develop. Wrench-space analysis of pen spinning shows that closure is intermittent and initial static margins poorly predict sustained motion. We propose closure-event grasp discovery, which selects training starts when opposing fingertip contacts form during rotation. An angle-space certificate detects these transitions; persistence and future-survival checks retain configurations for zero-velocity resets of a fresh policy. The same certificate provides lightweight, rotation-gated reward shaping without online wrench-hull construction. On the original grasp cache, event-trained pen policies increase mean simulation sustain from 18% to 78% at equal second-stage training budget. Comparisons with matched non-event states and alternative initialization strategies support the value of contact-transition selection. The benefit persists without second-stage shaping, and useful resets can be recovered even from a poorly performing source. Object-specific training on ten simulated objects and deployment on eight physical objects further evaluate the shaping pipeline. These results identify contact timing as a useful principle for choosing where to begin learning dynamic manipulation.',
    links: {
      pdf: 'wrench_spin/ICRA27_6150_MS.pdf',
      arxiv: '',    // TODO
      code: '',     // TODO (paper: "analysis tools, caches and logs will be released")
    },
    bibtex: `@misc{anonymous2027wheretostart,
  title  = {Where to Start a Dynamic Skill: Learning Object Spinning from Contact Transitions},
  author = {Anonymous},
  year   = {2026},
  note   = {Under review at the 2027 IEEE International Conference on Robotics and Automation (ICRA)}
}`,
    // 2–3 bullet points shown on the slide (the TL;DR and key numbers stay in the Abstract dialog)
    points: [
      'Start learning where opposing fingertip contacts form (closure events), not at statically stable grasps',
      'One angle-space closure certificate gives both the training resets and rotation-gated reward shaping',
      'Pen-spinning sustain 18% → 78%; eight physical objects on a 22-DoF Sharpa Wave hand',
    ],
    // images on the slide, in order (only the images from the paper folder, web-sized by tools/optimize_images.py).
    // Long side <= 900 px -> shown beside the bullet points; larger -> on the board next to the videos. Click = enlarge.
    gallery: [
      { src: 'assets/images/object-spin-overview.jpg', w: 1600, h: 527 },   // wrench_spin/overview.png
      { src: 'assets/images/object-spin-wrench-pipeline.jpg', w: 841, h: 776 },   // wrench_spin/wrench_pipeline.png
    ],
    // Layout: text band on top; below it the wide overview with the video under it (left) and the
    // wrench-space figure spanning both rows (right).
    layout: { mode: 'stack', board: { cols: '2fr 1fr', rows: 2, cells: [{ item: 'img:0' }, { item: 'img:1', rowSpan: 2 }, { item: 'video:0' }] } },
    media: {
      main: {
        kind: 'overview',
        label: 'Overview video',
        src: 'assets/videos_web/object-spin-icra27-6150-vi-i.mp4',
        poster: 'assets/posters/object-spin-icra27-6150-vi-i.jpg',
        w: 1280, h: 720, duration: 172,
        caption: '<b>Overview video (2:52).</b> Closure-event grasp discovery step by step — recognise an opposing fingertip pair, keep the configuration, restart learning — the simulation evidence (18% → 78% sustain, matched-state controls) and the 22-DoF hand spinning eight physical objects.',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'cloth-unfold',
    shortTitle: 'From Contact to Action',
    navTitle: 'Cloth Unfolding',
    title: 'From Contact to Action: Fold-Contact Affordances for Cloth Unfolding',
    venue: 'ICLR 2027',
    venueFull: 'Under review as a conference paper at ICLR 2027 (double-blind)',
    year: 2027,
    status: { key: 'review', label: 'Under review' },
    authors: [],   // TODO: add the author list once the review period allows it
    authorsNote: 'Author list withheld during double-blind review',
    topics: ['Deformable Objects', 'Reinforcement Learning', 'Real Robot'],
    tags: ['Cloth manipulation', 'Dual-arm', 'Transparent table', 'Affordances', 'Contextual bandit'],
    tldr: 'The overhead silhouette lies; the table underneath tells the truth. Looking up through a transparent table exposes where a garment is actually supported, and turning those fold–contact cues into affordance maps and grasp priors cuts the folded area by 82% relative to raw dual-view pixels.',
    highlights: [
      { value: '−82.2%', label: 'folded area vs. raw dual masks (fast screen)' },
      { value: '0.840', label: 'within-panel geometry score, best of 21 residual-prior variants' },
      { value: '2 views', label: 'top segmentation mask + bottom contact mask' },
    ],
    abstract: 'Manipulation depends on physical relationships that visible shape alone can leave ambiguous. Cloth unfolding makes this problem concrete: the same overhead silhouette can conceal different arrangements of folds and support. We study how complementary sensing can expose support cues and make them useful for action. A transparent-table dual-arm setup pairs a top segmentation mask with a bottom contact mask. We derive fold residual, contact overlap, fold-contact frontier, and silhouette-edge maps for an attention encoder and a residual action prior. An online linear, contextual-bandit-style scorer adapts the prior’s target ranking from reward, self-supervised unfolding progress, or their mixture. In the long-horizon comparison, raw dual-view pixels improve flatness over a top-only policy; affordance channels reduce folded area by 82.2% relative to raw dual masks in a fast screen; and the reward-bandit bottom-view scorer performs best in the 21-run residual-prior ablation, with within-panel geometry score 0.840 ± 0.047. Additional randomized-state and physical evaluations extend these comparisons; calibration and illumination studies characterize the sensing requirements. These findings suggest a design principle for cloth unfolding: organize perception around support relationships and connect that representation to target selection through interaction feedback.',
    links: {
      pdf: 'unfold/iclr.pdf',
      arxiv: '',    // TODO
      code: '',     // TODO
    },
    bibtex: `@misc{anonymous2027contacttoaction,
  title  = {From Contact to Action: Fold-Contact Affordances for Cloth Unfolding},
  author = {Anonymous},
  year   = {2026},
  note   = {Under review as a conference paper at ICLR 2027}
}`,
    // 2–3 bullet points shown on the slide (the TL;DR and key numbers stay in the Abstract dialog)
    points: [
      'A transparent table pairs the top silhouette mask with a bottom contact mask that reveals support',
      'Fold–contact affordance maps feed an attention encoder and a residual grasp prior',
      '−82.2% folded area vs. raw dual masks; the bandit scorer is the best of 21 variants',
    ],
    // images on the slide, in order (only the images from the paper folder, web-sized by tools/optimize_images.py).
    // Long side <= 900 px -> shown beside the bullet points; larger -> on the board next to the videos. Click = enlarge.
    gallery: [
      { src: 'assets/images/cloth-unfold-selected-record-metrics.jpg', w: 1240, h: 662 },   // unfold/selected_record_20260604_135237_metrics.png
    ],
    // Layout: text band on top; below it the result figure (left) and the overview video (right).
    layout: { mode: 'stack', board: { cols: '1.3fr 1fr', rows: 1, cells: [{ item: 'img:0' }, { item: 'video:0' }] } },
    media: {
      main: {
        kind: 'overview',
        label: 'Overview video',
        src: 'assets/videos_web/cloth-unfold-corlv7.mp4',
        poster: 'assets/posters/cloth-unfold-corlv7.jpg',
        w: 640, h: 480, duration: 177,
        caption: '<b>Overview video (2:57).</b> Why the overhead silhouette is misleading, what the bottom view through the transparent table reveals, and dual-arm unfolding rollouts on shirts and cloths (×20).',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'tactile-grasp',
    shortTitle: 'Tactile RL for Stirring',   // display label, after the demo task (a stirrer in a cup); `title` / BibTeX keep the paper's own title
    navTitle: 'Tactile Stirring',
    title: 'Tactile-based Reinforcement Learning for Adaptive Grasping under Observation Uncertainties',
    venue: 'ICRA 2025 Workshop',   // TODO: confirm workshop name
    venueFull: 'Workshop paper, 2025 IEEE International Conference on Robotics and Automation (ICRA), Atlanta, GA, USA',
    year: 2025,
    status: { key: 'workshop', label: 'Workshop paper' },
    authors: [
      { name: 'Xiao Hu', affil: [1] },
      { name: 'Yang Ye', affil: [1] },
    ],
    affiliations: ['Northeastern University, Boston, MA'],
    topics: ['Grasping', 'Reinforcement Learning'],
    tags: ['Tactile sensing', 'PPO', 'MuJoCo', 'Stirring', 'Construction robotics', 'Sim-to-real'],
    tldr: 'When the camera cannot be trusted, let the fingers decide. A MuJoCo tactile simulator plus PPO yields a policy that re-adjusts its grasp posture from touch alone, so grasps stay stable even when the object-pose estimate is wrong — the situation construction robots face behind occlusions. Down-sampled tactile observations minimise the sim-to-real gap, demonstrated on a stirring task.',
    highlights: [
      { value: 'PPO', label: 'policy trained on simulated tactile feedback' },
      { value: 'Down-sampled', label: 'tactile observations bridge sim and real sensors' },
    ],
    abstract: 'Robotic manipulation in industrial scenarios such as construction commonly faces uncertain observations in which the state of the manipulating object may not be accurately captured due to occlusions and partial observables. For example, object status estimation during pipe assembly, rebar installation, and electrical installation can be impacted by observation errors. Traditional vision-based grasping methods often struggle to ensure robust stability and adaptability. To address this challenge, this paper proposes a tactile simulator that enables a tactile-based adaptive grasping method to enhance grasping robustness. This approach leverages tactile feedback combined with the Proximal Policy Optimization (PPO) reinforcement learning algorithm to dynamically adjust the grasping posture, allowing adaptation to varying grasping conditions under inaccurate object state estimations. Simulation results demonstrate that the proposed method effectively adapts grasping postures, thereby improving the success rate and stability of grasping tasks.',
    links: {
      pdf: 'icra25/ICRA25.pdf',
      arxiv: '',    // TODO
      code: '',     // TODO
    },
    bibtex: `@inproceedings{hu2025tactile,
  title     = {Tactile-based Reinforcement Learning for Adaptive Grasping under Observation Uncertainties},
  author    = {Hu, Xiao and Ye, Yang},
  booktitle = {IEEE International Conference on Robotics and Automation (ICRA) Workshops},
  year      = {2025}
}`,
    // 2–3 bullet points shown on the slide (the TL;DR and key numbers stay in the Abstract dialog)
    points: [
      'Tactile-based RL for stirring, trained with PPO in a MuJoCo tactile simulator',
      'Down-sampled tactile observations minimise the sim-to-real gap',
      'The grasp adapts from touch alone, even when the object pose is misjudged',
    ],
    // images on the slide, in order (only the images from the paper folder, web-sized by tools/optimize_images.py).
    // Long side <= 900 px -> shown beside the bullet points; larger -> on the board next to the videos. Click = enlarge.
    gallery: [
      { src: 'assets/images/tactile-grasp-ex2.jpg', w: 484, h: 137 },   // icra25/ex2.png
      { src: 'assets/images/tactile-grasp-grasp-interaction.jpg', w: 762, h: 1016 },   // icra25/grasp_interaction.png
    ],
    // Layout: text band on top; below it the real-robot photos spanning two rows (left), the simulation
    // strip across the top right and the two clips under it.
    layout: { mode: 'stack', board: { cols: '1.1fr 1.45fr 1.45fr', rows: '1fr 1.5fr', cells: [{ item: 'img:1', rowSpan: 2 }, { item: 'img:0', span: 2 }, { item: 'video:0' }, { item: 'video:1' }] } },
    media: {
      title: 'Demos',
      clips: [
        {
          kind: 'loop',
          label: 'Sim vs. real',
          audio: true,
          src: 'assets/videos_web/tactile-grasp-v5.mp4',
          poster: 'assets/posters/tactile-grasp-v5.jpg',
          w: 1260, h: 720, duration: 19,
          caption: '<b>Stirring, simulation vs. real.</b> Left: the MuJoCo tactile simulation of the gripper closing on a thin stirrer. Right: the tactile policy on the real gripper, stirring in a steel cup.',
        },
        {
          kind: 'loop',
          label: 'ABB YuMi',
          audio: true,
          src: 'assets/videos_web/tactile-grasp-abb-manipulation.mp4',
          poster: 'assets/posters/tactile-grasp-abb-manipulation.jpg',
          w: 720, h: 480, duration: 29,
          caption: '<b>Stirring on an ABB YuMi.</b> The arm takes the stirrer from the rack, stirs in the steel cup and puts it back.',   // TODO: confirm task description
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'uniprototype',
    shortTitle: 'UniPrototype',
    title: 'UniPrototype: Human-Robot Skill Learning with Uniform Prototypes',
    venue: 'IROS 2026',
    venueFull: '2026 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), Pittsburgh, PA, USA, Sept 27 – Oct 1, 2026',
    year: 2026,
    status: { key: 'accepted', label: 'Accepted' },
    authors: [
      { name: 'Xiao Hu', affil: [1] },
      { name: 'Yip Fun Yeung', affil: [2] },
      { name: 'Yuhai Wang', affil: [1] },
      { name: 'Tianyu Zhou', affil: [3] },
      { name: 'Fang Xu', affil: [3] },
      { name: 'Jing Du', affil: [3] },
      { name: 'Gilbert Ye', affil: [1], corresponding: true },
    ],
    affiliations: ['Northeastern University', 'Massachusetts Institute of Technology', 'University of Florida'],
    affiliationsNote: '* corresponding author',
    topics: ['Imitation & Skill Transfer', 'Real Robot'],
    tags: ['Cross-embodiment transfer', 'Skill prototypes', 'Diffusion policy', 'Franka Research 3'],
    tldr: 'Robots cannot learn from the Internet’s ocean of human videos because human and robot bodies differ. UniPrototype learns a shared vocabulary of soft, co-activating skill prototypes whose size adapts to task complexity, so skills demonstrated by a person transfer to a robot — and recombine into tasks the robot has never seen.',
    highlights: [
      { value: '91.3%', label: 'same-embodiment success (sim), vs. 84.6% XSkill' },
      { value: '87.5%', label: 'cross-embodiment success (sim), vs. 78.2% XSkill' },
      { value: '5 tasks', label: 'real-world human-to-robot transfer on a Franka Research 3' },
    ],
    abstract: 'Data scarcity remains a fundamental bottleneck for robotic manipulation: robots cannot readily leverage the vast amount of human skill data available on the Internet. Bridging this embodiment gap requires transferable skill representations that can be reliably matched across human and robot domains. We propose UniPrototype, a framework that transfers skills by discovering and aligning latent skill representations through prototype assignment across diverse tasks. UniPrototype learns a compositional representation in which multiple prototypes can co-activate, capturing continuous mixtures of reusable skill factors and improving transferability. To further scale with task diversity, we introduce an adaptive prototype selection strategy that automatically adjusts the number of active prototypes based on task complexity, yielding an efficient representation without sacrificing expressiveness. We validate UniPrototype through extensive experiments in simulation and on real-world robotic systems, where it consistently improves task performance and enables effective human-to-robot skill transfer compared to prior approaches.',
    links: {
      pdf: 'iros26/IROS26_1535_FI.pdf',
      arxiv: '',    // TODO
      code: '',     // TODO
    },
    bibtex: `@inproceedings{hu2026uniprototype,
  title     = {UniPrototype: Human-Robot Skill Learning with Uniform Prototypes},
  author    = {Hu, Xiao and Yeung, Yip Fun and Wang, Yuhai and Zhou, Tianyu and Xu, Fang and Du, Jing and Ye, Gilbert},
  booktitle = {2026 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},
  address   = {Pittsburgh, PA, USA},
  year      = {2026}
}`,
    // 2–3 bullet points shown on the slide (the TL;DR and key numbers stay in the Abstract dialog)
    points: [
      'A shared vocabulary of soft, co-activating skill prototypes learned from unpaired human and robot videos',
      'The number of active prototypes adapts automatically to task complexity',
      '87.5% cross-embodiment success in simulation (XSkill 78.2%); five real tasks on a Franka Research 3',
    ],
    // images on the slide, in order (only the images from the paper folder, web-sized by tools/optimize_images.py).
    // Long side <= 900 px -> shown beside the bullet points; larger -> on the board next to the videos. Click = enlarge.
    gallery: [
      { src: 'assets/images/uniprototype-pipeline2.jpg', w: 1600, h: 869 },   // iros26/pipeline2.png
    ],
    // Layout: text band on top; below it the pipeline figure (left) and the overview video (right).
    layout: { mode: 'stack', board: { cols: '1fr 1fr', rows: 1, cells: [{ item: 'img:0' }, { item: 'video:0' }] } },
    media: {
      main: {
        kind: 'overview',
        label: 'Supplementary video',
        src: 'assets/videos_web/uniprototype-v3subiros.mp4',
        poster: 'assets/posters/uniprototype-v3subiros.jpg',
        w: 1280, h: 680, duration: 60,
        caption: '<b>Supplementary video (1:00).</b> Motivation, the UniPrototype pipeline, human→robot transfer on seen tasks (wipe desk, pick banana), compositional recombination on the unseen “wipe banana” task, and real-robot rollouts (×1.5).',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'pixelpoint-rl',
    shortTitle: 'Seeing Points, Doing It',
    navTitle: 'Pixel-Point RL',
    title: 'Seeing Points, Doing It: Pixel-Point State for Calibration-Free Real-World Reinforcement Learning',
    venue: 'ICRA 2027',
    venueFull: 'Submitted to the 2027 IEEE International Conference on Robotics and Automation (ICRA) — under double-blind review',
    year: 2027,
    status: { key: 'review', label: 'Under review' },
    authors: [],   // TODO: add the author list once the review period allows it
    authorsNote: 'Author list withheld during double-blind review',
    topics: ['Reinforcement Learning', 'Deformable Objects', 'Real Robot'],
    tags: ['Real-world RL', 'Point tracking', 'Calibration-free', 'Soft Actor-Critic', 'Franka Research 3'],
    tldr: 'Point two uncalibrated cameras at the scene, mark the goal in the image, and let the robot learn: tracked 2D keypoints serve as both the policy state and the reward, so real-world RL needs no camera calibration, no 3D reconstruction and no pose estimation. A Bayesian contact belief gates a dual-head policy, reaching 84.4% success on seven contact-rich tasks.',
    highlights: [
      { value: '84.4%', label: 'success over 7 real-world tasks (rigid, articulated, deformable)' },
      { value: '92.9%', label: 'tracking recovery after 30 s of full occlusion' },
      { value: 'κ = 0.88', label: 'relational reward agrees with physical success' },
    ],
    abstract: 'Real-world reinforcement learning (RL) can learn contact-rich manipulation directly from interaction, but deployment requires perception and rewards without task-specific engineering. We present a calibration-free framework that uses online RGB point tracking as a unified pixel-space interface. Tracked keypoints from uncalibrated views define the policy state and a final-state relational reward. Relations are computed within each view without cross-view association, so neither robot–camera extrinsics nor 3D reconstruction is required. A belief-gated dual-head Soft Actor-Critic policy combines a temporal prior with reward-change evidence through a two-state Bayesian filter. On seven real-world tasks spanning rigid, articulated, and deformable objects, the approach achieves 84.4% success averaged over tasks and 3 random seeds, outperforming behavior cloning trained on 50 demonstrations per task, vision-based RL, and single-head SAC. Tracking recovers at 92.9% after 30 s of full-view occlusion with hidden object displacement, and injected keypoint jitter and drift degrade success gradually. The relational success criterion agrees with physical success on 94.3% of evaluation episodes (Cohen’s κ = 0.88). In a targeted simulation ablation over 10 seeds, Bayesian belief gating reaches 60.8% success, versus 41.1% for a capacity-matched single head, 47.2% for an EMA gate, and 44.5% for a learned gate, and is the only variant with no collapsed seed. Against ground-truth contact the gate reaches F1 0.87, where fixed, smooth, EMA, learned, and instantaneous gates reach 0.61–0.75, and control success tracks that accuracy: Bayesian temporal inference is an essential component that works by inferring contact, not by adding capacity or smoothing. A separate contact-regime study identifies a sustained stick-slip setting where gating underperforms single-head SAC. Camera-displacement studies support calibration-free deployment up to 20 cm; the relational reward is scoped to static geometric goals.',
    links: {
      pdf: 'pixel_RL/ICRA27_5965_MS.pdf',
      arxiv: '',    // TODO
      code: '',     // TODO
    },
    bibtex: `@misc{anonymous2027seeingpoints,
  title  = {Seeing Points, Doing It: Pixel-Point State for Calibration-Free Real-World Reinforcement Learning},
  author = {Anonymous},
  year   = {2026},
  note   = {Under review at the 2027 IEEE International Conference on Robotics and Automation (ICRA)}
}`,
    // 2–3 bullet points shown on the slide (the TL;DR and key numbers stay in the Abstract dialog)
    points: [
      'Keypoints tracked in uncalibrated RGB views are both the policy state and the reward',
      'No extrinsics, 3D reconstruction or pose estimation; a Bayesian contact belief gates a dual-head SAC',
      '84.4% success on seven real contact-rich tasks; tracking recovers after 30 s of full occlusion',
    ],
    // images on the slide, in order (only the images from the paper folder, web-sized by tools/optimize_images.py).
    // Long side <= 900 px -> shown beside the bullet points; larger -> on the board next to the videos. Click = enlarge.
    gallery: [
      { src: 'assets/images/pixelpoint-rl-figurerewirte.jpg', w: 780, h: 637 },   // pixel_RL/figurerewirte.png
      { src: 'assets/images/pixelpoint-rl-towel-track.jpg', w: 1472, h: 1260 },   // pixel_RL/towel_track.png
    ],
    // Layout: text band on top; below it the two figures and the overview video side by side, full width.
    layout: { mode: 'stack', board: { cols: '1fr 1fr 1.05fr', rows: 1, cells: [{ item: 'img:0' }, { item: 'img:1' }, { item: 'video:0' }] } },
    media: {
      main: {
        kind: 'overview',
        label: 'Overview video',
        src: 'assets/videos_web/pixelpoint-rl-icra27.mp4',
        poster: 'assets/posters/pixelpoint-rl-icra27.jpg',
        w: 810, h: 480, duration: 166,
        caption: '<b>Overview video (2:46).</b> Why real-world RL, how keypoints tracked in uncalibrated RGB views define both the state and the reward, and time-lapse (×10) training on rigid, articulated and deformable tasks with a Franka Research 3.',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'physgrasp',
    shortTitle: 'Physics-Grounded Grasp Synthesis',
    navTitle: 'Physics Grasp',
    title: 'Physics-Grounded Rapid Grasp Pose Synthesis for Novel Objects',
    venue: 'Advanced Robotics Research',
    venueFull: 'Advanced Robotics Research (Wiley) — manuscript, 2026',   // TODO: confirm journal + status
    year: 2026,
    status: { key: 'review', label: 'Under review' },   // TODO: confirm
    authors: [
      { name: 'Xiao Hu', affil: [1] },
      { name: 'Gilbert Ye', affil: [1], corresponding: true },
    ],
    affiliations: ['College of Engineering, Northeastern University, Boston, MA'],
    affiliationsNote: '* corresponding author',
    topics: ['Grasping', 'Real Robot'],
    tags: ['Grasp synthesis', 'NeRF reconstruction', 'Force closure', 'Physics filtering', 'Isaac Gym', 'Franka Hand'],
    tldr: 'Foundation grasp models stumble on out-of-distribution objects and unusual grippers. Reconstruct the object with NeRF, synthesise grasps by force-closure analysis, and let a GPU physics filter discard the ones that slip: labels come 6× faster, and real-robot success climbs from 29.6% to 73.3% after fine-tuning.',
    highlights: [
      { value: '62% → 91%', label: 'top-1 grasp success in simulation (2,500 trials / method)' },
      { value: '29.6% → 73.3%', label: 'real-robot success on nine objects (135 trials / method)' },
      { value: '2.2 h vs 13 h', label: 'to generate 6,500 grasp labels' },
    ],
    abstract: 'Robotic grasping models trained on large-scale datasets have achieved remarkable performance on common objects but often fail when encountering out-of-distribution (OOD) objects or non-standard grippers due to dataset bias and poor physical grounding. To address this, an efficient framework is proposed for fine-tuning grasping models on novel objects. High-quality 3D object meshes are reconstructed using Neural Radiance Fields (NeRF), grasp labels are generated rapidly via force-closure analysis, and a physics-based dynamic filtering process is introduced to discard unstable grasps. In a randomized simulation benchmark of 25 objects, including six held-out objects, fine-tuning with the proposed labels raises the top-1 grasp success rate from 62% to 91% (2,500 trials per method). In real-robot experiments on nine objects (135 trials per method), the success rate increases from 29.6% to 73.3%. Generating 6,500 grasp labels takes about 2.2 h, compared with about 13 h for an antipodal sampling pipeline. The framework provides a scalable grasp label generation pipeline and a physics-grounded filtering mechanism that enhances real-world grasping robustness.',
    links: {
      pdf: 'Advance_wiley/Advanced_Robotics_Research.pdf',
      arxiv: '',    // TODO
      code: '',     // TODO
    },
    bibtex: `@article{hu2026physicsgrounded,
  title   = {Physics-Grounded Rapid Grasp Pose Synthesis for Novel Objects},
  author  = {Hu, Xiao and Ye, Gilbert},
  journal = {Advanced Robotics Research},
  year    = {2026},
  note    = {Under review}
}`,
    // 2–3 bullet points shown on the slide (the TL;DR and key numbers stay in the Abstract dialog)
    points: [
      'NeRF mesh → force-closure grasp candidates → GPU physics filter drops the unstable ones',
      '6,500 grasp labels in 2.2 h instead of 13 h',
      'Fine-tuning lifts success 62% → 91% in simulation and 29.6% → 73.3% on the real robot',
    ],
    // images on the slide, in order (only the images from the paper folder, web-sized by tools/optimize_images.py).
    // Long side <= 900 px -> shown beside the bullet points; larger -> on the board next to the videos. Click = enlarge.
    gallery: [
      { src: 'assets/images/physgrasp-interaction.jpg', w: 1218, h: 478 },   // Advance_wiley/interaction.png
    ],
    // Layout: text band on top; below it the four-object figure spanning both rows (left) and the two
    // real-robot clips stacked on the right.
    layout: { mode: 'stack', board: { cols: '2fr 1fr', rows: 2, cells: [{ item: 'img:0', rowSpan: 2 }, { item: 'video:0' }, { item: 'video:1' }] } },
    media: {
      title: 'Real-robot demos',
      clips: [
        {
          kind: 'loop',
          label: 'Real robot',
          src: 'assets/videos_web/physgrasp-v4.mp4',
          poster: 'assets/posters/physgrasp-v4.jpg',
          w: 480, h: 360, duration: 58,
          caption: '<b>Grasping novel objects.</b> The RGB-D view with the predicted grasp (on screen) and the arm picking out-of-distribution objects — a game controller, plush toys — from a cluttered box.',   // TODO: confirm
        },
        {
          kind: 'loop',
          label: 'Comparison',
          audio: true,
          src: 'assets/videos_web/physgrasp-v6.mp4',
          poster: 'assets/posters/physgrasp-v6.jpg',
          w: 720, h: 480, duration: 24,
          caption: '<b>Side-by-side on a cylindrical object</b> (left vs. right: before vs. after fine-tuning), followed by a grasp with an arm on a mobile base.',   // TODO: confirm which side is which
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'teleop',
    shortTitle: 'Semi-Humanoid Teleoperation',
    navTitle: 'Teleoperation',
    title: 'Teleoperation of Semi-Humanoid for Construction with Underactuated Dexterous Hand',
    venue: 'ICIR 2025',
    venueFull: 'Presentation, IEEE 4th International Conference on Intelligent Reality (ICIR 2025), Boston, MA, USA, Nov 16\u201318, 2025',   // TODO: confirm (inferred from the last slide)
    year: 2025,
    status: { key: 'talk', label: 'Presentation' },
    authors: [
      { name: 'Xiao Hu', affil: [1] },
      { name: 'Yangming Shi', affil: [2] },
      { name: 'Yang Ye', affil: [1], corresponding: true },
    ],
    affiliations: ['Department of Civil and Environmental Engineering, Northeastern University', 'Department of Civil and Environmental Engineering, Colorado School of Mines'],
    affiliationsNote: '* corresponding author',
    topics: ['Teleoperation', 'Dexterous Manipulation', 'Real Robot'],
    tags: ['Apple Vision Pro', 'Hand retargeting', 'WebRTC', 'Mobile manipulator', 'Construction robotics'],
    tldr: 'Driving a semi-humanoid with an underactuated hand from noisy Apple Vision Pro hand tracking: a palm-centroid reference built from three tracked key points and a thumb-angle mapping turn unstable, asymmetric human motion into stable commands for the hand’s six degrees of freedom.',
    highlights: [
      { value: '6 DoF', label: 'hand mapping: five bending motions + thumb rotation' },
      { value: 'WebRTC', label: 'low-latency head-camera stream to the headset' },
    ],
    abstractLabel: 'Summary (compiled from the slides)',
    abstract: 'Semi-humanoid robots hold promise for unstructured and semi-structured engineering environments such as construction, both for operator safety (e.g., asbestos removal) and for collecting data toward automation. Teleoperating them for tasks that need fine manipulation and precise coordination remains difficult: tracked human motion is noisy and unstable, and the robot’s limited degrees of freedom complicate mapping human motion onto it. This work presents a teleoperation system that filters, adapts and maps noisy, asymmetric data from a human operator to a mobile manipulator with an underactuated dexterous hand. The robot’s head camera is streamed to an Apple Vision Pro over WebRTC; the headset’s hand-tracking models recognise gestures and track hand poses. The centroid of a triangle formed by three tracked palm key points serves as the palm reference for computing control parameters, and the human hand is mapped to the robot hand’s six degrees of freedom (five bending motions and one rotation), with thumb rotation derived from the angle between the thumb pad and the palm. Experiments map different hand gestures to operational commands.',
    links: {
      pdf: 'tele/prmain.pdf',
      pdfLabel: 'Slides PDF',
      arxiv: '',
      code: '',
    },
    bibtex: `@misc{hu2025teleoperation,
  title        = {Teleoperation of Semi-Humanoid for Construction with Underactuated Dexterous Hand},
  author       = {Hu, Xiao and Shi, Yangming and Ye, Yang},
  year         = {2025},
  howpublished = {Presentation at the IEEE 4th International Conference on Intelligent Reality (ICIR), Boston, MA, USA}
}`,
    // 2–3 bullet points shown on the slide (the TL;DR and key numbers stay in the Abstract dialog)
    points: [
      'Apple Vision Pro hand tracking drives an underactuated 6-DoF hand (five bending motions + thumb rotation)',
      'A palm centroid from three tracked key points stabilises noisy, asymmetric tracking',
      'The robot’s head camera is streamed to the headset over WebRTC',
    ],
    // images on the slide, in order (only the images from the paper folder, web-sized by tools/optimize_images.py).
    // Long side <= 900 px -> shown beside the bullet points; larger -> on the board next to the videos. Click = enlarge.
    gallery: [
    ],
    // Layout: text band on top; the three phone clips side by side below.
    layout: { mode: 'stack', board: { cols: 3, rows: 1, cells: [{ item: 'video:0' }, { item: 'video:1' }, { item: 'video:2' }] } },
    media: {
      title: 'Demo clips',
      clips: [
        {
          kind: 'loop',
          label: 'Arm teleop',
          src: 'assets/videos_web/teleop-tele1.mp4',
          poster: 'assets/posters/teleop-tele1.jpg',
          w: 720, h: 1280, duration: 69,
          caption: '<b>Arm teleoperation.</b> The operator’s arm motion, tracked by Apple Vision Pro, drives the semi-humanoid in the background.',
        },
        {
          kind: 'loop',
          label: 'Hand retargeting',
          src: 'assets/videos_web/teleop-tele2.mp4',
          poster: 'assets/posters/teleop-tele2.jpg',
          w: 720, h: 1280, duration: 29,
          caption: '<b>Hand retargeting.</b> The underactuated dexterous hand mirrors the operator’s finger gestures in real time.',
        },
        {
          kind: 'loop',
          label: 'Camera stream',
          src: 'assets/videos_web/teleop-tele3.mp4',
          poster: 'assets/posters/teleop-tele3.jpg',
          w: 720, h: 1280, duration: 7,
          caption: '<b>Head-camera stream.</b> The robot’s view streamed to the operator over WebRTC (laptop view).',   // TODO: confirm
        },
      ],
    },
  },

  /* ================================================================== */
  /* Projects — shown after the papers (section: 'project')             */
  /* ================================================================== */
  {
    id: 'xiaowu',
    section: 'project',
    shortTitle: 'XiaoWu (The Five)',
    navTitle: 'XiaoWu',
    title: 'XiaoWu (The Five): A Wheel-Legged Home Robot for Elderly Care',
    org: 'Tencent Robotics X',                  // shown as a badge next to the slide number
    year: 2024,                                 // data only — unveiled by Tencent Robotics X on 24 Sept 2024
    status: { key: 'project', label: 'Research prototype' },   // data only
    topics: ['Legged-Wheeled Locomotion', 'Physical Human-Robot Interaction', 'Real Robot'],
    tags: ['Wheel-leg hybrid', 'Telescopic legs', 'Tactile skin', 'Dexterous hand', 'Whole-body control', 'Eldercare'],
    // 2–3 bullet points shown on the slide
    points: [
      'Wheel-leg hybrid: four telescoping legs roll at up to 2 m/s, step over kerbs and climb stairs',
      'A 180-point tactile skin on the arms and dexterous hands make physical contact with people safe',
      'Care-home trials: fetches a parcel, helps an elder out of bed, pushes a wheelchair past obstacles',
    ],
    tldr: 'The Five (小五) is Tencent Robotics X’s fifth-generation robot for human living environments. Four straight legs that extend, retract and end in wheels let it switch between four-wheel, two-wheel and stepping modes, fold away for storage and reach from the floor to high shelves; a large-area tactile skin, dexterous hands and whole-body control let it hold, lift and guide people safely.',
    // Shown as "Specifications" in the Details dialog. Figures from humanoid-robots.io — TODO: confirm against the lab's spec sheet
    highlightsLabel: 'Specifications',
    highlights: [
      { value: '22 DoF', label: 'telescopic wheel-leg hybrid body, 35 kg' },
      { value: '140–180 cm', label: 'variable standing height; folds for storage and transport' },
      { value: '1.5–2.0 m/s', label: 'on flat ground; about 2 h of runtime' },
    ],
    infoLabel: 'Details',
    abstractLabel: 'About the project (compiled from humanoid-robots.io and the lab’s announcement)',
    abstract: 'XiaoWu (The Five) features a wheel-foot hybrid design that combines the speed of wheeled robots with the obstacle-clearing agility of legged systems. Standing at a variable height, it can autonomously fold to save space or rise to assist elderly users, and its large-area tactile skin lets it respond sensitively to human touch, ensuring safe physical support and companionship in home and nursing environments. Unveiled by Tencent Robotics X in September 2024 as the lab’s fifth-generation robot for human living environments, The Five combines four independently telescoping straight legs with wheels: on flat ground it switches between four-wheel and two-wheel modes (crossing the legs widens or narrows its support base), on stairs and kerbs it steps, and each leg extends or retracts so that the robot can reach high shelves or work close to the floor. The arms carry a curved tactile skin with 180 sensing points; together with multi-fingered dexterous hands, a high-torque-density waist actuator and vision, it supports safe physical human–robot interaction. A unified control framework — LiDAR/IMU localisation fused with wheel-leg odometry, multi-level online motion planning and whole-body control for combined mobility and manipulation, with active leg force control that behaves like an active suspension — lets it cross slopes, wavy ramps and cobblestones without any change to the home. In care-home trials it fetched parcels, helped elderly residents out of bed and pushed an occupied wheelchair while avoiding obstacles; the assisted-standing motion is an optimal-control model whose parameters are personalised from a small amount of data recorded with each person.',
    links: {
      pdf: '',
      project: 'https://www.humanoid-robots.io/robot/xiaowu-by-tencent-robotics-x',
      projectLabel: 'Robot profile',
      extra: [
        { label: 'Tencent Robotics X', href: 'https://roboticsx.tencent.com/' },
      ],
    },
    bibtex: '',                                 // a project has no citation → no BibTeX button
    thumb: 'assets/images/xiaowu-upper-body.jpg',   // cover contents thumbnail (no video poster yet)
    // images on the slide (xiaowu/, web-sized by tools/optimize_images.py). Both come from the robot's
    // humanoid-robots.io profile (credited to Tencent Robotics X) — TODO: replace with your own photos / renders
    gallery: [
      { src: 'assets/images/xiaowu-upper-body.jpg', w: 1080, h: 1080 },   // xiaowu/upper-body.png — upper body, heart on the chest display
      { src: 'assets/images/xiaowu-carry-box.jpg', w: 540, h: 960 },      // xiaowu/carry-box.png — carrying a parcel in wheel-leg mode (540 px source: soft)
    ],
    // Layout: text band on top; below it the two photos and, in the wide right column, the YouTube clip.
    layout: { mode: 'stack', board: { cols: '1fr 0.55fr 1.7fr', rows: 1, cells: [{ item: 'img:0' }, { item: 'img:1' }, { item: 'video:0' }] } },
    // Video: the first YouTube clip embedded on the robot's humanoid-robots.io profile (channel "JobToRob",
    // not the lab's own footage; the player loads from youtube-nocookie.com when this slide is shown and starts
    // muted — add `autoplay: false` to load it only on click. It needs the page served over http(s): opened
    // from disk, YouTube refuses to play, "error 153", so there the frame keeps its thumbnail).
    // TODO: swap in the lab's / your own demo video when you have one (drop it into xiaowu/, tools/optimize_videos.py --js xiaowu).
    media: {
      title: 'Video',
      clips: [
        {
          kind: 'youtube', id: 'UsixIrwb7So',
          label: 'Overview', w: 16, h: 9, duration: 58,
          caption: '<b>Xiaowu, Tencent’s latest robotic marvel (0:58).</b> Walking, rolling and home-assistance scenes; the clip embedded on the humanoid-robots.io profile.',   // TODO: confirm what the clip shows
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'waste-sort',
    section: 'project',
    shortTitle: 'Construction-Waste Sorting Cell',
    navTitle: 'Waste Sorting',
    title: 'Sorting Construction Waste with a Robot Arm over a Conveyor Belt',
    // org: '',                               // TODO: organisation / lab behind the project (shown as a badge if set)
    year: 2026,                               // data only — TODO: confirm
    status: { key: 'project', label: 'Lab demonstration' },   // data only
    topics: ['Pick-and-Place', 'Recycling', 'Real Robot'],
    tags: ['Construction & demolition waste', 'Conveyor sorting', 'Robot arm', 'Pick-and-place', 'Recycling'],
    // 2–3 bullet points shown on the slide
    points: [
      'A robot arm above a conveyor belt picks mixed construction debris off the moving stream',
      'First pass: rubble and stone fragments are separated from everything else',
      'Second pass: foam and plastic are picked out of the remainder for recycling',
    ],
    tldr: 'A two-stage pick-and-sort cell for construction and demolition waste: a robot arm above a conveyor belt first removes rubble and stone fragments from the mixed stream, then goes through what is left and picks out foam and plastic so they can be recycled.',
    // TODO: throughput, pick success rate, item classes → highlights: [{ value: '…', label: '…' }]
    infoLabel: 'Details',
    abstractLabel: 'About the project',
    abstract: 'Construction and demolition waste arrives as a mixed stream of rubble, stone fragments, foam, plastics and other debris, and most of it is still sorted by hand. This project builds a compact sorting cell in which a conveyor belt carries the mixture past a robot arm. Sorting proceeds in two stages: the arm first picks rubble and stone fragments out of the stream and drops them into their own bin; the remaining, lighter items then pass again and the arm picks out foam and plastic, which are collected separately for recycling. The demo video shows the arm picking items from the belt and placing them into the bins.',   // TODO: add perception / gripper details and numbers when available
    links: { pdf: '', project: '', code: '' },   // TODO: project page or code link, if any
    bibtex: '',                                   // a project has no citation → no BibTeX button
    // no images yet — TODO: drop photos of the cell / the sorted bins into waste_sort/ (tools/optimize_images.py --js waste-sort)
    gallery: [
    ],
    // Layout: text band on top; the (portrait-ish) demo clip alone on the board below, centred at its own aspect ratio.
    // The clip is sped up 2× in the web copy; the slide does not say so (owner's request).
    layout: { mode: 'stack', board: { cols: 1, rows: 1, cells: [{ item: 'video:0' }] } },
    media: {
      title: 'Demo',
      clips: [
        {
          kind: 'loop',
          label: 'Sorting demo',
          src: 'assets/videos_web/waste-sort-waste-grasp.mp4',
          poster: 'assets/posters/waste-sort-waste-grasp.jpg',
          w: 480, h: 552, duration: 19,
          caption: '<b>Sorting demo (0:19).</b> The arm picks debris off the conveyor and drops it into the bins: rubble and stone first, then foam and plastic from the remainder.',   // waste_sort/waste_grasp.mp4 (portrait phone clip): web copy plays at 2× (SPEED in tools/optimize_videos.py) — not mentioned on the page at the owner's request; cropped to the working area, audio dropped
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'aloha-drawer',
    section: 'project',
    shortTitle: 'Single-Arm ALOHA: Bun into Drawer',
    navTitle: 'ALOHA Drawer',
    title: 'Single-Arm ALOHA Deployment: Putting a Bun into a Drawer from 40 Demonstrations',
    // org: '',                               // TODO: organisation / lab behind the project (shown as a badge if set)
    year: 2026,                               // data only — TODO: confirm
    status: { key: 'project', label: 'Lab demonstration' },   // data only
    topics: ['Imitation & Skill Transfer', 'Real Robot'],
    tags: ['ALOHA', 'Imitation learning', 'Single arm', 'Two cameras', 'Drawer', '40 demonstrations'],
    // 2–3 bullet points shown on the slide
    points: [
      'The ALOHA imitation-learning stack deployed on a single arm with two cameras',
      'Policy trained from only 40 human demonstrations',
      'Task: pick a bun off the table and put it into the open drawer',   // TODO: confirm the object (包子?) and whether the arm also opens / closes the drawer
    ],
    tldr: 'The ALOHA imitation-learning pipeline, built for a two-arm setup, deployed on a single robot arm with two cameras: a policy trained from 40 teleoperated demonstrations picks a bun off the table and places it into a drawer.',
    // TODO: success rate, policy (ACT?), camera placement → highlights: [{ value: '…', label: '…' }]
    infoLabel: 'Details',
    abstractLabel: 'About the project',
    abstract: 'ALOHA (A Low-cost Open-source Hardware System for Bimanual Teleoperation) pairs low-cost teleoperation with an imitation-learning policy trained on the collected demonstrations. This project ports that pipeline to a single arm observed by two cameras. Forty demonstrations of one task — picking a bun off the table and placing it into an open drawer — were collected by teleoperation and used to train the policy, which then runs autonomously on the arm. The video shows a deployment run from two angles side by side: a phone recording of the real scene (left) and the screen with the two camera streams the policy sees and its console output (right).',   // TODO: add the policy type (ACT?), camera placement and results when available
    links: { pdf: '', project: '', code: '' },   // TODO: project page or code link, if any
    bibtex: '',                                   // a project has no citation → no BibTeX button
    // no images yet — TODO: drop photos of the setup into aloha_drawer/ (tools/optimize_images.py --js aloha-drawer)
    gallery: [
    ],
    // Layout: text band on top; the wide composite clip alone on the board below.
    layout: { mode: 'stack', board: { cols: 1, rows: 1, cells: [{ item: 'video:0' }] } },
    media: {
      title: 'Demo',
      clips: [
        {
          kind: 'loop',
          label: 'Deployment run',
          src: 'assets/videos_web/aloha-drawer-aloha.mp4',
          poster: 'assets/posters/aloha-drawer-aloha.jpg',
          w: 854, h: 322, duration: 69,
          caption: '<b>Deployment run (1:09).</b> Left: phone view of the arm picking the bun and placing it into the drawer. Right: the two camera streams the policy sees, with the console.',   // aloha_drawer/aloha.mp4, bottom caption band cropped off (the burned-in "1X" marks remain), silent track dropped
        },
      ],
    },
  },
];
