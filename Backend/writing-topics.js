/* =========================================================
   WRITING TOPICS — SINGLE SOURCE OF TRUTH
   ---------------------------------------------------------
   This ONE file is now shared by BOTH sides of your app,
   so topics can never go out of sync again:

   1) WEB PAGE (index.html):
      Load it BEFORE unified-test.js:
        <script src="writing-topics.js"></script>
        <script src="unified-test.js"></script>
      (unified-test.js picks the topics up automatically)

   2) TELEGRAM BOT (bot.js):
      At the top of bot.js, next to your other require() lines:
        const WRITING_TOPICS = require('./writing-topics.js');
      (adjust the path if this file sits in a subfolder such
       as ./public — use require('./public/writing-topics.js'))
      Then in the /setwritingexpression command, replace the
      old hardcoded topic array with:
        Object.keys(WRITING_TOPICS)
      Restart the bot process afterwards.

   Note: WE17_BUS, WE18_FTC and WE19_HTF were each listed twice
   in the old file (JavaScript silently kept the last copy).
   They are de-duplicated here. Total: 42 topics, WE1 → WE42.
   ========================================================= */

const WRITING_TOPICS = {

  "WE1_LIT": {
    id: "WE1_LIT",
    group: "literature",
    title: "Writing Expression",
    topic: "Some people are more likely to feel above the law because they are rich. They lie, steal, cheat and engage in other unethical behaviours because their money makes them feel untouchable. Write an opinion article of about 80 to 120 words for the local newspaper to denounce those people and suggest what you can do to become a good citizen.",
    bullets: [
      "encourage whistleblowing.",
      "engage in anti-corruption associations.",
      "act ethically and legally.",
      "respect the rules of the community."
    ]
  },

  "WE2_MOD": {
    id: "WE2_MOD",
    group: "scientific",
    title: "Writing Expression",
    topic: "All ancient civilizations rose, fell and then vanished because of wars, internal and external conflicts, epidemics, etc. How about our modern civilization? What, in your opinion, threatens the world today? Use the following notes to write a composition of about 100 to 120 words (Illustrate with examples):",
    bullets: [
      "nuclear wars / internal and external conflicts",
      "diseases",
      "climate change",
      "pollution",
      "economic collapse",
      "natural disasters"
    ]
  },

  "WE3_ANC": {
    id: "WE3_ANC",
    group: "literature",
    title: "Writing Expression",
    topic: "Write an expository article explaining the causes of the collapse of ancient civilizations. The following notes may help you:",
    bullets: [
      "conflicts within ruling families for leadership",
      "civil wars / external invasion",
      "Regression in economic and scientific development",
      "natural disasters: drought, floods..."
    ]
  },

  "WE4_ISL": {
    id: "WE4_ISL",
    group: "literature",
    title: "Writing Expression",
    topic: "The growth of Islam in the past sparked a golden age of scientific discovery. Using the following notes, write a composition of about 80 to 100 words on the great achievements made by the Islamic civilization in different fields.",
    bullets: [
      "Developed architecture (mosques, castles, houses...)",
      "Spread literature and arts (music, books, poetry...)",
      "Made many discoveries/ inventions (medicine, astronomy, chemistry)"
    ]
  },

  "WE5_PLA": {
    id: "WE5_PLA",
    group: "scientific",
    title: "Writing Expression",
    topic: "Nowadays, many students copy and paste content from social media and other websites without mentioning the original source. You have noticed that some of your classmates do this regularly. Write an opinion article of about 80 to 120 words for your school magazine to raise their awareness about the bad effects of plagiarism among students. Make the best use of the following notes:",
    bullets: [
      "Discourages creativity and personal effort (thinking and writing skills)",
      "Leads to school problems (low marks / punishment / failure)",
      "Affects trust and credibility with teachers and peers – harms future education and career chances"
    ]
  },

  "WE6_INT": {
    id: "WE6_INT",
    group: "scientific",
    title: "Writing Expression",
    topic: "With the widespread use of the internet, many people get deceived by scammers. As a member of an anti-fraud agency, write an article of about 80 to 120 words for a local newspaper to suggest measures to raise people’s awareness and make them alert to stay safe. Make the best use of the following notes:",
    bullets: [
      "Verify offers through official company websites",
      "Question overly attractive listings",
      "Avoid sharing personal or financial details without confirmation",
      "Online platforms must strengthen security and monitor suspicious activity"
    ]
  },

  "WE7_CHL": {
    id: "WE7_CHL",
    group: "scientific",
    title: "Writing Expression",
    topic: "Child labor is a violation of children’s rights. Write a composition of about 80 to 120 words in which you make suggestions about how to protect children from different abuses and eradicate child labor. The following notes may help:",
    bullets: [
      "Support poor families – provide jobs / ensure better wages for parents",
      "Invest in quality accessible education for children",
      "Pass strict laws to ban child labor",
      "Raise people’s awareness about this issue"
    ]
  },

  "WE8_SOC": {
    id: "WE8_SOC",
    group: "scientific",
    title: "Writing Expression",
    topic: "There are companies whose only concern is making profits. Being a successful businessman, you are invited to attend a conference and deliver a speech of about 80 to 120 words on the benefits of a company to be socially responsible. Use the following cues:",
    bullets: [
      "Socially responsible companies develop: consumers’ trust, good reputation",
      "Employees (motivated)",
      "Contributing to the well-being of the community"
    ]
  },

  "WE9_TAX": {
    id: "WE9_TAX",
    group: "scientific",
    title: "Writing Expression",
    topic: "You are a student who has recently learned about tax evasion in social studies class. Your classmates are curious about the topic, but they do not have a clear understanding of it and its consequences. Write a presentation of about 80 to 120 words in which you inform your classmates about tax evasion and its effects. Make the best use of the following notes:",
    bullets: [
      "Illegal act of avoiding taxes by lying about income and expenses",
      "Method: hiding income, fake deduction, fake documents…",
      "Consequences: on individual (fines, jail time, loss of assets…), on public (less money for public services, higher taxes for others)"
    ]
  },

  "WE10_CYB": {
    id: "WE10_CYB",
    group: "scientific",
    title: "Writing Expression",
    topic: "Imagine you were appointed Director of Computing Network Security in your country. Write a speech of about 120 words for a press conference in which you talk about the measures you would take to fight cyber criminality (computer crimes). The following notes may help:",
    bullets: [
      "To pass through laws – to punish hackers – prison / fines",
      "To organize campaigns – to raise people’s awareness",
      "To encourage victims of computer crimes to denounce hackers",
      "To reinforce security systems – to use powerful software",
      "To invest money to develop new computing security programs"
    ]
  },

  "WE11_NEP": {
    id: "WE11_NEP",
    group: "scientific",
    title: "Nepotism",
    topic: "The issue with nepotism is that it can destroy a positive work environment and demoralize employees. A leader must confront it as soon as possible and its elimination from the workplace is crucial. There are several ways to get rid of it. Use the following notes to write a composition of about 80 to 120 words on how to avoid nepotism:",
    bullets: [
      "Create an anti-nepotism policy as one of company values",
      "Develop anonymous employee feedback systems where they can raise their concerns if they witness nepotism",
      "Resort to a hiring policy that onboards individuals based on experience and qualifications"
    ]
  },

  "WE12_SMG": {
    id: "WE12_SMG",
    group: "scientific",
    title: "Smuggling",
    topic: "In a message on Facebook, one of your friends told you that he or she intends to leave the country on board a small boat with the help of a smuggler in order to look for a better life in Europe. Write a paragraph talking about people smuggling and advising your friend not to take the risk. You can use these notes:",
    bullets: [
      "People smuggling / unethical / illegal behavior",
      "Human right abuse",
      "Risk of death",
      "Not take the risk / be patient / study hard / work hard…"
    ]
  },

  "WE13_CNT": {
    id: "WE13_CNT",
    group: "scientific",
    title: "Counterfeiting",
    topic: "Some consumers don’t hesitate to buy counterfeit products even though they know well that it is illegal and can have harmful effects. Write an article of about 80 to 100 words about the reasons that make them buy these kinds of products. The following notes may help you:",
    bullets: [
      "People’s low income",
      "Counterfeits cheap / affordable",
      "Easily found / available in the market",
      "Perfect imitation / look like the original ones"
    ]
  },

  "WE14_ETH": {
    id: "WE14_ETH",
    group: "scientific",
    title: "Unethical behaviors of companies",
    topic: "Our environment and society are being threatened by irresponsible companies in the present time which can lead to harmful effects on community and environment. Write a public statement through which you denounce the unethical behaviors of those companies and suggest solutions to end this problem. Use the following notes:",
    bullets: [
      "Polluting the environment / bad working condition / employing children / unsafe products",
      "Harming the environment / infectious diseases / endangering the life of children",
      "Imposing strict laws / conducting social audits / whistleblowing"
    ]
  },

  "WE15_COR": {
    id: "WE15_COR",
    group: "scientific",
    title: "the disadvantages of corrupt practices",
    topic: "Smuggling, bribery and embezzlement are all kinds of corruption. Imagine you are organizing a campaign against corruption. Using the following notes, write a short speech in which you state the disadvantages of corrupt practices and suggest solutions to eradicate this crime:",
    bullets: [
      "Damages societies / undermines democracy and the rule of law",
      "Cause big loss to companies and national revenue",
      "Allows organized crimes / bad reputation to the country",
      "Punish corrupt people / impose sever laws"
    ]
  },

  "WE16_ADS": {
    id: "WE16_ADS",
    group: "scientific",
    title: "The impacts of advertisements",
    topic: "You feel you are a victim of advertising. Write an article of about 80 to 100 words for your school magazine denouncing the impacts ads have on your lifestyle. Make the best use of the following notes:",
    bullets: [
      "manipulate / over-consumption",
      "change eating habits / health problems",
      "waste of money / debts",
      "household waste / environmental problems"
    ]
  },

  "WE17_BUS": {
    id: "WE17_BUS",
    group: "scientific",
    title: "Advice for a successful business",
    topic: "You are a successful businessman. Your friend wants to practice business. Which pieces of advice do you give him in order to succeed in business? The following notes may help you:",
    bullets: [
      "ill gotten gains never prosper/ work ethically",
      "respect labour standards",
      "not be involved in corruption affairs",
      "not to be greedy / ......."
    ]
  },

  "WE18_FTC": {
    id: "WE18_FTC",
    group: "scientific",
    title: "how to fight counterfeiting",
    topic: "Using the following notes to write a composition on how to fight counterfeiting:",
    bullets: [
      "Help consumers recognize genuine products.",
      "Sensitize consumers on the harmful effect of fake products.",
      "Governments pass strict and severe laws to fight imitation.",
      "Companies should reduce the price of genuine products.",
      "People must boycott fake products."
    ]
  },

  "WE19_HTF": {
    id: "WE19_HTF",
    group: "scientific",
    title: "Human trafficking",
    topic: "In your neighborhood, a child was kidnapped by traffickers who removed his / her organs to sell them at high prices inside and outside the country. You were deeply affected and you decided to react. Write an article of about 80 to 120 words for the local newspaper to denounce such a dirty business and suggest measures to eradicate it. Make the use of the following notes:",
    bullets: [
      "Kidnapping / children / crime",
      "Society / shocked / condemn",
      "Doctors / respect medical ethics’ code",
      "Authorities / punish wrongdoers"
    ]
  },

  "WE20_PIR": {
    id: "WE20_PIR",
    group: "scientific",
    title: "Piracy",
    topic: "Piracy has become a real issue that affects the cultural and intellectual fields mainly. Being an artist yourself, you have realized that you creations are being pirated. Write an article of about 80 to 120 words for a local newspaper to denounce such an unethical act and suggest measures to fight this malpractice. Make the best use of the following notes:",
    bullets: [
      "Reduce revenues of software industry",
      "Kill creativity",
      "Enforce anti-piracy laws",
      "Sensitize people about the effects of piracy"
    ]
  },

  "WE21_HTF2": {
    id: "WE21_HTF2",
    group: "scientific",
    title: "Human trafficking 2",
    topic: "According to the latest statistics initiated by the organization “United Against Human Trafficking” (UAHT), tens of thousands of people become victims of human traffickers each year, which is considered unethical. As a member of a humanitarian association, write an article of about 80 to 120 words for a local newspaper to urge public authorities to take appropriate measures to combat this crime. Make the best use of the following notes:",
    bullets: [
      "Pass stringent laws / break up criminal networks / penalize smugglers",
      "Launch sensitizing campaigns: dangers of this issue, exploitation, abuse, uncertain destiny",
      "advise people / reject / suspicious work offers abroad"
    ]
  },

  "WE22_DCP": {
    id: "WE22_DCP",
    group: "scientific",
    title: "Denouncing corrupt people",
    topic: "Some people are more likely to feel above the law because they are rich. They lie, steal, cheat and engage in other unethical behaviours because their money makes them feel untouchable. Write an opinion article of about 80 to 120 words for the local newspaper to denounce those people and suggest what you can do to become a good citizen. Make the best use of the following notes:",
    bullets: [
      "encourage whistleblowing",
      "engage in anti-corruption associations",
      "act ethically and legally",
      "respect the rules of the community"
    ]
  },

  "WE23_MLD": {
    id: "WE23_MLD",
    group: "scientific",
    title: "Money laundering",
    topic: "Money laundering is a serious threat to the development of the country and its financial system. Write an article of about 80 to 120 words to your local newspaper to sensitize citizens about the dangers of this unethical practice on the country’s economy. The following notes may help you:",
    bullets: [
      "country’s reputation",
      "slow development",
      "loss in income",
      "less control on economy"
    ]
  },

  "WE24_CHJ": {
    id: "WE24_CHJ",
    group: "scientific",
    title: "Cheating and judgement",
    topic: "We sometimes let ourselves get away with cheating that we would blame in others for. We tend to judge unethical behaviours in others but not in ourselves. Write an article of about 80 to 120 words for your school magazine in which you raise awareness about the topic. Make the best use of the following notes:",
    bullets: [
      "cheat / unethical / for all",
      "behave / moral / values",
      "watch / imitate / good behaviour",
      "avoid / judgement / other"
    ]
  },

  "WE25_EST": {
    id: "WE25_EST",
    group: "scientific",
    title: "Ethical standards in teaching",
    topic: "Ethical standards are an important dimension in all the professions among them teaching. Write a composition of about 80 words in which you explain what are the ethics that should be applied at schools by teachers. The following notes may help you:",
    bullets: [
      "Punctuate / esteem you job.",
      "Respect",
      "Equality"
    ]
  },

  "WE26_PFX": {
    id: "WE26_PFX",
    group: "scientific",
    title: "Price fixing",
    topic: "In the battle against price fixing, vigilance and collaboration are paramount. As a conscious citizen, write an expository article of about 80 to 120 words to sensitise consumers about how to fight this mal-practice. Make the best use of the following notes:",
    bullets: [
      "To keep an eye on prices and compare them.",
      "To whistleblow suspicious prices to authorities.",
      "To buy from fair businesses.",
      "To share information about price fixing with others.",
      "To support stronger laws against price fixing."
    ]
  },

  "WE27_ADS": {
    id: "WE27_ADS",
    group: "scientific",
    title: "Your opinion about ads",
    topic: "Some people argue that advertising is beneficial for consumers while others say the opposite. Write an article telling your opinion",
    bullets: []
  },

  "WE28_CRF": {
    id: "WE28_CRF",
    group: "scientific",
    title: "Corruption forms",
    topic: "In your class, many students keep relating unethical behaviors and corruption to business only. Therefore, you have decided to enlighten them. Write a public statement of about 80 to 120 words to sensitize your fellow classmates about the other forms of corruption in which ordinary citizens may be involved in. Make the best use of the following notes:",
    bullets: [
      "Being late for work.",
      "Copyright thefts.",
      "Buying goods of suspected origins.",
      "Nepotism in public and private institutions"
    ]
  },

  "WE29_SAU": {
    id: "WE29_SAU",
    group: "scientific",
    title: "Social auditing",
    topic: "Social auditing is one of the best tools to improve a company’s productivity and reputation. Use the following notes to write a composition of about 70-80 words in which you state the benefits of social auditing:",
    bullets: [
      "to achieve the best social performance possible",
      "to facilitate organizational improvement",
      "to improve relationships with stakeholders",
      "to increase transparency.",
      "to project a good image in light of negative publicity."
    ]
  },

  "WE30_IPR": {
    id: "WE30_IPR",
    group: "scientific",
    title: "Intellectual property",
    topic: "Write a paragraph of about 10 lines on the following topic: “How can intellectual property theft be fought?” Use the following notes:",
    bullets: [
      "Implement stringent anti-piracy laws",
      "Forbid downloading music hits, invention designs, and brand symbols from internet",
      "Enforce the role of national associations and governmental bodies to protect copyright and trademark holders",
      "Rehabilitate the value of creativity and innovation in business"
    ]
  },

  "WE31_CRF2": {
    id: "WE31_CRF2",
    group: "scientific",
    title: "Corruption forms",
    topic: "Most people think that corruption is limited to bribery. However, this latter takes many other forms. Write an article of about 80 to 100 words to your school magazine to inform your schoolmates about the different unethical practices. The following notes may help you:",
    bullets: [
      "hiding income - not paying taxes",
      "embezzlement",
      "nepotism",
      "child exploitation",
      "working long hours / underpaid",
      "counterfeiting",
      "fraud"
    ]
  },

  "WE32_COL": {
    id: "WE32_COL",
    group: "literature",
    title: "The causes of the collapse",
    topic: "Using the following notes, write a composition article explaining the causes of the collapse of ancient civilizations:",
    bullets: [
      "Natural catastrophes such as droughts and floods",
      "Conflicts within ruling families for leadership",
      "Civil wars / external invasions/ economic disruption and political struggles",
      "Regression in scientific development",
      "Diseases and overpopulation"
    ]
  },

  "WE33_ARC": {
    id: "WE33_ARC",
    group: "literature",
    title: "the importance of archaeological sites",
    topic: "Archaeological sites are considered as a medium between the past and the present since they reveal to us how our ancestors used to live and make us know more about the secret of ancient civilizations. As a student who is interested in archaeology, write a speech of about 120 to 150 words to your facebook followers in which you mention the importance of archaeological sites and say what should be done to protect them from destruction. The following notes may help you:",
    bullets: [
      "Understanding our past",
      "Preserving cultural heritage/ informing future generations",
      "Hold significant economic value through tourism",
      "Educating the public",
      "UNICEF/ Avoid destruction of historical sites in wars"
    ]
  },

  "WE34_ROM": {
    id: "WE34_ROM",
    group: "literature",
    title: "the Roman ruins in Algeria",
    topic: "Your friend wants to visit Algeria and he asks for information about the Roman ruins in Algeria. Use the following notes to write an email to your friend about Tipaza:",
    bullets: [
      "Located 70km west of Algiers",
      "The first Phoenician trading center",
      "Became Roman military colony by the emperor Claudius",
      "Destroyed by the Vandals in 430 AD",
      "Reconstructed by the Byzantines one century later",
      "Destroyed again by Umayyad forces"
    ]
  },

  "WE35_RIV": {
    id: "WE35_RIV",
    group: "literature",
    title: "The importance of rivers",
    topic: "Most of the ancient civilizations rose near rivers like ancient Egyptians, Mesopotamia and Indus Valley civilization. As a student who is interested in the study of ancient societies, write a newspaper article of about 120 to 150 words in which you mention the importance of rivers that helped these civilizations flourish by giving examples. Make the best use of the following notes:",
    bullets: [
      "A steady supply of drinking water and irrigation",
      "Water made the land fertile for growing crops/ transport goods and people",
      "Ancient Egyptians “Nile river” / Mesopotamia ‘’Tigris and Euphrates rivers’"
    ]
  },

  "WE36_PHS": {
    id: "WE36_PHS",
    group: "literature",
    title: "preserving historical sites in Algeria",
    topic: "Algeria is rich in historical and archaeological sites. Unfortunately, most of them are exposed to decay and degradation. Write a newspaper article of about 120 to 150 words to urge the authorities to value this cultural heritage and take practical measures to protect it. Make the best use of the following notes:",
    bullets: [
      "Encourage archaeological research /Uncover buried parts / hidden vestiges ...",
      "Rehabilitate buildings of historical interest ...",
      "Carry out regular maintenance works / cleaning campaigns ...",
      "Build fences / walls / Post permanent safety guards / Prevent visitors from damaging the sites ...",
      "Pass laws against illegal trade / smuggling archaeological objects ..."
    ]
  },

  "WE37_PRC": {
    id: "WE37_PRC",
    group: "scientific",
    title: "Preserving our civilization",
    topic: "Most of the ancient civilizations fell mostly because of wars, droughts and natural disasters and our modern civilization is facing more challenges that can lead to its collapse. As a member of Greenpeace organization in your country, write a public statement of about 80 to 120 words to convince decision makers worldwide to take action to preserve our civilization. Make the best use of the following notes:",
    bullets: [
      "ban nuclear weapons more money to fight pandemics",
      "reduce pollution and global warming",
      "encourage renewable energies"
    ]
  },

  "WE38_CMC": {
    id: "WE38_CMC",
    group: "scientific",
    title: "The collapse of our modern civilization",
    topic: "All ancient civilizations rose, fell and then vanished because of wars, internal and external conflicts, epidemics, etc. How about our modern civilization? What, in your opinion, threatens the world today? Use the following notes to write a composition of about 100 to 120 words (Illustrate with examples):",
    bullets: [
      "nuclear wars / internal and external conflicts",
      "diseases",
      "climate change",
      "pollution",
      "economic collapse",
      "natural disasters"
    ]
  },

  "WE39_EGY": {
    id: "WE39_EGY",
    group: "literature",
    title: "The Egyptian civilization",
    topic: "You recently visited the Pyramids as part of an exchange programme between The ministry of national education and that of Egypt. Your teacher asked you to prepare a report on your visit to share with your schoolmates. Write an article of about 80 to 120 words to your school magazine to tell about the rise and achievements of the ancient Egyptian civilization. The following notes may help you:",
    bullets: [
      "along the Nile river / -5000 BC",
      "The Pharaoh/ the absolute monarch of the country",
      "Achievements : The Pyramids",
      "irrigation systems",
      "mummification"
    ]
  },

  "WE40_CON": {
    id: "WE40_CON",
    group: "literature",
    title: "Contributions of ancient civilization",
    topic: "Many students mistakenly believe that ancient civilizations made no contributions to modern societies. Use the following ideas to write an article of about 80 to 120 words, in which you explain and shed light on those contributions to your fellow students. The following notes may help you:",
    bullets: [
      "Developing systems of writing",
      "Improving agriculture and irrigation",
      "Inventing tools and making discoveries",
      "Organizing social life"
    ]
  },

  "WE41_ISL": {
    id: "WE41_ISL",
    group: "literature",
    title: "The Islamic civilization",
    topic: "In your class, many pupils were not able to talk about the Islamic civilization. Therefore, your teacher asked you to write an article of about 80 to 100 words to inform your classmates about its achievements and contributions to humanity. The following notes may help you:",
    bullets: [
      "Governing ways",
      "Organized society",
      "Scientific achievements",
      "New irrigation and agricultural systems",
      "Discoveries / essential for modern studying"
    ]
  },

  "WE42_ARC": {
    id: "WE42_ARC",
    group: "literature",
    title: "Archaeological site",
    topic: "While studying about ancient civilizations, your school organized a trip to an archaeological site in your region. Write an article of about 70 to 80 words for your school magazine in which you describe the site. You can use the following notes:",
    bullets: [
      "name / location of the site",
      "description of the site",
      "historical value (civilization/period)",
      "state of preservation"
    ]
  }
};

/* ---- Dual-environment export: works in Node (bot.js) AND browser (index.html) ---- */
if (typeof module !== "undefined" && module.exports) {
  module.exports = WRITING_TOPICS;
}
if (typeof window !== "undefined") {
  window.WRITING_TOPICS = WRITING_TOPICS;
}
