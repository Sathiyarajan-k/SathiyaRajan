// Centralized academic research registry for /research/
window.PORTFOLIO_RESEARCH_META = {
    eyebrow: "RESEARCH & INNOVATION",
    heading: "Exploring Ideas. Advancing Technology.",
    description:
        "A showcase of academic research, technical investigations and experiments focused on solving meaningful computational problems."
};

window.PORTFOLIO_RESEARCH = [
    {
        id: "cong-moe",
        shortTitle: "ConG-MoE",
        fullTitle: "Contrastive & Discourse-Guided Mixture-of-Experts for Tanglish Sentiment Analysis",
        focus: "Mitigating Majority-Class Bias in Code-Mixed Tanglish Sentiment Classification.",
        status: "Research Project / Manuscript",
        description:
            "An academic research investigation addressing majority-class collapse in Tanglish sentiment classification. The proposed ConG-MoE v2 framework combines a class-weighted statistical classifier with discourse-based conjunction and emoji-conflict monitoring through a soft gating mechanism to improve minority-class sentiment recognition.",
        resources: {
            repoUrl: "https://github.com/Sathiyarajan-k/ConG-MoE",
            demoUrl: "https://huggingface.co/spaces/pragadheesh06/ConG-MoE",
            presentationUrl: "https://github.com/Sathiyarajan-k/ConG-MoE/blob/main/SIH_Presentation_ConG_MoE.pptx"
        },
        problem: {
            summary:
                "In imbalanced code-mixed sentiment datasets, standard classifiers often over-predict the dominant positive class—a failure mode known as majority-class collapse. Because majority samples dominate the test distribution, ordinary classification accuracy alone can appear high (~77.60%) while severely masking poor recall on minority classes such as Mixed-feelings (20.55%) and Unknown-state (21.66%).",
            challenges: [
                {
                    icon: "fas fa-language",
                    title: "Romanized Tamil & English Mixing",
                    detail: "Code-mixed Tanglish sentences switch fluidly between Tamil and English within a single utterance."
                },
                {
                    icon: "fas fa-spell-check",
                    title: "Inconsistent Spelling & Transliteration",
                    detail: "Informal Romanized spellings vary widely across speakers (e.g., elongated characters and phonetic variants)."
                },
                {
                    icon: "fas fa-puzzle-piece",
                    title: "Agglutinative Suffixes",
                    detail: "Tamil morphological suffixes attach to root words, expanding vocabulary sparsity for word-level models."
                },
                {
                    icon: "fas fa-smile",
                    title: "Sentiment-Carrying Emojis",
                    detail: "Emojis frequently carry or invert emotional intent beyond plain lexical tokens."
                },
                {
                    icon: "fas fa-balance-scale-right",
                    title: "Dual Polarity Within One Sentence",
                    detail: "Mixed-feelings comments express both positive and negative opinions in the same sentence."
                },
                {
                    icon: "fas fa-chart-area",
                    title: "Majority-Class Bias",
                    detail: "Dominant sentiment classes bias decision boundaries, causing minority samples to collapse into Positive predictions."
                }
            ]
        },
        methodology: {
            preprocessing: [
                "Emoji demojization",
                "Repeated character normalization",
                "Word uni/bigram TF-IDF",
                "Character n-gram features",
                "Class-weighted training"
            ],
            heads: [
                {
                    label: "Head 1",
                    title: "Statistical Base Classifier",
                    accent: "teal",
                    description:
                        "Class-weighted Logistic Regression using word and character-level TF-IDF features."
                },
                {
                    label: "Head 2",
                    title: "Conjunction Monitor",
                    accent: "blue",
                    description:
                        "Identifies sentiment reversals around adversative conjunctions such as aana, aanal and but."
                },
                {
                    label: "Head 3",
                    title: "Emoji-Conflict Monitor",
                    accent: "purple",
                    description:
                        "Detects conflicting sentiment between textual words and emoji signals."
                }
            ],
            softGating:
                "The specialist monitors influence the final prediction when the statistical base classifier has low confidence, allowing discourse and emoji-conflict cues to override majority-class bias without sacrificing fast CPU inference."
        },
        evaluation: {
            sourceNote: "Repository-reported experimental results on held-out test set",
            dataset: {
                total: "20,000",
                totalLabel: "Labelled Tanglish YouTube Comments",
                train: "15,000",
                trainLabel: "Training Comments",
                test: "5,000",
                testLabel: "Held-Out Test Comments",
                modelsCount: "5",
                modelsLabel: "Models Compared"
            },
            importantNote:
                "CNN + BiLSTM achieved higher raw accuracy (86.12%) and Macro-F1 (0.7578) than ConG-MoE v2 (77.48% accuracy, 0.6887 Macro-F1). ConG-MoE v2 prioritizes improved minority-class recognition (74.49% Mixed-feelings recall, 80.51% Unknown-state recall, 14.04% Mixed-to-Positive collapse) and efficient CPU inference (0.328 ms/comment, 15.50 s training) rather than claiming the best overall accuracy.",
            congMoeMetrics: [
                { label: "Accuracy", value: "77.48%", baseline: "Baseline: 77.60%" },
                { label: "Macro-F1", value: "0.6887", baseline: "Baseline: 0.5256" },
                { label: "Mixed-Feelings Recall", value: "74.49%", baseline: "Baseline: 20.55%" },
                { label: "Unknown-State Recall", value: "80.51%", baseline: "Baseline: 21.66%" },
                { label: "Mixed→Positive Collapse", value: "14.04%", baseline: "Baseline: 75.00%" },
                { label: "CPU Inference Latency", value: "0.328 ms", baseline: "per comment" },
                { label: "Training Time", value: "15.50 s", baseline: "CPU training" }
            ],
            models: [
                {
                    name: "TF-IDF + Logistic Regression",
                    tag: "Baseline",
                    accuracy: 77.60,
                    macroF1: 52.56,
                    macroF1Raw: "0.5256",
                    mixedRecall: 20.55,
                    unknownRecall: 21.66,
                    collapse: "75.00%",
                    latency: "0.007 ms",
                    trainTime: "1.15 s"
                },
                {
                    name: "BiLSTM",
                    tag: "Sequence Baseline",
                    accuracy: 78.86,
                    macroF1: 61.68,
                    macroF1Raw: "0.6168",
                    mixedRecall: 40.24,
                    unknownRecall: 40.07,
                    collapse: "43.84%",
                    latency: "0.555 ms",
                    trainTime: "140.88 s"
                },
                {
                    name: "CNN + BiLSTM",
                    tag: "Highest Raw Acc/F1",
                    accuracy: 86.12,
                    macroF1: 75.78,
                    macroF1Raw: "0.7578",
                    mixedRecall: 64.55,
                    unknownRecall: 72.20,
                    collapse: "28.42%",
                    latency: "1.987 ms",
                    trainTime: "204.18 s"
                },
                {
                    name: "ConG-Hybrid",
                    tag: "Weighted Neural",
                    accuracy: 69.30,
                    macroF1: 64.76,
                    macroF1Raw: "0.6476",
                    mixedRecall: 82.19,
                    unknownRecall: 77.62,
                    collapse: "8.73%",
                    latency: "1.870 ms",
                    trainTime: "370.52 s"
                },
                {
                    name: "ConG-MoE v2",
                    tag: "Proposed",
                    isProposed: true,
                    accuracy: 77.48,
                    macroF1: 68.87,
                    macroF1Raw: "0.6887",
                    mixedRecall: 74.49,
                    unknownRecall: 80.51,
                    collapse: "14.04%",
                    latency: "0.328 ms",
                    trainTime: "15.50 s"
                }
            ]
        },
        contributions: [
            {
                icon: "fas fa-search",
                title: "Majority-Class Collapse Analysis",
                description: "Investigation of majority-class collapse in code-mixed Tanglish sentiment classification."
            },
            {
                icon: "fas fa-network-wired",
                title: "Statistical + Discourse Specialists",
                description: "Combining class-weighted statistical classification with discourse-aware specialist monitors."
            },
            {
                icon: "fas fa-smile-beam",
                title: "Emoji-Conflict Detection",
                description: "Emoji-aware sentiment conflict detection between lexical words and demojized emoji signals."
            },
            {
                icon: "fas fa-chart-line",
                title: "Minority-Class Recall Gains",
                description: "Improved mixed-feelings (74.49% vs 20.55%) and unknown-state (80.51% vs 21.66%) recall over the TF-IDF baseline."
            },
            {
                icon: "fas fa-microchip",
                title: "CPU-Friendly Inference",
                description: "Fast 0.328 ms/comment CPU inference and 15.50 s training without requiring a GPU."
            }
        ],
        team: {
            authors: ["Pragadheeshwar D", "Sriram G S", "Cibi K", "Sathiyarajan K"],
            mentor: "Dr. Kannimuthu S",
            institution: "Department of Information Technology, Karpagam College of Engineering"
        },
        limitations: [
            "Manually curated Tamil adversative marker list.",
            "Trade-off between minority recall and overall accuracy.",
            "Other code-mixed languages require language-specific adaptation.",
            "Transformer models were not benchmarked."
        ],
        futureWork:
            "Automatic pivot lexicon learning and extension to multilingual Dravidian code-mixed datasets."
    }
];
