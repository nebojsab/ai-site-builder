import { PageSchema } from "../lib/pageSchema";

export const examplePage: PageSchema = {
  id: "example-page",
  title: "My First AI Page",
  sections: [
    {
      id: "hero-1",
      type: "hero",
      heading: "Welcome to my AI-generated page",
      subheading: "Built by our future AI site builder."
    },
    {
      id: "text-1",
      type: "text",
      content: "This is a basic text section. Later this will be generated from prompts."
    },
    {
      id: "features-1",
      type: "features",
      items: [
        { title: "Fast AI generation", description: "Generate layouts from prompts." },
        { title: "Editable sections", description: "Refine content inside the visual editor." },
        { title: "Export code", description: "Download React, HTML, CSS, or animation JSON." }
      ]
    },
    {
      id: "cta-1",
      type: "cta",
      heading: "Ready to build your AI website?",
      buttonText: "Get Started"
    }
  ]
};
