/* =========================================================
   AI twin knowledge base.
   Every answer here is written ONLY from materials/ (CV, bio, photos)
   plus facts Chenyi confirmed directly. No phone number, no address.
   To change what the twin knows, edit this file — nothing else.

   entry fields:
     id    unique key (also used by data-ask="id" buttons)
     go    section id to offer a "See …" button for (optional)
     en/zh keyword lists used for matching typed questions
     a     [English answer, Chinese answer]; "- " lines become bullets
     rel   related question ids offered after the answer
     w     optional score multiplier
   ========================================================= */
window.TWIN_KB = {
  email: 'cyi7117@outlook.com',

  /* Optional upgrade path (option C): URL of a serverless proxy that holds
     the API key. Leave empty to stay 100% static / knowledge-base only. */
  endpoint: '',

  sections: {
    top: ['Home', '首页'],
    about: ['About', '关于我'],
    experience: ['Experience', '经历'],
    projects: ['Projects', '项目'],
    life: ['Life', '生活'],
    ask: ['AI twin', 'AI 分身'],
    contact: ['Contact', '联系方式']
  },

  welcome: [
    "Hi, I'm Chenyi's AI twin. I answer in first person, in English or Chinese, using only my CV and bio. If something isn't in there, I'll tell you I don't know.",
    '你好，我是 Chenyi 的 AI 分身。我会用第一人称回答，中英文都可以，内容只来自我的简历和自我介绍。资料里没有的，我会直接说不知道。'
  ],

  unknown: [
    "I don't know that one. My answers come only from my CV and bio, and they don't cover it. You could ask about my studies, research, internships, projects, music, dance, style, travel or sport, or email the real me at cyi7117@outlook.com.",
    '这个我不知道。我的回答只来自简历和自我介绍，里面没有提到这一点。你可以问我的学业、研究、实习、项目、音乐、舞蹈、穿搭、旅行或运动，也可以直接发邮件给本人：cyi7117@outlook.com。'
  ],

  /* Canonical question text for chips, hints and "related" suggestions. */
  questions: {
    intro: ['Who is Chenyi?', 'Chenyi 是谁？'],
    research: ['What is Chenyi researching?', 'Chenyi 在研究什么？'],
    education: ['Where does she study?', '她在哪里读书？'],
    coursework: ['Which courses is she taking?', '她修了哪些课？'],
    awards: ['What awards has she won?', '她获得过哪些奖项？'],
    languages: ['Which languages does she speak?', '她会说哪些语言？'],
    communication: ['Can she explain stats to non-experts?', '她能把统计讲给外行听吗？'],
    skills: ["What's her tech stack?", '她会哪些技术工具？'],
    strength: ['What is she strongest at?', '她最擅长什么？'],
    experience: ['What internships has she done?', '她做过哪些实习？'],
    zhonghui: ['What did she do at Zhonghui?', '她在 Zhonghui 做了什么？'],
    cepri: ['How did she benchmark OCR tools?', '她是怎么评测 OCR 工具的？'],
    projects: ['What projects has she done?', '她做过哪些项目？'],
    datafest: ['What was the DataFest project?', 'DataFest 项目是什么？'],
    sddp: ['How did she cut energy costs by 16.7%?', '她如何把能源成本降低 16.7%？'],
    waste: ["What's the smart waste project?", '智慧垃圾管理项目是什么？'],
    bike: ["What did she find about Edinburgh's bike scheme?", '爱丁堡共享单车项目发现了什么？'],
    leadership: ['What does she do outside class?', '她课外参与哪些活动？'],
    consulting: ['Is she into consulting?', '她对咨询感兴趣吗？'],
    career: ['What opportunities is she looking for?', '她在寻找什么样的机会？'],
    finance: ['How does she connect maths and finance?', '她怎么把数学和金融结合？'],
    kpop: ["Who's her favourite K-pop idol?", '她最喜欢的 K-pop 爱豆是谁？'],
    music: ['What music does she listen to?', '她平时听什么音乐？'],
    dance: ['What is she dancing to right now?', '她最近在排什么舞？'],
    beauty: ['Is she into fashion and makeup?', '她喜欢时尚和美妆吗？'],
    travel: ['Does she like travelling?', '她喜欢旅行吗？'],
    sport: ['What sports does she do?', '她喜欢什么运动？'],
    hobbies: ['What does she do for fun?', '她平时喜欢做什么？'],
    contact: ['How can I reach her?', '怎么联系她？'],
    twin: ['How does this AI twin work?', '这个 AI 分身是怎么工作的？']
  },

  /* Proactive hint questions per section (floating bubble). */
  hints: {
    top: ['intro', 'research', 'kpop'],
    about: ['research', 'languages', 'awards'],
    experience: ['experience', 'cepri', 'strength'],
    projects: ['datafest', 'sddp', 'waste'],
    life: ['kpop', 'music', 'sport', 'travel'],
    ask: [],
    contact: ['contact', 'career']
  },

  starters: ['intro', 'research', 'experience', 'kpop'],

  entries: [
    {
      id: 'greet',
      en: ['hi', 'hello', 'hey', 'hiya', 'good morning', 'good afternoon', 'good evening', 'yo'],
      zh: ['你好', '您好', '嗨', '哈喽', '在吗', '早上好', '晚上好'],
      a: [
        "Hi! I'm Chenyi's AI twin, so I'll answer as Chenyi, using only my CV and bio. Ask me about my studies, research, internships, projects, music, dance, style, travel, or how to get in touch.",
        '你好！我是 Chenyi 的 AI 分身，会以她的第一人称回答，内容只来自她的简历和自我介绍。可以问我的学业、研究、实习、项目、音乐、舞蹈、穿搭、旅行，或者怎么联系我。'
      ],
      rel: ['intro', 'research', 'kpop']
    },
    {
      id: 'intro', go: 'about', w: 0.85,
      en: ['who are you', 'who is chenyi', "who's chenyi", 'who is she', "who's she", 'introduce', 'introduction', 'about you', 'about her', 'about chenyi', 'yourself', 'herself', 'shirley', 'background', 'summary', 'overview'],
      zh: ['你是谁', '是谁', '介绍', '自我介绍', '关于你', '关于她', '背景', '简介'],
      a: [
        "I'm Chenyi He (also Shirley), a fourth-year mathematics student at the University of Edinburgh. I love using mathematical and statistical modelling to solve real problems in business and finance, and right now I'm diving into stochastic modelling, operational research and machine learning.\nOutside of maths: K-pop and pop music of every kind, dance, beauty and fashion, travel and sport.",
        '我是 Chenyi He（英文名 Shirley），爱丁堡大学数学专业大四学生。我喜欢用数学和统计建模解决商业和金融里的真实问题，目前在深入学习随机建模、运筹学和机器学习。\n数学之外，我喜欢 K-pop 和各种流行音乐、跳舞、美妆时尚，还有旅行和运动。'
      ],
      rel: ['research', 'experience', 'hobbies']
    },
    {
      id: 'research', go: 'about',
      en: ['research', 'researching', 'researcher', 'working on', 'focus', 'focusing', 'asset pricing', 'high-dimensional', 'high dimensional', 'regression', 'stochastic modelling', 'stochastic modeling', 'operational research', 'operations research', 'machine learning', 'interested in', 'diving into', 'current project'],
      zh: ['研究', '在做什么', '在学什么', '方向', '资产定价', '高维', '回归', '随机建模', '运筹', '机器学习'],
      a: [
        "Right now I'm diving into three areas: stochastic modelling, operational research and machine learning. I'm also working on a high-dimensional regression project on asset pricing models, looking for an approach that delivers better returns.",
        '我现在主要在深入三个方向：随机建模、运筹学和机器学习。同时我在做一个关于资产定价模型的高维回归项目，目标是找到能带来更好收益的方法。'
      ],
      rel: ['finance', 'sddp', 'coursework']
    },
    {
      id: 'education', go: 'about',
      en: ['university', 'edinburgh university', 'degree', 'bsc', 'major', 'what year', 'which year', 'graduate', 'graduation', 'grades', 'grade', 'gpa', 'first class', 'first-class', 'honours', 'honors', 'school', 'education', 'study', 'studies', 'where does she study', 'where do you study', 'student'],
      zh: ['大学', '学校', '学位', '专业', '几年级', '大几', '毕业', '成绩', '绩点', '一等', '学历', '读书', '在哪读', '哪里读书', '在哪里读', '哪个大学', '什么大学'],
      a: [
        "I'm studying for a BSc (Hons) in Mathematics at the University of Edinburgh (Sept 2022 – Jul 2027). I'm in my fourth year, with predicted First-Class Honours, and my GPA under WES evaluation is 3.77/4.0.",
        '我在爱丁堡大学读数学理学学士（荣誉学位），2022 年 9 月入学，预计 2027 年 7 月毕业，现在大四，预测一等荣誉学位。WES 认证 GPA 为 3.77/4.0。'
      ],
      rel: ['coursework', 'awards', 'research']
    },
    {
      id: 'coursework', go: 'about',
      en: ['course', 'coursework', 'module', 'class', 'taking', 'curriculum', 'statistical computing', 'subjects'],
      zh: ['课程', '选课', '修了', '修什么', '上什么课', '科目'],
      a: [
        "- Completed: Statistical Computing, Geophysical Data Science.\n- In progress: Statistical Case Studies, Stochastic Modelling, Machine Learning in Python, Entrepreneurship in Mathematical Sciences, Fundamentals of Operational Research.\n- Planned: Optimization Methods in Finance.",
        '- 已修：统计计算、地球物理数据科学。\n- 在修：统计案例研究、随机建模、Python 机器学习、数学科学创业、运筹学基础。\n- 计划修读：金融优化方法。'
      ],
      rel: ['education', 'research', 'sddp']
    },
    {
      id: 'awards', go: 'about',
      en: ['award', 'scholarship', 'prize', 'honour', 'honor', 'achievement', 'recognition', 'honorable mention', 'won', 'win'],
      zh: ['奖', '奖学金', '荣誉', '获奖', '成就', '得过'],
      a: [
        "My honours and awards:\n- Edinburgh Global Undergraduate Mathematics Scholarship\n- ASA DataFest 2026: Honorable Mention for Insights & Visualization\n- Edinburgh Award in Maths Outreach\n- Edinburgh Award in Leadership in Student Opportunities",
        '我获得的荣誉和奖项：\n- 爱丁堡大学全球本科数学奖学金\n- ASA DataFest 2026「洞察与可视化」荣誉提名\n- Edinburgh Award（数学外展）\n- Edinburgh Award（学生机会领导力）'
      ],
      rel: ['datafest', 'leadership', 'education']
    },
    {
      id: 'languages', go: 'about',
      en: ['language', 'speak', 'speaks', 'mandarin', 'cantonese', 'english', 'chinese', 'bilingual', 'multilingual', 'trilingual'],
      zh: ['语言', '会说', '普通话', '粤语', '广东话', '英语', '中文', '几种'],
      a: [
        'Three: Mandarin (native), English and Cantonese. I enjoy talking with people from different cultures and backgrounds.',
        '三种：普通话（母语）、英语和粤语。我很喜欢和来自不同文化背景的人交流。'
      ],
      rel: ['communication', 'intro']
    },
    {
      id: 'communication', go: 'experience',
      en: ['communicate', 'communication', 'explain', 'plain language', 'non-technical', 'non technical', 'storytelling', 'presentation', 'present', 'teaching'],
      zh: ['沟通', '表达', '解释', '讲清楚', '通俗', '外行', '讲给'],
      a: [
        "Yes. With a solid quantitative background, I can turn the abstract ideas behind statistics and data into plain language that anyone can follow. I've practised it with the Maths Outreach Team, designing activities for 200+ young people and their families, and as a programme representative, presenting feedback from 200+ students to staff.",
        '可以。扎实的量化背景让我能把统计和数据背后抽象的想法讲成人人都听得懂的话。我在数学外展团队为 200 多名青少年和家庭设计过互动活动，也作为专业学生代表向老师汇报过 200 多名学生的反馈。'
      ],
      rel: ['leadership', 'languages']
    },
    {
      id: 'skills', go: 'experience',
      en: ['skill', 'tech stack', 'stack', 'tool', 'python', 'sql', 'excel', 'programming', 'coding', 'code', 'software', 'data analysis', 'r', 'pandas', 'technical'],
      zh: ['技能', '工具', '编程', '代码', '会什么', '技术', '软件'],
      a: [
        "- Programming & tools: Python, R, SQL and Microsoft Excel.\n- Data analysis: EDA, regression, logistic regression, data visualisation and machine learning.\n- From my projects: Monte Carlo simulation, OR-Tools vehicle routing, stochastic optimisation (SDDP), pandas and geospatial visualisation.",
        '- 编程与工具：Python、R、SQL、Excel。\n- 数据分析：探索性数据分析、回归、逻辑回归、数据可视化、机器学习。\n- 项目中用到：蒙特卡洛模拟、OR-Tools 车辆路径优化、随机优化（SDDP）、pandas、地理空间可视化。'
      ],
      rel: ['projects', 'cepri', 'strength']
    },
    {
      id: 'strength', go: 'projects',
      en: ['strength', 'strongest', 'good at', 'best at', 'why hire', 'why should', 'stand out', 'unique', 'what makes'],
      zh: ['优势', '擅长', '强项', '亮点', '为什么选', '为什么要'],
      a: [
        "Going by my CV, three things:\n- Quantitative modelling end to end: stochastic optimisation that cut expected cost by 16.7% versus a deterministic benchmark, plus Monte Carlo risk and vehicle routing.\n- Leading teams: I led my ASA DataFest 2026 team to an Honorable Mention, and led the Edinburgh bike-scheme analysis.\n- Explaining it clearly: I turn statistics into plain language, in Mandarin, English or Cantonese.",
        '根据我的简历，有三点：\n- 端到端的量化建模：随机优化让期望成本比确定性基准低 16.7%，还有蒙特卡洛风险评估和车辆路径优化。\n- 带团队：我带队参加 ASA DataFest 2026 获得荣誉提名，也带队完成了爱丁堡共享单车分析项目。\n- 讲得清楚：我能把统计讲成大白话，普通话、英语、粤语都行。'
      ],
      rel: ['sddp', 'datafest', 'career']
    },
    {
      id: 'experience', go: 'experience', w: 0.85,
      en: ['experience', 'intern', 'internship', 'work experience', 'worked', 'job', 'employment', 'professional', 'company', 'companies'],
      zh: ['经历', '实习', '工作', '公司', '做过', '上班', '实习过', '哪里实习', '在哪实习', '哪家公司'],
      a: [
        "Two internships in 2026:\n- Zhonghui Management Consultation Ltd. (Hangzhou, Jul–Sep 2026): Summer Intern in Accounting & Advisory. Compensation benchmarking, a Python payroll automation tool and incentive-scheme analysis.\n- AI Research Institute, China Electric Power Research Institute (remote, Jun–Aug 2026): AI Evaluation & Data Analytics Intern. Benchmarking OCR tools for an enterprise AI knowledge base.",
        '2026 年有两段实习：\n- Zhonghui Management Consultation Ltd.（杭州，2026 年 7–9 月）：会计与咨询暑期实习生，做薪酬对标、Python 工资条自动化工具和激励方案分析。\n- 中国电力科学研究院 AI Research Institute（远程，2026 年 6–8 月）：AI 评测与数据分析实习生，为企业 AI 知识库评测 OCR 工具。'
      ],
      rel: ['zhonghui', 'cepri', 'leadership']
    },
    {
      id: 'zhonghui', go: 'experience',
      en: ['zhonghui', 'management consultation', 'accounting', 'advisory', 'payroll', 'salary slip', 'salary slips', 'compensation', 'benchmarking', 'hangzhou', 'equity incentive', 'incentive', 'consulting intern', 'securities'],
      zh: ['会计', '咨询实习', '薪酬', '工资条', '杭州', '股权激励', '激励', '证券'],
      a: [
        "At Zhonghui Management Consultation (Hangzhou, Jul–Sep 2026) I was a Summer Intern in Accounting & Advisory:\n- Built and cleaned a five-year dataset to benchmark industry and regional compensation, then turned the salary patterns into visualisations and written insights for a client deliverable.\n- Developed a Python tool that batch-processes payroll data, generates and splits individual salary slips, encrypts each one and emails it to the right person. I also reconciled securities statements and validated expense records for two client companies.\n- Analysed performance-based and equity incentive schemes to inform training materials and client offerings.",
        '我在 Zhonghui Management Consultation（杭州，2026 年 7–9 月）做会计与咨询暑期实习生：\n- 搭建并清洗五年期数据集，对行业和地区薪酬做对标分析，把结论做成可视化和书面洞察，写进客户交付物。\n- 用 Python 开发工资条自动化工具：批量处理数据，生成、拆分并加密每个人的工资条，再自动发邮件给对应员工。我还为两家客户公司核对证券对账单、校验费用记录。\n- 分析绩效激励和股权激励方案，为培训材料和客户服务提供支持。'
      ],
      rel: ['cepri', 'skills', 'consulting']
    },
    {
      id: 'cepri', go: 'experience',
      en: ['ocr', 'electric power', 'cepri', 'power research', 'ai evaluation', 'evaluation', 'omnidocbench', 'knowledge base', 'scanned', 'documents', 'benchmark'],
      zh: ['电力', '电科院', '中国电力科学研究院', '文字识别', '评测', '知识库', '扫描'],
      a: [
        "At the AI Research Institute of China Electric Power Research Institute (remote, Jun–Aug 2026) I was an AI Evaluation & Data Analytics Intern.\n- I screened 8 open-source OCR tools in Python against 5 core criteria, then benchmarked 4 shortlisted tools on 4,800+ pages of noisy scanned documents.\n- The framework was informed by OmniDocBench: accuracy, completeness, reliability and processing time, plus an added data-loss dimension, combining quantitative scoring with manual checks.\n- My report ranked the 4 tools, recommended a primary and a backup, mapped each to suitable document types, and outlined risks and adoption constraints for an enterprise AI knowledge base.",
        '我在中国电力科学研究院 AI Research Institute（远程，2026 年 6–8 月）做 AI 评测与数据分析实习生。\n- 用 Python 按 5 项核心标准初筛 8 款开源 OCR 工具，再在 4,800 多页带噪声的扫描文档上深度评测 4 款入围工具。\n- 评测框架参考 OmniDocBench：准确率、完整性、可靠性、处理时间，外加新增的「数据丢失」维度，定量打分结合人工核验。\n- 最终报告为 4 款工具排名，推荐主选和备选，匹配适用的文档类型，并列出风险和落地限制，支持企业 AI 知识库建设。'
      ],
      rel: ['zhonghui', 'skills', 'projects']
    },
    {
      id: 'projects', go: 'projects', w: 0.85,
      en: ['project', 'portfolio', 'built', 'build', 'made', 'work samples'],
      zh: ['项目', '作品', '做过什么', '哪些项目', '什么项目', '项目经历'],
      a: [
        "Five, in short:\n- Smart Waste Management System (Oct 2026 – now, modelling lead): forecasting, Monte Carlo overflow risk and vehicle routing.\n- Diabetes Patient Journey (ASA DataFest 2026, team leader): Honorable Mention.\n- Energy Cost Optimization under Uncertainty (Oct 2026): stochastic hydropower scheduling, 16.7% lower expected cost.\n- Edinburgh Just Eat Bike Scheme Shutdown analysis (2023, team leader).\n- Ongoing: high-dimensional regression for asset pricing.",
        '简单说有五个：\n- 智慧垃圾管理系统（2026 年 10 月至今，建模负责人）：垃圾量预测、蒙特卡洛溢出风险、车辆路径优化。\n- 糖尿病患者就医路径分析（ASA DataFest 2026，队长）：荣誉提名。\n- 不确定性下的能源成本优化（2026 年 10 月）：随机水电调度，期望成本降低 16.7%。\n- 爱丁堡 Just Eat 共享单车停运分析（2023 年，队长）。\n- 进行中：资产定价模型的高维回归。'
      ],
      rel: ['datafest', 'sddp', 'waste']
    },
    {
      id: 'waste', go: 'projects',
      en: ['waste', 'smart waste', 'garbage', 'rubbish', 'iot', 'routing', 'vehicle routing', 'or-tools', 'ortools', 'monte carlo', 'overflow', 'venture', 'startup', 'entrepreneurship'],
      zh: ['垃圾', '废物', '物联网', '路径', '车辆路径', '蒙特卡洛', '创业'],
      a: [
        "Smart Waste Management System (Oct 2026 – present). I'm the Mathematical Modelling Lead on a team venture in Entrepreneurship in Mathematical Sciences.\n- I combine IoT-based waste forecasting, Monte Carlo overflow-risk assessment and OR-Tools vehicle routing to minimise collection costs and overflow risk under operational constraints.\n- We evaluate collection costs, overflow rates and fleet utilisation through simulation, drawing on similar models used in other industries to test commercial feasibility.",
        '智慧垃圾管理系统（2026 年 10 月至今），我在「数学科学创业」课程的团队项目里担任数学建模负责人。\n- 整合基于物联网的垃圾量预测、蒙特卡洛溢出风险评估和 OR-Tools 车辆路径优化，在运营约束下压低收运成本和溢出风险。\n- 通过模拟评估收运成本、溢出率和车队利用率，并借鉴同类模型在其他行业的应用，论证商业可行性。'
      ],
      rel: ['sddp', 'projects', 'skills']
    },
    {
      id: 'datafest', go: 'projects',
      en: ['datafest', 'data fest', 'diabetes', 'diabetic', 'patient', 'healthcare', 'health', 'clinic', 'emergency', 'asa', 'hackathon', 'competition', '15x'],
      zh: ['糖尿病', '患者', '医疗', '诊所', '急诊', '比赛', '数据节'],
      a: [
        "ASA DataFest 2026 Edinburgh, where I was team leader.\n- We analysed four years of longitudinal data on 25,688 patients for a clinic and found that diabetic patients had emergency-visit rates 15× the official benchmark for that disease group.\n- We traced where routine follow-up broke down in the chronic-care pathway, then designed a proactive outreach plan with impact-weighted intervention priorities: an actionable resource-allocation plan for the clinic.\n- It won an Honorable Mention for Insights & Visualization.",
        'ASA DataFest 2026 爱丁堡站，我是队长。\n- 我们为一家诊所分析了 25,688 名患者四年的纵向数据，发现糖尿病患者的急诊率是该病种官方基准的 15 倍。\n- 我们梳理了慢病诊疗路径，找到常规随访断档的环节，再设计主动外展方案，按影响加权排出干预优先级，形成可执行的资源分配计划。\n- 项目获得「洞察与可视化」荣誉提名。'
      ],
      rel: ['awards', 'strength', 'bike']
    },
    {
      id: 'sddp', go: 'projects',
      en: ['energy', 'hydropower', 'hydro', 'sddp', 'stochastic dual', 'dynamic programming', 'reservoir', 'uncertainty', 'stochastic optimisation', 'stochastic optimization', 'inflow', '16.7', 'energy cost'],
      zh: ['能源', '水电', '水库', '随机优化', '动态规划', '不确定性', '成本优化'],
      a: [
        "Energy Cost Optimization under Uncertainty (Oct 2026), an individual project.\n- I modelled hydropower scheduling in the multi-stage stochastic optimisation framework behind SDDP (stochastic dual dynamic programming), coordinating generation and reservoir storage under uncertain inflows.\n- The key trade-off: save money with hydropower now, or keep the water for its future economic value.\n- Stochastic scheduling cut expected costs by 16.7% versus a deterministic benchmark based on average inflows.",
        '不确定性下的能源成本优化（2026 年 10 月），个人项目。\n- 我在 SDDP（随机对偶动态规划）背后的多阶段随机优化框架下建模水电调度，在来水不确定时协调发电和水库蓄水。\n- 核心权衡：现在用水发电省钱，还是把水留到未来、保留它的经济价值。\n- 与基于平均来水的确定性基准相比，随机调度让期望成本降低了 16.7%。'
      ],
      rel: ['waste', 'research', 'coursework']
    },
    {
      id: 'bike', go: 'projects',
      en: ['bike', 'bicycle', 'cycling', 'just eat', 'bike share', 'bike-sharing', 'bike sharing', 'geospatial', 'geographical', 'weather', 'stations'],
      zh: ['单车', '自行车', '共享单车', '地理', '站点'],
      a: [
        "Analysis of the Edinburgh Just Eat Bike Scheme shutdown (Oct–Nov 2023), where I was team leader.\n- We cleaned and combined operational and weather data in Python (pandas), then used descriptive statistics, temporal aggregation and geospatial visualisation to find peak periods and underused stations.\n- We recommended station reallocation, capacity planning and resource optimisation for a more sustainable bike-sharing scheme with better return on investment.",
        '爱丁堡 Just Eat 共享单车停运分析（2023 年 10–11 月），我是队长。\n- 我们用 Python（pandas）清洗并整合运营数据和天气数据，通过描述统计、时间聚合和地理空间可视化，找出高峰时段和利用率低的站点。\n- 最后提出站点重新布局、容量规划和资源优化的建议，让共享单车更可持续、投资回报更高。'
      ],
      rel: ['datafest', 'skills', 'projects']
    },
    {
      id: 'leadership', go: 'experience',
      en: ['leadership', 'leader', 'society', 'societies', 'club', 'outreach', 'volunteer', 'volunteering', 'campus', 'extracurricular', 'outside class', 'isg', 'caption', 'captioning', 'subtitles', 'sacha', 'change agent', 'student voice', 'representative'],
      zh: ['领导', '社团', '课外', '志愿', '校园', '字幕', '学生代表', '外展', '活动'],
      a: [
        "Outside class:\n- Edinburgh University Consulting Society (Sept 2026 – now): Foundations of Consulting Programme, working towards Consulting Associate Certification.\n- Maths Outreach Team (2023–2026): interactive maths activities for the Edinburgh Science Festival and University Open Day, reaching 200+ young people and their families.\n- Media Captioning Editor, Information Services Group (2024–2025): subtitles for 100+ teaching videos.\n- Students as Change Agents (2024): how open-banking data could help identify financially vulnerable communities.\n- Mathematics & Statistics Programme Representative (2022–2024): feedback from 200+ students, presented to staff.",
        '课外经历：\n- 爱丁堡大学咨询协会（2026 年 9 月至今）：咨询基础项目，正在考取 Consulting Associate 认证。\n- 数学外展团队（2023–2026）：为爱丁堡科学节和大学开放日设计互动数学活动，覆盖 200 多名青少年和家庭。\n- 信息服务部媒体字幕编辑（2024–2025）：校对 100 多个教学视频的字幕。\n- Students as Change Agents（2024）：研究开放银行数据如何帮助识别经济脆弱社区。\n- 数学与统计专业学生代表（2022–2024）：分析 200 多名学生的反馈并向老师汇报。'
      ],
      rel: ['consulting', 'communication', 'awards']
    },
    {
      id: 'consulting', go: 'experience',
      en: ['consulting', 'consultant', 'eucs', 'consulting society', 'mece', 'case study', 'case studies', 'market sizing', 'strategy'],
      zh: ['咨询', '案例', '战略', '市场规模', '咨询协会'],
      a: [
        "Yes. I'm in the Edinburgh University Consulting Society's Foundations of Consulting Programme (Sept 2026 – now), working towards the Consulting Associate Certification. I've trained in market sizing, MECE problem structuring and a six-step framework from problem definition to recommendations, and applied it to 2 case studies in management and strategy consulting. My Zhonghui internship was in accounting & advisory, including work on a client consulting deliverable.",
        '是的。我在爱丁堡大学咨询协会的「咨询基础项目」（2026 年 9 月至今），正在考取 Consulting Associate 认证。训练内容包括市场规模估算、MECE 结构化拆解，以及从问题定义到提出建议的六步框架，并在 2 个管理与战略咨询案例中实际应用。我在 Zhonghui 的实习也是会计与咨询方向，参与过客户咨询交付物。'
      ],
      rel: ['zhonghui', 'career', 'leadership']
    },
    {
      id: 'career', go: 'contact',
      en: ['career', 'future', 'goal', 'goals', 'plan', 'plans', 'looking for', 'opportunity', 'opportunities', 'hire', 'hiring', 'role', 'roles', 'job search', 'after graduation', 'want to do', 'industry', 'next step', 'open to'],
      zh: ['职业', '未来', '规划', '目标', '找工作', '找什么工作', '什么工作', '想找', '求职', '机会', '毕业后', '想做', '打算'],
      a: [
        "My materials don't name a specific target role, so I won't make one up. What I can say: I love using mathematical and statistical modelling to solve real problems in business and finance, and I'd love to meet people who are passionate about finance and business or curious about quantitative methods. For opportunities, email me at cyi7117@outlook.com.",
        '我的资料里没有写具体的目标岗位，所以我不乱说。可以确定的是：我喜欢用数学和统计建模解决商业和金融里的真实问题，也很想认识对金融、商业充满热情或对量化方法感兴趣的人。有合适的机会欢迎发邮件：cyi7117@outlook.com。'
      ],
      rel: ['strength', 'finance', 'contact']
    },
    {
      id: 'finance', go: 'projects',
      en: ['finance', 'financial', 'quant', 'quantitative', 'investment', 'investing', 'returns', 'trading', 'markets', 'business', 'maths and finance', 'math and finance'],
      zh: ['金融', '量化', '投资', '收益', '商业', '数学和金融'],
      a: [
        "I love using mathematical and statistical modelling on real problems in business and finance.\n- Research: a high-dimensional regression project on asset pricing models, looking for an approach that delivers better returns.\n- Coursework: Stochastic Modelling now, with Optimization Methods in Finance planned.\n- Practice: at Zhonghui I reconciled securities statements and analysed equity incentive schemes.",
        '我喜欢用数学和统计建模解决商业和金融的真实问题。\n- 研究：资产定价模型的高维回归项目，寻找能带来更好收益的方法。\n- 课程：正在修随机建模，计划修读金融优化方法。\n- 实践：在 Zhonghui 实习时核对证券对账单，分析股权激励方案。'
      ],
      rel: ['research', 'sddp', 'career']
    },
    {
      id: 'kpop', go: 'life', w: 1.2,
      en: ['kpop', 'k-pop', 'k pop', 'idol', 'bias', 'jihyo', 'park jihyo', 'twice', 'favourite group', 'favorite group', 'favourite idol', 'favorite idol', 'favourite singer', 'favorite singer', 'favourite artist', 'favorite artist', 'favourite band', 'favorite band', 'korean'],
      zh: ['韩流', '爱豆', '偶像', '本命', '志效', '朴志效', '最喜欢的组合', '最喜欢的歌手', '最喜欢的明星', '最喜欢的艺人', '女团', '韩国', '追星'],
      a: [
        'My favourite K-pop artist is Park Jihyo, Jihyo of TWICE. I keep up with every comeback, album and new choreography, and I\'m currently rehearsing dance covers of aespa\'s "Kiss n Tell" and KEY\'s "Gasoline".',
        '我最喜欢的 K-pop 艺人是朴志效（TWICE 的志效）。每次回归、每张专辑、每支新编舞我都会追，最近还在排练 aespa《Kiss n Tell》和 KEY《Gasoline》的翻跳。'
      ],
      rel: ['music', 'dance', 'beauty']
    },
    {
      id: 'music', go: 'life',
      en: ['music', 'pop', 'cantopop', 'canto-pop', 'canto pop', 'eason', 'eason chan', 'joey yung', 'singer', 'singers', 'song', 'songs', 'playlist', 'western', 'listen', 'listening', 'concert', 'artists'],
      zh: ['音乐', '流行', '粤语歌', '陈奕迅', '容祖儿', '歌手', '听歌', '欧美', '演唱会', '歌单', '听什么'],
      a: [
        "Not just K-pop: I love pop music of all kinds. Cantopop stars like Joey Yung and Eason Chan, Western pop, and more. In K-pop, my favourite is Park Jihyo of TWICE.",
        '不只是 K-pop，各种流行音乐我都喜欢：粤语歌手比如容祖儿、陈奕迅，还有欧美流行乐等等。K-pop 里我最喜欢的是 TWICE 的朴志效。'
      ],
      rel: ['kpop', 'dance', 'hobbies']
    },
    {
      id: 'dance', go: 'life',
      en: ['dance', 'dancing', 'dancer', 'choreography', 'dance cover', 'aespa', 'kiss n tell', 'kiss and tell', 'gasoline', 'dance show', 'performance', 'perform', 'stage', 'rehearsing', 'rehearsal'],
      zh: ['跳舞', '舞蹈', '编舞', '翻跳', '舞台', '演出', '排练', '排舞', '什么舞', '跳什么'],
      a: [
        'I\'m preparing a dance show right now, covering "Kiss n Tell" by aespa and "Gasoline" by KEY. I keep up with new choreography from every comeback, too.',
        '我最近在准备一场翻跳演出，曲目是 aespa 的《Kiss n Tell》和 KEY 的《Gasoline》。每次回归的新编舞我也都会追。'
      ],
      rel: ['kpop', 'music', 'sport']
    },
    {
      id: 'beauty', go: 'life',
      en: ['beauty', 'makeup', 'make-up', 'make up', 'fashion', 'style', 'outfit', 'clothes', 'wear', 'photography', 'photo', 'photographer', 'aesthetic'],
      zh: ['美妆', '化妆', '时尚', '穿搭', '衣服', '风格', '摄影', '拍照', '照片', '审美', '美'],
      a: [
        "I'm into everything about beauty: outfits, makeup, photography and fashion. A few of my looks and photos are in the Life section.",
        '关于美的一切我都喜欢：穿搭、妆容、摄影和时尚。「生活」版块里有我的几套穿搭和照片。'
      ],
      rel: ['kpop', 'travel', 'hobbies']
    },
    {
      id: 'travel', go: 'life',
      en: ['travel', 'travelling', 'traveling', 'trip', 'holiday', 'vacation', 'explore', 'places', 'countries', 'abroad', 'been to', 'visited', 'hiking', 'hike', 'outdoors', 'outdoor', 'nature', 'mountains', 'hills'],
      zh: ['旅行', '旅游', '出去玩', '去过', '国家', '徒步', '爬山', '户外', '自然', '出游'],
      a: [
        "Yes, I love travelling, especially outdoors: hiking up green hills, canyoning through waterfalls, and finding a view over the sea. A few of those moments are in the Life section. My materials don't list exactly where I've been, so I can't name the places.",
        '喜欢！尤其是户外：爬上绿色的山坡、在瀑布间溯溪、找一个能看海的地方。「生活」版块里有几张那时的照片。不过我的资料里没有写具体去过哪些地方，所以没法告诉你地名。'
      ],
      rel: ['sport', 'beauty', 'hobbies']
    },
    {
      id: 'sport', go: 'life',
      en: ['sport', 'exercise', 'fitness', 'gym', 'workout', 'active', 'canyoning', 'climbing', 'athletic', 'training'],
      zh: ['运动', '健身', '锻炼', '体育', '溯溪', '攀岩'],
      a: [
        "I love sport and staying active, mostly outdoors: hiking, and adventures like canyoning (there's a photo of me hanging from a bamboo pole over a waterfall pool in the Life section). Dance keeps me moving too. My materials don't mention a specific team sport or gym routine.",
        '我喜欢运动，尤其是户外：徒步，还有溯溪这类冒险（「生活」版块里有一张我挂在瀑布水潭上方竹竿上的照片）。跳舞也让我一直动起来。资料里没有提到具体的球类项目或健身习惯。'
      ],
      rel: ['travel', 'dance', 'hobbies']
    },
    {
      id: 'hobbies', go: 'life', w: 0.85,
      en: ['hobby', 'hobbies', 'free time', 'spare time', 'for fun', 'interests', 'outside of maths', 'outside maths', 'weekend', 'passion', 'passions', 'personal life', 'off the clock'],
      zh: ['爱好', '兴趣', '业余', '空闲', '平时', '喜欢做什么', '生活', '兴趣爱好', '的爱好'],
      a: [
        "Outside of maths:\n- Music: K-pop (my favourite is Park Jihyo of TWICE) and pop of every kind, from Cantopop like Joey Yung and Eason Chan to Western pop.\n- Dance: preparing a cover show of aespa's \"Kiss n Tell\" and KEY's \"Gasoline\".\n- Beauty: outfits, makeup, photography and fashion.\n- Travel and sport: hiking and outdoor adventures like canyoning.",
        '数学之外：\n- 音乐：K-pop（最喜欢 TWICE 的朴志效），以及各种流行乐，从容祖儿、陈奕迅这样的粤语歌手到欧美流行。\n- 舞蹈：正在准备 aespa《Kiss n Tell》和 KEY《Gasoline》的翻跳演出。\n- 美：穿搭、妆容、摄影和时尚。\n- 旅行与运动：徒步，还有溯溪这样的户外冒险。'
      ],
      rel: ['kpop', 'travel', 'beauty']
    },
    {
      id: 'contact', go: 'contact',
      en: ['contact', 'email', 'e-mail', 'mail', 'reach', 'linkedin', 'connect', 'get in touch', 'message her', 'talk to her', 'talk to you'],
      zh: ['联系', '邮箱', '邮件', '领英', '怎么找', '找她'],
      a: [
        "Email me at cyi7117@outlook.com or connect on LinkedIn (linkedin.com/in/chenyihe). I'd love to meet people who are passionate about finance and business, curious about quantitative methods, or just as into K-pop and beauty as I am.",
        '可以发邮件到 cyi7117@outlook.com，或者在领英上联系我（linkedin.com/in/chenyihe）。很想认识对金融和商业充满热情、对量化方法感兴趣，或者和我一样喜欢 K-pop 和美的朋友。'
      ],
      rel: ['career', 'intro']
    },
    {
      id: 'privacy', go: 'contact', w: 1.6,
      en: ['phone', 'phone number', 'mobile', 'telephone', 'call her', 'whatsapp', 'wechat', 'address', 'home address', 'where does she live', 'where do you live', 'live'],
      zh: ['电话', '手机', '号码', '微信', '地址', '住址', '住在哪', '住哪'],
      a: [
        "I don't share my phone number or home address on this site. The best way to reach me is email: cyi7117@outlook.com. I study at the University of Edinburgh, UK.",
        '我不在网站上公开电话和住址。联系我最好的方式是发邮件：cyi7117@outlook.com。我在英国爱丁堡大学读书。'
      ],
      rel: ['contact']
    },
    {
      id: 'origin', w: 1.6,
      en: ['where are you from', 'where is she from', "where's she from", 'hometown', 'home town', 'nationality', 'born', 'grew up', 'age', 'how old', 'birthday'],
      zh: ['哪里人', '老家', '家乡', '出生', '国籍', '多大', '年龄', '生日'],
      a: [
        "My materials don't say that, so I'd rather not guess. What I can tell you: I study in Edinburgh, and I speak Mandarin, English and Cantonese.",
        '我的资料里没有写这一点，所以我不乱猜。能告诉你的是：我在爱丁堡读书，会说普通话、英语和粤语。'
      ],
      rel: ['intro', 'languages']
    },
    {
      id: 'cv',
      en: ['cv', 'resume', 'résumé', 'download'],
      zh: ['简历'],
      a: [
        "There's no CV download on this site, but the Experience and Projects sections cover what's on it. For a full copy, email me at cyi7117@outlook.com.",
        '网站上不提供简历下载，不过「经历」和「项目」版块已经涵盖了简历的内容。需要完整版请发邮件：cyi7117@outlook.com。'
      ],
      go: 'experience', rel: ['experience', 'projects', 'contact']
    },
    {
      id: 'based',
      en: ['based', 'location', 'where are you', 'where is she', 'which city', 'city', 'scotland', 'uk'],
      zh: ['在哪', '哪里', '城市', '英国', '苏格兰'],
      a: [
        "I'm based in Edinburgh, UK, where I study at the University of Edinburgh. My 2026 internships were in Hangzhou and remote.",
        '我在英国爱丁堡，在爱丁堡大学读书。2026 年的两段实习一段在杭州，一段是远程。'
      ],
      go: 'contact', rel: ['education', 'contact']
    },
    {
      id: 'twin', go: 'ask',
      en: ['are you real', 'real person', 'human', 'are you ai', 'are you a bot', 'bot', 'robot', 'chatbot', 'ai twin', 'twin', 'how do you work', 'how does this work', 'gpt', 'chatgpt', 'claude', 'llm', 'made up'],
      zh: ['机器人', '你是ai', '你是 ai', '真人', '分身', '怎么工作', '原理'],
      a: [
        "I'm Chenyi's AI twin: a small knowledge base written from her CV and bio, running entirely in your browser. I match your question to answers written from those materials, so I can't make things up. If I don't know something, I'll say so. For anything important, email the real Chenyi at cyi7117@outlook.com.",
        '我是 Chenyi 的 AI 分身：一个根据她的简历和自我介绍写成的小型知识库，完全在你的浏览器里运行。我会把你的问题匹配到根据资料写好的回答，所以不会编造。不知道的我会直说。重要的事请直接发邮件给本人：cyi7117@outlook.com。'
      ],
      rel: ['intro', 'contact']
    },
    {
      id: 'thanks', w: 0.8,
      en: ['thanks', 'thank you', 'cheers', 'bye', 'goodbye', 'great', 'cool', 'nice'],
      zh: ['谢谢', '感谢', '再见', '拜拜', '好的', '厉害'],
      a: [
        "You're welcome! If you'd like to talk to the real me, email cyi7117@outlook.com.",
        '不客气！想和本人聊聊的话，欢迎发邮件到 cyi7117@outlook.com。'
      ],
      rel: ['contact', 'hobbies']
    }
  ]
};
