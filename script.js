const projects = {
  wine: {kicker:'01 / MACHINE LEARNING',title:'Predicting Wine Quality',description:'A machine learning project exploring how physicochemical properties relate to wine quality. The work combined exploratory statistics with regression and classification approaches, then compared model behaviour and visualised results.',contribution:'Statistical exploration, data preparation, model experimentation and comparison of regression and classification methods.',tools:['Python','Linear Regression','K-NN','SVM','Decision Trees','Bayes Classifier']},
  mobile: {kicker:'02 / DATA SCIENCE',title:'Mobile Price Clustering',description:'A clustering project exploring mobile phone price segments. Dimensionality reduction and unsupervised learning were used to investigate how devices group together and how those groups relate to the target price range.',contribution:'Exploratory analysis, PCA, clustering experiments and visual interpretation of segments.',tools:['Python','PCA','K-Means','t-SNE','K-Medoids']},
  estimacloud: {kicker:'03 / PRODUCT & DEVELOPMENT',title:'Estimacloud — OnePoint',description:'A cloud infrastructure pricing estimation tool built as part of a project with OnePoint. The solution combined a web interface, cloud price retrieval and a machine-learning component for invoice preparation.',contribution:'Product Owner and Python Developer. The original code is not publicly available because the tool is used by OnePoint.',tools:['Flutter','Python','Flask','Elasticsearch','Logstash','Random Forest']},
  netflix: {kicker:'04 / DATA VISUALISATION',title:'Japan Netflix Preferences',description:'A Tableau-based analysis of a Netflix dataset, exploring genre popularity, ratings, audience preferences and content characteristics to formulate recommendations for a hypothetical content strategy.',contribution:'Defined analytical questions, built visual explorations and translated findings into recommendations.',tools:['Tableau','Data Visualisation','Exploratory Analysis']},
  accenture: {kicker:'05 / BUSINESS ANALYTICS',title:'Accenture Consulting Case',description:'A group consulting simulation for an online sales platform expanding into Brazil. The analysis focused on sales, email campaign conversion and delivery performance to support stakeholder decisions.',contribution:'Analysed business questions from multiple stakeholder perspectives and developed data-driven reporting recommendations.',tools:['Data Analysis','Business Reporting','Data Visualisation','Consulting']},
  avanade: {kicker:'06 / DATABASE MANAGEMENT',title:'Avanade — Education Reporting',description:'A reporting concept designed to help EFREI Paris monitor students throughout their studies and professional lives, including alumni relations, course planning, teacher availability, assessments and financial indicators.',contribution:'Worked on the information-system and reporting requirements, including data structure and management KPIs.',tools:['Data Modelling','Database Management','Reporting','KPIs']},
  theatre: {kicker:'07 / DATABASE MANAGEMENT',title:'Theatre Organisation',description:'An information-system concept for shared management between theatre companies. The goal was to help organisations coordinate shows, venues and staff across a wider network.',contribution:'Explored the business rules and database requirements behind a shared theatre-management solution.',tools:['Database Design','Information Systems','Business Analysis']}
};

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton?.setAttribute('aria-expanded','false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  });
}, {threshold: .12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter;
  projectCards.forEach(card => card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter));
}));

const modal = document.getElementById('project-modal');
const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); document.body.style.overflow=''; };
document.querySelectorAll('.project-more').forEach(button => button.addEventListener('click', () => {
  const project = projects[button.dataset.project]; if (!project) return;
  document.getElementById('modal-kicker').textContent = project.kicker;
  document.getElementById('modal-title').textContent = project.title;
  document.getElementById('modal-description').textContent = project.description;
  document.getElementById('modal-contribution').textContent = project.contribution;
  const tools = document.getElementById('modal-tools'); tools.replaceChildren();
  project.tools.forEach(tool => { const tag = document.createElement('span'); tag.textContent = tool; tools.append(tag); });
  modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
  document.querySelector('.modal-close').focus();
}));
modal?.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
document.getElementById('year').textContent = new Date().getFullYear();
