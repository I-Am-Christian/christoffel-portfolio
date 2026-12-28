// Multilingual portfolio interface. No external translation service or cookies.
// Some long-form career descriptions intentionally remain in English.
(() => {
const select=document.getElementById("portfolio-language");
if(!select)return;
const fields={
 navAbout:".nav a:nth-child(1)",navLessons:".nav a:nth-child(2)",navMethod:".nav a:nth-child(3)",
 navProjects:".nav a:nth-child(4)",navCareer:".nav a:nth-child(5)",navContact:".nav a:nth-child(6)",
 heroIntro:".hero .eyebrow",heroTitle:".hero h1",heroBody:".hero-lead",
 heroButton:".hero-actions a:first-child",heroProjects:".hero-actions a:nth-child(2)",
 businessKicker:".business-kicker",businessDescription:".business-description",businessLink:".business-link",
 aboutTitle:"#about h2",teachingTitle:"#tutoring .section-head h2",teachingDesc:"#tutoring .section-head>p",
 methodTitle:"#approach h2",projectsTitle:"#work .section-head h2",
 skillsTitle:"#skills h2",careerTitle:"#experience h2",creativeTitle:"#creative h2",contactTitle:"#contact h2",
 book:"#contact .contact-actions a:first-child",email:"#contact .contact-actions a:nth-child(2)",
 preplyLabel:".preply-sticky-top>div span",preplyButton:".preply-sticky-link",preplyFoot:".preply-sticky-footnote",
 spotlight:"#tutoring .tutoring-profile-intro h3",spotlightText:"#tutoring .tutoring-profile-intro p",
 spotlightButton:"#tutoring .tutoring-profile-intro a",preplyCert:".preply-sticky-highlight strong",
 services1:".service-card:nth-child(1) h3",services2:".service-card:nth-child(2) h3",
 services3:".service-card:nth-child(3) h3",services4:".service-card:nth-child(4) h3",
 services5:".service-card:nth-child(5) h3",services6:".service-card:nth-child(6) h3",
 step1:".approach-card:nth-child(1) h3",step2:".approach-card:nth-child(2) h3",
 step3:".approach-card:nth-child(3) h3",step4:".approach-card:nth-child(4) h3"
};
const nodes=Object.fromEntries(Object.entries(fields).map(([k,selector])=>[k,document.querySelector(selector)]));
const original=Object.fromEntries(Object.entries(nodes).map(([k,n])=>[k,n?(k==="heroTitle"?n.innerHTML:n.textContent):""]));
const dictionaries={
pt:{
 navAbout:"Sobre",navLessons:"Aulas",navMethod:"Método",navProjects:"Projetos",navCareer:"Experiência",navContact:"Contato ↗",
 heroIntro:"Olá, sou Christoffel · África do Sul",heroTitle:"Ensino idiomas.<br><em>Crio possibilidades.</em>",
 heroBody:"Sou professor de inglês, desenvolvedor de software e criador digital. Ajudo alunos a se comunicarem com confiança por meio de aulas pacientes e personalizadas.",
 heroButton:"Conheça minhas aulas ↗",heroProjects:"Explore meus projetos ↓",
 aboutTitle:"Professor, criador e aprendiz.",teachingTitle:"Inglês para a vida real.",teachingDesc:"Cada aluno aprende por um motivo diferente. As aulas são adaptadas aos seus objetivos e interesses.",
 methodTitle:"Estrutura sem pressão.",projectsTitle:"Projetos que desenvolvi.",skillsTitle:"Habilidades em várias áreas.",careerTitle:"Experiência e qualificações.",creativeTitle:"Sempre curioso. Sempre criando.",contactTitle:"Tem um objetivo? Vamos realizá-lo.",
 book:"Agende uma aula ↗",email:"Envie um e-mail ↗",preplyLabel:"Professor de inglês na Preply",preplyButton:"Conheça minhas aulas ↗",preplyFoot:"Preços e horários atualizados na Preply",preplyCert:"Professor profissional",
 spotlight:"Pronto para começar?",spotlightText:"Conheça meu perfil, veja os horários disponíveis e descubra se minhas aulas combinam com seus objetivos.",spotlightButton:"Ver perfil na Preply ↗",
 services1:"Conversação e confiança",services2:"Inglês profissional",services3:"Pronúncia e compreensão auditiva",services4:"Gramática, escrita e leitura",services5:"Preparação acadêmica",services6:"Cursos personalizados",
 step1:"Conhecer o aluno",step2:"Criar um plano útil",step3:"Praticar ativamente",step4:"Revisar e melhorar"
},
es:{
 navAbout:"Sobre mí",navLessons:"Clases",navMethod:"Método",navProjects:"Proyectos",navCareer:"Experiencia",navContact:"Contacto ↗",
 heroIntro:"Hola, soy Christoffel · Sudáfrica",heroTitle:"Enseño idiomas.<br><em>Creo posibilidades.</em>",
 heroBody:"Soy profesor de inglés, desarrollador de software y creador digital. Ayudo a mis alumnos a comunicarse con confianza mediante clases pacientes y personalizadas.",
 heroButton:"Descubre mis clases ↗",heroProjects:"Explora mis proyectos ↓",
 aboutTitle:"Profesor, creador y aprendiz.",teachingTitle:"Inglés para la vida real.",teachingDesc:"Cada estudiante tiene metas diferentes. Adapto las clases a lo que más te importa.",
 methodTitle:"Estructura sin estrés.",projectsTitle:"Cosas que he creado.",skillsTitle:"Habilidades multidisciplinares.",careerTitle:"Experiencia y formación.",creativeTitle:"Siempre curioso. Siempre creando.",contactTitle:"¿Tienes una meta? Hagámosla realidad.",
 book:"Reserva una clase ↗",email:"Escríbeme ↗",preplyLabel:"Profesor de inglés en Preply",preplyButton:"Descubre clases particulares ↗",preplyFoot:"Consulta precios y horarios en Preply",preplyCert:"Profesor profesional",
 spotlight:"¿Listo para aprender?",spotlightText:"Explora mi perfil de profesor, consulta la disponibilidad y descubre si mis clases son para ti.",spotlightButton:"Ver perfil en Preply ↗",
 services1:"Conversación y confianza",services2:"Inglés profesional",services3:"Pronunciación y comprensión oral",services4:"Gramática, escritura y lectura",services5:"Preparación académica",services6:"Cursos personalizados",
 step1:"Conocer al estudiante",step2:"Preparar un plan",step3:"Practicar activamente",step4:"Revisar y mejorar"
},
fr:{
 navAbout:"À propos",navLessons:"Cours",navMethod:"Méthode",navProjects:"Projets",navCareer:"Expérience",navContact:"Contact ↗",
 heroIntro:"Bonjour, je suis Christoffel · Afrique du Sud",heroTitle:"J'enseigne les langues.<br><em>Je crée des possibilités.</em>",
 heroBody:"Je suis professeur d'anglais, développeur et créateur numérique. J'aide les apprenants à communiquer avec confiance grâce à des cours patients et personnalisés.",
 heroButton:"Découvrir mes cours ↗",heroProjects:"Voir mes projets ↓",
 aboutTitle:"Enseignant, créateur et curieux.",teachingTitle:"L'anglais pour la vraie vie.",teachingDesc:"Chaque élève a ses propres objectifs. J'adapte les cours à ses besoins.",
 methodTitle:"Une méthode sans stress.",projectsTitle:"Mes réalisations.",skillsTitle:"Des compétences variées.",careerTitle:"Expérience et qualifications.",creativeTitle:"Toujours curieux. Toujours créatif.",contactTitle:"Un objectif en tête ? Réalisons-le.",
 book:"Réserver un cours ↗",email:"M'écrire ↗",preplyLabel:"Professeur d'anglais sur Preply",preplyButton:"Découvrir mes cours privés ↗",preplyFoot:"Tarifs et disponibilités sur Preply",preplyCert:"Professeur professionnel",
 spotlight:"Prêt à apprendre ?",spotlightText:"Consultez mon profil, les horaires disponibles et ma façon d'enseigner.",spotlightButton:"Voir mon profil Preply ↗",
 services1:"Conversation et confiance",services2:"Anglais professionnel",services3:"Prononciation et écoute",services4:"Grammaire, écriture et lecture",services5:"Préparation académique",services6:"Cours personnalisés",
 step1:"Comprendre l'élève",step2:"Créer un programme",step3:"Pratiquer activement",step4:"Réviser et progresser"
},
de:{
 navAbout:"Über mich",navLessons:"Unterricht",navMethod:"Methode",navProjects:"Projekte",navCareer:"Erfahrung",navContact:"Kontakt ↗",
 heroIntro:"Hallo, ich bin Christoffel · Südafrika",heroTitle:"Sprachen vermitteln.<br><em>Möglichkeiten schaffen.</em>",
 heroBody:"Ich bin Englischlehrer, Softwareentwickler und digitaler Kreativer. Mit geduldigem, individuellem Unterricht helfe ich Lernenden, sicherer zu kommunizieren.",
 heroButton:"Englischunterricht entdecken ↗",heroProjects:"Projekte ansehen ↓",
 aboutTitle:"Lehrer, Entwickler und Lernender.",teachingTitle:"Englisch fürs echte Leben.",teachingDesc:"Jeder lernt aus anderen Gründen. Ich passe den Unterricht an deine Ziele an.",
 methodTitle:"Struktur ohne Stress.",projectsTitle:"Meine Projekte.",skillsTitle:"Vielseitige Fähigkeiten.",careerTitle:"Erfahrung und Qualifikationen.",creativeTitle:"Immer neugierig. Immer kreativ.",contactTitle:"Ein Ziel vor Augen? Packen wir es an.",
 book:"Unterricht buchen ↗",email:"E-Mail senden ↗",preplyLabel:"Englischlehrer auf Preply",preplyButton:"Privatunterricht entdecken ↗",preplyFoot:"Aktuelle Preise und Zeiten auf Preply",preplyCert:"Professioneller Tutor",
 spotlight:"Bereit loszulegen?",spotlightText:"Entdecke mein Profil, verfügbare Zeiten und meinen Unterrichtsstil.",spotlightButton:"Preply-Profil ansehen ↗",
 services1:"Konversation & Selbstvertrauen",services2:"Business-Englisch",services3:"Aussprache & Hörverstehen",services4:"Grammatik, Schreiben & Lesen",services5:"Prüfungsvorbereitung",services6:"Individuelle Lernprogramme",
 step1:"Lernende kennenlernen",step2:"Lernplan entwickeln",step3:"Aktiv üben",step4:"Wiederholen & verbessern"
},
pl:{
 navAbout:"O mnie",navLessons:"Lekcje",navMethod:"Metoda",navProjects:"Projekty",navCareer:"Doświadczenie",navContact:"Kontakt ↗",
 heroIntro:"Cześć, jestem Christoffel · RPA",heroTitle:"Uczę języków.<br><em>Tworzę możliwości.</em>",
 heroBody:"Jestem nauczycielem angielskiego, programistą i twórcą cyfrowym. Pomagam uczniom mówić pewniej dzięki cierpliwym, indywidualnym lekcjom.",
 heroButton:"Poznaj moje lekcje ↗",heroProjects:"Zobacz projekty ↓",
 aboutTitle:"Nauczyciel, twórca i uczeń.",teachingTitle:"Angielski do prawdziwego życia.",teachingDesc:"Każdy uczeń ma inne cele. Dopasowuję lekcje do tego, co jest dla Ciebie ważne.",
 methodTitle:"Nauka bez stresu.",projectsTitle:"Moje projekty.",skillsTitle:"Różnorodne umiejętności.",careerTitle:"Doświadczenie i kwalifikacje.",creativeTitle:"Ciągle ciekawy. Ciągle tworzę.",contactTitle:"Masz cel? Zrealizujmy go.",
 book:"Zarezerwuj lekcję ↗",email:"Napisz do mnie ↗",preplyLabel:"Nauczyciel angielskiego na Preply",preplyButton:"Poznaj lekcje indywidualne ↗",preplyFoot:"Ceny i terminy na Preply",preplyCert:"Profesjonalny nauczyciel",
 spotlight:"Gotowy do nauki?",spotlightText:"Sprawdź mój profil, dostępne terminy i sposób prowadzenia lekcji.",spotlightButton:"Zobacz profil Preply ↗",
 services1:"Konwersacje i pewność siebie",services2:"Angielski biznesowy",services3:"Wymowa i słuchanie",services4:"Gramatyka, pisanie i czytanie",services5:"Przygotowanie akademickie",services6:"Kursy indywidualne",
 step1:"Poznanie ucznia",step2:"Plan nauki",step3:"Aktywna praktyka",step4:"Powtórki i rozwój"
},
af:{
 navAbout:"Oor my",navLessons:"Lesse",navMethod:"Metode",navProjects:"Projekte",navCareer:"Ervaring",navContact:"Kontak ↗",
 heroIntro:"Hallo, ek is Christoffel · Suid-Afrika",heroTitle:"Ek leer tale.<br><em>Ek skep moontlikhede.</em>",
 heroBody:"Ek is 'n Engelse tutor, sagtewareontwikkelaar en digitale skepper. Ek help leerders om met selfvertroue te kommunikeer deur geduldige, persoonlike lesse.",
 heroButton:"Ontdek my Engelse lesse ↗",heroProjects:"Bekyk my projekte ↓",
 aboutTitle:"Onderwyser, skepper en leerder.",teachingTitle:"Engels vir die regte lewe.",teachingDesc:"Elke leerder het unieke doelwitte. Ek pas die lesse aan by wat vir jou saak maak.",
 methodTitle:"Struktuur sonder stres.",projectsTitle:"My projekte.",skillsTitle:"Veelsydige vaardighede.",careerTitle:"Ervaring en kwalifikasies.",creativeTitle:"Altyd nuuskierig. Altyd besig om te skep.",contactTitle:"Het jy 'n doelwit? Kom ons bereik dit.",
 book:"Bespreek 'n les ↗",email:"Stuur 'n e-pos ↗",preplyLabel:"Engelse tutor op Preply",preplyButton:"Ontdek privaatlesse ↗",preplyFoot:"Sien huidige pryse en tye op Preply",preplyCert:"Professionele tutor",
 spotlight:"Gereed om te begin?",spotlightText:"Besoek my profiel, kyk na beskikbaarheid en sien of my lesse by jou pas.",spotlightButton:"Bekyk my Preply-profiel ↗",
 services1:"Gesprek en selfvertroue",services2:"Besigheidsengels",services3:"Uitspraak en luister",services4:"Grammatika, skryf en lees",services5:"Akademiese voorbereiding",services6:"Persoonlike kursusse",
 step1:"Leer die student ken",step2:"Bou 'n leerplan",step3:"Oefen aktief",step4:"Hersien en verbeter"
},
zh:{
 navAbout:"关于我",navLessons:"英语课程",navMethod:"教学方法",navProjects:"项目",navCareer:"经历",navContact:"联系 ↗",
 heroIntro:"你好，我是 Christoffel · 南非",heroTitle:"教授语言。<br><em>创造更多可能。</em>",
 heroBody:"我是一名英语教师、软件开发者和数字内容创作者。我通过耐心、个性化的课程，帮助学习者自信地用英语交流。",
 heroButton:"了解我的英语课程 ↗",heroProjects:"浏览我的项目 ↓",
 aboutTitle:"教师、创作者与终身学习者。",teachingTitle:"面向真实生活的英语。",teachingDesc:"每位学生的目标都不同。我会根据你的需求和兴趣设计课程。",
 methodTitle:"有结构，少压力。",projectsTitle:"我的项目。",skillsTitle:"跨领域技能。",careerTitle:"经历与资质。",creativeTitle:"保持好奇，持续创作。",contactTitle:"有目标吗？我们一起实现。",
 book:"预约课程 ↗",email:"发送邮件 ↗",preplyLabel:"Preply 英语教师",preplyButton:"了解一对一课程 ↗",preplyFoot:"在 Preply 查看最新价格和时间",preplyCert:"专业英语教师",
 spotlight:"准备好开始学习了吗？",spotlightText:"查看我的教师资料、可预约时间，并了解我的教学方式。",spotlightButton:"查看 Preply 主页 ↗",
 services1:"口语交流与自信",services2:"商务英语",services3:"发音与听力",services4:"语法、写作与阅读",services5:"学术及考试准备",services6:"个性化课程",
 step1:"了解学生",step2:"制定学习计划",step3:"积极练习",step4:"复习与进步"
}
};
for(const [locale, values] of Object.entries({"pt":["Minha empresa · África do Sul","Uma empresa independente de software e produtos digitais que cria ferramentas práticas para educadores, criadores e tarefas do dia a dia. Fundada para unir aprendizagem, tecnologia e desenvolvimento criativo.","Explore meu trabalho ↓"],"es":["Mi empresa · Sudáfrica","Una empresa independiente de software y productos digitales que crea herramientas prácticas para educadores, creadores y tareas cotidianas. La fundé para unir el aprendizaje, la tecnología y el desarrollo creativo.","Explora mi trabajo ↓"],"fr":["Mon entreprise · Afrique du Sud","Une entreprise indépendante de logiciels et de produits numériques qui crée des outils pratiques pour les enseignants, les créateurs et les tâches quotidiennes. Je l’ai fondée pour réunir apprentissage, technologie et création.","Découvrir mes projets ↓"],"de":["Mein Unternehmen · Südafrika","Ein unabhängiges Software- und Digitalproduktunternehmen, das praktische Werkzeuge für Lehrkräfte, Kreative und den Alltag entwickelt. Ich habe es gegründet, um Lernen, Technologie und kreative Entwicklung zu verbinden.","Meine Projekte entdecken ↓"],"pl":["Moja firma · Republika Południowej Afryki","Niezależna firma tworząca oprogramowanie i produkty cyfrowe, w tym praktyczne narzędzia dla nauczycieli, twórców i codziennych zadań. Założyłem ją, aby połączyć naukę, technologię i kreatywny rozwój.","Zobacz moje projekty ↓"],"af":["My maatskappy · Suid-Afrika","’n Onafhanklike sagteware- en digitaleprodukmaatskappy wat praktiese hulpmiddels vir opvoeders, skeppers en alledaagse take ontwikkel. Ek het dit gestig om leer, tegnologie en kreatiewe ontwikkeling bymekaar te bring.","Verken my werk ↓"],"zh":["我的公司 · 南非","一家独立的软件与数字产品公司，为教师、创作者和日常工作打造实用工具。我创立这家公司，希望将学习、技术与创意开发结合起来。","浏览我的项目 ↓"]})){
 Object.assign(dictionaries[locale],{businessKicker:values[0],businessDescription:values[1],businessLink:values[2]});
}
function apply(locale){
 const dict=dictionaries[locale]||{};
 for(const [key,node] of Object.entries(nodes)){
  if(!node)continue;
  const value=dict[key]??original[key];
  if(key==="heroTitle")node.innerHTML=value;
  else if(key==="preplyButton"){
   const link=node.querySelector("span");
   node.replaceChildren(document.createTextNode(value+" "),link||document.createElement("span"));
   if(!link)node.lastChild.textContent="↗";
  }
  else node.textContent=value;
 }
 document.documentElement.lang=locale;
 select.value=locale;
 const label=document.getElementById("language-label");
 if(label)label.textContent=({en:"Language",pt:"Idioma",es:"Idioma",fr:"Langue",de:"Sprache",pl:"Język",af:"Taal",zh:"语言"})[locale]||"Language";
 select.setAttribute("aria-label",label?.textContent||"Website language");
 document.title=locale==="en"?"Christoffel du Toit | English Tutor, Developer & Creator":
   "Christoffel du Toit | "+({pt:"Professor de inglês",es:"Profesor de inglés",fr:"Professeur d'anglais",de:"Englischlehrer",pl:"Nauczyciel angielskiego",af:"Engelse tutor",zh:"英语教师"}[locale]||"English Tutor");
 const params=new URLSearchParams(location.search);
 if(locale==="en")params.delete("lang");else params.set("lang",locale);
 const search=params.toString();
 history.replaceState(history.state,"",location.pathname+(search?"?"+search:"")+location.hash);
 try{localStorage.setItem("portfolio-language",locale)}catch{}
}
select.addEventListener("change",()=>apply(select.value));
let requested="en";
try{requested=new URLSearchParams(location.search).get("lang")||localStorage.getItem("portfolio-language")||navigator.language.slice(0,2)||"en"}catch{}
if(["en","pt","es","fr","de","pl","af","zh"].includes(requested))apply(requested);
else apply("en");
})();
