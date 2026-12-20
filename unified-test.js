/* =========================================================
   UNIFIED TEST & WRITINiG ENGINE
   ========================================================= */

const ALL_TESTS = {
  "1032": {
    id: "1032",
    title: "Ethics in the Workplace",
    text: `Ethical employees are those who make decisions in the best interest of their employers, co-workers and outside stakeholders in addition to themselves. Workplace ethics centre on such diverse issues as discrimination, fraud, theft and harassment. Although all people are intrinsically valuable, ethical employees can actually be more financially valuable to their employers, and more valued by co-workers and peers.

Understanding how ethics can make you a better person in the workplace is a solid starting point for a commitment to always doing the right thing. Therefore, gaining the trust of your co-workers can enhance your productivity by making it easier for you to communicate and work with others in the workplace.

Employees who spread distrust can meet resistance when seeking help from others, but trusted co-workers can always find a helping hand. Gaining the trust of their managers can open doors to workers for new responsibilities at work, possibly leading to promotions and pay raise.

Adapted from https://smallbusiness.chron.com/ethics-`,
    dictionary: {
      "Employees":"الموظفون","Interest":"الفائدة","Employers":"المدراء","Co-workers":"زملاء العمل",
      "Stakeholders":"أصحاب المصلحة أو المعنيين في المؤسسة","Discrimination":"التمييز","Fraud":"الاحتيال",
      "Theft":"السرقة","Harassment":"التحرش","Valuable":"ذو قيمة","Trust":"الثقة","Productivity":"الإنتاجية",
      "Enhance":"تعزيز","Communicate":"التواصل","Promotions":"الترقية المهنية","Pay raise":"زيادة في الرواتب"
    },
    quizData: [
      {
        type: "mcq-group",
        title: "1. Choose the answer to complete each statement.",
        questions: [
          {id:"1a", text:"a) Ethical workers are those who improve …….", options:["their profits","human relationships","the number of stakeholders"]},
          {id:"1b", text:"b) Workplace can be exposed to …………….", options:["unethical practices","unfair competition","regular audits"]},
          {id:"1c", text:"c) Lack of confidence between workers ……..", options:["saves time and money","encourages human contact","affects work quality"]}
        ]
      },
      {
        type: "ordering",
        title: "2. Put the following ideas in the order they appear in the text.",
        items: [
          {id:"2a", text:"a) Mutual trust is important for cooperation at work."},
          {id:"2b", text:"b) Workplace code of conduct is concerned with unethical behaviours."},
          {id:"2c", text:"c) Ethical employees contribute more to their employers’ wealth."}
        ]
      },
      {
        type: "text-group",
        title: "3. Answer the following questions according to the text.",
        questions: [
          {id:"3a", text:"a) What unethical practices do workplace ethics focus on?"},
          {id:"3b", text:"b) Why is it important to trust your workmates?"},
          {id:"3c", text:"c) Is confidence between employees and employers fruitful? Justify your answer."}
        ]
      },
      {
        type: "mcq-single",
        title: "4. Choose the most appropriate title",
        options: ["a) Decision making in companies.","b) Productivity factors in business.","c) Ethics at the workplace."]
      }
    ],
    answers: {
      "1a":"human relationships","1b":"unethical practices","1c":"affects work quality",
      order:{"2b":1,"2c":2,"2a":3},
      "3a":["discrimination","fraud","theft","harassment"],
      "3b":["productivity","communicate","easier"],
      "3c":["yes","promotions","pay raise"],
      "4":"c) Ethics at the workplace."
    }
  },

  "1033": {
    id: "1033",
    title: "Corruption in the Health Sector",
    text: `Corruption in the health sector can mean the difference between life and death. Poor people are the most affected. Medical staff can charge unofficial fees to attend to patients. They may demand bribes for medication which should be free. Corruption also costs lives when fake adulterated medications are sold to health services.

Without governmental control, public funds can easily disappear. World bank surveys show that in some countries up to 80 percent of non-salary health funds never reach local facilities. Ministers and hospital administrators who embezzle millions of dollars from health budgets, or accept bribes give bad reputation to qualified medical staff. Stolen funds also hamper efforts to beat major health challenges, such as Malaria and HIV/ AIDS.

Governments need to publish detailed health budgets and financial information to be understood. As a result, we can truck funds and prevent them from being stolen. Health workers need adequate pay and guarantees that salaries will reach them on time. Governments need to tackle counterfeit drugs at source.

At the local level, we all have an important role to play. We must demand accountability from health professionals and administrators. We can scrutinise clinic or hospital budgets. Or make sure we are aware of official charges for free services. We must also demand public consultations over health services, and to ensure equal opportunities

http://www.transparency.org/topic/detail/health`,
    dictionary: {
      "Corruption":"الفساد","Health sector":"القطاع الصحي","Staff":"طاقم العمل","Affected":"متأثر",
      "Unofficial fees":"رسوم غير رسمية","Patients":"المرضى","Adulterated medications":"أدوية المغشوشة",
      "Embezzle":"اختلاس","Budgets":"الميزانيات","Reputation":"السمعة","Qualified":"مؤهل","Stolen":"مسروق",
      "Hamper efforts":"إعاقة الجهود","Publish":"نشر","Track":"تتبع","Adequate pay":"أجر كافٍ",
      "Tackle":"معالجة موضوع","Accountability":"المسؤولية","Scrutinize":"التدقيق في","Aware":"مدرك",
      "Ensure":"ضمان","Equal opportunities":"تكافؤ الفرص"
    },
    quizData: [
      {type:"mcq-single", title:"1. The text is taken from", options:["a: a web site.","b: a book extract.","c: a news paper article."]},
      {type:"tf-group", title:"2. Say whether the statements are true or false.",
        questions:[
          {id:"2a",text:"a. Corruption affects the poor the most."},
          {id:"2b",text:"b. People can be asked for a bribe in order to have health care."},
          {id:"2c",text:"c. Governments can’t fight funds disappearance."},
          {id:"2d",text:"d. We don’t have to know about hospitals budget to ensure good health care."}
        ]},
      {type:"text-group", title:"3. Answer the following questions according to the text.",
        questions:[
          {id:"3a",text:"a. What unethical behaviours are committed by the medical staff?"},
          {id:"3b",text:"b. How can governments fight funds disappearance?"},
          {id:"3c",text:"c. Is it possible for people to improve health services at the local level?"}
        ]}
    ],
    answers: {
      "1":"a: a web site.",
      "2a":"True","2b":"True","2c":"False","2d":"False",
      "3a":["unofficial fees","bribes","medication"],
      "3b":["publish","budgets","financial information","truck funds","prevent"],
      "3c":["yes","demand accountability","scrutinise","budgets"]
    }
  },

  "1034": {
    id: "1034",
    title: "Ethics in Business",
    text: `In today's competitive world, many companies are under pressure to make profits. However, focusing only on financial success can sometimes lead to unethical behavior. Business ethics is the study of what is right and wrong in the world of commerce. It helps companies act responsibly and fairly.

Ethical businesses consider the impact of their decisions on employees, customers, and the environment. For example, some companies ensure fair wages and safe working conditions for their workers. Others choose not to pollute or exploit natural resources, even if doing so would increase profits.

Unethical practices, such as false advertising, bribery, or using cheap labor in unsafe conditions, can damage a company’s reputation and lead to legal consequences. On the other hand, ethical companies often gain the trust of consumers and build long-term success.

In conclusion, ethics in business is not just about following laws. It is about doing what is right—even when no one is watching. Businesses that make ethical choices contribute positively to society and the economy.

Adapted from Crane, A., & Matten, D. (2016). Business Ethics.`,
    dictionary: {
      "Competitive":"تنافسي","Under pressure":"تحت الضغط","Profits":"الأرباح","Financial success":"النجاح المالي",
      "Commerce":"التجارة","Fairly":"بعدالة","Impact":"الأثر","Employees":"الموظفون","Customers":"العملاء",
      "Ensure fair wages":"ضمان أجور عادلة","Resources":"الموارد","False advertising":"إعلانات مضللة",
      "Cheap labor":"العمالة الرخيصة","Unsafe":"غير آمن","Damage":"الإضرار بـ","Reputation":"السمعة",
      "Trust":"الثقة","Consumers":"المستهلكون","Contribute":"المساهمة في","Society":"المجتمع","Economy":"الاقتصاد"
    },
    quizData: [
      {type:"mcq-single", title:"1. Identify the type of the text.", options:["a) an extract from a book","b) a speech.","c) a web article."]},
      {type:"tf-group", title:"2. Say whether the following sentences are true or false.",
        questions:[
          {id:"2a",text:"a- Business ethics is only about obeying the law."},
          {id:"2b",text:"b- Ethical businesses always put people and the environment first."},
          {id:"2c",text:"c- Companies that act unethically can lose public trust."},
          {id:"2d",text:"d- All successful companies are ethical."}
        ]},
      {type:"text-group", title:"3. Answer the following questions according to the text.",
        questions:[
          {id:"3a",text:"a- What is business ethics?"},
          {id:"3b",text:"b- How do ethical businesses treat workers?"},
          {id:"3c",text:"c- What are some examples of unethical practices?"},
          {id:"3d",text:"d- Why is it important for businesses to act ethically?"}
        ]}
    ],
    answers: {
      "1":"a) an extract from a book",
      "2a":"False","2b":"True","2c":"True","2d":"False",
      "3a":["study","right","wrong","commerce","responsibly"],
      "3b":["fair wages","safe working conditions","impact"],
      "3c":["false advertising","bribery","cheap labor","unsafe conditions"],
      "3d":["trust","long-term success","society","economy"]
    }
  },

  "1035": {
    id: "1035",
    title: "The Indus Civilization",
    text: `The valley of the Indus River is considered to be the birthplace of the Indus civilization. Located on the Indian subcontinent in modern Pakistan, the Indus civilization was not discovered by archaeologists until 1924. The ancient history of this region is obscured by legend. It appears, however, that by 4000 BC primitive farmers were growing vegetables, grains, and breeding animals along the riverbanks.

There is some evidence that Mesopotamian traders reached the nearly Indian people by sailing from Sumer to the Indus valley. The Indians shared some developments - such as complex irrigation and drainage systems, and the art of writing – with Sumer, they also developed their own system of writing.

The Indus civilization had large cities that were well laid-out and well fortified. There were public buildings, palaces, baths, and large granaries to hold agricultural produce. The many artworks found by archaeologists indicate that the residents of the Indus had reached a fairly high level of culture before their civilization was destroyed.

Adapted from Britannica 2009`,
    dictionary: {
      "River":"نهر","Birthplace":"مكان الميلاد","Located":"يقع في","Archaeologists":"علماء الآثار",
      "Discovered":"اكتشف","Ancient":"قديم","Primitive farmers":"مزارعون بدائيون","Vegetables":"الخضروات",
      "Grains":"الحبوب","Breeding animals":"تربية المواشي","Evidence":"أدلة","Traders":"التجار",
      "Shared":"مشاركة","Complex irrigation":"نظام ري معقد","Drainage systems":"أنظمة الصرف",
      "Fortified":"محصن","Laid out":"مخطط","Palaces":"القصور","Granaries":"مخازن الحبوب",
      "Residents":"السكان","Culture":"الثقافة","Destroyed":"دُمِّر"
    },
    quizData: [
      {type:"tf-group", title:"1. Say whether the following statements are True or False.",
        questions:[
          {id:"1a",text:"a) The Indus civilization was known before 1924."},
          {id:"1b",text:"b) Sailors from Mesopotamia arrived at the Indus valley."},
          {id:"1c",text:"c) The Indus valley cities and towns were well-protected."},
          {id:"1d",text:"d) The Indus people's culture was not very developed."}
        ]}
    ],
    answers: {
      "1a":"False","1b":"True","1c":"True","1d":"False"
    }
  },

  "1036": {
    id: "1036",
    title: "Algeria's UNESCO Heritage",
    text: `Algeria has an impressive history with valuable cultural sites that are internationally acknowledged on UNESCO's Heritage List, with a total of seven recognized sites.

Starting with the Al Qal'a of Ben Hammad, this archaeological site houses the remains of the country's second largest ancient mosque. It has influenced the development of Arab architecture and other civilizing influences in the region. Djemila and Timgad, on the other hand, offer insights into Roman civilization. Djemila is a mountain village with well-preserved Berber-Roman ruins, showcasing a unique adaptation of Roman architecture in a mountain environment, earning its place on UNESCO's list. While Timgad, founded as a military colony by Emperor Trajan, exemplifies Roman town planning and represents the grandeur of Rome in Numidian soil.

Additionally, the Casbah of Algiers and the M’Zab Valley represent the unique architectural and cultural heritage of Algeria. The Casbah is known for its fascinating labyrinth and blend of modernization and old-world charm, featuring a wealth of French colonial buildings and Ottoman grandeur. The M'Zab Valley and Ghardaia, located in the Sahara, are UNESCO World Heritage Sites that preserve rich culture, history, and tradition for over a thousand years.

Lastly, Tipaza, along the Mediterranean coast, is an important archaeological site that bears exceptional testimony to the Punic and also to the Roman civilizations. Meanwhile, Tassili n'Ajjer, a vast plateau in southeast Algeria, is a remarkable treasure trove of prehistoric art, with over 15,000 engravings and paintings.

Adapted from UNESCO's and Mosaic North Africa's websites`,
    dictionary: {
      "Impressive":"مذهل","Valuable":"ذو قيمة","Cultural sites":"مواقع ثقافية","Acknowledged":"معترف به",
      "Recognized sites":"مواقع معتمدة","Remains":"بقايا","Ancient mosque":"مسجد قديم","Architecture":"الهندسة المعمارية",
      "Influenced":"أثر على","Mountain":"جبل","Well-preserved":"محفوظ بشكل جيد","Ruins":"أنقاض",
      "Unique adaptation":"تكيف فريد","Earning":"اكتساب","Founded":"تأسست","Military colony":"مستعمرة عسكرية",
      "Heritage":"التراث","Fascinating labyrinth":"متاهة ساحرة","Preserve":"الحفاظ على","Exceptional":"استثنائي",
      "Testimony":"شهادة","Treasure":"كنز","Engravings":"النقوش","Paintings":"اللوحات","Remarkable":"رائع"
    },
    quizData: [
      {type:"mcq-single", title:"1. Identify the type of the text.", options:["a) narrative.","b) expository.","c) argumentative."]}
    ],
    answers: {
      "1":"b) expository."
    }
  },

  "1037": {
    id: "1037",
    title: "Ancient Civilizations",
    text: `The civilizations of the past whether they developed in Asia and in Africa or in Europe and South America had many features in common. They all shared aspects which historians today are trying to uncover and bring to our knowledge. No matter the geographical distance and centuries separating them, their study reveals that there are important areas where their similarity is striking and the gap holding them apart is quite narrow.

When we look at the Egyptians, the Chinese, the Babylonians, the Incas and the Greeks, we realize that none of them succeeded to become prosperous until they had laid the basis for the existence of a powerful state that imposed order and law both inside their countries and outside their borders.

They also formed well-organised armies that protected them from potential invaders and helped them to conquer other lands in order to widen their sources of income and establish their authority. The other element that was present in each of those glorious nations was the development of trade either at the local level or even in the frame involving foreign communities.

We notice, too, that the civilizations of the past made slavery a practice that was not only tolerated but also legalised. It was the same attitude as regards social inequality which was often considered as a reality belonging to the natural order of things against no solution was possible. Besides, immense efforts were devoted for the erection of gigantic constructions, which in addition to satisfy practical aims, were expected to perpetuate the memory and the glory of the rulers who were eager to defy time and immortalise their names.`,
    dictionary: {
      "Features":"ميزات","In common":"مشترك","Aspects":"جوانب","Historians":"المؤرخون","Uncover":"كشف",
      "Reveals":"يكشف عن","Similarity":"تشابه","Striking":"مذهل","Gap":"الفجوة","Prosperous":"مزدهر",
      "Powerful state":"دولة قوية","Imposed":"مفروض","Armies":"الجيوش","Conquer":"غزو","Invaders":"الغزاة",
      "Authority":"السلطة","Trade":"التجارة","Slavery":"العبودية","Social inequality":"التفاوت الاجتماعي",
      "Rulers":"الحكام","Perpetuate":"تخليد","Immortalize":"تخليد ذكرى"
    },
    quizData: [
      {type:"text-group", title:"1. Answer the following questions according to the text.",
        questions:[
          {id:"1a",text:"a) What did ancient civilizations have in common?"},
          {id:"1b",text:"b) What was necessary for a civilization to become prosperous?"}
        ]}
    ],
    answers: {
      "1a":["features","in common","aspects"],
      "1b":["powerful state","order","law"]
    }
  },

  "1038": {
    id: "1038",
    title: "Ordinary Unethical Behaviour",
    text: `Cheating, deception and other forms of unethical behaviour are widespread in business, sports, schools, and other arenas. While the media focus on extreme cases of cheating, less attention is paid to what researchers call "ordinary unethical behaviour."

Stealing from one’s employer, or cheating on exams are the results of ordinary people surrendering to the temptation to cheat when confronted with the opportunity. These behaviours and others are costly for businesses and society.

Studies find that under some circumstances most people cheat. They don’t cheat as much as they can get away with; rather they cheat up to the point at which they believe they are good. When facing the opportunity to cheat, people experience a conflict between their desire to maintain a positive self-image and to advance their self-interest crossing ethical boundaries. One way to resolve this is to cheat a little, reinterpreting the unethical behaviour as an honest mistake.

Adapted from: ‘ethicalsystems.org’`,
    dictionary: {
      "Cheating":"الغش","Deception":"الخداع","Widespread":"واسع الانتشار","Extreme cases":"حالات قصوى",
      "Ordinary":"عادي","Stealing":"السرقة","Employer":"صاحب العمل","Surrendering":"الاستسلام",
      "Temptation":"الإغراء","Opportunity":"الفرصة","Confronted":"مواجه بـ","Society":"المجتمع",
      "Costly":"مكلف","Circumstances":"الظروف","Conflict":"الصراع","Desire to maintain":"الرغبة في الحفاظ على",
      "Self-interest":"المصلحة الشخصية","Boundaries":"الحدود","Resolve":"حل","Reinterpreting":"إعادة تفسير",
      "Honest mistake":"خطأ غير مقصود"
    },
    quizData: [
      {type:"tf-group", title:"1. Are the following statements true or false? Write T or F next to the letter corresponding to the statement and correct the false one(s).",
        questions:[
          {id:"1a",text:"a) Unethical behaviours are limited to one domain."},
          {id:"1b",text:"b) Unethical behaviours harm businesses only."},
          {id:"1c",text:"c) People do not cheat all the time."}
        ]},
      {type:"ordering", title:"2. Put the following ideas in the order they appear in the text:",
        items:[
          {id:"2a", text:"a) Cheaters don’t feel they are dishonest."},
          {id:"2b", text:"b) Cheaters go beyond morals when cheating."},
          {id:"2c", text:"c) Ordinary people may have the desire to cheat."}
        ]},
      {type:"text-group", title:"3. Answer the following questions according to the text:",
        questions:[
          {id:"3a",text:"a) Do the media today report all forms of cheating? Justify."},
          {id:"3b",text:"b) What dilemma do people face when confronting the opportunity to cheat?"},
          {id:"3c",text:"c) How do cheaters justify their unethical behaviour?"}
        ]},
      {type:"text-group", title:"4. WHAT or WHO do the underlined words in the text refer to?",
        questions:[
          {id:"4a",text:"a) These behaviours (§2)"},
          {id:"4b",text:"b) which (§3)"}
        ]},
      {type:"text-group", title:"5. Find in the text words or phrases that are opposite in meaning to the following:",
        questions:[
          {id:"5a",text:"a) more (§1) ≠"},
          {id:"5b",text:"b) cheap (§2) ≠"},
          {id:"5c",text:"c) abandon (§3) ≠"}
        ]}
    ],
    answers: {
      "1a":"False",
      "1b":"False",
      "1c":"True",
      order:{"2c":1,"2b":2,"2a":3},
      "3a":["no","extreme cases","less attention","ordinary"],
      "3b":["conflict","positive self-image","self-interest","crossing ethical boundaries"],
      "3c":["cheat a little","reinterpreting","honest mistake"],
      "4a":["stealing","employer","cheating on exams"],
      "4b":["point"],
      "5a":["less"],
      "5b":["costly"],
      "5c":["maintain"]
    }
  }
};

const ALL_WRITING_TOPICS = {
  "WE1_LIT": {
    id: "WE1_LIT",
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
    title: "Writing Expression",
    topic: "Write an expository article explaining the causes of the collapse of ancient civilizations. The following notes may help you:",
    bullets: [
      "conflicts within ruling families for leadership",
      "civil wars / external invasion",
      "Regression in economic and scientific development",
      "natural disasters: drought, floods..."
    ]
  },
   "WE5_PLA": {
    id: "WE5_PLA",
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
  "WE4_ISL": {
    id: "WE4_ISL",
    title: "Writing Expression",
    topic: "The growth of Islam in the past sparked a golden age of scientific discovery. Using the following notes, write a composition of about 80 to 100 words on the great achievements made by the Islamic civilization in different fields.",
    bullets: [
      "Developed architecture (mosques, castles, houses...)",
      "Spread literature and arts (music, books, poetry...)",
      "Made many discoveries/ inventions (medicine, astronomy, chemistry)"
    ]
  },
       "WE11_NEP": {
    id: "WE11_NEP",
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
    title: "Human trafficking",
    topic: "In your neighborhood, a child was kidnapped by traffickers who removed his / her organs to sell them at high prices inside and outside the country. You were deeply affected and you decided to react. Write an article of about 80 to 120 words for the local newspaper to denounce such a dirty business and suggest measures to eradicate it. Make the use of the following notes:",
    bullets: [
      "Kidnapping / children / crime",
      "Society / shocked / condemn",
      "Doctors / respect medical ethics’ code",
      "Authorities / punish wrongdoers"
    ]
  },
  "WE17_BUS": {
    id: "WE17_BUS",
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
    title: "Your opinion about ads",
    topic: "Some people argue that advertising is beneficial for consumers while others say the opposite. Write an article telling your opinion",
    bullets: []
  },
  "WE28_CRF": {
    id: "WE28_CRF",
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

// ========== STATE ==========
let currentTest = null;
let currentWriting = null;
let currentStep = 0;
let userAnswers = {};
let studentUsername = "";
let currentGroup = "";
let currentEssay = null;
window.essayQueue = [];

// ========== DOM ==========
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const writingScreen = document.getElementById("writing-screen");
const resultScreen = document.getElementById("result-screen");
const teacherPanelScreen = document.getElementById("teacher-panel-screen");
const textOverlay = document.getElementById("text-overlay");
const startBtn = document.getElementById("start-btn");
const usernameInput = document.getElementById("telegram-user");
const closeTextBtn = document.getElementById("close-text-btn");
const textBtn = document.getElementById("text-btn");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const restartBtn = document.getElementById("restart-btn");
const dictOverlay = document.getElementById("dict-modal-overlay");
const dictCloseBtn = document.getElementById("dict-close-btn");
const dictModalText = document.getElementById("dict-modal-text");
const questionContent = document.getElementById("question-content");
const progressMap = document.getElementById("progress-map");
const navFooter = document.getElementById("nav-footer");
const statusMessage = document.getElementById("status-message");
const appContainer = document.querySelector('.app-container');
const pdfBtn = document.getElementById("pdf-btn");
const startTitle = document.getElementById("start-title");
const startSubtitle = document.getElementById("start-subtitle");
const usernameLabel = document.getElementById("username-label");
const writingArea = document.getElementById('writing-area');
const wordCountSpan = document.getElementById('word-count');

// ========== INIT ==========
function init() {
  function checkReady() {
    startBtn.disabled = !usernameInput.value.trim();
  }
  usernameInput.addEventListener("input", checkReady);

  startBtn.addEventListener("click", handleStart);
  closeTextBtn.addEventListener("click", closeTextOverlay);
  textBtn.addEventListener("click", openTextOverlay);
  nextBtn.addEventListener("click", nextQuestion);
  prevBtn.addEventListener("click", prevQuestion);
  
  restartBtn.addEventListener("click", () => {
    resultScreen.classList.remove("active");
    quizScreen.classList.remove("active");
    writingScreen.classList.remove("active");
    teacherPanelScreen.classList.remove("active");
    navFooter.style.display = "none";
    startScreen.classList.add("active");
    usernameInput.value = "";
    startBtn.disabled = true;
    statusMessage.style.display = "none";
    startTitle.textContent = "Reading Comprehension";
    startSubtitle.textContent = "Enter your Telegram username to start the assigned test";
    usernameLabel.textContent = "Telegram Username";
    usernameInput.type = "text";
    usernameInput.placeholder = "@username";
    startBtn.onclick = handleStart;
    if(pdfBtn) pdfBtn.style.display = "block";
  });
  
  dictCloseBtn.addEventListener("click", () => dictOverlay.classList.remove("active"));
  dictOverlay.addEventListener("click", e => {
    if (e.target === dictOverlay) dictOverlay.classList.remove("active");
  });
  
  if(pdfBtn) pdfBtn.addEventListener("click", generatePDF);
    
  // Word Count Listener
  if(writingArea) {
    writingArea.addEventListener('input', () => {
      let words = writingArea.value.trim().split(/\s+/);
      if (writingArea.value.trim() === '') words = [];
      wordCountSpan.textContent = `${words.length} / 120 words`;
      if (words.length > 120) {
        wordCountSpan.style.color = 'red';
        nextBtn.disabled = true;
      } else {
        wordCountSpan.style.color = '#999';
        nextBtn.disabled = false;
      }
    });
  }
}

async function handleStart() {
  studentUsername = usernameInput.value.trim();
  if (!studentUsername.startsWith("@")) studentUsername = "@" + studentUsername;

  // Teacher Login Check
  if (studentUsername.toLowerCase() === "@duatm") {
    startTitle.textContent = "Welcome Teacher";
    startSubtitle.textContent = "Enter your password to access the correction panel";
    usernameLabel.textContent = "Password";
    usernameInput.type = "password";
    usernameInput.value = "";
    startBtn.disabled = true;
    statusMessage.style.display = "none";
    
    startBtn.onclick = async () => {
      const password = usernameInput.value;
      try {
        const res = await fetch('/api/teacher-login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password })
        });
        const data = await res.json();
        if (data.success) {
          startScreen.classList.remove("active");
          teacherPanelScreen.classList.add("active");
        } else {
          statusMessage.style.display = "block";
          statusMessage.textContent = "Incorrect password.";
        }
      } catch (err) {
        statusMessage.style.display = "block";
        statusMessage.textContent = "Network error.";
      }
    };
    return;
  }

  // Student Flow
  startBtn.disabled = true;
  startBtn.textContent = "Checking...";
  statusMessage.style.display = "none";

  try {
    const res = await fetch(`/api/get-assigned-test?username=${encodeURIComponent(studentUsername)}`);
    const data = await res.json();

    if (!data.valid) {
      statusMessage.style.display = "block";
      statusMessage.textContent = data.message || "Username not found.";
      startBtn.disabled = false;
      startBtn.textContent = "Continue";
      return;
    }

    if (data.type === 'already_submitted') {
      statusMessage.style.display = "block";
      statusMessage.textContent = data.message;
      startBtn.disabled = false;
      startBtn.textContent = "Continue";
      return;
    }

    if (!data.active && data.active !== undefined && !data.type) {
      statusMessage.style.display = "block";
      statusMessage.textContent = data.message || "There is no active test at the moment.";
      startBtn.disabled = false;
      startBtn.textContent = "Continue";
      return;
    }

    if (data.type === 'writing') {
      currentWriting = ALL_WRITING_TOPICS[data.topicId];
      currentGroup = data.group;
      if (!currentWriting) {
        statusMessage.style.display = "block";
        statusMessage.textContent = "Writing topic not found.";
        startBtn.disabled = false;
        startBtn.textContent = "Continue";
        return;
      }
      startBtn.disabled = false;
      startBtn.textContent = "Continue";
      startScreen.classList.remove("active");
      openWritingOverlay();
    } else {
      currentTest = ALL_TESTS[data.testId];
      if (!currentTest) {
        statusMessage.style.display = "block";
        statusMessage.textContent = "Test data not found.";
        startBtn.disabled = false;
        startBtn.textContent = "Continue";
        return;
      }
      startBtn.disabled = false;
      startBtn.textContent = "Continue";
      currentStep = 0;
      userAnswers = {};
      startScreen.classList.remove("active");
      openTextOverlay();
    }
  } catch (err) {
    statusMessage.style.display = "block";
    statusMessage.textContent = "Network error.";
    startBtn.disabled = false;
    startBtn.textContent = "Continue";
  }
}

function openTextOverlay() {
  if (currentWriting) return openWritingOverlay();
  if (!currentTest) return;
  document.getElementById("overlay-title").textContent = currentTest.title;
  const paragraphs = currentTest.text.split(/\n\s*\n/).filter(p => p.trim());
  let html = paragraphs.map(p => `<p>${highlightWords(p.trim(), currentTest.dictionary)}</p>`).join("");
  document.getElementById("overlay-text").innerHTML = html;
  textOverlay.classList.add("active");
  document.querySelectorAll(".dict-word").forEach(el => {
    el.onclick = () => openDictionary(el.dataset.word);
  });
}

function openWritingOverlay() {
  if (!currentWriting) return;
  document.getElementById("overlay-title").textContent = currentWriting.title;
  let html = `<p>${currentWriting.topic}</p><ul style="margin-top:20px; padding-left:20px;">`;
  currentWriting.bullets.forEach(b => html += `<li style="margin-bottom:8px;">${b}</li>`);
  html += `</ul>`;
  document.getElementById("overlay-text").innerHTML = html;
  textOverlay.classList.add("active");
}

function highlightWords(text, dict) {
  const terms = Object.keys(dict).sort((a, b) => b.length - a.length);
  let result = text;
  terms.forEach(term => {
    const regex = new RegExp(`\\b(${escapeRegExp(term)})\\b`, "gi");
    result = result.replace(regex, `<span class="dict-word" data-word="$1">$1</span>`);
  });
  return result;
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function closeTextOverlay() {
  textOverlay.classList.remove("active");
  if (currentWriting) {
    writingScreen.classList.add("active");
    navFooter.style.display = "flex";
    nextBtn.textContent = "Submit Essay";
    prevBtn.style.visibility = "hidden";
  } else {
    quizScreen.classList.add("active");
    navFooter.style.display = "flex";
    buildProgress();
    renderQuestion();
  }
}

function buildProgress() {
  progressMap.innerHTML = "";
  if (currentTest && currentTest.quizData) {
    currentTest.quizData.forEach((_, i) => {
      const dot = document.createElement("div");
      dot.className = "progress-dot" + (i === currentStep ? " active" : "");
      progressMap.appendChild(dot);
    });
  }
}

function renderQuestion() {
  if (!currentTest) return;
  const step = currentTest.quizData[currentStep];
  let html = `<div class="question-title">${step.title}</div>`;

  if (step.type === "mcq-group") {
    step.questions.forEach(q => {
      html += `<div class="sub-question"><p>${q.text}</p><div class="options-grid">`;
      q.options.forEach(opt => {
        const sel = userAnswers[q.id] === opt ? "selected" : "";
        html += `<button class="option-btn ${sel}" data-qid="${q.id}" data-value="${opt}">${opt}</button>`;
      });
      html += `</div></div>`;
    });
  }
  else if (step.type === "mcq-single") {
    html += `<div class="options-grid">`;
    step.options.forEach(opt => {
      const sel = userAnswers["single" + currentStep] === opt ? "selected" : "";
      html += `<button class="option-btn ${sel}" data-qid="single${currentStep}" data-value="${opt}">${opt}</button>`;
    });
    html += `</div>`;
  }
  else if (step.type === "tf-group") {
    step.questions.forEach(q => {
      html += `<div class="sub-question"><p>${q.text}</p><div class="options-row">`;
      ["True", "False"].forEach(val => {
        const sel = userAnswers[q.id] === val ? "selected" : "";
        html += `<button class="option-btn ${sel}" data-qid="${q.id}" data-value="${val}">${val}</button>`;
      });
      html += `</div></div>`;
    });
  }
  else if (step.type === "ordering") {
    step.items.forEach(item => {
      const val = userAnswers[item.id] || "–";
      html += `<div class="sub-question" style="display:flex;align-items:center;gap:12px">
        <button class="option-btn" style="width:42px;height:42px;padding:0;text-align:center" data-qid="${item.id}">${val}</button>
        <span>${item.text}</span>
      </div>`;
    });
  }
  else if (step.type === "text-group") {
    step.questions.forEach(q => {
      const val = userAnswers[q.id] || "";
      html += `<div class="sub-question"><p>${q.text}</p>
        <textarea data-qid="${q.id}" rows="3" placeholder="Type your answer here...">${val}</textarea>
      </div>`;
    });
  }

  questionContent.innerHTML = html;
  questionContent.style.animation = 'none';
  questionContent.offsetHeight;
  questionContent.style.animation = 'slideIn 0.5s ease forwards';
  attachListeners();
  updateNav();
}

function attachListeners() {
  document.querySelectorAll(".option-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const qid = e.target.dataset.qid;
      const value = e.target.dataset.value;

      if (value) {
        userAnswers[qid] = value;
        e.target.parentNode.querySelectorAll(".option-btn").forEach(s => s.classList.remove("selected"));
        e.target.classList.add("selected");
      } else {
        let cur = parseInt(userAnswers[qid]) || 0;
        cur = cur % 3 + 1;
        userAnswers[qid] = cur;
        e.target.textContent = cur;
      }
    });
  });

  document.querySelectorAll("textarea").forEach(ta => {
    ta.addEventListener("input", e => {
      userAnswers[e.target.dataset.qid] = e.target.value;
    });
  });
}

function updateNav() {
  if (!currentTest) return;
  prevBtn.style.visibility = currentStep === 0 ? "hidden" : "visible";
  nextBtn.textContent = currentStep === currentTest.quizData.length - 1 ? "Finish Test" : "Next";
  buildProgress();
}

function nextQuestion() {
  if (currentWriting) {
    submitEssay();
    return;
  }
  if (currentStep < currentTest.quizData.length - 1) {
    currentStep++;
    renderQuestion();
  } else {
    finishTest();
  }
}

function prevQuestion() {
  if (currentStep > 0) {
    currentStep--;
    renderQuestion();
  }
}

function openDictionary(focusWord = null) {
  if (!currentTest) return;
  let html = "";
  Object.entries(currentTest.dictionary).forEach(([word, def]) => {
    const isFocus = focusWord && word.toLowerCase() === focusWord.toLowerCase();
    html += `<p class="${isFocus ? "highlight-word" : ""}"><strong>${word}:</strong> ${def}</p>`;
  });
  dictModalText.innerHTML = html;
  dictOverlay.classList.add("active");
  if (focusWord) {
    setTimeout(() => {
      const el = dictModalText.querySelector(".highlight-word");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  }
}

function normalizeText(text) {
    if (!text) return "";
    return text.toLowerCase()
        .replace(/[.,/#!$%^&*;:{}=\-_`~()@?\[\]]/g, "")
        .replace(/\s{2,}/g, " ")
        .trim();
}

function containsKeywords(userText, keywords) {
    const normalizedUser = normalizeText(userText);
    let matches = 0;
    for (const kw of keywords) {
        if (normalizedUser.includes(normalizeText(kw))) {
            matches++;
        }
    }
    return matches >= Math.ceil(keywords.length / 2);
}

function calculateScore() {
    let totalScore = 0;
    let bubbles = [];
    let breakdownHTML = '';
    
    currentTest.quizData.forEach((q, index) => {
        let correctCount = 0;
        let totalItems = 0;
        
        if (q.type === 'mcq-single') {
            totalItems = 1;
            const userAns = userAnswers["single" + index];
            const correctAns = currentTest.answers[q.id];
            if (userAns === correctAns) { totalScore++; correctCount++; bubbles.push(true); } else { bubbles.push(false); }
        } else if (q.type === 'tf-group' || q.type === 'para-match' || q.type === 'mcq-group') {
            if (q.questions) {
                q.questions.forEach(item => {
                    totalItems++;
                    const userAns = userAnswers[item.id];
                    const correctAns = currentTest.answers[item.id];
                    if (userAns === correctAns) { totalScore++; correctCount++; bubbles.push(true); } else { bubbles.push(false); }
                });
            }
        } else if (q.type === 'text-group') {
            if (q.questions) {
                q.questions.forEach(item => {
                    totalItems++;
                    const userAns = userAnswers[item.id] || "";
                    const correctAns = currentTest.answers[item.id] || [];
                    if (containsKeywords(userAns, correctAns)) { totalScore++; correctCount++; bubbles.push(true); } else { bubbles.push(false); }
                });
            }
        } else if (q.type === 'ordering') {
            if (q.items) {
                q.items.forEach(item => {
                    totalItems++;
                    const userAns = userAnswers[item.id];
                    const correctAns = currentTest.answers.order ? currentTest.answers.order[item.id] : null;
                    if (parseInt(userAns) === correctAns) { totalScore++; correctCount++; bubbles.push(true); } else { bubbles.push(false); }
                });
            }
        }
        
        breakdownHTML += `<div class="breakdown-row"><span class="breakdown-label">Q${q.id}: ${q.title.substring(0, 20)}...</span><span class="breakdown-score">${correctCount}/${totalItems}</span></div>`;
    });

    return { totalScore, bubbles, breakdownHTML };
}

function finishTest() {
    quizScreen.classList.remove("active");
    navFooter.style.display = "none";
    resultScreen.classList.add("active");
    
    const { totalScore, bubbles, breakdownHTML } = calculateScore();
    
    const percentageScore = bubbles.length > 0 ? ((totalScore / bubbles.length) * 100).toFixed(2) : "0.00";
    document.getElementById("final-score").textContent = `${percentageScore}/100`;
    document.getElementById("score-breakdown").innerHTML = breakdownHTML;

    if(totalScore >= bubbles.length * 0.7) {
        document.getElementById("result-message").textContent = 'Excellent work! You have a solid understanding of the text.';
    } else if(totalScore >= bubbles.length * 0.5) {
        document.getElementById("result-message").textContent = 'Good effort! Keep practicing your reading skills.';
    } else {
        document.getElementById("result-message").textContent = 'Needs improvement. Review the text and try again!';
    }

    setTimeout(() => {
        createBubbles(bubbles);
    }, 300);

    sendToTelegram(percentageScore);
}

function createBubbles(bubblesArray) {
    const bubbleContainer = document.createElement('div');
    bubbleContainer.className = 'bubble-container';
    
    bubblesArray.forEach(isCorrect => {
        const bubble = document.createElement('div');
        bubble.className = `floating-bubble ${isCorrect ? 'correct' : 'wrong'}`;
        bubble.style.marginLeft = `${Math.random() * 20 - 10}px`;
        bubbleContainer.appendChild(bubble);
    });

    appContainer.appendChild(bubbleContainer);
    setTimeout(() => { bubbleContainer.remove(); }, 2000);
}

async function sendToTelegram(percentageScore) {
    const telegramStatus = document.getElementById("telegram-status");
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB');
    const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });

    try {
        const response = await fetch('/api/send-quiz-result', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                quizName: currentTest.title,
                username: studentUsername,
                score: percentageScore,
                date: dateStr,
                time: timeStr
            })
        });
        const data = await response.json();
        if (data.success) {
            telegramStatus.textContent = '✅ Score sent to your teacher successfully!';
            telegramStatus.style.color = 'green';
        } else {
            telegramStatus.textContent = '⚠️ Error sending score. Please inform your teacher.';
            telegramStatus.style.color = 'red';
        }
    } catch (error) {
        telegramStatus.textContent = '⚠️ Network error. Could not send score.';
        telegramStatus.style.color = 'red';
    }
}

function generatePDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    doc.setFontSize(16);
    doc.text(`Test Review: ${currentTest.title}`, 105, 20, null, null, 'center');
    doc.setFontSize(12);
    doc.text(`Student: ${studentUsername}`, 14, 30);
    doc.text(`Score: ${document.getElementById('final-score').textContent} / 100`, 14, 40);
    
    let y = 50;
    const lineH = 7;
    
    const addQ = (qText, studentAns, correctAns) => {
        if(y > 270) { doc.addPage(); y = 20; }
        doc.setFont(undefined, 'bold');
        const qLines = doc.splitTextToSize(qText, 180);
        doc.text(qLines, 14, y); y += (qLines.length * lineH);
        
        doc.setFont(undefined, 'normal');
        const sLines = doc.splitTextToSize(`Your Answer: ${studentAns || 'N/A'}`, 180);
        doc.text(sLines, 20, y); y += (sLines.length * lineH);
        
        doc.setTextColor(0, 100, 0);
        const cLines = doc.splitTextToSize(`Correct Answer: ${correctAns}`, 180);
        doc.text(cLines, 20, y); y += (cLines.length * lineH);
        doc.setTextColor(0, 0, 0);
        y += 4;
    };

    currentTest.quizData.forEach((q, index) => {
        if (q.type === 'mcq-single') {
            addQ(`Q${q.id}: ${q.title}`, userAnswers["single" + index], currentTest.answers[q.id]);
        } else {
            if (q.questions) {
                q.questions.forEach(item => {
                    let correctAns = currentTest.answers[item.id];
                    if (q.type === 'text-group' && Array.isArray(correctAns)) {
                        correctAns = correctAns.join(', ');
                    }
                    addQ(`Q${item.id}: ${item.text}`, userAnswers[item.id], correctAns);
                });
            } else if (q.items) {
                q.items.forEach(item => {
                    const correctOrder = currentTest.answers.order ? currentTest.answers.order[item.id] : 'N/A';
                    addQ(`Q${item.id}: ${item.text}`, userAnswers[item.id], `Order: ${correctOrder}`);
                });
            }
        }
    });

    doc.save(`${currentTest.id}-Test-Review.pdf`);
}

async function submitEssay() {
  const content = document.getElementById('writing-area').value;
  if (!content.trim()) return alert("Please write your essay first.");

  nextBtn.disabled = true;
  nextBtn.textContent = "Submitting...";

  try {
    const res = await fetch('/api/submit-essay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: studentUsername,
        group: currentGroup,
        topicId: currentWriting.id,
        content
      })
    });
    const data = await res.json();
    if (data.success) {
      writingScreen.classList.remove("active");
      navFooter.style.display = "none";
      resultScreen.classList.add("active");
      document.getElementById("final-score").textContent = "Submitted";
      document.getElementById("result-message").textContent = "Your essay has been submitted for correction.";
      document.getElementById("score-breakdown").innerHTML = "";
      document.getElementById("telegram-status").textContent = "";
      pdfBtn.style.display = "none";
    } else {
      alert("Failed to submit essay.");
      nextBtn.disabled = false;
      nextBtn.textContent = "Submit Essay";
    }
  } catch (err) {
    alert("Network error.");
    nextBtn.disabled = false;
    nextBtn.textContent = "Submit Essay";
  }
}

// ==========================================
// TEACHER CORRECTION PANEL LOGIC
// ==========================================
async function loadEssays(group) {
  currentGroup = group;
  document.getElementById('grp-sci-btn').classList.toggle('active', group === 'scientific');
  document.getElementById('grp-lit-btn').classList.toggle('active', group === 'literature');
  
  try {
    const res = await fetch(`/api/get-essays-for-correction?group=${group}`);
    const data = await res.json();
    window.essayQueue = data.essays;
    document.getElementById('essay-count').textContent = window.essayQueue.length;
    
    if (window.essayQueue.length > 0) {
      renderNextEssay();
    } else {
      document.getElementById('essay-content').innerHTML = "No essays left for this group.";
      document.getElementById('teacher-notes').value = "";
      document.getElementById('grade-input').value = "";
    }
  } catch (err) {
    console.error(err);
  }
}

function renderNextEssay() {
  if (window.essayQueue.length === 0) {
    document.getElementById('essay-content').innerHTML = "All essays corrected!";
    return;
  }
  
  const randomIdx = Math.floor(Math.random() * window.essayQueue.length);
  currentEssay = window.essayQueue[randomIdx];
  
  document.getElementById('essay-content').innerHTML = `<strong>Student: ${currentEssay.username}</strong><br><br>${currentEssay.content}`;
  document.getElementById('teacher-notes').value = "";
  document.getElementById('grade-input').value = "";
}

function applyAnnotation(color, isHighlight = false) {
  const selection = window.getSelection();
  if (!selection.rangeCount || selection.isCollapsed) return alert("Please select text in the essay first.");
  
  const range = selection.getRangeAt(0);
  const span = document.createElement('span');
  
  if (isHighlight) {
    span.style.backgroundColor = color;
  } else {
    span.style.color = color;
  }
  
  try {
    range.surroundContents(span);
  } catch (e) {
    span.appendChild(range.extractContents());
    range.insertNode(span);
  }
  selection.removeAllRanges();
}

function clearAnnotation() {
  const selection = window.getSelection();
  if (!selection.rangeCount || selection.isCollapsed) return;
  document.execCommand('removeFormat');
}

async function submitGrade() {
  if (!currentEssay) return;
  
  const grade = document.getElementById('grade-input').value;
  const notes = document.getElementById('teacher-notes').value;
  const correctedContent = document.getElementById('essay-content').innerHTML;
  
  if (!grade || isNaN(grade) || grade < 0 || grade > 5) {
    return alert("Please enter a valid grade between 0 and 5.");
  }

  try {
    const res = await fetch('/api/submit-essay-grade', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        essayId: currentEssay.id,
        group: currentGroup,
        grade: parseInt(grade),
        notes,
        correctedContent
      })
    });
    const data = await res.json();
    
    if (data.success) {
      window.essayQueue = window.essayQueue.filter(e => e.id !== currentEssay.id);
      document.getElementById('essay-count').textContent = window.essayQueue.length;
      
if (window.essayQueue.length > 0) {
  renderNextEssay();
} else {
  document.getElementById('essay-content').innerHTML = "All essays corrected for this group!";
  document.getElementById('teacher-notes').value = "";
  document.getElementById('grade-input').value = "";

  // ===== Automatic message to the Telegram group =====
  fetch('/api/notify-group-grades', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ group: currentGroup })
  }).catch(err => console.error('Failed to notify group:', err));
  // ===== End =====
}
    } else {
      alert("Failed to submit grade.");
    }
  } catch (err) {
    alert("Network error.");
  }
}

init();
