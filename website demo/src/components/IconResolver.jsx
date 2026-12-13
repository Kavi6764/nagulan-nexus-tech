import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Lightbulb,
  MessageSquare,
  PenTool,
  Plug,
  Rocket,
  Server,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Lightbulb,
  MessageSquare,
  PenTool,
  Plug,
  Rocket,
  Server,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Workflow,
  Zap,
};

/**
 * Resolves icon names from data modules to tree-shaken Lucide icon components.
 */
export default function IconResolver({ name, className = 'h-5 w-5', strokeWidth = 1.75 }) {
  const IconComponent = ICON_MAP[name] || Code2;
  return <IconComponent className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
