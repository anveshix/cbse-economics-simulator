// Flat ESLint config for a no-build, plain-<script>-tag codebase — every
// js/*.js file shares one global scope in the browser (see index.html's
// script order), so cross-file globals are declared explicitly below
// rather than using ES modules the app doesn't actually use.
const js = require('@eslint/js');

const appGlobals = {
    // The Living Economy (js/life-engine.js, js/life-worlds-*.js)
    LIFE_WORLDS: 'writable', B2: 'readonly', rupee: 'readonly', lifeT: 'readonly', lifeSvg: 'readonly', lifeCrowd: 'readonly',
    LIFE_INK: 'readonly', LIFE_MUTE: 'readonly', lifeRender: 'readonly', lifeBuildHub: 'readonly', lifeClose: 'readonly', lifeOpen: 'readonly',
    appMachine: 'readonly', suppressNextWhatChanged: 'writable',
    // Shared across js/*.js via plain <script> tags, in load order.
    // js/state-machine.js — explicit state machines (loaded first).
    createMachine: 'readonly', registerStateObserver: 'readonly', econsimState: 'readonly',
    onSimLeave: 'readonly', runSimLeaveHooks: 'readonly',
    appMachine: 'readonly', quizMachine: 'readonly', closeQuiz: 'readonly', quizView: 'readonly',
    paintScreen: 'readonly', predictGateMachine: 'readonly',
    PART_TITLES: 'readonly', CURRICULUM_NODES: 'readonly', partTitle: 'readonly',
    chapterTagText: 'readonly', findNode: 'readonly', validateCurriculum: 'readonly',
    Plotly: 'readonly',
    fmt: 'readonly', range: 'readonly', lineIntersect: 'readonly', seededRand: 'readonly',
    makeRandN: 'readonly', curveOffsetPoint: 'readonly', curvedPathD: 'readonly',
    flowLabelSVG: 'readonly', flowStreamSVG: 'readonly', plotlyDefaultLayout: 'readonly',
    styledAxisTitle: 'readonly', clamp: 'readonly', buildControls: 'readonly',
    applyControlVisibility: 'readonly', renderSimChart: 'readonly', renderSim: 'readonly',
    refreshChallenge: 'readonly', renderPractice: 'readonly', renderChallengeShell: 'readonly',
    describeWhatChanged: 'readonly', structuredWhatChanged: 'readonly',
    // js/transition-layer.js — the shared cause→effect layer, loaded
    // before sim-engine.js so the engine can call into it.
    diffMetrics: 'readonly', describeEffects: 'readonly', buildGhostTraces: 'readonly',
    // js/mima-context.js + js/mima-explain.js + js/mima-voice.js +
    // js/mima-ui.js — the Mima teaching-assistant layer.
    mimaSetSnapshot: 'readonly', mimaClearSnapshot: 'readonly', getMimaContext: 'readonly',
    mimaOnStateChanged: 'writable', mimaExplain: 'readonly', MimaVoice: 'readonly',
    mimaInitUI: 'readonly',
    // js/ai-tutor.js — the per-sim, rule-based "AI Tutor" side panel
    // (opt-in via sim.aiTutor). Reads sim-engine.js's own state globals
    // directly, the same way js/mima-ui.js reads `currentLang`.
    aiTutorOnRender: 'readonly', aiTutorOnSimSwitch: 'readonly',
    simEngineState: 'writable', prevSimResult: 'writable',
    renderDataLab: 'readonly', renderExplorer: 'readonly',
    // js/datalab-engine.js <-> js/live-graph.js (the draggable Statistics graphs).
    recomputeDataLab: 'readonly', dataLabRows: 'writable', dataLabValidate: 'readonly',
    renderLiveGraph: 'readonly', liveGraphAvailable: 'readonly', scenarioPicture: 'readonly', liveGraphSwitchHTML: 'readonly', liveGraphWireSwitch: 'readonly', lgDragging: 'writable',
    // js/flipbook.js (textbook pages beside a simulator's graph).
    flipbookAvailable: 'readonly', renderFlipbook: 'readonly', flipbookRestore: 'readonly', flipbookOnUpdate: 'readonly',
    cutawayMount: 'readonly', cutawayAvailable: 'readonly',
    // js/graph-lab-engine.js (mode: 'graphlab') + the Graph Lab sim files.
    renderGraphLab: 'readonly', fitPlotlyLayout: 'readonly', drawChartKey: 'readonly', bookRender: 'readonly', glShowGhost: 'writable', glState: 'writable',
    glSetVar: 'readonly', glVar: 'readonly', glRender: 'readonly',
    glLineSeg: 'readonly', GL_TERMS: 'readonly', glMoveShiftVerdict: 'readonly',
    glEsc: 'readonly', glSim: 'writable',
    // js/holo-mode.js — the immersive presentation layer over Graph Labs.
    holoAttach: 'readonly', holoUpdate: 'readonly',
    glLocalVerdict: 'readonly', glDiagramText: 'readonly', GL_DIAGRAM_HI: 'readonly', PART_TITLES_HI: 'readonly', UNIT_TITLES_HI: 'readonly', TOPIC_LABELS_HI: 'readonly', CHART_I18N_HI: 'readonly', DATALAB_ROWS_HI: 'readonly', translateChartText: 'readonly', localizeChart: 'readonly', localDefaultRows: 'readonly', localUnit: 'readonly', quizHindiLabels: 'readonly', predictChoiceLabel: 'readonly', glDisplayedState: 'readonly',
    // js/story-mode.js + the story answer keys in js/simulations_graphlab.js.
    storyRenderLauncher: 'readonly', storyContexts: 'readonly',
    GL_DEMAND_STORY_OPTIONS: 'readonly', glDemandStoryAnswer: 'readonly',
    GL_MARKET_STORY_OPTIONS: 'readonly', glMarketStoryAnswer: 'readonly',
    initPanelCollapse: 'readonly',
    // js/fit-pager.js, js/one-screen.js, js/progress.js.
    NodeFilter: 'readonly', ResizeObserver: 'readonly', lifeMachine: 'readonly',
    fitPager: 'readonly', fitPagerReset: 'readonly', fitPagerShow: 'readonly', fitPagerRefreshAll: 'readonly',
    homeUnitsRefresh: 'readonly', simUnits: 'readonly', dockRefresh: 'readonly', dockShow: 'readonly', osGraphDock: 'readonly', osNarrow: 'readonly', oneScreenInit: 'readonly',
    progressQuizDone: 'readonly', progressLifeDone: 'readonly', progressRender: 'readonly', progressLabStatus: 'readonly',
    loadPanelCollapsed: 'readonly', savePanelCollapsed: 'readonly', setPanelCollapsed: 'readonly',
    SIMS: 'writable',
    showScreen: 'readonly', openSim: 'readonly', applyLanguage: 'readonly',
    toggleLanguage: 'readonly', initApp: 'readonly', currentLang: 'writable',
    currentSim: 'writable', localize: 'readonly', simField: 'readonly', rebuildHomeGrids: 'readonly',
    QUIZ_BANK: 'writable', quizState: 'writable', generateQuiz: 'readonly', openQuiz: 'readonly',
    renderQuizQuestion: 'readonly', advanceQuiz: 'readonly', bloomLabel: 'readonly',
    quizShuffle: 'readonly', quizRandomState: 'readonly', quizLocalize: 'readonly',
    quizNumericOptions: 'readonly', normalizeQuizQuestion: 'readonly', shuffleQuizOptions: 'readonly',
    selectQuizAnswer: 'readonly', showQuizResult: 'readonly', BLOOM_LABELS: 'readonly',
    I18N_HI: 'writable', SIM_I18N_HI: 'writable', mergeSimTranslations: 'readonly', translateStaticUI: 'readonly',
    cardOptionOrder: 'readonly', hiPath: 'readonly', tEngine: 'readonly', controlLabel: 'readonly', dataLabColLabel: 'readonly',
    READINGS_I18N_HI: 'writable', translateReadings: 'readonly'
};

module.exports = [
    js.configs.recommended,
    {
        // Vendored third-party library — not ours to lint or fix.
        ignores: ['js/plotly.min.js']
    },
    {
        files: ['js/circular-flow-3d.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'module',
            globals: {
                window: 'readonly', document: 'readonly', console: 'readonly',
                setTimeout: 'readonly', performance: 'readonly', requestAnimationFrame: 'readonly',
                Float32Array: 'readonly'
            }
        },
        rules: {
            'no-unused-vars': ['warn', { args: 'none', varsIgnorePattern: '^_' }]
        }
    },
    {
        files: ['js/**/*.js'],
        ignores: ['js/plotly.min.js', 'js/circular-flow-3d.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'script',
            globals: {
                window: 'readonly', document: 'readonly', console: 'readonly',
                localStorage: 'readonly', sessionStorage: 'readonly', fetch: 'readonly', setTimeout: 'readonly',
                performance: 'readonly', requestAnimationFrame: 'readonly', cancelAnimationFrame: 'readonly', DOMParser: 'readonly',
                Event: 'readonly', location: 'readonly', navigator: 'readonly', history: 'readonly', Classroom: 'readonly',
                Blob: 'readonly', URL: 'readonly', FileReader: 'readonly', XMLSerializer: 'readonly', Image: 'readonly', MutationObserver: 'readonly', clearTimeout: 'readonly', setInterval: 'readonly', clearInterval: 'readonly',
                module: 'writable', require: 'readonly',
                ...appGlobals
            }
        },
        rules: {
            // Every js/*.js file is a classic <script> sharing one global scope, so a
            // top-level function/const is "unused" here but used by another file.
            // vars:'local' skips those; unused locals still warn.
            'no-unused-vars': ['warn', { vars: 'local', args: 'none', caughtErrors: 'none', varsIgnorePattern: '^_' }],
            'no-undef': 'error',
            'no-redeclare': ['error', { builtinGlobals: false }],
            'no-empty': ['warn', { allowEmptyCatch: true }]
        }
    },
    {
        files: ['tools/**/*.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'commonjs',
            globals: { require: 'readonly', module: 'writable', process: 'readonly', console: 'readonly', __dirname: 'readonly' }
        }
    }
];
