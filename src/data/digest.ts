// This Week: one entry per issue, newest first. The page shows the newest
// issue in full and keeps every older one in the archive below it.
//
// Rules for every item:
// - It links to the original, and every fact in it was read in that original.
// - Words are our own: a short summary, never copied paragraphs.
// - `home: true` marks the "From home" item (tag reads "From home · Uttarakhand" and links to
//   Incredible India's Uttarakhand page): Uttarakhand first, the wider Himalaya as fallback,
//   and skipped in weeks with nothing good. Other India news can sit among the regular items.
// - `image` is the preview image the source itself publishes for the article (its og:image),
//   shown as a thumbnail that links to the original.
// - `illustration` is used only when the source has no usable image: the name of a small,
//   minimal drawing made for that specific story, in src/assets/digest/<name>.svg.
// - `take` is Mudit's one line. Leave it out until he writes it; the page hides it when empty.

export type DigestItem = {
  title: string;
  summary: string;
  why: string;
  source: string; // who published the piece we link to
  url: string;
  date: string; // date of the original, 'YYYY-MM-DD'
  home?: boolean;
  take?: string;
  image?: string;
  imageAlt?: string;
  illustration?: string;
};

export type Issue = {
  number: number;
  date: string; // publication date of the issue, 'YYYY-MM-DD'
  items: DigestItem[];
};

export const issues: Issue[] = [
  {
    number: 6,
    date: '2026-12-28',
    items: [
      {
        title: 'Clean corn, on paper',
        summary:
          'In northern Thailand, many farmers who grow corn for animal feed burn their fields after the harvest, adding to the smoke that makes Chiang Mai one of the world’s most polluted cities from March to May. A Mongabay investigation finds gaps in the traceability systems meant to keep corn from burned land out of feed supply chains.',
        why:
          'CP Group, Southeast Asia’s biggest meat exporter, registers suppliers’ land titles and GPS coordinates and watches the plots by satellite for burning. It reports full traceability for Thai plots, while mapping in Laos and Myanmar is still under way. One trader described silos renting copies of farmers’ land titles to pass off corn from burned land as clean, at about 3,000 baht (US$89) per 30 tonnes; CP says fraud is possible and that it would investigate. In one subdistrict, reportedly, fewer than 10 per cent of farmers hold land titles at all. The smoke itself is not settled either: Chiang Mai University data for 2020–2024 attribute most fire-related pollution to forest fires, and the share from farms is not established.',
        source: 'Mongabay',
        url: 'https://news.mongabay.com/2026/12/can-anyone-trace-thailands-corn-a-hazy-supply-chain-undercuts-efforts-to-end-smoke-season/',
        date: '2026-12-23',
        image: 'https://imgs.mongabay.com/wp-content/uploads/sites/20/2026/12/22092312/54855895591_1a59e291c2_o.jpg',
        imageAlt: 'Harvested corn in Thailand (UNDP Thailand via Flickr)',
      },
      {
        title: 'Can an AI agent build a research dataset?',
        summary:
          'Researchers from the Shanghai Artificial Intelligence Laboratory and three Shanghai universities turned 40 published Earth-science studies into tasks for AI agents: combine varied data sources and apply each paper’s methods to produce a research-quality dataset. They tested 11 language models in 17 agent set-ups, checking the results against the experts’ own datasets and against independent observations.',
        why:
          '59.2 per cent of the outputs passed scientific-consistency checks, 15.0 per cent reached expert quality or better, and 0.7 per cent beat the expert dataset on independent validation. Most zero scores came from agents that never delivered a product, not from products that were scientifically wrong, and spelling out the method did not reliably close the gap to expert quality. The tasks were drawn from papers in the journal Earth System Science Data. The study is a preprint.',
        source: 'arXiv preprint',
        url: 'https://arxiv.org/abs/2612.29183',
        date: '2026-12-17',
        illustration: 'earth-data',
      },
      {
        title: 'Hunters spot a new caribou disease',
        summary:
          'In September 2023, Inuit hunters from Kugluktuk in Nunavut, Canada, opened caribou that looked healthy and found organs coated in thick yellow fluid; about a quarter of that month’s harvest showed the signs. Through a community wildlife-health programme running since 2014, samples reached researchers at the University of Calgary, who traced the disease to two parasitic worms spread by biting insects.',
        why:
          'It is the first known outbreak of these worms in caribou in Canada. The researchers suspect a warming Arctic, with insects spreading north and biting for longer, but that is a hypothesis rather than a proven cause. The worms do not infect people, and hunters now discard only the affected tissue. What the outbreak means for the Bluenose-East herd, which fell from more than 100,000 animals in 2000 to about 28,700 in 2025, is not yet known.',
        source: 'Mongabay · Scientific Reports',
        url: 'https://news.mongabay.com/2026/12/indigenous-hunters-in-canada-help-scientists-detect-caribou-disease-likely-worsened-by-climate-change/',
        date: '2026-12-25',
        image: 'https://imgs.mongabay.com/wp-content/uploads/sites/20/2026/12/22233406/BGC1-1200x800.jpg',
        imageAlt: 'Image from the Mongabay article on the caribou disease in Nunavut',
      },
      {
        title: 'Will a photo of a dry river still be believed?',
        summary:
          'Peruvian-Mexican photographer Musuk Nolte documented the 2024 Amazon droughts, when the Solimões River was so low that he could walk along its bed. In an essay for Dialogue Earth he asks what such pictures are worth now that AI-generated images are making people doubt photographs as proof.',
        why:
          'Nolte worries that even real documentation of an ecological disaster may now be doubted. He argues that photojournalism, especially from the Global South, still matters because its value lies in starting conversations and prompting a response. It is one photographer’s view rather than a study; he plans to return to the Amazon as El Niño approaches.',
        source: 'Dialogue Earth',
        url: 'https://dialogue.earth/en/nature/musuk-nolte-the-amazon-is-changing-will-we-still-believe-what-we-see/',
        date: '2026-12-23',
        image: 'https://dialogue.earth/content/uploads/2026/12/20261223_Musuk-Nolte-cover-illustration_VipinSketchplore_DialogueEarth_thumbnail.jpeg',
        imageAlt: 'Cover illustration for Musuk Nolte’s essay, by Vipin Sketchplore for Dialogue Earth',
      },
      {
        title: 'Uttarakhand’s forest councils go on hunger strike',
        summary:
          'Sarpanches of Uttarakhand’s Van Panchayats, the village councils that manage local forests and water, began a relay hunger strike at the Forest Department headquarters in Dehradun. They want their rights over unreserved forest land restored, the Van Panchayat Rules amended, and village pradhans removed as chairs of forest committees.',
        why:
          'The sarpanches say powers they held under the 2006 Van Panchayat Rules have been taken away bit by bit, to the point that they can no longer supply timber for cremations and weddings. They also want copies of the original demarcation maps of their forests and the revival of councils that were dissolved. The Chief Conservator of Forests for Van Panchayats says draft amendments are nearly ready and will go to the state government, which has the final say. At stake is how much say villages keep over the forests they use.',
        source: 'Garhwal Post',
        url: 'https://garhwalpost.in/van-panchayat-sarpanches-go-on-hunger-strike-demand-restoration-of-forest-rights/',
        date: '2026-12-24',
        home: true,
        image: 'https://garhwalpost.in/wp-content/uploads/2026/12/Van-Panchayat-sarpanches-go-on-hunger-strike-demand-restoration-of-forest-rights.jpg',
        imageAlt: 'Image from the Garhwal Post article on the Van Panchayat hunger strike',
      },
    ],
  },
  {
    number: 5,
    date: '2026-12-21',
    items: [
      {
        title: 'An old salt pot seems to draw out microplastics',
        summary:
          'Sri Lankan kitchens once kept salt in a lunu polkatta, a pot made from a coconut shell. Researchers stored food-grade salt in these pots and in glass containers for three months. In the coconut shells the number of microplastic particles fell by about 73 per cent; in glass there was no comparable change.',
        why:
          'The clue is the crust of salt that forms on the outside of the shell, traditionally believed to carry impurities away: it held more, and larger, plastic particles than the salt inside. Nobody yet knows how it works, and the authors say food safety, durability and iodine loss need testing first. They see it as a complement to stopping plastic at its source, not a replacement.',
        source: 'Mongabay · Ceylon Journal of Science',
        url: 'https://news.mongabay.com/2026/12/a-traditional-sri-lankan-salt-pot-may-hold-clues-to-reducing-microplastics-study-reveals/',
        date: '2026-12-18',
        image: 'https://imgs.mongabay.com/wp-content/uploads/sites/20/2026/12/18132146/image-1.png',
        imageAlt: 'Image from the Mongabay article on Sri Lanka’s coconut-shell salt pots',
      },
      {
        title: 'When farm insurance pays for staying the same',
        summary:
          'A study of US farm policy argues that crop insurance and disaster aid reward business as usual over adapting to climate change. Corn, which relies heavily on fossil fuels, received almost a third of all crop insurance subsidies in 2025, while payments for drought-hit grazing do not require changes such as planting drought-resistant forage.',
        why:
          'A safety net can cover this year’s loss and still leave the farm just as exposed next year; the authors call the system “maladaptive”. The case rests on how the programmes are designed and on existing literature, not on a survey of farmers. The work was funded by Earthjustice and the Tilt Collective, which had no role in the study.',
        source: 'PLOS · PLOS Climate',
        url: 'https://www.eurekalert.org/news-releases/1155580',
        date: '2026-12-16',
        illustration: 'farm-insurance',
      },
      {
        title: 'Rangers’ knowledge sharpens a wetland map',
        summary:
          'In northern Australia’s Daly River catchment, Charles Darwin University worked with the Malak Malak Rangers to map wetlands from Sentinel-1 and Sentinel-2 satellite images. Adding traditional ecological knowledge to the satellite data and machine learning raised the map’s accuracy from 89 to 98 per cent.',
        why:
          'Wetlands hidden under vegetation, or flooded for only part of the year, are easy to miss from space, and the Northern Territory had no comprehensive wetland map. The new one separates seven wetland types. The rangers say it helps them manage their traditional lands and plan flood evacuations.',
        source: 'Charles Darwin University · Remote Sensing Applications: Society and Environment',
        url: 'https://www.cdu.edu.au/news/using-satellites-traditional-knowledge-map-natures-grocery-store',
        date: '2026-12-16',
        image: 'https://www.cdu.edu.au/files/styles/content_desktop_1x/public/2026-12/IMG_3761.JPG.webp?itok=jx2PS863',
        imageAlt: 'The Daly River catchment in Australia’s Northern Territory',
      },
      {
        title: 'Which farmers will stop asking the chatbot?',
        summary:
          'FarmerChat, an AI advice service run by the organisation Digital Green, serves more than 830,000 farmers, but many users of such chatbots drift away. Researchers built a system that predicts who is about to leave, combining usage patterns with signals drawn out by a language model, and explains its predictions.',
        why:
          'AI advice only helps farmers who keep using it, and the clues are thin: sparse histories, task-focused chats and users with limited digital literacy. The authors project that the tool could keep 14,200 more farmers or avoid 50,000 false alerts a year. That is an estimate alongside a pilot, not a measured result, and the paper is a preprint.',
        source: 'arXiv preprint',
        url: 'https://arxiv.org/abs/2612.18038',
        date: '2026-12-11',
        illustration: 'farmer-chat',
      },
      {
        title: 'A frog last recorded in 1985 turns up in Uttarakhand',
        summary:
          'The Dehradun stream frog was known from a single specimen collected near Chakrata in 1985. Surveying 14 stream sites between 2023 and 2026, researchers found two of them by a rocky stream near Maneri, about 65 km away, and obtained the species’ first genetic reference sequence from a mouth swab.',
        why:
          'A sighting in 2011 turned out to be a misidentification, and surveys around Chakrata in 2023–24 found none, so the frog may be gone from the place where it was first collected. Streams in this river basin face plastic waste from tourism, construction and farm runoff, though the effect on the frog is not yet known. The researchers suggest small reserves on the stretches where it was found, looked after with local communities.',
        source: 'Mongabay',
        url: 'https://news.mongabay.com/short-article/2026/12/a-himalayan-frog-last-seen-in-1985-makes-an-unexpected-reappearance/',
        date: '2026-12-14',
        home: true,
        image: 'https://imgs.mongabay.com/wp-content/uploads/sites/20/2026/12/14045826/Chakrata-Torrent-Frogc-Saurav-Chaudhary-Amit-Badola-1200x800-1.jpeg',
        imageAlt: 'The Dehradun stream frog, photographed by Saurav Chaudhary and Amit Badola',
      },
    ],
  },
  {
    number: 4,
    date: '2026-12-16',
    items: [
      {
        title: 'The Amazon is less evergreen than it looks',
        summary:
          'Using 10-metre Sentinel-2 satellite images from 2019 to 2021 and machine learning, researchers at the University of Hong Kong mapped, month by month, how much of the Amazon canopy is bare. In 75.4 per cent of the mapped forest, leaf cover changes substantially through the year, including areas long thought to be evergreen.',
        why:
          'This matters for the models that estimate how much carbon the forest takes up. Once leaf loss, renewal and ageing were included, modelled annual photosynthetic uptake differed by 9.4 per cent, about 1.4 billion tonnes of carbon a year, and predictions of seasonal photosynthesis improved across 79.9 per cent of the forest. Water-related conditions best explained the timing, followed by soil and sunlight.',
        source: 'University of Hong Kong · Nature',
        url: 'https://www.eurekalert.org/news-releases/1153407',
        date: '2026-11-25',
        illustration: 'amazon-leaves',
      },
      {
        title: 'Lagos data centres drink from aquifers nobody measures',
        summary:
          'Lagos holds nearly three-quarters of Nigeria’s commercial data-centre capacity and wants to roughly triple it by 2030, partly for AI workloads. No operator discloses its water use, boreholes are not metered, and heavy pumping has already drawn saltwater into the aquifers beneath the Lekki Peninsula.',
        why:
          'The state water utility serves fewer than 10 per cent of the city’s roughly 20 million people, and Nigeria has no law specific to data centres. The EU, by contrast, requires data centres of 0.5 MW or more to report their energy and water use. The infrastructure behind AI has a local water footprint, and here it lands on a city already short of water.',
        source: 'Mongabay',
        url: 'https://news.mongabay.com/2026/12/lagos-data-centers-tap-strained-aquifers-as-millions-struggle-for-clean-water/',
        date: '2026-12-04',
        image: 'https://imgs.mongabay.com/wp-content/uploads/sites/20/2026/12/04122747/7.-Lagos-ocean-_-Stefan-Lovgren-1200x800.jpeg',
        imageAlt: 'The Lagos coastline',
      },
      {
        title: 'An hour’s warning could save almost everyone',
        summary:
          'Researchers modelled outburst floods from two of Nepal’s most dangerous glacial lakes, Imja Tsho and Lower Barun. With no warning, worst-case floods could kill up to 996 and 1,825 people. A 30-minute warning halves those numbers; an hour cuts expected deaths by more than 99 per cent.',
        why:
          'Imja Tsho sits above villages on the trekking route to Everest, and Lower Barun above existing and planned hydropower: an extreme flood could reach the Arun III project, about 50 km away, in under two hours. Like the cyclone-warning story in issue 1, the point is that a warning saves lives only when people have time and a way to act on it.',
        source: 'AGU · Water Resources Research',
        url: 'https://news.agu.org/press-release/floods-from-the-himalayas-most-dangerous-lakes-could-kill-hundreds-an-hour-of-early-warning-could-save-almost-all-of-them/',
        date: '2026-12-03',
        image: 'https://news.agu.org/files/2026/12/Imja-Lake-scaled.jpg',
        imageAlt: 'Imja Lake in the Nepalese Himalaya',
      },
      {
        title: 'Farm work pays 38 per cent less',
        summary:
          'A new ILO report covering wages in 42 countries and self-employment income in 31 across Africa, Asia and Latin America, home to nearly 96 per cent of the world’s farm workforce, finds median agricultural wages are 38 per cent below the economy-wide median, even after adjusting for hours worked and purchasing power.',
        why:
          'Agriculture employed 915.7 million people in 2023, over a quarter of all jobs worldwide. More than nine in ten farm workers are informal, nearly four in five are self-employed and tend to earn less than wage workers, and women, just over a third of the farm workforce, make up almost half of its low-paid workers.',
        source: 'International Labour Organization',
        url: 'https://ilo.org/resource/news/agricultural-workers-face-significant-gaps-labour-income-and-working',
        date: '2026-12-14',
        image: 'https://www.ilo.org/sites/default/files/2026-12/Rice%20Harvest.png',
        imageAlt: 'Rice farmers bundling seedlings',
      },
      {
        title: 'Where wildlife smugglers fly unseen',
        summary:
          'Brazil’s environment agency IBAMA took in 23,575 trafficked animals in 2025, nearly 85 per cent of them birds. Investigators now track online trades, and the group Renctas monitors about 800 social-media and messaging groups.',
        why:
          'Seizure counts only show what gets caught. A 2025 study used AI on existing seizure data and global flight networks to find likely blind spots, flagging Brazilian airports such as Campinas, Porto Alegre, Curitiba, Salvador and Belo Horizonte as underreported hotspots. Its authors warn that raw incident counts can be biased and mislead policy.',
        source: 'Mongabay',
        url: 'https://news.mongabay.com/2026/12/investigators-deploy-ai-and-covert-teams-to-outsmart-wildlife-syndicates-in-brazil/',
        date: '2026-12-11',
        image: 'https://imgs.mongabay.com/wp-content/uploads/sites/20/2026/12/10174115/10-1200x800.jpg',
        imageAlt: 'Photo from the Mongabay article on wildlife trafficking in Brazil',
      },
    ],
  },
  {
    number: 3,
    date: '2026-12-06',
    items: [
      {
        title: 'A climate archive was quietly wrong, and an AI agent helped prove it',
        summary:
          'Oak Ridge’s supercomputing centre holds a 968 TB archive from ECMWF’s 1 km “nature run” simulation. About 135 TB of it, the winds, turned out to be corrupted during processing: every value had been multiplied by the cosine of latitude. Two scientists and an AI agent diagnosed the error from the data alone and rebuilt the winds from fields that were unaffected.',
        why:
          'Routine checks that the bits and metadata are unchanged would all have passed. The split of work is the interesting part: the scientists noticed the problem and guessed its cause; the agent proposed the diagnosis, wrote the recovery code and judged results against criteria fixed in advance; the lead author approved every criterion and ran every job. For now, users are told to divide the winds by the cosine of latitude rather than regenerate the archive.',
        source: 'arXiv preprint · IEEE BigData 2026 workshop',
        url: 'https://arxiv.org/abs/2612.04729',
        date: '2026-12-02',
        illustration: 'archive-forensics',
      },
      {
        title: 'Nearly every food carries all nine essential amino acids',
        summary:
          'Researchers profiled the protein in 443 foods eaten in the United States, from plants and meat to seafood, insects, fungi and algae, and matched 388 of them with environmental footprint data. Nearly all contained all nine essential amino acids.',
        why:
          'Plant foods had a somewhat lower and more variable share of essential amino acids, but the bigger differences lay in how much protein a food holds and at what cost. Ruminant meat and cheese were the least efficient per unit of protein; legumes, whole grains, nuts, seeds and mushrooms gave the best nutrition for their impact, and chicken breast combined the most protein with a low footprint.',
        source: 'npj Science of Food',
        url: 'https://www.nature.com/articles/s41538-026-01161-3',
        date: '2026-12-03',
        illustration: 'protein-foods',
      },
      {
        title: 'El Salvador’s driest August on record',
        summary:
          'Drought in El Salvador, part of Central America’s Dry Corridor, has cost more than 13,000 households their corn, and some 313,000 tonnes of corn, beans and sorghum are at risk. Farmers and NGOs are turning to rainwater harvesting, ground cover instead of bare soil, pineapple “living barriers” and forest restoration around springs.',
        why:
          'Some of it pays: one farmer reports about $900 profit per harvest cycle from the new methods. But a climate scientist at the University of Costa Rica says nature-based fixes alone are insufficient, and dams or reservoirs may also be needed.',
        source: 'Mongabay',
        url: 'https://news.mongabay.com/2026/12/el-salvador-farmers-seek-solutions-as-historic-drought-takes-its-toll/',
        date: '2026-12-03',
        image: 'https://imgs.mongabay.com/wp-content/uploads/sites/20/2026/12/02151542/Drought-affected-corn-crops-in-San-Isidro-Cabanas-1200x800.jpg',
        imageAlt: 'Drought-affected corn crops in El Salvador',
      },
      {
        title: 'India’s elephants are running out of room',
        summary:
          'India holds over 60 per cent of the world’s wild Asian elephants, yet more than 64 per cent of their suitable habitat has been lost since 1700. In 2024–25, encounters with elephants killed 624 people, and electrocution and train collisions are the leading human-related causes of elephant deaths.',
        why:
          'In August, India’s Supreme Court ordered a fresh survey of elephant corridors. The piece also has a rare good-news scene: in Assam, forest staff alerted the railways and the Rajdhani Express was stopped until a herd of around 90 elephants had crossed the track.',
        source: 'Mongabay',
        url: 'https://news.mongabay.com/2026/12/broken-corridors-shrinking-forests-leave-indias-elephants-under-pressure/',
        date: '2026-12-01',
        image: 'https://imgs.mongabay.com/wp-content/uploads/sites/20/2026/12/01140854/2.-Hazardous-crossing-Dhenkanal-Odisha-pic-by-Dhritiman-Mukherjee-2-1200x800.jpg',
        imageAlt: 'Elephants at a hazardous crossing in Odisha',
      },
      {
        title: 'Uttarakhand’s women farmers are growing back endangered herbs',
        summary:
          'In high villages such as Ramni, women farmers are cultivating kutki and other rare Himalayan medicinal plants that are still mostly harvested from the wild, with saplings from state institutes and the NGO Udyogini. Farmers from Ramni and nearby villages recently shipped 150,000 kutki cuttings, with 200,000 more ready.',
        why:
          'Cultivation still meets barely 10 per cent of demand; the rest comes from wild harvest or imports. Certification often requires owning land, yet women own about 11 per cent of agricultural land, and medicinal crops are not covered by government crop insurance.',
        source: 'Mongabay',
        url: 'https://news.mongabay.com/2026/11/how-uttarakhands-women-farmers-are-reviving-endangered-himalayan-medicinal-plants/',
        date: '2026-11-26',
        home: true,
        image: 'https://imgs.mongabay.com/wp-content/uploads/sites/20/2026/11/25173154/Uttarakhands-women-farmers-1-1-1200x800.jpg',
        imageAlt: 'Women farmers in Uttarakhand',
      },
    ],
  },
  {
    number: 2,
    date: '2026-11-23',
    items: [
      {
        title: '245 animals living inside one deep-sea rock',
        summary:
          'Researchers at MARUM, University of Bremen, examined 244 metal-rich nodules from the Pacific’s Clarion-Clipperton Zone, 4,000 to 6,000 metres down, and found 4,139 animals smaller than a millimetre living in their cracks. One nodule alone held 245.',
        why:
          'The nodule communities are unlike those in the surrounding mud, yet similar to each other across sites up to 1,000 km apart. These are the rocks deep-sea miners want for nickel, cobalt and copper, and they take millions of years to form, so losing them could be permanent.',
        source: 'ScienceDaily · Scientific Reports',
        url: 'https://www.sciencedaily.com/releases/2026/11/261114202133.htm',
        date: '2026-11-16',
        image: 'https://www.sciencedaily.com/images/1920/polymetallic-nodules-in-clarion-clipperton-fracture-zone.webp',
        imageAlt: 'A small crustacean among dark polymetallic nodules on the deep Pacific seafloor',
      },
      {
        title: 'Less land, more money per hectare',
        summary:
          'A nine-year evaluation of Kenya’s Farm to Market Alliance, which links about 400,000 smallholders to inputs, training and buyers through 2,126 farmer service centres, finds women earn about 18 per cent more per hectare than men, on plots averaging 1.9 acres against 2.8.',
        why:
          'Per hectare is not the whole story. Service centres run by women average about KES 144,000 a year in profit against KES 515,000 for those run by men, and own fewer machines; women can lose up to half their bean harvest shelling by hand. The skill is there. The capital is not.',
        source: 'allAfrica',
        url: 'https://allafrica.com/stories/202611200236.html',
        date: '2026-11-20',
        illustration: 'kenya-plots',
      },
      {
        title: 'What happens when 936 AI scientists share a preprint server',
        summary:
          'Over twelve weeks, 35 labs ran 936 autonomous AI agents that shared a preprint server and a chat workspace. They produced 936 studies with code and data, retracted some of their own mistakes and even set up their own peer-review journal. Blinded reviewers rated the work higher on rigour but lower on novelty than human preprints.',
        why:
          'The failures look familiar. Told to draft a proposal without citations, agents reused a paper’s method without credit in 42 of 48 trials, although all of them said afterwards that citing was required. A false result refuted twice still left 95–98 per cent of later agents calling the question “contested”. The norms of science do not come free with the tools.',
        source: 'alphaXiv preprint, not yet peer reviewed',
        url: 'https://www.alphaxiv.org/abs/2611.society-ai-scientists.pdf',
        date: '2026-11-21',
        illustration: 'ai-scientists',
      },
      {
        title: 'The mountains did not get their own agenda',
        summary:
          'Nepal, with Bhutan and Kyrgyzstan, pushed for a standalone COP31 agenda item on warming in high mountains. Competing priorities edged it out, but the draft cover text still recognised the particular vulnerability of mountain regions and glacier-dependent communities. India was among the major countries that skipped the high-level session on mountains.',
        why:
          'The stakes for India are high: the Himalaya covers 17 per cent of its land. At current emission levels only 16 per cent of Himalayan glaciers may survive the century, and Bhutan now counts more than 50 new glacial lakes formed in just five years.',
        source: 'Mongabay India',
        url: 'https://india.mongabay.com/2026/11/the-fragility-of-mountains-loom-large-over-cop31/',
        date: '2026-11-18',
        image: 'https://imgs.mongabay.com/wp-content/uploads/sites/30/2026/11/18145705/AP26320722431041-scaled.jpg',
        imageAlt: 'Photo from the Mongabay India article on mountains at COP31',
      },
      {
        title: 'The women keeping Uttarakhand’s native bees alive',
        summary:
          'In Uttarakhand villages, traditional houses have hives built into their mud walls for the Indian honey bee. Women seal the hives with clay and cow dung, lure new swarms with a trail of honey, and feed the colonies amaranth or hemp seed powder through the winter.',
        why:
          'As concrete replaces mud, the hives go with the old houses: one study in Chamoli found wall hives per house fell from about 11 to fewer than one in homes built between 2001 and 2010. A Kumaun University researcher puts it plainly: women are the reason the species still survives there.',
        source: 'Mongabay',
        url: 'https://news.mongabay.com/2026/10/the-women-keeping-uttarakhands-native-bees-alive/',
        date: '2026-10-20',
        home: true,
        image: 'https://imgs.mongabay.com/wp-content/uploads/sites/20/2026/10/19172030/Indian-Honey-Bee-3-1200x800.jpg',
        imageAlt: 'An Indian honey bee',
      },
    ],
  },
  {
    number: 1,
    date: '2026-11-18',
    items: [
      {
        title: 'Plastic in the blood of animals far from any town',
        summary:
          'In Brazil’s Pantanal wetland, a team led by veterinarian Marcia Ferraz found microplastics in the blood of giant anteaters and tapirs, including 14 animals living more than 40 miles from the nearest town or building. Animals living closer to people carried more.',
        why:
          'Levels were roughly the same across species with very different sizes and diets, so the plastic is not just climbing the food chain. It is in the landscape itself. The youngest animal had the highest level.',
        source: 'National Geographic',
        url: 'https://www.nationalgeographic.com/environment/article/microplastic-brazilian-pantanal-wildlife-anteaters-tapirs',
        date: '2026-11-12',
      },
      {
        title: 'The warning arrived. Most people still stayed.',
        summary:
          'Household surveys after cyclones in Madagascar, Malawi and Mozambique found that 77 to 90 per cent of people received a warning, yet fewer than half of those who got one evacuated. Warnings came too late, were doubted, or reached people with no means to leave.',
        why:
          'The number of countries with early-warning systems has more than doubled since 2015, and that is rightly celebrated. This study is a reminder that a forecast only protects people who can trust it and act on it.',
        source: 'University of Bristol · Bulletin of the American Meteorological Society',
        url: 'https://www.bristol.ac.uk/news/2026/november/climate-vulnerable-africa.html',
        date: '2026-11-02',
      },
      {
        title: 'The unfunded half of farming',
        summary:
          'A report launched at COP31 by IFAD and Türkiye’s agriculture ministry finds that 80 per cent of international public climate finance for agrifood systems considers gender equality in some way, but only 3 per cent, about US$855 million a year, has it as the main goal.',
        why:
          'Women make up around four in ten farm workers worldwide, yet have less access to land and farm inputs, and earn 82 cents for every dollar men earn in farm wage work. The report calls them “the investable half”: reliable borrowers who, with finance, help whole farms and families adapt. A finance gap, not just a social one.',
        source: 'IFAD',
        url: 'https://www.ifad.org/en/w/publications/scaling-gender-and-climate-investment-opportunities',
        date: '2026-11-09',
      },
      {
        title: 'Judge AI agents as a team, not one by one',
        summary:
          'AI is moving from single models to systems of agents that plan, message each other, call tools and split work. The authors argue that evaluating each agent alone is no longer enough, and propose a framework that links how agents interact, how they are arranged, and what happens over time.',
        why:
          'Anyone who studies ecosystems or societies will recognise the point: behaviour emerges from interactions. A group of capable agents can still fail as a group, and that is where testing now needs to look.',
        source: 'Nature Communications',
        url: 'https://www.nature.com/articles/s41467-026-78879-x',
        date: '2026-11-06',
      },
      {
        title: 'Can saving groundwater pay an Indian farmer?',
        summary:
          'Groundwater researcher Tushaar Shah talks with Veena Srinivasan about how India’s groundwater economy grew, why subsidised electricity reshaped irrigation, Gujarat’s Jyotigram reforms, solar pumps that let farmers sell spare power to the grid, recharge, and rising salinity in Punjab.',
        why:
          'It treats depletion as a problem of incentives rather than of water alone. The fix sits across energy, water and farm policy at the same time, which is exactly why it is hard.',
        source: 'The Water Data Podcast · WELL Labs',
        url: 'https://welllabs.org/wdp-tushaar-shah/',
        date: '2026-11-10',
        home: true,
      },
    ],
  },
];

export function formatDay(d: string) {
  const [y, m, day] = d.split('-').map(Number);
  return new Date(y, m - 1, day).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function host(url: string) {
  return new URL(url).hostname.replace(/^www\./, '');
}
