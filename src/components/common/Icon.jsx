import {
  Building2,
  Film,
  HeartPulse,
  MapPin,
  Receipt,
  Search,
  Server,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Users,
  Wrench,
} from 'lucide-react';

// Maps icon names used in data files to components (keeps data files plain JS).
const registry = {
  Building2,
  Film,
  HeartPulse,
  MapPin,
  Receipt,
  Search,
  Server,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Users,
  Wrench,
};

export default function Icon({ name, ...props }) {
  const Cmp = registry[name] ?? Sparkles;
  return <Cmp aria-hidden="true" {...props} />;
}
