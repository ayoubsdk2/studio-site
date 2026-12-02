export const services = [
  {
    id: "commercials",
    title: "Cinematic AI Commercials",
    summary: "High-end advertising videos designed to capture attention and elevate brand perception.",
    detail:
      "A complete commercial built around one clear idea, from script and storyboard through generation, edit, grade and sound.",
    deliverables: ["60-second commercial", "30-second advertisement", "15-second cut-down", "Horizontal 16:9 master"],
    uses: ["Product launches", "Brand campaigns", "Website and landing page films"],
  },
  {
    id: "product",
    title: "Product Advertising",
    summary: "Cinematic product films highlighting details, materials, textures, and product identity.",
    detail:
      "Close, controlled films that treat the product as the lead. We work from your references so shape, finish and packaging stay true.",
    deliverables: ["Product-focused cinematic clips", "Hero product film", "Square 1:1 versions", "Still frames from the film"],
    uses: ["Perfume, jewelry and watches", "E-commerce product pages", "Retail and event screens"],
  },
  {
    id: "social",
    title: "Social Media Advertising",
    summary: "Short-form advertisements optimized for Instagram Reels, TikTok, and YouTube Shorts.",
    detail:
      "Vertical-first work with the opening seconds designed for a feed, and several variations so you can test hooks and messages.",
    deliverables: ["Vertical 9:16 videos", "15-second advertisements", "Social media advertising variations", "Captioned versions"],
    uses: ["Paid social campaigns", "Seasonal offers", "Always-on brand content"],
  },
  {
    id: "direction",
    title: "Creative Direction & Storytelling",
    summary: "Developing concepts, scripts, storyboards, and visual identities for advertising campaigns.",
    detail:
      "The thinking before the frames. Useful on its own when you have a production partner, or as the first stage of a film with us.",
    deliverables: ["Campaign concept", "Script", "Storyboard", "Visual style guide"],
    uses: ["Repositioning a product", "Pitching a campaign internally", "Planning a launch"],
  },
  {
    id: "production",
    title: "AI Video Production",
    summary: "Combining advanced AI video generation with professional editing and post-production.",
    detail:
      "Generated footage is only raw material. We select, composite, correct and grade it until it holds together as a film.",
    deliverables: ["Edited and graded master", "16:9, 9:16 and 1:1 exports", "Motion graphics and end cards"],
    uses: ["Scenes that are costly to shoot", "Early creative testing", "Extending an existing campaign"],
  },
  {
    id: "sound",
    title: "Sound Design & Voiceovers",
    summary: "Immersive sound design, music selection, and professional voiceovers.",
    detail:
      "Sound carries texture and pace. We build the mix around the product and confirm licensing for every track and voice used.",
    deliverables: ["Sound design", "Music selection", "Voiceover", "Final mix for web and social"],
    uses: ["Finishing a silent edit", "Localised voiceover versions", "Audio identity for a campaign"],
  },
];

export const formats = [
  { ratio: "16 / 9", name: "Horizontal 16:9", use: "YouTube, websites, presentations" },
  { ratio: "9 / 16", name: "Vertical 9:16", use: "Reels, TikTok, Shorts" },
  { ratio: "1 / 1", name: "Square 1:1", use: "Feeds and product pages" },
];

export const process_ = [
  { title: "Discovery", text: "Understanding the brand, product, audience, and campaign objectives." },
  { title: "Creative Direction", text: "Developing the concept, script, storyboard, and visual style." },
  { title: "Production", text: "Creating cinematic visuals, animation, editing, and sound design." },
  { title: "Delivery", text: "Delivering polished advertising assets in the required formats." },
];

export const reasons = [
  { title: "Creative-first approach", text: "The idea is agreed before any footage is made. Tools serve it." },
  { title: "Cinematic visual quality", text: "Lighting, composition, edit and grade are held to film standards." },
  { title: "Flexible production", text: "Scope a single product clip or a full campaign with variations." },
  { title: "Faster creative experimentation", text: "Visual directions can be explored early, before committing to one." },
  { title: "Tailored brand storytelling", text: "Each concept starts from your product and audience, not a template." },
  { title: "Multiple advertising formats", text: "Horizontal, vertical and square versions are planned from the start." },
];
