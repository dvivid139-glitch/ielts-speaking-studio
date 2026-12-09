/**
 * IELTS Speaking Part 2 & Part 3 Complete Cue Card Dataset
 * Extracted faithfully from the uploaded 20-topic IELTS Speaking PDF.
 */
const IELTS_TOPICS = [
  {
    id: 1,
    category: "Experiences & Events",
    categorySlug: "experiences",
    part2Prompt: "Describe a time you changed your mind about an important decision.",
    bullets: [
      "What the decision was",
      "Why you made it initially",
      "What changed your mind",
      "How you felt afterwards"
    ],
    followUpQuestions: [
      "Why do people sometimes change their minds about important decisions?",
      "Do you think it is a sign of weakness to change one's opinion?",
      "What factors influence people's decision-making?",
      "Do young people make decisions differently from older people?",
      "Is it better to make decisions independently or seek advice from others?",
      "How can people avoid making wrong decisions?",
      "Do you think people will make better decisions in the future because of technology?"
    ]
  },
  {
    id: 2,
    category: "Media & Society",
    categorySlug: "media",
    part2Prompt: "Describe a piece of local news that people are interested in.",
    bullets: [
      "What the news was",
      "Where you heard it",
      "Why people are interested",
      "How you feel about it"
    ],
    followUpQuestions: [
      "What types of local news are people most interested in?",
      "Do people prefer reading local news or international news?",
      "How has social media changed the way people receive news?",
      "Why it is important for people to stay informed about their local area?",
      "Do you think traditional newspapers will disappear in the future?",
      "How can people distinguish between real news and fake news?",
      "Should children be encouraged to follow current affairs?"
    ]
  },
  {
    id: 3,
    category: "Places & Environment",
    categorySlug: "places",
    part2Prompt: "Describe a natural place in your city that you enjoy visiting.",
    bullets: [
      "Where it is",
      "What it looks like",
      "What you do there",
      "Why you like visiting it"
    ],
    followUpQuestions: [
      "Why do people enjoy visiting natural places?",
      "Are parks and gardens important in urban areas?",
      "How can cities create more green spaces?",
      "Do you think people spend enough time in nature nowadays?",
      "What are the main causes of environmental pollution in cities?",
      "Should governments spend more money protecting natural places?",
      "How can parents encourage children to enjoy outdoor activities?"
    ]
  },
  {
    id: 4,
    category: "People & Relationships",
    categorySlug: "people",
    part2Prompt: "Describe a person who did something difficult and succeeded.",
    bullets: [
      "Who the person is",
      "What they did",
      "Why it was difficult",
      "How you felt about their success"
    ],
    followUpQuestions: [
      "What qualities help people succeed in difficult situations?",
      "Is hard work more important than talent?",
      "Why do some people give up when they face challenges?",
      "Do successful people always need support from others?",
      "How can parents teach children to overcome difficulties?",
      "Do you think failure is necessary for success?",
      "Has the meaning of success changed compared with the past?"
    ]
  },
  {
    id: 5,
    category: "People & Relationships",
    categorySlug: "people",
    part2Prompt: "Describe a happy person you know.",
    bullets: [
      "Who the person is",
      "How you know them",
      "Why they are always happy",
      "What you learn from them"
    ],
    followUpQuestions: [
      "What makes people genuinely happy?",
      "Do you think money can bring happiness?",
      "Are people happier now than they were in the past?",
      "Why do some people remain positive even during difficult times?",
      "How does social media affect people's happiness?",
      "Is happiness more important than professional success?",
      "What can governments do to improve people's quality of life?"
    ]
  },
  {
    id: 6,
    category: "People & Relationships",
    categorySlug: "people",
    part2Prompt: "Describe a time when you helped someone.",
    bullets: [
      "Who you helped",
      "What problem they had",
      "How you helped them",
      "How you felt afterwards"
    ],
    followUpQuestions: [
      "Why is it important to help other people?",
      "Do you think people are less willing to help strangers nowadays?",
      "Should children be taught to help others from an early age?",
      "What types of voluntary work are popular in your country?",
      "Is it better to help people financially or emotionally?",
      "Why do some people hesitate to ask others for help?",
      "Should companies encourage employees to participate in social activities?"
    ]
  },
  {
    id: 7,
    category: "Places & Environment",
    categorySlug: "places",
    part2Prompt: "Describe a noisy place you have visited.",
    bullets: [
      "Where it was",
      "When you went there",
      "Why it was noisy",
      "How you felt about the place"
    ],
    followUpQuestions: [
      "What are the main causes of noise pollution in cities?",
      "Why do some people enjoy visiting crowded and noisy places?",
      "How does noise affect people's health and concentration?",
      "Do you think cities are becoming noisier than before?",
      "What can governments do to reduce noise pollution?",
      "Should there be strict rules about noise in residential areas?",
      "Do you think people will prefer quieter lifestyles in the future?"
    ]
  },
  {
    id: 8,
    category: "People & Relationships",
    categorySlug: "people",
    part2Prompt: "Describe a person you met only once but would like to know more about.",
    bullets: [
      "Who the person was",
      "Where you met",
      "What you discussed",
      "Why you want to meet them again"
    ],
    followUpQuestions: [
      "Why do some people make a strong impression on us?",
      "Is it easy to make new friends nowadays?",
      "Do people prefer having a large social circle or a few close friends?",
      "How has technology changed the way people build relationships?",
      "Is face-to-face communication better than online communication?",
      "Why is networking important in professional life?",
      "Do you think friendships formed online can be as strong as traditional friendships?"
    ]
  },
  {
    id: 9,
    category: "People & Relationships",
    categorySlug: "people",
    part2Prompt: "Describe an enjoyable evening you spent with friends.",
    bullets: [
      "When it happened",
      "Where you went",
      "What you did",
      "Why you enjoyed it"
    ],
    followUpQuestions: [
      "Why is it important to spend time with friends?",
      "How do young people usually spend their free time?",
      "Do people spend less time with friends than they did in the past?",
      "Is it better to spend leisure time indoors or outdoors?",
      "How has technology changed people's social lives?",
      "Do you think people should maintain friendships after getting married?",
      "Why do some people prefer spending time alone rather than with friends?"
    ]
  },
  {
    id: 10,
    category: "Experiences & Events",
    categorySlug: "experiences",
    part2Prompt: "Describe a time when you received good service in a shop.",
    bullets: [
      "Where the shop was",
      "When you visited it",
      "What service you received",
      "Why you were satisfied"
    ],
    followUpQuestions: [
      "What makes customer service excellent?",
      "Why is customer service important for businesses?",
      "Do people prefer shopping online or visiting physical stores?",
      "How can businesses attract and retain customers?",
      "Do you think customers are more demanding nowadays?",
      "Should employees receive special training in customer service?",
      "Will online shopping completely replace traditional shops in the future?"
    ]
  },
  {
    id: 11,
    category: "Experiences & Events",
    categorySlug: "experiences",
    part2Prompt: "Describe a time when you used an AI tool to complete a task.",
    bullets: [
      "What the task was",
      "Which AI tool you used",
      "How it helped you",
      "Whether you would use it again"
    ],
    followUpQuestions: [
      "How has artificial intelligence changed people's daily lives?",
      "What types of tasks can AI perform better than humans?",
      "Do you think students should be allowed to use AI for their studies?",
      "What are the possible disadvantages of depending too much on AI?",
      "Can artificial intelligence replace teachers in the future?",
      "How can people ensure that AI-generated information is reliable?",
      "Do you think AI will create more job opportunities or reduce employment?"
    ]
  },
  {
    id: 12,
    category: "Places & Environment",
    categorySlug: "places",
    part2Prompt: "Describe a big change that has happened in your hometown.",
    bullets: [
      "What the change was",
      "When it happened",
      "How people reacted",
      "Whether it was a positive change"
    ],
    followUpQuestions: [
      "What are the major changes that cities have experienced in recent years?",
      "Why do people move from villages to cities?",
      "Do you think urban development always improves people's quality of life?",
      "What problems can rapid urbanisation create?",
      "Should governments focus more on developing rural areas?",
      "How have modern facilities changed people's lifestyles?",
      "What changes do you expect to see in cities over the next 20 years?"
    ]
  },
  {
    id: 13,
    category: "Experiences & Events",
    categorySlug: "experiences",
    part2Prompt: "Describe a time when you had to use a foreign language to solve a problem.",
    bullets: [
      "Where you were",
      "What the problem was",
      "Which language you used",
      "How you solved it"
    ],
    followUpQuestions: [
      "Why is learning a foreign language important nowadays?",
      "At what age should children start learning foreign languages?",
      "Is it easier to learn a foreign language as a child or as an adult?",
      "How can people improve their foreign language communication skills?",
      "Do you think English is becoming more important in the workplace?",
      "Can technology replace the need to learn foreign languages?",
      "Should schools teach more than one foreign language?"
    ]
  },
  {
    id: 14,
    category: "Experiences & Events",
    categorySlug: "experiences",
    part2Prompt: "Describe a group project or team task that went well.",
    bullets: [
      "What the task was",
      "Who was involved",
      "What your responsibility was",
      "Why it was successful"
    ],
    followUpQuestions: [
      "What are the advantages of working in a team?",
      "Do you think teamwork is more effective than working independently?",
      "What qualities make someone a good team leader?",
      "Why do disagreements occur between team members?",
      "How can people deal with conflicts during group projects?",
      "Should schools give students more group assignments?",
      "Is teamwork equally important in every profession?"
    ]
  },
  {
    id: 15,
    category: "Experiences & Events",
    categorySlug: "experiences",
    part2Prompt: "Describe a time when you experienced very bad weather.",
    bullets: [
      "When and where it happened",
      "What the weather was like",
      "What you were doing",
      "How it affected you"
    ],
    followUpQuestions: [
      "How does extreme weather affect people's daily routines?",
      "Which weather conditions are most common in your country?",
      "Do you think climate change is responsible for extreme weather?",
      "How can people prepare themselves for natural disasters?",
      "Should governments invest more in disaster management?",
      "Why do some people enjoy living in places with extreme weather?",
      "Do you think weather forecasting technology has improved people's safety?"
    ]
  },
  {
    id: 16,
    category: "Media & Society",
    categorySlug: "media",
    part2Prompt: "Describe an advertisement you remember well.",
    bullets: [
      "What it advertised",
      "Where you saw it",
      "What attracted your attention",
      "Why you remember it"
    ],
    followUpQuestions: [
      "Why do some advertisements attract people's attention?",
      "Do advertisements influence people's purchasing decisions?",
      "Are online advertisements more effective than television advertisements?",
      "Should advertisements targeting children be restricted?",
      "Why do companies spend large amounts of money on advertising?",
      "Do you think celebrity endorsements make advertisements more convincing?",
      "Will traditional advertising disappear completely in the future?"
    ]
  },
  {
    id: 17,
    category: "Experiences & Events",
    categorySlug: "experiences",
    part2Prompt: "Describe a sports event you watched live.",
    bullets: [
      "What the event was",
      "Where you watched it",
      "Who participated",
      "How you felt about it"
    ],
    followUpQuestions: [
      "Why are sporting events popular among people?",
      "Do you think children should be encouraged to participate in sports?",
      "What are the benefits of watching sports live rather than on television?",
      "Why do some countries invest heavily in professional sports?",
      "Should professional athletes earn more money than ordinary workers?",
      "How can sports bring people from different cultures together?",
      "Do you think traditional sports are becoming less popular among young people?"
    ]
  },
  {
    id: 18,
    category: "Experiences & Events",
    categorySlug: "experiences",
    part2Prompt: "Describe something you repaired instead of replacing.",
    bullets: [
      "What the object was",
      "What was wrong with it",
      "How you repaired it",
      "How you felt afterwards"
    ],
    followUpQuestions: [
      "Why do some people prefer repairing things instead of buying new ones?",
      "Do people nowadays replace things more frequently than in the past?",
      "Should schools teach students basic repair skills?",
      "How does repairing household items help the environment?",
      "Why do some electronic products become difficult to repair?",
      "Do you think manufacturers should make products that last longer?",
      "Will people become more interested in recycling and repairing things in the future?"
    ]
  },
  {
    id: 19,
    category: "Experiences & Events",
    categorySlug: "experiences",
    part2Prompt: "Describe a time when you borrowed something instead of buying it.",
    bullets: [
      "What you borrowed",
      "Who you borrowed it from",
      "Why you needed it",
      "Whether you returned it on time"
    ],
    followUpQuestions: [
      "Why do people borrow things from others?",
      "Is borrowing money different from borrowing physical objects?",
      "What are the advantages of sharing things with others?",
      "Why do some people feel uncomfortable borrowing things?",
      "Should people always return borrowed items in perfect condition?",
      "Do you think sharing platforms will become more popular in the future?",
      "Is it better to borrow expensive items or purchase them?"
    ]
  },
  {
    id: 20,
    category: "People & Relationships",
    categorySlug: "people",
    part2Prompt: "Describe the story behind your name.",
    bullets: [
      "What your name is",
      "Who chose it",
      "Whether it has a special meaning",
      "How you feel about your name"
    ],
    followUpQuestions: [
      "Why do parents spend so much time choosing names for their children?",
      "Do names influence a person's identity or personality?",
      "Are traditional names still popular in your country?",
      "Why do some people change their names?",
      "Do you think modern parents prefer unique names over traditional ones?",
      "How important is the meaning of a name in different cultures?",
      "Do you think naming trends will change significantly in the future?"
    ]
  }
];
