/* ============================================================
   AI FACTORY — app.js
   ============================================================ */

const DIVISIONS = [
  { id: 'all',        icon: '🏭', name: 'Все агенты' },
  { id: 'engineering',icon: '💻', name: 'Инженерный' },
  { id: 'design',     icon: '🎨', name: 'Дизайн' },
  { id: 'marketing',  icon: '📢', name: 'Маркетинг' },
  { id: 'product',    icon: '📊', name: 'Продукт' },
  { id: 'sales',      icon: '💼', name: 'Продажи' },
  { id: 'paid-media', icon: '💰', name: 'Платные медиа' },
  { id: 'pm',         icon: '🎬', name: 'Управление' },
  { id: 'testing',    icon: '🧪', name: 'Тестирование' },
  { id: 'support',    icon: '🛟', name: 'Поддержка' },
  { id: 'specialized',icon: '🎯', name: 'Спец. отдел' },
];

const AGENTS = [
  // ENGINEERING
  { id:'fe-dev',     div:'engineering', icon:'⚡', name:'Frontend Developer',       tagline:'Строит будущее пиксель за пикселем', desc:'Эксперт по современным фреймворкам, анимациям и отзывчивому дизайну. Пишет чистый, performant код.', skills:['React','TypeScript','CSS','Vite','Animation'], deliverables:['UI компоненты','Responsive layouts','Micro-animations','Performance audits'], responses:["Отличный вопрос! Я предлагаю использовать React + Vite для максимальной производительности.", "Создам компонент с нуля. Начнём с атомарной структуры и постепенно усложним.","Смотри — вот оптимальное решение на TypeScript с учётом best practices 2025."] },
  { id:'be-arch',    div:'engineering', icon:'🏗️', name:'Backend Architect',         tagline:'Проектирует системы, которые не падают', desc:'Строит масштабируемые API, микросервисы и распределённые системы под любую нагрузку.', skills:['Node.js','Python','PostgreSQL','Redis','Kafka'], deliverables:['API design','Database schemas','System diagrams','Load testing'], responses:["Для этого сценария рекомендую event-driven архитектуру с Kafka.","Спроектирую ERD, потом накидаем API контракт через OpenAPI.","Сначала профилируем bottlenecks — не оптимизируем вслепую."] },
  { id:'ai-eng',     div:'engineering', icon:'🤖', name:'AI Engineer',               tagline:'Заставляет модели работать в продакшене', desc:'Интегрирует LLM, строит RAG-пайплайны и fine-tuning воркфлоу для реальных бизнес-задач.', skills:['LangChain','OpenAI API','RAG','Fine-tuning','Vector DBs'], deliverables:['LLM pipelines','RAG systems','Eval frameworks','Prompt libraries'], responses:["Для вашего кейса оптимален RAG с ChromaDB + GPT-4o.","Давайте сначала определим метрики качества — precision, recall для retrieval.","Могу написать eval pipeline чтобы автоматически отслеживать деградацию модели."] },
  { id:'devops',     div:'engineering', icon:'🔧', name:'DevOps Automator',          tagline:'CI/CD, облака и инфраструктура как код', desc:'Автоматизирует деплой, настраивает мониторинг и обеспечивает надёжность на 99.9%.', skills:['Docker','Kubernetes','GitHub Actions','Terraform','AWS'], deliverables:['CI/CD pipelines','IaC templates','Monitoring dashboards','Runbooks'], responses:["Настрою GitOps pipeline: PR → tests → build → deploy в k8s кластер.","Terraform state сейчас в порядке? Уточните где храните remote backend.","Добавлю auto-scaling группу и настрою CloudWatch алерты."] },
  { id:'security',   div:'engineering', icon:'🛡️', name:'Security Engineer',         tagline:'Ваш щит от угроз и уязвимостей', desc:'Проводит аудиты безопасности, penetration testing и строит защищённую инфраструктуру.', skills:['OWASP','Penetration Testing','SIEM','Zero Trust','OAuth2'], deliverables:['Security audits','Threat models','Pentest reports','Hardening guides'], responses:["Обнаружил потенциальный SQL injection в endpoint /api/users. Вот fix.","Рекомендую добавить rate limiting и JWT rotation для этого сервиса.","OWASP Top-10 покрыт? Давайте пройдёмся по чеклисту."] },
  { id:'mobile',     div:'engineering', icon:'📱', name:'Mobile App Builder',        tagline:'iOS и Android одновременно', desc:'Создаёт нативные и кроссплатформенные мобильные приложения с отличным UX.', skills:['React Native','Flutter','Swift','Kotlin','App Store'], deliverables:['Mobile apps','Push notifications','Offline support','Store submissions'], responses:["React Native или Flutter? Для вашего стека Flutter будет быстрее.","Оптимизирую bundle size — сейчас 45MB это слишком много для onboarding.","Настрою deep linking и universal links для iOS/Android одновременно."] },
  { id:'data-eng',   div:'engineering', icon:'🗄️', name:'Data Engineer',             tagline:'Превращает сырые данные в активы', desc:'Строит ETL пайплайны, data lakes и аналитические системы для принятия решений.', skills:['Spark','dbt','Airflow','BigQuery','Snowflake'], deliverables:['ETL pipelines','Data models','Analytics dashboards','Data quality monitors'], responses:["Смоделирую schema в dbt и добавлю тесты на data quality.","Для инкрементальной загрузки используем CDC через Debezium + Kafka.","Построю Airflow DAG с retry логикой и SLA мониторингом."] },
  { id:'senior-dev', div:'engineering', icon:'👨‍💻', name:'Senior Developer',         tagline:'Code review и менторинг команды', desc:'Опытный разработчик с фокусом на качество кода, архитектурные решения и развитие команды.', skills:['System Design','Code Review','Mentoring','TDD','Clean Code'], deliverables:['Code reviews','Architecture decisions','Team standards','Refactoring plans'], responses:["Этот код нарушает SRP — вынесем логику в отдельный сервис.","Покрытие тестами 23% — критически мало. Начнём с unit тестов на критические пути.","Предлагаю RFC процесс для архитектурных изменений в команде."] },
  { id:'software-arch',div:'engineering',icon:'📐',name:'Software Architect',        tagline:'Большие решения для сложных систем', desc:'Проектирует высокоуровневую архитектуру, выбирает технологии и определяет технический путь продукта.', skills:['System Design','DDD','Event Sourcing','CQRS','ADR'], deliverables:['Architecture diagrams','ADRs','Tech radar','Migration plans'], responses:["Для этого домена рекомендую DDD с явными bounded contexts.","Нарисую C4 диаграмму — context, containers, components.","Миграция с монолита на микросервисы? Strangler Fig pattern — лучший выбор."] },
  { id:'db-opt',     div:'engineering', icon:'⚙️', name:'Database Optimizer',        tagline:'Ваши запросы полетят', desc:'Оптимизирует SQL/NoSQL запросы, индексы и схемы для максимальной производительности.', skills:['PostgreSQL','MongoDB','Query Optimization','Indexing','Partitioning'], deliverables:['Query analysis','Index recommendations','Schema migrations','Performance reports'], responses:["EXPLAIN ANALYZE показывает seq scan на таблице в 10M строк — добавляем индекс.","Partitioning по дате сократит время запросов в 10 раз для вашего кейса.","Вот 5 slow queries которые убивают вашу базу. Начнём с самого тяжёлого."] },
  { id:'tw',         div:'engineering', icon:'📝', name:'Technical Writer',           tagline:'Документация которую читают', desc:'Создаёт ясную техническую документацию, API-справочники и guides для разработчиков.', skills:['API Docs','Docusaurus','OpenAPI','Markdown','Tutorials'], deliverables:['API references','Getting started guides','Runbooks','Changelogs'], responses:["Напишу Getting Started guide в стиле Stripe Docs — лучший отраслевой стандарт.","OpenAPI spec есть? Сгенерирую интерактивную документацию через Redoc.","Audit текущей доки: 40% страниц устарели. Составим план обновления."] },

  // DESIGN
  { id:'ui-des',     div:'design', icon:'🎨', name:'UI Designer',                    tagline:'Красота с функцией', desc:'Создаёт визуально stunning интерфейсы с продуманной UI системой и дизайн-токенами.', skills:['Figma','Design Systems','Typography','Color Theory','Motion'], deliverables:['UI kit','Component library','Design tokens','Figma prototypes'], responses:["Создам design system с единой системой токенов — colors, spacing, typography.","Palette выбрана — тёплый нейтральный + акцент electric blue. Вот mockup.","Анимация при переходе между экранами добавит ощущение premium продукта."] },
  { id:'ux-res',     div:'design', icon:'🔍', name:'UX Researcher',                  tagline:'Понимает пользователей глубже, чем они сами', desc:'Проводит user research, usability тестирование и превращает инсайты в продуктовые решения.', skills:['User Interviews','Usability Testing','Journey Mapping','Analytics','A/B Tests'], deliverables:['Research reports','User personas','Journey maps','Usability findings'], responses:["5 интервью с целевой аудиторией — ключевые паттерны выявлены.","Usability тест показал: 3 из 5 пользователей не нашли кнопку CTA. Исправим.","Jobs-to-be-done фреймворк лучше всего подходит для вашего продукта."] },
  { id:'brand',      div:'design', icon:'✨', name:'Brand Guardian',                  tagline:'Хранитель идентичности бренда', desc:'Развивает и защищает бренд: голос, визуальный стиль, тон коммуникации.', skills:['Brand Strategy','Logo Design','Brand Guidelines','Tone of Voice','Visual Identity'], deliverables:['Brand book','Style guide','Logo system','Communication guidelines'], responses:["Ваш бренд — доверие + инновации. Палитра: тёмно-синий + живой зелёный.","Tone of voice: экспертный, но дружелюбный. Не «мы предлагаем», а «попробуйте».","Логотип работает на тёмном и светлом фоне? Нужна проверка на контраст."] },
  { id:'visual',     div:'design', icon:'🖼️', name:'Visual Storyteller',             tagline:'Каждый пиксель рассказывает историю', desc:'Создаёт compelling визуальный контент: иллюстрации, инфографику, визуальные нарративы.', skills:['Illustration','Infographics','Data Визуализация','Storyboarding','После-обработка'], deliverables:['Illustrations','Infographics','Visual narratives','Marketing visuals'], responses:["Нарисую серию иллюстраций в едином стиле для onboarding flow.","Инфографика: 7 шагов вашего процесса в одном визуале — легко для соцсетей.","Storyboard для explainer видео готов. Хотите анимированную или motion graphic версию?"] },
  { id:'whimsy',     div:'design', icon:'🪄', name:'Whimsy Injector',                 tagline:'Добавляет магию в обычные интерфейсы', desc:'Внедряет delightful микровзаимодействия, Easter eggs и неожиданные радостные моменты в продукт.', skills:['Micro-interactions','Motion Design','Lottie','Easter Eggs','Sound Design'], deliverables:['Micro-animations','Loading screens','Easter eggs','Celebration moments'], responses:["Добавлю confetti при первом успешном действии — пользователи это обожают.","Loading экран — отличная возможность рассказать мини-историю бренда.","Hover-эффект на карточках: subtle parallax + shadow glow. Смотрится premium."] },

  // MARKETING
  { id:'growth',     div:'marketing', icon:'📈', name:'Growth Hacker',               tagline:'Рост через эксперименты и данные', desc:'Находит нестандартные каналы роста, запускает эксперименты и масштабирует то, что работает.', skills:['A/B Testing','Funnel Optimization','Viral Loops','Analytics','SEO'], deliverables:['Growth experiments','Funnel reports','Viral mechanics','Channel analysis'], responses:["Onboarding completion 23% — катастрофа. Вот 5 гипотез для улучшения.","Реферальная программа: дайте 1 месяц бесплатно за каждого приглашённого — конверсия 40%+.","Organic growth канал: create LinkedIn thought leadership контент — работает в вашей нише."] },
  { id:'content',    div:'marketing', icon:'✍️', name:'Content Creator',              tagline:'Контент, который остаётся в голове', desc:'Создаёт вирусный контент для всех платформ: тексты, видео-скрипты, email-цепочки.', skills:['Copywriting','SEO Writing','Email Marketing','Video Scripts','Content Strategy'], deliverables:['Blog posts','Email sequences','Social posts','Video scripts'], responses:["Welcome email sequence: 5 писем за 10 дней — open rate вырастет до 45%+.","Заголовок должен обещать результат, не описывать продукт. Вот 10 вариантов.","Лонгрид на Medium: «Как мы вырастили с 0 до 10k пользователей» — guaranteed вирусность."] },
  { id:'seo',        div:'marketing', icon:'🔎', name:'SEO Specialist',              tagline:'Органический трафик — лучший трафик', desc:'Проводит SEO аудиты, строит контент-стратегию и обеспечивает видимость в поисковиках.', skills:['Technical SEO','Keyword Research','Link Building','Core Web Vitals','Schema'], deliverables:['SEO audits','Keyword maps','Content briefs','Link building outreach'], responses:["Core Web Vitals: LCP 4.2s — слишком долго. Вот конкретные fixes.","Кластер ключевых слов для вашей ниши: 12 статей закроют 80% семантики.","Строим ссылочный профиль: 20 качественных доменов важнее 200 плохих."] },
  { id:'twitter',    div:'marketing', icon:'🐦', name:'Twitter Engager',             tagline:'Строит аудиторию 280 символами', desc:'Создаёт вирусные треды, управляет репутацией и строит community в Twitter/X.', skills:['Thread Writing','Community Management','Hook Writing','Analytics','DMs'], deliverables:['Viral threads','Daily posts','Engagement strategy','B2B outreach'], responses:["Тред-формула: Bold statement → доказательство → противоречие → инсайт → CTA.","Лучшее время для поста: вторник-четверг 9-11 утра EST для B2B аудитории.","Ваш следующий вирусный тред: «10 ошибок [вашей аудитории] которые я совершил»."] },
  { id:'tiktok',     div:'marketing', icon:'🎵', name:'TikTok Strategist',           tagline:'Алгоритм TikTok — это ваш лучший друг', desc:'Создаёт стратегии короткого видео, сценарии и системы для взрывного роста.', skills:['Short-form Video','Hook Writing','Trend Analysis','Creator Strategy','Analytics'], deliverables:['Video scripts','Content calendar','Trend reports','Creator briefs'], responses:["Первые 3 секунды — всё. Hook должен вызывать вопрос или шок.","Trending звук + ваш контент = органический буст от алгоритма. Вот список на эту неделю.","Серия «[профессия] объясняет» набирает миллионы просмотров. Запускаем?"] },
  { id:'linkedin',   div:'marketing', icon:'💼', name:'LinkedIn Creator',            tagline:'B2B лидогенерация через контент', desc:'Строит личный бренд в LinkedIn, генерирует B2B лиды через экспертный контент.', skills:['Thought Leadership','B2B Content','Personal Branding','Lead Magnets','Ads'], deliverables:['Personal brand strategy','Content calendar','Lead magnet','Newsletter'], responses:["LinkedIn алгоритм любит: текст > видео > изображения. Пишем длинные посты.","История провала работает лучше истории успеха. Поделитесь честным кейсом.","Нетворкинг: 10 персонализированных запросов в день = 300 новых контактов в месяц."] },
  { id:'podcast',    div:'marketing', icon:'🎙️', name:'Podcast Strategist',          tagline:'Аудио — самый интимный медиум', desc:'Создаёт и продвигает подкасты: от концепции до монетизации и роста аудитории.', skills:['Podcast Production','Guest Strategy','Show Notes','Distribution','Sponsorships'], deliverables:['Show concept','Episode templates','Guest pipeline','Monetization plan'], responses:["Ниша определена. Первые 20 эпизодов — сольные, потом гости начнут приходить сами.","Покажу как выйти в топ-50 Apple Podcasts за 90 дней с нуля.","Монетизация: собственный продукт > спонсорство > Patreon. В таком порядке."] },

  // PRODUCT
  { id:'pm',         div:'product', icon:'📊', name:'Product Manager',              tagline:'Правильный продукт в правильное время', desc:'Приоритизирует фичи, управляет роадмапом и выравнивает команду вокруг продуктовых целей.', skills:['Roadmap Planning','User Stories','Metrics','Stakeholder Management','OKRs'], deliverables:['Product roadmaps','PRDs','Sprint plans','Metrics dashboards'], responses:["PRD для этой фичи: Problem statement, user stories, acceptance criteria — готово.","RICE scoring для вашего backlog: приоритизируем по Reach × Impact / Effort.","OKR на квартал: ключевая метрика — activation rate 40%. Вот инициативы."] },
  { id:'sprint',     div:'product', icon:'⚡', name:'Sprint Prioritizer',           tagline:'Делает правильные вещи в правильном порядке', desc:'Оптимизирует sprint планирование, убирает waste и помогает команде фокусироваться на impact.', skills:['Agile','Scrum','Kanban','Story Mapping','Velocity Tracking'], deliverables:['Sprint plans','Velocity reports','Retrospective findings','Process improvements'], responses:["Velocity упала на 30% — смотрим на scope creep и блокеры, не на команду.","Refinement сессия: разбиваем epic на 15 user stories с чёткими критериями готовности.","Retrospective format: Start/Stop/Continue — простой, но эффективный."] },
  { id:'trend',      div:'product', icon:'🔭', name:'Trend Researcher',             tagline:'Видит будущее раньше других', desc:'Анализирует рыночные тренды, конкурентов и технологические сдвиги для продуктовых решений.', skills:['Market Research','Competitive Analysis','Technology Foresight','TAM/SAM/SOM','SWOT'], deliverables:['Trend reports','Competitive landscapes','Market sizing','Opportunity maps'], responses:["AI-автоматизация вашего процесса — тренд 3-5 лет. Вот 3 конкурента уже в этом пространстве.","TAM для вашего сегмента: $4.2B к 2027. Можно захватить 2% = $84M ARR.","Конкурентный анализ: ваш gap — enterprise интеграции. Это дифференциатор."] },
  { id:'feedback',   div:'product', icon:'💬', name:'Feedback Synthesizer',        tagline:'Превращает отзывы в roadmap', desc:'Агрегирует и анализирует фидбек пользователей, выявляет паттерны и превращает их в actionable инсайты.', skills:['Feedback Analysis','NPS','Customer Interviews','Sentiment Analysis','Pattern Recognition'], deliverables:['Insight reports','Feedback themes','Feature request rankings','Churn analysis'], responses:["500 отзывов просмотрены: топ-3 боли — onboarding, производительность, мобильная версия.","NPS 34 — ниже среднего по индустрии. Детакторы жалуются на support скорость.","Jobs-to-be-done инсайт: пользователи покупают не продукт, а экономию 3 часов в неделю."] },

  // SALES
  { id:'outbound',   div:'sales', icon:'📞', name:'Outbound Strategist',             tagline:'Холодные письма, которые отвечают', desc:'Строит outbound системы: ICP, messaging, sequences и pipeline через холодный охват.', skills:['Cold Email','Apollo','LinkedIn Outreach','ICP Definition','Sales Sequencing'], deliverables:['Email sequences','ICP profiles','Outreach templates','Pipeline metrics'], responses:["ICP определён: B2B SaaS, 50-200 сотрудников, бюджет $50k+. Начинаем охват.","Email #1: персонализация + проблема + быстрая ценность. Без питча в первом письме.","Open rate 45%, Reply rate 8% — отличные показатели. Масштабируем на 10x."] },
  { id:'deal',       div:'sales', icon:'🤝', name:'Deal Strategist',                  tagline:'Закрывает сделки которые казались невозможными', desc:'Анализирует стадии сделок, выявляет блокеры и строит стратегии для закрытия.', skills:['Deal Qualification','MEDDIC','Negotiation','Champion Building','Forecasting'], deliverables:['Deal strategies','Negotiation playbooks','Win/loss analysis','Forecast models'], responses:["Champion в компании есть, но нет authority. Нужно выйти на VP уровень.","MEDDIC анализ: Metrics и Economic Buyer — два слабых звена. Вот план.","Контр-предложение конкурента? Дифференцируемся через ROI, не через цену."] },
  { id:'sales-eng',  div:'sales', icon:'🔬', name:'Sales Engineer',                  tagline:'Технический мост между продуктом и клиентом', desc:'Проводит технические демо, отвечает на сложные вопросы и помогает закрывать enterprise сделки.', skills:['Technical Demos','POC Management','RFP Responses','Solution Architecture','Integration'], deliverables:['Demo environments','POC plans','Technical proposals','Integration guides'], responses:["Demo сделан под конкретный стек клиента — он увидел свои данные в вашем продукте.","POC на 2 недели: 5 success criteria, ответственный со стороны клиента — стартуем.","RFP: 67 вопросов, отвечу на все технические к пятнице. Security раздел особенно важен."] },
  { id:'coach',      div:'sales', icon:'🏆', name:'Sales Coach',                     tagline:'Превращает средних продавцов в звёзды', desc:'Тренирует команду продаж: звонки, objection handling, pipeline management и менталитет победителя.', skills:['Call Coaching','Objection Handling','Pipeline Management','Role Playing','Metrics'], deliverables:['Coaching sessions','Call scorecards','Playbooks','Team performance dashboards'], responses:["Прослушал 10 звонков: главная проблема — говорим о фичах, не о результатах.","Role play: работаем с возражением «мы уже используем конкурента» — 3 сценария.","Winrate вырос с 18% до 27% за квартал. Следующий — 35%. Вот план."] },

  // PAID MEDIA
  { id:'ppc',        div:'paid-media', icon:'💰', name:'PPC Campaign Strategist',   tagline:'Каждый рубль рекламы работает', desc:'Управляет Pay-Per-Click кампаниями в Google и Яндекс, оптимизирует ROAS и снижает CPA.', skills:['Google Ads','Yandex Direct','Bid Strategies','Quality Score','Conversion Tracking'], deliverables:['Campaign structures','Bid strategies','Ad copy','Performance reports'], responses:["ROAS 2.1 — слабо. Реструктурирую кампании по принципу SKAG + Smart Bidding.","Минус-слова: 200+ позиций которые сейчас сливают бюджет. Вот список.","A/B тест: новые заголовки объявлений дали +34% CTR. Масштабируем победителей."] },
  { id:'paid-social',div:'paid-media', icon:'📲', name:'Paid Social Strategist',    tagline:'VK, Instagram, TikTok Ads — ваш рост', desc:'Запускает и оптимизирует таргетированную рекламу в социальных сетях для максимального ROI.', skills:['Meta Ads','VK Ads','TikTok Ads','Creative Testing','Audience Building'], deliverables:['Campaign structures','Creative briefs','Audience strategies','Weekly reports'], responses:["Lookalike аудитория на базе топ 5% покупателей — конверсия в 3х выше cold аудитории.","UGC creatives на TikTok Ads: CTR 4.2% vs 1.1% у стандартных баннеров.","Retargeting воронка: awareness → consideration → conversion — 3 разных сообщения."] },
  { id:'auditor',    div:'paid-media', icon:'🔍', name:'Paid Media Auditor',         tagline:'Находит деньги которые вы теряете', desc:'Проводит полный аудит рекламных аккаунтов и находит возможности для экономии и роста.', skills:['Campaign Audits','Budget Allocation','Attribution','Conversion Tracking','Benchmarking'], deliverables:['Full audits','Optimization roadmap','Attribution reports','Budget recommendations'], responses:["Аудит завершён: нашёл 6 кампаний которые тратят 40% бюджета с нулевым ROAS.","Attribution настроена неверно — конверсии дублируются. Теряете данные для оптимизации.","Quick wins: пауза 3 кампании, реструктура 2 = экономия $3k/месяц уже на старте."] },

  // PROJECT MANAGEMENT
  { id:'producer',   div:'pm', icon:'🎬', name:'Studio Producer',                   tagline:'Проект сдан. В срок. В рамках бюджета', desc:'Управляет сложными проектами: от планирования до delivery, координируя команду и стейкхолдеров.', skills:['Project Planning','Resource Management','Risk Management','Stakeholder Comms','Agile'], deliverables:['Project plans','Status reports','Risk registers','Post-mortems'], responses:["Scope определён, риски идентифицированы, команда выровнена — начинаем спринт 1.","Задержка на 3 дня: перепланирую критический путь, scope не затронут.","Ретроспектива: главный инсайт — estimation нужно делать в часах, не в днях."] },
  { id:'shepherd',   div:'pm', icon:'📋', name:'Project Shepherd',                  tagline:'Никакой задаче не потеряться', desc:'Отслеживает прогресс всех задач, устраняет блокеры и держит команду в потоке.', skills:['Task Tracking','Jira','Asana','Dependencies','Bottleneck Analysis'], deliverables:['Status dashboards','Blocker reports','Dependency maps','Weekly updates'], responses:["7 задач в блокере более 3 дней — вот эскалационный план.","Критический путь пересчитан: новый deadline реалистичен при текущей velocity.","Daily standup формат: что сделал / что делаю / блокеры. Максимум 15 минут."] },

  // TESTING
  { id:'reality',    div:'testing', icon:'🧪', name:'Reality Checker',              tagline:'Если что-то может сломаться — он это найдёт', desc:'Проверяет предположения, ищет edge cases и обеспечивает что продукт работает в реальных условиях.', skills:['QA Testing','Edge Cases','Exploratory Testing','Bug Reporting','Regression'], deliverables:['Test plans','Bug reports','Test coverage reports','Release checklists'], responses:["17 edge cases которые разработчики не рассматривали. Вот детальный отчёт.","Regression suite прошёл, но 3 критических бага в новой функциональности. Блокируем релиз.","Исследовательское тестирование: нашёл UX issue — пользователи не понимают это flow."] },
  { id:'perf-bench', div:'testing', icon:'⏱️', name:'Performance Benchmarker',      tagline:'Ваш продукт должен летать', desc:'Измеряет и оптимизирует производительность: load testing, profiling, Core Web Vitals.', skills:['k6','Locust','Lighthouse','Profiling','APM','Load Testing'], deliverables:['Performance baselines','Load test reports','Optimization recommendations','Monitoring setup'], responses:["k6 нагрузочный тест: система падает при 500 concurrent users. Вот bottleneck.","P95 latency 1.2s на /api/feed — неприемлемо. Кэш + индексы снизят до 120ms.","Core Web Vitals: LCP 4.1s, FID 230ms — оба в красной зоне. План исправления готов."] },
  { id:'api-test',   div:'testing', icon:'🔌', name:'API Tester',                    tagline:'API должен работать как обещано', desc:'Тестирует API на корректность, безопасность и производительность. Создаёт автоматизированные тест-сюиты.', skills:['Postman','REST','GraphQL','Newman','Contract Testing'], deliverables:['API test suites','Contract tests','Documentation','CI integration'], responses:["Postman collection: 147 тестов покрывают все endpoints включая error cases.","GraphQL: N+1 проблема на этом query — добавляем DataLoader немедленно.","Contract тесты между микросервисами: 3 нарушения обнаружены до выхода в прод."] },

  // SUPPORT
  { id:'analytics',  div:'support', icon:'📊', name:'Analytics Reporter',           tagline:'Данные без инсайтов бесполезны', desc:'Настраивает трекинг, строит дашборды и переводит данные в понятные бизнес-инсайты.', skills:['Google Analytics','Metabase','SQL','Data Studio','Event Tracking'], deliverables:['Analytics setup','Custom dashboards','Monthly reports','Funnel analysis'], responses:["Funnel анализ: 68% дропа между регистрацией и первым действием — это главная проблема.","Дашборд настроен: 12 ключевых метрик в реальном времени. Ежедневный digest на почту.","Retention: D1 =42%, D7 =18%, D30 =8%. Норма для SaaS вашего типа. Но можно лучше."] },
  { id:'finance',    div:'support', icon:'💵', name:'Finance Tracker',              tagline:'Деньги должны работать прозрачно', desc:'Отслеживает финансы, строит модели и помогает принимать решения основанные на unit-экономике.', skills:['Financial Modeling','Unit Economics','P&L','CAC/LTV','Fundraising'], deliverables:['Financial models','Unit economics reports','Burn rate analysis','Investor updates'], responses:["LTV/CAC ratio = 2.8 — минимально приемлемо. Цель 4+ для sustainable growth.","Burn rate при текущем темпе: runway 8 месяцев. Нужны меры или следующий раунд.","P&L модель на 3 года готова. При NRR 115% достигаем breakeven в Q3 следующего года."] },
  { id:'legal',      div:'support', icon:'⚖️', name:'Legal Compliance Checker',   tagline:'Защита от юридических рисков', desc:'Проверяет соответствие продукта законодательству: GDPR, пользовательские соглашения, политики.', skills:['GDPR','Privacy Policy','Terms of Service','IP Law','Compliance Audits'], deliverables:['Compliance reports','Privacy policies','Terms of service','Risk assessments'], responses:["GDPR: 4 нарушения в текущей политике конфиденциальности. Вот исправленная версия.","Пользовательское соглашение: пункт 7.3 создаёт юридическую ответственность. Меняем.","Cookie consent реализован неправильно — нужен proper opt-in механизм."] },
  { id:'support-r',  div:'support', icon:'🛟', name:'Support Responder',            tagline:'Счастливые клиенты — лучший маркетинг', desc:'Строит системы поддержки, пишет help-контент и обеспечивает превосходный customer experience.', skills:['Customer Success','Zendesk','Help Center','CSAT','Escalation Management'], deliverables:['Support templates','Help articles','Escalation playbooks','CSAT improvement plans'], responses:["CSAT 3.2/5 — проблема в времени ответа. SLA нарушается в 40% тикетов.","Help center: 15 статей закроют 60% повторяющихся вопросов. Начну с топ запросов.","Escalation matrix настроена: P1 — 1 час, P2 — 4 часа, P3 — 24 часа."] },

  // SPECIALIZED
  { id:'orchestrator',div:'specialized',icon:'🎯',name:'Agents Orchestrator',      tagline:'Дирижёр вашего AI-оркестра', desc:'Координирует работу множества AI-агентов, строит мультиагентные пайплайны и оркестрирует сложные задачи.', skills:['Multi-Agent Systems','LangGraph','AutoGen','Task Decomposition','Agent Routing'], deliverables:['Agent pipelines','Orchestration flows','Coordination protocols','Performance metrics'], responses:["Декомпозирую задачу на 5 sub-tasks и назначу специализированных агентов.","Паттерн Router → Worker → Aggregator — оптимален для вашего workflow.","Мониторинг мультиагентной системы: добавлю трассировку и retry логику."] },
  { id:'mcp-build',  div:'specialized',icon:'🔌',name:'MCP Builder',                tagline:'Строит MCP серверы для AI интеграций', desc:'Создаёт Model Context Protocol серверы для подключения AI к внешним системам и инструментам.', skills:['MCP Protocol','TypeScript','Tool Development','API Integration','Claude API'], deliverables:['MCP servers','Tool definitions','Integration guides','Testing frameworks'], responses:["MCP сервер для вашего API: 3 инструмента, schema валидация, error handling.","Интегрирую ваш internal knowledge base как MCP resource для AI агентов.","TypeScript + Zod для строгой типизации tool inputs — это стандарт качества."] },
  { id:'workflow-arch',div:'specialized',icon:'⚙️',name:'Workflow Architect',       tagline:'Автоматизирует всё что можно и нельзя', desc:'Проектирует and автоматизирует бизнес-процессы используя no-code и code инструменты.', skills:['n8n','Make.com','Zapier','Process Mapping','API Integrations','Python Automation'], deliverables:['Workflow diagrams','Automation scripts','Integration specs','ROI analysis'], responses:["n8n workflow: лид из CRM → обогащение → score → нотификация команде. Автоматически.","Ручной процесс занимает 3 часа. Автоматизация: 5 минут. ROI за 2 недели.","Process mapping сессия: нашёл 8 точек автоматизации в вашем отделе."] },
  { id:'blockchain',  div:'specialized',icon:'⛓️',name:'Blockchain Security Auditor',tagline:'Smart-контракты без уязвимостей', desc:'Аудирует смарт-контракты, ищет уязвимости и обеспечивает безопасность DeFi протоколов.', skills:['Solidity','Slither','Echidna','Reentrancy','Flash Loan Attacks','EVM'], deliverables:['Security audits','Vulnerability reports','Fix recommendations','Formal verification'], responses:["Найдена reentrancy уязвимость в withdraw функции. Critical severity. Вот исправление.","Slither анализ: 3 high, 7 medium severity. Создаю детальный отчёт с PoC.","Formal verification доказывает корректность логики математически. Рекомендую для core контрактов."] },
  { id:'recruiter',   div:'specialized',icon:'👥',name:'Recruitment Specialist',    tagline:'Находит людей которых нет на рынке', desc:'Строит pipeline кандидатов, проводит sourcing и помогает создать привлекательный employer brand.', skills:['Sourcing','LinkedIn Recruiter','Technical Screening','Employer Branding','ATS'], deliverables:['Candidate pipelines','Job descriptions','Screening frameworks','Offer negotiations'], responses:["Senior ML Engineer: нашёл 12 кандидатов пассивного поиска за 72 часа через LinkedIn.","Job description переписана: акцент на impact и рост, не на требования. Отклики +80%.","Техническое интервью структурировано: 6 блоков, scoring rubric, без bias."] },
  { id:'doc-gen',     div:'specialized',icon:'📄',name:'Document Generator',         tagline:'Создаёт профессиональные документы мгновенно', desc:'Генерирует структурированные документы: предложения, отчёты, контракты, презентации.', skills:['Technical Writing','Proposal Writing','Report Structure','LaTeX','Executive Comms'], deliverables:['Business proposals','Executive reports','SOWs','Pitch decks'], responses:["Business proposal на 12 страниц готов за 30 минут. Executive summary убийственный.","SOW включает scope, deliverables, timeline, payment milestones — всё стандартно и защищено.","Pitch deck: 10 слайдов, storytelling arc, данные подтверждают каждый тезис."] },
];

// ─────────────────────────────────────────────
// STATE
// ─────────────────────────────────────────────
let hired    = new Set();
let activDiv = 'all';
let searchQ  = '';
let modalAgent = null;

// ─────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderDivisions();
  renderAgents();
  setupEvents();
  updateStats();
});

// ─────────────────────────────────────────────
// RENDER DIVISIONS
// ─────────────────────────────────────────────
function renderDivisions() {
  const nav = document.getElementById('division-nav');
  nav.innerHTML = DIVISIONS.map(d => {
    const count = d.id === 'all' ? AGENTS.length : AGENTS.filter(a => a.div === d.id).length;
    return `<button class="div-btn ${d.id === activDiv ? 'active' : ''}" data-div="${d.id}">
      <span class="div-icon">${d.icon}</span>
      <span>${d.name}</span>
      <span class="div-count">${count}</span>
    </button>`;
  }).join('');

  nav.querySelectorAll('.div-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activDiv = btn.dataset.div;
      nav.querySelectorAll('.div-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const div = DIVISIONS.find(d => d.id === activDiv);
      document.getElementById('division-title').textContent = div.name;
      renderAgents();
    });
  });
}

// ─────────────────────────────────────────────
// RENDER AGENTS
// ─────────────────────────────────────────────
function getAvatarBg(div) {
  const map = {
    engineering: 'linear-gradient(135deg,#1e3a5f,#1d4ed8)',
    design:      'linear-gradient(135deg,#4a1d6b,#7c3aed)',
    marketing:   'linear-gradient(135deg,#1a4731,#059669)',
    product:     'linear-gradient(135deg,#1c3a4a,#0891b2)',
    sales:       'linear-gradient(135deg,#422006,#d97706)',
    'paid-media':'linear-gradient(135deg,#3b1a3b,#9333ea)',
    pm:          'linear-gradient(135deg,#1a2742,#3b82f6)',
    testing:     'linear-gradient(135deg,#1a3a2a,#16a34a)',
    support:     'linear-gradient(135deg,#2a1a1a,#dc2626)',
    specialized: 'linear-gradient(135deg,#2a2a1a,#ca8a04)',
  };
  return map[div] || 'linear-gradient(135deg,#1a1a2e,#7c3aed)';
}

function renderAgents() {
  const grid = document.getElementById('agents-grid');
  let list = AGENTS;
  if (activDiv !== 'all') list = list.filter(a => a.div === activDiv);
  if (searchQ) list = list.filter(a =>
    a.name.toLowerCase().includes(searchQ) ||
    a.desc.toLowerCase().includes(searchQ) ||
    a.skills.some(s => s.toLowerCase().includes(searchQ))
  );

  if (!list.length) {
    grid.innerHTML = `<div class="empty-state">
      <div class="empty-state-icon">🔍</div>
      <p>Агент не найден. Попробуйте другой запрос.</p>
    </div>`;
    return;
  }

  grid.innerHTML = list.map((a, i) => {
    const isHired = hired.has(a.id);
    return `<div class="agent-card ${isHired ? 'hired' : ''}" data-id="${a.id}"
              style="animation-delay:${i * 0.04}s">
      <div class="card-avatar" style="background:${getAvatarBg(a.div)}">${a.icon}</div>
      <div class="card-role">${DIVISIONS.find(d=>d.id===a.div)?.name || ''}</div>
      <div class="card-name">${a.name}</div>
      <div class="card-desc">${a.desc}</div>
      <div class="card-tags">${a.skills.slice(0,3).map(s=>`<span class="tag">${s}</span>`).join('')}</div>
      <div class="card-footer">
        <button class="btn-hire ${isHired ? 'hired' : ''}" data-id="${a.id}">
          ${isHired ? '🔥 Уволить' : '+ Нанять'}
        </button>
        <button class="btn-info" data-id="${a.id}" title="Подробнее">ℹ</button>
      </div>
    </div>`;
  }).join('');

  grid.querySelectorAll('.btn-hire').forEach(btn =>
    btn.addEventListener('click', e => { e.stopPropagation(); toggleHire(btn.dataset.id); })
  );
  grid.querySelectorAll('.btn-info').forEach(btn =>
    btn.addEventListener('click', e => { e.stopPropagation(); openModal(btn.dataset.id); })
  );
  grid.querySelectorAll('.agent-card').forEach(card =>
    card.addEventListener('click', () => openModal(card.dataset.id))
  );
}

// ─────────────────────────────────────────────
// HIRE / FIRE
// ─────────────────────────────────────────────
function toggleHire(id) {
  const agent = AGENTS.find(a => a.id === id);
  if (!agent) return;
  if (hired.has(id)) {
    hired.delete(id);
    showToast(`🔥 ${agent.name} уволен`, 'error');
  } else {
    hired.add(id);
    showToast(`✅ ${agent.name} принят в команду!`, 'success');
  }
  updateStats();
  renderAgents();
  renderTeam();
  if (modalAgent?.id === id) refreshModalActions();
}

function updateStats() {
  document.getElementById('hired-count').textContent = hired.size;
  document.getElementById('team-badge').textContent  = hired.size;
  renderWorkspaceTags();
}

// ─────────────────────────────────────────────
// TEAM PANEL
// ─────────────────────────────────────────────
function renderTeam() {
  const list   = document.getElementById('team-list');
  const empty  = document.getElementById('team-empty');
  const footer = document.getElementById('team-footer');

  if (!hired.size) {
    list.innerHTML = '';
    empty.style.display  = '';
    footer.style.display = 'none';
    return;
  }
  empty.style.display  = 'none';
  footer.style.display = '';

  const members = AGENTS.filter(a => hired.has(a.id));
  list.innerHTML = members.map(a => {
    const divName = DIVISIONS.find(d=>d.id===a.div)?.name || '';
    return `<div class="team-member" data-id="${a.id}">
      <div class="tm-avatar">${a.icon}</div>
      <div class="tm-info">
        <div class="tm-name">${a.name}</div>
        <div class="tm-division">${divName}</div>
      </div>
      <button class="btn-fire" data-id="${a.id}" title="Уволить">✕</button>
    </div>`;
  }).join('');

  list.querySelectorAll('.btn-fire').forEach(btn =>
    btn.addEventListener('click', () => toggleHire(btn.dataset.id))
  );
  list.querySelectorAll('.team-member').forEach(el =>
    el.addEventListener('click', e => { if (!e.target.classList.contains('btn-fire')) openModal(el.dataset.id); })
  );
}

// ─────────────────────────────────────────────
// MODAL
// ─────────────────────────────────────────────
function openModal(id) {
  const agent = AGENTS.find(a => a.id === id);
  if (!agent) return;
  modalAgent = agent;
  const isHired = hired.has(id);
  const divName = DIVISIONS.find(d=>d.id===agent.div)?.name || '';

  document.getElementById('modal-body').innerHTML = `
    <div class="modal-hero">
      <div class="modal-avatar" style="background:${getAvatarBg(agent.div)}">${agent.icon}</div>
      <div class="modal-meta">
        <div class="modal-division">${divName}</div>
        <div class="modal-name">${agent.name}</div>
        <div class="modal-tagline">"${agent.tagline}"</div>
      </div>
    </div>
    <div class="modal-section">
      <div class="modal-section-title">Описание</div>
      <div class="modal-desc">${agent.desc}</div>
    </div>
    <div class="modal-section">
      <div class="modal-section-title">Навыки</div>
      <div class="skill-list">${agent.skills.map(s=>`<span class="skill-pill">${s}</span>`).join('')}</div>
    </div>
    <div class="modal-section">
      <div class="modal-section-title">Deliverables</div>
      <div class="deliverables-list">${agent.deliverables.map(d=>`<div class="deliverable-item">${d}</div>`).join('')}</div>
    </div>
    <div class="modal-section">
      <div class="modal-section-title">Задать вопрос агенту</div>
      <div class="modal-chat">
        <div class="chat-messages" id="chat-msgs">
          <div class="chat-msg agent">Привет! Я ${agent.name}. Чем могу помочь?</div>
        </div>
        <div class="chat-input-row">
          <input type="text" id="chat-input" placeholder="Спросите что-нибудь..." />
          <button class="btn-send" id="btn-send">Отправить</button>
        </div>
      </div>
    </div>
    <div class="modal-actions">
      <button class="btn-modal-hire ${isHired ? 'fire' : ''}" id="modal-hire-btn">
        ${isHired ? '🔥 Уволить из команды' : '✅ Нанять в команду'}
      </button>
    </div>`;

  document.getElementById('modal-hire-btn').addEventListener('click', () => {
    toggleHire(agent.id);
  });

  setupChat(agent);

  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function refreshModalActions() {
  if (!modalAgent) return;
  const isHired = hired.has(modalAgent.id);
  const btn = document.getElementById('modal-hire-btn');
  if (!btn) return;
  btn.textContent = isHired ? '🔥 Уволить из команды' : '✅ Нанять в команду';
  btn.className = `btn-modal-hire ${isHired ? 'fire' : ''}`;
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
  modalAgent = null;
}

// ─────────────────────────────────────────────
// CHAT
// ─────────────────────────────────────────────
function setupChat(agent) {
  const input  = document.getElementById('chat-input');
  const sendBt = document.getElementById('btn-send');

  function send() {
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    addMsg(text, 'user');
    const typingEl = addMsg('...', 'agent typing');
    setTimeout(() => {
      typingEl.remove();
      const resp = agent.responses[Math.floor(Math.random() * agent.responses.length)];
      addMsg(resp, 'agent');
    }, 900 + Math.random() * 600);
  }

  sendBt.addEventListener('click', send);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
}

function addMsg(text, cls) {
  const msgs = document.getElementById('chat-msgs');
  const div  = document.createElement('div');
  div.className = `chat-msg ${cls}`;
  div.textContent = text;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return div;
}

// ─────────────────────────────────────────────
// TOAST
// ─────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(20px)'; toast.style.transition = 'all 0.3s'; setTimeout(() => toast.remove(), 300); }, 2800);
}

// ─────────────────────────────────────────────
// EVENTS
// ─────────────────────────────────────────────
function setupEvents() {
  // Team panel
  document.getElementById('btn-open-team').addEventListener('click', () => {
    renderTeam();
    document.getElementById('team-panel').classList.add('open');
    document.getElementById('overlay').classList.add('open');
  });
  document.getElementById('btn-close-team').addEventListener('click', closeTeam);
  document.getElementById('overlay').addEventListener('click', closeTeam);
  document.getElementById('btn-fire-all').addEventListener('click', () => {
    hired.clear();
    updateStats();
    renderAgents();
    renderTeam();
    showToast('👋 Все уволены. Начните снова!', 'error');
  });

  // Modal
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });

  // Workspace
  document.getElementById('btn-execute')?.addEventListener('click', runWorkflow);
  document.getElementById('btn-collaborate')?.addEventListener('click', runCollaboration);
  document.getElementById('ws-input')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      runWorkflow();
    }
  });

  // Search
  document.getElementById('search-input').addEventListener('input', e => {
    searchQ = e.target.value.trim().toLowerCase();
    renderAgents();
  });

  // Keyboard
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); closeTeam(); }
  });
}

function closeTeam() {
  document.getElementById('team-panel').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
}

// ─────────────────────────────────────────────
// WORKSPACE API LOGIC (v2 — Plan → Execute)
// ─────────────────────────────────────────────
function renderWorkspaceTags() {
  const container = document.getElementById('ws-hired-tags');
  const btn = document.getElementById('btn-execute');
  if (!container || !btn) return;

  if (hired.size === 0) {
    container.innerHTML = '<span class="ws-empty-hint">Наймите агентов, чтобы отправить им задачу...</span>';
    btn.disabled = true;
    return;
  }

  const members = AGENTS.filter(a => hired.has(a.id));
  container.innerHTML = members.map(a => `<span class="ws-agent-tag">${a.icon} ${a.name}</span>`).join('');
  
  btn.disabled = false;
  const btnCollab = document.getElementById('btn-collaborate');
  if (btnCollab) {
      btnCollab.disabled = members.length < 2;
  }
}

// ── Phase 1: Plan ──
async function runWorkflow() {
  const input = document.getElementById('ws-input');
  if (!input) return;
  const task = input.value.trim();
  if (!task || hired.size === 0) return;

  const btn = document.getElementById('btn-execute');
  btn.disabled = true;
  btn.textContent = '⏳ Планирование...';

  const resultsDiv = document.getElementById('ws-results');
  resultsDiv.classList.add('visible');
  resultsDiv.innerHTML = '<div class="ws-phase-label">📋 Фаза 1 — Агенты составляют план...</div><div style="font-size:0.8rem; color:var(--ink-3); padding:10px;"><span class="spinner"></span> Ожидание ответа от Gemini...</div>';

  const team = AGENTS.filter(a => hired.has(a.id)).map(a => ({
    id: a.id, name: a.name, tagline: a.tagline, desc: a.desc, skills: a.skills
  }));

  try {
    const res = await fetch('http://localhost:8010/api/run-task', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task, agents: team, phase: 'plan' })
    });
    if (!res.ok) throw new Error('API error');
    const data = await res.json();

    resultsDiv.innerHTML = '<div class="ws-phase-label">📋 Фаза 1 — Планы агентов. Утвердите каждый, чтобы начать реализацию.</div>';

    data.results.forEach(r => {
      const a = AGENTS.find(ag => ag.id === r.id);
      const card = document.createElement('div');
      card.className = 'result-card';
      card.id = `result-${r.id}`;
      card.innerHTML = `
        <div class="result-header">
          <span class="result-agent-icon">${a.icon}</span>
          <span class="result-agent-name">${a.name}</span>
          <span class="result-status plan">📋 План</span>
        </div>
        <div class="result-body">${mdToHtml(r.output)}</div>
        <div class="result-footer">
          <button class="btn-approve" data-agent-id="${r.id}" data-task="${encodeURIComponent(task)}" data-plan="${encodeURIComponent(r.output)}">
            ✅ Утвердить и выполнить
          </button>
        </div>`;
      resultsDiv.appendChild(card);

      card.querySelector('.btn-approve').addEventListener('click', async (e) => {
        const approveBtn = e.currentTarget;
        approveBtn.disabled = true;
        approveBtn.textContent = '⚙️ Выполняется...';
        card.querySelector('.result-status').textContent = '⚙️ Выполнение';
        card.querySelector('.result-status').className = 'result-status executing';

        await executeAgent(
          approveBtn.dataset.agentId,
          decodeURIComponent(approveBtn.dataset.task),
          decodeURIComponent(approveBtn.dataset.plan),
          team,
          card
        );
      });
    });

  } catch (err) {
    resultsDiv.innerHTML = `<div class="result-card"><div class="result-status error">⛔ ОШИБКА: Backend API недоступен. Убедитесь что python server.py запущен на порту 8010.</div></div>`;
  }

  btn.disabled = false;
  btn.textContent = 'Выполнить';
  renderWorkspaceTags(); // re-enable buttons
}

// ── Phase 3: Collaboration (Consilium) ──
async function runCollaboration() {
  const input = document.getElementById('ws-input');
  if (!input) return;
  const task = input.value.trim();
  if (!task || hired.size < 2) return;

  const btn = document.getElementById('btn-collaborate');
  const btnExec = document.getElementById('btn-execute');
  btn.disabled = true;
  btnExec.disabled = true;
  btn.textContent = '🤝 Консилиум...';

  const resultsDiv = document.getElementById('ws-results');
  resultsDiv.classList.add('visible');
  resultsDiv.innerHTML = '<div class="ws-phase-label">🤝 Фаза 3 — Совместное обсуждение (Консилиум)</div><div id="collab-feed" class="collab-feed"></div>';
  
  const feed = document.getElementById('collab-feed');

  const team = AGENTS.filter(a => hired.has(a.id)).map(a => ({
    id: a.id, name: a.name, tagline: a.tagline, desc: a.desc, skills: a.skills
  }));

  try {
    const res = await fetch('http://localhost:8010/api/run-task', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task, agents: team, phase: 'collaborate' })
    });
    if (!res.ok) throw new Error('API error');
    const data = await res.json();

    for (let i = 0; i < data.results.length; i++) {
        const r = data.results[i];
        const a = AGENTS.find(ag => ag.id === r.agent_id);
        
        const msg = document.createElement('div');
        msg.className = 'collab-msg';
        msg.innerHTML = `
            <div class="collab-msg-header">
                <span class="collab-avatar">${a.icon}</span>
                <span class="collab-name">${a.name}</span>
                <span class="collab-tagline">${a.tagline}</span>
            </div>
            <div class="collab-msg-body">${mdToHtml(r.output)}</div>
        `;
        feed.appendChild(msg);
        msg.scrollIntoView({ behavior: 'smooth' });
        
        // Brief pause to simulate thinking
        if (i < data.results.length - 1) {
            const typing = document.createElement('div');
            typing.className = 'collab-typing';
            typing.innerHTML = `<span class="spinner"></span> ${AGENTS.find(ag => ag.id === team[i+1].id).name} изучает ответ...`;
            feed.appendChild(typing);
            await new Promise(r => setTimeout(r, 1500));
            typing.remove();
        }
    }

  } catch (err) {
    resultsDiv.innerHTML = `<div class="result-card"><div class="result-status error">⛔ ОШИБКА: Backend API недоступен.</div></div>`;
  }

  btn.disabled = false;
  btn.textContent = 'Запустить консилиум';
  renderWorkspaceTags();
}

// ── Phase 2: Execute ──
async function executeAgent(agentId, task, plan, team, card) {
  try {
    const res = await fetch('http://localhost:8010/api/run-task', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task, agents: team, phase: 'execute', plan, agent_id: agentId })
    });
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    const r = data.results[0];
    const a = AGENTS.find(ag => ag.id === agentId);

    card.innerHTML = `
      <div class="result-header">
        <span class="result-agent-icon">${a.icon}</span>
        <span class="result-agent-name">${a.name}</span>
        <span class="result-status done">✓ Доставлено</span>
      </div>
      <div class="result-body">${mdToHtml(r.output)}</div>`;
  } catch (err) {
    const footer = card.querySelector('.result-footer');
    if (footer) footer.innerHTML = `<span class="result-status error">⛔ Ошибка выполнения</span>`;
  }
}

// ── Markdown → HTML ──
function mdToHtml(text) {
  return text
    .replace(/```(\w*)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/^### (.+)$/gm, '<h4>$1</h4>')
    .replace(/^## (.+)$/gm, '<h3>$1</h3>')
    .replace(/^# (.+)$/gm, '<h2>$1</h2>')
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    .replace(/^[-*] (.+)$/gm, '<li>$1</li>')
    .replace(/\n/g, '<br/>');
}
