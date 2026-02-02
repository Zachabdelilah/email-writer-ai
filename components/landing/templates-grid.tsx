import { Mail, Reply, Megaphone } from "lucide-react";
import TemplateCard from "./template-card";

export default function TemplatesGrid() {
  const templates = [
    {
      title: "Cold Outreach",
      description: "Craft personalized outreach emails that get responses",
      icon: Mail,
      href: "/templates/cold-outreach",
      gradient: "from-purple-600 via-blue-500 to-pink-500",
      features: [
        "Recipient & company info",
        "Value proposition",
        "Clear call-to-action"
      ]
    },
    {
      title: "Follow-Up",
      description: "Send timely follow-ups that move conversations forward",
      icon: Reply,
      href: "/templates/follow-up",
      gradient: "from-blue-600 via-indigo-500 to-purple-500",
      features: [
        "Meeting context",
        "Next steps",
        "Timely reminders"
      ]
    },
    {
      title: "Marketing",
      description: "Create compelling marketing emails that convert",
      icon: Megaphone,
      href: "/templates/marketing",
      gradient: "from-pink-600 via-rose-500 to-purple-500",
      features: [
        "Product benefits",
        "Target audience",
        "Compelling offers"
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Section Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-semibold text-zinc-900 mb-4">
          Choose Your Template
        </h2>
        <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
          Select the template that fits your needs and start generating professional emails
        </p>
      </div>

      {/* Template Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {templates.map((template) => (
          <TemplateCard key={template.title} {...template} />
        ))}
      </div>
    </div>
  );
}
