import React, { useState, useMemo } from 'react';

// ==========================================
// REAL MADRID HISTORICAL DATA (2020 - 2026)
// ==========================================
const SEASONS_DATA = {
  "2026": {
    year: "2025 - 2026",
    summary: "موسم الهيمنة المطلقة؛ حسم فيه المرينغي لقب الليغا مبكراً وواصل زحفه القاري بقيادة أنشيلوتي، مع توهج القوة الهجومية الضاربة لـمبابي وفينيسيوس.",
    stats: { played: 38, won: 29, drawn: 7, lost: 2, gf: 88, ga: 26, points: 94, rank: 1, champion: true },
    scorers: [
      { name: "كيليان مبابي", goals: 31, matches: 35, avatar: "🐢" },
      { name: "فينيسيوس جونيور", goals: 24, matches: 36, avatar: "⚡" },
      { name: "جود بيلينجهام", goals: 14, matches: 33, avatar: "edit" }
    ],
    table: [
      { rank: 1, name: "ريال مدريد", played: 38, won: 29, drawn: 7, lost: 2, gf: 88, ga: 26, points: 94, isReal: true },
      { rank: 2, name: "برشلونة", played: 38, won: 26, drawn: 5, lost: 7, gf: 82, ga: 35, points: 83 },
      { rank: 3, name: "أتلتيكو مدريد", played: 38, won: 23, drawn: 8, lost: 7, gf: 68, ga: 31, points: 77 },
      { rank: 4, name: "جيرونا", played: 38, won: 20, drawn: 9, lost: 9, gf: 65, ga: 42, points: 69 }
    ],
    matches: [
      {
        id: "2026_m1",
        home: "ريال مدريد",
        away: "برشلونة",
        homeScore: 3,
        awayScore: 2,
        competition: "الدوري الإسباني - الكلاسيكو",
        date: "23 أبريل 2026",
        stadium: "سانتياغو برنابيو الجديد",
        status: "انتهت",
        possession: { home: 54, away: 46 },
        referee: "خيل مانزانو",
        details: {
          events: [
            { min: "12'", type: "goal", text: "هدف لبرشلونة برأسية ليفاندوفسكي" },
            { min: "28'", type: "goal", text: "تعادل الملكي! فينيسيوس جونيور من علامة الجزاء" },
            { min: "64'", type: "card-yellow", text: "بطاقة صفراء لأوريلين تشواميني" },
            { min: "71'", type: "goal", text: "برشلونة يتقدم مجدداً عن طريق رافينيا" },
            { min: "79'", type: "goal", text: "الجلاد يضرب! لوكاس فاسكيز يسجل التعادل بعد عرضية بيلينجهام" },
            { min: "90+1'", type: "goal", text: "زلزال في البرنابيو! كيليان مبابي يحرز هدف الفوز القاتل بعد تمريرة حاسمة قاتلة" }
          ]
        }
      }
    ]
  },
  "2025": {
    year: "2024 - 2025",
    summary: "موسم الجالاكتيكوس الجديد؛ شهد اندماج مبابي مع المنظومة، ورغم شراسة المنافسة المحلية، نجح الفريق في اقتناص كأس السوبر ودوري أبطال أوروبا للمرة الـ16 في تاريخه.",
    stats: { played: 38, won: 26, drawn: 7, lost: 5, gf: 80, ga: 32, points: 85, rank: 2, champion: false },
    scorers: [
      { name: "كيليان مبابي", goals: 28, matches: 34, avatar: "👑" },
      { name: "فينيسيوس جونيور", goals: 21, matches: 33, avatar: "🕺" },
      { name: "رودريجو جويس", goals: 12, matches: 35, avatar: "🪄" }
    ],
    table: [
      { rank: 1, name: "برشلونة", played: 38, won: 29, drawn: 4, lost: 5, gf: 91, ga: 37, points: 91 },
      { rank: 2, name: "ريال مدريد", played: 38, won: 26, drawn: 7, lost: 5, gf: 80, ga: 32, points: 85, isReal: true },
      { rank: 3, name: "أتلتيكو مدريد", played: 38, won: 22, drawn: 11, lost: 5, gf: 64, ga: 29, points: 77 }
    ],
    matches: [
      {
        id: "2025_m1",
        home: "ريال مدريد",
        away: "بوروسيا دورتموند",
        homeScore: 5,
        awayScore: 2,
        competition: "دوري أبطال أوروبا",
        date: "22 أكتوبر 2024",
        stadium: "سانتياغو برنابيو",
        status: "انتهت",
        possession: { home: 59, away: 41 },
        referee: "إستفان كوفاتش",
        details: {
          events: [
            { min: "30'", type: "goal", text: "مالين يصدم البرنابيو بالهدف الأول لدورتموند" },
            { min: "34'", type: "goal", text: "الثاني للضيوف عبر جيتنز. صدمة مدريدية صامتة" },
            { min: "60'", type: "goal", text: "بداية الريمونتادا! روديغير يقلص الفارق برأسية متفجرة" },
            { min: "62'", type: "goal", text: "التعادل! فينيسيوس جونيور يتابع كرة مرتدة في الشباك" },
            { min: "83'", type: "goal", text: "الملك يتقدم! القائد فاسكيز يطلق قذيفة لا تصد من زاوية مستحيلة" },
            { min: "86'", type: "goal", text: "ماركا فينيسيوس! انطلاقة خرافية من منتصف الملعب وهدف رابع مذهل" },
            { min: "90+3'", type: "goal", text: "الهاتريك لفينيسيوس! تلاعب بالدفاع وسجل الخامس في ليلة للتاريخ" }
          ]
        }
      }
    ]
  },
  "2024": {
    year: "2023 - 2024",
    summary: "موسم جود بيلينجهام الأسطوري. انفجر النجم الإنجليزي في عامه الأول، ليقود الفريق لتحقيق ثنائية الدوري الإسباني ودوري أبطال أوروبا (الـ15) بخسارتين فقط طوال الموسم.",
    stats: { played: 38, won: 29, drawn: 8, lost: 1, gf: 87, ga: 22, points: 95, rank: 1, champion: true },
    scorers: [
      { name: "جود بيلينجهام", goals: 19, matches: 28, avatar: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
      { name: "فينيسيوس جونيور", goals: 15, matches: 26, avatar: "⚡" },
      { name: "خوسيلو ماتو", goals: 10, matches: 34, avatar: "🎯" }
    ],
    table: [
      { rank: 1, name: "ريال مدريد", played: 38, won: 29, drawn: 8, lost: 1, gf: 87, ga: 22, points: 95, isReal: true },
      { rank: 2, name: "برشلونة", played: 38, won: 26, drawn: 7, lost: 5, gf: 79, ga: 44, points: 85 },
      { rank: 3, name: "جيرونا", played: 38, won: 25, drawn: 6, lost: 7, gf: 85, ga: 46, points: 81 }
    ],
    matches: [
      {
        id: "2024_m1",
        home: "ريال مدريد",
        away: "بايرن ميونخ",
        homeScore: 2,
        awayScore: 1,
        competition: "نصف نهائي دوري أبطال أوروبا",
        date: "8 مايو 2024",
        stadium: "سانتياغو برنابيو",
        status: "انتهت",
        possession: { home: 57, away: 43 },
        referee: "سيمون مارشينياك",
        details: {
          events: [
            { min: "68'", type: "goal", text: "ألفونسو ديفيز يسجل صاعقة في شباك لونين" },
            { min: "81'", type: "card-yellow", text: "بطاقة صفراء لإدواردو كامافينجا" },
            { min: "88'", type: "goal", text: "جنون البرنابيو يبدأ! خوسيلو يستغل خطأ نوير الفادح ويعادل النتيجة" },
            { min: "90+1'", type: "goal", text: "الملك لا يموت! خوسيلو يسجل القاتل بعد مراجعة الفار وتقلب الطاولة تماماً!" }
          ]
        }
      }
    ]
  },
  "2023": {
    year: "2022 - 2023",
    summary: "موسم الكؤوس والوداع؛ حقق الفريق كأس ملك إسبانيا وكأس العالم للأندية، وشهد هذا الموسم الرقصة الأخيرة للأسطورة كريم بنزيما قبل مغادرته الأسوار الملكية.",
    stats: { played: 38, won: 24, drawn: 6, lost: 8, gf: 75, ga: 36, points: 78, rank: 2, champion: false },
    scorers: [
      { name: "كريم بنزيما", goals: 19, matches: 24, avatar: "🇫🇷" },
      { name: "فينيسيوس جونيور", goals: 10, matches: 33, avatar: "🕺" },
      { name: "ماركو أسينسيو", goals: 9, matches: 31, avatar: "🏹" }
    ],
    table: [
      { rank: 1, name: "برشلونة", played: 38, won: 28, drawn: 4, lost: 6, gf: 70, ga: 20, points: 88 },
      { rank: 2, name: "ريال مدريد", played: 38, won: 24, drawn: 6, lost: 8, gf: 75, ga: 36, points: 78, isReal: true },
      { rank: 3, name: "أتلتيكو مدريد", played: 38, won: 23, drawn: 8, lost: 7, gf: 70, ga: 33, points: 77 }
    ],
    matches: [
      {
        id: "2023_m1",
        home: "برشلونة",
        away: "ريال مدريد",
        homeScore: 0,
        awayScore: 4,
        competition: "كأس ملك إسبانيا - نصف النهائي",
        date: "5 أبريل 2023",
        stadium: "سبوتيفاي كامب نو",
        status: "انتهت",
        possession: { home: 53, away: 47 },
        referee: "مارتينيز مونويرا",
        details: {
          events: [
            { min: "45+1'", type: "goal", text: "الافتتاح للملكي! فينيسيوس ينهي مرتدة خاطفة بنجاح" },
            { min: "50'", type: "goal", text: "الحكومة تتحرك! كريم بنزيما يضيف الثاني بتسديدة زاحفة" },
            { min: "58'", type: "goal", text: "ثنائية بنزيما! الهدف الثالث للملكي من علامة الجزاء" },
            { min: "80'", type: "goal", text: "هاتريك تاريخي لبنزيما! تدمير كامل للحصون الكتالونية برباعية نظيفة في قلب الكامب نو" }
          ]
        }
      }
    ]
  },
  "2022": {
    year: "2021 - 2022",
    summary: "موسم المعجزات والـ 14! واحدة من أعظم المسيرات في تاريخ دوري الأبطال بريمونتادات إعجازية ضد باريس، تشيلسي، والسيتي، مصحوبة بالتتويج بالليغا وتتويج بنزيما بالكرة الذهبية.",
    stats: { played: 38, won: 26, drawn: 8, lost: 4, gf: 80, ga: 31, points: 86, rank: 1, champion: true },
    scorers: [
      { name: "كريم بنزيما", goals: 27, matches: 32, avatar: "⚽" },
      { name: "فينيسيوس جونيور", goals: 17, matches: 35, avatar: "⚡" },
      { name: "ماركو أسينسيو", goals: 10, matches: 31, avatar: "🪄" }
    ],
    table: [
      { rank: 1, name: "ريال مدريد", played: 38, won: 26, drawn: 8, lost: 4, gf: 80, ga: 31, points: 86, isReal: true },
      { rank: 2, name: "برشلونة", played: 38, won: 21, drawn: 10, lost: 7, gf: 68, ga: 38, points: 73 },
      { rank: 3, name: "أتلتيكو مدريد", played: 38, won: 21, drawn: 8, lost: 9, gf: 65, ga: 43, points: 71 }
    ],
    matches: [
      {
        id: "2022_m1",
        home: "ريال مدريد",
        away: "مانشستر سيتي",
        homeScore: 3,
        awayScore: 1,
        competition: "نصف نهائي دوري أبطال أوروبا",
        date: "4 مايو 2022",
        stadium: "سانتياغو برنابيو",
        status: "انتهت (ب.و)",
        possession: { home: 45, away: 55 },
        referee: "دانييلي أورساتو",
        details: {
          events: [
            { min: "73'", type: "goal", text: "رياض محرز يسجل هدفاً قاتلاً يظن الجميع أنه أنهى المباراة للسيتي" },
            { min: "90'", type: "goal", text: "دقيقة الجنون الأولى! رودريغو يسجل الأول بعد تمريرة بنزيما" },
            { min: "90+1'", type: "goal", text: "المعجزة تحدث! رودريغو برأسية خارقة يسجل الثالث للمباراة والثاني ليدفعها للأشواط الإضافية!" },
            { min: "95'", type: "goal", text: "بنزيما يحصل على ركلة جزاء وينفذها بنجاح! ريال مدريد إلى النهائي بملحمة تاريخية غير مسبوقة!" }
          ]
        }
      }
    ]
  },
  "2021": {
    year: "2020 - 2021",
    summary: "موسم انتقالي صعب وعنيف بالإصابات؛ قاتل فيه رجال زيدان حتى الرمق الأخير محلياً وقارياً دون تحقيق ألقاب، وكان بمثابة نهاية حقبة لبعض المدافعين كراموس وفاران.",
    stats: { played: 38, won: 25, drawn: 9, lost: 4, gf: 67, ga: 28, points: 84, rank: 2, champion: false },
    scorers: [
      { name: "كريم بنزيما", goals: 23, matches: 34, avatar: "🇫🇷" },
      { name: "كاسيميرو", goals: 6, matches: 34, avatar: "🧱" },
      { name: "ماركو أسينسيو", goals: 5, matches: 35, avatar: "🏹" }
    ],
    table: [
      { rank: 1, name: "أتلتيكو مدريد", played: 38, won: 26, drawn: 8, lost: 4, gf: 67, ga: 25, points: 86 },
      { rank: 2, name: "ريال مدريد", played: 38, won: 25, drawn: 9, lost: 4, gf: 67, ga: 28, points: 84, isReal: true },
      { rank: 3, name: "برشلونة", played: 38, won: 24, drawn: 7, lost: 7, gf: 85, ga: 38, points: 79 }
    ],
    matches: [
      {
        id: "2021_m1",
        home: "برشلونة",
        away: "ريال مدريد",
        homeScore: 1,
        awayScore: 3,
        competition: "الدوري الإسباني - الكلاسيكو",
        date: "24 أكتوبر 2020",
        stadium: "كامب نو (بدون جمهور)",
        status: "انتهت",
        possession: { home: 52, away: 48 },
        referee: "مارتينيز مونوير",
        details: {
          events: [
            { min: "5'", type: "goal", text: "انطلاقة ملكية! فالفيردي يسجل الهدف الأول مبكراً" },
            { min: "8'", type: "goal", text: "أنسو فاتي يعادل النتيجة سريعاً لبرشلونة" },
            { min: "63'", type: "goal", text: "القائد يتكفل بها! راموس يسجل الثاني من ركلة جزاء" },
            { min: "90'", type: "goal", text: "لوكا مودريتش يتلاعب بالحارس والدفاع ويضع رصاصة الرحمة بوجه خارجي ساحر" }
          ]
        }
      }
    ]
  },
  "2020": {
    year: "2019 - 2020",
    summary: "موسم الكورونا الصلب؛ قاد زيدان الفريق لانتفاضة دفاعية خارقة بعد العودة من التوقف الدولي ليحقق لقب الليغا الـ34 بجدارة واستحقاق شديدين.",
    stats: { played: 38, won: 26, drawn: 9, lost: 3, gf: 70, ga: 25, points: 87, rank: 1, champion: true },
    scorers: [
      { name: "كريم بنزيما", goals: 21, matches: 37, avatar: "🇫🇷" },
      { name: "سيرخيو راموس", goals: 11, matches: 35, avatar: "🛡️" },
      { name: "توني كروس", goals: 4, matches: 35, avatar: "🎯" }
    ],
    table: [
      { rank: 1, name: "ريال مدريد", played: 38, won: 26, drawn: 9, lost: 3, gf: 70, ga: 25, points: 87, isReal: true },
      { rank: 2, name: "برشلونة", played: 38, won: 25, drawn: 7, lost: 6, gf: 86, ga: 38, points: 82 },
      { rank: 3, name: "أتلتيكو مدريد", played: 38, won: 18, drawn: 16, lost: 4, gf: 51, ga: 27, points: 70 }
    ],
    matches: [
      {
        id: "2020_m1",
        home: "ريال مدريد",
        away: "برشلونة",
        homeScore: 2,
        awayScore: 0,
        competition: "الدوري الإسباني - الكلاسيكو",
        date: "1 مارس 2020",
        stadium: "سانتياغو برنابيو",
        status: "انتهت",
        possession: { home: 47, away: 53 },
        referee: "ماتيو لاهوز",
        details: {
          events: [
            { min: "19'", type: "card-yellow", text: "بطاقة صفراء لداني كارفاخال" },
            { min: "71'", type: "goal", text: "انفجار المدرجات! فينيسيوس جونيور يقتحم ويسدد لتصطدم ببيكي وتسكن الشباك" },
            { min: "90+2'", type: "goal", text: "البديل ماريانو دياز ومن أول لمسة يهرب من الدفاع ويسجل الهدف الثاني القاتل" }
          ]
        }
      }
    ]
  }
};

export default function App() {
  const [selectedSeason, setSelectedSeason] = useState("2026");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("matches"); 
  const [selectedMatch, setSelectedMatch] = useState(null);

  const currentSeasonData = useMemo(() => SEASONS_DATA[selectedSeason], [selectedSeason]);

  const filteredMatches = useMemo(() => {
    if (!currentSeasonData) return [];
    if (!searchQuery.trim()) return currentSeasonData.matches;
    return currentSeasonData.matches.filter(match => 
      match.home.includes(searchQuery) || 
      match.away.includes(searchQuery) ||
      match.competition.includes(searchQuery)
    );
  }, [currentSeasonData, searchQuery]);

  return (
    <div className="app-wrapper">
      {/* ستايلات مدمجة فاجرة مخصصة للملكي */}
      <style>{`
        :root {
          --rm-white: #FFFFFF;
          --rm-dark: #0f1423;
          --rm-navy: #192239;
          --rm-gold: #e2b43b;
          --rm-gold-glow: rgba(226, 180, 59, 0.4);
          --rm-blue: #2351a7;
          --text-muted: #a0aec0;
          --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        body {
          background-color: var(--rm-dark);
          color: var(--rm-white);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          margin: 0;
          direction: rtl;
        }

        .app-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }

        /* Hero Banner */
        .hero-banner {
          background: linear-gradient(135deg, #131a31 0%, #1d294a 100%);
          border: 1px solid rgba(226, 180, 59, 0.2);
          border-radius: 20px;
          padding: 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5), 0 0 40px rgba(226, 180, 59, 0.05);
          margin-bottom: 30px;
        }

        .hero-banner::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -20%;
          width: 300px;
          height: 300px;
          background: var(--rm-gold-glow);
          filter: blur(120px);
          border-radius: 50%;
        }

        .hero-title-area { z-index: 2; max-width: 75%; }
        
        .badge-stars { display: flex; gap: 6px; margin-bottom: 12px; color: var(--rm-gold); font-size: 1.2rem; }
        .badge-star { text-shadow: 0 0 10px var(--rm-gold); }

        .main-title { font-size: 2.5rem; margin: 0 0 15px 0; font-weight: 900; letter-spacing: -0.5px; line-height: 1.3; }
        .rm-highlight { color: var(--rm-gold); text-shadow: 0 0 20px rgba(226,180,59,0.3); }
        .subtitle { font-size: 1.1rem; color: var(--text-muted); line-height: 1.6; margin: 0; }
        .hero-logo-placeholder { font-size: 5rem; z-index: 2; filter: drop-shadow(0 0 20px rgba(255,255,255,0.2)); animation: float 4s ease-in-out infinite; }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        /* Controls Row */
        .controls-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .season-tabs {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          padding-bottom: 5px;
          max-width: 100%;
        }

        .season-tab {
          background: var(--rm-navy);
          border: 1px solid rgba(255,255,255,0.05);
          color: var(--rm-white);
          padding: 10px 18px;
          border-radius: 30px;
          cursor: pointer;
          font-weight: 600;
          white-space: nowrap;
          transition: var(--transition);
        }

        .season-tab:hover, .season-tab.active {
          background: var(--rm-white);
          color: var(--rm-dark);
          box-shadow: 0 0 15px rgba(255,255,255,0.3);
          transform: translateY(-2px);
        }

        .season-tab.active { border-color: var(--rm-gold); }

        .search-box {
          background: var(--rm-navy);
          border: 1px solid rgba(255,255,255,0.1);
          color: var(--rm-white);
          padding: 12px 24px;
          border-radius: 30px;
          width: 300px;
          font-size: 0.95rem;
          outline: none;
          transition: var(--transition);
        }

        .search-box:focus {
          border-color: var(--rm-gold);
          box-shadow: 0 0 15px var(--rm-gold-glow);
          width: 340px;
        }

        /* Summary Card */
        .season-summary-card {
          background: linear-gradient(180deg, #161f36 0%, #11182a 100%);
          border-radius: 20px;
          padding: 30px;
          margin-bottom: 40px;
          border: 1px solid rgba(255,255,255,0.05);
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 15px;
          margin-top: 25px;
        }

        .stat-box {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          padding: 20px;
          border-radius: 15px;
          text-align: center;
          transition: var(--transition);
        }

        .stat-box:hover {
          background: rgba(226, 180, 59, 0.03);
          border-color: var(--rm-gold);
          transform: translateY(-4px);
        }

        .stat-value { font-size: 1.8rem; font-weight: 800; color: var(--rm-white); margin-bottom: 5px; }
        .stat-box:first-of-type .stat-value { color: var(--rm-gold); text-shadow: 0 0 10px var(--rm-gold-glow); }
        .stat-label { font-size: 0.85rem; color: var(--text-muted); font-weight: 600; }

        /* Inner Navigation Tabs */
        .inner-nav {
          display: flex;
          gap: 15px;
          border-bottom: 2px solid rgba(255,255,255,0.05);
          padding-bottom: 12px;
          margin-bottom: 30px;
        }

        .nav-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          padding: 8px 16px;
          position: relative;
          transition: var(--transition);
        }

        .nav-btn:hover, .nav-btn.active { color: var(--rm-white); }
        .nav-btn.active::after {
          content: '';
          position: absolute;
          bottom: -14px;
          left: 0;
          width: 100%;
          height: 3px;
          background: var(--rm-gold);
          box-shadow: 0 0 10px var(--rm-gold);
        }

        /* Matches Grid */
        .matches-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 25px;
        }

        .match-glow-card {
          background: #151d33;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 16px;
          padding: 20px;
          cursor: pointer;
          transition: var(--transition);
          position: relative;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }

        .match-glow-card:hover {
          transform: translateY(-5px);
          border-color: var(--rm-gold);
          box-shadow: 0 10px 25px rgba(226,180,59,0.1);
        }

        .match-meta {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 20px;
          font-weight: 600;
        }

        .match-teams-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 15px;
        }

        .team-block {
          text-align: center;
          flex: 1;
        }

        .team-icon { font-size: 1.8rem; margin-bottom: 8px; filter: drop-shadow(0 0 5px rgba(255,255,255,0.1)); }
        .team-name { font-size: 1rem; font-weight: 700; }

        .score-display {
          text-align: center;
          padding: 0 15px;
        }

        .goals-text { font-size: 1.8rem; font-weight: 900; color: var(--rm-gold); letter-spacing: 2px; }
        .vs-text { font-size: 0.75rem; background: rgba(255,255,255,0.05); padding: 4px 10px; border-radius: 20px; margin-top: 5px; display: inline-block; color: var(--text-muted); }

        .match-footer-tap {
          text-align: center;
          font-size: 0.8rem;
          color: var(--rm-gold);
          border-top: 1px solid rgba(255,255,255,0.03);
          padding-top: 12px;
          margin-top: 15px;
          font-weight: 600;
          opacity: 0.8;
        }

        /* League Table */
        .table-responsive { overflow-x: auto; background: #141b2e; border-radius: 16px; border: 1px solid rgba(255,255,255,0.05); }
        .league-table { width: 100%; border-collapse: collapse; text-align: right; font-size: 0.95rem; }
        .league-table th { background: #1a233d; color: var(--text-muted); padding: 16px; font-weight: 700; }
        .league-table td { padding: 16px; border-bottom: 1px solid rgba(255,255,255,0.03); font-weight: 500; }
        .league-table tr:last-child td { border-bottom: none; }
        .row-real { background: rgba(226, 180, 59, 0.05); }
        .row-real td { color: var(--rm-white); }
        .gold-badge { background: var(--rm-gold); color: var(--rm-dark); font-weight: 900; padding: 2px 8px; border-radius: 6px; font-size: 0.8rem; }

        /* Scorers UI */
        .scorers-container { display: flex; flex-direction: column; gap: 15px; }
        .scorer-profile-card {
          background: #151d33;
          border: 1px solid rgba(255,255,255,0.04);
          border-radius: 16px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 20px;
          transition: var(--transition);
        }
        .scorer-profile-card:hover { border-color: rgba(226,180,59,0.3); transform: translateX(-5px); }
        .scorer-big-avatar { font-size: 2.5rem; background: rgba(255,255,255,0.02); width: 65px; height: 65px; display: flex; align-items: center; justify-content: center; border-radius: 50%; border: 1px solid rgba(255,255,255,0.05); }
        .scorer-name { font-size: 1.2rem; font-weight: 700; color: var(--rm-white); margin-bottom: 4px; }
        .scorer-stats-desc { font-size: 0.85rem; color: var(--text-muted); }
        .scorer-goals-pill { margin-right: auto; background: linear-gradient(135deg, #e2b43b 0%, #b88d1b 100%); color: var(--rm-dark); font-weight: 800; padding: 8px 20px; border-radius: 30px; box-shadow: 0 4px 15px rgba(226,180,59,0.2); }

        /* Modal Overlay & Card */
        .match-center-overlay { position: fixed; top:0; left:0; width:100%; height:100%; background: rgba(5, 7, 13, 0.85); backdrop-filter: blur(8px); display:flex; align-items:center; justify-content:center; z-index:999; padding: 20px; }
        .match-center-modal { background: #131a2e; width: 100%; max-width: 600px; border-radius: 24px; border: 1px solid rgba(226,180,59,0.3); box-shadow: 0 20px 50px rgba(0,0,0,0.6); overflow: hidden; animation: modalIn 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        
        @keyframes modalIn {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .modal-header-top { background: #192239; padding: 24px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .modal-close-btn { background: none; border: none; color: var(--text-muted); font-size: 1.2rem; cursor: pointer; transition: var(--transition); }
        .modal-close-btn:hover { color: var(--rm-white); }
        
        .modal-body { padding: 24px; }
        .modal-scoreboard { display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.02); padding: 20px; border-radius: 16px; margin-bottom: 25px; border: 1px solid rgba(255,255,255,0.03); }
        
        .modal-match-events { background: rgba(0,0,0,0.15); border-radius: 16px; padding: 20px; border: 1px solid rgba(255,255,255,0.03); max-height: 250px; overflow-y: auto; }
        .event-timeline-item { display: flex; gap: 15px; margin-bottom: 15px; font-size: 0.95rem; line-height: 1.5; }
        .event-timeline-item:last-child { margin-bottom: 0; }
        .event-minute { background: var(--rm-navy); border: 1px solid rgba(226,180,59,0.3); color: var(--rm-gold); font-weight: 700; padding: 2px 8px; border-radius: 6px; font-size: 0.8rem; height: fit-content; min-width: 35px; text-align: center; }
        .event-text { color: #e2e8f0; }

        @media (max-width: 768px) {
          .hero-banner { flex-direction: column; text-align: center; padding: 25px; }
          .hero-title-area { max-width: 100%; margin-bottom: 20px; }
          .badge-stars { justify-content: center; }
          .controls-row { flex-direction: column; align-items: stretch; }
          .search-box { width: auto; }
          .search-box:focus { width: auto; }
        }
      `}</style>

      {/* ==========================================
          رأس الصفحة (HERO BANNER) المحدث للملكي
          ========================================== */}
      <header className="hero-banner">
        <div className="hero-title-area">
          <div className="badge-stars">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="badge-star">★</span>
            ))}
          </div>
          <h1 className="main-title">
            أرشيف ومسيرة إمبراطورية <span className="rm-highlight">ريال مدريد</span> التاريخية
          </h1>
          <p className="subtitle">
            لوحة شرف النادي الأعظم في التاريخ؛ استعرض الإحصائيات، نتائج الكلاسيكو والملاحم القارية، وترتيب الليغا الإسبانية من 2020 إلى 2026.
          </p>
        </div>
        <div className="hero-logo-placeholder">👑</div>
      </header>

      {/* ==========================================
          لوحة التحكم واختيار المواسم والبحث
          ========================================== */}
      <div className="controls-row">
        <div className="season-tabs">
          {Object.keys(SEASONS_DATA).sort((a,b) => b-a).map((seasonKey) => (
            <button
              key={seasonKey}
              className={`season-tab ${selectedSeason === seasonKey ? 'active' : ''}`}
              onClick={() => setSelectedSeason(seasonKey)}
            >
              موسم {SEASONS_DATA[seasonKey].year}
            </button>
          ))}
        </div>
        
        <input 
          type="text" 
          className="search-box"
          placeholder="ابحث عن مباراة، منافس، أو بطولة..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* ==========================================
          ملخص تفاصيل الموسم المختار الحالي
          ========================================== */}
      {currentSeasonData && (
        <div className="season-summary-card">
          <h2 style={{ color: 'var(--rm-gold)', marginTop: 0, fontSize: '1.4rem' }}>📊 تقرير الإنجاز الفني للموسم</h2>
          <p style={{ lineHeight: '1.7', fontSize: '1.05rem', color: '#e2e8f0' }}>{currentSeasonData.summary}</p>
          
          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-value">{currentSeasonData.stats.points}</div>
              <div className="stat-label">النقاط بالدوري</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">{currentSeasonData.stats.played}</div>
              <div className="stat-label">المباريات</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">{currentSeasonData.stats.won}</div>
              <div className="stat-label">انتصار</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">{currentSeasonData.stats.drawn}</div>
              <div className="stat-label">تعادل</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">{currentSeasonData.stats.lost}</div>
              <div className="stat-label">هزيمة</div>
            </div>
            <div className="stat-box">
              <div className="stat-value"># {currentSeasonData.stats.rank}</div>
              <div className="stat-label">{currentSeasonData.stats.champion ? "🏆 بطل المسابقة" : "المركز النهائي"}</div>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          قائمة التصفح الداخلية (Tabs)
          ========================================== */}
      <nav className="inner-nav">
        <button 
          className={`nav-btn ${activeTab === 'matches' ? 'active' : ''}`}
          onClick={() => setActiveTab('matches')}
        >
          ⚔️ المباريات الكبرى ({filteredMatches.length})
        </button>
        <button 
          className={`nav-btn ${activeTab === 'table' ? 'active' : ''}`}
          onClick={() => setActiveTab('table')}
        >
          📋 جدول ترتيب الليغا
        </button>
        <button 
          className={`nav-btn ${activeTab === 'scorers' ? 'active' : ''}`}
          onClick={() => setActiveTab('scorers')}
        >
          🔱 هدافو الكيان
        </button>
      </nav>

      {/* ==========================================
          عرض المحتوى بناءً على الـ Tab المختار
          ========================================== */}
      <main className="tab-content">
        
        {/* 1. قائمة المباريات */}
        {activeTab === 'matches' && (
          <div className="matches-grid">
            {filteredMatches.length > 0 ? (
              filteredMatches.map((match) => (
                <div 
                  key={match.id} 
                  className="match-glow-card"
                  onClick={() => setSelectedMatch(match)}
                >
                  <div className="match-meta">
                    <span>{match.competition}</span>
                    <span>{match.date}</span>
                  </div>
                  <div className="match-teams-row">
                    <div className="team-block">
                      <div className="team-icon">🛡️</div>
                      <div className="team-name">{match.home}</div>
                    </div>
                    <div className="score-display">
                      <div className="goals-text">{match.homeScore} - {match.awayScore}</div>
                      <div className="vs-text">{match.status}</div>
                    </div>
                    <div className="team-block">
                      <div className="team-icon">🛡️</div>
                      <div className="team-name">{match.away}</div>
                    </div>
                  </div>
                  <div className="match-footer-tap">اضغط لفتح شريط الأحداث والريمونتادا ⚡</div>
                </div>
              ))
            ) : (
              <p style={{ textAlign: 'center', gridColumn: '1/-1', color: '#9ca3af' }}>لا توجد لقاءات مسجلة تطابق مدخلات البحث.</p>
            )}
          </div>
        )}

        {/* 2. جدول ترتيب الدوري الدوري */}
        {activeTab === 'table' && currentSeasonData && (
          <div className="table-responsive">
            <table className="league-table">
              <thead>
                <tr>
                  <th>الترتيب</th>
                  <th>النادي</th>
                  <th>لعب</th>
                  <th>فوز</th>
                  <th>تعادل</th>
                  <th>خسارة</th>
                  <th>له</th>
                  <th>عليه</th>
                  <th>النقاط</th>
                </tr>
              </thead>
              <tbody>
                {currentSeasonData.table.map((row, idx) => (
                  <tr key={idx} className={row.isReal ? "row-real" : ""}>
                    <td>
                      {row.rank === 1 ? <span className="gold-badge">🥇 1</span> : row.rank}
                    </td>
                    <td style={{ fontWeight: row.isReal ? 'bold' : 'normal' }}>
                      {row.name} {row.isReal && "👑"}
                    </td>
                    <td>{row.played}</td>
                    <td>{row.won}</td>
                    <td>{row.drawn}</td>
                    <td>{row.lost}</td>
                    <td>{row.gf}</td>
                    <td>{row.ga}</td>
                    <td style={{ fontWeight: 'bold', color: row.isReal ? 'var(--rm-gold)' : '#fff' }}>{row.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 3. قائمة الهدافين */}
        {activeTab === 'scorers' && currentSeasonData && (
          <div className="scorers-container">
            {currentSeasonData.scorers.map((scorer, idx) => (
              <div key={idx} className="scorer-profile-card">
                <div className="scorer-big-avatar">{scorer.avatar}</div>
                <div>
                  <div className="scorer-name">{scorer.name}</div>
                  <div className="scorer-stats-desc">شارك في {scorer.matches} مواجهة رسمية عبر هذا الموسم</div>
                </div>
                <div className="scorer-goals-pill">{scorer.goals} هدفاً</div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ==========================================
          المودال المنبثق (مركز تفاصيل الملحمة)
          ========================================== */}
      {selectedMatch && (
        <div className="match-center-overlay" onClick={() => setSelectedMatch(null)}>
          <div className="match-center-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-top">
              <div>
                <h3 style={{ margin: 0, color: 'var(--rm-gold)', fontSize: '1.2rem' }}>{selectedMatch.competition}</h3>
                <span style={{ fontSize: '0.85rem', color: '#9ca3af' }}>{selectedMatch.stadium} | قاضي اللقاء: {selectedMatch.referee}</span>
              </div>
              <button className="modal-close-btn" onClick={() => setSelectedMatch(null)}>✕</button>
            </div>
            
            <div className="modal-body">
              <div className="modal-scoreboard">
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{selectedMatch.home}</div>
                </div>
                <div style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--rm-gold)', padding: '0 20px' }}>
                  {selectedMatch.homeScore} - {selectedMatch.awayScore}
                </div>
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{selectedMatch.away}</div>
                </div>
              </div>

              {/* نسب الاستحواذ المخصصة للملكي */}
              <div style={{ marginBottom: '25px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
                  <span>التحكم في الرتم ({selectedMatch.home}): {selectedMatch.possession.home}%</span>
                  <span>({selectedMatch.away}): {selectedMatch.possession.away}%</span>
                </div>
                <div style={{ display: 'flex', height: '8px', borderRadius: '4px', overflow: 'hidden', background: '#1e293b' }}>
                  <div style={{ width: `${selectedMatch.possession.home}%`, background: 'var(--rm-gold)' }}></div>
                  <div style={{ width: `${selectedMatch.possession.away}%`, background: '#4b5563' }}></div>
                </div>
              </div>

              {/* أحداث المباراة المتسلسلة */}
              <div className="modal-match-events">
                <h4 style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '10px', margin: '0 0 15px 0', color: 'var(--rm-white)' }}>⏳ تفاصيل وحقائق اللقاء:</h4>
                {selectedMatch.details.events.map((event, index) => (
                  <div key={index} className="event-timeline-item">
                    <div className="event-minute">{event.min}</div>
                    <div className="event-text">
                      {event.type === 'goal' ? '⚽ ' : event.type.includes('card') ? '🟨 ' : '📢 '}
                      {event.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}