/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_messagerie_demandes_administratives/code.html — ne pas éditer à la main. */
export default function MessagerieDemandesAdministrativesPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface-container-low rounded-r-lg">
      <div className="flex flex-col items-center gap-space-lg">
        <div className="w-11 h-11 rounded-full overflow-hidden bg-surface-container-highest flex items-center justify-center ambient-shadow">
          <img className="w-full h-full object-cover" data-alt="Portrait éditorial minimaliste du Doyen de l'université dans un bureau lumineux moderne. L'éclairage doux met en valeur un costume sombre élégant sur un fond blanc et gris clair épuré, reflétant une esthétique universitaire contemporaine et chaleureuse." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXxVelQpeqzruSBMaP4kG97jj4c7WdLWawkkPCJlgGA8BkRHFLVLhk49rJ8Q7rg3atb0MSFICcQia-Egepkr07-r4zcyj8Jud8rwXPjC0Ux4YkjjhI98huxan5ut8vjscNSoC6050swsqf2t4KltUd2blTXe4_j3BIsHZ9un0kV6uRVsL7DDQW3kJdC8RthGRPZkeSMiC9Rf8LMApkKmQmskMPYUTHsKn8zf49Kqc" />
        </div>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-space-md mt-4">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
          </a>
          <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
              school
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined">
              calendar_month
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-space-sm">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-20 md:pb-0">
      <header className="bg-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-space-lg">
            <span className="font-headline-sm text-headline-sm text-on-surface tracking-tight font-bold">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-64 md:w-80 ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 w-full font-body-sm text-body-sm text-on-surface placeholder:text-outline" id="search-input" placeholder="Rechercher un étudiant, un ticket..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-space-sm">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]">
                help_outline
              </span>
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-highest ml-1 ambient-shadow">
              <img className="w-full h-full object-cover" data-alt="Avatar du Doyen de l'université, homme souriant en tenue académique moderne, éclairage naturel doux, arrière-plan blanc minimaliste cohérent avec un portail universitaire contemporain." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGAVtQJ0T7kCrXcfzj73KXcDYk96tDpFST_nGE3u_vAD1cVT_0kcEI-mnBZtykmLMixFT9BE1mISs2KcO8ZTHLIyMW-FkmWxdTMoVNp9ptIdBjUerglyKEk-8AaIY7rwMsahMgHJB2ooZgZCf63Eyj2tXD3hvlwtJbndeUyat9yXimkwTUjdKuuHelqEQLvBgl58-VCcqSvBGmLZ9MLa5EzjoznPPaHyuTqjy78EE" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-6 flex flex-col gap-space-lg">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
          <div>
            <p className="font-label-sm text-label-sm text-on-surface-variant mb-1">
              Administration · Scolarité
            </p>
            <h1 className="font-headline-lg-mobile md:font-headline-md text-headline-lg-mobile md:text-headline-md text-on-surface">
              Messagerie & demandes administratives
            </h1>
          </div>
          <div aria-label="Filtrer les demandes" className="flex items-center gap-space-sm overflow-x-auto no-scrollbar pb-1" role="tablist">
            <button className="filter-tab px-4 py-2 rounded-full font-label-lg text-label-lg bg-primary-container text-on-primary transition-all duration-200 whitespace-nowrap" data-filter="all" type="button">
              {"Toutes (24)"}
            </button>
            <button className="filter-tab px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 whitespace-nowrap ambient-shadow" data-filter="pending" type="button">
              {"En attente (8)"}
            </button>
            <button className="filter-tab px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 whitespace-nowrap ambient-shadow" data-filter="in_progress" type="button">
              {"En cours (5)"}
            </button>
            <button className="filter-tab px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 whitespace-nowrap ambient-shadow" data-filter="done" type="button">
              {"Traitées (11)"}
            </button>
          </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-space-sm" id="request-list">
            <button className="request-item text-left w-full p-4 rounded-2xl bg-surface-container-low ring-2 ring-primary-container transition-all duration-200 flex items-start gap-3" data-id="req-412" data-status="pending" type="button">
              <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 bg-surface-container-highest">
                <img className="w-full h-full object-cover" data-alt="Portrait d'une étudiante universitaire nommée Léa Moreau, jeune femme souriante avec cheveux bruns, pull clair décontracté, lumière naturelle douce sur fond neutre lumineux." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZ_JT5IdTIZlNUEzcz63hfQSnXe82OtlS4FSmnldPJPWfDHb3NoAr5Qpngwi3qVrkF04XUqXqocP370Zw45fMlvbfKXcc6PBKU7amgBXddP-nFF_h6hjB155hq4YRjZFa3MFdv52UlWoH3YA7OsFhOMx1KzrbRXg6kSdyDN_YaoKWK7lEW4g_aI_L_DD9exuwxYlRDZIUxH_ALgdm4GrPe_zYviZ4oL1IZGmBpWgs" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-title-md text-title-md text-on-surface truncate">
                    Léa Moreau
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant shrink-0">
                    il y a 15 min
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface truncate mb-2">
                  Demande d'attestation de réussite S4
                </p>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-label-sm text-label-sm bg-tertiary-fixed text-on-tertiary-fixed-variant">
                    {"En attente"}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    #REQ-2025-412
                  </span>
                </div>
              </div>
            </button>
            <button className="request-item text-left w-full p-4 rounded-2xl bg-surface-container-lowest hover:bg-surface-container-low ambient-shadow transition-all duration-200 flex items-start gap-3" data-id="req-411" data-status="pending" type="button">
              <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 bg-surface-container-highest">
                <img className="w-full h-full object-cover" data-alt="Portrait d'un étudiant universitaire nommé Lucas Petit, jeune homme aux cheveux courts, chemise sobre, expression attentive, éclairage de studio doux sur fond clair minimaliste." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTenrGcvoMGrMzwNVXFzoUbuqur-YzeUCO6Co279qjrhIE6E0dDaRgVJMKM6ERMSIBHYXfwBS-D1xNyuhFOtAUWAl2xWAQU0rpZ37im39xiEllmG4giLFanSsXFfYdz89S-_UeDMPnvGuryPZleWEhTRPY-E19VnXDuya-EJ5YqniM63b3BcZKp5scIcKtSZnTKpwN27GYoR7I_wf863pOreWkNCfDFdLAAOn3jNA" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-title-md text-title-md text-on-surface truncate">
                    Lucas Petit
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant shrink-0">
                    il y a 1 h
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant truncate mb-2">
                  Recours note examen Algorithmique
                </p>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-label-sm text-label-sm bg-secondary-container text-on-secondary-fixed">
                    {"Urgent"}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    #REQ-2025-411
                  </span>
                </div>
              </div>
            </button>
            <button className="request-item text-left w-full p-4 rounded-2xl bg-surface-container-lowest hover:bg-surface-container-low ambient-shadow transition-all duration-200 flex items-start gap-3" data-id="req-408" data-status="in_progress" type="button">
              <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 bg-surface-container-highest">
                <img className="w-full h-full object-cover" data-alt="Portrait d'une étudiante universitaire nommée Emma Dubois, jeune femme avec lunettes fines et veste beige, sourire discret, arrière-plan blanc épuré et lumineux." src="https://lh3.googleusercontent.com/aida-public/AB6AXuADtWoxQ73ji4PZrs_2nEAfyNQBLwuGfwcjVBvoGJhYqoQaBBR39QEMn7JLKoBhPNK3-ZgLvipLw-6ats35QyI0omQFqLhtXANCXi874yZ5quOTsDiAGZ2s5y3KfqEFqAnqIz9PACG_fQtK9WoghQdfWJ_660_hQrwjdCnKDFUGk3-otMFeh6d2WoYpLcSa_r9E4YP0dzo9ZlPpRMd9UJilmWy_blDhDUpNU19srzc" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-title-md text-title-md text-on-surface truncate">
                    Emma Dubois
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant shrink-0">
                    hier
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant truncate mb-2">
                  Renouvellement bourse CROUS
                </p>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-label-sm text-label-sm bg-surface-container-high text-on-surface">
                    {"En cours"}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    #REQ-2025-408
                  </span>
                </div>
              </div>
            </button>
            <button className="request-item text-left w-full p-4 rounded-2xl bg-surface-container-lowest hover:bg-surface-container-low ambient-shadow transition-all duration-200 flex items-start gap-3" data-id="req-399" data-status="done" type="button">
              <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 bg-surface-container-highest">
                <img className="w-full h-full object-cover" data-alt="Portrait d'un étudiant universitaire nommé Karim Mansouri, jeune homme souriant avec veste sombre décontractée, lumière naturelle douce, fond neutre clair de campus moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVJ2F__hnETMj6FjU5hMiWLTCZlrRG9lWkswQQdp3AmLB1mYsmozT4qbfqZaSYfqoDJK8Zt96AFIg4JEX1yNrvfckBW1HHjUdnroKqgJNf9Iox6ZgubBQYyFb0HrG5YjWjqtik9EKLZizmqxkO5lW7mrqV8jLI9aX8Lz4DQDY4mYenAPeSkakzVmBkw2aX5LqpW5rjoUYPlGfgl2AantygCBJbSNWizirXBHoWW9E" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-title-md text-title-md text-on-surface truncate">
                    Karim Mansouri
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant shrink-0">
                    12 oct.
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant truncate mb-2">
                  Changement de groupe TD
                </p>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-label-sm text-label-sm bg-primary-fixed text-on-primary-fixed">
                    {"Traité"}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    #REQ-2025-399
                  </span>
                </div>
              </div>
            </button>
          </div>
          <div className="lg:col-span-7 xl:col-span-8 bg-surface-container-lowest rounded-lg ambient-shadow flex flex-col overflow-hidden">
            <div className="p-5 md:p-6 bg-surface-container-lowest flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-highest shrink-0">
                  <img className="w-full h-full object-cover" data-alt="Portrait de l'étudiante Léa Moreau en L3 Informatique, sourire naturel, style éditorial clair et lumineux sur fond blanc." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNtMBhkhezFcBxt5jdwib_bqgkHUX9Hc898ZiYtOc_1MnGeKL_K6Zwr-GChdd80rwaonbKacdiQXGwjkc__vjIQdY1E33BCb_RYhO1OmROsE1uWEtLujbaRYBfjcRif643fwFcKRemFj1sFPCyFR-IrgYew_qjbedsTeLtbLRL7ZVmjk6mPqnf4PCU8lHm8rFp4p6vnz7DwqEyYmjHHGx3CKqoZuqTotWYlzCSMTg" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-headline-sm text-headline-sm text-on-surface" id="detail-student-name">
                      Léa Moreau · L3 Informatique
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant" id="detail-ticket-id">
                      #REQ-2025-412
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5" id="detail-subject">
                    Objet : Demande d'attestation de réussite S4
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-space-sm">
                <select aria-label="Statut de la demande" className="rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-lg text-label-lg border-none py-2 pl-4 pr-8 focus:ring-2 focus:ring-primary-container cursor-pointer">
                  <option selected>
                    En attente
                  </option>
                  <option>
                    En cours
                  </option>
                  <option>
                    Traité
                  </option>
                </select>
                <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg hover:bg-tertiary-fixed transition-all duration-200" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    verified
                  </span>
                  <span>
                    Approuver & Générer
                  </span>
                </button>
              </div>
            </div>
            <div className="p-5 md:p-6 bg-surface-container-low/60 flex flex-col gap-space-md max-h-[420px] overflow-y-auto" id="message-thread">
              <div className="flex items-start gap-3 max-w-2xl">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container-highest shrink-0 mt-1">
                  <img className="w-full h-full object-cover" data-alt="Avatar miniature de Léa Moreau, étudiante en L3 Informatique, style photographique clair." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB89hH6EhgLwDr37LvsQ3NgrQ54XHwzf0_HGXUV_ilbtyeoJwMe_MDB4iO7AgQtjYbFd-9S9go7gxnqVQfhtHv_2C_mXuI8A6FVzDr2nRPIXyMw16rg79z2dZBOl--lMzGWx-0RTIQi3gxZzAetNqFD7GJ9F_bK27q9nAT7iyjVORFVwKm_m60V36iOpyHwowHZtPeCL8DPtnUtluJWvOXyL2S5byoa7p1PCkwCOXM" />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-label-sm text-label-sm text-on-surface font-semibold">
                      Léa Moreau
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Aujourd'hui, 10:12
                    </span>
                  </div>
                  <div className="bg-surface-container-lowest p-4 rounded-2xl rounded-tl-none ambient-shadow font-body-md text-body-md text-on-surface">
                    {"Bonjour,"}
                    <br />
                    <br />
                    {"Je souhaiterais obtenir mon attestation de réussite pour le semestre 4 (L3 Informatique) afin de finaliser mon dossier de candidature en stage de fin d'études. Pourriez-vous me la transmettre au format PDF signé ?"}
                    <br />
                    <br />
                    {"Merci par avance pour votre aide."}
                  </div>
                </div>
              </div>
              <div className="flex items-start justify-end gap-3 self-end max-w-2xl">
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Aujourd'hui, 10:20
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface font-semibold">
                      Scolarité · UniPortail
                    </span>
                  </div>
                  <div className="bg-primary-container text-on-primary p-4 rounded-2xl rounded-tr-none font-body-md text-body-md">
                    {"Bonjour Léa, votre demande #REQ-2025-412 a bien été enregistrée. Nous vérifions la validation de vos crédits ECTS du S4 auprès du jury avant d'émettre le document officiel."}
                  </div>
                </div>
              </div>
            </div>
            <div className="p-5 md:p-6 bg-surface-container-lowest flex flex-col gap-space-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-label-sm text-label-sm text-on-surface-variant mr-1">
                  Modèles :
                </span>
                <button className="template-btn px-3 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm transition-all duration-200" data-template="Bonjour Léa, votre attestation de réussite S4 est prête et disponible en téléchargement dans votre espace documents." type="button">
                  {"Attestation prête"}
                </button>
                <button className="template-btn px-3 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm transition-all duration-200" data-template="Bonjour Léa, il nous manque une pièce justificative (copie de votre carte étudiante) pour finaliser votre dossier." type="button">
                  {"Pièce manquante"}
                </button>
              </div>
              <form className="flex items-end gap-3 mt-1" id="reply-form">
                <div className="flex-1 bg-surface-container-low rounded-2xl p-3 focus-within:ring-2 focus-within:ring-primary-container transition-all duration-200">
                  <textarea className="w-full bg-transparent border-none focus:ring-0 p-0 resize-none font-body-md text-body-md text-on-surface placeholder:text-outline" id="reply-input" placeholder="Rédiger une réponse à Léa Moreau..." rows={2}></textarea>
                </div>
                <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-all duration-200 shrink-0" type="submit">
                  <span>
                    Envoyer
                  </span>
                  <span className="material-symbols-outlined text-[18px]">
                    send
                  </span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Accueil
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-0.5 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
    </nav>
    </div>
  );
}
