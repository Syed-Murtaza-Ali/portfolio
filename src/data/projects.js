const projects = [
    {
        id: 1,
        title: "MASTER: Market-Guided Stock Transformer (Reimplementation)",
        category: "Deep Learning",
        year: "2026",
        status: "Complete",

        tagline:
            "From-scratch PyTorch reimplementation of an AAAI 2024 stock-forecasting transformer, benchmarked against the paper's own results.",
        problem:
            "Published deep learning papers are hard to trust until someone actually rebuilds them — architectures described only in equations can hide implementation details that make or break real-world performance.",
        solution:
            "Reimplemented every component of the MASTER architecture (market-guided gating, intra-stock and inter-stock attention, temporal aggregation) directly from the paper's equations, then trained and validated it across multiple random seeds on the official CSI300/CSI800 datasets, with dedicated leakage tests confirming the attention mechanisms respect the paper's independence assumptions.",
        impact:
            "Reached 60-85% of the paper's published ranking-quality metrics (IC, RankIC) across both datasets, backed by a documented, evidence-based analysis of exactly where the performance gap comes from — an approximated backtest procedure, a smaller seed count, and a public-vs-private data pipeline difference — rather than an architectural bug.",

        technologies: ["Python", "PyTorch", "Transformers", "Quantitative Finance"],

        github: "https://github.com/Syed-Murtaza-Ali/Master-Reimplementation",
        demo: null,
        image: null,
    },

    {
        id: 2,
        title: "Customer Analytics & Strategic Intelligence: HUMNL vs MTL",
        category: "Data Analytics",
        year: "2026",
        status: "Complete",

        tagline:
            "Full-semester customer analytics research comparing two Pakistan Stock Exchange-listed media companies.",
        problem:
            "Media companies need to understand where customer value actually comes from — and where friction is quietly costing them retention — but that requires stitching financial, behavioral and competitive data into one coherent picture.",
        solution:
            "Applied a full customer analytics toolkit — financial outlook analysis, KPI estimation, RFM and CLV-based segmentation, persona development, journey mapping, and churn-risk modelling — to compare HUM Network Limited against Media Times Limited.",
        impact:
            "Found HUMNL's Gen Z digital segment carries a 138.7x CLV:CAC ratio despite losing value to avoidable technical friction, and that MTL's B2B revenue tripled year-over-year — leading to five prioritized, time-bound strategic recommendations across both companies.",

        technologies: ["Python", "Customer Analytics", "CLV Modeling", "Segmentation"],

        github: "https://github.com/Syed-Murtaza-Ali/HUMNL-MTL-Customer-Analytics",
        demo: null,
        image: null,
    },

    {
        id: 3,
        title: "Public Business Data Pipeline",
        category: "Data Engineering",
        year: "2026",
        status: "Complete",

        tagline:
            "A re-runnable pipeline that collects, cleans, de-duplicates and scores a contact dataset of Chicago marketing agencies from public sources.",
        problem:
            "Public business directories are inconsistent — different formats, missing fields, duplicates across sources — making it hard to build a reliable, ops-ready contact list without fabricating data.",
        solution:
            "Built a Python pipeline pulling from OpenStreetMap and Expertise.com, validating phone numbers and emails, de-duplicating records with a union-find matching approach, and scoring each record 0-100 on contact-method completeness — plus a source-health monitor that flags a data source the moment it silently degrades.",
        impact:
            "Shipped a sorted, scored CSV of valid contacts with zero fabricated values, backed by 7 automated tests covering cleaning, deduplication and scoring logic.",

        technologies: ["Python", "Web Scraping", "Data Pipelines", "Testing"],

        github: "https://github.com/Syed-Murtaza-Ali/public-business-data-pipeline",
        demo: null,
        image: null,
    },

    {
        id: 4,
        title: "Synthetic Fashion Generation with a Convolutional VAE",
        category: "Deep Learning",
        year: "2026",
        status: "Complete",

        tagline:
            "A Convolutional Variational Autoencoder trained from scratch to reconstruct and generate synthetic clothing images.",
        problem:
            "Generating realistic, novel fashion images requires a latent space that's expressive enough to capture clothing variety, yet well-regularized enough to sample from.",
        solution:
            "Implemented a CVAE in PyTorch from scratch — a 3-layer convolutional encoder feeding a 128-dimensional Gaussian latent space, and a mirrored transposed-convolution decoder — trained on a 3,500-image subset of DeepFashion-1. Built as a 3-person team project for Advanced Deep Learning.",
        impact:
            "The model converged consistently over 10 epochs, preserved color, silhouette and category in reconstructions, and generated coherent, novel clothing images from random latent samples.",

        technologies: ["Python", "PyTorch", "Computer Vision", "Generative AI"],

        github: "https://github.com/Syed-Murtaza-Ali/cvae-fashion-generation",
        demo: null,
        image: null,
    },

    {
        id: 5,
        title: "Emotion Recognition with CNN",
        category: "Deep Learning",
        year: "2024",
        status: "Complete",

        tagline:
            "A Convolutional Neural Network that classifies facial expressions into 7 emotions — angry, disgust, fear, happy, neutral, sad, surprise — trained from scratch with TensorFlow/Keras, and deployed as an interactive Gradio and Streamlit app.",
        problem:
            "Recognizing human emotion from facial expressions is a foundational computer vision task with applications from UX research to accessibility tools.",
        solution:
            "A CNN-based image classification approach to facial emotion recognition.",
        impact:
            "A working model for classifying emotion from facial images.",

        technologies: ["Python", "TensorFlow", "Computer Vision"],

        github: "https://github.com/Syed-Murtaza-Ali/emotion-recognition-CNN",
        demo: null,
        image: null,
    },
];

export default projects;