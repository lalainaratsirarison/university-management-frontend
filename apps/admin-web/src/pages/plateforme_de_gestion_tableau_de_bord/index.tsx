/* Généré depuis templates/stitch_plateforme_de_gestion/plateforme_de_gestion_tableau_de_bord/code.html — ne pas éditer à la main. */
export default function PlateformeDeGestionTableauDeBordPage() {
  return (
    <div className="stitch-page min-h-screen">
    <main className="w-full max-w-[1120px] bg-white rounded-[36px] p-4 md:p-5 app-shell-shadow flex flex-col lg:flex-row gap-5 lg:gap-6">
      <aside className="w-full lg:w-[68px] shrink-0 bg-[#F5F6F8] rounded-[24px] py-4 lg:py-6 px-4 lg:px-0 flex lg:flex-col items-center justify-between">
        <nav aria-label="Navigation principale" className="flex lg:flex-col items-center gap-5 lg:gap-7">
          <button aria-label="Rechercher" className="text-[#9CA3AF] hover:text-[#111111] transition-colors p-1.5" type="button">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7"></circle>
              <path d="M20 20l-3.5-3.5" strokeLinecap="round"></path>
            </svg>
          </button>
          <button aria-current="page" aria-label="Tableau de bord" className="text-[#111111] p-1.5" type="button">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <rect height={6.5} rx="1.5" width={6.5} x="3.5" y="3.5"></rect>
              <rect height={6.5} rx="1.5" width={6.5} x="14" y="3.5"></rect>
              <rect height={6.5} rx="1.5" width={6.5} x="3.5" y="14"></rect>
              <rect height={6.5} rx="1.5" width={6.5} x="14" y="14"></rect>
            </svg>
          </button>
          <button aria-label="Calendrier" className="text-[#9CA3AF] hover:text-[#111111] transition-colors p-1.5" type="button">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <rect height={15.5} rx="2.5" width={17} x="3.5" y="5"></rect>
              <path d="M8 3.5V6.5M16 3.5V6.5M3.5 9.5h17" strokeLinecap="round"></path>
              <circle cx="8.5" cy="13.5" fill="currentColor" r="0.8"></circle>
              <circle cx="12" cy="13.5" fill="currentColor" r="0.8"></circle>
              <circle cx="15.5" cy="13.5" fill="currentColor" r="0.8"></circle>
            </svg>
          </button>
          <button aria-label="Messages" className="text-[#9CA3AF] hover:text-[#111111] transition-colors p-1.5" type="button">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path d="M4.5 6.5A2.5 2.5 0 017 4h10a2.5 2.5 0 012.5 2.5v7A2.5 2.5 0 0117 16H9.5l-4 3.5V6.5z" strokeLinecap="round" strokeLinejoin="round"></path>
              <path d="M8.5 8.5h7M8.5 11.5h4.5" strokeLinecap="round"></path>
            </svg>
          </button>
          <button aria-label="Profil" className="text-[#9CA3AF] hover:text-[#111111] transition-colors p-1.5" type="button">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <circle cx="12" cy="8.5" r="3.5"></circle>
              <path d="M5.5 19.5c1.2-3 3.7-4.5 6.5-4.5s5.3 1.5 6.5 4.5" strokeLinecap="round"></path>
            </svg>
          </button>
          <button aria-label="Paramètres" className="text-[#9CA3AF] hover:text-[#111111] transition-colors p-1.5" type="button">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </button>
        </nav>
        <button aria-label="Déconnexion" className="text-[#9CA3AF] hover:text-[#111111] transition-colors p-1.5" type="button">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path d="M14 5H7.5A2.5 2.5 0 005 7.5v9A2.5 2.5 0 007.5 19H14" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M11 12h8.5m0 0l-2.8-2.8m2.8 2.8l-2.8 2.8" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
        </button>
      </aside>
      <section className="w-full lg:w-[320px] xl:w-[335px] shrink-0 py-3 px-2 lg:px-3 flex flex-col justify-between">
        <div>
          <header className="flex items-center gap-3 mb-7">
            <img alt="Marc Laurent" className="w-9 h-9 rounded-full object-cover bg-[#F5F6F8]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSNnYLDAUPgbUURLWiFw0qVH6ae85uhjJgN--nbLKIGabni0huYRdckNppf1Fg9dBBQxAKBMDeTdrijvD-OanReMND9PdXW9wuJQ_gDu9RJRgNYCgTWZ71Im-f_OBVHAYzJU6TtDlN4n2jnzN4-uthTANezOkNQbCVQoAQ0jwgPygGH51L44I9frTZ-tEL_8MemQaWAz2V-t5XzHBQ5lSWKz95JBmT4l1V-IZyEWA" />
            <div className="leading-tight">
              <p className="text-[11px] font-semibold text-[#6B7280]">
                Marc Laurent,
              </p>
              <p className="text-[11px] text-[#9CA3AF]">
                Directeur des Opérations
              </p>
            </div>
          </header>
          <div className="mb-8">
            <h1 className="text-[28px] xl:text-[31px] font-extrabold text-[#111111] leading-[1.12] tracking-[-0.02em] mb-3.5">
              {"Gestion de projet & Opérations"}
            </h1>
            <p className="text-[12px] leading-[1.55] text-[#6B7280]">
              {"Pilotez vos équipes, suivez vos indicateurs clés et optimisez vos flux de travail en temps réel."}
            </p>
          </div>
          <div data-purpose="reviews-section">
            <h2 className="text-[16px] font-bold text-[#111111] mb-4">
              Avis
            </h2>
            <div className="space-y-4">
              <article className="flex items-start gap-3">
                <div className="flex flex-col items-center shrink-0">
                  <img alt="Julie L." className="w-9 h-9 rounded-full object-cover mb-1.5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDieEc43-CaQXHILqLRBwhtU1glLB36u4mlxOgJq7QDasloP7K6NSLVBCFtbVXVdSOIAp7NgX1w7xZUYSf_y1jURTvfMxRRbryAxkOrjbZHL6zLi9gbwFkLKCAKXFh_fee9jbYAT30DEacL17L8Lh3E_dFTQJ7U5A_kUz0S2m_LGWapzhLSWKb1dP1AYEoj7qOIQEjPzFbE01SaopMR3xExCPZbXhAmA1SCx1UrMIo" />
                  <span className="text-[10px] text-[#9CA3AF] font-medium">
                    16 Avr
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-[12.5px] font-bold text-[#111111]">
                      Julie L.
                    </h3>
                    <div className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5 text-[#FFC82C]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l2.6 6.8L22 12l-7.4 3.2L12 22l-2.6-6.8L2 12l7.4-3.2L12 2z"></path>
                      </svg>
                      <span className="text-[12px] font-bold text-[#111111]">
                        4.8
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] leading-[1.45] text-[#6B7280]">
                    {"J'apprécie vraiment la flexibilité des tableaux de bord. Je peux adapter le suivi à mon rythme et à mes priorités."}
                  </p>
                </div>
              </article>
              <article className="flex items-start gap-3">
                <div className="flex flex-col items-center shrink-0">
                  <img alt="Maxime N." className="w-9 h-9 rounded-full object-cover mb-1.5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqP-Ti7ofee-2FoxrYTHo2ZrnNr7P_c7ai7y8rSa0-qYscub5SZ2s0l2hB3V9xgMy_X5rkOkZdZGTGyUiuRMZys-SL_wCdCFfQuC6SI6FKcSCjGc6JklZkYX90fvpTFIy6dO8uTT07o1u366hi1IsshpVUbGZGTwHzdc_IGlb1TU9GheUvRLIb_1aeTC3diCVHfMqvpzi7-v-yY79HOK_wJbg4mUqHDCvUchopIEQ" />
                  <span className="text-[10px] text-[#9CA3AF] font-medium">
                    02 Avr
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-[12.5px] font-bold text-[#111111]">
                      Maxime N.
                    </h3>
                    <div className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5 text-[#FFC82C]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l2.6 6.8L22 12l-7.4 3.2L12 22l-2.6-6.8L2 12l7.4-3.2L12 2z"></path>
                      </svg>
                      <span className="text-[12px] font-bold text-[#111111]">
                        5.0
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] leading-[1.45] text-[#6B7280]">
                    {"Bien plus qu'un simple outil de gestion. La plateforme supprime toute friction dans la coordination d'équipe."}
                  </p>
                </div>
              </article>
              <article className="flex items-start gap-3">
                <div className="flex flex-col items-center shrink-0">
                  <img alt="Nelly B." className="w-9 h-9 rounded-full object-cover mb-1.5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACxoPKMlF8oANJlprD8IM6lOH0g4aXATIvCH-i2TQ83Qa7I39anNsyHrjvsgrh9-_oOuaKXwm7xcrmH0Uco8PJVm6kOFmbMlokKQT007-Isv9YiQui3dbk0XZKpGODBbi9QkRcAzSMAJIhgR_5dU-5mfnKKDCprTo8oItCROu4zjluGCthy_9wcK4ZlljEz_qhBbveXRtDA9tkIhC--CDlVPMBD41GOUsKRaWkm-w" />
                  <span className="text-[10px] text-[#9CA3AF] font-medium">
                    28 Mar
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-[12.5px] font-bold text-[#111111]">
                      Nelly B.
                    </h3>
                    <div className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5 text-[#FFC82C]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l2.6 6.8L22 12l-7.4 3.2L12 22l-2.6-6.8L2 12l7.4-3.2L12 2z"></path>
                      </svg>
                      <span className="text-[12px] font-bold text-[#111111]">
                        5.0
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] leading-[1.45] text-[#6B7280]">
                    {"Une interface très claire et intuitive. Une approche pratique qui facilite le pilotage quotidien."}
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
        <div className="mt-5 text-center">
          <a className="text-[11.5px] font-semibold text-[#111111] underline underline-offset-4 hover:text-[#F47B44] transition-colors" href="#avis">
            {"Tout voir"}
          </a>
        </div>
      </section>
      <section className="flex-1 bg-[#F5F6F8] rounded-[28px] p-4 md:p-5 flex flex-col gap-4">
        <article className="relative bg-[#111111] rounded-[24px] p-6 md:p-7 min-h-[285px] flex flex-col justify-between overflow-hidden">
          <div className="relative z-10 max-w-[270px]">
            <h2 className="text-[26px] md:text-[30px] font-extrabold text-white leading-[1.15] tracking-[-0.02em] mb-4">
              {"Introduction à la plateforme"}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-[12px] text-white/90 font-medium">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#FFC82C]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l2.6 6.8L22 12l-7.4 3.2L12 22l-2.6-6.8L2 12l7.4-3.2L12 2z"></path>
                </svg>
                <span className="font-bold">
                  4.8
                </span>
              </span>
              <span className="flex items-center gap-1.5 text-white/80">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path d="M6 19v-5M12 19V9M18 19V5" strokeLinecap="round"></path>
                </svg>
                <span>
                  Avancé
                </span>
              </span>
              <span className="flex items-center gap-1.5 text-white/80">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="8.5"></circle>
                  <path d="M12 7.5V12l3 2" strokeLinecap="round"></path>
                </svg>
                <span>
                  6 mois
                </span>
              </span>
            </div>
          </div>
          <div className="relative z-10 mt-8">
            <button className="bg-[#FFC82C] hover:bg-[#f5bc1a] text-[#111111] font-bold text-[12px] px-8 py-3 rounded-full transition-transform active:scale-95" type="button">
              {"Essayer gratuitement"}
            </button>
          </div>
          <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-[260px] md:w-[295px] pointer-events-none">
            <svg className="w-full h-full" fill="none" viewBox="0 0 300 290">
              <path d="M115 290C115 245 78 228 74 175C70 122 110 105 142 78C174 51 232 10 300 10V290H115Z" fill="#FFC82C"></path>
              <path d="M235 32C250 18 272 10 292 8" stroke="#FFC82C" strokeLinecap="round" strokeWidth={2.5}></path>
              <path d="M88 232C112 228 135 236 155 258" stroke="#111111" strokeLinecap="round" strokeWidth={2}></path>
              <path d="M72 252C95 250 116 258 132 276" stroke="#111111" strokeLinecap="round" strokeWidth={2}></path>
              <path d="M190 250C205 268 202 285 182 290" stroke="#111111" strokeLinecap="round" strokeWidth={2}></path>
              <rect fill="#F47B44" height={225} rx="14" width={142} x="132" y="72"></rect>
              <circle cx="147" cy="85" fill="#FFFFFF" r="3"></circle>
              <circle cx="157" cy="85" fill="#FFFFFF" r="3"></circle>
              <circle cx="167" cy="85" fill="#FFFFFF" r="3"></circle>
              <rect fill="#FFFFFF" height={196} rx="8" width={122} x="142" y="96"></rect>
              <path d="M148 160C165 135 178 138 192 155C206 172 222 120 238 118C248 117 256 125 262 132" stroke="#D1D5DB" strokeLinecap="round" strokeWidth={2}></path>
              <path d="M148 195C168 182 182 192 200 198C218 204 232 175 248 178C254 179 258 182 262 185" stroke="#D1D5DB" strokeLinecap="round" strokeWidth={2}></path>
              <circle cx="173" cy="140" fill="#E91E63" r="5"></circle>
              <circle cx="175" cy="186" fill="#E91E63" r="5"></circle>
              <circle cx="201" cy="197" fill="#E91E63" r="5"></circle>
              <circle cx="230" cy="182" fill="#E91E63" r="5"></circle>
              <circle cx="234" cy="120" fill="#E91E63" r="5"></circle>
              <rect fill="#E5E7EB" height={6} rx="3" width={95} x="155" y="222"></rect>
              <rect fill="#E5E7EB" height={6} rx="3" width={80} x="155" y="236"></rect>
              <rect fill="#E5E7EB" height={6} rx="3" width={90} x="155" y="250"></rect>
              <g transform="translate(88, 128)">
                <rect fill="#E91E63" height={14} rx="7" transform="rotate(-38 0 68)" width={46} x="0" y="68"></rect>
                <rect fill="#F9A8D4" height={10} rx="2" transform="rotate(-38 30 44)" width={14} x="30" y="44"></rect>
                <circle cx="76" cy="36" fill="#FFFFFF" fill-opacity="0.35" r="32" stroke="#F9A8D4" strokeWidth={7}></circle>
              </g>
            </svg>
          </div>
        </article>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-1">
          <article className="md:col-span-4 bg-[#F47B44] rounded-[24px] p-5 relative overflow-hidden min-h-[210px] flex flex-col justify-between">
            <h3 className="relative z-10 text-[19px] font-extrabold text-white leading-[1.2] max-w-[130px]">
              {"Passer à l'offre Pro"}
            </h3>
            <svg className="absolute inset-0 w-full h-full pointer-events-none" fill="none" viewBox="0 0 180 170">
              <path d="M0 115C38 100 72 82 118 82C145 82 165 92 180 105V170H0V115Z" fill="#FFC82C"></path>
              <path d="M112 20C140 28 158 52 162 78" stroke="#FDBA74" strokeDasharray="5 5" strokeLinecap="round" strokeWidth={2}></path>
              <path d="M62 128C88 134 115 148 134 166" stroke="#FDBA74" strokeDasharray="5 5" strokeLinecap="round" strokeWidth={2}></path>
              <circle cx="148" cy="108" fill="#E91E63" r="26"></circle>
              <circle cx="140" cy="96" fill="#FFFFFF" r="3.5"></circle>
              <circle cx="150" cy="94" fill="#FFFFFF" r="2.2"></circle>
              <path d="M-8 145L32 115L58 148L18 175Z" fill="#581C3C"></path>
              <path d="M22 122L38 110L64 142L48 154Z" fill="#E91E63"></path>
              <path d="M44 116C54 108 72 104 92 100C100 98 106 104 102 110C96 116 84 118 78 120C88 122 92 130 85 135C78 140 65 142 54 138L44 116Z" fill="#FFFFFF"></path>
            </svg>
          </article>
          <div className="md:col-span-8 flex flex-col justify-between gap-3.5">
            <article className="bg-white rounded-[20px] px-4 py-3.5 card-soft-shadow flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-full bg-[#FFC82C] shrink-0 relative overflow-hidden flex items-center justify-center">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 44 44">
                    <circle cx="18" cy="26" fill="#E91E63" r="14"></circle>
                    <path d="M8 14C16 10 28 12 34 22" stroke="#FFFFFF" strokeLinecap="round" strokeWidth={1.5}></path>
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="text-[14px] font-bold text-[#111111] truncate">
                    Suivi des tâches & Équipes
                  </h3>
                  <p className="text-[11px] text-[#6B7280] truncate">
                    Gestion agile des projets
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <svg className="w-4 h-4 text-[#FFC82C]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l2.6 6.8L22 12l-7.4 3.2L12 22l-2.6-6.8L2 12l7.4-3.2L12 2z"></path>
                </svg>
                <span className="text-[14px] font-bold text-[#111111]">
                  8.4
                </span>
              </div>
            </article>
            <article className="bg-white rounded-[20px] px-4 py-3.5 card-soft-shadow flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-full bg-[#FDBA74] shrink-0 relative overflow-hidden flex items-center justify-center">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 44 44">
                    <path d="M0 10C14 14 22 26 20 44H0V10Z" fill="#F47B44"></path>
                    <path d="M18 0C22 16 32 24 44 26V0H18Z" fill="#FB923C"></path>
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="text-[14px] font-bold text-[#111111] truncate">
                    Analyse & Rapports
                  </h3>
                  <p className="text-[11px] text-[#6B7280] truncate">
                    Tableaux de bord en temps réel
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <svg className="w-4 h-4 text-[#FFC82C]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l2.6 6.8L22 12l-7.4 3.2L12 22l-2.6-6.8L2 12l7.4-3.2L12 2z"></path>
                </svg>
                <span className="text-[14px] font-bold text-[#111111]">
                  7.8
                </span>
              </div>
            </article>
            <article className="bg-white rounded-[20px] px-4 py-3.5 card-soft-shadow flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-full bg-[#FBCFE8] shrink-0 relative overflow-hidden flex items-center justify-center">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 44 44">
                    <circle cx="14" cy="22" fill="#881337" r="14"></circle>
                    <circle cx="10" cy="18" fill="#E91E63" r="5"></circle>
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="text-[14px] font-bold text-[#111111] truncate">
                    Automatisation des flux
                  </h3>
                  <p className="text-[11px] text-[#6B7280] truncate">
                    Optimisation des processus
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <svg className="w-4 h-4 text-[#FFC82C]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l2.6 6.8L22 12l-7.4 3.2L12 22l-2.6-6.8L2 12l7.4-3.2L12 2z"></path>
                </svg>
                <span className="text-[14px] font-bold text-[#111111]">
                  9.3
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
    </div>
  );
}
