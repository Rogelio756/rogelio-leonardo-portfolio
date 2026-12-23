/**
 * Portfolio Content Data & Localized Dictionaries (EN/ES)
 * Rogelio Leonardo Méndez Macías (Roy)
 * Single Source of Truth for text content and translations
 */

(function() {
  const I18N_DATA = {
  en: {
    // Topbar & Nav
    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_publications: "Publications",
    nav_awards: "Awards",
    nav_experience: "Experience",
    nav_education: "Education",
    nav_contact: "Contact",
    nav_cv: "CV",

    // Hero
    hero_status: "Graduating April 2027 · Open to aligned roles · Mexico City",
    hero_title: "Rogelio Leonardo Mendez Macias",
    hero_alias: "",
    hero_subtitle: "Embedded Computer Vision & Edge AI Engineer",
    hero_tagline: "INT8 Quantization & NPU Deployment (Hailo-8) · YOLOv8 · PyTorch · ONNX · ADAS & Autonomous Systems",
    badge_1: "Published Author (Springer LNCS)",
    badge_2: "1st Place National Hackathon (IBM-judged)",
    badge_3: "Falling Walls Lab Finalist",
    cta_download_cv: "Download CV",
    cta_view_projects: "View Projects",

    // Telemetry Box

    // Section Titles
    sec_about_label: "PROFILE // BACKGROUND",
    sec_about_title: "About Me",
    sec_skills_label: "SYSTEM ARCHITECTURE // TOOLCHAIN",
    sec_skills_title: "Technical Skills",
    sec_projects_label: "APPLIED RESEARCH & EMBEDDED DEPLOYMENTS",
    sec_projects_title: "Featured Projects",
    sec_publications_label: "PEER-REVIEWED RESEARCH // OUTREACH // CONFERENCES",
    sec_publications_title: "Publications",
    sec_awards_label: "HONORS // HACKATHONS // CONGRESSES",
    sec_awards_title: "Awards & Recognition",
    sec_experience_label: "INDUSTRY // TEACHING",
    sec_experience_title: "Professional Experience",
    sec_education_label: "ACADEMIC BACKGROUND // PROGRAMS",
    sec_education_title: "Education",
    sec_contact_label: "COMMUNICATIONS // CONNECT",
    sec_contact_title: "Get In Touch",

    // About Content
    about_p1: "Electronics Engineering student at UAM Azcapotzalco (graduating April 2027), specializing in embedded computer vision and edge AI for real-time perception systems. My research on on-device vehicle perception was peer-reviewed and published in Springer LNCS at MCPR 2026, and I recently won 1st place in a national AI hackathon judged by IBM. My background in control theory and queueing theory shapes how I design real-time embedded systems, not just how I train models. I also pitched this work as a national finalist at Falling Walls Lab Mexico 2026.",
    about_hl_1: "Specialized in Edge AI, NPU Deployment & Real-time Vision",
    about_hl_2: "Springer LNCS Author & 1st Place National Hackathon Winner",
    about_hl_3: "Cross-institutional teams: Tec, BUAP, IPN & UAZ",

    // Skills Categories
    cat_1_title: "Edge AI & Model Optimization",
    cat_2_title: "Embedded Systems & MLOps",
    cat_3_title: "Systems Fundamentals (differentiator)",
    cat_4_title: "Languages & Tools",

    // Projects Common Labels
    lbl_prob_sol: "Problem & Architecture:",
    lbl_stack: "Stack & Hardware:",
    lbl_result: "Key Results:",
    lbl_links: "Links & Artifacts:",
    btn_watch_demo: "Watch Live Demo",
    btn_live_demo: "Live Demo",
    btn_view_github: "View on GitHub",
    btn_watch_pres: "Presentation Video",
    btn_watch_video: "Watch Video",

    // Mini Cards Labels (EN)
    mini_p1_badge: "PROJECT 01 // THESIS & SPRINGER",
    mini_p1_title: "Cognitive ADAS System",
    mini_p1_sub: "Hailo-8 NPU · Distributed Perception · OCR & LLM",
    mini_p2_badge: "PROJECT 02 // 1ST PLACE IBM HACKATHON",
    mini_p2_title: "FloodSense",
    mini_p2_sub: "XGBoost & IBM watsonx / Granite · Real-time Hydrology",
    mini_p3_badge: "PROJECT 04 // SAMSUNG INNOVATION CAMPUS",
    mini_p3_title: "AI Road Risk Intelligence",
    mini_p3_sub: "RiskLSTM & YOLOv8 · BDD100K / BDDA · Temporal Modeling",
    mini_p4_badge: "PROJECT 05 // SAMSUNG INNOVATION 2024",
    mini_p4_title: "IoT Plant-Care System",
    mini_p4_sub: "Dual-MCU & Telemetry · Horticulture Automation",
    mini_cta_explore: "Explore Project & Video",
    mini_cta_live: "Explore Project & Demo",

    // Project 1
    p1_title: "Cognitive ADAS System (Thesis, UAM Azcapotzalco, 2025-2026)",
    p1_prob: "Three-layer distributed architecture for vehicle perception — edge perception on Hailo-8 (30-58 FPS), central OCR layer (>93% precision), and an LLM+TTS cognitive layer, coordinated over an MQTT backbone.",
    p1_res: "230ms end-to-end latency, 88% model compression, zero operational failures. This project is the basis of a peer-reviewed publication in Springer LNCS (MCPR 2026) and of a Falling Walls Lab finalist pitch.",

    // Project 2
    p2_title: "FloodSense",
    p2_prob: "Real-time hydrological intelligence system built in 48 hours for a national AI hackathon. 3-agent architecture: an XGBoost flood classifier, a risk regressor, and an alert-generation layer powered by IBM watsonx/Granite.",
    p2_res: "ROC-AUC 0.86 (classifier), R²=0.999 (regressor); covers 532 zones across 16 Mexico City boroughs with 6-hour anticipation, trained on 591,706 historical flood records from CONAGUA (1877-2024). Won 1st place (IBM-judged) and was selected for R&D incubation by ADIP, Mexico City's Digital Agency for Public Innovation.",

    // Project 3
    p3_title: "AI-Powered Road Risk Intelligence (Samsung Innovation Campus, 2025-2026 cohort)",
    p3_prob: "A 5-stage pipeline for road risk modeling built with a 3-person team split across detection, segmentation, and temporal risk modeling.",
    p3_res: "Individually designed and validated the RiskLSTM strategy — Pearson r=0.916 on 61,345 BDD100K images plus 925 real-world BDDA dashcam clips.",

    // Project 4
    p4_title: "IoT Plant-Care System for Horticulture (Samsung Innovation Campus, 2024 cohort)",
    p4_prob: "An IoT system for horticultural plant care, built with a cross-institutional team including classmates from IPN (Instituto Politécnico Nacional).",
    p4_res: "Presented in front of Samsung's senior leadership and submitted to the Santander Reto Universitario challenge.",

    // Publication
    pub_badge: "SPRINGER LNCS · MCPR 2026",
    pub_note: "Presented at MCPR 2026 (18th Mexican Conference on Pattern Recognition, organized by INAOE), Ciudad Juárez, Chihuahua, June 2026.",
    pub_copy_btn: "Copy Citation",
    pub_springer_btn: "Read on Springer",
    pub_talk_btn: "MUTVI 2026 Video",
    pub_copied_btn: "Copied!",

    // Awards Items

    // Experience
    exp_company: "Grupo Modelo (AB InBev)",
    exp_role: "Data Engineering & Process Digitalization Intern",
    exp_date: "May – Nov 2023",
    exp_desc: "Built Python + SQL automation pipelines that reduced reporting workload by 5+ hours/week; self-initiated a PPE-detection computer vision prototype for industrial safety, beyond assigned scope.",

    // Education
    edu_1_title: "B.Sc. Electronics Engineering",
    edu_1_inst: "Universidad Autónoma Metropolitana — Azcapotzalco, Mexico City",
    edu_1_meta: "Expected: April 2027",
    edu_1_spec: "Specialization: Edge AI, Computer Vision, Embedded Systems.",
    edu_2_title: "Samsung Innovation Campus",
    edu_2_inst: "Samsung Electronics & SIC Mexico",
    edu_2_meta: "Two cohorts (2024 and 2025-2026)",
    edu_2_spec: "Applied Deep Learning, Computer Vision pipelines, IoT & embedded architectures.",
    edu_ibm_inst: "IBM SkillsBuild & SkillUp Online",
    edu_ibm_meta: "Sep – Dec 2026",
    edu_ibm_role_label: "Role",
    edu_ibm_role: "Technical Lead & Team Coordinator, OMNIMORPH · Sports Track",
    edu_ibm_desc: "Hands-on program building AI solutions for real-world challenges. I led the OMNIMORPH team and built <a href=\"#project-mini-2\">Omnimorph · MATEO</a>, which turns a football clip into a tactical explanation in Spanish that you can check in the same video.",
    edu_ibm_tag_cv: "Computer Vision",
    edu_ibm_creds: "3 IBM credentials earned",

    // Contact
    contact_sub: "Available for embedded vision engineering, edge AI research collaborations, and engineering roles. Graduating April 2027.",
    contact_cv_btn: "Download CV (PDF)",
    contact_copy_email: "Copy Email",

    // Modals & Notices
    cv_modal_title: "Curriculum Vitae (PDF)",
    cv_modal_desc: "Rogelio Leonardo Mendez Macias — Embedded Computer Vision & Edge AI Engineer. English version.",
    cv_modal_btn_view: "View CV (PDF)",
    cv_modal_btn_download: "Download PDF",
    cv_modal_preview: "Preview PDF in New Window",
    toast_copied: "Copied to clipboard!",

    // Awards (structured)
    award_hackathon_type: "1st Place",
    award_hackathon_title: "Hackathon Concienc.IA 2026",
    award_hackathon_org: "Young AI Leaders CDMX Hub × Tec de Monterrey CCM · Judged by IBM",
    award_hackathon_desc: "FloodSense: multi-agent flood-risk prediction for Mexico City's 16 boroughs. Selected for R&D incubation by ADIP, Mexico City's Digital Agency for Public Innovation.",
    award_fwl_type: "Finalist",
    award_fwl_title: "Falling Walls Lab Mexico",
    award_fwl_org: "Mexico City · National final · Sep 2026",
    award_fwl_desc: "Pitch “Breaking the wall of human error on the road”, built on the edge-AI ADAS research behind my Springer LNCS paper. One of 15 finalists selected from 50 applications.",
    award_mutvi_type: "Infographic Exhibition",
    award_mutvi_title: "MUTVI 2026",
    award_mutvi_org: "4th International Multidisciplinary and Transdisciplinary Colloquium on Information Visualization · UAM Azcapotzalco",
    award_mutvi_desc: "Two infographics: an embedded architecture for real-time vehicle perception and LPR, and “El copiloto que nunca duerme” (The co-pilot that never sleeps).",
    award_fmr_type: "Participant",
    award_fmr_title: "Robotics Winter School (Escuela de Invierno de Robótica)",
    award_fmr_org: "Federación Mexicana de Robótica (FMR) · Xalapa, Veracruz, Mexico · December 7–11, 2026",
    award_fmr_desc: "Selected topics in robotics and artificial intelligence with researchers from across Mexico.",
    award_neo_type: "Speaker",
    award_neo_title: "NEO 2025",
    award_neo_org: "12th International Workshop on Numerical and Evolutionary Optimization · TecNM Tijuana, CINVESTAV, IPN",
    award_neo_desc: "Oral session: the embedded vehicle-perception and LPR system later published in Springer LNCS.",
    award_santander_type: "Executive Pitch",
    award_santander_title: "Santander Reto Universitario",
    award_santander_org: "Presented to Samsung senior executive leadership",
    award_santander_desc: "IoT plant-care system for horticulture, built at Samsung Innovation Campus.",
    award_link_demo: "Live demo ↗",
    award_link_talk: "Watch talk ↗",
    award_link_video: "Watch video ↗",
    award_link_abstracts: "Book of abstracts ↗",
    award_link_news: "UAM news article ↗",

    // About gallery
    gallery_mcpr_caption: "Certificate of presentation · MCPR 2026, Ciudad Juárez",
    gallery_mcpr_alt: "Rogelio holding his MCPR 2026 certificate of presentation",
    gallery_robot_caption: "Hands-on with collaborative robotics",
    gallery_robot_alt: "Rogelio next to a collaborative robot arm with a dexterous hand",

    // Road risk system demo
    video_label_demo: "System demo",
    video_label_pres: "Team presentation",
    link_presentation: "Presentation",
    aria_play_p3_pres: "Play the Samsung Innovation Campus team presentation",
    btn_watch_system_demo: "Watch System Demo",
    play_system_demo: "Play System Demo",
    link_demo_video: "Demo",

    // Publications: venues timeline
    venue_label: "Presented at",
    venue_neo_meta: "Tijuana · Sep 2025 · Abstract ↗",
    venue_mutvi_meta: "UAM · May 2026 · Video ↗",
    venue_mcpr_meta: "Ciudad Juárez · Jun 2026 · Paper ↗",
    venue_fwl_meta: "Mexico City · Sep 2026 · UAM news ↗",

    // Recruiter review fixes
    pub_cover_alt: "Cover of Pattern Recognition: MCPR 2026 proceedings, Springer LNCS 16623",
    lbl_role: "My Role:",
    p1_role: "Owned the full lifecycle: dataset curation, training, ONNX export, INT8 quantization, HEF compilation, deployment and validation.",
    pub_summary: "<strong>In short:</strong> a complete vehicle-perception and license-plate-recognition system running in real time on low-cost embedded hardware (Raspberry Pi 5 + Hailo-8 NPU): 30–58 FPS detection, &gt;93% OCR precision and 230 ms end-to-end latency, with the model compressed 88% through INT8 quantization.",
    lang_label: "Languages",
    lang_title: "Spanish · English · German",
    lang_levels: "Spanish: native · English: B1 reading & listening, A2 speaking · German: A1",
    lang_detail: "Presented the MCPR 2026 talk in English; reads technical documentation in English.",

    // Verified credentials
    cred_branding_meta: "UDEM · Credly · 2024",
    cred_branding_name: "Personal Branding",
    cred_ibm_meta: "IBM SkillsBuild · Credly · 2026",
    cred_ibm_name: "Enterprise Design Thinking Practitioner",
    cred_ceneval_meta: "CENEVAL · 2026",
    cred_ceneval_name: "Leadership (SIC) – Intermediate",
    cred_sic_meta: "UDEM · Credly · 2024",
    cred_sic_name: "Samsung Innovation Campus 2023",
    cred_verify: "✓ Verify ↗",
    cred_label: "Verified credentials",
    cred_sic_aria: "Verify: Samsung Innovation Campus 2023, UDEM · Credly · 2024",
    cred_ceneval_aria: "Verify: Leadership (SIC) – Intermediate, CENEVAL · 2026",
    cred_ibm_aria: "Verify: Enterprise Design Thinking Practitioner, IBM SkillsBuild · Credly · 2026",
    cred_branding_aria: "Verify: Personal Branding, UDEM · Credly · 2024",
    cred_ibm_lab_aria: "Verify: AI Experiential Learning Lab: Industry Immersion, IBM SkillsBuild · Credly · 2026",
    cred_ibm_agentic_aria: "Verify: Make Agentic AI Work for You, IBM SkillsBuild · Credly · 2026",

    // Hero quick access
    ql_heading: "QUICK ACCESS",
    ql_demo: "Watch the ADAS demo",
    ql_demo_sub: "CAMAXTLI · YouTube",
    ql_paper: "Read the Springer paper",
    ql_paper_sub: "MCPR 2026 · Peer-reviewed",
    ql_code: "Browse the ADAS code",
    ql_code_sub: "GitHub · Python",
    ql_linkedin: "LinkedIn",
    ql_github: "GitHub",
    ql_email: "Email",
    ql_orcid: "ORCID",
    ql_proof_label: "Measured on hardware",
    ql_m_latency: "latency",
    ql_m_fps: "on Hailo-8",
    ql_m_comp: "smaller (INT8)",
    ql_m_ocr: "OCR precision",

    // Recruiter quick-scan
    mini_p1_result: "230 ms end-to-end · 30–58 FPS on Hailo-8 · Peer-reviewed (Springer LNCS)",
    mini_p2_result: "1st place (IBM-judged) · 16 boroughs · 6-hour early warning",
    mini_p3_result: "My role: RiskLSTM · Pearson r = 0.916 on 61k images",
    mini_p4_result: "Pitched to Samsung senior leadership",
    link_video: "Video",
    link_code: "Code",
    link_demo: "Live demo",
    link_paper: "Paper",

    // Labels, chips & accessibility text
    tag_video_demo: "▶ Video Demo",
    tag_live_demo: "● Live Demo",
    tag_iot_sensors: "IoT Sensors",
    tag_microcontrollers: "Microcontrollers",
    tag_telemetry: "Telemetry",
    modal_close_label: "ESC / Close",
    p1_badge: "PROJECT 01 // THESIS & SPRINGER PUBLICATION",
    p2_badge: "PROJECT 02 // 1ST PLACE IBM HACKATHON & ADIP INCUBATION",
    p3_badge: "PROJECT 04 // SAMSUNG INNOVATION CAMPUS 2025-2026",
    p4_badge: "PROJECT 05 // SAMSUNG INNOVATION CAMPUS 2024 & SANTANDER RETO",
    btn_springer_paper: "Springer LNCS Paper",
    play_live_demo: "Play Live Demo",
    play_presentation: "Play Presentation Video",
    play_project_video: "Play Project Video",
    skill_int8: "INT8 Quantization",
    skill_hef: "HEF Compilation",
    skill_rest: "REST APIs",
    skill_control: "Control Theory (BIBO stability, transfer functions)",
    skill_queueing: "Queueing Theory",
    skill_pid: "PID / Ziegler-Nichols tuning",
    skill_python: "Python (Advanced)",
    stack_bnn: "Bayesian Neural Networks / MC Dropout",
    stack_cloud_dashboard: "Cloud/Telemetry Dashboard",
    stack_embedded_hw: "Embedded Hardware",
    contact_lbl_email: "Direct Email",
    contact_lbl_orcid: "ORCID Identifier",
    footer_text: "© 2026 Rogelio Leonardo Mendez Macias · Embedded Computer Vision & Edge AI Engineer",
    cv_modal_eyebrow: "[RESUME DOWNLOAD]",
    aria_lang_selector: "Language Selector",
    aria_toggle_menu: "Toggle Menu",
    alt_profile_photo: "Rogelio Leonardo Mendez Macias - Embedded Computer Vision & Edge AI Engineer",
    title_npu_status: "NPU System: Active",
    aria_carousel_nav: "Project carousel navigation",
    aria_prev_project: "Previous project",
    aria_next_project: "Next project",
    aria_view_p1: "View Project: Cognitive ADAS System",
    aria_view_p2: "View Project: FloodSense",
    aria_view_p3: "View Project: AI Road Risk Intelligence",
    aria_view_p4: "View Project: IoT Plant-Care System",
    aria_close_project: "Close Project View",
    aria_play_p1: "Play CAMAXTLI Live Demo Video",
    aria_play_p3: "Play the road risk system demo: object detection and semantic segmentation",
    aria_play_p4: "Play IoT Plant-Care Video",
    aria_close_modal: "Close modal",
    ql_scopus: "Scopus",
    ql_dblp: "DBLP",
    contact_lbl_scopus: "Scopus Author ID",
    contact_lbl_dblp: "DBLP Profile",
    ql_scholar: "Scholar",
    contact_lbl_scholar: "Google Scholar Profile",
    pub_ids_label: "Author profiles",
    pub_group_peer: "Peer-reviewed · Conference proceedings",
    pub_group_outreach: "Science communication · Published",
    pub_group_abstracts: "Conference abstract",
    pub_group_talks: "Conference participation",
    pub_azcatl_badge: "AZCATL 2026 · SCIENCE OUTREACH ARTICLE · PUBLISHED",
    pub_azcatl_summary: "<strong>In short:</strong> outreach article explaining how AI-based driver assistance systems perceive the road, written for a general audience.",
    pub_azcatl_note: "Universidad Autónoma Metropolitana, Azcapotzalco · Year 4, issue 9, August–December 2026.",
    pub_azcatl_btn: "Read on AZCATL",
    pub_azcatl_cover_alt: "Cover of AZCATL, year 4, issue 9 (August–December 2026), Universidad Autónoma Metropolitana",
    pub_neo_badge: "NEO 2025 · CONFERENCE ABSTRACT",
    pub_neo_btn: "Book of Abstracts (PDF)",
    pub_neo_note: "Early version of the work later published as a full paper at MCPR 2026.",
    research_label: "Research interests",
    research_1: "Embedded perception for autonomous systems",
    research_2: "Edge AI: on-device inference on NPUs",
    research_3: "Robotics & control",
    research_4: "Formal modeling of real-time systems (queueing theory)",
    edu_1_thesis_label: "Capstone project / Thesis",
    edu_1_thesis: "Cognitive ADAS with Edge AI for vehicle perception and license plate recognition",
    edu_1_advisors_label: "Advisors (UAM Azcapotzalco)",
    exp_teach_company: "UAM Azcapotzalco · Basic Sciences and Engineering Division (CBI)",
    exp_teach_role: "Mathematics Tutor (Teaching Experience)",
    exp_teach_date: "Apr 27 – Jun 27, 2019",
    exp_teach_desc: "Tutor for the Mathematics course in the university's free preparation program for the UAM admission exam. Certificate issued by the Rectorate of the Azcapotzalco unit.",
    award_link_cronica: "La Crónica ↗",
    press_title: "In the press",
    press_meta: "Sep 22, 2026 · Named among the 15 finalists selected from 50 applications ↗",
    press_uam_outlet: "UAM Bulletin · No. 738",
    aria_view_pom: "View Project: Omnimorph · MATEO",
    mini_pom_badge: "PROJECT 03 // IBM SKILLSBUILD AI LAB 2026",
    mini_pom_result: "2.4 m median radar error · 9/9 quality monitors pass · US$0.0013 per run",
    tag_cv: "Computer Vision",
    tag_sports: "Sports Analytics",
    mini_cta_details: "Explore Project",
    pom_badge: "PROJECT 03 // IBM SKILLSBUILD AI EXPERIENTIAL LEARNING LAB 2026",
    pom_title: "Omnimorph · MATEO: tactical football analysis with IBM Granite",
    pom_prob: "A football coaching staff needs to understand a play without a data analyst at their side. Omnimorph turns a TV clip into a tactical explanation in Spanish that can be checked against the same video, in four stages:<ol class=\"project-list\"><li><strong>See:</strong> computer vision locates players, referee and ball, and projects them onto a pitch radar through homography.</li><li><strong>Measure:</strong> an engine splits the clip into 4.5 s segments and computes per-team metrics.</li><li><strong>Explain:</strong> IBM Granite writes a commentary for each segment and answers questions in a chat. A monitor discards any sentence that contradicts the data.</li><li><strong>Verify:</strong> the web app syncs video, radar, metrics, commentary and voice on a single clock.</li></ol>",
    pom_role: "Team of 5 (Rogelio Mendez, Fernando Tort, Mariana Ramos, Giselle Sánchez, Caroline López), with guidance from Fernando Maciel. I designed the system architecture and built the full video-to-explanation pipeline: perception, the tactical engine, the IBM Granite integration, the 9 quality monitors and the MATEO web app with chat and Broadcast mode. Developed with IBM Bob as the main environment, with Claude Code and Gemini as support.",
    pom_res: "<ul class=\"project-list\"><li>Analyzes 36 s of a real match (Costa Rica 4–0 Saint Kitts and Nevis, Concacaf qualifiers) in 8 segments of 4.5 s.</li><li>The radar has a median error of 2.4 m; in 90% of cases the error is 3.2 m or less.</li><li>All 9 quality monitors passed on the latest run, the chat passed 62 of 62 tests, and each full run costs US$0.0013 across 16 Granite calls.</li></ul>",
    stack_homography: "Homography",
    stack_hungarian: "Hungarian algorithm",
    stack_local_tts: "Local text-to-speech"
  },

  es: {
    // Topbar & Nav
    nav_about: "Perfil",
    nav_skills: "Habilidades",
    nav_projects: "Proyectos",
    nav_publications: "Publicaciones",
    nav_awards: "Premios",
    nav_experience: "Experiencia",
    nav_education: "Educación",
    nav_contact: "Contacto",
    nav_cv: "CV",

    // Hero
    hero_status: "Titulación abril 2027 · Abierto a roles alineados · CDMX",
    hero_title: "Rogelio Leonardo Mendez Macias",
    hero_alias: "",
    hero_subtitle: "Ingeniero en Visión Computacional Embebida y Edge AI",
    hero_tagline: "Cuantización INT8 y Despliegue en NPU (Hailo-8) · YOLOv8 · PyTorch · ONNX · ADAS y Sistemas Autónomos",
    badge_1: "Autor Publicado (Springer LNCS)",
    badge_2: "1.er Lugar Hackathon Nacional (Juez IBM)",
    badge_3: "Finalista Falling Walls Lab",
    cta_download_cv: "Descargar CV",
    cta_view_projects: "Ver Proyectos",

    // Telemetry Box

    // Section Titles
    sec_about_label: "PERFIL // TRAYECTORIA",
    sec_about_title: "Acerca de Mí",
    sec_skills_label: "ARQUITECTURA DE SISTEMAS // HERRAMIENTAS",
    sec_skills_title: "Habilidades Técnicas",
    sec_projects_label: "INVESTIGACIÓN APLICADA Y DESPLIEGUE EMBEBIDO",
    sec_projects_title: "Proyectos Destacados",
    sec_publications_label: "INVESTIGACIÓN ARBITRADA // DIVULGACIÓN // CONGRESOS",
    sec_publications_title: "Publicaciones",
    sec_awards_label: "DISTINCIONES // HACKATHONS // CONGRESOS",
    sec_awards_title: "Premios y Reconocimientos",
    sec_experience_label: "INDUSTRIA // DOCENCIA",
    sec_experience_title: "Experiencia Profesional",
    sec_education_label: "FORMACIÓN ACADÉMICA // PROGRAMAS",
    sec_education_title: "Educación",
    sec_contact_label: "COMUNICACIÓN // ENLACES",
    sec_contact_title: "Contacto",

    // About Content
    about_p1: "Estudiante de Ingeniería Electrónica en la UAM Azcapotzalco (titulación en abril 2027), especializado en visión computacional embebida y edge AI para sistemas de percepción en tiempo real. Mi investigación sobre percepción vehicular en el dispositivo fue arbitrada y publicada en Springer LNCS en MCPR 2026, y recientemente gané el primer lugar en un hackathon nacional de IA juzgado por IBM. Mi formación en teoría de control y teoría de colas define cómo diseño sistemas embebidos en tiempo real, no solo cómo entreno modelos. También presenté este trabajo como finalista nacional en Falling Walls Lab México 2026.",
    about_hl_1: "Especialista en Edge AI, Despliegue en NPUs y Visión en Tiempo Real",
    about_hl_2: "Autor en Springer LNCS y Ganador de 1.er Lugar en Hackathon Nacional",
    about_hl_3: "Equipos interinstitucionales: Tec, BUAP, IPN y UAZ",

    // Skills Categories
    cat_1_title: "Edge AI & Optimización de Modelos",
    cat_2_title: "Sistemas Embebidos & MLOps",
    cat_3_title: "Fundamentos de Sistemas (Diferenciador)",
    cat_4_title: "Lenguajes & Herramientas",

    // Projects Common Labels
    lbl_prob_sol: "Problema y Arquitectura:",
    lbl_stack: "Stack y Hardware:",
    lbl_result: "Resultados Clave:",
    lbl_links: "Enlaces y Materiales:",
    btn_watch_demo: "Ver Demo en Vivo",
    btn_live_demo: "Demo en Vivo",
    btn_view_github: "Ver en GitHub",
    btn_watch_pres: "Video de Presentación",
    btn_watch_video: "Ver Video",

    // Mini Cards Labels (ES)
    mini_p1_badge: "PROYECTO 01 // TESIS & SPRINGER",
    mini_p1_title: "Sistema ADAS Cognitivo",
    mini_p1_sub: "NPU Hailo-8 · Percepción Distribuida · OCR & LLM",
    mini_p2_badge: "PROYECTO 02 // 1.ER LUGAR HACKATHON IBM",
    mini_p2_title: "FloodSense",
    mini_p2_sub: "XGBoost & IBM watsonx / Granite · Hidrología en Tiempo Real",
    mini_p3_badge: "PROYECTO 04 // SAMSUNG INNOVATION CAMPUS",
    mini_p3_title: "Inteligencia de Riesgo Vial con IA",
    mini_p3_sub: "RiskLSTM & YOLOv8 · BDD100K / BDDA · Modelado Temporal",
    mini_p4_badge: "PROYECTO 05 // SAMSUNG INNOVATION 2024",
    mini_p4_title: "Sistema IoT de Cuidado de Plantas",
    mini_p4_sub: "Doble MCU & Telemetría · Automatización Hortícola",
    mini_cta_explore: "Explorar Proyecto y Video",
    mini_cta_live: "Explorar Proyecto y Demo",

    // Project 1
    p1_title: "Sistema ADAS Cognitivo (Tesis, UAM Azcapotzalco, 2025-2026)",
    p1_prob: "Arquitectura distribuida en tres capas para percepción vehicular — percepción en el borde con Hailo-8 (30-58 FPS), capa OCR central (>93% precisión), y una capa cognitiva LLM+TTS coordinadas mediante un backbone MQTT.",
    p1_res: "Latencia end-to-end de 230ms, 88% de compresión de modelo, cero fallos operacionales. Este proyecto es la base de una publicación arbitrada en Springer LNCS (MCPR 2026) y de la propuesta finalista en Falling Walls Lab.",

    // Project 2
    p2_title: "FloodSense",
    p2_prob: "Sistema de inteligencia hidrológica en tiempo real desarrollado en 48 horas para un hackathon nacional de IA. Arquitectura de 3 agentes: clasificador de inundaciones XGBoost, regresor de riesgo y capa generadora de alertas con IBM watsonx/Granite.",
    p2_res: "ROC-AUC 0.86 (clasificador), R²=0.999 (regresor); cobertura de 532 zonas en las 16 alcaldías de la CDMX con 6 horas de anticipación, entrenado con 591,706 registros históricos de inundación de CONAGUA (1877-2024). Ganador del 1.er lugar (evaluado por IBM) y seleccionado para incubación de I+D+i por la ADIP (Agencia Digital de Innovación Pública de la CDMX).",

    // Project 3
    p3_title: "Inteligencia de Riesgo Vial con IA (Samsung Innovation Campus, cohorte 2025-2026)",
    p3_prob: "Pipeline de 5 etapas para modelado de riesgo vial desarrollado con un equipo de 3 personas distribuido en detección, segmentación y modelado temporal de riesgo.",
    p3_res: "Diseñé y validé individualmente la estrategia RiskLSTM — coeficiente de Pearson r=0.916 en 61,345 imágenes de BDD100K más 925 clips reales de dashcam BDDA.",

    // Project 4
    p4_title: "Sistema IoT de Cuidado de Plantas para Horticultura (Samsung Innovation Campus, cohorte 2024)",
    p4_prob: "Sistema IoT para el cuidado hortícola de plantas, desarrollado en equipo interinstitucional incluyendo compañeros del IPN (Instituto Politécnico Nacional).",
    p4_res: "Presentado ante el liderazgo ejecutivo sénior de Samsung y postulado al desafío Santander Reto Universitario.",

    // Publication
    pub_badge: "SPRINGER LNCS · MCPR 2026",
    pub_note: "Presentado en MCPR 2026 (18.ª Conferencia Mexicana sobre Reconocimiento de Patrones, organizada por el INAOE), Ciudad Juárez, Chihuahua, junio 2026.",
    pub_copy_btn: "Copiar Cita",
    pub_springer_btn: "Leer en Springer",
    pub_talk_btn: "Video MUTVI 2026",
    pub_copied_btn: "¡Copiado!",

    // Awards Items

    // Experience
    exp_company: "Grupo Modelo (AB InBev)",
    exp_role: "Becario de Ingeniería de Datos y Digitalización de Procesos",
    exp_date: "Mayo – Noviembre 2023",
    exp_desc: "Desarrollé pipelines de automatización con Python y SQL que redujeron la carga de reportes en más de 5 horas/semana; inicié por iniciativa propia un prototipo de visión artificial para detección de EPP en seguridad industrial, más allá del alcance asignado.",

    // Education
    edu_1_title: "Licenciatura en Ingeniería Electrónica",
    edu_1_inst: "Universidad Autónoma Metropolitana — Azcapotzalco, Ciudad de México",
    edu_1_meta: "Titulación prevista: abril 2027",
    edu_1_spec: "Especialización: Edge AI, Visión Computacional, Sistemas Embebidos.",
    edu_2_title: "Samsung Innovation Campus",
    edu_2_inst: "Samsung Electronics & SIC México",
    edu_2_meta: "Dos cohortes (2024 y 2025-2026)",
    edu_2_spec: "Deep Learning aplicado, pipelines de Visión Artificial, IoT y arquitecturas embebidas.",
    edu_ibm_inst: "IBM SkillsBuild y SkillUp Online",
    edu_ibm_meta: "sep – dic 2026",
    edu_ibm_role_label: "Rol",
    edu_ibm_role: "Líder técnico y coordinador del equipo OMNIMORPH · Track Deportes",
    edu_ibm_desc: "Programa práctico para crear soluciones de IA a desafíos reales. Lideré al equipo OMNIMORPH y construí <a href=\"#project-mini-2\">Omnimorph · MATEO</a>, que convierte un clip de fútbol en una explicación táctica en español que se puede comprobar en el mismo video.",
    edu_ibm_tag_cv: "Visión por computadora",
    edu_ibm_creds: "3 credenciales de IBM obtenidas",

    // Contact
    contact_sub: "Disponible para ingeniería en visión embebida, colaboraciones de investigación en Edge AI y oportunidades laborales. Titulación en abril 2027.",
    contact_cv_btn: "Descargar CV (PDF)",
    contact_copy_email: "Copiar Correo",

    // Modals & Notices
    cv_modal_title: "Curriculum Vitae (PDF)",
    cv_modal_desc: "Rogelio Leonardo Mendez Macias — Ingeniero en Visión Computacional Embebida y Edge AI. Versión en inglés.",
    cv_modal_btn_view: "Ver CV (PDF)",
    cv_modal_btn_download: "Descargar PDF",
    cv_modal_preview: "Ver PDF en Nueva Pestaña",
    toast_copied: "¡Copiado al portapapeles!",

    // Awards (structured)
    award_hackathon_type: "1.er Lugar",
    award_hackathon_title: "Hackathon Concienc.IA 2026",
    award_hackathon_org: "Young AI Leaders CDMX Hub × Tec de Monterrey CCM · Evaluado por IBM",
    award_hackathon_desc: "FloodSense: predicción multiagente de riesgo de inundación para las 16 alcaldías de la CDMX. Seleccionado para incubación de I+D+i por la ADIP (Agencia Digital de Innovación Pública de la CDMX).",
    award_fwl_type: "Finalista",
    award_fwl_title: "Falling Walls Lab México",
    award_fwl_org: "Ciudad de México · Final nacional · sep 2026",
    award_fwl_desc: "Pitch “Breaking the wall of human error on the road”, basado en la investigación de ADAS con edge AI detrás de mi artículo en Springer LNCS. Uno de 15 finalistas seleccionados entre 50 postulaciones.",
    award_mutvi_type: "Exposición de infografías",
    award_mutvi_title: "MUTVI 2026",
    award_mutvi_org: "Cuarto Coloquio Internacional Multidisciplinario y Transdisciplinario de Visualización de la Información · UAM Azcapotzalco",
    award_mutvi_desc: "Dos infografías: arquitectura embebida para percepción vehicular y LPR en tiempo real, y “El copiloto que nunca duerme: IA para que el auto piense por ti”.",
    award_fmr_type: "Participante",
    award_fmr_title: "Escuela de Invierno de Robótica",
    award_fmr_org: "Federación Mexicana de Robótica (FMR) · Xalapa, Veracruz, México · 7–11 de diciembre de 2026",
    award_fmr_desc: "Temas selectos de robótica e inteligencia artificial con investigadores de todo México.",
    award_neo_type: "Ponente",
    award_neo_title: "NEO 2025",
    award_neo_org: "12th International Workshop on Numerical and Evolutionary Optimization · TecNM Tijuana, CINVESTAV, IPN",
    award_neo_desc: "Sesión oral: el sistema embebido de percepción vehicular y LPR publicado después en Springer LNCS.",
    award_santander_type: "Pitch Ejecutivo",
    award_santander_title: "Santander Reto Universitario",
    award_santander_org: "Presentado ante la alta dirección ejecutiva de Samsung",
    award_santander_desc: "Sistema IoT de cuidado de plantas para horticultura, desarrollado en Samsung Innovation Campus.",
    award_link_demo: "Demo en vivo ↗",
    award_link_talk: "Ver ponencia ↗",
    award_link_video: "Ver video ↗",
    award_link_abstracts: "Libro de resúmenes ↗",
    award_link_news: "Nota de la UAM ↗",

    // About gallery
    gallery_mcpr_caption: "Certificado de presentación · MCPR 2026, Ciudad Juárez",
    gallery_mcpr_alt: "Rogelio sosteniendo su certificado de presentación de MCPR 2026",
    gallery_robot_caption: "Explorando robótica colaborativa",
    gallery_robot_alt: "Rogelio junto a un brazo robótico colaborativo con mano diestra",

    // Road risk system demo
    video_label_demo: "Demo del sistema",
    video_label_pres: "Presentación del equipo",
    link_presentation: "Presentación",
    aria_play_p3_pres: "Reproducir la presentación del equipo (Samsung Innovation Campus)",
    btn_watch_system_demo: "Ver demo del sistema",
    play_system_demo: "Ver demo del sistema",
    link_demo_video: "Demo",

    // Publications: venues timeline
    venue_label: "Presentado en",
    venue_neo_meta: "Tijuana · sep 2025 · Resumen ↗",
    venue_mutvi_meta: "UAM · may 2026 · Video ↗",
    venue_mcpr_meta: "Ciudad Juárez · jun 2026 · Artículo ↗",
    venue_fwl_meta: "CDMX · sep 2026 · Nota UAM ↗",

    // Recruiter review fixes
    pub_cover_alt: "Portada de Pattern Recognition: memorias de MCPR 2026, Springer LNCS 16623",
    lbl_role: "Mi rol:",
    p1_role: "Responsable de todo el ciclo: curaduría de datos, entrenamiento, exportación a ONNX, cuantización INT8, compilación HEF, despliegue y validación.",
    pub_summary: "<strong>En pocas palabras:</strong> un sistema completo de percepción vehicular y reconocimiento de placas que corre en tiempo real en hardware embebido de bajo costo (Raspberry Pi 5 + NPU Hailo-8): detección a 30–58 FPS, precisión OCR &gt;93 % y 230 ms de latencia de extremo a extremo, con el modelo comprimido 88 % mediante cuantización INT8.",
    lang_label: "Idiomas",
    lang_title: "Español · Inglés · Alemán",
    lang_levels: "Español: nativo · Inglés: B1 lectura y comprensión auditiva, A2 conversación · Alemán: A1",
    lang_detail: "Presenté la ponencia de MCPR 2026 en inglés y leo documentación técnica en inglés.",

    // Verified credentials
    cred_branding_meta: "UDEM · Credly · 2024",
    cred_branding_name: "Branding Personal",
    cred_ibm_meta: "IBM SkillsBuild · Credly · 2026",
    cred_ibm_name: "Enterprise Design Thinking Practitioner",
    cred_ceneval_meta: "CENEVAL · 2026",
    cred_ceneval_name: "Liderazgo SIC – Intermedio",
    cred_sic_meta: "UDEM · Credly · 2024",
    cred_sic_name: "Samsung Innovation Campus 2023",
    cred_verify: "✓ Verificar ↗",
    cred_label: "Credenciales verificadas",
    cred_sic_aria: "Verificar: Samsung Innovation Campus 2023, UDEM · Credly · 2024",
    cred_ceneval_aria: "Verificar: Liderazgo SIC – Intermedio, CENEVAL · 2026",
    cred_ibm_aria: "Verificar: Enterprise Design Thinking Practitioner, IBM SkillsBuild · Credly · 2026",
    cred_branding_aria: "Verificar: Branding Personal, UDEM · Credly · 2024",
    cred_ibm_lab_aria: "Verificar: AI Experiential Learning Lab: Industry Immersion, IBM SkillsBuild · Credly · 2026",
    cred_ibm_agentic_aria: "Verificar: Make Agentic AI Work for You, IBM SkillsBuild · Credly · 2026",

    // Hero quick access
    ql_heading: "ACCESO RÁPIDO",
    ql_demo: "Ver demo del ADAS",
    ql_demo_sub: "CAMAXTLI · YouTube",
    ql_paper: "Leer artículo en Springer",
    ql_paper_sub: "MCPR 2026 · Arbitrado",
    ql_code: "Explorar código del ADAS",
    ql_code_sub: "GitHub · Python",
    ql_linkedin: "LinkedIn",
    ql_github: "GitHub",
    ql_email: "Correo",
    ql_orcid: "ORCID",
    ql_proof_label: "Medido en hardware",
    ql_m_latency: "de latencia",
    ql_m_fps: "en Hailo-8",
    ql_m_comp: "más ligero (INT8)",
    ql_m_ocr: "precisión OCR",

    // Recruiter quick-scan
    mini_p1_result: "230 ms de extremo a extremo · 30–58 FPS en Hailo-8 · Arbitrado (Springer LNCS)",
    mini_p2_result: "1.er lugar (evaluación IBM) · 16 alcaldías · alerta con 6 h de anticipación",
    mini_p3_result: "Mi rol: RiskLSTM · Pearson r = 0.916 en 61 mil imágenes",
    mini_p4_result: "Presentado ante la alta dirección de Samsung",
    link_video: "Video",
    link_code: "Código",
    link_demo: "Demo",
    link_paper: "Artículo",

    // Labels, chips & accessibility text
    tag_video_demo: "▶ Demo en video",
    tag_live_demo: "● Demo en vivo",
    tag_iot_sensors: "Sensores IoT",
    tag_microcontrollers: "Microcontroladores",
    tag_telemetry: "Telemetría",
    modal_close_label: "ESC / Cerrar",
    p1_badge: "PROYECTO 01 // TESIS Y PUBLICACIÓN EN SPRINGER",
    p2_badge: "PROYECTO 02 // 1.ER LUGAR HACKATHON IBM E INCUBACIÓN ADIP",
    p3_badge: "PROYECTO 04 // SAMSUNG INNOVATION CAMPUS 2025-2026",
    p4_badge: "PROYECTO 05 // SAMSUNG INNOVATION CAMPUS 2024 Y RETO SANTANDER",
    btn_springer_paper: "Artículo en Springer LNCS",
    play_live_demo: "Ver demo en vivo",
    play_presentation: "Ver video de presentación",
    play_project_video: "Ver video del proyecto",
    skill_int8: "Cuantización INT8",
    skill_hef: "Compilación HEF",
    skill_rest: "APIs REST",
    skill_control: "Teoría de control (estabilidad BIBO, funciones de transferencia)",
    skill_queueing: "Teoría de colas",
    skill_pid: "Sintonización PID / Ziegler-Nichols",
    skill_python: "Python (avanzado)",
    stack_bnn: "Redes neuronales bayesianas / MC Dropout",
    stack_cloud_dashboard: "Dashboard en la nube / telemetría",
    stack_embedded_hw: "Hardware embebido",
    contact_lbl_email: "Correo directo",
    contact_lbl_orcid: "Identificador ORCID",
    footer_text: "© 2026 Rogelio Leonardo Mendez Macias · Ingeniero en Visión Computacional Embebida y Edge AI",
    cv_modal_eyebrow: "[DESCARGA DE CV]",
    aria_lang_selector: "Selector de idioma",
    aria_toggle_menu: "Abrir o cerrar menú",
    alt_profile_photo: "Rogelio Leonardo Mendez Macias - Ingeniero en Visión Computacional Embebida y Edge AI",
    title_npu_status: "Sistema NPU: activo",
    aria_carousel_nav: "Navegación del carrusel de proyectos",
    aria_prev_project: "Proyecto anterior",
    aria_next_project: "Proyecto siguiente",
    aria_view_p1: "Ver proyecto: Sistema ADAS Cognitivo",
    aria_view_p2: "Ver proyecto: FloodSense",
    aria_view_p3: "Ver proyecto: Inteligencia de Riesgo Vial con IA",
    aria_view_p4: "Ver proyecto: Sistema IoT de Cuidado de Plantas",
    aria_close_project: "Cerrar vista del proyecto",
    aria_play_p1: "Reproducir demo en vivo de CAMAXTLI",
    aria_play_p3: "Reproducir demo del sistema de riesgo vial: detección de objetos y segmentación semántica",
    aria_play_p4: "Reproducir video del sistema IoT de cuidado de plantas",
    aria_close_modal: "Cerrar ventana",
    ql_scopus: "Scopus",
    ql_dblp: "DBLP",
    contact_lbl_scopus: "ID de autor Scopus",
    contact_lbl_dblp: "Perfil DBLP",
    ql_scholar: "Scholar",
    contact_lbl_scholar: "Perfil de Google Scholar",
    pub_ids_label: "Perfiles de autor",
    pub_group_peer: "Arbitrado · Memorias de congreso",
    pub_group_outreach: "Divulgación · Publicado",
    pub_group_abstracts: "Resumen en congreso",
    pub_group_talks: "Participación en congresos",
    pub_azcatl_badge: "AZCATL 2026 · ARTÍCULO DE DIVULGACIÓN · PUBLICADO",
    pub_azcatl_summary: "<strong>En pocas palabras:</strong> artículo de divulgación que explica cómo perciben el camino los sistemas de asistencia al conductor basados en IA, escrito para público general.",
    pub_azcatl_note: "Universidad Autónoma Metropolitana, Azcapotzalco · Año 4, número 9, agosto–diciembre de 2026.",
    pub_azcatl_btn: "Leer en AZCATL",
    pub_azcatl_cover_alt: "Portada de AZCATL, año 4, número 9 (agosto–diciembre de 2026), Universidad Autónoma Metropolitana",
    pub_neo_badge: "NEO 2025 · RESUMEN EN CONGRESO",
    pub_neo_btn: "Libro de resúmenes (PDF)",
    pub_neo_note: "Versión preliminar del trabajo publicado después como artículo completo en MCPR 2026.",
    research_label: "Líneas de investigación",
    research_1: "Percepción embebida para sistemas autónomos",
    research_2: "Edge AI: inferencia en el dispositivo con NPU",
    research_3: "Robótica y control",
    research_4: "Modelado formal de sistemas en tiempo real (teoría de colas)",
    edu_1_thesis_label: "Proyecto terminal / Tesis",
    edu_1_thesis: "Sistema ADAS cognitivo con Edge AI para percepción vehicular y reconocimiento de placas",
    edu_1_advisors_label: "Asesores (UAM Azcapotzalco)",
    exp_teach_company: "UAM Azcapotzalco · División de Ciencias Básicas e Ingeniería",
    exp_teach_role: "Asesor en la UEA Matemáticas (Experiencia docente)",
    exp_teach_date: "27 abr – 27 jun 2019",
    exp_teach_desc: "Cursos Gratuitos de Preparación para el Examen de Admisión, Universidad Autónoma Metropolitana, Unidad Azcapotzalco. Constancia otorgada por la Rectoría de la Unidad.",
    award_link_cronica: "La Crónica ↗",
    press_title: "En los medios",
    press_meta: "22 sep 2026 · Mencionado entre los 15 finalistas seleccionados de 50 postulaciones ↗",
    press_uam_outlet: "Boletín UAM · Núm. 738",
    aria_view_pom: "Ver proyecto: Omnimorph · MATEO",
    mini_pom_badge: "PROYECTO 03 // IBM SKILLSBUILD AI LAB 2026",
    mini_pom_result: "Error mediano del radar de 2.4 m · 9/9 monitores PASS · 0.0013 USD por corrida",
    tag_cv: "Visión por computadora",
    tag_sports: "Analítica deportiva",
    mini_cta_details: "Ver proyecto",
    pom_badge: "PROYECTO 03 // IBM SKILLSBUILD AI EXPERIENTIAL LEARNING LAB 2026",
    pom_title: "Omnimorph · MATEO: análisis táctico de fútbol con IBM Granite",
    pom_prob: "Un cuerpo técnico de fútbol necesita entender una jugada sin un analista de datos al lado. Omnimorph convierte un clip de TV en una explicación táctica en español que se puede comprobar en el mismo video, en cuatro etapas:<ol class=\"project-list\"><li><strong>Ver:</strong> la visión por computadora ubica a jugadores, árbitro y balón, y los pasa a un radar de la cancha con homografía.</li><li><strong>Medir:</strong> un motor divide el clip en tramos de 4.5 s y calcula métricas por equipo.</li><li><strong>Explicar:</strong> IBM Granite redacta una crónica por tramo y responde preguntas en un chat. Un monitor descarta toda frase que contradiga los datos.</li><li><strong>Comprobar:</strong> la web sincroniza video, radar, métricas, crónica y voz en un mismo reloj.</li></ol>",
    pom_role: "Equipo de 5 (Rogelio Mendez, Fernando Tort, Mariana Ramos, Giselle Sánchez, Caroline López), con seguimiento de Fernando Maciel. Mi parte fue la arquitectura del sistema y la construcción del flujo completo, del video a la explicación: percepción, motor táctico, integración con IBM Granite, los 9 monitores de calidad y la web MATEO con chat y modo Transmisión. Lo desarrollé con IBM Bob como entorno principal, con Claude Code y Gemini de apoyo.",
    pom_res: "<ul class=\"project-list\"><li>Analiza 36 s de un partido real (Costa Rica 4–0 San Cristóbal y Nieves, eliminatorias Concacaf) en 8 tramos de 4.5 s.</li><li>El radar tiene un error mediano de 2.4 m; en el 90 % de los casos el error es de 3.2 m o menos.</li><li>Los 9 monitores de calidad pasaron en la última corrida, el chat pasó sus 62 de 62 pruebas, y cada corrida completa cuesta 0.0013 USD en 16 llamadas a Granite.</li></ul>",
    stack_homography: "Homografía",
    stack_hungarian: "Algoritmo húngaro",
    stack_local_tts: "Síntesis de voz local"
  }
};

const BIBTEX_CITATION = `@inproceedings{MendezMacias2026embedded,
  author    = {Rogelio Leonardo Mendez{-}Macias and
               Juan Villegas{-}Cortez and
               Andr{\\'{e}}s Ferreyra{-}Ram{\\'{\\i}}rez and
               Arturo Z{\\'{u}}{\\~{n}}iga{-}L{\\'{o}}pez and
               Salom{\\'{o}}n Cordero{-}S{\\'{a}}nchez},
  editor    = {Vianey Guadalupe Cruz{-}S{\\'{a}}nchez and
               Osslan Osiris Vergara{-}Villegas and
               Juan Humberto Sossa Azuela and
               Jes{\\'{u}}s Ariel Carrasco{-}Ochoa and
               Jos{\\'{e}} Francisco Mart{\\'{\\i}}nez Trinidad and
               Jos{\\'{e}} Arturo Olvera{-}L{\\'{o}}pez},
  title     = {Embedded System for Vehicle Environment Perception and License Plate
               Recognition {(LPR)} Using Computer Vision and Deep Learning},
  booktitle = {Pattern Recognition - 18th Mexican Conference, {MCPR} 2026, Ciudad
               Ju{\\'{a}}rez, Mexico, June 24-27, 2026, Proceedings},
  series    = {Lecture Notes in Computer Science},
  volume    = {16623},
  pages     = {247--258},
  publisher = {Springer},
  address   = {Cham},
  year      = {2026},
  isbn      = {978-3-032-28392-4},
  doi       = {10.1007/978-3-032-28393-1\\_22}
}`;

const PLAIN_CITATION = `R. L. Mendez-Macias, J. Villegas-Cortez, A. Ferreyra-Ramírez, A. Zúñiga-López, and S. Cordero-Sánchez, "Embedded System for Vehicle Environment Perception and License Plate Recognition (LPR) Using Computer Vision and Deep Learning," in Pattern Recognition (MCPR 2026), V. G. Cruz-Sánchez, O. O. Vergara-Villegas, J. H. Sossa-Azuela, J. A. Carrasco-Ochoa, J. F. Martínez-Trinidad, and J. A. Olvera-López, Eds., Lecture Notes in Computer Science, vol. 16623. Cham: Springer Nature Switzerland, 2026, pp. 247–258. DOI: 10.1007/978-3-032-28393-1_22`;

const AZCATL_BIBTEX = `@article{VillegasCortez2026copiloto,
  author    = {Villegas Cortez, Juan and
               M{\\'{e}}ndez Mac{\\'{\\i}}as, Rogelio Leonardo and
               Ferreyra Ram{\\'{\\i}}rez, Andr{\\'{e}}s and
               Z{\\'{u}}{\\~{n}}iga L{\\'{o}}pez, Arturo},
  title     = {El copiloto que nunca duerme: inteligencia artificial para que tu
               auto piense por ti},
  journal   = {AZCATL Revista de Divulgaci{\\'{o}}n en Ciencias, Ingenier{\\'{\\i}}a
               e Innovaci{\\'{o}}n},
  volume    = {4},
  number    = {9},
  pages     = {25--30},
  year      = {2026},
  doi       = {10.24275/AZC2026C004}
}`;

const AZCATL_CITATION = `Villegas Cortez, J., Méndez Macías, R. L., Ferreyra Ramírez, A., & Zúñiga López, A. (2026). El copiloto que nunca duerme: inteligencia artificial para que tu auto piense por ti. AZCATL Revista de Divulgación en Ciencias, Ingeniería e Innovación, 4(9), 25–30. https://doi.org/10.24275/AZC2026C004`;

// Attach to window for global browser access
  window.I18N_DATA = I18N_DATA;
  window.AZCATL_BIBTEX = AZCATL_BIBTEX;
  window.AZCATL_CITATION = AZCATL_CITATION;
  window.BIBTEX_CITATION = BIBTEX_CITATION;
  window.PLAIN_CITATION = PLAIN_CITATION;
})();
