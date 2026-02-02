import Link from "next/link";
import { LucideIcon, Check } from "lucide-react";

interface TemplateCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  gradient: string;
  features: string[];
}

export default function TemplateCard({
  title,
  description,
  icon: Icon,
  href,
  gradient,
  features,
}: TemplateCardProps) {
  return (
    <div
      className={`rounded-lg bg-linear-to-br ${gradient} p-6 hover:scale-105 transition-transform duration-300`}
    >
      <div className="bg-white rounded-lg shadow-xl p-6 h-full flex flex-col">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-lg bg-linear-to-br ${gradient} flex items-center justify-center mb-4`}>
          <Icon className="w-6 h-6 text-white" />
        </div>

        {/* Title */}
        <h3 className="text-2xl font-semibold text-zinc-900 mb-2">{title}</h3>

        {/* Description */}
        <p className="text-zinc-600 mb-4">{description}</p>

        {/* Features */}
        <div className="space-y-2 mb-6 flex-grow">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-2">
              <Check className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-zinc-700">{feature}</span>
            </div>
          ))}
        </div>

        {/* Button */}
        <Link
          href={href}
          className={`block w-full bg-linear-to-r ${gradient} text-white text-center font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200`}
        >
          Try Template
        </Link>
      </div>
    </div>
  );
}
