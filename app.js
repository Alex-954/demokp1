const features = [
  {
    name: "Aspect Analysis",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Examines angular relationships between planets to identify harmony, tension, and activation patterns. In KP practice, these aspect links help explain how one area of life influences another and when outcomes are likely to manifest.",
  },
  {
    name: "Bhava Chalit Chart",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Recalculates house positions using actual cuspal divisions, which can shift planets into different houses than the Rashi chart. This gives a more precise picture of house-level results and event relevance.",
  },
  {
    name: "Birth Chart",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Builds the foundational celestial map for the moment and location of birth. It serves as the core reference for personality tendencies, life themes, and timing-based analysis.",
  },
  {
    name: "Chart Calculations",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Computes planetary longitudes, house cusps, ayanamsa, and supporting points with high precision. Accurate calculations are critical because small differences can change sub-lord and house interpretations.",
  },
  {
    name: "Divisional Charts",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Generates Vargas (divisional charts) to zoom into specialized life domains such as marriage, career, and spirituality. These charts refine insights beyond the main natal framework.",
  },
  {
    name: "Ephemeris",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Provides date-wise planetary position tables used for chart generation and forecasting. Astrologers use ephemeris data to verify movement, retrogression, and transit timing.",
  },
  {
    name: "Horary Astrology (Prashna Kundli)",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Creates a chart for the exact moment a question is asked to derive focused answers. It is useful when birth details are unavailable or when a situation needs immediate timing clarity.",
  },
  {
    name: "House Analysis",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Interprets all twelve houses through sign, cusp, and planetary influence. In KP, house-level outcomes are sharpened by linking significators, star-lords, and sub-lords.",
  },
  {
    name: "KP System",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Implements Krishnamurti Paddhati logic with cuspal analysis, Nakshatra ownership, and sub-lord-based judgment. This approach emphasizes event-level precision and practical timing.",
  },
  {
    name: "Kundali Generation",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Creates a complete horoscope package including lagna, planetary placements, house cusps, and core tables. The generated Kundali is optimized for both quick reading and advanced analysis.",
  },
  {
    name: "Lagna Chart",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Displays the ascendant-based chart that anchors personal identity and life direction. It is central to judging physical vitality, temperament, and overall life orientation.",
  },
  {
    name: "Natal Charts",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Presents birth-time planetary patterns that indicate strengths, challenges, and developmental potential. Natal interpretation forms the baseline for all predictive methods.",
  },
  {
    name: "Planetary Aspects",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Classifies major and minor aspect patterns and explains their behavioral and situational impact. Users can track which planetary pairs support growth and which trigger pressure.",
  },
  {
    name: "Planetary Positions",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Calculates exact placements of planets in signs, houses, stars, and subs at birth. These coordinates drive interpretation accuracy across every module.",
  },
  {
    name: "Planetary Strength Analysis",
    category: "Astrological Calculations and Charting Tools",
    description:
      "Evaluates planetary effectiveness through dignity, house involvement, star/sub influence, and contextual support. Strength scoring helps prioritize which indicators are most active.",
  },
  {
    name: "Dasha Insights",
    category: "Predictive Astrology Tools",
    description:
      "Breaks down major and sub-periods to identify likely themes during each timeline. Dasha analysis is paired with house significations to estimate when events gain momentum.",
  },
  {
    name: "Muhurat / Muhurta",
    category: "Predictive Astrology Tools",
    description:
      "Finds favorable windows for important actions such as marriage, business launches, or travel. Timing is filtered through lunar factors and planetary context to reduce friction.",
  },
  {
    name: "Transit Analysis",
    category: "Predictive Astrology Tools",
    description:
      "Tracks current planetary movements against the natal chart to identify triggers and changing priorities. Transit interpretation complements dasha timelines with real-time activation.",
  },
  {
    name: "Varshphal Analysis",
    category: "Predictive Astrology Tools",
    description:
      "Builds the annual solar return chart to map themes for the coming year. It helps users plan around expected opportunities, focus areas, and likely turning points.",
  },
  {
    name: "Tithi Analysis",
    category: "Predictive Astrology Tools",
    description:
      "Interprets lunar day quality for emotional tone, productivity, and ritual suitability. This supports daily planning with moon-phase-sensitive decision cues.",
  },
  {
    name: "Kala Chakra Dashas",
    category: "Advanced Astrological Analyses",
    description:
      "Provides a specialized dasha framework used for nuanced predictive sequencing. It is especially useful for advanced practitioners who need alternative timing lenses.",
  },
  {
    name: "Vimshottari Dasha",
    category: "Advanced Astrological Analyses",
    description:
      "Implements the 120-year planetary period system with Mahadasha, Antardasha, and deeper subdivisions. The module links period lords with houses and significators for practical predictions.",
  },
  {
    name: "Muhurat Finder (Timing-Focused)",
    category: "Astrological Calendars and Timings",
    description:
      "Offers a dedicated scheduling workflow for selecting auspicious dates and time slots. It combines Panchang factors with user-defined constraints like location and event type.",
  },
  {
    name: "Daily Panchang",
    category: "Astrological Calendars and Timings",
    description:
      "Displays Tithi, Nakshatra, Yoga, Karana, and Vaar (weekday) for day-level decision support. Users get a concise snapshot of energetic quality before planning key activities.",
  },
  {
    name: "Lunar and Solar Return Charts",
    category: "Astrological Calendars and Timings",
    description:
      "Generates monthly lunar return and annual solar return charts to evaluate cyclical trends. These returns help compare short-term mood cycles with yearly strategic themes.",
  },
  {
    name: "Predictive Analytics",
    category: "Reporting and Analytics",
    description:
      "Converts astrological signals into timeline-friendly summaries and trend markers. It helps users and consultants prioritize windows of action with measurable confidence indicators.",
  },
  {
    name: "Custom Horoscope Generation",
    category: "Reporting and Analytics",
    description:
      "Creates personalized horoscopes based on chart data, user goals, and selected prediction modules. Output can be tuned for quick insights or detailed advisory reports.",
  },
  {
    name: "Astrology Reports",
    category: "Reporting and Analytics",
    description:
      "Produces structured reports for birth overview, relationship matching, career guidance, and timing forecasts. Report templates are consistent, readable, and consultation-ready.",
  },
  {
    name: "Export Options",
    category: "Reporting and Analytics",
    description:
      "Supports sharing results in machine-readable and presentation-friendly formats for collaboration and archiving. Users can export complete datasets or filtered feature subsets.",
  },
];

const featureGrid = document.getElementById("featureGrid");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const analyticsContainer = document.getElementById("analytics");
const exportJsonBtn = document.getElementById("exportJsonBtn");
const exportMarkdownBtn = document.getElementById("exportMarkdownBtn");
const featureDialog = document.getElementById("featureDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogCategory = document.getElementById("dialogCategory");
const dialogDescription = document.getElementById("dialogDescription");
const closeDialogBtn = document.getElementById("closeDialogBtn");

const categories = [...new Set(features.map((feature) => feature.category))];
categories.forEach((category) => {
  const option = document.createElement("option");
  option.value = category;
  option.textContent = category;
  categorySelect.appendChild(option);
});

function download(filename, text, mimeType) {
  const blob = new Blob([text], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function currentFilteredFeatures() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categorySelect.value;

  return features.filter((feature) => {
    const matchCategory =
      selectedCategory === "all" || feature.category === selectedCategory;
    const searchableText = `${feature.name} ${feature.description} ${feature.category}`.toLowerCase();
    const matchText = searchableText.includes(searchTerm);
    return matchCategory && matchText;
  });
}

function renderAnalytics(filteredFeatures) {
  analyticsContainer.innerHTML = "";
  const metricData = [
    { label: "Total Features", value: features.length },
    { label: "Visible Features", value: filteredFeatures.length },
    { label: "Categories", value: categories.length },
    {
      label: "KP-Specific Modules",
      value: features.filter((feature) => /KP|Dasha|Prashna|Panchang/i.test(feature.name)).length,
    },
  ];

  metricData.forEach((metric) => {
    const card = document.createElement("div");
    card.className = "metric";
    card.innerHTML = `<strong>${metric.value}</strong><span>${metric.label}</span>`;
    analyticsContainer.appendChild(card);
  });
}

function showFeatureDetails(feature) {
  dialogTitle.textContent = feature.name;
  dialogCategory.textContent = feature.category;
  dialogDescription.textContent = feature.description;
  featureDialog.showModal();
}

function renderFeatures() {
  const filteredFeatures = currentFilteredFeatures();
  featureGrid.innerHTML = "";

  filteredFeatures.forEach((feature) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <span class="badge">Ready</span>
      <h3>${feature.name}</h3>
      <p class="muted">${feature.category}</p>
      <p>${feature.description}</p>
      <button type="button" data-feature-name="${feature.name}">View Details</button>
    `;

    const detailsButton = card.querySelector("button");
    detailsButton.addEventListener("click", () => showFeatureDetails(feature));
    featureGrid.appendChild(card);
  });

  if (filteredFeatures.length === 0) {
    featureGrid.innerHTML = `<article class="card"><h3>No features found</h3><p>Try clearing your search or changing category filters.</p></article>`;
  }

  renderAnalytics(filteredFeatures);
}

searchInput.addEventListener("input", renderFeatures);
categorySelect.addEventListener("change", renderFeatures);

exportJsonBtn.addEventListener("click", () => {
  const data = JSON.stringify(currentFilteredFeatures(), null, 2);
  download("kp-astrology-features.json", data, "application/json");
});

exportMarkdownBtn.addEventListener("click", () => {
  const markdown = currentFilteredFeatures()
    .map(
      (feature) =>
        `### ${feature.name}\n**Category:** ${feature.category}\n\n${feature.description}`
    )
    .join("\n\n");
  download("kp-astrology-features.md", markdown, "text/markdown");
});

closeDialogBtn.addEventListener("click", () => featureDialog.close());

renderFeatures();
