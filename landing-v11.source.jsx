const { useState, useEffect, useRef, useCallback } = React;

/* ============================================================
   INTRO SPLASH — fracture dissolve animation
   Pure CSS + vanilla JS text splitting. No npm, no Framer Motion.
   ============================================================ */
function IntroSplash() {
  const alreadySeen = typeof sessionStorage !== 'undefined' && sessionStorage.getItem('previsio_splash_seen') === '1';
  const [gone, setGone] = useState(alreadySeen);
  const { t } = useLanguage();
  const containerRef = useRef(null);

  useEffect(() => {
    if (alreadySeen) return;
    const el = containerRef.current;
    if (!el) return;

    sessionStorage.setItem('previsio_splash_seen', '1');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setGone(true);
      return;
    }

    const HOLD = 3100; // hold before fracture starts
    const FRACTURE = 1200; // fracture animation duration
    const FADE_OUT = 900; // screen fade out

    // Step 1: fracture subtitle letters
    const s1 = setTimeout(() => {
      const sub = el.querySelector('.splash-sub');
      if (!sub) return;
      const text = sub.textContent;
      sub.innerHTML = '';
      [...text].forEach((ch, i) => {
        const span = document.createElement('span');
        span.className = 'splash-letter';
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        span.style.setProperty('--dx', (Math.random() - 0.5) * 120 + 'px');
        span.style.setProperty('--dy', (Math.random() - 0.5) * 80 + 'px');
        span.style.setProperty('--dr', (Math.random() - 0.5) * 30 + 'deg');
        span.style.setProperty('--delay', Math.random() * 0.35 + 's');
        sub.appendChild(span);
      });
      sub.classList.add('fracturing');
    }, HOLD);

    // Step 2: fade out screen + logo exit
    const s2 = setTimeout(() => {
      if (el) el.classList.add('fading-out');
    }, HOLD + FRACTURE * 0.4);

    // Step 3: remove from DOM
    const s3 = setTimeout(() => {
      setGone(true);
    }, HOLD + FRACTURE + FADE_OUT);

    return () => {clearTimeout(s1);clearTimeout(s2);clearTimeout(s3);};
  }, []);

  if (gone) return null;

  return (
    <div className="splash-screen" ref={containerRef}>
      <div className="splash-overlay"></div>
      <div className="splash-content">
        <div className="splash-title-row">
          <img src='logo-full.png' alt="Previsio" className="splash-logo" style={{ height: 420, maxWidth: '80vw' }} />
        </div>
        <div className="splash-sub">{t('splash_sub')}</div>
      </div>
    </div>);

}


function GlobalVideoBackground() {
  return (
    <div className="global-video-bg" aria-hidden="true">
      <video
        className="global-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        ref={(el) => {
          if (el) {
            el.muted = true;
            el.play().catch(() => {});
          }
        }}>
        
        <source src="previsio-hero-loop.mp4" type="video/mp4" />
      </video>
      <div className="global-video-overlay" />
    </div>);

}

// ============================================================
// LANGUAGE CONTEXT — compact translations for key UI strings
// Technical content (feature descriptions, methodology math, dashboard labels)
// stays in English as it's domain-specific professional terminology.
// ============================================================

const T = {
  en: {
    splash_sub: 'Statistical forecasting, on your desktop',
    hero_eyebrow: 'Statistical forecasting platform for financial markets',
    hero_h1a: 'The forecast report',
    hero_h1b: 'is already written.',
    hero_lede: "Previsio transforms proprietary price histories into quantitative forecasts and, when the available calibration evidence is sufficient, prediction intervals and model-based probabilities — then hands you a structured report, ready for internal review, already written. Every published number is traceable, reproducible and produced exclusively by the quantitative engine.",
    hero_cta1: 'Request a free trial',
    hero_disclaimer: 'Research and decision-support tool · not investment advice',
    hero_pillars: 'Precision · Reliability · Convenience',
    hero_cta2: 'See what it produces',
    stat_models: "time-series models",
    stat_models_lab: 'In parallel',
    stat_speed_lab: 'Per forecast',
    stat_repro: 'Reproducible',
    engine_eyebrow: 'How it works',
    engine_h2a: 'A guided configuration.',
    engine_h2b: "Core quantitative outputs,",
    engine_h2c: "published only when supported.",
    engine_lede: "You configure a ticker, a target date, analysis depth and confidence level, and optionally a target threshold, threshold direction, price range and Time Travel reference date. The engine reads the selected dataset, runs up to eight forecasting models according to the horizon and available history, and weights the valid models by their historical performance on that asset. A valid completed run publishes the point forecast; the prediction interval and requested threshold or range probabilities are published whenever their calibration samples are sufficient to estimate them. With independent result validation enabled, the probabilities are rated High, Medium or Low against a simple reference on past data; the interval has its own judgment, based on many years of market data. Unsupported outputs are reported as not estimable rather than assigned an invented value. Given the same dataset, parameters and engine version, published outputs are reproducible.",
    features_eyebrow: 'What you get',
    features_h2: "Eight time-series forecasting models, empirical intervals, probabilities and professional reports.",
    analytics_eyebrow: 'Outputs',
    analytics_h2: "Core quantitative outputs, published only when supported by the data, plus an optional directional indicator.",
    analytics_lede: "Calculated forecasts, intervals and probabilities are distinguished from independent out-of-sample reliability assessments. High, Medium and Low say whether a result was shown to be better than a simple reference on past data, neither better nor worse, or worse; the prediction interval has its own four-level judgment. None of them is an investment recommendation; technical checks remain in internal reports.",
    methodology_eyebrow: 'How it calculates',
    methodology_h2: 'The method in plain words.',
    methodology_lede: 'Here is what the engine actually does to reach a number, explained without formulas. Every equation, threshold and parameter behind it is available in the downloadable technical document.',
    usecases_eyebrow: 'Who uses it',
    usecases_h2: 'Same engine, four professional workflows.',
    dashboard_eyebrow: 'Product preview',
    dashboard_h2: 'The actual product interface. Exactly as it looks when you run a forecast.',
    dashboard_lede: 'A preview of the platform\'s graphical interface.',
    pricing_eyebrow: 'Pricing',
    pricing_h2: 'One price, shaped around a conversation.',
    pricing_lede: 'No plans to compare, no self-serve tiers. Tell us about your desk and we\'ll come back with a proposal sized to it — discussed with you before anything is confirmed.',
    pricing_statement: 'Every quote is prepared personally, after we understand what you actually need.',
    pricing_starting: 'Starting from €399/month.',
    trust_eyebrow: 'Trust · security · provenance',
    trust_h2: 'Forecasts and diagnostics designed to be verified, archived and discussed.',
    trust_lede: 'In an industry where models drift and dependencies change silently, we built Previsio around one principle:',
    trust_lede_em: 'every output must be reconstructable, verifiable and discussable',
    faq_eyebrow: 'FAQ',
    faq_h2: 'Frequently asked questions.',
    faq_duration_q: 'How long does a forecast take?',
    faq_duration_a: 'Duration depends on the hardware, the forecast horizon, the compute profile, the amount of history and the models admitted. Progress is shown in real time in the interface.',
    cta_eyebrow: 'Request access',
    cta_h2a: 'Try it',
    cta_h2b: 'on your ticker.',
    cta_lede: 'A 30-minute call, a sample forecast on the selected ticker and a structured report, ready for internal review, waiting for you at the end — you write none of it. No presentation, no theatre. The actual product, on the actual asset.',
    cta_btn1: 'Request a free trial',
    cta_btn2: 'Download methodology',
    perf_eyebrow: 'Validation',
    perf_h2: 'Backtest performance results',
    perf_lede: 'Mean error of the price forecast at each time horizon: how far, on average and in percentage terms, the forecast was from the price actually reached. Every value comes from past dates on which the engine could see only the data available until then. The number of forecasts behind each value is shown next to it.',
    perf_note: 'Updated on 29 December 2026. 1,559,622 forecasts on more than 3,500 assets, with starting dates from 1934 to 2026: all the test forecasts we have saved whose outcome is known, except those calculated on price data found to be wrong, about 14,000 older ones at 6 months and 1 year of which only the average had been kept, and 4,119 outliers. Outliers are the errors above 115% at 6 months, 220% at 1 year, 290% at 2 years, 330% at 3 years, 810% at 6 years and 1,000% at 10 years; including them, the mean error would be higher from 6 months up, above all at 6 and 10 years. The median error is the one that half of the forecasts do not exceed; the mean is higher because a few errors are very large. At 1 week, 1 month, 6 weeks and 3 months the median is an estimate, because the single errors of the older forecasts were not kept. Each one combines from 2 to 8 models. The same asset and date can appear more than once, with different calculation modes or versions of the engine; a run today can give different figures. We continue to generate new forecasts and update these validation results as actual outcomes become available. Results of tests on past data do not guarantee future performance.',
    perf_mape: 'Mean Abs. % Error',
    perf_median: 'Median % Error',
    perf_directional: 'Directional Accuracy',
    perf_obs: 'Test Observations',
    perf_horizon: 'Horizons Tested',
    perf_pending: 'Pending',
    perf_tbd: 'TBD',
    perf_horizons: '1D · 1W · 1M',
    nav_methodology: 'Methodology',
    nav_request: 'Free trial',
    data_eyebrow: 'Your data · your control',
    data_h2a: 'Your data stays yours.',
    data_h2b: 'We bring the models.',
    data_lede: "Previsio does not transmit your market data to Previsio servers. The CSV and Excel files you load are processed and retained locally on your device, where the engine performs every quantitative calculation.",
    data_card1_title: 'Data quality control',
    data_card1_body: 'Control of the source remains in your hands. No third-party feed, no silent revisions, no outdated data. The data that enters the engine is exactly what you have verified and approved.',
    data_card2_title: 'Controlled data processing',
    data_card2_body: "In the Microsoft Store desktop application, market datasets, quantitative results and reports are processed locally on the client device. Any technical communications required for licence activation remain separate from the local calculation workflow.",
    data_card3_title: 'Documented CSV and Excel imports',
    data_card3_body: 'Previsio imports CSV and Excel files exported from Bloomberg, Refinitiv, FactSet and internal databases when they match one of the documented layouts: Bloomberg wide, simple long (Date, Ticker, Close), simple wide, or Bloomberg paired blocks. Unsupported layouts are rejected rather than interpreted as valid data.',
    whats_next_label: "What's Next",
    whats_next_subtitle: 'A glimpse at what we are building',
    whats_next_status: 'In development',
    whats_next_items: [
    {
      title: 'Cloud Computation Cache',
      body: 'In deployments that allow it, Previsio can reuse previously computed results to reduce execution times for recurring assets, horizons and configurations. The cache is configurable, disableable and designed to respect the client\'s confidentiality requirements.',
      tag: 'Performance'
    },
    {
      title: "Precision of Reliability Assessments",
      body: "We continue our statistical research to achieve the highest possible precision in assessing the reliability of Previsio outputs. Our goal is to make High, Medium and Low reliability assessments increasingly rigorous, robust and supported by empirical evidence and statistical validation.",
      tag: "Statistical research"
    }],

    tt_eyebrow: 'Trust · verify it yourself',
    tt_h2: 'See what Previsio would have said before any event you already know the outcome of.',
    tt_lede: "Pick any past date and the system re-runs every calculation exactly as it would have on that day — with no knowledge of what came after. When it finishes, compare the forecast against what actually happened. Same publication rules. Same validation gates. Same calculation log. Verifiable against an outcome you already know.",
    tt_step1_label: 'Choose a past date',
    tt_step1_body: 'Pick any past date as your starting point. The system treats that date as today and knows nothing about what came after.',
    tt_step2_label: 'Only past data enters the calculation',
    tt_step2_body: 'Up to eight models run, depending on the horizon and data available, using only the data that existed up to your chosen date. Nothing from after that date is used.',
    tt_step3_label: 'Comparison with reality',
    tt_step3_body: 'The forecast is shown alongside what actually happened. You can see exactly where the model was right, wrong, and by how much.',
    portfolio_eyebrow: 'Advanced Capabilities · Portfolio',
    portfolio_h2: 'A complete risk picture across an entire basket of assets.',
    portfolio_lede: "Analyse baskets of two or more assets with historical risk measures, per-asset forecasts and aggregate scenarios. Optional constrained portfolio construction compares candidate allocations without replacing current positions or providing investment recommendations.",
    portfolio_feat1_label: 'Correlation matrix',
    portfolio_feat1_body: 'Pearson correlation on log returns, with return frequency chosen adaptively from the lookback window: daily under 9 months, weekly under 4 years, monthly beyond.',
    portfolio_feat2_label: 'Annualised volatility',
    portfolio_feat2_body: "Annualised volatility per asset and portfolio from the covariance matrix, using adaptive return frequency. Analyse existing Equal (1/N) or Custom portfolio weights.",
    portfolio_feat3_label: 'Risk contribution',
    portfolio_feat3_body: "Euler decomposition attributes absolute and percentage portfolio volatility to each included asset. Contributions use the aligned return covariance and current weights, not subjective risk rankings.",
    portfolio_feat4_label: "Extended risk diagnostics",
    portfolio_feat4_body: "Diversification ratio, drawdown, concentration (HHI), downside volatility, Value at Risk and Expected Shortfall when supported by data. Each measure has its own evidence requirements.",
    portfolio_feat5_label: "Aggregate forecast and joint interval",
    portfolio_feat5_body: "Valid per-asset forecast returns are combined using current portfolio weights. A joint portfolio prediction interval requires aligned cross-asset evidence and is provided only when estimable. Otherwise, component-wise marginal bands may be shown separately, never as a jointly validated confidence interval.",
    portfolio_feat6_label: "Client and internal reporting",
    portfolio_feat6_body: "Interactive HTML and institutional DOCX reports present the calculated portfolio analysis. A separate internal validation report retains methodology checks, reliability assessments and technical diagnostics without exposing internal audit warnings in client reports.",
    portfolio_scope_note: "Portfolio construction is explicitly optional: it compares constrained candidate allocations, never changes holdings automatically and does not give buy or sell recommendations.",
    ui_disclaimer: 'Values shown are illustrative only and do not represent a real forecast, a recommendation or certified historical performance. The interface may differ from the current version due to ongoing platform updates.',
    footer_disclaimer: 'NOT FINANCIAL ADVICE. Previsio is a quantitative research, statistical forecasting and decision-support documentation platform. Outputs are probabilistic estimates based on historical data, statistical models and user-selected parameters; they do not constitute investment advice, personalised recommendation, certified independent research or solicitation to buy or sell financial instruments. Past performance and historical backtests do not guarantee future results. The user remains responsible for all investment decisions.'
  },
  it: {
    splash_sub: 'Previsione statistica, sul tuo desktop',
    hero_eyebrow: 'Piattaforma di previsione statistica per mercati finanziari',
    hero_h1a: 'Il report di forecast',
    hero_h1b: 'è già scritto.',
    hero_lede: "Previsio trasforma serie storiche proprietarie in forecast quantitativi e, quando l’evidenza di calibrazione disponibile è sufficiente, in intervalli di predizione e probabilità modellistiche — quindi genera un report strutturato e pronto per la revisione interna, senza che dobbiate scriverne una riga. Ogni numero pubblicato è tracciabile, riproducibile e prodotto esclusivamente dal motore quantitativo.",
    hero_cta1: 'Richiedi la prova gratuita',
    hero_disclaimer: 'Strumento di ricerca e supporto alle decisioni · non costituisce consulenza in materia di investimenti',
    hero_pillars: 'Precisione · Affidabilità · Comodità',
    hero_cta2: 'Vedi cosa produce',
    stat_models: "modelli di serie storiche",
    stat_models_lab: 'In parallelo',
    stat_speed_lab: 'Per previsione',
    stat_repro: 'Riproducibile',
    engine_eyebrow: 'Come funziona',
    engine_h2a: 'Una configurazione guidata.',
    engine_h2b: "Output quantitativi principali,",
    engine_h2c: "pubblicati solo quando supportati.",
    engine_lede: "Configurate un ticker, una data obiettivo, la profondità di analisi e il livello di confidenza, e facoltativamente una soglia di prezzo, la relativa direzione, un range di prezzo e una data di riferimento Time Travel. Il motore legge il dataset selezionato, esegue fino a otto modelli in funzione dell’orizzonte e dello storico disponibile e pesa i modelli validi in base ai risultati storici ottenuti su quell’asset. Un’esecuzione valida e completata pubblica il forecast puntuale; l’intervallo di predizione e le probabilità richieste sulla soglia o sul range vengono pubblicati ogni volta che i campioni di calibrazione sono sufficienti per stimarli. Con la validazione indipendente attiva, le probabilità ricevono un livello di affidabilità Alta, Media o Bassa rispetto a un riferimento semplice su dati passati; l’intervallo ha un giudizio proprio, basato su molti anni di dati di mercato. Gli output non supportati vengono indicati come non stimabili, senza attribuire valori inventati. A parità di dataset, parametri e versione del motore, gli output pubblicati sono riproducibili.",
    features_eyebrow: 'Cosa ottenete',
    features_h2: "Otto modelli previsionali di serie storiche, intervalli empirici, probabilità e report professionali.",
    analytics_eyebrow: 'Output',
    analytics_h2: "Output quantitativi principali, pubblicati solo quando supportati dai dati, più un indicatore direzionale opzionale.",
    analytics_lede: "Forecast, intervalli e probabilità calcolati sono distinti dalla validazione di affidabilità out-of-sample. Alta, Media e Bassa dicono se un risultato si è dimostrato migliore di un riferimento semplice su dati passati, né migliore né peggiore, o peggiore; l'intervallo di predizione ha un giudizio proprio in quattro categorie. Non sono indicazioni operative; i controlli tecnici restano nei report interni.",
    methodology_eyebrow: 'Come calcola',
    methodology_h2: 'Il metodo in parole semplici',
    methodology_lede: 'Di seguito ciò che il motore fa concretamente per arrivare a un numero, spiegato senza formule. Ogni equazione, soglia e parametro che c’è dietro è consultabile nel documento tecnico scaricabile.',
    usecases_eyebrow: 'Chi lo usa',
    usecases_h2: 'Stesso motore, quattro flussi di lavoro professionali.',
    dashboard_eyebrow: 'Anteprima prodotto',
    dashboard_h2: 'L\'interfaccia reale del prodotto, esattamente come appare quando si esegue una previsione.',
    dashboard_lede: 'Di seguito un\'anteprima dell\'interfaccia grafica della piattaforma.',
    pricing_eyebrow: 'Prezzi',
    pricing_h2: 'Un prezzo, definito in una conversazione.',
    pricing_lede: 'Nessun piano da confrontare, nessun listino a pacchetti. Raccontateci il vostro desk e torneremo con una proposta su misura — discussa insieme, prima di qualunque impegno.',
    pricing_statement: 'Ogni preventivo viene preparato personalmente, dopo aver capito cosa vi serve davvero.',
    pricing_starting: 'A partire da 399€ al mese.',
    trust_eyebrow: 'Fiducia · sicurezza · provenienza',
    trust_h2: 'Forecast e diagnostica progettati per essere verificati, archiviati e discussi',
    trust_lede: 'In un settore dove i modelli derivano e le dipendenze cambiano silenziosamente, abbiamo costruito Previsio attorno a un principio:',
    trust_lede_em: 'ogni output deve poter essere ricostruito, verificato e discusso',
    faq_eyebrow: 'FAQ',
    faq_h2: 'Domande frequenti.',
    faq_duration_q: 'Quanto tempo ci vuole per una previsione?',
    faq_duration_a: 'La durata dipende dall’hardware, dall’orizzonte, dal profilo di calcolo, dalla quantità di storico e dai modelli ammessi. L’avanzamento viene mostrato in tempo reale nell’interfaccia.',
    cta_eyebrow: 'Richiedi accesso',
    cta_h2a: 'Provalo',
    cta_h2b: 'sul vostro ticker.',
    cta_lede: 'Una chiamata di 30 minuti, una previsione di esempio sul ticker selezionato e un report strutturato e pronto per la revisione interna ad attendervi alla fine — senza scriverne una riga. Nessuna presentazione, nessun teatro. Il prodotto reale, sull’asset reale.',
    cta_btn1: 'Richiedi la prova gratuita',
    cta_btn2: 'Scarica metodologia',
    perf_eyebrow: 'Validazione',
    perf_h2: 'Risultati delle prestazioni di backtest',
    perf_lede: 'Errore medio della previsione del prezzo a ogni orizzonte: di quanto, in media e in percentuale, la previsione si è scostata dal prezzo poi raggiunto. Ogni valore viene da date passate in cui il motore vedeva solo i dati disponibili fino a quel momento. Accanto a ogni valore è indicato il numero di previsioni usate.',
    perf_note: 'Aggiornato al 29 dicembre 2026. 1.559.622 previsioni su oltre 3.500 titoli e altri strumenti, con date di partenza dal 1934 al 2026: tutte le previsioni di prova che abbiamo salvato e di cui si conosce l’esito, tranne quelle calcolate su prezzi risultati sbagliati, circa 14.000 più vecchie a 6 mesi e 1 anno di cui era rimasta solo la media, e 4.119 valori anomali. Sono valori anomali gli errori superiori al 115% a 6 mesi, 220% a 1 anno, 290% a 2 anni, 330% a 3 anni, 810% a 6 anni e 1.000% a 10 anni; includendoli, l’errore medio sarebbe più alto da 6 mesi in su, soprattutto a 6 e 10 anni. L’errore mediano è quello che metà delle previsioni non supera; la media è più alta perché pochi errori sono molto grandi. A 1 settimana, 1 mese, 6 settimane e 3 mesi la mediana è una stima, perché i singoli errori delle previsioni più vecchie non erano stati conservati. Ognuna combina da 2 a 8 modelli. Lo stesso strumento e la stessa data possono comparire più volte, con modalità di calcolo o versioni del motore diverse; un calcolo eseguito oggi può dare valori diversi. Continuiamo a generare nuove previsioni e ad aggiornare questi risultati di validazione man mano che gli esiti effettivi diventano disponibili. I risultati delle prove su dati passati non garantiscono performance future.',
    perf_mape: 'Errore % assoluto medio',
    perf_median: 'Errore % mediano',
    perf_directional: 'Precisione direzionale',
    perf_obs: 'Osservazioni test',
    perf_horizon: 'Orizzonti testati',
    perf_pending: 'In sospeso',
    perf_tbd: 'TBD',
    perf_horizons: '1G · 1S · 1M',
    nav_methodology: 'Metodologia',
    nav_request: 'Prova gratuita',
    data_eyebrow: 'I vostri dati · il vostro controllo',
    data_h2a: 'I dati rimangono vostri.',
    data_h2b: 'Noi portiamo i modelli.',
    data_lede: "Previsio non trasmette i vostri dati di mercato ai server di Previsio. I file CSV ed Excel caricati vengono elaborati e conservati localmente sul vostro dispositivo, dove il motore esegue tutti i calcoli quantitativi.",
    data_card1_title: 'Controllo della qualità dei dati',
    data_card1_body: 'Il controllo della fonte rimane nelle vostre mani. Nessun feed di terze parti, nessuna rettifica silenziosa, nessun dato obsoleto. I dati che entrano nel motore sono esattamente quelli che avete verificato e approvato.',
    data_card2_title: 'Elaborazione controllata dei dati',
    data_card2_body: "Nell’applicazione desktop distribuita tramite Microsoft Store, dataset di mercato, risultati quantitativi e report vengono elaborati localmente sul dispositivo del cliente. Le eventuali comunicazioni tecniche necessarie all’attivazione della licenza restano separate dal flusso locale di calcolo.",
    data_card3_title: 'Import CSV ed Excel documentati',
    data_card3_body: 'Previsio importa file CSV ed Excel esportati da Bloomberg, Refinitiv, FactSet e database interni quando rispettano uno dei layout documentati: Bloomberg wide, simple long (Date, Ticker, Close), simple wide o Bloomberg paired blocks. I layout non supportati vengono rifiutati anziché interpretati come dati validi.',
    whats_next_label: "What's Next",
    whats_next_subtitle: 'Uno sguardo a ciò che stiamo costruendo',
    whats_next_status: 'In sviluppo',
    whats_next_items: [
    {
      title: 'Cache di Calcolo Cloud',
      body: 'Nei deployment che lo consentono, Previsio può riutilizzare risultati già calcolati per ridurre i tempi di esecuzione su asset, orizzonti e configurazioni ricorrenti. La cache è configurabile, disattivabile e progettata per rispettare i vincoli di riservatezza del cliente.',
      tag: 'Performance'
    },
    {
      title: "Precisione del Giudizio di Affidabilità",
      body: "Proseguiamo le nostre attività di ricerca statistica per raggiungere la massima precisione possibile nella valutazione dell'affidabilità dei risultati prodotti da Previsio. L'obiettivo è rendere i giudizi di affidabilità Alta, Media e Bassa sempre più rigorosi, robusti e supportati da evidenze empiriche e validazioni statistiche.",
      tag: "Ricerca statistica"
    }],

    tt_eyebrow: 'Fiducia · verificalo tu stesso',
    tt_h2: 'Scoprite cosa avrebbe detto Previsio prima di qualsiasi evento di cui già conoscete l\'esito.',
    tt_lede: "Scegliete una data passata qualsiasi e il sistema riesegue ogni calcolo esattamente come avrebbe fatto in quel giorno — senza sapere nulla di ciò che è accaduto dopo. Al termine, confrontate la previsione con quanto è realmente accaduto. Stesse regole di pubblicazione. Stessi gate di validazione. Stesso registro di calcolo. Verificabile rispetto a un esito che già conoscete.",
    tt_step1_label: 'Scegliete una data passata',
    tt_step1_body: 'Scegliete qualsiasi data passata come punto di partenza. Il sistema la tratta come oggi e non sa nulla di ciò che è accaduto dopo.',
    tt_step2_label: 'Solo dati passati entrano nel calcolo',
    tt_step2_body: 'Fino a otto modelli vengono eseguiti, in base all\'orizzonte e ai dati disponibili, usando esclusivamente i dati esistenti fino alla data scelta. Nulla di successivo entra nel calcolo.',
    tt_step3_label: 'Confronto con la realtà',
    tt_step3_body: 'La previsione viene affiancata a ciò che è realmente accaduto. Potete vedere esattamente dove il modello aveva ragione, dove sbagliava e di quanto.',
    portfolio_eyebrow: 'Funzionalità avanzate · Portfolio',
    portfolio_h2: 'Un quadro di rischio completo su un intero basket di asset.',
    portfolio_lede: "Analizzate panieri di almeno due asset con misure di rischio storico, previsioni per ticker e scenari aggregati. La costruzione quantitativa opzionale confronta allocazioni candidate sotto vincoli senza modificare le posizioni correnti né fornire raccomandazioni.",
    portfolio_feat1_label: 'Matrice di correlazione',
    portfolio_feat1_body: 'Correlazione di Pearson sui rendimenti logaritmici, con frequenza adattiva in base alla finestra temporale: giornaliera sotto i 9 mesi, settimanale sotto i 4 anni, mensile oltre.',
    portfolio_feat2_label: 'Volatilità annualizzata',
    portfolio_feat2_body: "Volatilità annualizzata per asset e portafoglio dalla matrice di covarianza, con frequenza adattiva dei rendimenti. Analizzate pesi correnti Equal (1/N) o Custom.",
    portfolio_feat3_label: 'Contributo al rischio',
    portfolio_feat3_body: "La decomposizione di Euler attribuisce la volatilità assoluta e percentuale di portafoglio a ogni asset incluso. I contributi derivano da rendimenti allineati, covarianza e pesi correnti, non da classificazioni soggettive.",
    portfolio_feat4_label: "Diagnostiche di rischio avanzate",
    portfolio_feat4_body: "Rapporto di diversificazione, drawdown, concentrazione (HHI), downside volatility, Value at Risk ed Expected Shortfall quando stimabili. Ogni statistica ha requisiti di evidenza specifici.",
    portfolio_feat5_label: "Forecast aggregato e intervallo congiunto",
    portfolio_feat5_body: "Le previsioni di rendimento valide vengono aggregate con i pesi correnti. L'intervallo congiunto del portafoglio richiede evidenza allineata tra asset ed è prodotto solo quando stimabile. Altrimenti eventuali bande marginali component-wise restano separate e non sono presentate come intervallo congiunto validato.",
    portfolio_feat6_label: "Report cliente e validazione interna",
    portfolio_feat6_body: "Report HTML interattivi e DOCX istituzionali presentano l'analisi quantitativa. Un report separato di validazione interna conserva verifiche metodologiche, affidabilità e diagnostiche tecniche senza esporre avvisi di audit nei report cliente.",
    portfolio_scope_note: "La costruzione quantitativa è opzionale: confronta allocazioni candidate sotto vincoli, non cambia automaticamente le posizioni e non fornisce raccomandazioni di acquisto o vendita.",
    ui_disclaimer: 'I valori mostrati sono esclusivamente illustrativi e non rappresentano una previsione reale, una raccomandazione o una performance storica certificata. L’interfaccia può differire dalla versione attuale a causa dei continui aggiornamenti della piattaforma.',
    footer_disclaimer: 'NON È CONSULENZA FINANZIARIA. Previsio è una piattaforma di ricerca quantitativa, forecast statistico e supporto documentale alle decisioni. Gli output sono stime probabilistiche basate su dati storici, modelli statistici e parametri selezionati dall’utente; non costituiscono consulenza in materia di investimenti, raccomandazione personalizzata, ricerca indipendente certificata, sollecitazione all’acquisto o vendita di strumenti finanziari. Le prestazioni passate e i backtest storici non garantiscono risultati futuri. L’utente rimane responsabile di ogni decisione di investimento.'
  },
  fr: {
    splash_sub: 'Prévision statistique, sur votre bureau',
    hero_eyebrow: 'Plateforme de prévision statistique pour les marchés financiers',
    hero_h1a: 'Le rapport de prévision',
    hero_h1b: 'est déjà rédigé.',
    hero_lede: "Previsio transforme des historiques de prix propriétaires en prévisions quantitatives et, lorsque les éléments de calibration disponibles sont suffisants, en intervalles de prédiction et probabilités modélisées — puis génère un rapport structuré, déjà rédigé et prêt pour la revue interne. Chaque chiffre publié est traçable, reproductible et produit exclusivement par le moteur quantitatif.",
    hero_cta1: 'Demander un essai gratuit',
    hero_disclaimer: 'Outil de recherche et d\'aide à la décision · ne constitue pas un conseil en investissement',
    hero_pillars: 'Précision · Fiabilité · Commodité',
    hero_cta2: 'Voir ce qu\'il produit',
    stat_models: "modèles de séries temporelles",
    stat_models_lab: 'En parallèle',
    stat_speed_lab: 'Par prévision',
    stat_repro: 'Reproductible',
    engine_eyebrow: 'Comment ça marche',
    engine_h2a: 'Une configuration guidée.',
    engine_h2b: "Sorties quantitatives principales,",
    engine_h2c: "publiées uniquement si elles sont étayées.",
    engine_lede: "Vous configurez un ticker, une date cible, la profondeur d’analyse et le niveau de confiance, ainsi qu’en option un seuil de prix, sa direction, une fourchette de prix et une date de référence Time Travel. Le moteur lit le jeu de données sélectionné, exécute jusqu’à huit modèles selon l’horizon et l’historique disponible, puis pondère les modèles valides d’après leurs performances historiques sur l’actif. Une exécution valide et terminée publie la prévision ponctuelle ; l’intervalle de prédiction et les probabilités demandées sur le seuil ou la fourchette sont publiés dès que leurs échantillons de calibration suffisent à les estimer. Avec la validation indépendante activée, les probabilités reçoivent une fiabilité Élevée, Moyenne ou Faible par rapport à une référence simple sur des données passées ; l’intervalle a son propre jugement, fondé sur de nombreuses années de données de marché. Les sorties insuffisamment étayées sont indiquées comme non estimables, sans valeur inventée. À jeu de données, paramètres et version du moteur identiques, les sorties publiées sont reproductibles.",
    features_eyebrow: 'Ce que vous obtenez',
    features_h2: "Huit modèles de séries temporelles, intervalles empiriques, probabilités et rapports professionnels.",
    analytics_eyebrow: 'Sorties',
    analytics_h2: "Sorties quantitatives principales, publiées uniquement si les données les étayent, avec un indicateur directionnel optionnel.",
    analytics_lede: "Prévisions, intervalles et probabilités calculés sont distincts de leur validation indépendante hors échantillon. Élevée, Moyenne et Faible indiquent si un résultat s'est montré meilleur qu'une référence simple sur des données passées, ni meilleur ni moins bon, ou moins bon ; l'intervalle de prédiction a son propre jugement en quatre catégories. Ce ne sont pas des recommandations ; les contrôles techniques restent internes.",
    methodology_eyebrow: 'Comment ça calcule',
    methodology_h2: 'La méthode en mots simples.',
    methodology_lede: 'Voici ce que fait réellement le moteur pour arriver à un chiffre, expliqué sans formule. Chaque équation, seuil et paramètre se trouve dans le document technique téléchargeable.',
    usecases_eyebrow: 'Qui l\'utilise',
    usecases_h2: 'Même moteur, quatre flux de travail professionnels.',
    dashboard_eyebrow: 'Aperçu du produit',
    dashboard_h2: 'L\'interface réelle du produit. Exactement telle qu\'elle apparaît quand vous lancez une prévision.',
    dashboard_lede: 'Un aperçu de l\'interface graphique de la plateforme.',
    pricing_eyebrow: 'Tarification',
    pricing_h2: 'Un tarif, défini au fil d\'une conversation.',
    pricing_lede: 'Pas de forfaits à comparer, pas de grille en libre-service. Parlez-nous de votre desk et nous reviendrons avec une proposition sur mesure — discutée avec vous avant tout engagement.',
    pricing_statement: 'Chaque devis est préparé personnellement, une fois vos besoins réels compris.',
    pricing_starting: 'À partir de 399€/mois.',
    trust_eyebrow: 'Confiance · sécurité · provenance',
    trust_h2: 'Prévisions et diagnostics conçus pour être vérifiés, archivés et discutés.',
    trust_lede: 'Dans une industrie où les modèles dérivent et où les dépendances changent silencieusement, nous avons construit Previsio autour d\'un principe:',
    trust_lede_em: 'chaque résultat doit pouvoir être reconstruit, vérifié et discuté',
    faq_eyebrow: 'FAQ',
    faq_h2: 'Questions fréquentes.',
    faq_duration_q: 'Combien de temps dure une prévision ?',
    faq_duration_a: 'La durée dépend du matériel, de l\'horizon, du profil de calcul, de la quantité d\'historique et des modèles admis. La progression s\'affiche en temps réel dans l\'interface.',
    cta_eyebrow: 'Demander l\'accès',
    cta_h2a: 'Essayez-le',
    cta_h2b: 'sur votre ticker.',
    cta_lede: 'Un appel de 30 minutes, une prévision d\'exemple sur le ticker sélectionné et un rapport structuré et prêt pour la revue interne qui vous attend à la fin — vous n\u2019en rédigez pas une ligne. Pas de présentation, pas de théâtre. Le vrai produit, sur le vrai actif.',
    cta_btn1: 'Demander un essai gratuit',
    cta_btn2: 'Télécharger la méthodologie',
    perf_eyebrow: 'Validation',
    perf_h2: 'Résultats des performances de backtest',
    perf_lede: 'Erreur moyenne de la prévision de prix à chaque horizon : l’écart moyen, en pourcentage, entre la prévision et le prix réellement atteint. Chaque valeur provient de dates passées auxquelles le moteur ne voyait que les données disponibles jusque-là. Le nombre de prévisions utilisées est indiqué à côté de chaque valeur.',
    perf_note: 'Mise à jour du 29 décembre 2026. 1 559 622 prévisions sur plus de 3 500 actifs, avec des dates de départ de 1934 à 2026 : toutes les prévisions de test que nous avons enregistrées et dont le résultat est connu, sauf celles calculées sur des prix qui se sont révélés erronés, environ 14 000 plus anciennes à 6 mois et 1 an dont seule la moyenne avait été conservée, et 4 119 valeurs aberrantes. Sont considérées comme aberrantes les erreurs supérieures à 115 % à 6 mois, 220 % à 1 an, 290 % à 2 ans, 330 % à 3 ans, 810 % à 6 ans et 1 000 % à 10 ans ; en les incluant, l’erreur moyenne serait plus élevée à partir de 6 mois, surtout à 6 et 10 ans. L’erreur médiane est celle que la moitié des prévisions ne dépasse pas ; la moyenne est plus élevée parce que quelques erreurs sont très grandes. À 1 semaine, 1 mois, 6 semaines et 3 mois, la médiane est une estimation, car les erreurs individuelles des prévisions plus anciennes n’avaient pas été conservées. Chacune combine de 2 à 8 modèles. Un même actif et une même date peuvent apparaître plusieurs fois, avec des modes de calcul ou des versions du moteur différents ; un calcul lancé aujourd’hui peut donner des valeurs différentes. Nous continuons à produire de nouvelles prévisions et à actualiser ces résultats de validation à mesure que les résultats observés deviennent disponibles. Les résultats de tests sur des données passées ne garantissent pas les performances futures.',
    perf_mape: 'Erreur % absolue moyenne',
    perf_median: 'Erreur % médiane',
    perf_directional: 'Précision directionnelle',
    perf_obs: 'Observations de test',
    perf_horizon: 'Horizons testés',
    perf_pending: 'En attente',
    perf_tbd: 'TBD',
    perf_horizons: '1J · 1S · 1M',
    nav_methodology: 'Méthodologie',
    nav_request: 'Essai gratuit',
    data_eyebrow: 'Vos données · votre contrôle',
    data_h2a: 'Vos données restent vôtres.',
    data_h2b: 'Nous apportons les modèles.',
    data_lede: "Previsio ne transmet pas vos données de marché aux serveurs de Previsio. Les fichiers CSV et Excel chargés sont traités et conservés localement sur votre appareil, où le moteur exécute tous les calculs quantitatifs.",
    data_card1_title: 'Contrôle de la qualité des données',
    data_card1_body: 'Le contrôle de la source reste entre vos mains. Aucun flux tiers, aucune correction silencieuse, aucune donnée obsolète. Les données qui entrent dans le moteur sont exactement celles que vous avez vérifiées et approuvées.',
    data_card2_title: 'Traitement contrôlé des données',
    data_card2_body: "Dans l’application de bureau distribuée via Microsoft Store, les jeux de données de marché, les résultats quantitatifs et les rapports sont traités localement sur l’appareil du client. Les communications techniques éventuellement nécessaires à l’activation de la licence restent séparées du flux de calcul local.",
    data_card3_title: 'Imports CSV et Excel documentés',
    data_card3_body: 'Previsio importe les fichiers CSV et Excel exportés depuis Bloomberg, Refinitiv, FactSet et des bases de données internes lorsqu’ils respectent l’un des formats documentés : Bloomberg wide, simple long (Date, Ticker, Close), simple wide ou Bloomberg paired blocks. Les formats non pris en charge sont rejetés plutôt qu’interprétés comme des données valides.',
    whats_next_label: "What's Next",
    whats_next_subtitle: 'Un aperçu de ce que nous construisons',
    whats_next_status: 'En développement',
    whats_next_items: [
    {
      title: 'Cache de Calcul Cloud',
      body: 'Dans les déploiements qui le permettent, Previsio peut réutiliser des résultats déjà calculés pour réduire les temps d\'exécution sur des actifs, horizons et configurations récurrents. Le cache est configurable, désactivable et conçu pour respecter les contraintes de confidentialité du client.',
      tag: 'Performance'
    },
    {
      title: "Précision des Évaluations de Fiabilité",
      body: "Nous poursuivons nos recherches statistiques afin d'atteindre la plus grande précision possible dans l'évaluation de la fiabilité des résultats de Previsio. Notre objectif est de rendre les évaluations de fiabilité élevée, moyenne et faible toujours plus rigoureuses, robustes et étayées par des données empiriques et des validations statistiques.",
      tag: "Recherche statistique"
    }],

    tt_eyebrow: 'Confiance · vérifiez par vous-même',
    tt_h2: 'Découvrez ce que Previsio aurait dit avant tout événement dont vous connaissez déjà l\'issue.',
    tt_lede: "Choisissez une date passée et le système réexécute chaque calcul exactement comme il l’aurait fait ce jour-là, sans connaître la suite. Comparez ensuite la prévision au résultat réel. Mêmes règles de publication. Mêmes seuils de validation. Même journal de calcul. Le résultat est vérifiable par rapport à une issue que vous connaissez déjà.",
    tt_step1_label: 'Choisissez une date passée',
    tt_step1_body: 'Choisissez n\'importe quelle date passée comme point de départ. Le système la traite comme aujourd\'hui et ne sait rien de ce qui s\'est passé après.',
    tt_step2_label: 'Seules les données passées entrent dans le calcul',
    tt_step2_body: 'Jusqu\'à huit modèles sont exécutés, selon l\'horizon et les données disponibles, en n\'utilisant que les données existant jusqu\'à la date choisie. Rien de ce qui suit n\'entre dans le calcul.',
    tt_step3_label: 'Comparaison avec la réalité',
    tt_step3_body: 'La prévision est affichée à côté de ce qui s\'est réellement passé. Vous voyez exactement où le modèle avait raison, où il avait tort, et de combien.',
    portfolio_eyebrow: 'Capacités avancées · Portefeuille',
    portfolio_h2: 'Une image complète du risque sur l\'ensemble d\'un panier d\'actifs.',
    portfolio_lede: "Analysez des paniers d'au moins deux actifs : risques historiques, prévisions par actif et scénarios agrégés. La construction quantitative facultative compare des allocations candidates sous contraintes sans modifier les positions ni recommander des transactions.",
    portfolio_feat1_label: 'Matrice de corrélation',
    portfolio_feat1_body: 'Corrélation de Pearson sur les rendements logarithmiques, avec fréquence adaptative selon la fenêtre d\'observation : quotidienne sous 9 mois, hebdomadaire sous 4 ans, mensuelle au-delà.',
    portfolio_feat2_label: 'Volatilité annualisée',
    portfolio_feat2_body: "Volatilité annualisée par actif et portefeuille issue de la covariance, à fréquence adaptative. Analyse des pondérations actuelles Equal (1/N) ou Custom.",
    portfolio_feat3_label: 'Contribution au risque',
    portfolio_feat3_body: "La décomposition d'Euler attribue à chaque actif sa contribution absolue et relative à la volatilité du portefeuille, à partir des rendements alignés, de la covariance et des poids actuels.",
    portfolio_feat4_label: "Diagnostics de risque avancés",
    portfolio_feat4_body: "Ratio de diversification, drawdown, concentration (HHI), volatilité downside, Value at Risk et Expected Shortfall lorsque les données le permettent. Chaque mesure exige ses propres preuves.",
    portfolio_feat5_label: "Prévision et intervalle conjoint",
    portfolio_feat5_body: "Les rendements prévus valides sont agrégés selon les poids actuels. Un intervalle conjoint du portefeuille exige des preuves inter-actifs alignées et n'est produit que si estimable. Sinon, les bandes marginales par composante restent distinctes et ne sont pas un intervalle conjoint validé.",
    portfolio_feat6_label: "Rapports clients et validation interne",
    portfolio_feat6_body: "Les rapports HTML interactifs et DOCX institutionnels présentent l'analyse quantitative. Un rapport interne distinct conserve les contrôles méthodologiques, la fiabilité et les diagnostics techniques sans exposer les alertes d'audit au client.",
    portfolio_scope_note: "La construction quantitative est facultative : elle compare des allocations candidates sous contraintes, sans modifier automatiquement les positions ni recommander d'acheter ou de vendre.",
    ui_disclaimer: 'Les valeurs affichées sont uniquement illustratives et ne représentent pas une prévision réelle, une recommandation ou une performance historique certifiée. L\'interface peut différer de la version actuelle en raison des mises à jour continues de la plateforme.',
    footer_disclaimer: 'PAS DE CONSEIL FINANCIER. Previsio est une plateforme de recherche quantitative, de prévision statistique et de documentation d\'aide à la décision. Les résultats sont des estimations probabilistes basées sur des données historiques, des modèles statistiques et des paramètres sélectionnés par l\'utilisateur ; ils ne constituent pas un conseil en investissement, une recommandation personnalisée, une recherche indépendante certifiée ou une sollicitation à acheter ou vendre des instruments financiers. Les performances passées et les backtests historiques ne garantissent pas les résultats futurs. L\'utilisateur reste responsable de toutes les décisions d\'investissement.'
  },
  de: {
    splash_sub: 'Statistische Prognose, auf Ihrem Desktop',
    hero_eyebrow: 'Statistische Prognoseplattform für Finanzmärkte',
    hero_h1a: 'Der Prognosebericht',
    hero_h1b: 'ist bereits geschrieben.',
    hero_lede: "Previsio verwandelt proprietäre Preishistorien in quantitative Prognosen und, sofern ausreichende Kalibrierungsnachweise vorliegen, in Prognoseintervalle und modellbasierte Wahrscheinlichkeiten — anschließend erstellt die Plattform einen strukturierten, bereits formulierten Bericht für die interne Prüfung. Jede veröffentlichte Zahl ist nachvollziehbar, reproduzierbar und wird ausschließlich von der quantitativen Engine erzeugt.",
    hero_cta1: 'Kostenlose Testphase anfordern',
    hero_disclaimer: 'Recherche- und Entscheidungsunterstützungs-Tool · keine Anlageberatung',
    hero_pillars: 'Präzision · Zuverlässigkeit · Komfort',
    hero_cta2: 'Anzeigen, was es produziert',
    stat_models: "Zeitreihenmodelle",
    stat_models_lab: 'Parallel',
    stat_speed_lab: 'Pro Prognose',
    stat_repro: 'Reproduzierbar',
    engine_eyebrow: 'So funktioniert es',
    engine_h2a: 'Eine geführte Konfiguration.',
    engine_h2b: "Zentrale quantitative Ergebnisse,",
    engine_h2c: "nur bei ausreichender Datengrundlage veröffentlicht.",
    engine_lede: "Sie konfigurieren einen Ticker, ein Zieldatum, die Analysetiefe und das Konfidenzniveau sowie optional eine Preisschwelle, deren Richtung, eine Preisspanne und ein Time-Travel-Referenzdatum. Die Engine liest den ausgewählten Datensatz, führt abhängig von Horizont und verfügbarer Historie bis zu acht Prognosemodelle aus und gewichtet die gültigen Modelle nach ihrer historischen Leistung für den jeweiligen Vermögenswert. Ein gültiger, abgeschlossener Lauf veröffentlicht die Punktprognose; das Prognoseintervall und angeforderte Schwellen- oder Spannenwahrscheinlichkeiten werden veröffentlicht, sobald ihre Kalibrierungsstichproben für eine Schätzung ausreichen. Bei aktivierter unabhängiger Validierung erhalten die Wahrscheinlichkeiten eine hohe, mittlere oder niedrige Zuverlässigkeit gegenüber einer einfachen Referenz auf vergangenen Daten; das Intervall hat ein eigenes Urteil, das auf vielen Jahren von Marktdaten beruht. Nicht ausreichend gestützte Ergebnisse werden als nicht schätzbar ausgewiesen, statt mit erfundenen Werten belegt zu werden. Bei identischem Datensatz, identischen Parametern und gleicher Engine-Version sind die veröffentlichten Ergebnisse reproduzierbar.",
    features_eyebrow: 'Was Sie erhalten',
    features_h2: "Acht Zeitreihenprognosemodelle, empirische Intervalle, Wahrscheinlichkeiten und professionelle Berichte.",
    analytics_eyebrow: 'Ausgaben',
    analytics_h2: "Zentrale quantitative Ergebnisse, nur bei ausreichender Datengrundlage veröffentlicht, ergänzt um einen optionalen Richtungsindikator.",
    analytics_lede: "Berechnete Prognosen, Intervalle und Wahrscheinlichkeiten bleiben von unabhängiger Out-of-Sample-Validierung getrennt. Hoch, Mittel und Niedrig sagen, ob sich ein Ergebnis auf vergangenen Daten als besser als eine einfache Referenz erwiesen hat, weder besser noch schlechter oder schlechter; das Prognoseintervall hat ein eigenes Urteil in vier Kategorien. Es sind keine Empfehlungen; technische Prüfungen bleiben intern.",
    methodology_eyebrow: 'Wie es rechnet',
    methodology_h2: 'Die Methode in einfachen Worten.',
    methodology_lede: 'Hier steht, was die Engine tatsächlich tut, um zu einer Zahl zu kommen, erklärt ohne Formeln. Jede Gleichung, jeder Schwellenwert und jeder Parameter dahinter steht im herunterladbaren technischen Dokument.',
    usecases_eyebrow: 'Wer es nutzt',
    usecases_h2: 'Gleiche Engine, vier professionelle Workflows.',
    dashboard_eyebrow: 'Produktvorschau',
    dashboard_h2: 'Die echte Produktoberfläche. Genau so, wie sie bei einer Prognose erscheint.',
    dashboard_lede: 'Eine Vorschau der grafischen Benutzeroberfläche der Plattform.',
    pricing_eyebrow: 'Preise',
    pricing_h2: 'Ein Preis, entwickelt in einem Gespräch.',
    pricing_lede: 'Keine Pakete zum Vergleichen, keine Selbstbedienungs-Stufen. Erzählen Sie uns von Ihrem Desk, und wir kommen mit einem passgenauen Angebot zurück — gemeinsam besprochen, bevor irgendetwas verbindlich wird.',
    pricing_statement: 'Jedes Angebot wird persönlich erstellt, nachdem wir Ihren tatsächlichen Bedarf verstanden haben.',
    pricing_starting: 'Ab 399€/Monat.',
    trust_eyebrow: 'Vertrauen · Sicherheit · Provenienz',
    trust_h2: 'Prognosen und Diagnosen, die zur Überprüfung, Archivierung und Diskussion konzipiert sind.',
    trust_lede: 'In einer Branche, in der Modelle driften und Abhängigkeiten sich still ändern, haben wir Previsio um ein Prinzip gebaut:',
    trust_lede_em: 'jede Ausgabe muss rekonstruierbar, nachprüfbar und diskutierbar sein',
    faq_eyebrow: 'FAQ',
    faq_h2: 'Häufig gestellte Fragen.',
    faq_duration_q: 'Wie lange dauert eine Prognose?',
    faq_duration_a: 'Die Dauer hängt von der Hardware, dem Horizont, dem Rechenprofil, der Menge des Verlaufs und den zugelassenen Modellen ab. Der Fortschritt wird in Echtzeit in der Oberfläche angezeigt.',
    cta_eyebrow: 'Zugriff anfordern',
    cta_h2a: 'Probieren Sie es',
    cta_h2b: 'auf Ihrem Ticker.',
    cta_lede: 'Ein 30-minütiges Gespräch, eine Beispielprognose auf dem ausgewählten Ticker und ein strukturierter, für die interne Prüfung bereiter Bericht, der am Ende auf Sie wartet — Sie schreiben keine Zeile davon. Keine Präsentation, kein Theater. Das echte Produkt, auf dem echten Asset.',
    cta_btn1: 'Kostenlose Testphase anfordern',
    cta_btn2: 'Methodologie herunterladen',
    perf_eyebrow: 'Validierung',
    perf_h2: 'Ergebnisse der Backtest-Performance',
    perf_lede: 'Mittlerer Fehler der Preisprognose für jeden Zeithorizont: wie weit die Prognose im Durchschnitt, in Prozent, vom später erreichten Preis entfernt war. Jeder Wert stammt von vergangenen Zeitpunkten, zu denen die Engine nur die bis dahin verfügbaren Daten sah. Neben jedem Wert steht die Anzahl der verwendeten Prognosen.',
    perf_note: 'Stand: 29. Dezember 2026. 1.559.622 Prognosen für mehr als 3.500 Werte, mit Startdaten von 1934 bis 2026: alle von uns gespeicherten Testprognosen, deren Ergebnis bekannt ist, außer jenen, die auf nachweislich falschen Preisdaten berechnet wurden, rund 14.000 älteren bei 6 Monaten und 1 Jahr, von denen nur der Durchschnitt erhalten war, und 4.119 Ausreißern. Als Ausreißer gelten Fehler von über 115 % bei 6 Monaten, 220 % bei 1 Jahr, 290 % bei 2 Jahren, 330 % bei 3 Jahren, 810 % bei 6 Jahren und 1.000 % bei 10 Jahren; mit ihnen wäre der mittlere Fehler ab 6 Monaten höher, vor allem bei 6 und 10 Jahren. Der Medianfehler ist jener, den die Hälfte der Prognosen nicht überschreitet; der Mittelwert ist höher, weil einige wenige Fehler sehr groß sind. Bei 1 Woche, 1 Monat, 6 Wochen und 3 Monaten ist der Median ein Schätzwert, weil die Einzelfehler der älteren Prognosen nicht erhalten waren. Jede kombiniert 2 bis 8 Modelle. Derselbe Wert und dasselbe Datum können mehrfach vorkommen, mit unterschiedlichen Berechnungsmodi oder Engine-Versionen; eine heutige Berechnung kann andere Werte liefern. Wir erstellen fortlaufend neue Prognosen und aktualisieren diese Validierungsergebnisse, sobald die tatsächlichen Ergebnisse vorliegen. Ergebnisse von Tests mit vergangenen Daten garantieren keine zukünftige Leistung.',
    perf_mape: 'Mittlerer abs. % Fehler',
    perf_median: 'Medianer % Fehler',
    perf_directional: 'Richtungsgenauigkeit',
    perf_obs: 'Testbeobachtungen',
    perf_horizon: 'Getestete Horizonte',
    perf_pending: 'Ausstehend',
    perf_tbd: 'TBD',
    perf_horizons: '1T · 1W · 1M',
    nav_methodology: 'Methodologie',
    nav_request: 'Kostenlose Testphase',
    data_eyebrow: 'Ihre Daten · Ihre Kontrolle',
    data_h2a: 'Ihre Daten bleiben Ihre.',
    data_h2b: 'Wir bringen die Modelle.',
    data_lede: "Previsio übermittelt Ihre Marktdaten nicht an Previsio-Server. Geladene CSV- und Excel-Dateien werden lokal auf Ihrem Gerät verarbeitet und gespeichert; dort führt die Engine sämtliche quantitativen Berechnungen aus.",
    data_card1_title: 'Datenqualitätskontrolle',
    data_card1_body: 'Die Kontrolle über die Quelle bleibt in Ihren Händen. Kein Drittanbieter-Feed, keine stillen Korrekturen, keine veralteten Daten. Die Daten, die in die Engine fließen, sind genau die, die Sie geprüft und freigegeben haben.',
    data_card2_title: 'Kontrollierte Datenverarbeitung',
    data_card2_body: "In der über den Microsoft Store vertriebenen Desktopanwendung werden Marktdatensätze, quantitative Ergebnisse und Berichte lokal auf dem Gerät des Kunden verarbeitet. Etwaige technische Kommunikation zur Lizenzaktivierung bleibt vom lokalen Berechnungsablauf getrennt.",
    data_card3_title: 'Dokumentierte CSV- und Excel-Importe',
    data_card3_body: 'Previsio importiert CSV- und Excel-Dateien aus Bloomberg, Refinitiv, FactSet und internen Datenbanken, wenn sie einem der dokumentierten Layouts entsprechen: Bloomberg wide, simple long (Date, Ticker, Close), simple wide oder Bloomberg paired blocks. Nicht unterstützte Layouts werden abgelehnt, statt als gültige Daten interpretiert zu werden.',
    whats_next_label: "What's Next",
    whats_next_subtitle: 'Ein Blick auf das, was wir entwickeln',
    whats_next_status: 'In Entwicklung',
    whats_next_items: [
    {
      title: 'Cloud-Berechnungscache',
      body: 'In Deployments, die es erlauben, kann Previsio bereits berechnete Ergebnisse wiederverwenden, um die Ausführungszeiten bei wiederkehrenden Assets, Horizonten und Konfigurationen zu reduzieren. Der Cache ist konfigurierbar, deaktivierbar und darauf ausgelegt, die Vertraulichkeitsanforderungen des Kunden zu respektieren.',
      tag: 'Performance'
    },
    {
      title: "Präzision der Zuverlässigkeitsbewertungen",
      body: "Wir setzen unsere statistische Forschung fort, um bei der Bewertung der Zuverlässigkeit der Ergebnisse von Previsio eine möglichst hohe Präzision zu erreichen. Unser Ziel ist es, die Zuverlässigkeitsbewertungen Hoch, Mittel und Niedrig immer fundierter, robuster und durch empirische Evidenz und statistische Validierung besser abzusichern.",
      tag: "Statistische Forschung"
    }],

    tt_eyebrow: 'Vertrauen · überzeugen Sie sich selbst',
    tt_h2: 'Sehen Sie, was Previsio vor jedem Ereignis gesagt hätte, dessen Ausgang Sie bereits kennen.',
    tt_lede: "Wählen Sie ein beliebiges früheres Datum. Das System führt jede Berechnung genau so aus, wie es sie an diesem Tag durchgeführt hätte — ohne Kenntnis späterer Ereignisse. Vergleichen Sie anschließend die Prognose mit dem tatsächlichen Ergebnis. Gleiche Veröffentlichungsregeln. Gleiche Validierungsschwellen. Gleiches Berechnungsprotokoll. Überprüfbar anhand eines bereits bekannten Ergebnisses.",
    tt_step1_label: 'Wählen Sie ein vergangenes Datum',
    tt_step1_body: 'Wählen Sie ein beliebiges vergangenes Datum als Ausgangspunkt. Das System behandelt es als heute und weiß nichts über spätere Ereignisse.',
    tt_step2_label: 'Nur vergangene Daten fließen in die Berechnung ein',
    tt_step2_body: 'Bis zu acht Modelle werden ausgeführt, je nach Horizont und verfügbaren Daten, und verwenden ausschließlich die Daten, die bis zum gewählten Datum vorlagen. Nichts Späteres fließt in die Berechnung ein.',
    tt_step3_label: 'Vergleich mit der Realität',
    tt_step3_body: 'Die Prognose wird neben dem tatsächlichen Verlauf angezeigt. Sie sehen genau, wo das Modell richtig lag, wo es falsch lag und um wie viel.',
    portfolio_eyebrow: 'Erweiterte Funktionen · Portfolio',
    portfolio_h2: 'Ein vollständiges Risikobild über einen gesamten Asset-Korb.',
    portfolio_lede: "Analysieren Sie Körbe aus mindestens zwei Assets: historische Risikomaße, Einzelprognosen und aggregierte Szenarien. Die optionale Portfoliokonstruktion vergleicht regelgebundene Kandidaten, ohne Positionen automatisch zu ändern oder Transaktionen zu empfehlen.",
    portfolio_feat1_label: 'Korrelationsmatrix',
    portfolio_feat1_body: 'Pearson-Korrelation auf Log-Renditen mit adaptiver Frequenz: täglich unter 9 Monate, wöchentlich unter 4 Jahre, monatlich darüber.',
    portfolio_feat2_label: 'Annualisierte Volatilität',
    portfolio_feat2_body: "Annualisierte Volatilität pro Asset und Portfolio aus der Kovarianzmatrix mit adaptiver Frequenz. Analyse aktueller Equal- (1/N) oder Custom-Gewichte.",
    portfolio_feat3_label: 'Risikobeitrag',
    portfolio_feat3_body: "Die Euler-Zerlegung ordnet jedem enthaltenen Asset absolute und prozentuale Beiträge zur Portfoliovolatilität zu, anhand abgestimmter Renditen, Kovarianz und aktueller Gewichte.",
    portfolio_feat4_label: "Erweiterte Risikodiagnostik",
    portfolio_feat4_body: "Diversifikationsquote, Drawdown, Konzentration (HHI), Downside-Volatilität, Value at Risk und Expected Shortfall, soweit schätzbar. Jede Kennzahl hat eigene Evidenzanforderungen.",
    portfolio_feat5_label: "Aggregierte Prognose und gemeinsames Intervall",
    portfolio_feat5_body: "Gültige Assetprognosen werden mit aktuellen Portfoliogewichten aggregiert. Ein gemeinsames Portfolio-Prognoseintervall erfordert abgestimmte Cross-Asset-Evidenz und wird nur bei Schätzbarkeit ausgegeben. Marginale Komponentenbänder bleiben sonst getrennt und sind kein validiertes gemeinsames Intervall.",
    portfolio_feat6_label: "Kunden- und interne Prüfberichte",
    portfolio_feat6_body: "Interaktives HTML und institutionelles DOCX zeigen die berechnete Portfolioanalyse. Ein separater interner Bericht dokumentiert Methodenprüfung, Zuverlässigkeit und technische Diagnosen ohne Auditwarnungen im Kundenbericht.",
    portfolio_scope_note: "Die quantitative Portfoliokonstruktion ist optional: Sie vergleicht regelgebundene Kandidaten, ändert Positionen nicht automatisch und gibt keine Kauf- oder Verkaufsempfehlungen.",
    ui_disclaimer: 'Die gezeigten Werte sind ausschließlich illustrativ und stellen keine echte Prognose, Empfehlung oder zertifizierte historische Performance dar. Die Oberfläche kann aufgrund kontinuierlicher Plattform-Updates von der aktuellen Version abweichen.',
    footer_disclaimer: 'KEINE FINANZBERATUNG. Previsio ist eine Plattform für quantitative Forschung, statistisches Forecasting und Entscheidungsunterstützungsdokumentation. Ausgaben sind probabilistische Schätzungen auf Basis historischer Daten, statistischer Modelle und vom Nutzer gewählter Parameter; sie stellen keine Anlageberatung, keine personalisierte Empfehlung, keine zertifizierte unabhängige Recherche oder Aufforderung zum Kauf oder Verkauf von Finanzinstrumenten dar. Vergangene Wertentwicklung und historische Backtests garantieren keine zukünftigen Ergebnisse. Der Nutzer bleibt für alle Anlageentscheidungen verantwortlich.'
  }
};

const LanguageCtx = React.createContext();
/* Shared with Request.html — both pages read/write 'previsio_lang'
   ('previsioLang' kept as a read fallback for returning visitors). */
const LANG_KEY = 'previsio_lang';
const LANG_KEY_LEGACY = 'previsioLang';
function readStoredLang() {
  try {
    const s = localStorage.getItem(LANG_KEY) || localStorage.getItem(LANG_KEY_LEGACY);
    return ['en', 'it', 'fr', 'de'].includes(s) ? s : 'en';
  } catch (e) {return 'en';}
}
function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readStoredLang);
  const switchLang = (l) => {
    setLang(l);
    try {localStorage.setItem(LANG_KEY, l);localStorage.setItem(LANG_KEY_LEGACY, l);} catch (e) {}
  };
  useEffect(() => {document.documentElement.lang = lang;}, [lang]);
  const t = (k) => T[lang]?.[k] || T.en[k] || k;
  return <LanguageCtx.Provider value={{ lang, setLang: switchLang, t }}>{children}</LanguageCtx.Provider>;
}
function useLanguage() {return React.useContext(LanguageCtx);}

/* ============================================================
   Reveal — intersection-observer wrapper
   Maps to Framer Motion: <motion.div initial={} whileInView={} viewport={{once:true}}>
   Variants: up (default), left, right, scale, fade
   ============================================================ */
function Reveal({ children, delay, variant = 'up', as: Tag = 'div', className = '', stagger, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('in');
            io.unobserve(el);
          }
        });
      },
      { rootMargin: '-32px 0px -6% 0px', threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`reveal rv-${variant} ${className}`}
      data-delay={delay || undefined}
      {...rest}>
      
      {children}
    </Tag>);

}

/* ============================================================
   CountUp — animated number counter
   Maps to Framer Motion useInView + useMotionValue
   ============================================================ */
function CountUp({ value, suffix = '', duration = 1200 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState('0');
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          io.unobserve(el);
          const start = performance.now();
          const num = parseFloat(value) || 0;
          const isInt = Number.isInteger(num);
          const tick = (now) => {
            const t = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - t, 3); // cubic ease-out
            const v = num * ease;
            setDisplay(isInt ? Math.round(v).toString() : v.toFixed(1));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [value, duration]);
  return <span ref={ref}>{display}{suffix}</span>;
}

/* ============================================================
   Nav
   ============================================================ */
function Nav() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [langOpen, setLangOpen] = useState(false);
  const langRef = React.useRef(null);

  const navLbl = {
    en: ['How It Works', 'Features', 'Outputs', 'Validation', 'For Whom', 'Dashboard', 'Pricing', 'About'],
    it: ['Come Funziona', 'Funzionalità', 'Risultati', 'Validazione', 'Per Chi', 'Dashboard', 'Piani', 'Chi siamo'],
    fr: ['Fonctionnement', 'Fonctionnalités', 'Résultats', 'Validation', 'Pour Qui', 'Dashboard', 'Tarifs', 'À propos'],
    de: ['Funktionsweise', 'Funktionen', 'Ergebnisse', 'Validierung', 'Für Wen', 'Dashboard', 'Preise', 'Über uns']
  };
  const nl = navLbl[lang] || navLbl.en;
  const links = [
  { href: '#engine', label: nl[0] },
  { href: '#features', label: nl[1] },
  { href: '#analytics', label: nl[2] },
  { href: '#validation', label: nl[3] },
  { href: '#use-cases', label: nl[4] },
  { href: '#dashboard', label: nl[5] },
  { href: '#pricing', label: nl[6] },
  { href: '#about', label: nl[7] }];


  // Track active section on scroll
  useEffect(() => {
    const sectionIds = ['engine', 'features', 'analytics', 'validation', 'use-cases', 'dashboard', 'pricing', 'about'];
    const handleScroll = () => {
      const navH = 72;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= navH + 60) current = id;
      }
      setActiveId(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Delay first call so all sections are in DOM
    const t = setTimeout(handleScroll, 300);
    return () => {window.removeEventListener('scroll', handleScroll);clearTimeout(t);};
  }, []);

  React.useEffect(() => {
    const handler = (e) => { if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const langNames = { en: 'English', it: 'Italiano', fr: 'Français', de: 'Deutsch' };

  return (
    <>
      <nav className="nav">
        <div className="container nav-inner">
          <a className="brand" href="#top">
            <img src='logo-full.png' alt="Previsio" className="nav-logo" style={{ height: 140 }} />
          </a>
          <div className="nav-links">
            {links.map((l, idx) => {
              const id = l.href.slice(1);
              return (
                <a className={`nav-link${activeId === id ? ' nav-link-active' : ''}`} key={`nav-${idx}`} href={l.href}>
                  {l.label}
                </a>);

            })}
          </div>
          <div className="nav-cta">
            <div className="lang-dropdown" ref={langRef}>
              <button className="lang-dropdown-btn" onClick={() => setLangOpen(!langOpen)}>
                {lang.toUpperCase()}
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" style={{ marginLeft: 6, transition: 'transform 0.2s', transform: langOpen ? 'rotate(180deg)' : 'rotate(0)' }}><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              {langOpen && (
                <div className="lang-dropdown-menu">
                  {['en', 'it', 'fr', 'de'].map((l) => (
                    <button key={`ld-${l}`} className={`lang-dropdown-item${lang === l ? ' active' : ''}`} onClick={() => { setLang(l); setLangOpen(false); }}>
                      <span style={{ fontWeight: 600, width: 24, display: 'inline-block' }}>{l.toUpperCase()}</span>
                      <span style={{ color: 'var(--text-muted)', fontWeight: 300 }}>{langNames[l]}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <a className="btn btn-gold" href="Request.html#trial">{t('nav_request')} <span className="arrow">→</span></a>
            <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
              <span className="mono" style={{ fontSize: 13 }}>{open ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>
      </nav>
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {links.map((l, idx) => {
          const id = l.href.slice(1);
          return (
            <a key={`mob-${idx}`} href={l.href} onClick={() => setOpen(false)}
            style={activeId === id ? { color: 'var(--gold-primary)' } : {}}>
              {l.label}
            </a>);

        })}
        <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(212,175,55,0.2)' }}>
          <select className="lang-mobile-select" value={lang} onChange={(e) => { setLang(e.target.value); setOpen(false); }}>
            {['en', 'it', 'fr', 'de'].map((l) => (
              <option key={`lm-${l}`} value={l}>{l.toUpperCase()} — {{ en: 'English', it: 'Italiano', fr: 'Français', de: 'Deutsch' }[l]}</option>
            ))}
          </select>
        </div>
        <a href="Request.html#trial" onClick={() => setOpen(false)} style={{ color: 'var(--gold-primary)' }}>{t('nav_request')} →</a>
      </div>
    </>);

}

/* ============================================================
   HERO — animated forecast preview
   ============================================================ */
function HeroChart() {
  const { lang } = useLanguage();
  // animate the forecast path drawing in
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), 300);
    return () => clearTimeout(t);
  }, []);

  // generate a deterministic-looking price + forecast band
  const W = 480,H = 240,P = 20;
  const N = 60; // historic points
  const F = 24; // forecast points
  const total = N + F;

  // build historic price (random walk seeded)
  const points = [];
  let v = 100;
  const seed = (i) => Math.sin(i * 1.7) * 0.6 + Math.sin(i * 0.31) * 1.1;
  for (let i = 0; i < N; i++) {
    v += seed(i) * 0.9 + (i / N - 0.5) * 0.2;
    points.push(v);
  }
  // forecast continues
  const last = points[points.length - 1];
  const fc = [];
  for (let i = 0; i < F; i++) {
    fc.push(last + (i + 1) * 0.55 + Math.sin(i * 0.5) * 0.4);
  }
  const all = [...points, ...fc];
  const min = Math.min(...all) - 1;
  const max = Math.max(...all) + 3;

  const x = (i) => P + i / (total - 1) * (W - 2 * P);
  const y = (val) => H - P - (val - min) / (max - min) * (H - 2 * P);

  const histPath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(p)}`).join(' ');
  const fcPath = fc.map((p, i) => `${i === 0 ? `M ${x(N - 1)} ${y(last)} L` : 'L'} ${x(N + i)} ${y(p)}`).join(' ');

  // PI band (asymmetric)
  const band = (mult, side) => {
    const pts = fc.map((p, i) => {
      const grow = (i + 1) / F;
      const w = mult * 2.6 * Math.sqrt(grow) * (side === 'up' ? 1.0 : 0.85); // asymmetric
      return { x: x(N + i), y: y(p + (side === 'up' ? w : -w)) };
    });
    return pts;
  };
  const up = band(1.2, 'up');
  const dn = band(1.2, 'dn');
  const bandPath =
  `M ${x(N - 1)} ${y(last)} ` +
  up.map((q) => `L ${q.x} ${q.y}`).join(' ') +
  ` L ${dn[dn.length - 1].x} ${dn[dn.length - 1].y} ` +
  dn.slice().reverse().map((q) => `L ${q.x} ${q.y}`).join(' ') +
  ' Z';

  // forecast cutoff
  const cutX = x(N - 1);

  // model dispersion lines (4 colored ensemble members)
  const dispersion = [0.6, -0.4, 0.95, -0.85].map((bias, idx) =>
  fc.map((p, i) => {
    const grow = Math.sqrt((i + 1) / F);
    return { x: x(N + i), y: y(p + bias * grow * 1.6 + Math.cos(i * 0.6 + idx) * 0.25) };
  })
  );

  // gridlines
  const grid = [];
  for (let i = 1; i < 5; i++) {
    const gy = P + i / 5 * (H - 2 * P);
    grid.push(<line key={i} className="gridline" x1={P} x2={W - P} y1={gy} y2={gy} />);
  }

  const fcLen = 600;

  return (
    <svg viewBox={`-30 0 ${W + 30} ${H + 16}`} width="100%" style={{ display: 'block' }}>
      {/* Axis lines */}
      <line x1={P} x2={P} y1={P} y2={H - P} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      <line x1={P} x2={W - P} y1={H - P} y2={H - P} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      {grid}
      {/* PI band */}
      <path d={bandPath} fill="rgba(212,175,55,0.10)" stroke="none"
      style={{ opacity: drawn ? 1 : 0, transition: 'opacity 1.2s ease 0.4s' }} />
      {/* PI edges */}
      <polyline
        fill="none" stroke="rgba(212,175,55,0.5)" strokeDasharray="3 3" strokeWidth="1"
        points={up.map((q) => `${q.x},${q.y}`).join(' ')}
        style={{ opacity: drawn ? 0.7 : 0, transition: 'opacity 1s ease 0.5s' }} />
      
      <polyline
        fill="none" stroke="rgba(212,175,55,0.5)" strokeDasharray="3 3" strokeWidth="1"
        points={dn.map((q) => `${q.x},${q.y}`).join(' ')}
        style={{ opacity: drawn ? 0.7 : 0, transition: 'opacity 1s ease 0.5s' }} />
      
      {/* dispersion */}
      {dispersion.map((line, i) =>
      <polyline
        key={i}
        fill="none" stroke="rgba(126,184,218,0.45)" strokeWidth="0.9"
        points={line.map((q) => `${q.x},${q.y}`).join(' ')}
        style={{ opacity: drawn ? 0.65 : 0, transition: `opacity 0.8s ease ${0.7 + i * 0.1}s` }} />

      )}
      {/* cutoff */}
      <line className="cut" x1={cutX} x2={cutX} y1={P} y2={H - P}
      style={{ opacity: drawn ? 0.5 : 0, transition: 'opacity 0.7s ease 0.2s' }} />

      {/* historic */}
      <path d={histPath} fill="none" stroke="rgba(234,234,234,0.85)" strokeWidth="1.4"
      strokeDasharray="700"
      strokeDashoffset={drawn ? 0 : 700}
      style={{ transition: 'stroke-dashoffset 1.3s cubic-bezier(.6,.2,.2,1)' }} />
      
      {/* forecast */}
      <path d={fcPath} fill="none" stroke="var(--gold-primary)" strokeWidth="2"
      strokeDasharray={fcLen}
      strokeDashoffset={drawn ? 0 : fcLen}
      style={{ transition: 'stroke-dashoffset 1.1s ease 0.9s', filter: 'drop-shadow(0 0 6px rgba(212,175,55,0.4))' }} />
      
      {/* terminal point */}
      <circle cx={x(total - 1)} cy={y(fc[fc.length - 1])} r="4" fill="var(--gold-primary)"
      style={{ opacity: drawn ? 1 : 0, transition: 'opacity 0.4s ease 1.9s', filter: 'drop-shadow(0 0 8px var(--gold-glow))' }} />

      {/* Y axis ticks */}
      {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
        const yy = P + t * (H - 2 * P);
        const val = (max - t * (max - min)).toFixed(0);
        return (
          <text key={`y${i}`} x={P - 6} y={yy + 3} textAnchor="end" fill="var(--text-faint)" fontFamily="var(--font-mono)" fontSize="10">{val}</text>);

      })}
      {/* X axis labels */}
      <text x={x(0)} y={H - P + 13} textAnchor="start" fill="var(--text-faint)" fontFamily="var(--font-mono)" fontSize="10">2025</text>
      <text x={x(N - 1)} y={H - P + 13} textAnchor="middle" fill="var(--gold-dim)" fontFamily="var(--font-mono)" fontSize="10">{{ en: 'TODAY', it: 'OGGI', fr: "AUJ.", de: 'HEUTE' }[lang]}</text>
      <text x={x(total - 1)} y={H - P + 13} textAnchor="end" fill="var(--text-faint)" fontFamily="var(--font-mono)" fontSize="10">2026</text>
    </svg>);

}

/* ============================================================
   AUDIENCE STRIP — one-liner identity row below hero
   ============================================================ */
function AudienceStrip() {
  const { lang } = useLanguage();
  const roles = {
    en: ['Portfolio Managers', 'Quantitative Analysts', 'Advisory Desks', 'Research Desks', 'Family Offices'],
    it: ['Portfolio Manager', 'Analisti Quantitativi', 'Advisory Desk', 'Research Desk', 'Family Office'],
    fr: ['Gestionnaires de Portefeuille', 'Analystes Quantitatifs', 'Advisory Desks', 'Research Desks', 'Family Offices'],
    de: ['Portfoliomanager', 'Quantitative Analysten', 'Advisory Desks', 'Research Desks', 'Family Offices']
  };
  const builtFor = { en: 'Built for', it: 'Progettato per', fr: 'Conçu pour', de: 'Konzipiert für' };
  const list = roles[lang] || roles.en;
  return (
    <div style={{
      borderTop: '1px solid var(--border-subtle)',
      borderBottom: '1px solid var(--border-subtle)',
      background: 'rgba(212,175,55,0.015)',
      padding: '13px 0',
      overflow: 'hidden'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--gold-dim)', letterSpacing: '0.24em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{builtFor[lang] || builtFor.en} →</span>
        {list.map((role, i) =>
        <React.Fragment key={role}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>{role}</span>
            {i < list.length - 1 && <span style={{ color: 'var(--border-strong)', fontSize: 13 }}>·</span>}
          </React.Fragment>
        )}
      </div>
    </div>);

}

function Hero() {
  const { lang, t } = useLanguage();
  const models = ['SARIMA', 'PROPHET', 'TBATS', 'ETS', 'THETA', 'LGBM', 'CATB', 'NBEATS'];
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <Reveal delay="0">
            <p
              style={{
                margin: '0 0 14px',
                fontFamily: 'var(--font-mono)',
                fontWeight: 600,
                fontSize: 'clamp(15px, 1.6vw, 19px)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--gold-light)',
                textShadow: '0 0 24px rgba(212,175,55,0.35)'
              }}>
              {t('hero_pillars')}
            </p>
          </Reveal>
          <Reveal as="h1" className="display" style={{ fontSize: '55px' }} delay="1">
            <>
              {{ en: 'Quantitative ', it: 'Piattaforma di ', fr: "Plateforme d'", de: 'Plattform für quantitative ' }[lang] || 'Quantitative '}
              <span style={{ color: '#826a22', fontWeight: 700 }}>intelligence</span>
              {{ en: ' platform for financial markets.', it: ' quantitativa per mercati finanziari.', fr: ' quantitative pour les marchés financiers.', de: ' für Finanzmärkte.' }[lang]}
              <br />
              <span style={{ color: '#826a22', fontWeight: 700 }}>Forecast</span>
              {', '}
              {{ en: 'prediction ', it: '', fr: '', de: '' }[lang]}
              <span style={{ color: '#826a22', fontWeight: 700 }}>{{ en: 'intervals', it: 'intervalli', fr: 'intervalles', de: 'Vorhersage\u00adintervalle' }[lang]}</span>
              {{ en: ' and automatic ', it: ' di predizione e ', fr: ' de prédiction et ', de: ' und automatische ' }[lang]}
              <span style={{ color: '#826a22', fontWeight: 700 }}>{{ en: 'reports', it: 'report', fr: 'rapports', de: 'Berichte' }[lang]}</span>
              {{ en: ' generated from ', it: ' automatici generati dai ', fr: ' automatiques depuis ', de: ' aus ' }[lang]}
              <span style={{ color: '#826a22', fontWeight: 700 }}>{{ en: 'your data', it: 'vostri dati', fr: 'vos données', de: 'Ihren Daten' }[lang]}</span>
              {{ en: '', it: '', fr: '', de: ' generiert' }[lang]}
            </>
          </Reveal>
          <Reveal as="p" className="lede" delay="2">
            {t('hero_lede')}
          </Reveal>
          <Reveal className="hero-actions" delay="3">
            <a className="btn btn-gold btn-lg" href="Request.html#trial">{t('hero_cta1')} <span className="arrow">→</span></a>
            <a className="btn btn-ghost btn-lg" href="#engine">{t('hero_cta2')}</a>
          </Reveal>
          <Reveal as="p" delay="4" style={{ marginTop: 18, fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-faint)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {t('hero_disclaimer')}
          </Reveal>
          <Reveal delay="5">
            <div className="hero-meta">
              <div className="hero-stat">
                <div className="num">8<span className="unit">×</span></div>
                <div className="lab">{t('stat_models')}</div>
                <div className="lab" style={{ color: 'var(--text-faint)', fontSize: 13, marginTop: 1, letterSpacing: '0.12em' }}>{t('stat_models_lab')}</div>
              </div>
              <div className="hero-stat">
              <div
                className="num"
                style={{
                  fontSize: 38,
                  lineHeight: 1,
                  letterSpacing: '-0.03em',
                  whiteSpace: 'nowrap'
                }}
              >
                Report
              </div>

              <div
                className="lab"
                style={{
                  color: 'var(--gold-primary)',
                  fontSize: 12,
                  marginTop: 10,
                  letterSpacing: '0.22em'
                }}
              >
                {{ en: 'AUTO-GENERATED', it: 'AUTO-GENERATO', fr: 'AUTO-GÉNÉRÉ', de: 'AUTO-GENERIERT' }[lang]}
              </div>

              <div
                className="lab"
                style={{
                  color: 'var(--text-faint)',
                  fontSize: 13,
                  marginTop: 6,
                  letterSpacing: '0.12em'
                }}
              >
                {{ en: 'Forecast · diagnostics · log', it: 'Forecast · diagnostica · log', fr: 'Forecast · diagnostic · log', de: 'Forecast · Diagnostik · Log' }[lang]}
              </div>
            </div>

            </div>
          </Reveal>
        </div>

        <Reveal delay="2" variant="right">
          <div className="panel forecast-panel">
            <div className="fp-head">
              <div>
                <div className="fp-title">AAPL · {{ en: 'forecast preview', it: 'anteprima previsione', fr: 'aperçu prévision', de: 'Prognosevorschau' }[lang]}</div>
                <div className="fp-sub">Target 218d · Range 80%</div>
              </div>
              <div className="fp-tag">{{ en: 'REPORT STRUCTURED', it: 'REPORT STRUTTURATO', fr: 'RAPPORT STRUCTURÉ', de: 'BERICHT STRUKTURIERT' }[lang]}</div>
            </div>

            <HeroChart />

            <div className="fp-kpis" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
              <div className="fp-kpi gold">
                <div className="l">{{ en: 'Predicted price', it: 'Prezzo previsto', fr: 'Prix prévu', de: 'Prognostizierter Preis' }[lang]}</div>
                <div className="v">$248.40</div>
              </div>
              <div className="fp-kpi">
                <div className="l">{{ en: 'Prediction interval 80%', it: 'Intervallo di predizione 80%', fr: 'Intervalle de prédiction 80%', de: 'Prognoseintervall 80%' }[lang]}</div>
                <div className="v">$211 – $282</div>
              </div>
              <div className="fp-kpi">
                <div className="l">P({{ en: 'price', it: 'prezzo', fr: 'prix', de: 'Preis' }[lang]} ≥ $260)</div>
                <div className="v">64%</div>
              </div>
              <div className="fp-kpi">
                <div className="l">P({{ en: 'in range', it: 'nel range', fr: 'dans la fourchette', de: 'in Spanne' }[lang]} $240–$270)</div>
                <div className="v">41%</div>
              </div>
            </div>

            <div className="chips">
              {models.map((m, i) =>
              <span key={m} className={`chip ${i < 6 ? 'active' : ''}`}>{m}</span>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay="3" style={{ gridColumn: '1 / -1' }}>
          <div style={{
            marginTop: 14,
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            color: 'var(--text-faint)',
            letterSpacing: '0.06em',
            lineHeight: 1.5,
            textAlign: 'center',
            fontStyle: 'italic'
          }}>
            {t('ui_disclaimer')}
          </div>
        </Reveal>
        {/* Scroll cue */}

      </div>
    </section>);

}

/* ============================================================
   ENGINE — 9 models + pipeline
   ============================================================ */
function ModelsPipeline() {
  const { lang, t } = useLanguage();
  const typeT = {
    'Statistical': { en: 'Statistical', it: 'Statistico', fr: 'Statistique', de: 'Statistisch' },
    'Additive decomposition': { en: 'Additive decomposition', it: 'Decomposizione additiva', fr: 'Décomposition additive', de: 'Additive Zerlegung' },
    'State-space': { en: 'State-space', it: 'Spazio di stato', fr: 'Espace d\'état', de: 'Zustandsraum' },
    'Error-Trend-Seasonal': { en: 'Error-Trend-Seasonal', it: 'Errore-Trend-Stagionale', fr: 'Erreur-Tendance-Saisonnière', de: 'Fehler-Trend-Saisonal' },
    'Trend extrapolation': { en: 'Trend extrapolation', it: 'Estrapolazione del trend', fr: 'Extrapolation de tendance', de: 'Trendextrapolation' },
    'Gradient boosting': { en: 'Gradient boosting', it: 'Gradient boosting', fr: 'Gradient boosting', de: 'Gradient Boosting' },
    'Deep learning': { en: 'Deep learning', it: 'Deep learning', fr: 'Apprentissage profond', de: 'Deep Learning' }
  };
  const horizonT = {
    'Short': { en: 'Short', it: 'Breve', fr: 'Court', de: 'Kurz' },
    'Medium': { en: 'Medium', it: 'Medio', fr: 'Moyen', de: 'Mittel' },
    'Long': { en: 'Long', it: 'Lungo', fr: 'Long', de: 'Lang' }
  };
  const tType = (key) => typeT[key]?.[lang] || typeT[key]?.en || key;
  const tHorizon = (key) => horizonT[key]?.[lang] || horizonT[key]?.en || key;

  const models = [
  { name: 'SARIMA', type: 'Statistical', horizons: ['Short', 'Medium'] },
  { name: 'PROPHET', type: 'Additive decomposition', horizons: ['Short', 'Medium', 'Long'] },
  { name: 'TBATS', type: 'State-space', horizons: ['Short', 'Medium', 'Long'] },
  { name: 'ETS', type: 'Error-Trend-Seasonal', horizons: ['Short', 'Medium', 'Long'] },
  { name: 'THETA', type: 'Trend extrapolation', horizons: ['Short', 'Medium', 'Long'] },
  { name: 'LGBM', type: 'Gradient boosting', horizons: ['Short', 'Medium'] },
  { name: 'CATB', type: 'Gradient boosting', horizons: ['Short', 'Medium'] },
  { name: 'NBEATS', type: 'Deep learning', horizons: ['Short', 'Medium', 'Long'] }];


  const stagesByLang = {
    en: [
    ['Load the data', 'Read the price history from your uploaded dataset. Possible stock splits are flagged for your confirmation; no price is repaired or interpolated automatically.'],
    ['Read the horizon', 'Pick the right frequency (daily, weekly, monthly) based on how far you\'re forecasting.'],
    ['Weight the models', 'Test each model on the asset\'s past. The better ones get more weight.'],
    ['Run the forecasts', 'Up to eight models produce a forecast in parallel, depending on the horizon and available history. Negative-price outputs are rejected.'],
    ['Build the prediction interval', 'Construct the upper and lower bounds at the chosen confidence level from the asset’s own past returns over the same horizon, rescaled to current volatility; very short histories use a declared fallback.'],
    ['Assess requested probabilities', 'When requested, estimate threshold and range-closing probabilities from the past price moves over the same number of sessions, adjusted to current volatility (outside 2–150 sessions, from the past forecast errors). Publish each probability whenever its calibration sample is sufficient; otherwise report it as not estimable. Optional independent validation rates its reliability.'],
    ['Bundle the supported results', 'Compile the point forecast, every interval or probability that could be estimated, explicit not-estimable statuses for unsupported requested outputs, and the supporting diagnostics into one results package.'],
    ['Run the consistency checks', 'Deterministic checks verify dates, interval–forecast coherence and probability ranges before any report is written; a critical failure blocks the affected output instead of publishing it.'],
    ['Generate the report', 'Client report (institutional DOCX + interactive HTML), separate internal validation report, or both · 4 languages.']],

    it: [
    ['Caricare i dati', 'Lettura dello storico prezzi dal dataset caricato. I possibili split vengono segnalati per la vostra conferma; nessun prezzo viene corretto o interpolato automaticamente.'],
    ['Leggere l\'orizzonte', 'Selezione della frequenza corretta (giornaliera, settimanale, mensile) in base all\'orizzonte di previsione.'],
    ['Pesare i modelli', 'Test di ogni modello sullo storico dell\'asset. Quelli migliori ottengono più peso.'],
    ['Eseguire le previsioni', 'Fino a otto modelli producono una previsione in parallelo, in base all\'orizzonte e allo storico disponibile.'],
    ['Costruire l’intervallo di predizione', 'Costruzione dei limiti superiore e inferiore, al livello di confidenza scelto, dai rendimenti passati dell’asset sullo stesso orizzonte, riscalati alla volatilità attuale; per storie molto brevi si usa una regola di riserva dichiarata.'],
    ['Valutare le probabilità richieste', 'Quando richiesto, il motore stima le probabilità di soglia e di chiusura nel range dai movimenti passati del prezzo sullo stesso numero di sedute, adattati alla volatilità attuale (fuori dalle 2–150 sedute, dagli errori passati delle previsioni). Ogni probabilità viene pubblicata quando il campione di calibrazione è sufficiente; altrimenti viene indicata come non stimabile. La validazione indipendente opzionale ne valuta l’affidabilità.'],
    ['Assemblare i risultati supportati', 'Il pacchetto finale comprende il forecast puntuale, gli intervalli e le probabilità che è stato possibile stimare, lo stato esplicito di non stimabilità per gli output richiesti ma non supportati e la diagnostica di calcolo.'],
    ['Eseguire i controlli di coerenza', 'Controlli deterministici verificano date, coerenza tra intervallo e forecast e range delle probabilità prima della stesura del report; un errore critico blocca l\'output interessato invece di pubblicarlo.'],
    ['Generare il report', 'Report cliente (DOCX istituzionale + HTML interattivo), report separato di validazione interna o entrambi · 4 lingue.']],

    fr: [
    ['Charger les données', 'Lecture de l\'historique des prix depuis votre jeu de données chargé. Les splits possibles sont signalés pour confirmation ; aucun prix n\'est corrigé ni interpolé automatiquement.'],
    ['Lire l\'horizon', 'Sélection de la bonne fréquence (quotidienne, hebdomadaire, mensuelle) selon la portée de la prévision.'],
    ['Pondérer les modèles', 'Test de chaque modèle sur le passé de l\'actif. Les meilleurs obtiennent plus de poids.'],
    ['Lancer les prévisions', 'Jusqu\'à huit modèles produisent une prévision en parallèle, selon l\'horizon et l\'historique disponible. Les résultats à prix négatif sont rejetés.'],
    ['Construire l’intervalle de prédiction', 'Construction des bornes haute et basse, au niveau de confiance choisi, à partir des rendements passés de l’actif sur le même horizon, ramenés à la volatilité actuelle ; les historiques très courts suivent une règle de repli déclarée.'],
    ['Évaluer les probabilités demandées', 'Lorsqu’elles sont demandées, le moteur estime les probabilités de seuil et de clôture dans la fourchette à partir des mouvements passés du prix sur le même nombre de séances, ajustés à la volatilité actuelle (en dehors de 2 à 150 séances, à partir des erreurs de prévision passées). Chaque probabilité est publiée dès que son échantillon de calibration est suffisant ; sinon, elle est indiquée comme non estimable. La validation indépendante facultative évalue sa fiabilité.'],
    ['Assembler les résultats étayés', 'Le package final comprend la prévision ponctuelle, les intervalles et probabilités qui ont pu être estimés, un statut explicite non estimable pour les sorties demandées mais insuffisamment étayées, ainsi que les diagnostics de calcul.'],
    ['Exécuter les contrôles de cohérence', 'Des contrôles déterministes vérifient les dates, la cohérence entre intervalle et prévision et les plages de probabilité avant la rédaction du rapport ; une anomalie critique bloque la sortie concernée au lieu de la publier.'],
    ['Générer le rapport', 'Rapport client (DOCX institutionnel + HTML interactif), rapport de validation interne séparé, ou les deux · 4 langues.']],

    de: [
    ['Daten laden', 'Lesen der Preishistorie aus Ihrem hochgeladenen Datensatz. Mögliche Aktiensplits werden zur Bestätigung markiert; kein Preis wird automatisch korrigiert oder interpoliert.'],
    ['Horizont lesen', 'Auswahl der richtigen Frequenz (täglich, wöchentlich, monatlich) basierend auf dem Prognosehorizont.'],
    ['Modelle gewichten', 'Jedes Modell wird auf der Vergangenheit des Assets getestet. Die besseren erhalten mehr Gewicht.'],
    ['Prognosen ausführen', 'Bis zu acht Modelle erstellen parallel eine Prognose, je nach Horizont und verfügbarer Historie. Negative Preisausgaben werden verworfen.'],
    ['Prognoseintervall bilden', 'Ober- und Untergrenze werden auf dem gewählten Konfidenzniveau aus den vergangenen Renditen des Assets über denselben Horizont gebildet und auf die aktuelle Volatilität umskaliert; sehr kurze Historien nutzen eine ausgewiesene Ersatzregel.'],
    ['Angeforderte Wahrscheinlichkeiten bewerten', 'Auf Anforderung schätzt die Engine Schwellen- und Spannenwahrscheinlichkeiten aus den vergangenen Kursbewegungen über dieselbe Zahl von Sitzungen, angepasst an die aktuelle Volatilität (außerhalb von 2–150 Sitzungen aus den vergangenen Prognosefehlern). Jede Wahrscheinlichkeit wird veröffentlicht, sobald ihre Kalibrierungsstichprobe ausreicht; andernfalls wird sie als nicht schätzbar ausgewiesen. Die optionale unabhängige Validierung bewertet ihre Zuverlässigkeit.'],
    ['Gestützte Ergebnisse bündeln', 'Das Ergebnispaket enthält die Punktprognose, alle Intervalle und Wahrscheinlichkeiten, die geschätzt werden konnten, ausdrückliche Nicht-schätzbar-Status für angeforderte, aber nicht ausreichend gestützte Ausgaben sowie die Berechnungsdiagnostik.'],
    ['Konsistenzprüfungen durchführen', 'Deterministische Prüfungen kontrollieren Daten, die Kohärenz von Intervall und Prognose sowie Wahrscheinlichkeitsbereiche, bevor der Bericht erstellt wird; ein kritischer Fehler blockiert die betroffene Ausgabe, statt sie zu veröffentlichen.'],
    ['Bericht generieren', 'Kundenbericht (institutionelles DOCX + interaktives HTML), separater interner Validierungsbericht oder beides · 4 Sprachen.']]

  };
  const stages = stagesByLang[lang] || stagesByLang.en;

  return (
    <section id="engine">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{t('engine_eyebrow')}</span>
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
            {t('engine_h2a')} <em>{t('engine_h2b')}</em> {t('engine_h2c')}
          </h2>
          <p className="lede">
            {t('engine_lede')}
          </p>
        </Reveal>

        <div className="pipeline">
          {/* Model weights table */}
          <Reveal variant="left">
            <div className="model-table">
              <div className="model-row head">
                <span>#</span>
                <span>{{ en: 'Model', it: 'Modello', fr: 'Modèle', de: 'Modell' }[lang]}</span>
                <span>{{ en: 'Type', it: 'Tipo', fr: 'Type', de: 'Typ' }[lang]}</span>
                <span>{{ en: 'Allowed Horizons', it: 'Orizzonti consentiti', fr: 'Horizons autorisés', de: 'Erlaubte Horizonte' }[lang]}</span>
              </div>
              {models.map((m, i) =>
              <Bar key={m.name} idx={i + 1} name={m.name} type={tType(m.type)} horizons={m.horizons.map(tHorizon)} />
              )}
            </div>
            <div style={{
              marginTop: 18,
              padding: '14px 18px',
              border: '1px dashed var(--border-subtle)',
              borderRadius: 8,
              fontFamily: 'var(--font-mono)',
              fontSize: 13,
              color: 'var(--text-muted)',
              letterSpacing: '0.06em',
              lineHeight: 1.6
            }}>
              {{ en: 'Weights shown are illustrative (AAPL, 218-day target). Models without enough history are auto-excluded; the rest rebalance.', it: 'I pesi mostrati sono illustrativi (AAPL, target 218 giorni). I modelli senza storico sufficiente vengono esclusi automaticamente; gli altri si ribilanciano.', fr: 'Les poids affichés sont illustratifs (AAPL, cible 218 jours). Les modèles sans historique suffisant sont exclus automatiquement ; les autres se rééquilibrent.', de: 'Die angezeigten Gewichte sind illustrativ (AAPL, 218-Tage-Ziel). Modelle ohne ausreichende Historie werden automatisch ausgeschlossen; die übrigen gleichen sich aus.' }[lang]}
            </div>
          </Reveal>

          {/* Pipeline stages */}
          <Reveal delay="1" variant="right">
            <div className="small-cap-rule">{{ en: 'The flow · 9 steps per forecast', it: 'Il flusso · 9 step per previsione', fr: 'Le flux · 9 étapes par prévision', de: 'Der Ablauf · 9 Schritte pro Prognose' }[lang]}</div>
            <div className="stages">
              {stages.map(([name, desc], i) =>
              <div className="stage" key={name}>
                  <div className="stage-num">{String(i + 1).padStart(2, '0')}</div>
                  <div>
                    <div className="stage-name">{name}</div>
                    <div className="stage-desc">{desc}</div>
                  </div>
                  <div className="stage-tick">✓</div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>);

}

function Bar({ idx, name, type, horizons }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('in');
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="model-row" ref={ref}>
      <span className="num">{String(idx).padStart(2, '0')}</span>
      <span className="name">{name}</span>
      <span className="type">{type}</span>
      <span style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
        {horizons.map((h) =>
        <span key={h} style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 13,
          padding: '3px 7px',
          borderRadius: 4,
          background: 'rgba(255,255,255,0.04)',
          color: 'var(--text-muted)',
          letterSpacing: '0.1em',
          border: '1px solid rgba(255,255,255,0.08)',
          whiteSpace: 'nowrap'
        }}>{h}</span>
        )}
      </span>
    </div>);

}

/* ============================================================
   FEATURES grid
   ============================================================ */
function Features() {
  const { lang, t } = useLanguage();
  const feats = {
    en: [
    ['A predicted price', 'The headline number: where the engine thinks the asset will be on your target date. A single, weighted answer from the compatible models run, not the loudest of them.'],
    ['A prediction interval at your chosen level', 'Price bounds estimated from historical same-horizon asset returns, with volatility adjustment where applicable. The nominal level is a construction target, not a guarantee. Coverage and reliability are assessed separately, subject to available evidence. Extreme moves can exceed the bounds at any level, including 99%.'],
    ['Threshold probability on the target date', 'Set a target price and a direction (≥ or ≤). When the calibration sample passes the required checks, the engine publishes the probability that the closing price on the target date meets that condition — a closing-price probability, not the probability of touching the target beforehand. Otherwise it is marked as not estimable.'],
    ['Range closing probability', 'Define a lower and upper price bound. When the calibration sample passes the required checks, the engine publishes the probability that the closing price on the target date falls within your range. Otherwise it is marked as not estimable.'],
    ['Up to eight models in parallel', 'A mix of classical statistical models, gradient boosting and deep learning, run when compatible with the horizon and history. No single approach dominates — the combination is the product.'],
    ['Weights earned on the asset', 'Each model\'s weight comes from how it actually performed on the past of the asset you\'re forecasting. Recent performance and long-run track record are blended.'],
    ['Your data, your source, your control', 'In the Microsoft Store desktop version, market files, quantitative calculations and reports are processed locally on the client device. Prices come only from the CSV and Excel files you load: no third-party data feed is involved.'],
    ['Reproducible by design', 'Given the same dataset, parameters and engine version, Previsio produces the same quantitative outputs — a requirement for research you can defend later.'],
    ['Directional probability', 'On request, estimate the probability that the closing price on the target date exceeds the last observed close. The published value is the asset’s own historical frequency of rises over periods of the same length, moved towards 50% when the history is short; pre-registered studies found it more accurate and better calibrated than logistic regression and forecast-error methods. Its reliability is judged like the other results, against a simple reference on past data. Not a trading signal.']],

    it: [
    ['Un prezzo previsto', 'La stima centrale del motore per la data obiettivo, calcolata dall\'ensemble ponderato dei modelli disponibili.'],
    ['Un intervallo di predizione al livello scelto', 'Limiti di prezzo stimati dai rendimenti storici dell’asset sullo stesso orizzonte, con adeguamento alla volatilità ove applicabile. Il livello nominale è un obiettivo di costruzione, non una garanzia. Copertura e affidabilità sono valutate separatamente, nei limiti dell’evidenza disponibile. Movimenti estremi possono superare i limiti a qualsiasi livello, incluso il 99%.'],
    ['Probabilità di soglia alla data obiettivo', 'Impostate un prezzo target e una direzione (≥ o ≤). Quando il campione di calibrazione supera i controlli previsti, il motore pubblica la probabilità che il prezzo di chiusura alla data obiettivo soddisfi quella condizione — una probabilità di chiusura, non di tocco del target prima della data. Altrimenti viene indicata come non stimabile.'],
    ['Probabilità di chiusura nel range', 'Definite un prezzo minimo e massimo. Quando il campione di calibrazione supera i controlli previsti, il motore pubblica la probabilità che il prezzo di chiusura alla data obiettivo sia compreso nel vostro range. Altrimenti viene indicata come non stimabile.'],
    ['Fino a otto modelli in parallelo', 'Un mix di modelli statistici classici, gradient boosting e deep learning, eseguiti quando compatibili con orizzonte e storico. Nessun singolo approccio domina — la combinazione è il prodotto.'],
    ['Pesi guadagnati sull\'asset', 'Il peso di ogni modello deriva dalla sua effettiva performance sullo storico dell\'asset in previsione. Performance recente e track record di lungo periodo vengono bilanciati.'],
    ['I vostri dati, la vostra fonte, il vostro controllo', 'Nella versione desktop distribuita tramite Microsoft Store, file di mercato, calcoli quantitativi e report vengono elaborati localmente sul dispositivo del cliente. I prezzi provengono esclusivamente dai file CSV ed Excel che caricate: nessun feed di dati di terze parti.'],
    ['Riproducibile per costruzione', 'A parità di dataset, parametri e versione del motore, Previsio produce gli stessi output quantitativi — un requisito per una ricerca difendibile nel tempo.'],
    ['Probabilità direzionale', 'Su richiesta, stima la probabilità che il prezzo di chiusura alla data obiettivo superi l’ultima chiusura osservata. Il valore pubblicato è la frequenza storica con cui l’asset è salito su periodi della stessa durata, avvicinata al 50% quando la storia è breve: in studi pre-registrati è risultata più accurata e meglio calibrata della regressione logistica e dei metodi basati sugli errori previsionali. L’affidabilità è giudicata come per gli altri risultati, rispetto a un riferimento semplice su dati passati. Non è un segnale operativo.']],

    fr: [
    ['Un prix prévu', 'Le chiffre principal : où le moteur pense que l\'actif sera à votre date cible. Une seule réponse pondérée des modèles compatibles exécutés, pas la plus bruyante.'],
    ['Un intervalle de prédiction au niveau choisi', 'Bornes de prix estimées à partir des rendements historiques de l’actif sur le même horizon, avec ajustement de volatilité le cas échéant. Le niveau nominal est un objectif de construction, pas une garantie. Couverture et fiabilité sont évaluées séparément selon les données disponibles. Des mouvements extrêmes peuvent dépasser les bornes à tout niveau, y compris 99 %.'],
    ['Probabilité de seuil à la date cible', 'Définissez un prix cible et une direction (≥ ou ≤). Lorsque l’échantillon de calibration satisfait les contrôles requis, le moteur publie la probabilité que le prix de clôture à la date cible respecte cette condition — une probabilité de clôture, et non de contact préalable avec la cible. Sinon, elle est indiquée comme non estimable.'],
    ['Probabilité de clôture dans la fourchette', 'Définissez un prix plancher et plafond. Lorsque l’échantillon de calibration satisfait les contrôles requis, le moteur publie la probabilité que le prix de clôture à la date cible soit compris dans votre fourchette. Sinon, elle est indiquée comme non estimable.'],
    ['Jusqu\'à huit modèles en parallèle', 'Un mix de modèles statistiques classiques, gradient boosting et deep learning, exécutés lorsqu\'ils sont compatibles avec l\'horizon et l\'historique. Aucune approche ne domine — la combinaison est le produit.'],
    ['Poids gagnés sur l\'actif', 'Le poids de chaque modèle provient de sa performance réelle sur le passé de l\'actif. Performance récente et historique long terme sont mélangés.'],
    ['Vos données, votre source, votre contrôle', 'Dans la version desktop distribuée via Microsoft Store, les fichiers de marché, les calculs quantitatifs et les rapports sont traités localement sur l’appareil du client. Les prix proviennent uniquement des fichiers CSV et Excel que vous chargez : aucun flux de données tiers.'],
    ['Reproductible par conception', 'À dataset, paramètres et version du moteur identiques, Previsio produit les mêmes sorties quantitatives — une exigence pour une recherche défendable dans le temps.'],
    ['Probabilité directionnelle', 'Sur demande, estime la probabilité que le cours de clôture à la date cible dépasse la dernière clôture observée. La valeur publiée est la fréquence historique des hausses de l’actif sur des périodes de même durée, rapprochée de 50 % lorsque l’historique est court ; des études pré-enregistrées l’ont trouvée plus précise et mieux calibrée que la régression logistique et les méthodes fondées sur les erreurs de prévision. Sa fiabilité est jugée comme pour les autres résultats, par rapport à une référence simple sur des données passées. Ce n’est pas un signal de trading.']],

    de: [
    ['Ein prognostizierter Preis', 'Die Kernzahl: wo die Engine den Asset-Preis am Zieldatum erwartet. Eine einzige, gewichtete Antwort aus den kompatibel ausgeführten Modellen, nicht die lauteste.'],
    ['Ein Prognoseintervall auf dem gewählten Niveau', 'Preisgrenzen aus historischen Renditen des Assets über denselben Horizont, gegebenenfalls mit Volatilitätsanpassung. Das Nominalniveau ist ein Konstruktionsziel, keine Garantie. Abdeckung und Zuverlässigkeit werden anhand der verfügbaren Evidenz getrennt beurteilt. Extreme Bewegungen können die Grenzen auf jedem Niveau überschreiten, auch bei 99 %.'],
    ['Schwellenwahrscheinlichkeit am Zieldatum', 'Legen Sie einen Zielpreis und eine Richtung fest (≥ oder ≤). Wenn die Kalibrierungsstichprobe die erforderlichen Prüfungen besteht, veröffentlicht die Engine die Wahrscheinlichkeit, dass der Schlusskurs am Zieldatum diese Bedingung erfüllt — eine Schlusskurswahrscheinlichkeit, kein vorheriges Berühren des Ziels. Andernfalls wird sie als nicht schätzbar ausgewiesen.'],
    ['Schließen-Wahrscheinlichkeit in der Spanne', 'Definieren Sie eine Unter- und Obergrenze. Wenn die Kalibrierungsstichprobe die erforderlichen Prüfungen besteht, veröffentlicht die Engine die Wahrscheinlichkeit, dass der Schlusskurs am Zieldatum innerhalb Ihrer Spanne liegt. Andernfalls wird sie als nicht schätzbar ausgewiesen.'],
    ['Bis zu acht Modelle parallel', 'Eine Mischung aus klassischen statistischen Modellen, Gradient Boosting und Deep Learning, ausgeführt, wenn mit Horizont und Historie kompatibel. Kein einzelner Ansatz dominiert — die Kombination ist das Produkt.'],
    ['Auf dem Asset verdiente Gewichte', 'Das Gewicht jedes Modells ergibt sich aus seiner tatsächlichen Performance auf der Vergangenheit des Assets. Aktuelle Performance und langfristige Erfolgsbilanz werden gemischt.'],
    ['Ihre Daten, Ihre Quelle, Ihre Kontrolle', 'In der über den Microsoft Store vertriebenen Desktopversion werden Marktdateien, quantitative Berechnungen und Berichte lokal auf dem Gerät des Kunden verarbeitet. Die Preise stammen ausschließlich aus den CSV- und Excel-Dateien, die Sie laden: kein Datenfeed von Drittanbietern.'],
    ['Reproduzierbar durch Konstruktion', 'Bei gleichem Datensatz, gleichen Parametern und gleicher Engine-Version liefert Previsio dieselben quantitativen Ausgaben — eine Voraussetzung für später verteidigbare Research.'],
    ['Direktionale Wahrscheinlichkeit', 'Auf Anfrage wird die Wahrscheinlichkeit geschätzt, dass der Schlusskurs am Zieldatum den letzten beobachteten Schlusskurs übersteigt. Der veröffentlichte Wert ist die historische Häufigkeit, mit der das Asset über Zeiträume gleicher Länge gestiegen ist, bei kurzer Historie in Richtung 50 % gezogen; vorab registrierte Studien fanden ihn genauer und besser kalibriert als logistische Regression und fehlerbasierte Methoden. Die Zuverlässigkeit wird wie bei den übrigen Ergebnissen beurteilt, gegenüber einer einfachen Referenz auf vergangenen Daten. Kein Handelssignal.']]

  };
  const fl = feats[lang] || feats.en;
  const icons = ['◈', '⌬', '⊕', '⬡', '↻', '⌗', '◐', '⌭', '⇅'];
  const items = fl.map((f, i) => ({ tag: String(i + 1).padStart(2, '0'), icon: icons[i], title: f[0], body: f[1] }));
  return (
    <section id="features">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{t('features_eyebrow')}</span>
          <h2 className="display" style={{ fontSize: 'clamp(30px, 4vw, 48px)' }}>
            {t('features_h2')}
          </h2>
        </Reveal>
        <div className="features-grid">
          {items.map((it, i) =>
          <Reveal key={it.tag} delay={i % 3 + 1} className="card feature">
              <div className="feature-tag">{it.tag}</div>
              <div className="feature-icon"><span style={{ fontSize: 18 }}>{it.icon}</span></div>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

/* ============================================================
   YOUR DATA — BYOD section (accuracy + privacy + provider agnostic)
   ============================================================ */
function DataPrivacy() {
  const { lang, t } = useLanguage();
  const cards = [
  {
    icon: '◈',
    title: t('data_card1_title'),
    body: t('data_card1_body'),
    accent: 'var(--gold-primary)'
  },
  {
    icon: '⌖',
    title: t('data_card2_title'),
    body: t('data_card2_body'),
    accent: 'var(--gain)'
  },
  {
    icon: '⎈',
    title: t('data_card3_title'),
    body: t('data_card3_body'),
    accent: 'var(--neutral)'
  }];


  const dataProviderStyles = {
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap',
    marginTop: 32,
    justifyContent: 'center'
  };

  const providerTagStyle = {
    fontFamily: 'var(--font-mono)',
    fontSize: 13,
    letterSpacing: '0.14em',
    color: 'var(--text-muted)',
    padding: '8px 18px',
    border: '1px solid var(--border-subtle)',
    borderRadius: 6,
    background: 'rgba(255,255,255,0.02)',
    transition: 'all 0.25s ease'
  };

  return (
    <section id="your-data">
      <div className="container">
        <Reveal className="section-head" style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
          <span className="eyebrow no-rule" style={{ justifyContent: 'center' }}>{t('data_eyebrow')}</span>
          <h2 className="display" style={{ fontSize: 'clamp(30px, 4.2vw, 52px)', marginTop: 14 }}>
            {t('data_h2a')} <em>{t('data_h2b')}</em>
          </h2>
          <p className="lede" style={{ margin: '18px auto 0', maxWidth: '62ch', textAlign: 'center' }}>
            {t('data_lede')}
          </p>
        </Reveal>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 20,
          marginTop: 56
        }}>
          {cards.map((c, i) =>
          <Reveal key={c.title} delay={i + 1} className="card" style={{ padding: 28, position: 'relative', overflow: 'hidden' }}>
              <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 2,
              background: `linear-gradient(90deg, transparent, ${c.accent}, transparent)`,
              opacity: 0.6
            }}></div>
              <div style={{
              width: 44,
              height: 44,
              border: `1px solid ${c.accent}44`,
              borderRadius: 10,
              display: 'grid',
              placeItems: 'center',
              marginBottom: 20,
              color: c.accent,
              background: `${c.accent}0a`,
              fontSize: 20
            }}>
                <span>{c.icon}</span>
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 10px', letterSpacing: '0.01em' }}>{c.title}</h3>
              <p style={{ fontSize: 13.5, color: 'var(--text-muted)', margin: 0, lineHeight: 1.65 }}>{c.body}</p>
            </Reveal>
          )}
        </div>

        <style>{`
          @media (max-width: 980px) {
            #your-data .card { min-width: 0; }
          }
          @media (max-width: 740px) {
            #your-data > .container > div:nth-child(2) {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>

        <Reveal delay="2">
          <div style={dataProviderStyles}>
            {['BLOOMBERG', 'REFINITIV', 'FACTSET', 'CSV / EXCEL', 'INTERNAL DATABASE EXPORTS'].map((p) =>
            <span key={p} style={providerTagStyle}>{p}</span>
            )}
          </div>
        </Reveal>

        <Reveal delay="3">
          <div style={{
            marginTop: 36,
            padding: '20px 28px',
            border: '1px dashed var(--border-gold)',
            borderRadius: 8,
            background: 'rgba(212,175,55,0.03)',
            display: 'grid',
            gridTemplateColumns: '44px 1fr',
            gap: 16,
            alignItems: 'center',
            maxWidth: 680,
            margin: '36px auto 0'
          }}>
            <div style={{
              width: 44,
              height: 44,
              border: '1px solid var(--border-gold)',
              borderRadius: 10,
              display: 'grid',
              placeItems: 'center',
              color: 'var(--gold-primary)',
              fontSize: 22,
              background: 'rgba(212,175,55,0.06)'
            }}>◐</div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--gold-primary)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 4 }}>
                {{ en: 'HOW IT WORKS', it: 'COME FUNZIONA', fr: 'COMMENT ÇA MARCHE', de: 'SO FUNKTIONIERT ES' }[lang]}
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0, lineHeight: 1.6 }}>
                {{
                  en: 'Download data from your provider → save as Excel/CSV → Previsio reads it locally → the engine runs, the results are yours. Original files are never modified or transmitted.',
                  it: 'Scaricate i dati dal vostro provider → salvate come Excel/CSV → Previsio li legge localmente → il motore elabora, i risultati rimangono vostri. I file originali non vengono mai modificati né trasmessi.',
                  fr: 'Téléchargez les données depuis votre fournisseur → sauvegardez-les en Excel/CSV → Previsio les lit localement → le moteur tourne, les résultats sont à vous. Les fichiers originaux ne sont jamais modifiés ni transmis.',
                  de: 'Laden Sie die Daten von Ihrem Anbieter herunter → speichern Sie sie als Excel/CSV → Previsio liest sie lokal → die Engine läuft, die Ergebnisse gehören Ihnen. Die Originaldateien werden nie verändert oder übertragen.'
                }[lang]}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>);

}

/* ============================================================
   ANALYTICS deep-dive — large chart with tabs
   ============================================================ */
function BigChart({ mode }) {
  const { lang } = useLanguage();
  const W = 720,H = 360,P = 28;
  const N = 140,F = 56;
  const total = N + F;

  // historic
  const hist = [];
  let v = 180;
  for (let i = 0; i < N; i++) {
    v += Math.sin(i * 0.21) * 1.4 + Math.sin(i * 0.07) * 0.8 + (Math.random() - 0.5) * 0.5;
    hist.push(v);
  }
  // make deterministic on remount: replace random with seeded noise
  const seeded = [];
  let v2 = 180;
  for (let i = 0; i < N; i++) {
    v2 += Math.sin(i * 0.21) * 1.4 + Math.sin(i * 0.07) * 0.8 + Math.sin(i * 1.3) * 0.5;
    seeded.push(v2);
  }
  const last = seeded[seeded.length - 1];
  const fc = [];
  for (let i = 0; i < F; i++) {
    fc.push(last + (i + 1) * 0.4 + Math.sin(i * 0.3) * 1.5);
  }
  const all = [...seeded, ...fc];
  const min = Math.min(...all) - 4;
  const max = Math.max(...all) + 10;
  const x = (i) => P + i / (total - 1) * (W - 2 * P);
  const y = (val) => H - P - (val - min) / (max - min) * (H - 2 * P);

  // PI bands at multiple confidence levels
  const bands = (mult) => {
    const up = fc.map((p, i) => {
      const grow = Math.sqrt((i + 1) / F);
      return { x: x(N + i), y: y(p + mult * 3.4 * grow) };
    });
    const dn = fc.map((p, i) => {
      const grow = Math.sqrt((i + 1) / F);
      return { x: x(N + i), y: y(p - mult * 3.0 * grow) };
    });
    const pth =
    `M ${x(N - 1)} ${y(last)} ` +
    up.map((q) => `L ${q.x} ${q.y}`).join(' ') +
    ` L ${dn[dn.length - 1].x} ${dn[dn.length - 1].y} ` +
    dn.slice().reverse().map((q) => `L ${q.x} ${q.y}`).join(' ') +
    ' Z';
    return pth;
  };

  const histPath = seeded.map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(p)}`).join(' ');
  const fcPath =
  `M ${x(N - 1)} ${y(last)} ` +
  fc.map((p, i) => `L ${x(N + i)} ${y(p)}`).join(' ');

  // ensemble member dispersion
  const dispersion = [0.9, -0.7, 1.4, -1.2, 0.4].map((bias, idx) =>
  fc.map((p, i) => {
    const grow = Math.sqrt((i + 1) / F);
    return { x: x(N + i), y: y(p + bias * grow * 2.4 + Math.sin(i * 0.5 + idx) * 0.6) };
  })
  );

  // gridlines
  const grid = [];
  for (let i = 1; i < 6; i++) {
    const gy = P + i / 6 * (H - 2 * P);
    grid.push(<line key={`g${i}`} className="gridline" x1={P} x2={W - P} y1={gy} y2={gy} />);
  }
  for (let i = 1; i < 8; i++) {
    const gx = P + i / 8 * (W - 2 * P);
    grid.push(<line key={`gx${i}`} className="gridline" x1={gx} x2={gx} y1={P} y2={H - P} />);
  }

  const cutX = x(N - 1);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      {grid}
      {/* 95% band */}
      {(mode === 'pi' || mode === 'all') && <path d={bands(1.6)} className="pi-band" style={{ opacity: 0.55 }} />}
      {/* dispersion */}
      {(mode === 'dispersion' || mode === 'all') && dispersion.map((line, i) =>
      <polyline
        key={i}
        fill="none" stroke="rgba(126,184,218,0.5)" strokeWidth="1"
        points={line.map((q) => `${q.x},${q.y}`).join(' ')} />

      )}
      {/* cutoff */}
      <line x1={cutX} x2={cutX} y1={P} y2={H - P} stroke="rgba(212,175,55,0.4)" strokeDasharray="4 4" />
      <text x={cutX + 6} y={P + 12} style={{ fill: 'var(--gold-primary)', fontFamily: 'var(--font-mono)', fontSize: 13, letterSpacing: '0.12em' }}>
        {{ en: 'FORECAST CUTOFF', it: 'CUTOFF PREVISIONE', fr: 'COUPURE PRÉVISION', de: 'PROGNOSE-CUTOFF' }[lang]}
      </text>
      {/* historic */}
      <path d={histPath} className="price-line" />
      {/* ensemble forecast */}
      <path d={fcPath} className="forecast-line" />

      {/* axis values */}
      {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
        const yy = P + t * (H - 2 * P);
        const val = (max - t * (max - min)).toFixed(0);
        return <text key={`y${i}`} x={4} y={yy + 4} className="axis-text">${val}</text>;
      })}
      <text x={x(0)} y={H - 8} className="axis-text">2024</text>
      <text x={x(N / 2)} y={H - 8} className="axis-text">2025</text>
      <text x={x(N - 1)} y={H - 8} className="axis-text">{{ en: 'TODAY', it: 'OGGI', fr: "AUJOURD'HUI", de: 'HEUTE' }[lang]}</text>
      <text x={x(total - 1) - 30} y={H - 8} className="axis-text">2026</text>
    </svg>);

}

function AnalyticsSection() {
  const { lang, t } = useLanguage();
  const [mode, setMode] = useState('all');
  const tabs = [
  { id: 'all', label: { en: 'ALL', it: 'TUTTI', fr: 'TOUS', de: 'ALLE' }[lang] },
  { id: 'pi', label: { en: 'INTERVALS', it: 'INTERVALLI', fr: 'INTERVALLES', de: 'INTERVALLE' }[lang] },
  { id: 'dispersion', label: { en: 'DISPERSION', it: 'DISPERSIONE', fr: 'DISPERSION', de: 'DISPERSION' }[lang] }];

  return (
    <section id="analytics">
      <div className="container">
        <div className="analytics-grid">
          <Reveal variant="left">
            <span className="eyebrow">{t('analytics_eyebrow')}</span>
            <h2 className="display" style={{ fontSize: 'clamp(28px, 3.4vw, 44px)', marginTop: 18 }}>
              {t('analytics_h2')}
            </h2>
            <p className="lede" style={{ marginTop: 18 }}>
              {t('analytics_lede')}
            </p>
            <div className="ana-points">
              {({
                en: [['The central forecast', 'The headline price the engine commits to for your target date. A single weighted answer from the models run, with the better performers carrying more weight.'], ['The range, calibrated', 'Price bounds estimated from historical same-horizon asset returns, with volatility adjustment where applicable. The nominal level is a construction target, not a guarantee. Coverage and reliability are assessed separately, subject to available evidence. Extreme moves can exceed the bounds at any level, including 99%.'], ['Probability outputs, when estimable', 'When requested, the engine estimates the probability that the closing price on the target date meets a threshold you set (≥ or ≤), and the probability that it falls within a price range you define — closing, not touch-anytime, probabilities. Each result is published whenever its calibration sample allows an estimate; otherwise it is explicitly reported as not estimable. Optional independent validation rates its reliability.'], ['Directional probability', 'On request, estimate the probability that the closing price on the target date exceeds the last observed close. The published value is the asset’s own historical frequency of rises over periods of the same length, moved towards 50% when the history is short; pre-registered studies found it more accurate and better calibrated than logistic regression and forecast-error methods. Its reliability is judged like the other results, against a simple reference on past data. Not a trading signal.']],
                it: [['La previsione centrale', 'Il prezzo principale che il motore calcola per la data obiettivo. Un\'unica risposta pesata dai modelli eseguiti, con i più accurati che contano di più.'], ['Il range, calibrato', 'Limiti di prezzo stimati dai rendimenti storici dell’asset sullo stesso orizzonte, con adeguamento alla volatilità ove applicabile. Il livello nominale è un obiettivo di costruzione, non una garanzia. Copertura e affidabilità sono valutate separatamente, nei limiti dell’evidenza disponibile. Movimenti estremi possono superare i limiti a qualsiasi livello, incluso il 99%.'], ['Output probabilistici, quando stimabili', 'Quando richiesto, il motore stima la probabilità che il prezzo di chiusura alla data obiettivo soddisfi una soglia da voi impostata (≥ oppure ≤) e la probabilità che sia compreso nel range di prezzo definito — probabilità di chiusura, non di tocco. Ogni risultato viene pubblicato quando il relativo campione di calibrazione consente una stima; in caso contrario è indicato esplicitamente come non stimabile. La validazione indipendente opzionale ne valuta l\'affidabilità.'], ['Probabilità direzionale', 'Su richiesta, stima la probabilità che il prezzo di chiusura alla data obiettivo superi l’ultima chiusura osservata. Il valore pubblicato è la frequenza storica con cui l’asset è salito su periodi della stessa durata, avvicinata al 50% quando la storia è breve: in studi pre-registrati è risultata più accurata e meglio calibrata della regressione logistica e dei metodi basati sugli errori previsionali. L’affidabilità è giudicata come per gli altri risultati, rispetto a un riferimento semplice su dati passati. Non è un segnale operativo.']],
                fr: [['La prévision centrale', 'Le prix principal que le moteur calcule pour votre date cible. Une seule réponse pondérée des modèles exécutés, les plus performants ayant plus de poids.'], ['La fourchette, calibrée', 'Bornes de prix estimées à partir des rendements historiques de l’actif sur le même horizon, avec ajustement de volatilité le cas échéant. Le niveau nominal est un objectif de construction, pas une garantie. Couverture et fiabilité sont évaluées séparément selon les données disponibles. Des mouvements extrêmes peuvent dépasser les bornes à tout niveau, y compris 99 %.'], ['Sorties probabilistes, lorsqu’elles sont estimables', 'Lorsqu’elles sont demandées, le moteur estime la probabilité que le prix de clôture à la date cible respecte un seuil défini (≥ ou ≤) et la probabilité qu’il se situe dans une fourchette de prix définie — probabilités de clôture, et non de simple contact. Chaque résultat est publié dès que son échantillon de calibration permet une estimation ; sinon, il est explicitement indiqué comme non estimable. La validation indépendante facultative évalue sa fiabilité.'], ['Probabilité directionnelle', 'Sur demande, estime la probabilité que le cours de clôture à la date cible dépasse la dernière clôture observée. La valeur publiée est la fréquence historique des hausses de l’actif sur des périodes de même durée, rapprochée de 50 % lorsque l’historique est court ; des études pré-enregistrées l’ont trouvée plus précise et mieux calibrée que la régression logistique et les méthodes fondées sur les erreurs de prévision. Sa fiabilité est jugée comme pour les autres résultats, par rapport à une référence simple sur des données passées. Ce n’est pas un signal de trading.']],
                de: [['Die zentrale Prognose', 'Der Kernpreis, den die Engine für Ihr Zieldatum berechnet. Eine einzige gewichtete Antwort der ausgeführten Modelle, wobei die genaueren mehr Gewicht tragen.'], ['Die Spanne, kalibriert', 'Preisgrenzen aus historischen Renditen des Assets über denselben Horizont, gegebenenfalls mit Volatilitätsanpassung. Das Nominalniveau ist ein Konstruktionsziel, keine Garantie. Abdeckung und Zuverlässigkeit werden anhand der verfügbaren Evidenz getrennt beurteilt. Extreme Bewegungen können die Grenzen auf jedem Niveau überschreiten, auch bei 99 %.'], ['Wahrscheinlichkeitsausgaben, sofern schätzbar', 'Auf Anforderung schätzt die Engine die Wahrscheinlichkeit, dass der Schlusskurs am Zieldatum eine festgelegte Schwelle erfüllt (≥ oder ≤), sowie die Wahrscheinlichkeit, dass er innerhalb einer definierten Preisspanne liegt — Schlusskurswahrscheinlichkeiten, keine bloßen Berührungswahrscheinlichkeiten. Jedes Ergebnis wird veröffentlicht, sobald die zugehörige Kalibrierungsstichprobe eine Schätzung erlaubt; andernfalls wird es ausdrücklich als nicht schätzbar ausgewiesen. Die optionale unabhängige Validierung bewertet seine Zuverlässigkeit.'], ['Direktionale Wahrscheinlichkeit', 'Auf Anfrage wird die Wahrscheinlichkeit geschätzt, dass der Schlusskurs am Zieldatum den letzten beobachteten Schlusskurs übersteigt. Der veröffentlichte Wert ist die historische Häufigkeit, mit der das Asset über Zeiträume gleicher Länge gestiegen ist, bei kurzer Historie in Richtung 50 % gezogen; vorab registrierte Studien fanden ihn genauer und besser kalibriert als logistische Regression und fehlerbasierte Methoden. Die Zuverlässigkeit wird wie bei den übrigen Ergebnissen beurteilt, gegenüber einer einfachen Referenz auf vergangenen Daten. Kein Handelssignal.']]
              }[lang] || [['The central forecast', 'The headline price the engine commits to for your target date. A single weighted answer from the models run, with the better performers carrying more weight.'], ['The range, calibrated', 'Price bounds estimated from historical same-horizon asset returns, with volatility adjustment where applicable. The nominal level is a construction target, not a guarantee. Coverage and reliability are assessed separately, subject to available evidence. Extreme moves can exceed the bounds at any level, including 99%.'], ['Probability outputs, when estimable', 'When requested, the engine estimates the probability that the closing price on the target date meets a threshold you set (≥ or ≤), and the probability that it falls within a price range you define — closing, not touch-anytime, probabilities. Each result is published whenever its calibration sample allows an estimate; otherwise it is explicitly reported as not estimable. Optional independent validation rates its reliability.'], ['Directional probability', 'On request, estimate the probability that the closing price on the target date exceeds the last observed close. The published value is the asset’s own historical frequency of rises over periods of the same length, moved towards 50% when the history is short; pre-registered studies found it more accurate and better calibrated than logistic regression and forecast-error methods. Its reliability is judged like the other results, against a simple reference on past data. Not a trading signal.']]).map((p, i) =>
              <div className="ana-point" key={i}>
                  <div className="dot" />
                  <div>
                    <h4>{p[0]}</h4>
                    <p>{p[1]}</p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay="2" variant="right">
            <div className="panel big-chart">
              <div className="big-chart-head">
                <div>
                  <div className="fp-title">Forecast · AAPL · {{ en: '12 months', it: '12 mesi', fr: '12 mois', de: '12 Monate' }[lang]}</div>
                  <div className="fp-sub">Range 80% · {{ en: '56-day target', it: 'target 56 giorni', fr: 'cible 56 jours', de: '56-Tage-Ziel' }[lang]}</div>
                </div>
                <div className="big-chart-tab">
                  {tabs.map((t) =>
                  <button
                    key={t.id}
                    className={mode === t.id ? 'on' : ''}
                    onClick={() => setMode(t.id)}>
                    
                      {t.label}
                    </button>
                  )}
                </div>
              </div>
              <BigChart mode={mode} />
              <div className="legend">
                <span className="legend-item"><span className="legend-swatch" style={{ background: 'rgba(234,234,234,0.85)' }} /> {{ en: 'Realised', it: 'Realizzato', fr: 'Réalisé', de: 'Realisiert' }[lang]}</span>
                <span className="legend-item"><span className="legend-swatch" style={{ background: 'var(--gold-primary)' }} /> {{ en: 'Forecast', it: 'Previsione', fr: 'Prévision', de: 'Prognose' }[lang]}</span>
                <span className="legend-item"><span className="legend-swatch" style={{ background: 'rgba(212,175,55,0.3)', height: 8 }} /> {{ en: '80% range', it: 'Range 80%', fr: 'Fourchette 80%', de: '80% Spanne' }[lang]}</span>
                <span className="legend-item"><span className="legend-swatch" style={{ background: 'rgba(126,184,218,0.55)' }} /> {{ en: 'Individual models', it: 'Modelli individuali', fr: 'Modèles individuels', de: 'Einzelmodelle' }[lang]}</span>
              </div>

              <div style={{
                marginTop: 14,
                paddingTop: 14,
                borderTop: '1px dashed var(--border-gold)',
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                color: 'var(--text-faint)',
                letterSpacing: '0.08em',
                lineHeight: 1.5,
                textAlign: 'center'
              }}>
                ⚠ {t('ui_disclaimer')}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>);

}

/* ============================================================
   METHODOLOGY — surfaced from the technical documentation
   ============================================================ */
function Methodology() {
  const { lang, t } = useLanguage();
  const blocksByLang = {
    en: [
    ['§ 01', 'It combines models, it doesn\'t pick one', 'Up to eight compatible models run on the same asset and are combined into a single forecast.', 'No single model is best on every asset or every horizon. The system selects and runs the models compatible with the horizon, frequency and amount of history available, leaning on the ones that have been right on the asset you\'re forecasting.'],
    ['§ 02', 'Each model is weighted by what works', 'Every model is scored on the asset\'s own past before it counts.', 'Each model is tested on history it has to forecast blind. The ones that were accurate get more say in the final number; the ones that missed get less.'],
    ['§ 03', 'The range is measured, not assumed', 'When estimable, the range comes from how far this asset actually moved over the same horizon in the past.', 'Instead of assuming a textbook bell curve, the engine takes the asset’s own past moves over periods of the same length and, where applicable, adjusts them to its current volatility, so the band widens in turbulent markets and narrows in calm ones. If the history is not sufficient, the interval is reported as not estimable.'],
    ['§ 04', 'The full maths is written down', 'Technical document · every equation, threshold and default behind the engine.', 'The homepage stays formula-free on purpose. The complete methodology — every model, weighting rule, range policy and safeguard — is in the downloadable document. Read it before you sign.'],
    ['§ 05', 'Direction uses the asset’s own frequency of rises', 'Probability that the target-date close ends above the last close in the dataset.', 'On request, the engine estimates the probability that the closing price on the target date ends above the last close in the dataset — a fixed reference, unlike the user-defined target used for threshold probabilities. The value is the share of past periods of the same length in which the asset rose, counted on overlapping windows of its own closes and moved towards 50% when few independent periods exist. Pre-registered out-of-sample studies on thousands of series found this simple estimate more accurate and better calibrated than logistic regression, forecast-error distributions and dozens of other signals. Threshold and range probabilities are anchored to it at the reference price, so all probabilities stay mutually consistent. With too little history it is reported as not estimable; its reliability is judged like the other results, against a simple reference on past data.']],

    it: [
    ['§ 01', 'Combina i modelli, non ne sceglie uno', 'Fino a otto modelli compatibili vengono eseguiti sullo stesso asset e combinati in un’unica previsione.', 'Nessun singolo modello è il migliore su ogni asset o ogni orizzonte. Il sistema seleziona ed esegue i modelli compatibili con l’orizzonte, la frequenza e la quantità di storico disponibile, dando più peso a quelli che sono stati accurati sull\'asset in esame.'],
    ['§ 02', 'Ogni modello è pesato in base ai risultati', 'Ogni modello è valutato sullo storico dell\'asset prima di contare.', 'Ogni modello viene valutato su periodi storici che non ha mai visto durante la calibrazione. I modelli più accurati ottengono maggiore peso nel risultato finale; quelli meno precisi ne ottengono meno.'],
    ['§ 03', 'Il range è misurato, non ipotizzato', 'Quando stimabile, il range deriva da quanto l’asset si è effettivamente mosso in passato sullo stesso orizzonte.', 'Invece di ipotizzare una curva a campana, il motore usa i movimenti passati dell’asset su periodi della stessa durata e, ove applicabile, li adegua alla volatilità attuale: la banda si allarga nei mercati turbolenti e si restringe in quelli calmi. Se lo storico non è sufficiente, l’intervallo viene indicato come non stimabile.'],
    ['§ 04', 'La matematica completa è documentata', 'Documento tecnico · ogni equazione, soglia e parametro del motore.', 'La homepage è volutamente priva di formule. La metodologia completa — ogni modello, regola di pesatura, politica di range e salvaguardia — è nel documento scaricabile.'],
    ['§ 05', 'La direzione usa la frequenza di rialzo dell’asset', 'Probabilità che la chiusura alla data obiettivo superi l’ultima chiusura del dataset.', 'Su richiesta, il motore stima la probabilità che il prezzo di chiusura alla data obiettivo sia superiore all’ultima chiusura disponibile nel dataset — un riferimento fisso, a differenza del target scelto dall’utente per le probabilità di soglia. Il valore è la quota di periodi passati della stessa durata in cui l’asset è salito, contata su finestre sovrapposte delle sue chiusure e avvicinata al 50% quando i periodi indipendenti sono pochi. Studi pre-registrati e fuori campione su migliaia di serie hanno trovato questa stima semplice più accurata e meglio calibrata della regressione logistica, delle distribuzioni degli errori previsionali e di decine di altri segnali. Le probabilità di soglia e di range sono ancorate a essa al prezzo di riferimento, così tutte le probabilità restano coerenti. Con storia insufficiente viene indicata come non stimabile; l’affidabilità è giudicata come per gli altri risultati, rispetto a un riferimento semplice su dati passati.']],

    fr: [
    ['§ 01', 'Il combine les modèles, il n\'en choisit pas un', 'Jusqu\'à huit modèles compatibles tournent sur le même actif et se combinent en une seule prévision.', 'Aucun modèle n\'est le meilleur sur chaque actif ou chaque horizon. Le système sélectionne et exécute les modèles compatibles avec l\'horizon, la fréquence et la quantité d\'historique disponible, en s\'appuyant sur ceux qui ont été précis sur l\'actif en question.'],
    ['§ 02', 'Chaque modèle est pondéré par ses résultats', 'Chaque modèle est évalué sur le passé de l\'actif avant de compter.', 'Chaque modèle est testé sur un historique qu\'il doit prévoir à l\'aveugle. Les plus précis ont plus de poids dans le résultat final ; les moins précis en ont moins.'],
    ['§ 03', 'La fourchette est mesurée, pas supposée', 'Lorsqu’elle est estimable, la fourchette provient des mouvements réels de l’actif sur le même horizon dans le passé.', 'Au lieu de supposer une courbe en cloche, le moteur utilise les mouvements passés de l’actif sur des périodes de même durée et, le cas échéant, les ajuste à sa volatilité actuelle : la bande s’élargit dans les marchés agités et se resserre dans les marchés calmes. Si l’historique n’est pas suffisant, l’intervalle est indiqué comme non estimable.'],
    ['§ 04', 'Les maths complètes sont documentées', 'Document technique · chaque équation, seuil et paramètre du moteur.', 'La page d\'accueil est volontairement sans formules. La méthodologie complète — chaque modèle, règle de pondération, politique de fourchette et garde-fou — est dans le document téléchargeable. Lisez-le avant de signer.'],
    ['§ 05', 'La direction utilise la fréquence de hausse de l’actif', 'Probabilité que la clôture à la date cible dépasse la dernière clôture du jeu de données.', 'Sur demande, le moteur estime la probabilité que le prix de clôture à la date cible dépasse la dernière clôture disponible dans le jeu de données — une référence fixe, contrairement à la cible définie par l\'utilisateur pour les probabilités de seuil. La valeur est la part des périodes passées de même durée où l’actif a monté, comptée sur des fenêtres chevauchantes de ses propres clôtures et rapprochée de 50 % lorsque les périodes indépendantes sont peu nombreuses. Des études pré-enregistrées hors échantillon sur des milliers de séries ont trouvé cette estimation simple plus précise et mieux calibrée que la régression logistique, les distributions d’erreurs de prévision et des dizaines d’autres signaux. Les probabilités de seuil et de fourchette y sont ancrées au prix de référence, de sorte que toutes les probabilités restent cohérentes. Avec un historique insuffisant, elle est indiquée comme non estimable ; sa fiabilité est jugée comme pour les autres résultats, par rapport à une référence simple sur des données passées.']],

    de: [
    ['§ 01', 'Es kombiniert Modelle, es wählt keines aus', 'Bis zu acht kompatible Modelle laufen auf demselben Asset und werden zu einer einzigen Prognose kombiniert.', 'Kein einzelnes Modell ist auf jedem Asset oder jedem Horizont das Beste. Das System wählt die mit Horizont, Frequenz und verfügbarer Historie kompatiblen Modelle aus und führt sie aus, wobei es sich auf die stützt, die beim jeweiligen Asset richtig lagen.'],
    ['§ 02', 'Jedes Modell wird nach Ergebnissen gewichtet', 'Jedes Modell wird an der Vergangenheit des Assets bewertet, bevor es zählt.', 'Jedes Modell wird auf einer Historie getestet, die es blind prognostizieren muss. Die genauen haben mehr Einfluss auf das Endergebnis; die ungenauen weniger.'],
    ['§ 03', 'Die Spanne wird gemessen, nicht angenommen', 'Sofern schätzbar, ergibt sich die Spanne daraus, wie stark sich dieses Asset in der Vergangenheit über denselben Horizont tatsächlich bewegt hat.', 'Statt eine Lehrbuch-Glockenkurve anzunehmen, verwendet die Engine die vergangenen Bewegungen des Assets über gleich lange Zeiträume und passt sie gegebenenfalls an die aktuelle Volatilität an: In unruhigen Märkten wird das Band breiter, in ruhigen schmaler. Reicht die Historie nicht aus, wird das Intervall als nicht schätzbar ausgewiesen.'],
    ['§ 04', 'Die vollständige Mathematik ist dokumentiert', 'Technisches Dokument · jede Gleichung, jeder Schwellenwert und jeder Standard hinter der Engine.', 'Die Homepage ist bewusst formelfrei. Die vollständige Methodologie — jedes Modell, jede Gewichtungsregel, jede Spannenpolitik und jede Schutzmaßnahme — befindet sich im herunterladbaren Dokument. Lesen Sie es vor der Unterzeichnung.'],
    ['§ 05', 'Die Richtung nutzt die Anstiegshäufigkeit des Assets', 'Wahrscheinlichkeit, dass der Schlusskurs am Zieldatum über dem letzten Schlusskurs im Datensatz liegt.', 'Auf Anfrage schätzt die Engine die Wahrscheinlichkeit, dass der Schlusskurs am Zieldatum über dem letzten verfügbaren Schlusskurs im Datensatz liegt — ein fester Referenzwert, anders als das vom Nutzer gewählte Ziel der Schwellenwahrscheinlichkeiten. Der Wert ist der Anteil vergangener Zeiträume gleicher Länge, in denen das Asset gestiegen ist, gezählt auf überlappenden Fenstern seiner eigenen Schlusskurse und in Richtung 50 % gezogen, wenn es wenige unabhängige Zeiträume gibt. Vorab registrierte Out-of-Sample-Studien über Tausende von Reihen fanden diese einfache Schätzung genauer und besser kalibriert als logistische Regression, Prognosefehlerverteilungen und Dutzende weiterer Signale. Schwellen- und Spannenwahrscheinlichkeiten sind am Referenzpreis daran verankert, sodass alle Wahrscheinlichkeiten konsistent bleiben. Bei zu kurzer Historie wird sie als nicht schätzbar ausgewiesen; ihre Zuverlässigkeit wird wie bei den übrigen Ergebnissen beurteilt, gegenüber einer einfachen Referenz auf vergangenen Daten.']]

  };
  const bl = blocksByLang[lang] || blocksByLang.en;
  const blocks = bl.map((b) => ({ tag: b[0], title: b[1], math: b[2], body: b[3] }));

  return (
    <section id="methodology" style={{ borderTop: 'none', paddingTop: 0 }}>
      <div className="container">
        <Reveal style={{ maxWidth: 720, margin: '0 0 36px' }}>
          <span className="eyebrow">{t('methodology_eyebrow')}</span>
          <p className="lede" style={{ marginTop: 10 }}>
            {t('methodology_lede')}
          </p>
        </Reveal>

        <div className="method-grid">
          {blocks.map((b, i) =>
          <Reveal key={b.tag} delay={i % 5 + 1} className="card method-card">
              <div className="method-head">
                <span className="method-tag">{b.tag}</span>
                <h3>{b.title}</h3>
              </div>
              <div className="method-math">{b.math}</div>
              <p className="method-body">{b.body}</p>
            </Reveal>
          )}
        </div>

        <Reveal className="method-download">
          <div className="md-inner">
            <div className="md-icon">◰</div>
            <div className="md-text">
              <div className="md-title">{{ en: 'Previsio · Quantitative methodology', it: 'Previsio · Metodologia quantitativa', fr: 'Previsio · Méthodologie quantitative', de: 'Previsio · Quantitative Methodologie' }[lang]}</div>
              <div className="md-sub">{{ en: 'Technical methodology · models, forecasting, portfolio construction, validation and report governance', it: 'Metodologia tecnica · modelli, previsioni, costruzione di portafoglio, validazione e governo dei report', fr: 'Méthodologie technique · modèles, prévisions, construction de portefeuille, validation et rapports', de: 'Technische Methodik · Modelle, Prognosen, Portfoliokonstruktion, Validierung und Berichte' }[lang]}</div>
            </div>
            <a className="btn btn-gold" href="Request.html#docs">
              {{ en: 'Request documentation', it: 'Richiedi documentazione', fr: 'Demander la documentation', de: 'Dokumentation anfordern' }[lang]} <span className="arrow">→</span>
            </a>
          </div>
        </Reveal>

      </div>
    </section>);

}

/* ============================================================
   USE CASES
   ============================================================ */
function UseCases() {
  const { lang, t } = useLanguage();
  const casesByLang = {
    en: [
    { role: 'For research desks', title: 'Structured memos for daily review, on a daily cadence', body: 'Run the full engine in the morning, hand the auto-generated DOCX to the PM by 9. Every published weight, interval, probability and input is traceable — and the report ships in the client\'s language.', bullets: ['Auto memo (EN/IT/FR/DE)', 'Reproducible quantitative outputs given the same dataset, parameters and engine version', 'Faster re-runs from the local cache'] },
    { role: 'For tactical positioning', title: 'Backtests you can replay, results you can combine', body: 'Time-travel to any historical cutoff and rerun the full analysis without knowing the outcome. Stack the ensemble against your own discretionary view, with calibrated probabilities for the scenario selected for analysis, when those probabilities pass their publication gates.', bullets: ['Time-travel cutoff replay', 'Target probability, when estimable', 'Analysis depths Fast → Ultra, plus Optimal'] },
    { role: 'For analysts & advisors', title: 'Structured quantitative analysis, without building an internal pipeline', body: 'You define the asset, target date and scenario parameters; Previsio handles model selection, weighting, intervals, diagnostics and automated report generation. The process reduces manual work without turning the output into an investment recommendation.', bullets: ['Up to eight forecasting models', 'Documented probabilities per scenario', 'Auditable report ready for internal review'] },
    { role: 'For multi-asset & crypto desks', title: 'One engine, both regimes', body: 'It automatically switches between daily, weekly and monthly data to match how far ahead you\'re forecasting — handling the 24/7 nature of crypto and the calendar of equities without you touching a setting. Same models, same diagnostics, same memo format across both.', bullets: ['Daily / weekly / monthly auto-switch', 'Equities · BTC · ETH · majors', 'Range calibrated per asset'] }],

    it: [
    { role: 'Per desk di ricerca', title: 'Memo predisposti per la revisione e l\'eventuale discussione in comitato, su base giornaliera', body: 'Eseguite il motore e ottenete il DOCX auto-generato predisposto per la revisione e l\'eventuale discussione in comitato. Ogni peso, intervallo e probabilità pubblicati, insieme agli input, sono tracciabili — e il report viene prodotto nella lingua del cliente.', bullets: ['Memo automatico (EN/IT/FR/DE)', 'Output quantitativi riproducibili a parità di dataset, parametri e versione del motore', 'Riesecuzioni più rapide dalla cache locale'] },
    { role: 'Per analisi di scenario e ricerca tattica', title: 'Backtest replicabili, probabilità documentate, risultati confrontabili', body: 'Confrontate l\'ensemble con la vostra view interna, utilizzando probabilità modellistiche documentate a supporto dell\'analisi di scenario', bullets: ['Replay cutoff time-travel', 'Probabilità sul target, quando stimabile', 'Modalità Veloce → Ultra, più Ottimale'] },
    { role: 'Per analyst e consulenti professionali', title: 'Analisi quantitativa strutturata, senza pipeline interne complesse', body: 'L’utente definisce asset, data obiettivo e parametri di scenario; Previsio gestisce selezione dei modelli, pesatura, intervalli, diagnostica e generazione automatica del report. Il processo riduce il lavoro manuale senza trasformare l’output in una raccomandazione di investimento.', bullets: ['Fino a otto modelli previsionali', 'Probabilità documentate per scenario', 'Report auditabile pronto per revisione interna'] },
    { role: 'Per desk multi-asset e crypto', title: 'Un motore, due regimi', body: 'Passa automaticamente da dati giornalieri a settimanali a mensili in base all\'orizzonte di previsione — gestendo la natura 24/7 delle crypto e il calendario degli equity senza toccare un\'impostazione. Stessi modelli, stessa diagnostica, stesso formato memo per entrambi.', bullets: ['Switch auto giornaliero / settimanale / mensile', 'Azioni · BTC · ETH · majors', 'Range calibrato per asset'] }],

    fr: [
    { role: 'Pour les desks de recherche', title: 'Des mémos prédisposés pour la revue interne et l’éventuelle discussion en comité, au quotidien', body: 'Lancez le moteur le matin, remettez le DOCX auto-généré au PM avant 9h. Chaque poids, intervalle et probabilité publiés, ainsi que chaque entrée, sont traçables — et le rapport est produit dans la langue du client.', bullets: ['Mémo auto (EN/IT/FR/DE)', 'Sorties quantitatives reproductibles à dataset, paramètres et version du moteur identiques', 'Relances plus rapides depuis le cache local'] },
    { role: 'Pour le positionnement tactique', title: 'Des backtests rejouables, des résultats combinables', body: 'Voyagez dans le temps vers n\'importe quel cutoff historique et relancez l\'analyse complète sans connaître l\'issue. Comparez les résultats avec votre propre analyse, avec des probabilités calibrées pour le scénario sélectionné, lorsque celles-ci franchissent leurs seuils de publication.', bullets: ['Replay cutoff time-travel', 'Probabilité cible, lorsqu’elle est estimable', 'Modes Rapide → Ultra, plus Optimal'] },
    { role: 'Pour les analystes et conseillers', title: 'Analyse quantitative structurée, sans construire de pipeline interne', body: 'Vous définissez l\'actif, la date cible et les paramètres du scénario ; Previsio gère la sélection des modèles, la pondération, les intervalles, les diagnostics et la génération automatique du rapport. Le processus réduit le travail manuel sans transformer le résultat en recommandation d\'investissement.', bullets: ['Jusqu\'à huit modèles de prévision', 'Probabilités documentées par scénario', 'Rapport auditable prêt pour revue interne'] },
    { role: 'Pour les desks multi-actifs & crypto', title: 'Un moteur, deux régimes', body: 'Il bascule automatiquement entre données quotidiennes, hebdomadaires et mensuelles selon la portée de prévision — gérant la nature 24/7 des cryptos et le calendrier des actions sans toucher un paramètre. Mêmes modèles, même diagnostic, même format de mémo.', bullets: ['Switch auto quotidien / hebdo / mensuel', 'Actions · BTC · ETH · majors', 'Fourchette calibrée par actif'] }],

    de: [
    { role: 'Für Research-Desks', title: 'Für die interne Prüfung und eine etwaige Komiteediskussion vorbereitete Memos, im Tagesrhythmus', body: 'Führen Sie die Engine morgens aus, übergeben Sie das auto-generierte DOCX bis 9 Uhr an den PM. Jedes veröffentlichte Gewicht, Intervall und jede Wahrscheinlichkeit sowie jeder Input sind nachvollziehbar — und der Bericht wird in der Sprache des Kunden erstellt.', bullets: ['Auto-Memo (EN/IT/FR/DE)', 'Reproduzierbare quantitative Ergebnisse bei gleichem Datensatz, gleichen Parametern und gleicher Engine-Version', 'Schnellere Wiederholungen aus dem lokalen Cache'] },
    { role: 'Für taktische Positionierung', title: 'Wiederholbare Backtests, kombinierbare Ergebnisse', body: 'Reisen Sie zu jedem historischen Cutoff zurück und führen Sie die vollständige Analyse blind erneut aus. Vergleichen Sie das Ensemble mit Ihrer eigenen diskretionären Einschätzung, mit kalibrierten Wahrscheinlichkeiten für das ausgewählte Analyseszenario, sofern diese ihre Veröffentlichungsschwellen bestehen.', bullets: ['Time-Travel Cutoff Replay', 'Zielwahrscheinlichkeit, sofern schätzbar', 'Rechenmodi Schnell → Ultra, plus Optimal'] },
    { role: 'Für Analysten & Berater', title: 'Strukturierte quantitative Analyse, ohne eigene Pipeline aufzubauen', body: 'Sie definieren Asset, Zieldatum und Szenarioparameter; Previsio übernimmt Modellauswahl, Gewichtung, Intervalle, Diagnostik und automatische Berichtserstellung. Der Prozess reduziert manuelle Arbeit, ohne die Ausgabe in eine Anlageempfehlung zu verwandeln.', bullets: ['Bis zu acht Prognosemodelle', 'Dokumentierte Wahrscheinlichkeiten je Szenario', 'Auditierbarer Bericht, bereit für interne Prüfung'] },
    { role: 'Für Multi-Asset- & Krypto-Desks', title: 'Eine Engine, zwei Regimes', body: 'Automatischer Wechsel zwischen täglichen, wöchentlichen und monatlichen Daten je nach Prognosehorizont — die 24/7-Natur von Krypto und den Kalender von Aktien handhaben, ohne eine Einstellung zu ändern. Gleiche Modelle, gleiche Diagnostik, gleiches Memo-Format.', bullets: ['Auto-Switch täglich / wöchentlich / monatlich', 'Aktien · BTC · ETH · Majors', 'Spanne pro Asset kalibriert'] }]

  };
  const cases = casesByLang[lang] || casesByLang.en;
  return (
    <section id="use-cases">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{t('usecases_eyebrow')}</span>
          <h2 className="display" style={{ fontSize: 'clamp(30px, 4vw, 48px)' }}>
            {t('usecases_h2')}
          </h2>
        </Reveal>
        <div className="use-grid">
          {cases.map((c, i) =>
          <Reveal key={c.role} delay={i % 2 + 1} className="card use-card">
              <div className="role">{c.role}</div>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <ul>{c.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

/* ============================================================
   TIME TRAVEL — mode explainer
   ============================================================ */
function TimeTravelSection() {
  const { t } = useLanguage();

  const steps = [
  { num: '01', label: t('tt_step1_label'), body: t('tt_step1_body') },
  { num: '02', label: t('tt_step2_label'), body: t('tt_step2_body') },
  { num: '03', label: t('tt_step3_label'), body: t('tt_step3_body') }];


  // SVG chart dimensions
  const W = 380,H = 186;
  const pad = { l: 28, r: 16, t: 18, b: 32 };
  const cX = Math.round(W * 0.46); // cutoff X

  const hist = [[pad.l, H - pad.b - 52], [pad.l + 28, H - pad.b - 38], [pad.l + 56, H - pad.b - 62], [pad.l + 84, H - pad.b - 48], [pad.l + 112, H - pad.b - 74], [pad.l + 140, H - pad.b - 60], [cX, H - pad.b - 66]];
  const fore = [[cX, H - pad.b - 66], [cX + 36, H - pad.b - 82], [cX + 72, H - pad.b - 94], [cX + 110, H - pad.b - 88], [W - pad.r, H - pad.b - 104]];
  const actl = [[cX, H - pad.b - 66], [cX + 36, H - pad.b - 58], [cX + 72, H - pad.b - 72], [cX + 110, H - pad.b - 68], [W - pad.r, H - pad.b - 84]];
  const bU = [[cX, H - pad.b - 84], [cX + 36, H - pad.b - 102], [cX + 72, H - pad.b - 118], [cX + 110, H - pad.b - 114], [W - pad.r, H - pad.b - 130]];
  const bL = [[cX, H - pad.b - 48], [cX + 36, H - pad.b - 62], [cX + 72, H - pad.b - 70], [cX + 110, H - pad.b - 62], [W - pad.r, H - pad.b - 78]];

  const pts = (arr) => arr.map((p) => p.join(',')).join(' ');
  const bandPts = [...bU, ...[...bL].reverse()].map((p) => p.join(',')).join(' ');

  return (
    <section id="time-travel" style={{ borderTop: 'none' }}>
      <div className="container">
        <div className="tt-grid">

          {/* LEFT — text + steps */}
          <div>
            <Reveal className="section-head" style={{ marginBottom: 40 }}>
              <span className="eyebrow">{t('tt_eyebrow')}</span>
              <h2 className="display" style={{ fontSize: 'clamp(28px, 3.4vw, 44px)', margin: '0 0 16px' }}>
                {t('tt_h2')}
              </h2>
              <p className="lede" style={{ fontSize: 15 }}>{t('tt_lede')}</p>
            </Reveal>

            <div className="stages">
              {steps.map((s, i) =>
              <Reveal key={s.num} delay={String(i + 1)} className="stage">
                  <div className="stage-num">{s.num}</div>
                  <div>
                    <div className="stage-name">{s.label}</div>
                    <div className="stage-desc">{s.body}</div>
                  </div>
                  <div className="stage-tick">✓</div>
                </Reveal>
              )}
            </div>
          </div>

          {/* RIGHT — SVG diagram */}
          <Reveal delay="2" className="panel" style={{ padding: '22px 24px' }}>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--gold-primary)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 3 }}>
                {t('tt_eyebrow')} · Diagram
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-faint)', letterSpacing: '0.1em' }}>
                AAPL · Ref date: Jan 15, 2024 · Horizon +30D
              </div>
            </div>

            <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block', overflow: 'visible' }}>
              {/* faint grid */}
              {[0.3, 0.65].map((f, i) =>
              <line key={i}
              x1={pad.l} y1={pad.t + (H - pad.t - pad.b) * f}
              x2={W - pad.r} y2={pad.t + (H - pad.t - pad.b) * f}
              stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              )}
              {/* forecast zone tint */}
              <rect x={cX} y={pad.t} width={W - pad.r - cX} height={H - pad.t - pad.b}
              fill="rgba(212,175,55,0.03)" />
              {/* confidence band */}
              <polygon points={bandPts} fill="rgba(212,175,55,0.10)" />
              {/* historical price */}
              <polyline points={pts(hist)} fill="none" stroke="rgba(234,234,234,0.7)" strokeWidth="1.5" />
              {/* forecast line */}
              <polyline points={pts(fore)} fill="none" stroke="var(--gold-primary)" strokeWidth="2"
              style={{ filter: 'drop-shadow(0 0 4px rgba(212,175,55,0.5))' }} />
              {/* actual line */}
              <polyline points={pts(actl)} fill="none" stroke="var(--neutral)" strokeWidth="1.5" strokeDasharray="5 3" />
              {/* cutoff dashed rule */}
              <line x1={cX} y1={pad.t} x2={cX} y2={H - pad.b}
              stroke="rgba(212,175,55,0.45)" strokeWidth="1" strokeDasharray="4 3" />
              {/* zone labels */}
              <text x={pad.l + 2} y={pad.t + 9} fontFamily="var(--font-mono)" fontSize="7.5" fill="rgba(255,255,255,0.2)" letterSpacing="0.1em">HISTORICAL</text>
              <text x={cX + 4} y={pad.t + 9} fontFamily="var(--font-mono)" fontSize="7.5" fill="var(--gold-dim)" letterSpacing="0.08em">REF. DATE</text>
              {/* x axis */}
              <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b}
              stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x={pad.l} y={H - pad.b + 13} fontFamily="var(--font-mono)" fontSize="7.5" fill="var(--text-faint)">Jan 1</text>
              <text x={cX - 10} y={H - pad.b + 13} fontFamily="var(--font-mono)" fontSize="7.5" fill="var(--gold-dim)">Jan 15</text>
              <text x={W - pad.r - 22} y={H - pad.b + 13} fontFamily="var(--font-mono)" fontSize="7.5" fill="var(--text-faint)">Feb 14</text>
            </svg>

            {/* legend */}
            <div style={{ display: 'flex', gap: 16, marginTop: 12, flexWrap: 'wrap' }}>
              {[
              { color: 'rgba(234,234,234,0.7)', dash: false, label: 'Historical' },
              { color: 'var(--gold-primary)', dash: false, label: 'Forecast' },
              { color: 'var(--neutral)', dash: true, label: 'Actual' }].
              map((l) =>
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 7, fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  <svg width="18" height="2" style={{ flexShrink: 0, display: 'block' }}>
                    <line x1="0" y1="1" x2="18" y2="1"
                  stroke={l.color} strokeWidth="2"
                  strokeDasharray={l.dash ? '4 2' : undefined} />
                  </svg>
                  {l.label}
                </div>
              )}
            </div>
          </Reveal>

        </div>
      </div>
    </section>);

}

/* ============================================================
   PORTFOLIO MODE — multi-asset risk diagnostics + forecast aggregation
   ============================================================ */
function PortfolioSection() {
  const { t } = useLanguage();

  const feats = [
  { num: '01', lk: 'portfolio_feat1_label', bk: 'portfolio_feat1_body' },
  { num: '02', lk: 'portfolio_feat2_label', bk: 'portfolio_feat2_body' },
  { num: '03', lk: 'portfolio_feat3_label', bk: 'portfolio_feat3_body' },
  { num: '04', lk: 'portfolio_feat4_label', bk: 'portfolio_feat4_body' },
  { num: '05', lk: 'portfolio_feat5_label', bk: 'portfolio_feat5_body' },
  { num: '06', lk: 'portfolio_feat6_label', bk: 'portfolio_feat6_body' }];


  const labels = ['AAPL', 'MSFT', 'GOOGL'];
  const corrMatrix = [
  [1.00, 0.82, 0.74],
  [0.82, 1.00, 0.79],
  [0.74, 0.79, 1.00]];


  function corrBg(v, isDiag) {
    if (isDiag) return 'rgba(212,175,55,0.22)';
    if (v >= 0.80) return 'rgba(212,175,55,0.14)';
    if (v >= 0.65) return 'rgba(212,175,55,0.07)';
    return 'rgba(255,255,255,0.03)';
  }

  const vols = [
  { ticker: 'AAPL', v: 0.261 },
  { ticker: 'MSFT', v: 0.234 },
  { ticker: 'GOOGL', v: 0.283 },
  { ticker: 'Portfolio', v: 0.240, port: true }];

  const maxVol = Math.max(...vols.map((x) => x.v));

  return (
    <section id="portfolio-mode" style={{ borderTop: 'none', paddingTop: 0 }}>
      <div className="container">
        <div className="tt-grid">

          {/* LEFT — text + feature list */}
          <div>
            <Reveal className="section-head" style={{ marginBottom: 40 }}>
              <span className="eyebrow">{t('portfolio_eyebrow')}</span>
              <h2 className="display" style={{ fontSize: 'clamp(28px, 3.4vw, 44px)', margin: '0 0 16px' }}>
                {t('portfolio_h2')}
              </h2>
              <p className="lede" style={{ fontSize: 15 }}>{t('portfolio_lede')}</p>
            </Reveal>

            <div style={{ display: 'grid', gap: 18 }}>
              {feats.map((f, i) =>
              <Reveal key={f.num} delay={String(i + 1)}>
                  <div style={{ display: 'grid', gridTemplateColumns: '28px 1fr', gap: '0 14px', alignItems: 'start' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--gold-dim)', letterSpacing: '0.14em', paddingTop: 2 }}>{f.num}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-main)', marginBottom: 3, letterSpacing: '0.02em' }}>{t(f.lk)}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.65 }}>{t(f.bk)}</div>
                    </div>
                  </div>
                </Reveal>
              )}
            </div>

            <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6, marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
              {t('portfolio_scope_note')}
            </p>
          </div>

          {/* RIGHT — live-looking panel */}
          <Reveal delay="2" className="panel" style={{ padding: '22px 24px' }}>

            {/* Panel header */}
            <div style={{ marginBottom: 16, paddingBottom: 14, borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--gold-primary)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 4 }}>
                {t('portfolio_eyebrow')} · Sample output
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-faint)', letterSpacing: '0.08em' }}>
                AAPL · MSFT · GOOGL &nbsp;·&nbsp; 2Y window &nbsp;·&nbsp; equal-weight &nbsp;·&nbsp; weekly returns
              </div>
            </div>

            {/* KPI strip */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 20 }}>
              {[
              { label: 'Avg correlation', value: '0.78' },
              { label: 'Portfolio vol', value: '24.0%' },
              { label: 'Div. ratio', value: '1.08' }].
              map((kpi) =>
              <div key={kpi.label} style={{ border: '1px solid var(--border-subtle)', borderRadius: 8, padding: '9px 12px', background: 'rgba(0,0,0,0.28)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, color: 'var(--text-muted)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 5 }}>{kpi.label}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 400, color: 'var(--gold-primary)', letterSpacing: '-0.01em' }}>{kpi.value}</div>
                </div>
              )}
            </div>

            {/* Correlation heatmap */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-faint)', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 8 }}>Correlation matrix (Pearson · log returns)</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
                <thead>
                  <tr>
                    <th style={{ width: 52 }}></th>
                    {labels.map((l) =>
                    <th key={l} style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', fontWeight: 500, padding: '0 4px 6px', textAlign: 'center', letterSpacing: '0.08em' }}>{l}</th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {corrMatrix.map((row, ri) =>
                  <tr key={labels[ri]}>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', paddingRight: 6, letterSpacing: '0.06em' }}>{labels[ri]}</td>
                      {row.map((v, ci) =>
                    <td key={ci} style={{ padding: 3, textAlign: 'center' }}>
                          <div style={{
                        background: corrBg(v, ri === ci),
                        borderRadius: 6,
                        padding: '8px 4px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 13,
                        fontWeight: ri === ci ? 600 : 400,
                        color: ri === ci ? 'var(--gold-primary)' : 'var(--text-main)',
                        letterSpacing: '0.02em',
                        border: '1px solid rgba(255,255,255,0.04)'
                      }}>
                            {v.toFixed(2)}
                          </div>
                        </td>
                    )}
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Volatility bars */}
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-faint)', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 10 }}>Annualised volatility</div>
              <div style={{ display: 'grid', gap: 8 }}>
                {vols.map(({ ticker, v, port }) =>
                <div key={ticker} style={{ display: 'grid', gridTemplateColumns: '58px 1fr 42px', gap: 10, alignItems: 'center' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: port ? 'var(--gold-primary)' : 'var(--text-muted)', letterSpacing: '0.06em' }}>{ticker}</div>
                    <div style={{ height: 7, background: 'rgba(255,255,255,0.05)', borderRadius: 4, overflow: 'hidden' }}>
                      <div style={{
                      height: '100%',
                      width: `${v / maxVol * 100}%`,
                      background: port ? 'var(--gold-primary)' : 'rgba(212,175,55,0.38)',
                      borderRadius: 4
                    }}></div>
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: port ? 'var(--gold-primary)' : 'var(--text-main)', textAlign: 'right' }}>{(v * 100).toFixed(1)}%</div>
                  </div>
                )}
              </div>

              {/* Risk contribution mini-table */}
              <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-faint)', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 8 }}>Risk contribution (Euler)</div>
                <div style={{ display: 'grid', gridTemplateColumns: '58px 1fr 1fr', gap: '4px 10px' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, color: 'var(--text-faint)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Asset</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, color: 'var(--text-faint)', letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'right' }}>Abs.</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, color: 'var(--text-faint)', letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'right' }}>% of risk</div>
                  {[
                  { ticker: 'AAPL', abs: '8.0%', pct: '33.4%' },
                  { ticker: 'MSFT', abs: '7.3%', pct: '30.4%' },
                  { ticker: 'GOOGL', abs: '8.7%', pct: '36.2%' }].
                  map((row) =>
                  <React.Fragment key={row.ticker}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-main)', letterSpacing: '0.06em' }}>{row.ticker}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', textAlign: 'right' }}>{row.abs}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--gold-primary)', textAlign: 'right' }}>{row.pct}</div>
                    </React.Fragment>
                  )}
                </div>
              </div>
            </div>

          </Reveal>
        </div>
      </div>
    </section>);

}

/* ============================================================
   DASHBOARD PREVIEW — faithful recreation of the product UI
   ============================================================ */
function DashboardPreview() {
  const { lang, t } = useLanguage();
  const [tab, setTab] = useState('live');
  const [profile, setProfile] = useState('medium');
  const depthOptions = [
  { value: 'fast', label: { en: 'FAST — Quick analysis, fewer trials', it: 'VELOCE — Analisi rapida, pochi trial', fr: 'RAPIDE — Analyse rapide, peu d\'essais', de: 'SCHNELL — Kurze Analyse, wenige Versuche' } },
  { value: 'medium', label: { en: 'STANDARD — Balanced speed and depth (recommended)', it: 'STANDARD — Bilanciamento ottimale (consigliato)', fr: 'STANDARD — Équilibre optimal (recommandé)', de: 'STANDARD — Ausgewogenes Verhältnis (empfohlen)' } },
  { value: 'long', label: { en: 'THOROUGH — Deeper backtesting, more trials', it: 'APPROFONDITA — Maggiore profondità di backtest, più trial', fr: 'APPROFONDI — Backtest plus approfondi, plus d’essais', de: 'GRÜNDLICH — Tieferes Backtesting, mehr Versuche' } },
  { value: 'very_long', label: { en: 'ULTRA — Maximum analytical depth', it: 'ULTRA — Massima profondità analitica', fr: 'ULTRA — Profondeur analytique maximale', de: 'ULTRA — Maximale analytische Tiefe' } },
  { value: 'optimal', label: { en: 'OPTIMAL — Per-model profiles (experimental)', it: 'OTTIMALE — Profili per modello (sperimentale)', fr: 'OPTIMAL — Profils par modèle (expérimental)', de: 'OPTIMAL — Modellabhängige Profile (experimentell)' } }];
  return (
    <section id="dashboard">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{t('dashboard_eyebrow')}</span>
          <h2 className="display" style={{ fontSize: 'clamp(30px, 4vw, 48px)' }}>
            {t('dashboard_h2')}
          </h2>
          <p className="lede">
            {t('dashboard_lede')}
          </p>
        </Reveal>

        <Reveal variant="scale">
          <div className="desk">
            {/* LEFT: config */}
            <div className="panel">
              <div className="desk-panel-head">
                <div>
                  <div className="desk-title">{tab === 'live' ? { en: 'Configuration', it: 'Configurazione', fr: 'Configuration', de: 'Konfiguration' }[lang] : { en: 'Backtest Engine', it: 'Motore di Backtest', fr: 'Moteur de Backtest', de: 'Backtest-Engine' }[lang]}</div>
                  <div className="desk-sub">{tab === 'live' ? { en: 'Selected dataset', it: 'Dataset selezionato', fr: 'Jeu de données sélectionné', de: 'Ausgewählter Datensatz' }[lang] : { en: 'Historical verification (no future data)', it: 'Verifica storica (nessun dato futuro)', fr: 'Vérification historique (pas de données futures)', de: 'Historische Verifizierung (keine zukünftigen Daten)' }[lang]}</div>
                </div>
                
              </div>

              <div className="desk-tabs">
                <button className={tab === 'live' ? 'on' : ''} onClick={() => setTab('live')}>LIVE FORECAST</button>
                <button className={tab === 'sim' ? 'on' : ''} onClick={() => setTab('sim')}>TIME TRAVEL</button>
              </div>

              {tab === 'live' ? (
              /* ── LIVE FORECAST fields ── */
              <>
                  <div className="desk-group-label">{{ en: 'Asset definition', it: 'Definizione asset', fr: 'Définition de l\'actif', de: 'Asset-Definition' }[lang]}</div>
                  <div className="desk-field">
                    <label>Ticker</label>
                    <input className="desk-input focus" defaultValue="AAPL" />
                  </div>
                  <div className="desk-field">
                    <label>{{ en: 'Target date', it: 'Data obiettivo', fr: 'Date cible', de: 'Zieldatum' }[lang]}</label>
                    <input className="desk-input" defaultValue="2026-12-31" />
                  </div>

                  <div className="desk-group-label">{{ en: 'Historical verification', it: 'Verifica storica', fr: 'Vérification historique', de: 'Historische Verifizierung' }[lang]}</div>
                  <div className="desk-field">
                    <label>{{ en: 'Analysis depth', it: 'Profondità di analisi', fr: 'Profondeur d\'analyse', de: 'Analysetiefe' }[lang]}</label>
                    <select className="desk-input" value={profile} onChange={(e) => setProfile(e.target.value)}>
                      {depthOptions.map((o) => <option key={o.value} value={o.value}>{o.label[lang] || o.label.en}</option>)}
                    </select>
                  </div>

                  <div className="desk-group-label">{{ en: 'Calibration', it: 'Calibrazione', fr: 'Calibration', de: 'Kalibrierung' }[lang]}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div className="desk-field" style={{ marginBottom: 0 }}>
                      <label>{{ en: 'Range confidence', it: 'Confidenza range', fr: 'Confiance fourchette', de: 'Spanne Konfidenz' }[lang]}</label>
                      <input className="desk-input" defaultValue="80%" />
                    </div>
                    <div className="desk-field" style={{ marginBottom: 0 }}>
                      <label>{{ en: 'History years', it: 'Anni di storico', fr: 'Années d\'historique', de: 'Historien-Jahre' }[lang]}</label>
                      <input className="desk-input" defaultValue="AUTO" />
                    </div>
                  </div>

                  <div className="desk-group-label">{{ en: 'Threshold probability', it: 'Probabilità di soglia', fr: 'Probabilité de seuil', de: 'Schwellenwahrscheinlichkeit' }[lang]}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div className="desk-field" style={{ marginBottom: 0 }}>
                      <label>{{ en: 'Target price', it: 'Prezzo target', fr: 'Prix cible', de: 'Zielpreis' }[lang]}</label>
                      <input className="desk-input" defaultValue="260.00" />
                    </div>
                    <div className="desk-field" style={{ marginBottom: 0 }}>
                      <label>{{ en: 'Condition', it: 'Condizione', fr: 'Condition', de: 'Bedingung' }[lang]}</label>
                      <select className="desk-input">
                        <option>CLOSE ≥ TARGET</option>
                        <option>CLOSE ≤ TARGET</option>
                      </select>
                    </div>
                  </div>

                  <button className="btn btn-gold" style={{ width: '100%', marginTop: 22 }}>
                    {{ en: 'Run live forecast', it: 'Esegui previsione live', fr: 'Lancer la prévision live', de: 'Live-Prognose starten' }[lang]}
                  </button>
                </>) : (

              /* ── TIME TRAVEL (SIM) fields ── */
              <>
                  <div className="desk-group-label" style={{ color: 'var(--gold-primary)' }}>{{ en: 'Simulation parameters', it: 'Parametri di simulazione', fr: 'Paramètres de simulation', de: 'Simulationsparameter' }[lang]}</div>
                  <div className="desk-field">
                    <label>Ticker</label>
                    <input className="desk-input" defaultValue="AAPL" />
                  </div>
                  <div className="desk-field">
                    <label style={{ color: '#ffc107' }}>{{ en: 'Simulation cutoff date', it: 'Data di cutoff simulazione', fr: 'Date de coupure simulation', de: 'Simulations-Cutoff-Datum' }[lang]}</label>
                    <input className="desk-input" type="date" defaultValue="2025-01-15" style={{ borderColor: '#ffc107', boxShadow: '0 0 12px rgba(255,193,7,0.12)' }} />
                    <div className="desk-hint">{{ en: 'Data after this date will be excluded from the backtest.', it: 'I dati successivi a questa data saranno esclusi dal backtest.', fr: 'Les données postérieures à cette date seront exclues du backtest.', de: 'Daten nach diesem Datum werden vom Backtest ausgeschlossen.' }[lang]}</div>
                  </div>
                  <div className="desk-field">
                    <label>{{ en: 'Target date (forecast)', it: 'Data obiettivo (previsione)', fr: 'Date cible (prévision)', de: 'Zieldatum (Prognose)' }[lang]}</label>
                    <input className="desk-input" type="date" defaultValue="2025-07-15" />
                  </div>

                  <div className="desk-field">
                    <label>{{ en: 'Prediction interval %', it: 'Intervallo di predizione %', fr: 'Intervalle de prédiction %', de: 'Prognoseintervall %' }[lang]}</label>
                    <input className="desk-input" type="number" placeholder={{ en: 'Auto', it: 'Auto', fr: 'Auto', de: 'Auto' }[lang]} />
                  </div>

                  <div className="desk-group-label">{{ en: 'Backtest config', it: 'Configurazione backtest', fr: 'Configuration backtest', de: 'Backtest-Konfiguration' }[lang]}</div>
                  <div className="desk-field">
                    <label>{{ en: 'Analysis depth', it: 'Profondità di analisi', fr: 'Profondeur d\'analyse', de: 'Analysetiefe' }[lang]}</label>
                    <select className="desk-input" value={profile} onChange={(e) => setProfile(e.target.value)}>
                      {depthOptions.map((o) => <option key={o.value} value={o.value}>{o.label[lang] || o.label.en}</option>)}
                    </select>
                  </div>

                  <div className="desk-group-label">{{ en: 'Threshold probability', it: 'Probabilità di soglia', fr: 'Probabilité de seuil', de: 'Schwellenwahrscheinlichkeit' }[lang]}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div className="desk-field" style={{ marginBottom: 0 }}>
                      <label>{{ en: 'Target price', it: 'Prezzo target', fr: 'Prix cible', de: 'Zielpreis' }[lang]}</label>
                      <input className="desk-input" defaultValue="260.00" />
                    </div>
                    <div className="desk-field" style={{ marginBottom: 0 }}>
                      <label>{{ en: 'Condition', it: 'Condizione', fr: 'Condition', de: 'Bedingung' }[lang]}</label>
                      <select className="desk-input">
                        <option>CLOSE ≥ TARGET</option>
                        <option>CLOSE ≤ TARGET</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
                    <div className="desk-switch-row">
                      <label className="desk-switch">
                        <input type="checkbox" />
                        <span className="slider"></span>
                      </label>
                      <span className="desk-switch-label">{{ en: 'Directional probability', it: 'Probabilità direzionale', fr: 'Probabilité directionnelle', de: 'Direktionale Wahrscheinlichkeit' }[lang]}</span>
                    </div>
                    <div className="desk-switch-row">
                      <label className="desk-switch">
                        <input type="checkbox" defaultChecked />
                        <span className="slider"></span>
                      </label>
                      <span className="desk-switch-label">{{ en: 'Reuse cache', it: 'Riutilizza cache', fr: 'Réutiliser le cache', de: 'Cache wiederverwenden' }[lang]}</span>
                    </div>
                  </div>

                  <button className="btn btn-gold" style={{ width: '100%', marginTop: 22 }}>
                    {{ en: 'Run backtest', it: 'Avvia backtest', fr: 'Lancer le backtest', de: 'Backtest starten' }[lang]}
                  </button>
                </>)
              }
            </div>

            {/* CENTER: results */}
            <div className="panel">
              <div className="desk-panel-head">
                <div>
                  <div className="desk-title">{{ en: 'Results', it: 'Risultati', fr: 'Résultats', de: 'Ergebnisse' }[lang]}</div>
                  <div className="desk-sub">{{ en: 'Executive summary', it: 'Riepilogo esecutivo', fr: 'Résumé exécutif', de: 'Zusammenfassung' }[lang]} · AAPL · 2026-05-27</div>
                </div>
                <span className="mono" style={{ fontSize: 13, padding: '4px 10px', border: `1px solid ${tab === 'live' ? 'var(--gold-dim)' : '#ffc107'}`, color: tab === 'live' ? 'var(--gold-primary)' : '#ffc107', borderRadius: 4, letterSpacing: '0.14em' }}>{tab === 'live' ? 'LIVE' : 'BACKTEST'}</span>
              </div>

              {tab === 'sim' &&
              <div style={{
                marginBottom: 14, padding: '10px 14px',
                border: '1px solid rgba(255,193,7,0.25)',
                borderRadius: 6,
                background: 'rgba(255,193,7,0.06)',
                fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.08em',
                color: '#ffc107', lineHeight: 1.5,
                display: 'flex', alignItems: 'center', gap: 8
              }}>
                  <span style={{ fontSize: 14 }}>⚠</span>
                  {{ en: 'Backtest · Forecast $248.40 vs actual $251.12 (—1.1%)', it: 'Backtest · Previsione $248.40 vs reale $251.12 (—1.1%)', fr: 'Backtest · Prévision $248.40 vs réel $251.12 (—1.1%)', de: 'Backtest · Prognose $248.40 vs Ist $251.12 (—1.1%)' }[lang]}
                </div>
              }

              <div className="kpi-grid">
                <div className="kpi-card primary">
                  <div className="kpi-label">{{ en: 'Forecast price', it: 'Prezzo previsto', fr: 'Prix prévu', de: 'Prognostizierter Preis' }[lang]}</div>
                  <div className="kpi-value">$248.40</div>
                  <div className="kpi-meta">+12.8% vs spot · 218d</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">{{ en: 'Prediction interval 80%', it: 'Intervallo di predizione 80%', fr: 'Intervalle de prédiction 80%', de: 'Prognoseintervall 80%' }[lang]}</div>
                  <div className="kpi-value">$211 – $282</div>
                  <div className="kpi-meta">{{ en: 'Calibrated', it: 'Calibrato', fr: 'Calibré', de: 'Kalibriert' }[lang]}</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">{{ en: 'Horizon', it: 'Orizzonte', fr: 'Horizon', de: 'Horizont' }[lang]}</div>
                  <div className="kpi-value">218d</div>
                  <div className="kpi-meta">{{ en: 'To target date', it: 'Alla data obiettivo', fr: 'À la date cible', de: 'Bis Zieldatum' }[lang]}</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Bias</div>
                  <div className="kpi-value" style={{ color: 'var(--neutral)' }}>—2.1%</div>
                  <div className="kpi-meta">Under-pred</div>
                </div>
              </div>

              <div style={{ marginTop: 18, border: '1px solid var(--border-subtle)', borderRadius: 8, padding: '14px 14px 8px', background: 'rgba(0,0,0,0.3)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 8 }}>{{ en: 'Forecast · to target date', it: 'Previsione · alla data obiettivo', fr: 'Prévision · à la date cible', de: 'Prognose · bis Zieldatum' }[lang]}</div>
                <HeroChart />
              </div>
            </div>

            {/* RIGHT: detail */}
            <div className="panel">
              <div className="desk-panel-head">
                <div>
                  <div className="desk-title">{{ en: 'Detail', it: 'Dettaglio', fr: 'Détail', de: 'Detail' }[lang]}</div>
                  <div className="desk-sub">{{ en: 'Models · charts · report', it: 'Modelli · grafici · report', fr: 'Modèles · graphiques · rapport', de: 'Modelle · Grafiken · Bericht' }[lang]}</div>
                </div>
              </div>

              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--gold-light)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 10 }}>{{ en: 'Model weights', it: 'Pesi dei modelli', fr: 'Poids des modèles', de: 'Modellgewichte' }[lang]}</div>
              <div style={{ display: 'grid', gap: 6 }}>
                {[
                ['SARIMA', 0.19], ['ETS', 0.16], ['Prophet', 0.14],
                ['TBATS', 0.12], ['Theta', 0.11], ['LightGBM', 0.10],
                ['CatBoost', 0.09], ['NBEATS', 0.09]].
                map(([n, w]) =>
                <div key={n} style={{ display: 'grid', gridTemplateColumns: '70px 1fr 38px', gap: 8, alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-main)' }}>{n}</span>
                    <span style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                      <span style={{ display: 'block', width: `${w * 100 * 4}%`, maxWidth: '100%', height: '100%', background: 'linear-gradient(90deg, var(--gold-deep), var(--gold-primary))' }} />
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--gold-primary)', textAlign: 'right' }}>{(w * 100).toFixed(1)}%</span>
                  </div>
                )}
              </div>



              <div style={{ marginTop: 16, padding: 14, background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-subtle)', borderRadius: 6 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>{{ en: 'Range diagnostics', it: 'Diagnostica range', fr: 'Diagnostics fourchette', de: 'Spannen-Diagnostik' }[lang]}</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 12 }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', letterSpacing: '0.14em' }}>HIT-RATE 80%</div>
                    <div style={{ fontSize: 15, marginTop: 4, color: 'var(--gold-primary)' }}>81.4%</div>
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', letterSpacing: '0.14em' }}>AVG ERROR</div>
                    <div style={{ fontSize: 15, marginTop: 4 }}>4.8%</div>
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', letterSpacing: '0.14em' }}>METHOD</div>
                    <div style={{ fontSize: 13, marginTop: 4, fontFamily: 'var(--font-mono)', color: 'var(--text-main)' }}>Asymmetric</div>
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', letterSpacing: '0.14em' }}>RESIDUALS</div>
                    <div style={{ fontSize: 13, marginTop: 4, fontFamily: 'var(--font-mono)' }}>n = 218</div>
                  </div>
                </div>
                <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px dashed rgba(255,255,255,0.06)', fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  P(price ≥ $260) — <span style={{ color: 'var(--gold-primary)' }}>64%</span> · P($240 ≤ price ≤ $270) — <span style={{ color: 'var(--gold-primary)' }}>41%</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay="2">
          <div style={{
            marginTop: 18,
            padding: '10px 16px',
            background: 'rgba(212,175,55,0.03)',
            border: '1px dashed var(--border-gold)',
            borderRadius: 6,
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            color: 'var(--text-faint)',
            letterSpacing: '0.08em',
            lineHeight: 1.5,
            textAlign: 'center'
          }}>
            ⚠ {t('ui_disclaimer')}
          </div>
        </Reveal>
      </div>
    </section>);

}

/* ============================================================
   DISTRIBUTION & ACCESS
   ============================================================ */
function DistributionAccess() {
  const { lang } = useLanguage();
  const L = (o) => o[lang] || o.en;
  const a = {
    eyebrow: { en: 'Distribution & access', it: 'Distribuzione e accesso', fr: 'Distribution et accès', de: 'Vertrieb und Zugang' },
    h2: { en: 'A Windows desktop application, available on Microsoft Store.', it: 'Un’applicazione desktop Windows, disponibile su Microsoft Store.', fr: 'Une application de bureau Windows, disponible sur Microsoft Store.', de: 'Eine Windows-Desktopanwendung, verfügbar im Microsoft Store.' },
    lede: { en: 'Previsio is available as a Windows desktop application through Microsoft Store. After the service is activated, the client receives a licence key and activation instructions from Previsio. In the standard configuration, datasets, models, quantitative calculations and reports are processed on the user’s own device.', it: 'Previsio è disponibile come applicazione desktop Windows tramite Microsoft Store. Dopo l’attivazione del servizio, il cliente riceve da Previsio la chiave di licenza e le istruzioni di attivazione. Nella configurazione standard, dataset, modelli, calcoli quantitativi e report vengono elaborati sul dispositivo dell’utente.', fr: 'Previsio est disponible sous forme d’application de bureau Windows via Microsoft Store. Après l’activation du service, le client reçoit de Previsio la clé de licence et les instructions d’activation. Dans la configuration standard, les jeux de données, les modèles, les calculs quantitatifs et les rapports sont traités sur l’appareil de l’utilisateur.', de: 'Previsio ist als Windows-Desktopanwendung über den Microsoft Store verfügbar. Nach der Aktivierung des Dienstes erhält der Kunde von Previsio den Lizenzschlüssel und die Aktivierungsanweisungen. In der Standardkonfiguration werden Datensätze, Modelle, quantitative Berechnungen und Berichte auf dem Gerät des Nutzers verarbeitet.' }
  };
  const steps = [
  { n: '01', t: { en: 'Windows desktop app', it: 'App desktop Windows', fr: 'App de bureau Windows', de: 'Windows-Desktop-App' }, d: { en: 'Previsio is a Windows desktop application \u2014 no browser tab, no remote session.', it: 'Previsio è un\u2019applicazione desktop Windows \u2014 nessuna scheda del browser, nessuna sessione remota.', fr: 'Previsio est une application de bureau Windows \u2014 pas d\u2019onglet de navigateur, pas de session distante.', de: 'Previsio ist eine Windows-Desktopanwendung \u2014 kein Browser-Tab, keine Remote-Sitzung.' } },
  { n: '02', t: { en: 'Available on Microsoft Store', it: 'Disponibile su Microsoft Store', fr: 'Disponible sur Microsoft Store', de: 'Im Microsoft Store verfügbar' }, d: { en: 'The client can download Previsio from Microsoft Store and install it directly on a compatible Windows computer.', it: 'Il cliente può scaricare Previsio da Microsoft Store e installarlo direttamente su un computer Windows compatibile.', fr: 'Le client peut télécharger Previsio depuis Microsoft Store et l’installer directement sur un ordinateur Windows compatible.', de: 'Der Kunde kann Previsio aus dem Microsoft Store herunterladen und direkt auf einem kompatiblen Windows-Computer installieren.' } },
  { n: '03', t: { en: 'Licence key from Previsio', it: 'Chiave di licenza da Previsio', fr: 'Clé de licence fournie par Previsio', de: 'Lizenzschlüssel von Previsio' }, d: { en: 'Once the service is activated, Previsio issues the licence key and the instructions to activate the application; each licence is bound to a single computer.', it: 'Ad attivazione avvenuta, Previsio fornisce la chiave di licenza e le istruzioni per attivare l’applicazione; ogni licenza è vincolata a un solo computer.', fr: 'Une fois le service activé, Previsio fournit la clé de licence et les instructions pour activer l’application ; chaque licence est liée à un seul ordinateur.', de: 'Nach der Aktivierung des Dienstes stellt Previsio den Lizenzschlüssel und die Anweisungen zur Aktivierung der Anwendung bereit; jede Lizenz ist an einen einzigen Computer gebunden.' } },
  { n: '04', t: { en: 'Local execution', it: 'Esecuzione locale', fr: 'Exécution locale', de: 'Lokale Ausführung' }, d: { en: 'In the standard configuration, the engine runs on the user\u2019s own device \u2014 datasets, models, calculations and reports stay on that machine.', it: 'Nella configurazione standard, il motore gira sul dispositivo dell\u2019utente \u2014 dataset, modelli, calcoli e report restano su quella macchina.', fr: 'Dans la configuration standard, le moteur s\u2019exécute sur l\u2019appareil de l\u2019utilisateur \u2014 jeux de données, modèles, calculs et rapports restent sur cette machine.', de: 'In der Standardkonfiguration läuft die Engine auf dem Gerät des Nutzers \u2014 Datensätze, Modelle, Berechnungen und Berichte bleiben auf diesem Rechner.' } }];

  return (
    <section id="distribution">
      <div className="container">
        <Reveal className="section-head" style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <span className="eyebrow no-rule" style={{ justifyContent: 'center' }}>{L(a.eyebrow)}</span>
          <h2 className="display" style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>{L(a.h2)}</h2>
          <p className="lede" style={{ margin: '0 auto', maxWidth: '64ch', textAlign: 'center' }}>{L(a.lede)}</p>
        </Reveal>
        <div className="stages">
          {steps.map((s, i) =>
          <Reveal key={s.n} className="stage" data-delay={String(i + 1)}>
              <span className="stage-num">{s.n}</span>
              <div>
                <div className="stage-name">{L(s.t)}</div>
                <div className="stage-desc">{L(s.d)}</div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

/* ============================================================
   PRICING
   ============================================================ */
function Pricing() {
  const { lang, t } = useLanguage();

  return (
    <section id="pricing">
      <div className="container">
        <Reveal className="section-head" style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <span className="eyebrow no-rule" style={{ justifyContent: 'center' }}>{t('pricing_eyebrow')}</span>
          <h2 className="display" style={{ fontSize: 'clamp(30px, 4vw, 48px)' }}>
            {t('pricing_h2')}
          </h2>
          <p className="lede" style={{ margin: '0 auto', textAlign: 'center' }}>
            {t('pricing_lede')}
          </p>
        </Reveal>

        <Reveal variant="up" delay={2}>
          <p
            className="display"
            style={{
              maxWidth: 640,
              margin: '40px auto 0',
              textAlign: 'center',
              fontSize: 'clamp(18px, 2vw, 22px)',
              fontWeight: 300,
              lineHeight: 1.5,
              color: 'var(--gold-light)'
            }}>
            {t('pricing_statement')}
          </p>

          <p
            style={{
              maxWidth: 'fit-content',
              margin: '16px auto 0',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: 14,
              letterSpacing: '0.04em',
              color: 'var(--gold-primary)',
              padding: '8px 20px',
              border: '1px solid rgba(212,175,55,0.35)',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(212,175,55,0.07)'
            }}>
            {t('pricing_starting')}
          </p>

          <p style={{ maxWidth: 640, margin: '18px auto 0', textAlign: 'center', fontSize: 13, lineHeight: 1.7, color: 'var(--text-muted)' }}>
            {{
              en: 'The Microsoft Store desktop version performs every calculation on the client device: dedicated cloud infrastructure is not part of the standard product or licence. Any future enterprise deployment would require a separate, explicitly documented technical and contractual project.',
              it: 'La versione desktop distribuita tramite Microsoft Store esegue ogni calcolo sul dispositivo del cliente: infrastrutture cloud dedicate non fanno parte del prodotto o della licenza standard. Qualsiasi futuro deployment enterprise richiederebbe un progetto tecnico e contrattuale separato ed esplicitamente documentato.',
              fr: 'La version desktop distribuée via Microsoft Store effectue chaque calcul sur l’appareil du client : les infrastructures cloud dédiées ne font pas partie du produit ni de la licence standard. Tout futur déploiement enterprise nécessiterait un projet technique et contractuel séparé et explicitement documenté.',
              de: 'Die über den Microsoft Store vertriebene Desktopversion führt jede Berechnung auf dem Gerät des Kunden aus: Dedizierte Cloud-Infrastruktur ist nicht Bestandteil des Standardprodukts oder der Standardlizenz. Jede künftige Enterprise-Bereitstellung würde ein separates, ausdrücklich dokumentiertes technisches und vertragliches Projekt erfordern.'
            }[lang]}
          </p>

          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginTop: 24 }}>
            {(({
              en: ['Individual professional', 'Team', 'Enterprise', 'White-label'],
              it: ['Professionista singolo', 'Team', 'Enterprise', 'White-label'],
              fr: ['Professionnel individuel', 'Équipe', 'Enterprise', 'White-label'],
              de: ['Einzelprofessioneller', 'Team', 'Enterprise', 'White-label']
            })[lang] || ['Individual professional', 'Team', 'Enterprise', 'White-label']).map((s) =>
            <span key={s} style={{
              fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.06em',
              padding: '5px 12px', borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-gold)', color: 'var(--text-faint)',
              background: 'rgba(212,175,55,0.03)'
            }}>{s}</span>
            )}
          </div>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginTop: 20, flexWrap: 'wrap', alignItems: 'center' }}>
            <a
              href="Request.html#contact"
              className="btn btn-gold btn-lg">
              
              {{ en: 'Request a quote', it: 'Richiedi preventivo', fr: 'Demander un devis', de: 'Angebot anfordern' }[lang]}
              <span className="arrow">→</span>
            </a>
            <a
              href="mailto:previsio.quant@gmail.com"
              className="btn btn-ghost btn-lg"
              style={{ fontFamily: 'var(--font-mono)', fontSize: 13, letterSpacing: '0.04em' }}>
              
              previsio.quant@gmail.com
            </a>
          </div>
        </Reveal>
      </div>
    </section>);

}

/* ============================================================
   TRUST & SECURITY
   ============================================================ */
function Trust() {
  const { lang, t } = useLanguage();
  const L = (o) => o[lang] || o.en;
  const pillars = [
  { i: '⌖',
    t: { en: 'Reproducible by construction', it: 'Riproducibile per costruzione', fr: 'Reproductible par conception', de: 'Reproduzierbar durch Konstruktion' },
    d: { en: 'Every forecast is keyed to its exact inputs — ticker, dates, data window, models and parameters. Given the same dataset, parameters and engine version, rerunning it weeks later returns the same quantitative outputs.', it: 'Ogni previsione è determinata dai suoi input esatti — ticker, date, finestra dati, modelli e parametri. A parità di dataset, parametri e versione del motore, rieseguendola settimane dopo si ottengono gli stessi output quantitativi.', fr: 'Chaque prévision est déterminée par ses entrées exactes — ticker, dates, fenêtre de données, modèles et paramètres. À dataset, paramètres et version du moteur identiques, la relancer des semaines plus tard produit les mêmes sorties quantitatives.', de: 'Jede Prognose ist durch ihre exakten Eingaben bestimmt — Ticker, Daten, Datenfenster, Modelle und Parameter. Bei gleichem Datensatz, gleichen Parametern und gleicher Engine-Version liefert ein erneuter Lauf Wochen später dieselben quantitativen Ausgaben.' } },
  { i: '⌬',
    t: { en: 'Every stage is traceable', it: 'Ogni fase è tracciabile', fr: 'Chaque étape est traçable', de: 'Jede Stufe ist nachvollziehbar' },
    d: { en: 'All nine pipeline stages emit a trace — inputs, weights, intermediate outputs and timings, available on request for any committee memo or compliance review.', it: 'Tutti e nove gli stadi della pipeline emettono una traccia — input, pesi, output intermedi e tempi, disponibile su richiesta per qualsiasi memo per il comitato o revisione di compliance.', fr: 'Les neuf étapes du pipeline émettent une trace — entrées, poids, sorties intermédiaires et temps, disponible sur demande pour tout mémo de comité ou revue de conformité.', de: 'Alle neun Pipeline-Stufen erzeugen eine Spur — Eingaben, Gewichte, Zwischenausgaben und Zeiten, auf Anfrage verfügbar für jedes Gremien-Memo oder jede Compliance-Prüfung.' } },
  { i: '⎈',
    t: { en: 'Processing stays within the configured perimeter', it: 'Elaborazione nel perimetro configurato', fr: 'Traitement dans le périmètre configuré', de: 'Verarbeitung innerhalb des konfigurierten Perimeters' },
    d: { en: 'The desktop calculation engine processes market datasets and reports locally. Licence activation and explicitly enabled external services may involve separate communications. Access controls and log redaction reduce exposure; no system is absolutely secure. See the Privacy Notice for details.', it: 'Il motore di calcolo desktop elabora dataset di mercato e report localmente. L’attivazione della licenza e i servizi esterni esplicitamente abilitati possono comportare comunicazioni separate. I controlli di accesso e l’oscuramento dei segreti nei log riducono l’esposizione; nessun sistema è assolutamente sicuro. Consultate l’informativa privacy.', fr: 'Le moteur de calcul desktop traite localement les données de marché et les rapports. L’activation de la licence et les services externes explicitement activés peuvent impliquer des communications distinctes. Les contrôles d’accès et le masquage des secrets dans les journaux réduisent l’exposition ; aucun système n’est absolument sûr. Consultez la notice de confidentialité.', de: 'Die Desktop-Berechnungsengine verarbeitet Marktdaten und Berichte lokal. Lizenzaktivierung und ausdrücklich aktivierte externe Dienste können separate Kommunikation erfordern. Zugriffskontrollen und die Maskierung von Geheimnissen in Protokollen reduzieren die Exposition; kein System ist absolut sicher. Siehe Datenschutzhinweise.' } },
  { i: '⌭',
    t: { en: 'The engine calculates every number.', it: 'Il motore calcola ogni numero.', fr: 'Le moteur calcule chaque chiffre.', de: 'Die Engine berechnet jede Zahl.' },
    d: { en: 'Forecasts, intervals, probabilities, weights and metrics are produced exclusively by Previsio\u2019s quantitative engine. Before any report is generated, deterministic consistency checks verify dates, interval coherence and probability ranges; a critical failure blocks the affected output.', it: 'Forecast, intervalli, probabilità, pesi e metriche sono prodotti esclusivamente dal motore quantitativo di Previsio. Prima della generazione di qualsiasi report, controlli deterministici di coerenza verificano date, intervalli e range delle probabilità; un errore critico blocca l\u2019output interessato.', fr: 'Prévisions, intervalles, probabilités, poids et métriques sont produits exclusivement par le moteur quantitatif de Previsio. Avant toute génération de rapport, des contrôles de cohérence déterministes vérifient les dates, les intervalles et les plages de probabilité ; une anomalie critique bloque la sortie concernée.', de: 'Prognosen, Intervalle, Wahrscheinlichkeiten, Gewichte und Metriken werden ausschließlich von Previsios quantitativer Engine erzeugt. Vor jeder Berichtserstellung prüfen deterministische Konsistenzkontrollen Daten, Intervalle und Wahrscheinlichkeitsbereiche; ein kritischer Fehler blockiert die betroffene Ausgabe.' } }];

  const cap = {
    h: { en: 'Provenance you can hand to compliance', it: 'Provenienza che potete consegnare alla compliance', fr: 'Une provenance à remettre à la conformité', de: 'Provenienz, die Sie der Compliance übergeben können' },
    b: { en: 'A real run leaves a complete, timestamped trace. Every stage is logged and reproducible — so any forecast in a memo can be reconstructed and defended months later.', it: 'Ogni esecuzione lascia una traccia completa e con timestamp. Ogni fase è registrata e riproducibile — così qualsiasi previsione in un memo può essere ricostruita e difesa mesi dopo.', fr: 'Chaque exécution laisse une trace complète et horodatée. Chaque étape est journalisée et reproductible — ainsi toute prévision dans un mémo peut être reconstruite et défendue des mois plus tard.', de: 'Jeder Lauf hinterlässt eine vollständige, mit Zeitstempel versehene Spur. Jede Stufe ist protokolliert und reproduzierbar — so kann jede Prognose in einem Memo Monate später rekonstruiert und verteidigt werden.' } };

  const iconBox = {
    width: 46, height: 46, flexShrink: 0,
    border: '1px solid var(--border-gold)', borderRadius: 10,
    display: 'grid', placeItems: 'center',
    color: 'var(--gold-primary)', background: 'rgba(212,175,55,0.04)',
    fontSize: 21
  };

  return (
    <section id="trust">
      <div className="container">
        <Reveal className="section-head" style={{ maxWidth: 860, margin: '0 auto 48px', textAlign: 'center' }}>
          <span className="eyebrow no-rule" style={{ justifyContent: 'center' }}>{t('trust_eyebrow')}</span>
          <h2 className="display" style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>{t('trust_h2')}</h2>
          <p className="lede" style={{ margin: '0 auto', maxWidth: '62ch', textAlign: 'center' }}>
            {t('trust_lede')} <em style={{ color: 'var(--gold-light)' }}>{t('trust_lede_em')}</em>.
          </p>
        </Reveal>

        {/* Trust pillars */}
        <div className="use-grid" style={{ maxWidth: 980, margin: '0 auto 56px' }}>
          {pillars.map((p, i) =>
          <Reveal key={i} delay={String((i % 2) + 1)} className="card" style={{ padding: '26px 26px', display: 'grid', gap: 14, alignContent: 'start' }}>
              <div style={iconBox}>{p.i}</div>
              <div>
                <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 8px', letterSpacing: '0.02em', color: 'var(--text-main)' }}>{L(p.t)}</h4>
                <p style={{ fontSize: 13.5, color: 'var(--text-muted)', margin: 0, lineHeight: 1.7 }}>{L(p.d)}</p>
              </div>
            </Reveal>
          )}
        </div>

        {/* Provenance proof — live audit trace */}
        <div className="trust-grid" style={{ maxWidth: 980, margin: '0 auto' }}>
          <Reveal variant="left">
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--gold-primary)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 14 }}>
              {{ en: 'Audit trace', it: 'Traccia di audit', fr: 'Trace d\u2019audit', de: 'Audit-Spur' }[lang]}
            </div>
            <h3 className="display" style={{ fontSize: 'clamp(22px, 2.4vw, 30px)', fontWeight: 300, margin: '0 0 16px', lineHeight: 1.2 }}>{L(cap.h)}</h3>
            <p style={{ fontSize: 14.5, color: 'var(--text-muted)', lineHeight: 1.75, margin: 0, maxWidth: '46ch' }}>{L(cap.b)}</p>
          </Reveal>

          <Reveal delay="2" variant="right">
            <div className="panel trust-cert">
              <div>
                <div className="fp-title">Audit trace · AAPL/218d</div>
                <div className="fp-sub">Run #af3-2c91</div>
              </div>
              <div>
                {[['STAGE 01', { en: 'Data — 5,420 pts loaded', it: 'Dati — 5.420 punti caricati', fr: 'Données — 5 420 pts chargés', de: 'Daten — 5.420 Punkte geladen' }[lang], '0.41s'],
                ['STAGE 02', { en: 'Context — long horizon', it: 'Contesto — orizzonte lungo', fr: 'Contexte — horizon long', de: 'Kontext — langer Horizont' }[lang], '0.02s'],
                ['STAGE 03', { en: 'Weights — backtest OK', it: 'Pesi — backtest OK', fr: 'Poids — backtest OK', de: 'Gewichte — Backtest OK' }[lang], '8.31s'],
                ['STAGE 04', { en: 'Models — 8/8 succeeded', it: 'Modelli — 8/8 riusciti', fr: 'Modèles — 8/8 réussis', de: 'Modelle — 8/8 erfolgreich' }[lang], '4.18s'],
                ['STAGE 05', { en: 'PI — calibrated empirically', it: 'PI — calibrato empiricamente', fr: 'PI — calibré empiriquement', de: 'PI — empirisch kalibriert' }[lang], '0.91s'],
                ['STAGE 06', { en: 'Metrics — Avg error 4.8%', it: 'Metriche — Errore medio 4.8%', fr: 'Métriques — Erreur moy. 4.8%', de: 'Metriken — Durchschn. Fehler 4.8%' }[lang], '0.05s'],
                ['STAGE 07', { en: 'Results — structured output', it: 'Risultati — output strutturato', fr: 'Résultats — sortie structurée', de: 'Ergebnisse — strukturierte Ausgabe' }[lang], '0.02s'],
                ['STAGE 08', { en: 'Checks — consistency gate passed', it: 'Controlli — gate di coerenza superato', fr: 'Contrôles — cohérence validée', de: 'Prüfungen — Konsistenzprüfung bestanden' }[lang], '0.04s'],
                ['STAGE 09', { en: 'Report — DOCX + HTML', it: 'Report — DOCX + HTML', fr: 'Rapport — DOCX + HTML', de: 'Bericht — DOCX + HTML' }[lang], '1.71s']].
                map(([s, l, v]) =>
                <div className="audit-line" key={s}>
                    <span className="ck">✓</span>
                    <span><span style={{ color: 'var(--gold-primary)' }}>{s}</span> · <span className="val">{l}</span></span>
                    <span className="val">{v}</span>
                  </div>
                )}
                <div className="audit-line">
                  <span className="ck" style={{ color: 'var(--gold-light)' }}>Σ</span>
                  <span className="lab">{{ en: 'Total runtime', it: 'Tempo totale', fr: 'Durée totale', de: 'Gesamtlaufzeit' }[lang]}</span>
                  <span style={{ color: 'var(--gold-primary)' }}>{{ en: 'logged', it: 'tracciato', fr: 'tracé', de: 'protokolliert' }[lang]}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>);

}

/* ============================================================
   FAQ
   ============================================================ */
function FAQ() {
  const { lang, t } = useLanguage();
  const faqByLang = {
    en: [
    { q: 'What is Previsio?', a: 'Previsio is a quantitative analysis and financial time-series forecasting platform. It combines up to eight forecasting models in a dynamically weighted ensemble, publishes empirically calibrated prediction intervals when estimable and produces automated professional reports. Designed for quantitative analysts, portfolio managers and financial advisory firms who need explainable, reproducible and auditable forecasts on equities, indices, crypto and other instruments covered by the data the user uploads.' },
    { q: 'Who is Previsio for?', a: 'Typical users include: quantitative analysts and researchers who need a robust ensemble benchmark; portfolio managers requiring forecasts with calibrated prediction intervals; financial advisory firms producing periodic client reports; family offices and wealth managers documenting their investment theses; risk managers who want explicit forward-looking probability distributions. It is not an automated trading tool or robo-advisor. It does not generate orders and does not interface with brokers.' },
    { q: 'How does a forecast work in practice?', a: 'When a forecast is launched, the engine runs a 9-stage pipeline: data acquisition and cleaning; context resolution (market calendar, horizon, regime); model backtest and weighting; parallel model execution; prediction interval assessment with adequacy checks; accuracy metrics and diagnostics; payload assembly; deterministic consistency checks; report generation (client DOCX and HTML and/or internal validation report). Progress is visible in real time via a live stream directly in the interface.' },
    { q: t('faq_duration_q'), a: 'Duration depends on the hardware, the forecast horizon, the compute profile, the amount of history and the models admitted. Progress is shown in real time in the interface.' },
    { q: 'Which models does Previsio use?', a: 'The ensemble can combine up to eight selectable forecasting models, depending on the horizon and minimum data requirements: SARIMA (statistical, log-return); Prophet (Facebook additive, log-price); TBATS (multiple seasonalities, log-price); ETS (exponential smoothing, log-price); Theta (SES with drift, log-price); LightGBM (gradient boosting, log-return); CatBoost (gradient boosting, log-return); NBEATS (deep learning via Darts, log-return).' },
    { q: 'Are forecasts reproducible?', a: "Reproducibility is a design goal. The same dataset, cutoff, parameters, engine version and compatible dependency and execution environment are required for comparison. Numerical differences across environments are possible; identical results are not guaranteed." },
    { q: 'What is produced at the end of a forecast?', a: 'Depending on the reporting mode you select, Previsio produces a client package — an institutional DOCX report (tables, metrics and charts, ready to send or archive) and an interactive HTML report with the same results — a separate internal validation report, or both. Client reports present the calculated results; technical diagnostics stay in the internal report. Charts contain exclusively the real historical series and the forecasts actually computed.' },
    { q: 'Are Previsio\'s forecasts investment advice?', a: "Previsio is designed for quantitative analysis, not personalised investment advice or buy, sell or hold instructions. Forecasts are statistical estimates, not guarantees. Publishing or distributing an output may trigger regulatory obligations depending on its content, recipients and context; a disclaimer does not determine its legal classification. Past performance does not guarantee future results." },
    { q: 'How accurate are the forecasts?', a: 'Accuracy varies depending on the asset, market regime, horizon, quality of available history and stability of the underlying process. The system does not promise accuracy: it reports the backtest metrics actually observed for that model, on that ticker, in that regime, so the user can form an informed judgement. On short horizons and stationary regimes forecasts are more reliable; on long horizons or in highly volatile markets, uncertainty grows and intervals widen accordingly.' },
    { q: 'What licence types are available?', a: "Contact previsio.quant@gmail.com to discuss the desktop licence, permitted devices, users and usage limits. Enterprise or integration requirements are assessed separately and are not represented as available standard services." }],

    it: [
    { q: 'Che cos\'è Previsio?', a: 'Previsio è una piattaforma di analisi quantitativa e previsione su serie storiche finanziarie. Combina fino a otto modelli previsionali in un ensemble dinamicamente ponderato, pubblica intervalli di predizione calibrati empiricamente quando stimabili e produce report professionali automatizzati. È progettata per analisti quantitativi, portfolio manager, desk di ricerca e società di consulenza finanziaria che hanno bisogno di forecast spiegabili, riproducibili e auditabili su azioni, indici, crypto e altri strumenti coperti dai dati caricati dall’utente.' },
    { q: 'A chi è rivolto Previsio?', a: 'Il pubblico tipico include: analisti quantitativi e ricercatori che hanno bisogno di un benchmark di ensemble robusto; portfolio manager che richiedono previsioni con intervalli di predizione calibrati; società di consulenza finanziaria che producono report cliente periodici; family office e wealth manager che documentano le proprie tesi di investimento; risk manager che vogliono distribuzioni di probabilità forward-looking esplicite. Non è uno strumento di trading automatico né un robo-advisor.' },
    { q: 'Come si svolge in pratica una previsione?', a: 'Quando si lancia una previsione, il motore esegue una pipeline a 9 stadi: acquisizione e pulizia dati; risoluzione del contesto (calendario di mercato, orizzonte, regime); backtest e pesatura dei modelli; esecuzione parallela dei modelli; valutazione degli intervalli di predizione con controlli di adeguatezza; metriche di accuratezza e diagnostica; assemblaggio del payload; controlli deterministici di coerenza; generazione dei report (DOCX e HTML per il cliente e/o report di validazione interna). Lo stato di avanzamento è visibile in tempo reale tramite stream direttamente nell\'interfaccia.' },
    { q: t('faq_duration_q'), a: 'La durata dipende dall’hardware, dall’orizzonte, dal profilo di calcolo, dalla quantità di storico e dai modelli ammessi. L’avanzamento viene mostrato in tempo reale nell’interfaccia.' },
    { q: 'Quali modelli usa Previsio?', a: 'L\'ensemble può combinare fino a otto modelli previsionali selezionabili, in funzione dell\'orizzonte e dei requisiti minimi di dati: SARIMA (statistico, log-return); Prophet (additivo, log-price); TBATS (stagionalità multiple, log-price); ETS (exponential smoothing, log-price); Theta (SES con drift, log-price); LightGBM (gradient boosting, log-return); CatBoost (gradient boosting, log-return); NBEATS (deep learning via Darts, log-return).' },
    { q: 'Le previsioni sono riproducibili?', a: "La riproducibilità è un obiettivo di progettazione. Per confrontare i risultati occorrono gli stessi dati, data di taglio, parametri, versione del motore e un ambiente di dipendenze ed esecuzione compatibile. Sono possibili differenze numeriche fra ambienti; non si garantiscono risultati identici." },
    { q: 'Cosa viene prodotto al termine di una previsione?', a: 'In base alla modalità di report selezionata, Previsio produce un pacchetto cliente — un report DOCX istituzionale (tabelle, metriche e grafici, pronto da inviare o archiviare) e un report HTML interattivo con gli stessi risultati — un report separato di validazione interna, oppure entrambi. I report cliente presentano i risultati calcolati; la diagnostica tecnica resta nel report interno. I grafici contengono esclusivamente la serie storica reale e le previsioni effettivamente calcolate.' },
    { q: 'Le previsioni di Previsio sono consigli di investimento?', a: "Previsio è progettato per l’analisi quantitativa, non per la consulenza personalizzata o indicazioni di acquisto, vendita o mantenimento. Le previsioni sono stime statistiche, non garanzie. La diffusione degli output può comportare obblighi normativi in funzione di contenuto, destinatari e contesto; un disclaimer non ne determina la qualificazione giuridica. I risultati passati non garantiscono quelli futuri." },
    { q: 'Quanto sono accurate le previsioni?', a: 'L\'accuratezza varia in funzione di asset, regime di mercato, orizzonte, qualità della storia disponibile e stabilità del processo sottostante. Il sistema non promette accuratezza: riporta le metriche di backtest realmente osservate per quel modello, su quel ticker, in quel regime, in modo che l\'utente possa formare un giudizio informato. Su orizzonti brevi e regimi stazionari le previsioni sono più affidabili; su orizzonti lunghi o mercati volatili, l\'incertezza cresce e gli intervalli si allargano.' },
    { q: 'Quali tipologie di licenza esistono?', a: "Contattare previsio.quant@gmail.com per concordare licenza desktop, dispositivi, utenti autorizzati e limiti di utilizzo. Le esigenze enterprise o di integrazione sono valutate separatamente e non sono presentate come servizi standard già disponibili." }],

    fr: [
    { q: 'Qu\'est-ce que Previsio ?', a: 'Previsio est une plateforme d\'analyse quantitative et de prévision sur séries temporelles financières. Elle combine jusqu\'à huit modèles de prévision dans un ensemble dynamiquement pondéré, publie des intervalles de prédiction calibrés empiriquement lorsqu’ils sont estimables et produit des rapports professionnels automatisés. Conçu pour les analystes quantitatifs, gestionnaires de portefeuille et sociétés de conseil financier qui ont besoin de prévisions explicables, reproductibles et auditables sur actions, indices, cryptomonnaies et autres instruments couverts par les données chargées par l’utilisateur.' },
    { q: 'À qui s\'adresse Previsio ?', a: 'Les utilisateurs typiques incluent : analystes quantitatifs et chercheurs ayant besoin d\'un benchmark d\'ensemble robuste ; gestionnaires de portefeuille nécessitant des prévisions avec intervalles de prédiction calibrés ; sociétés de conseil financier produisant des rapports clients périodiques ; family offices et wealth managers documentant leurs thèses d\'investissement ; risk managers souhaitant des distributions de probabilité forward-looking explicites. Ce n\'est pas un outil de trading automatisé ni un robo-advisor.' },
    { q: 'Comment se déroule concrètement une prévision ?', a: 'Lorsqu\'une prévision est lancée, le moteur exécute un pipeline à 9 étapes : acquisition et nettoyage des données ; résolution du contexte (calendrier de marché, horizon, régime) ; backtest et pondération des modèles ; exécution parallèle des modèles ; évaluation des intervalles de prédiction avec contrôles d’adéquation ; métriques de précision et diagnostics ; assemblage du payload ; contrôles de cohérence déterministes ; génération des rapports (DOCX et HTML client et/ou rapport de validation interne). La progression est visible en temps réel via un flux direct dans l\'interface.' },
    { q: t('faq_duration_q'), a: 'La durée dépend du matériel, de l\'horizon, du profil de calcul, de la quantité d\'historique et des modèles admis. La progression s\'affiche en temps réel dans l\'interface.' },
    { q: 'Quels modèles Previsio utilise-t-il ?', a: 'L\'ensemble peut combiner jusqu\'à huit modèles de prévision sélectionnables, selon l\'horizon et les exigences minimales de données : SARIMA (statistique, log-return) ; Prophet (additif Facebook, log-price) ; TBATS (saisonnalités multiples, log-price) ; ETS (lissage exponentiel, log-price) ; Theta (SES avec dérive, log-price) ; LightGBM (gradient boosting, log-return) ; CatBoost (gradient boosting, log-return) ; NBEATS (deep learning via Darts, log-return).' },
    { q: 'Les prévisions sont-elles reproductibles ?', a: "La reproductibilité est un objectif de conception. La comparaison nécessite les mêmes données, date de coupure, paramètres, version du moteur et un environnement de dépendances et d’exécution compatible. Des différences numériques entre environnements sont possibles ; des résultats identiques ne sont pas garantis." },
    { q: 'Que produit-on à la fin d\'une prévision ?', a: 'Selon le mode de rapport choisi, Previsio produit un ensemble client — un rapport DOCX institutionnel (tableaux, métriques et graphiques, prêt à envoyer ou archiver) et un rapport HTML interactif avec les mêmes résultats —, un rapport de validation interne distinct, ou les deux. Les rapports clients présentent les résultats calculés ; les diagnostics techniques restent dans le rapport interne. Les graphiques contiennent exclusivement la série historique réelle et les prévisions effectivement calculées.' },
    { q: 'Les prévisions de Previsio sont-elles des conseils en investissement ?', a: "Previsio est conçu pour l’analyse quantitative, non pour le conseil personnalisé ou les instructions d’achat, de vente ou de conservation. Les prévisions sont des estimations statistiques, non des garanties. La diffusion des résultats peut entraîner des obligations réglementaires selon le contenu, les destinataires et le contexte ; une clause de non-responsabilité ne détermine pas leur qualification juridique." },
    { q: 'Quelle est la précision des prévisions ?', a: 'La précision varie selon l\'actif, le régime de marché, l\'horizon, la qualité de l\'historique disponible et la stabilité du processus sous-jacent. Le système ne promet pas de précision : il rapporte les métriques de backtest réellement observées pour ce modèle, sur ce ticker, dans ce régime, pour que l\'utilisateur puisse former un jugement éclairé. Sur des horizons courts et des régimes stationnaires les prévisions sont plus fiables ; sur des horizons longs ou en marchés très volatils, l\'incertitude croît et les intervalles s\'élargissent.' },
    { q: 'Quels types de licences existent ?', a: "Contactez previsio.quant@gmail.com pour discuter de la licence desktop, des appareils et utilisateurs autorisés et des limites d’utilisation. Les besoins enterprise ou d’intégration sont évalués séparément et ne sont pas présentés comme des services standard disponibles." }],

    de: [
    { q: 'Was ist Previsio?', a: 'Previsio ist eine Plattform für quantitative Analyse und Prognose von Finanzzeitreihen. Sie kombiniert bis zu acht Prognosemodelle in einem dynamisch gewichteten Ensemble, veröffentlicht empirisch kalibrierte Prognoseintervalle, sofern sie schätzbar sind, und erstellt automatisierte professionelle Berichte. Konzipiert für quantitative Analysten, Portfoliomanager und Finanzberatungsunternehmen, die erklärbare, reproduzierbare und prüfbare Prognosen für Aktien, Indizes, Kryptowährungen und weitere Instrumente benötigen, die die hochgeladenen Daten abdecken.' },
    { q: 'Für wen ist Previsio gedacht?', a: 'Typische Nutzer sind: quantitative Analysten und Forscher, die einen robusten Ensemble-Benchmark benötigen; Portfoliomanager, die Prognosen mit kalibrierten Prognoseintervallen benötigen; Finanzberatungsunternehmen, die periodische Kundenberichte erstellen; Family Offices und Wealth Manager, die ihre Investitionsthesen dokumentieren; Risikomanager, die explizite vorausschauende Wahrscheinlichkeitsverteilungen wollen. Es ist kein automatisiertes Handelstool und kein Robo-Advisor.' },
    { q: 'Wie läuft eine Prognose in der Praxis ab?', a: 'Wenn eine Prognose gestartet wird, führt die Engine eine 9-stufige Pipeline aus: Datenakquisition und -bereinigung; Kontext-Auflösung (Marktkalender, Horizont, Regime); Modell-Backtest und Gewichtung; parallele Modellausführung; Bewertung von Prognoseintervallen mit Eignungsprüfungen; Genauigkeitsmetriken und Diagnostik; Payload-Montage; deterministische Konsistenzprüfungen; Berichtserstellung (Kunden-DOCX und -HTML und/oder interner Validierungsbericht). Der Fortschritt ist in Echtzeit über einen Live-Stream direkt in der Oberfläche sichtbar.' },
    { q: t('faq_duration_q'), a: 'Die Dauer hängt von der Hardware, dem Horizont, dem Rechenprofil, der Menge des Verlaufs und den zugelassenen Modellen ab. Der Fortschritt wird in Echtzeit in der Oberfläche angezeigt.' },
    { q: 'Welche Modelle verwendet Previsio?', a: 'Das Ensemble kann je nach Horizont und Mindestdatenanforderungen bis zu acht wählbare Prognosemodelle kombinieren: SARIMA (statistisch, Log-Return); Prophet (Facebook additiv, Log-Preis); TBATS (mehrfache Saisonalität, Log-Preis); ETS (exponentielles Glätten, Log-Preis); Theta (SES mit Drift, Log-Preis); LightGBM (Gradient Boosting, Log-Return); CatBoost (Gradient Boosting, Log-Return); NBEATS (Deep Learning via Darts, Log-Return).' },
    { q: 'Sind Prognosen reproduzierbar?', a: "Reproduzierbarkeit ist ein Entwicklungsziel. Vergleichbare Ergebnisse erfordern dieselben Daten, denselben Datenstichtag, dieselben Parameter, dieselbe Engine-Version und eine kompatible Abhängigkeits- und Ausführungsumgebung. Numerische Unterschiede zwischen Umgebungen sind möglich; identische Ergebnisse werden nicht garantiert." },
    { q: 'Was wird am Ende einer Prognose produziert?', a: 'Je nach gewähltem Berichtsmodus erstellt Previsio ein Kundenpaket — einen institutionellen DOCX-Bericht (Tabellen, Metriken und Diagramme, bereit zum Versand oder Archivieren) und einen interaktiven HTML-Bericht mit denselben Ergebnissen —, einen separaten internen Validierungsbericht oder beides. Kundenberichte zeigen die berechneten Ergebnisse; technische Diagnosen verbleiben im internen Bericht. Diagramme enthalten ausschließlich die echte historische Reihe und die tatsächlich berechneten Prognosen.' },
    { q: 'Sind Previsios Prognosen Anlageberatung?', a: "Previsio dient der quantitativen Analyse, nicht der personalisierten Anlageberatung oder Kauf-, Verkaufs- oder Halteanweisungen. Prognosen sind statistische Schätzungen, keine Garantien. Die Verbreitung von Ergebnissen kann je nach Inhalt, Empfängern und Kontext regulatorische Pflichten auslösen; ein Haftungsausschluss bestimmt nicht ihre rechtliche Einordnung." },
    { q: 'Wie genau sind die Prognosen?', a: 'Die Genauigkeit variiert je nach Asset, Marktregime, Horizont, Qualität der verfügbaren Historie und Stabilität des zugrunde liegenden Prozesses. Das System verspricht keine Genauigkeit: es berichtet die tatsächlich beobachteten Backtest-Metriken für dieses Modell, auf diesem Ticker, in diesem Regime. Auf kurzen Horizonten und in stationären Regimen sind Prognosen zuverlässiger; auf langen Horizonten oder in volatilen Märkten wächst die Unsicherheit und die Intervalle weiten sich entsprechend aus.' },
    { q: 'Welche Lizenztypen gibt es?', a: "Kontaktieren Sie previsio.quant@gmail.com zur Abstimmung der Desktop-Lizenz, zugelassenen Geräte und Nutzer sowie Nutzungsgrenzen. Enterprise- oder Integrationsanforderungen werden gesondert geprüft und nicht als bereits verfügbare Standardleistungen dargestellt." }]

  };
  const items = faqByLang[lang] || faqByLang.en;
  const [open, setOpen] = useState(0);
  return (
    <section id="faq">
      <div className="container">
        <Reveal className="section-head" style={{ margin: '0 auto 56px', textAlign: 'center' }}>
          <span className="eyebrow no-rule" style={{ justifyContent: 'center' }}>{t('faq_eyebrow')}</span>
          <h2 className="display" style={{ fontSize: 'clamp(28px, 3.4vw, 44px)', margin: '14px auto 0' }}>
            {t('faq_h2')}
          </h2>
        </Reveal>
        <div className="faq">
          {items.map((it, i) =>
          <div key={it.q} className={`faq-item ${open === i ? 'open' : ''}`}>
              <div className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                <h4>{it.q}</h4>
                <span className="toggle">+</span>
              </div>
              <div className="faq-a"><div className="faq-a-inner">{it.a}</div></div>
            </div>
          )}
        </div>
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <a href="faq.html" className="btn btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            {{ en: 'See all questions', it: 'Tutte le domande', fr: 'Toutes les questions', de: 'Alle Fragen' }[lang]}
            <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>);

}

/* ============================================================
   ABOUT FOUNDER
   ============================================================ */
function AboutFounder() {
  const { lang } = useLanguage();
  const isIt = lang === 'it';
  const isFr = lang === 'fr';
  const isDe = lang === 'de';

  const bio = {
    en: "My name is Fabrizio Midaglia and I founded Previsio, taking on directly both the product vision and its functional architecture. I created Previsio to turn quantitative analysis of financial markets into something clearer and more structured — a tool professionals can use to assess data, models and scenarios quickly and reliably. I bring to this project a background in Business Analytics for Management at LIUC Business University, with a focus on financial analysis, statistical modelling and AI-assisted software development. My goal is to build a solid, transparent and professional platform, able to generate automated reports and support the decision-making process without ever substituting the judgment of the analyst or the portfolio manager.",
    it: "Mi chiamo Fabrizio Midaglia e ho fondato Previsio, occupandomi direttamente della visione di prodotto e della sua architettura funzionale. Ho creato Previsio per trasformare l’analisi quantitativa dei mercati finanziari in uno strumento più chiaro e strutturato — pensato per professionisti che hanno bisogno di valutare dati, modelli e scenari in modo rapido e affidabile. Porto in questo percorso una formazione in Business Analytics for Management alla LIUC Business University, con un focus su analisi finanziaria, modellistica statistica e sviluppo software assistito da AI. Il mio obiettivo è costruire una piattaforma solida, trasparente e professionale, capace di generare report automatici e supportare il processo decisionale senza sostituirsi al giudizio dell’analista o del gestore.",
    fr: "Je m’appelle Fabrizio Midaglia et j’ai fondé Previsio, en prenant en charge directement la vision produit et son architecture fonctionnelle. J’ai créé Previsio pour transformer l’analyse quantitative des marchés financiers en un outil plus clair et plus structuré — pensé pour des professionnels qui doivent évaluer données, modèles et scénarios rapidement et de façon fiable. J’apporte à ce projet une formation en Business Analytics for Management à la LIUC Business University, avec un accent sur l’analyse financière, la modélisation statistique et le développement logiciel assisté par IA. Mon objectif est de construire une plateforme solide, transparente et professionnelle, capable de générer des rapports automatiques et de soutenir la prise de décision sans jamais se substituer au jugement de l’analyste ou du gérant.",
    de: "Mein Name ist Fabrizio Midaglia und ich habe Previsio gegründet, wobei ich mich direkt um die Produktvision und die funktionale Architektur kümmere. Ich habe Previsio geschaffen, um die quantitative Analyse der Finanzmärkte in ein klareres, strukturierteres Werkzeug zu verwandeln — gedacht für Fachleute, die Daten, Modelle und Szenarien schnell und verlässlich bewerten müssen. Ich bringe in dieses Projekt eine Ausbildung in Business Analytics for Management an der LIUC Business University ein, mit Fokus auf Finanzanalyse, statistische Modellierung und KI-gestützte Softwareentwicklung. Mein Ziel ist es, eine solide, transparente und professionelle Plattform aufzubauen, die automatisierte Berichte erstellen und den Entscheidungsprozess unterstützen kann, ohne je das Urteil des Analysten oder Portfoliomanagers zu ersetzen."
  };
  const teamLabel = { en: 'Development methodology', it: 'Metodologia di sviluppo', fr: 'Méthodologie de développement', de: 'Entwicklungsmethodik' };
  const teamTitle = {
  en: 'AI-assisted engineering, deterministic quantitative outputs.',
  it: 'Sviluppo assistito da AI, output quantitativi deterministici.',
  fr: 'Développement assisté par IA, sorties quantitatives déterministes.',
  de: 'KI-gestützte Entwicklung, deterministische quantitative Outputs.'
};
  const teamIntro = {
    en: "AI tools are used as engineering support for development, technical review and documentation. Forecasts, probabilities, metrics and calculations are produced by Previsio’s quantitative engine, not by generative AI. Every number in a report is traceable to the engine’s calculation and audit trail.",
    it: "Gli strumenti AI vengono utilizzati come supporto ingegneristico per sviluppo, revisione tecnica e documentazione. Forecast, probabilità, metriche e calcoli sono prodotti dal motore quantitativo di Previsio, non da AI generativa. Ogni numero di un report è riconducibile al calcolo del motore e al relativo audit trail.",
    fr: "Les outils d’IA sont utilisés comme support d’ingénierie pour le développement, la revue technique et la documentation. Les prévisions, probabilités, métriques et calculs sont produits par le moteur quantitatif de Previsio, et non par l’IA générative. Chaque chiffre d’un rapport est rattachable au calcul du moteur et à son audit trail.",
    de: "KI-Tools werden als Engineering-Unterstützung für Entwicklung, technische Prüfung und Dokumentation eingesetzt. Forecasts, Wahrscheinlichkeiten, Kennzahlen und Berechnungen werden von der quantitativen Engine von Previsio erzeugt, nicht von generativer KI. Jede Zahl in einem Bericht ist auf die Berechnung der Engine und ihren Audit Trail zurückführbar."
  };
  const l = lang in bio ? lang : 'en';

  const aiColleagues = null; // replaced by single unified card



  return (
    <section id="about">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{isIt ? 'Il fondatore' : isFr ? 'Le fondateur' : isDe ? 'Der Gründer' : 'The founder'}</span>
          <h2 className="display" style={{ fontSize: 'clamp(30px, 4vw, 48px)' }}>
            {isIt ? 'Visione, prodotto e architettura quantitativa.' : isFr ? 'Vision, produit et architecture quantitative.' : isDe ? 'Vision, Produkt und quantitative Architektur.' : 'Vision, product and quantitative architecture.'}
          </h2>
        </Reveal>

        <div className="about-grid">
          {/* ── LEFT: photo + certs ── */}
          <Reveal variant="left">
            <div className="about-photo-wrap">
              <div className="about-photo-card">
                <img
                  src={window.__resources && window.__resources.fabrizioPhoto || 'assets/fabrizio-midaglia.png'}
                  alt="Fabrizio Midaglia"
                  className="about-photo-img"
                  style={{ objectPosition: 'center 10%' }} />
                
                <div className="about-photo-name">Fabrizio Midaglia</div>
              </div>


            </div>
          </Reveal>

          {/* ── RIGHT: bio + AI team ── */}
          <div>
            <Reveal>
              <ExpandableText
                text={bio[l]}
                lines={3}
                className="about-bio"
                wrapperStyle={{ marginBottom: 32 }} />
              
            </Reveal>

            <Reveal delay="1">
              <div className="about-team-card">
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--gold-primary)', letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: 8 }}>
                  {teamLabel[l]}
                </div>
                <div style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-main)', marginBottom: 10 }}>
                  {teamTitle[l]}
                </div>
                <p style={{ fontSize: 13.5, color: 'var(--text-muted)', margin: '0 0 22px', lineHeight: 1.65 }}>
                  {teamIntro[l]}
                </p>
                <div className="about-ai-grid" style={{ gridTemplateColumns: '1fr' }}>
                  <div className="about-ai-card" style={{ background: 'rgba(212,175,55,0.06)', borderColor: 'rgba(212,175,55,0.22)' }}>
                    <div className="about-ai-header" style={{ display: 'block' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="about-ai-dot" style={{ background: '#D4AF37', boxShadow: '0 0 8px rgba(212,175,55,0.55)' }}></span>
              <span className="about-ai-name">
                {{ en: 'AI-assisted engineering under human control', it: 'Ingegneria assistita da AI sotto controllo umano', fr: 'Ingénierie assistée par IA sous contrôle humain', de: 'KI-gestütztes Engineering unter menschlicher Kontrolle' }[lang]}
              </span>
            </span>
          </div>
          <div className="about-ai-role" style={{ color: 'var(--gold-primary)', marginTop: 10 }}>
                      {{ en: 'QUANTITATIVE ENGINE · HUMAN VALIDATION · NO AI-GENERATED NUMBERS', it: 'MOTORE QUANTITATIVO · VALIDAZIONE UMANA · NESSUN NUMERO GENERATO DALL’AI', fr: 'MOTEUR QUANTITATIF · VALIDATION HUMAINE · AUCUN CHIFFRE GÉNÉRÉ PAR L’IA', de: 'QUANTITATIVE ENGINE · MENSCHLICHE VALIDIERUNG · KEINE KI-GENERIERTEN ZAHLEN' }[lang]}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>);

}

/* ============================================================
   EXPANDABLE TEXT — 3-line preview + '+' toggle
   ============================================================ */
function ExpandableText({ text, lines = 3, className, style, wrapperStyle }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div style={wrapperStyle}>
      <p
        className={className}
        style={{
          ...style,
          margin: 0,
          ...(expanded ? {} : {
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: lines,
            WebkitBoxOrient: 'vertical'
          })
        }}>
        
        {text}
      </p>
      <button
        onClick={() => setExpanded((v) => !v)}
        style={{
          marginTop: 10,
          background: 'transparent',
          border: '1px solid rgba(212,175,55,0.38)',
          color: 'var(--gold-primary)',
          width: 24,
          height: 24,
          borderRadius: '50%',
          cursor: 'pointer',
          fontSize: 15,
          lineHeight: 1,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 0,
          transition: 'all 0.2s ease',
          fontFamily: 'var(--font-mono)',
          fontWeight: 700,
          flexShrink: 0
        }}
        onMouseEnter={(e) => {e.currentTarget.style.background = 'rgba(212,175,55,0.14)';e.currentTarget.style.borderColor = 'var(--gold-primary)';}}
        onMouseLeave={(e) => {e.currentTarget.style.background = 'transparent';e.currentTarget.style.borderColor = 'rgba(212,175,55,0.38)';}}
        aria-label={expanded ? 'Mostra meno' : 'Mostra tutto'}>
        
        {expanded ? '\u2212' : '+'}
      </button>
    </div>);

}

/* ============================================================
   WHAT'S NEXT — roadmap teaser
   ============================================================ */
function WhatsNext() {
  const { lang, t } = useLanguage();
  const items = t('whats_next_items');

  return (
    <section id="whats-next" style={{
      padding: '120px 0 100px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* subtle grid bg */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 40px', position: 'relative' }}>

        {/* header */}
        <Reveal>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 13,
              letterSpacing: '0.2em',
              color: 'var(--gold-primary)',
              textTransform: 'uppercase',
              border: '1px solid var(--border-gold)',
              padding: '4px 12px',
              borderRadius: 4
            }}>
              {t('whats_next_label')}
            </div>
            <div style={{
              height: 1,
              flex: 1,
              background: 'linear-gradient(90deg, var(--border-gold) 0%, transparent 100%)'
            }} />
          </div>
        </Reveal>

        <Reveal delay="1">
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 38,
            fontWeight: 300,
            color: 'var(--text-primary)',
            margin: '0 0 56px',
            lineHeight: 1.2,
            letterSpacing: '-0.01em'
          }}>
            {t('whats_next_subtitle')}
          </p>
        </Reveal>

        {/* cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
          {items.map((item, i) =>
          <Reveal key={i} delay={String(i + 1)} variant="up">
              <div style={{
              background: 'rgba(212,175,55,0.04)',
              border: '1px solid var(--border-gold)',
              borderRadius: 12,
              padding: '32px 28px',
              position: 'relative',
              overflow: 'hidden',
              transition: 'background 0.3s, border-color 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(212,175,55,0.08)';
              e.currentTarget.style.borderColor = 'var(--gold-primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(212,175,55,0.04)';
              e.currentTarget.style.borderColor = 'var(--border-gold)';
            }}>
              
                {/* status badge */}
                <div style={{
                position: 'absolute',
                top: 16,
                right: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                letterSpacing: '0.12em',
                color: 'var(--gold-primary)',
                textTransform: 'uppercase'
              }}>
                  <span style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: 'var(--gold-primary)',
                  boxShadow: '0 0 6px var(--gold-primary)',
                  animation: 'pulse-dot 2s ease-in-out infinite'
                }} />
                  {t('whats_next_status')}
                </div>

                {/* tag */}
                <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                letterSpacing: '0.15em',
                color: 'var(--text-faint)',
                textTransform: 'uppercase',
                marginBottom: 8
              }}>
                  {item.tag}
                </div>

                {/* title */}
                <div style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 20,
                fontWeight: 500,
                color: 'var(--text-primary)',
                marginBottom: 12,
                lineHeight: 1.3
              }}>
                  {item.title}
                </div>

                {/* body */}
                <ExpandableText
                text={item.body}
                lines={3}
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: 14,
                  color: 'var(--text-muted)',
                  lineHeight: 1.7
                }} />
              
              </div>
            </Reveal>
          )}

          {/* placeholder "more coming" card */}
          <Reveal delay="2" variant="up">
            <div style={{
              border: '1px dashed rgba(212,175,55,0.2)',
              borderRadius: 12,
              padding: '32px 28px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              minHeight: 200,
              color: 'var(--text-faint)'
            }}>
              <div style={{ fontSize: 28, opacity: 0.4 }}>···</div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                textAlign: 'center',
                opacity: 0.5
              }}>{{ en: 'More coming soon', it: 'Altre novità in arrivo', fr: 'D\'autres nouveautés bientôt', de: 'Weitere Neuheiten folgen' }[lang]}</div>
            </div>
          </Reveal>
        </div>

      </div>

      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.7); }
        }
      `}</style>
    </section>);

}

/* ============================================================
   FINAL CTA — links to Request page
   ============================================================ */
function FinalCTA() {
  const { lang } = useLanguage();
  const l = ['en', 'it', 'fr', 'de'].includes(lang) ? lang : 'en';

  const copy = {
    eyebrow: { en: 'Get started', it: 'Inizia ora', fr: 'Commencer', de: 'Loslegen' },
    h2: {
      en: <>Ready to see what <em>Previsio</em> can do?</>,
      it: <>Pronti a scoprire cosa può fare <em>Previsio</em>?</>,
      fr: <>Prêt à découvrir ce que <em>Previsio</em> peut faire ?</>,
      de: <>Bereit zu sehen, was <em>Previsio</em> kann?</>
    },
    lede: {
      en: 'Request the full technical documentation or try the platform with a free trial — same environment, same features, real data.',
      it: 'Richiedete la documentazione tecnica completa o provate la piattaforma con una prova gratuita — stesso ambiente, stesse funzionalità, dati reali.',
      fr: 'Demandez la documentation technique complète ou essayez la plateforme avec un essai gratuit — même environnement, mêmes fonctionnalités, données réelles.',
      de: 'Fordern Sie die vollständige technische Dokumentation an oder testen Sie die Plattform mit einer kostenlosen Testphase — gleiche Umgebung, gleiche Funktionen, echte Daten.'
    },
    btnDocs: { en: 'Request documentation', it: 'Richiedi documentazione', fr: 'Demander la documentation', de: 'Dokumentation anfordern' },
    btnTrial: { en: 'Request a free trial', it: 'Richiedi la prova gratuita', fr: 'Demander un essai gratuit', de: 'Kostenlose Testphase anfordern' },
    trialBadges: {
      live: { en: '3 × Live Forecast', it: '3 × Forecast Live', fr: '3 × Prévision Live', de: '3 × Live-Prognose' },
      portfolio: { en: '1 × Portfolio Mode', it: '1 × Modalità Portfolio', fr: '1 × Mode Portfolio', de: '1 × Portfolio-Modus' },
      sim: { en: '1 × Time Travel', it: '1 × Time Travel', fr: '1 × Time Travel', de: '1 × Time Travel' }
    },
    checklist: {
      en: [],
      it: [],
      fr: [],
      de: []
    },
    note: {
      en: 'Full platform access · Same environment as paying clients · Licence key within 1 business day',
      it: 'Accesso completo alla piattaforma · Stesso ambiente dei clienti paganti · Chiave di licenza entro 1 giorno lavorativo',
      fr: 'Accès complet à la plateforme · Même environnement que les clients payants · Clé de licence sous 1 jour ouvrable',
      de: 'Voller Plattformzugang · Gleiche Umgebung wie zahlende Kunden · Lizenzschlüssel innerhalb von 1 Werktag'
    }
  };

  const badgeColors = {
    live: { color: '#D4AF37', bg: 'rgba(212,175,55,0.06)', border: 'rgba(212,175,55,0.25)' },
    portfolio: { color: '#6ec8f5', bg: 'rgba(110,200,245,0.06)', border: 'rgba(110,200,245,0.25)' },
    sim: { color: '#ffc107', bg: 'rgba(255,193,7,0.06)', border: 'rgba(255,193,7,0.25)' }
  };

  return (
    <section id="cta">
      <div className="container">
        <Reveal className="section-head" style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
          <span className="eyebrow no-rule" style={{ justifyContent: 'center' }}>{copy.eyebrow[l]}</span>
          <h2 className="display" style={{ fontSize: 'clamp(30px, 4vw, 48px)' }}>{copy.h2[l]}</h2>
          <p className="lede" style={{ margin: '0 auto' }}>{copy.lede[l]}</p>
        </Reveal>

        <Reveal variant="scale">
          <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center' }}>

            {/* What you get from the trial */}
            <div style={{ display: 'grid', gap: 10, margin: '0 auto 32px', maxWidth: 420, textAlign: 'left' }}>
              {copy.checklist[l].map((item) =>
              <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <span style={{
                  width: 20, height: 20, borderRadius: 4, flexShrink: 0, marginTop: 2,
                  border: '1px solid rgba(212,175,55,0.35)',
                  background: 'rgba(212,175,55,0.07)',
                  display: 'grid', placeItems: 'center',
                  color: 'var(--gold-primary)', fontSize: 13, fontWeight: 700
                }}>✓</span>
                  <span style={{ fontSize: 14, color: 'var(--text-main)', lineHeight: 1.55 }}>{item}</span>
                </div>
              )}
            </div>
            {/* Two CTA buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14, marginBottom: 28 }}>
              <a className="btn btn-ghost" href="Request.html#docs" style={{ minWidth: 220 }}>
                <span style={{ color: 'var(--gold-primary)' }}>◰</span>
                {copy.btnDocs[l]}
                <span className="arrow">→</span>
              </a>
              <a className="btn btn-gold" href="Request.html#trial" style={{ minWidth: 220 }}>
                {copy.btnTrial[l]}
                <span className="arrow">→</span>
              </a>
            </div>

            {/* Trial badges */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
              {['live', 'portfolio', 'sim'].map((k) =>
              <span key={k} style={{
                fontFamily: 'var(--font-mono)', fontSize: 13, letterSpacing: '0.14em',
                textTransform: 'uppercase', padding: '5px 14px',
                border: '1px solid ' + badgeColors[k].border, borderRadius: 'var(--radius-sm)',
                color: badgeColors[k].color, background: badgeColors[k].bg
              }}>{copy.trialBadges[k][l]}</span>
              )}
            </div>

            {/* Note */}
            <p style={{
              fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-faint)',
              letterSpacing: '0.1em', textTransform: 'uppercase', lineHeight: 1.7, margin: 0
            }}>{copy.note[l]}</p>
          </div>
        </Reveal>
      </div>
    </section>);

}
/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  const { lang, t } = useLanguage();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h5>{{ en: 'Resources', it: 'Risorse', fr: 'Ressources', de: 'Ressourcen' }[lang]}</h5>
            <a href="Request.html#docs">{{ en: 'Methodology (DOCX)', it: 'Metodologia (DOCX)', fr: 'Méthodologie (DOCX)', de: 'Methodologie (DOCX)' }[lang]}</a>
            <a href="faq.html">FAQ</a>
            <a href="Request.html#trial">{{ en: 'Free trial', it: 'Prova gratuita', fr: 'Essai gratuit', de: 'Kostenlose Testphase' }[lang]}</a>
          </div>
          <div className="footer-col">
            <h5>{{ en: 'Company', it: 'Azienda', fr: 'Entreprise', de: 'Unternehmen' }[lang]}</h5>
            <a href="#about">{{ en: 'About', it: 'Chi siamo', fr: 'À propos', de: 'Über uns' }[lang]}</a>
            <a href="mailto:previsio.quant@gmail.com" style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>previsio.quant@gmail.com</a>
          </div>
          <div className="footer-col">
            <h5>{{ en: 'Legal', it: 'Legale', fr: 'Légal', de: 'Rechtliches' }[lang]}</h5>
            <a href="terms.html">{{ en: 'Terms of Use', it: 'Termini d\'uso', fr: 'Conditions d\'utilisation', de: 'Nutzungsbedingungen' }[lang]}</a>
            <a href="privacy.html">Privacy</a>
            <a href="eula.html">{{ en: 'EULA (License)', it: 'EULA (Licenza)', fr: 'EULA (Licence)', de: 'EULA (Lizenz)' }[lang]}</a>
          </div>
        </div>

        <div className="legal-block">
          {t('footer_disclaimer')}
        </div>

        <div className="footer-bottom">
          <span>© 2024–2026 Previsio · {{ en: 'All rights reserved.', it: 'Tutti i diritti riservati.', fr: 'Tous droits réservés.', de: 'Alle Rechte vorbehalten.' }[lang]}</span>
          <span className="mono" style={{ letterSpacing: '0.16em' }}>EN · IT · FR · DE</span>
        </div>
      </div>
    </footer>);

}

/* ============================================================
   PERFORMANCE SNAPSHOT — interactive horizon selector
   ============================================================ */
function PerformanceSnapshot() {
  const { t, lang } = useLanguage();

  /* Mean and median absolute percentage error of every saved test forecast with a known outcome, and how many
     forecasts are behind each value (research/errore_orizzonti_lunghi_20261225, medie_unite.csv). */
  const results = [
    { id: '1D', mape: 1.34, median: 0.89, n: 134587, label: { en: '1 day', it: '1 giorno', fr: '1 jour', de: '1 Tag' } },
    { id: '3D', mape: 2.36, median: 1.66, n: 117065, label: { en: '3 days', it: '3 giorni', fr: '3 jours', de: '3 Tage' } },
    { id: '1W', mape: 3.12, median: 2.18, n: 132313, label: { en: '1 week', it: '1 settimana', fr: '1 semaine', de: '1 Woche' } },
    { id: '2W', mape: 4.37, median: 3.20, n: 116247, label: { en: '2 weeks', it: '2 settimane', fr: '2 semaines', de: '2 Wochen' } },
    { id: '1M', mape: 6.27, median: 4.58, n: 145416, label: { en: '1 month', it: '1 mese', fr: '1 mois', de: '1 Monat' } },
    { id: '6W', mape: 8.06, median: 5.34, n: 70368, label: { en: '6 weeks', it: '6 settimane', fr: '6 semaines', de: '6 Wochen' } },
    { id: '2M', mape: 9.36, median: 6.88, n: 69795, label: { en: '2 months', it: '2 mesi', fr: '2 mois', de: '2 Monate' } },
    { id: '3M', mape: 12.67, median: 8.91, n: 218260, label: { en: '3 months', it: '3 mesi', fr: '3 mois', de: '3 Monate' } },
    { id: '4M', mape: 14.24, median: 9.92, n: 152402, label: { en: '4 months', it: '4 mesi', fr: '4 mois', de: '4 Monate' } },
    { id: '6M', mape: 16.19, median: 11.13, n: 63933, label: { en: '6 months', it: '6 mesi', fr: '6 mois', de: '6 Monate' } },
    { id: '1Y', mape: 24.13, median: 16.64, n: 61465, label: { en: '1 year', it: '1 anno', fr: '1 an', de: '1 Jahr' } },
    { id: '2Y', mape: 34.47, median: 24.29, n: 69450, label: { en: '2 years', it: '2 anni', fr: '2 ans', de: '2 Jahre' } },
    { id: '3Y', mape: 39.04, median: 26.89, n: 69228, label: { en: '3 years', it: '3 anni', fr: '3 ans', de: '3 Jahre' } },
    { id: '6Y', mape: 57.24, median: 38.30, n: 69653, label: { en: '6 years', it: '6 anni', fr: '6 ans', de: '6 Jahre' } },
    { id: '10Y', mape: 67.70, median: 47.21, n: 69440, label: { en: '10 years', it: '10 anni', fr: '10 ans', de: '10 Jahre' } }
  ];

  const locale = { en: 'en-US', it: 'it-IT', fr: 'fr-FR', de: 'de-DE' }[lang] || 'en-US';
  const percent = (v) => v.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + (lang === 'fr' || lang === 'de' ? '\u00a0%' : '%');
  const count = (v) => v.toLocaleString(locale, { useGrouping: 'always' });

  const labels = {
    error: { en: 'Mean error', it: 'Errore medio', fr: 'Erreur moyenne', de: 'Mittlerer Fehler' },
    median: { en: 'Median error', it: 'Errore mediano', fr: 'Erreur médiane', de: 'Medianfehler' },
    forecasts: { en: 'forecasts', it: 'previsioni', fr: 'prévisions', de: 'Prognosen' },
    download: { en: 'Download CSV', it: 'Scarica CSV', fr: 'Télécharger CSV', de: 'CSV herunterladen' }
  };
  const l = (k) => labels[k][lang] || labels[k]['en'];

  const downloadCSV = () => {
    const rows = [['Horizon', 'Mean Absolute % Error', 'Median Absolute % Error', 'Forecasts'], ...results.map((r) => [r.label.en, r.mape.toFixed(2) + '%', r.median.toFixed(2) + '%', r.n])];
    const blob = new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Previsio_Validation.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="validation">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{t('perf_eyebrow')}</span>
          <h2 className="display" style={{ fontSize: 'clamp(28px, 3.4vw, 44px)' }}>
            {t('perf_h2')}
          </h2>
          <p className="lede">{t('perf_lede')}</p>
        </Reveal>

        <Reveal>
          <div className="perf-grid">
            {results.map((r) =>
            <div key={r.id} style={{
              padding: '16px 18px',
              background: 'rgba(0,0,0,0.25)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 8
            }}>
                <div style={{ fontSize: 15, color: 'var(--gold-primary)', marginBottom: 10 }}>{r.label[lang] || r.label.en}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 18px' }}>
                  {[['error', r.mape], ['median', r.median]].map(([k, v]) =>
                <div key={k}>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{l(k)}</div>
                    <div style={{ fontSize: 22, fontWeight: 400, letterSpacing: '-0.01em', color: 'var(--text-main)' }}>{percent(v)}</div>
                  </div>
                )}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 8 }}>{count(r.n)} {l('forecasts')}</div>
              </div>
            )}
          </div>

          {/* Download CSV */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <button
              onClick={downloadCSV}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                fontFamily: 'var(--font-mono)', fontSize: 13, letterSpacing: '0.14em',
                padding: '9px 20px', borderRadius: 6,
                border: '1px solid var(--border-gold)',
                background: 'rgba(212,175,55,0.06)',
                color: 'var(--gold-primary)',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {e.currentTarget.style.background = 'rgba(212,175,55,0.12)';}}
              onMouseLeave={(e) => {e.currentTarget.style.background = 'rgba(212,175,55,0.06)';}}>
              
              ↓ {l('download')}
            </button>
          </div>

          <p className="perf-note" style={{ marginTop: 20 }}>{t('perf_note')}</p>
        </Reveal>
      </div>

      <style>{`
        #validation .perf-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; margin-bottom: 24px; }
        @media (max-width: 960px) { #validation .perf-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
        @media (max-width: 560px) { #validation .perf-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      `}</style>
    </section>);

}

/* ============================================================
   PREVISIO AI SUPPORT — floating chatbot
   Async backend: /api/chat/start  +  /api/chat/status/{job_id}
   Policy (enforced by the service): answers follow the language of the
   question (the language of the website when the question does not tell), use only public product information and never contain
   formulas — formula requests are redirected to the documentation page.
   ============================================================ */
const PX_DOCS_URL = 'Request.html#docs';
const PX_LANG_NAME = { en: 'English', it: 'Italian (italiano)', fr: 'French (français)', de: 'German (Deutsch)' };

const PX_COPY = {
  launcher: { en: 'AI Support', it: 'AI Support', fr: 'Support IA', de: 'KI-Support' },
  title: { en: 'PREVISIO Chatbot', it: 'Chatbot di PREVISIO', fr: 'Chatbot PREVISIO', de: 'PREVISIO Chatbot' },
  sub: { en: 'Models · forecasting · methodology · reports', it: 'Modelli · forecasting · metodologia · report', fr: 'Modèles · prévision · méthodologie · rapports', de: 'Modelle · Prognosen · Methodik · Berichte' },
  docsLink: { en: 'Request the technical documentation', it: 'Richiedi la documentazione tecnica', fr: 'Demander la documentation technique', de: 'Technische Dokumentation anfordern' },
  greeting: {
    en: 'Hello, I am the automatic assistant of PREVISIO. Ask me how the platform works: models, forecasts, prediction intervals and their reliability, probabilities, Portfolio Mode, reports, data files, licence.\n\nMy answers are generated by an AI from the public product information and can contain mistakes. I do not give formulas or investment advice, and I cannot see your application or your files. Please do not enter personal or confidential data.\n\nI keep in mind the last messages of this chat until you reload or leave the page. For a person, write to previsio.quant@gmail.com',
    it: 'Buongiorno, sono l\u2019assistente automatico di PREVISIO. Chiedetemi come funziona la piattaforma: modelli, previsioni, intervalli di predizione e loro affidabilità, probabilità, Portfolio Mode, report, file di dati, licenza.\n\nLe risposte sono generate da un\u2019intelligenza artificiale a partire dalle informazioni pubbliche sul prodotto e possono contenere errori. Non fornisco formule né consigli di investimento e non vedo la vostra applicazione o i vostri file. Non inserite dati personali o riservati.\n\nTengo conto degli ultimi messaggi di questa chat finché non ricaricate o lasciate la pagina. Per parlare con una persona scrivete a previsio.quant@gmail.com',
    fr: 'Bonjour, je suis l\u2019assistant automatique de PREVISIO. Demandez-moi comment fonctionne la plateforme : modèles, prévisions, intervalles de prédiction et leur fiabilité, probabilités, Portfolio Mode, rapports, fichiers de données, licence.\n\nMes réponses sont générées par une intelligence artificielle à partir des informations publiques sur le produit et peuvent contenir des erreurs. Je ne donne ni formules ni conseils en investissement, et je ne vois ni votre application ni vos fichiers. N\u2019indiquez pas de données personnelles ou confidentielles.\n\nJe tiens compte des derniers messages de ce chat jusqu\u2019à ce que vous rechargiez ou quittiez la page. Pour contacter une personne, écrivez à previsio.quant@gmail.com',
    de: 'Guten Tag, ich bin der automatische Assistent von PREVISIO. Fragen Sie mich, wie die Plattform funktioniert: Modelle, Prognosen, Prognoseintervalle und ihre Zuverlässigkeit, Wahrscheinlichkeiten, Portfolio Mode, Berichte, Datendateien, Lizenz.\n\nDie Antworten werden von einer künstlichen Intelligenz aus den öffentlichen Produktinformationen erzeugt und können Fehler enthalten. Ich gebe weder Formeln noch Anlageberatung und sehe weder Ihre Anwendung noch Ihre Dateien. Bitte geben Sie keine persönlichen oder vertraulichen Daten ein.\n\nIch berücksichtige die letzten Nachrichten dieses Chats, bis Sie die Seite neu laden oder verlassen. Für eine persönliche Antwort schreiben Sie an previsio.quant@gmail.com'
  },
  /* Questions of the FAQ, word for word: they get the FAQ answer at once. */
  suggestions: {
    en: ['Which models does Previsio use?', 'How is the reliability of the interval judged?', 'Are the reports written by an artificial intelligence?', 'Can I remove parts from a report that has already been generated?'],
    it: ['Quali modelli usa Previsio?', 'Come viene giudicata l’affidabilità dell’intervallo?', 'I report sono scritti da un’intelligenza artificiale?', 'Posso togliere delle parti da un report già generato?'],
    fr: ['Quels modèles utilise Previsio ?', 'Comment la fiabilité de l’intervalle est-elle jugée ?', 'Les rapports sont-ils rédigés par une intelligence artificielle ?', 'Puis-je retirer des parties d’un rapport déjà généré ?'],
    de: ['Welche Modelle verwendet Previsio?', 'Wie wird die Zuverlässigkeit des Intervalls beurteilt?', 'Werden die Berichte von einer künstlichen Intelligenz geschrieben?', 'Kann ich Teile aus einem bereits erstellten Bericht entfernen?']
  },
  suggestionsLabel: { en: 'Suggested questions', it: 'Domande suggerite', fr: 'Questions suggérées', de: 'Vorgeschlagene Fragen' },
  close: { en: 'Close', it: 'Chiudi', fr: 'Fermer', de: 'Schließen' },
  placeholder: { en: 'Write your question…', it: 'Scrivete la vostra domanda…', fr: 'Écrivez votre question…', de: 'Schreiben Sie Ihre Frage…' },
  send: { en: 'Send', it: 'Invia', fr: 'Envoyer', de: 'Senden' },
  loading: { en: 'Processing…', it: 'Elaborazione in corso…', fr: 'Traitement en cours…', de: 'Verarbeitung…' },
  formulaNote: {
    en: '**Formulas and mathematical notation are not provided in chat.** The complete specification — every equation, threshold and default — is in the official Previsio technical documentation, which you can request here: Request.html#docs',
    it: '**Le formule e la notazione matematica non vengono fornite in chat.** La specifica completa — ogni equazione, soglia e parametro — è contenuta nella documentazione tecnica ufficiale di Previsio, che potete richiedere qui: Request.html#docs',
    fr: '**Les formules et la notation mathématique ne sont pas fournies dans le chat.** La spécification complète — chaque équation, seuil et paramètre — figure dans la documentation technique officielle de Previsio, que vous pouvez demander ici : Request.html#docs',
    de: '**Formeln und mathematische Notation werden im Chat nicht bereitgestellt.** Die vollständige Spezifikation — jede Gleichung, jeder Schwellenwert und jeder Standardwert — steht in der offiziellen technischen Dokumentation von Previsio, die Sie hier anfordern können: Request.html#docs'
  },
  emptyAfterStrip: {
    en: 'That question is answered mathematically, and I do not provide formulas in chat.',
    it: 'La risposta a questa domanda è di natura matematica e in chat non fornisco formule.',
    fr: 'La réponse à cette question est de nature mathématique et je ne fournis pas de formules dans le chat.',
    de: 'Diese Frage wird mathematisch beantwortet, und im Chat gebe ich keine Formeln aus.'
  },
  errFailed: { en: 'I could not prepare an answer. Please try again shortly or write to previsio.quant@gmail.com', it: 'Non sono riuscito a preparare una risposta. Riprovate tra poco o scrivete a previsio.quant@gmail.com', fr: 'Je n\u2019ai pas pu préparer de réponse. Réessayez dans un instant ou écrivez à previsio.quant@gmail.com', de: 'Ich konnte keine Antwort erstellen. Bitte versuchen Sie es gleich noch einmal oder schreiben Sie an previsio.quant@gmail.com' },
  errBusy: { en: 'Too many questions at the moment. Please try again in a minute or write to previsio.quant@gmail.com', it: 'In questo momento le domande sono troppe. Riprovate tra un minuto o scrivete a previsio.quant@gmail.com', fr: 'Trop de questions en ce moment. Réessayez dans une minute ou écrivez à previsio.quant@gmail.com', de: 'Im Moment gibt es zu viele Anfragen. Bitte versuchen Sie es in einer Minute erneut oder schreiben Sie an previsio.quant@gmail.com' },
  errOffline: { en: 'The assistant cannot be reached at the moment. Please try again shortly or write to previsio.quant@gmail.com', it: 'L\u2019assistente non è raggiungibile in questo momento. Riprovate tra poco o scrivete a previsio.quant@gmail.com', fr: 'L\u2019assistant est injoignable pour le moment. Réessayez dans un instant ou écrivez à previsio.quant@gmail.com', de: 'Der Assistent ist derzeit nicht erreichbar. Bitte versuchen Sie es gleich noch einmal oder schreiben Sie an previsio.quant@gmail.com' }
};

const PX_FORMULA_ASK = /formul|equazion|equation|équation|gleichung|formel|latex|matematic|mathematic|mathématiq|mathematisch|derivazion|derivation|herleitung/i;
/* Only signs that mean a real formula: ×, →, ·, ± and ≤ are common in normal sentences and lists. */
const PX_MATH_CHARS = /[∑∏√∫∈∀∃αβγδεζηθκλμνξπρσςτφχψωΓΔΘΛΞΠΣΦΨΩ]|\S\s*=\s*\S|\^|_\{/;

/* The last exchanges that got an answer: they stay in the page and are sent with
   the next question, so that "and how long does it take?" can be understood. */
function pxRecentTurns(messages) {
  const turns = [];
  for (let i = 1; i < messages.length; i++) {
    if (messages[i].role === 'bot' && messages[i - 1].role === 'user') {
      turns.push({ question: messages[i - 1].text.slice(0, 300), answer: messages[i].text.slice(0, 700) });
    }
  }
  return turns.slice(-3);
}

/* Remove any formula the model produced anyway. Returns the cleaned text
   plus a flag telling the caller to append the documentation pointer. */
function pxStripFormulas(text) {
  if (!text) return { text: '', removed: false };
  let removed = false;
  let out = String(text);
  const drop = (re) => {out = out.replace(re, () => {removed = true;return ' ';});};
  drop(/\\begin\{[a-z*]+\}[\s\S]*?\\end\{[a-z*]+\}/gi);
  drop(/\\\[[\s\S]*?\\\]/g);
  drop(/\\\([\s\S]*?\\\)/g);
  drop(/\$\$[\s\S]*?\$\$/g);
  drop(/\$(?=[^$\n]*[\\^_={}])[^$\n]{1,200}\$/g); // never two amounts in dollars
  drop(/\\[a-zA-Z]+(?:\{[^{}]*\})*/g);
  out = out.split('\n').filter((line) => {
    const s = line.trim();
    if (!s) return true;
    if (!PX_MATH_CHARS.test(s)) return true;
    const words = s.split(/\s+/).filter((w) => /[a-zA-ZÀ-ÿ]{4,}/.test(w));
    if (words.length > 4) return true;
    removed = true;
    return false;
  }).join('\n');
  if (removed) {
    /* Tidy the prose left dangling around a removed formula. */
    out = out.split('\n').filter((line) => {
      const s = line.trim();
      if (!s) return true;
      if (!/^(dove|where|où|ou|wobei|con|mit|avec|with)\b/i.test(s)) return true;
      return s.split(/\s+/).length > 12;
    }).join('\n');
    out = out.replace(/:\s*(\n|$)/g, '.$1');
  }
  out = out.replace(/[ \t]{2,}/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  return { text: out, removed: removed };
}

/* Render untrusted chat text as React nodes; never generate HTML. */
function pxFormatAnswer(text) {
  const h = React.createElement;
  const inline = (value) => {
    const result = [];
    const tokens = /`([^`\n]+)`|\*\*([^*\n]+)\*\*|(https?:\/\/[^\s<>"'`)\]]+)|(Request\.html#docs)|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/gi;
    let end = 0;
    for (const match of value.matchAll(tokens)) {
      if (match.index > end) result.push(value.slice(end, match.index));
      const key = match.index;
      if (match[1] !== undefined) result.push(h('code', { key }, match[1]));
      else if (match[2] !== undefined) result.push(h('strong', { key }, match[2]));
      else if (match[3]) result.push(h('a', { key, href: match[3], target: '_blank', rel: 'noopener noreferrer' }, match[3]));
      else if (match[4]) result.push(h('a', { key, href: PX_DOCS_URL }, PX_DOCS_URL));
      else result.push(h('a', { key, href: 'mailto:' + match[5] }, match[5]));
      end = match.index + match[0].length;
    }
    if (end < value.length) result.push(value.slice(end));
    return result;
  };
  const out = [];
  let items = [];
  let tag = null;
  const flush = () => {
    if (tag) {
      out.push(h(tag, { key: out.length }, items));
      items = [];
      tag = null;
    }
  };
  for (const raw of String(text ?? '').split('\n')) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    const bullet = line.match(/^[-•*]\s+(.*)$/);
    const numbered = line.match(/^\d+[.)]\s+(.*)$/);
    if (bullet || numbered) {
      const next = bullet ? 'ul' : 'ol';
      if (tag !== next) flush();
      tag = next;
      items.push(h('li', { key: items.length }, inline((bullet || numbered)[1])));
    } else {
      flush();
      out.push(h('p', { key: out.length }, inline(line)));
    }
  }
  flush();
  return out;
}

function PrevisioChatBot() {
  const { lang } = useLanguage();
  const cl = ['en', 'it', 'fr', 'de'].includes(lang) ? lang : 'en';
  const c = (k) => PX_COPY[k][cl] || PX_COPY[k].en;
  const endpoint = 'https://predictive-ai-support-b775a0fc540c.herokuapp.com/api/chat';

  /* Strip any 'Fonti interne usate' / 'Riferimenti' trailing section and
     inline 'Fonte N' references the model may have produced. */
  const stripSources = (text) => {
    if (!text) return text;
    text = text.replace(
      /\n+\s*(?:\*\*|##+\s*|__|\*)?[\s]*(?:fonti(?:\s+interne(?:\s+usate)?)?|riferimenti|bibliografia|references|sources?\s+used)[\s]*(?:\*\*|__)?[\s]*[:\.\-]?\s*\n[\s\S]*$/i,
      '');
    text = text.replace(
      /\n*\s*(?:\*\*)?(?:fonti\s+interne\s+usate|fonti\s+usate|fonti\s+interne)(?:\*\*)?[\s]*:\s*[\s\S]*$/i,
      '');
    text = text.replace(/\[\s*fonte\s+\d+\s*\]/gi, '');
    text = text.replace(/\(\s*fonte\s+\d+\s*\)/gi, '');
    text = text.replace(/\bfonte\s+\d+\b/gi, '');
    text = text.replace(/[ \t]+\n/g, '\n');
    text = text.replace(/\n{3,}/g, '\n\n');
    return text.trim();
  };

  const [open, setOpen] = React.useState(false);
  const [input, setInput] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [messages, setMessages] = React.useState([]);
  const bodyRef = React.useRef(null);
  const inputRef = React.useRef(null);

  /* Greeting follows the site language: reset it whenever the language
     changes and no conversation has started yet. */
  React.useEffect(() => {
    setMessages((m) => m.length <= 1 ? [{ role: 'bot', text: PX_COPY.greeting[cl] || PX_COPY.greeting.en }] : m);
  }, [cl]);

  React.useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  React.useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current && inputRef.current.focus(), 80);
    }
  }, [open]);

  const pollJob = async (jobId) => {
    const maxAttempts = 120; // about 3 minutes
    let missing = 0;
    for (let i = 0; i < maxAttempts; i++) {
      await new Promise((r) => setTimeout(r, i < 4 ? 700 : 1500));
      let data;
      try {
        const res = await fetch(endpoint + '/status/' + jobId);
        if (res.status === 404 && ++missing >= 2) return { ok: false }; // the service restarted
        data = await res.json();
      } catch (e) {
        continue; // transient network error — keep polling
      }
      const status = data && data.status;
      if (status === 'completed') {
        return { ok: true, answer: data && (data.answer || data.response || '') || '' };
      }
      if (status === 'failed') {
        return { ok: false };
      }
    }
    return { ok: false, timeout: true };
  };

  const send = async (suggested) => {
    const question = (typeof suggested === 'string' ? suggested : input).trim();
    if (!question || busy) return;
    setInput('');
    setBusy(true);
    setMessages((m) => [...m, { role: 'user', text: question }, { role: 'loading', text: c('loading') }]);

    const replaceLoading = (msg) => {
      setMessages((m) => {
        const copy = m.slice();
        for (let i = copy.length - 1; i >= 0; i--) {
          if (copy[i].role === 'loading') {copy[i] = msg;break;}
        }
        return copy;
      });
    };

    try {
      const startRes = await fetch(endpoint + '/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: question,
          history: pxRecentTurns(messages),
          language: cl,
          lang: cl,
          response_language: PX_LANG_NAME[cl] || 'English',
          allow_formulas: false
        })
      });
      if (startRes.status === 429) {
        replaceLoading({ role: 'error', text: c('errBusy') });
        return;
      }
      if (!startRes.ok) throw new Error('start_failed');
      const startData = await startRes.json();
      const jobId = startData && startData.job_id;
      if (!jobId) throw new Error('no_job_id');

      const result = await pollJob(jobId);
      if (result.ok) {
        const cleaned = pxStripFormulas(stripSources(result.answer));
        let body = cleaned.text;
        if (!body) body = c('emptyAfterStrip');
        if ((cleaned.removed || PX_FORMULA_ASK.test(question)) && !body.includes(PX_DOCS_URL)) body = body + '\n\n' + c('formulaNote');
        replaceLoading({ role: 'bot', text: body });
      } else if (result.timeout) {
        replaceLoading({ role: 'error', text: c('errTimeout') });
      } else {
        replaceLoading({ role: 'error', text: c('errFailed') });
      }
    } catch (e) {
      replaceLoading({ role: 'error', text: c('errOffline') });
    } finally {
      setBusy(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <React.Fragment>
      <button
        type="button"
        className={'px-chat-launcher' + (open ? ' hidden' : '')}
        onClick={() => setOpen(true)}
        aria-label={c('title')}>

        <span className="px-chat-dot"></span>
        <span>{c('launcher')}</span>
      </button>

      {open &&
      <div className="px-chat-panel" role="dialog" aria-label={c('title')} lang={cl} onKeyDown={(e) => {if (e.key === 'Escape') setOpen(false);}}>
          <div className="px-chat-head">
            <div>
              <div className="px-chat-title">{c('title')}</div>
              <div className="px-chat-sub">{c('sub')}</div>
              <a className="px-chat-docs" href={PX_DOCS_URL}>{c('docsLink')}<span className="px-chat-docs-arrow">→</span></a>
            </div>
            <button
            type="button"
            className="px-chat-close"
            onClick={() => setOpen(false)}
            aria-label={c('close')}>

              ×
            </button>
          </div>

          <div className="px-chat-body" ref={bodyRef} role="log" aria-live="polite">
            {messages.map((m, i) =>
          m.role === 'bot' ?
          <div key={i} className="px-chat-msg bot rich">{pxFormatAnswer(m.text)}</div> :

          <div key={i} className={'px-chat-msg ' + m.role}>
                {m.role === 'loading' && <span className="px-chat-spinner"></span>}
                <span>{m.text}</span>
              </div>
          )}
            {messages.length <= 1 &&
          <div className="px-chat-suggestions" role="group" aria-label={c('suggestionsLabel')}>
                {c('suggestions').map((s) =>
            <button key={s} type="button" className="px-chat-suggestion" onClick={() => send(s)}>{s}</button>
            )}
              </div>
          }
          </div>

          <div className="px-chat-foot">
            <textarea
            ref={inputRef}
            className="px-chat-input"
            placeholder={c('placeholder')}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            rows={1}
            maxLength={1500}
            disabled={busy} />

            <button
            type="button"
            className="px-chat-send"
            onClick={() => send()}
            disabled={busy || !input.trim()}>

              {c('send')}
            </button>
          </div>
        </div>
      }
    </React.Fragment>);

}

/* ============================================================
   REPORT DOWNLOAD — Live + Portfolio mode
   ============================================================ */
function ReportDownload() {
  const { lang } = useLanguage();
  const rl = {
    eyebrow: { en: 'Reports', it: 'Report', fr: 'Rapports', de: 'Berichte' },
    title: { en: 'The final report', it: 'Il report finale', fr: 'Le rapport final', de: 'Der finale Bericht' },
    lede: { en: 'You never spend a minute writing it. The report is generated automatically at the end of every forecast — the same DOCX the platform produces, with the point forecast, model weights, diagnostics and every interval or probability that could be estimated. Requested outputs that cannot be estimated are identified as not estimable. Choose the mode that suits your workflow.', it: 'Non perdete un minuto a scriverlo. Il report viene generato automaticamente al termine di ogni previsione — lo stesso DOCX prodotto dalla piattaforma, con forecast puntuale, pesi dei modelli, diagnostica e ogni intervallo o probabilità che è stato possibile stimare. Gli output richiesti ma non stimabili vengono indicati come tali. Scegliete la modalità più adatta al vostro flusso di lavoro.', fr: 'Vous ne passez pas une minute à le rédiger. Le rapport est généré automatiquement à la fin de chaque prévision — le même DOCX produit par la plateforme, avec la prévision ponctuelle, les poids des modèles, les diagnostics et chaque intervalle ou probabilité qui a pu être estimé. Les sorties demandées mais non estimables sont signalées comme telles. Choisissez le mode adapté à votre workflow.', de: 'Sie verbringen keine Minute mit dem Schreiben. Der Bericht wird am Ende jeder Prognose automatisch erstellt — dasselbe DOCX, das die Plattform produziert, mit Punktprognose, Modellgewichten, Diagnostik und jedem Intervall oder jeder Wahrscheinlichkeit, die geschätzt werden konnten. Angeforderte, aber nicht schätzbare Ergebnisse werden als solche ausgewiesen. Wählen Sie den Modus, der zu Ihrem Workflow passt.' },
    chips: { en: ['Auto-generated', 'No manual report drafting', 'Every detail & statistic included'], it: ['Generato in automatico', 'Nessuna redazione manuale del report', 'Tutti i dettagli e le statistiche inclusi'], fr: ['Généré automatiquement', 'Aucune rédaction manuelle du rapport', 'Tous les détails et statistiques inclus'], de: ['Automatisch erstellt', 'Keine manuelle Berichtserstellung', 'Alle Details & Statistiken enthalten'] },
    live_title: { en: 'Live Mode', it: 'Modalità Live', fr: 'Mode Live', de: 'Live-Modus' },
    live_desc: { en: 'Forecast based on the most recent observation available in the selected dataset. Previsio does not provide its own live market data feed. Ideal for daily research and committee memos.', it: 'Previsione basata sull’ultima osservazione disponibile nel dataset selezionato. Previsio non fornisce un feed autonomo di dati di mercato. Ideale per la ricerca giornaliera e i memo per il comitato.', fr: 'Prévision basée sur la dernière observation disponible dans le jeu de données sélectionné. Previsio ne fournit pas son propre flux de données de marché en direct. Idéal pour la recherche quotidienne et les mémos de comité.', de: 'Prognose basierend auf der jüngsten verfügbaren Beobachtung im ausgewählten Datensatz. Previsio stellt keinen eigenen Live-Marktdatenfeed bereit. Ideal für tägliche Research und Komitee-Memos.' },
    portfolio_title: { en: 'Portfolio Mode', it: 'Modalità Portfolio', fr: 'Mode Portfolio', de: 'Portfolio-Modus' },
    portfolio_desc: { en: 'Consolidated view across multiple assets. Run the engine on your full portfolio and receive a single structured document.', it: 'Visione consolidata su più asset. Eseguite il motore sull\'intero portafoglio e ricevete un unico documento strutturato.', fr: 'Vue consolidée sur plusieurs actifs. Exécutez le moteur sur l\'ensemble de votre portefeuille et recevez un seul document structuré.', de: 'Konsolidierte Ansicht über mehrere Assets. Führen Sie die Engine auf Ihrem gesamten Portfolio aus und erhalten Sie ein einziges strukturiertes Dokument.' },
    download: { en: 'Request documentation', it: 'Richiedi documentazione', fr: 'Demander la documentation', de: 'Dokumentation anfordern' }
  };
  const t = (key) => rl[key][lang] || rl[key].en;

  const cardStyle = {
    padding: '32px 28px',
    display: 'grid',
    gap: 16,
    alignContent: 'start'
  };
  const iconBox = {
    width: 48, height: 48,
    border: '1px solid var(--border-gold)',
    borderRadius: 10,
    display: 'grid', placeItems: 'center',
    color: 'var(--gold-primary)',
    background: 'rgba(212,175,55,0.04)',
    fontSize: 20,
    flexShrink: 0
  };

  return (
    <section>
      <div className="container">
        <Reveal className="section-head" style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
          <span className="eyebrow no-rule" style={{ justifyContent: 'center' }}>{t('eyebrow')}</span>
          <h2 className="display" style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', marginTop: 14 }}>
            {t('title')}
          </h2>
          <p className="lede" style={{ margin: '14px auto 0', maxWidth: '58ch', textAlign: 'center' }}>
            {t('lede')}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 22 }}>
            {(rl.chips[lang] || rl.chips.en).map((ch, i) =>
            <span key={i} style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, letterSpacing: '0.06em', color: 'var(--gold-light)', background: 'rgba(212,175,55,0.06)', border: '1px solid var(--border-gold)', borderRadius: 999, padding: '6px 14px' }}>
                <span style={{ color: 'var(--gold-primary)' }}>✓</span> {ch}
              </span>
            )}
          </div>
        </Reveal>

        <div className="use-grid" style={{ maxWidth: 920, margin: '0 auto' }}>
          {/* Live Mode */}
          <Reveal delay={1} className="card" style={cardStyle}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={iconBox}>▶</div>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--gold-primary)', letterSpacing: '0.22em', textTransform: 'uppercase' }}>LIVE</div>
                <h3 style={{ fontSize: 18, fontWeight: 500, margin: 0, letterSpacing: '0.01em' }}>{t('live_title')}</h3>
              </div>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', margin: 0, lineHeight: 1.65 }}>{t('live_desc')}</p>
            <a href="Request.html#report-live" className="btn btn-gold" style={{ width: '100%', marginTop: 4 }}>
              {t('download')} · DOCX <span className="arrow">→</span>
            </a>
          </Reveal>

          {/* Portfolio Mode */}
          <Reveal delay={2} className="card" style={cardStyle}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={iconBox}>◫</div>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--gold-primary)', letterSpacing: '0.22em', textTransform: 'uppercase' }}>PORTFOLIO</div>
                <h3 style={{ fontSize: 18, fontWeight: 500, margin: 0, letterSpacing: '0.01em' }}>{t('portfolio_title')}</h3>
              </div>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', margin: 0, lineHeight: 1.65 }}>{t('portfolio_desc')}</p>
            <a href="Request.html#report-portfolio" className="btn btn-ghost" style={{ width: '100%', marginTop: 4 }}>
              {t('download')} · DOCX <span className="arrow">→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>);

}

/* ============================================================
   ADVANCED CAPABILITIES — Time Travel + Portfolio
   ============================================================ */
function AdvancedCapabilities() {
  const { lang } = useLanguage();
  const L = (o) => o[lang] || o.en;
  const a = {
    eyebrow: { en: 'Advanced capabilities', it: 'Funzionalità avanzate', fr: 'Capacités avancées', de: 'Erweiterte Funktionen' },
    h2: { en: 'Two advanced capabilities, one engine.', it: 'Due funzionalità avanzate, un unico motore.', fr: 'Deux capacités avancées, un seul moteur.', de: 'Zwei erweiterte Funktionen, eine Engine.' },
    lede: { en: 'Beyond the point forecast, Previsio adds two advanced tools: historical replay with Time Travel, and multi-asset risk analysis with Portfolio mode.', it: 'Oltre alla previsione puntuale, Previsio offre due strumenti avanzati: il replay storico con Time Travel e l\u2019analisi di rischio multi-asset con la modalità Portfolio.', fr: 'Au-delà de la prévision ponctuelle, Previsio ajoute deux outils avancés : le replay historique avec Time Travel, et l\u2019analyse de risque multi-actifs avec le mode Portfolio.', de: 'Über die Punktprognose hinaus bietet Previsio zwei erweiterte Werkzeuge: historisches Replay mit Time Travel und Multi-Asset-Risikoanalyse mit dem Portfolio-Modus.' }
  };
  return (
    <>
      <section id="advanced-capabilities" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Reveal className="section-head" style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
            <span className="eyebrow no-rule" style={{ justifyContent: 'center' }}>{L(a.eyebrow)}</span>
            <h2 className="display" style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>{L(a.h2)}</h2>
            <p className="lede" style={{ margin: '0 auto', maxWidth: '64ch', textAlign: 'center' }}>{L(a.lede)}</p>
          </Reveal>
        </div>
      </section>
      <TimeTravelSection />
      <PortfolioSection />
    </>);

}

/* ============================================================
   APP
   ============================================================ */
function App() {
  return (
    <LanguageProvider>
      <IntroSplash />
      <GlobalVideoBackground />
      <Nav />
      <Hero />
      <DashboardPreview />
      <ReportDownload />

      <ModelsPipeline />
      <Features />
      <AnalyticsSection />
      <Methodology />
      <AdvancedCapabilities />
      <PerformanceSnapshot />
      <UseCases />
      <DataPrivacy />
      <Trust />
      <DistributionAccess />
      <Pricing />
      <AboutFounder />
      <WhatsNext />
      <FinalCTA />
      <FAQ />
      <Footer />
      <PrevisioChatBot />
    </LanguageProvider>);

}

// Export App to window for tweaks wrapper
Object.assign(window, { App, LanguageProvider, useLanguage });

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
