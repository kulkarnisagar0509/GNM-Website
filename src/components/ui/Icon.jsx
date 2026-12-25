import {
  ShieldCheck,
  MapPin,
  GraduationCap,
  Stethoscope,
  BookX,
  FileWarning,
  Compass,
  Route,
  ClipboardCheck,
  FileCheck2,
  Globe2,
  ShieldAlert,
  UserCheck,
  Rocket,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Clock,
  Users,
  Award,
  Sparkles,
  Star,
  Video,
  TrendingUp,
  BadgeCheck,
  ChevronDown,
  HeartHandshake,
  Heart,
} from "lucide-react";

const map = {
  ShieldCheck,
  MapPin,
  GraduationCap,
  Stethoscope,
  BookX,
  FileWarning,
  Compass,
  Route,
  ClipboardCheck,
  FileCheck2,
  Globe2,
  ShieldAlert,
  UserCheck,
  Rocket,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Clock,
  Users,
  Award,
  Sparkles,
  Star,
  Video,
  TrendingUp,
  BadgeCheck,
  ChevronDown,
  HeartHandshake,
  Heart,
};

/**
 * Icon — render a lucide icon by string name.
 */
export default function Icon({ name, className = "h-6 w-6", ...rest }) {
  const Cmp = map[name] || Sparkles;
  return <Cmp className={className} aria-hidden="true" {...rest} />;
}