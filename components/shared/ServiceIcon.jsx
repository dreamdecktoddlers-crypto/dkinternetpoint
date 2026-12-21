import {
  CreditCard,
  Fingerprint,
  FileText,
  FileCheck,
  Printer,
  Layers,
  Camera,
  Train,
  Plane,
  Bus,
  ArrowLeftRight,
  Zap,
  Globe,
} from "lucide-react";

const iconMap = {
  CreditCard,
  Fingerprint,
  FileText,
  FileCheck,
  Printer,
  Layers,
  Camera,
  Train,
  Plane,
  Bus,
  ArrowLeftRight,
  Zap,
};

export default function ServiceIcon({ name, className = "w-5 h-5" }) {
  const IconComponent = iconMap[name] || Globe;
  return <IconComponent className={className} aria-hidden="true" />;
}
