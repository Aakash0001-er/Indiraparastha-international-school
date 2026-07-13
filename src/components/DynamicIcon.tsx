import React from 'react';
import * as Icons from 'lucide-react';

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, className = '', size = 24 }) => {
  // Map standard database names to Lucide icon names if they differ
  const iconMap: Record<string, keyof typeof Icons> = {
    Beaker: 'Beaker',
    Binary: 'Binary',
    BookOpen: 'BookOpen',
    Globe: 'Globe',
    Cpu: 'Cpu',
    Palette: 'Palette',
    Dribbble: 'Dribbble',
    Languages: 'Languages',
    TrendingUp: 'TrendingUp',
    GraduationCap: 'GraduationCap',
    Award: 'Award',
    ShieldCheck: 'ShieldCheck',
    School: 'School',
    Calendar: 'Calendar',
    Phone: 'Phone',
    Mail: 'Mail',
    MapPin: 'MapPin',
    Users: 'Users',
    Search: 'Search',
    ArrowRight: 'ArrowRight',
    Menu: 'Menu',
    X: 'X',
    Plus: 'Plus',
    Trash2: 'Trash2',
    FileText: 'FileText',
    ChevronRight: 'ChevronRight',
    ChevronDown: 'ChevronDown',
    ChevronLeft: 'ChevronLeft',
    Info: 'Info',
    CheckCircle: 'CheckCircle',
    Sparkles: 'Sparkles'
  };

  const LucideIconName = iconMap[name] || 'GraduationCap';
  const IconComponent = Icons[LucideIconName] as React.ComponentType<{ className?: string; size?: number }>;

  if (!IconComponent) {
    return <Icons.GraduationCap className={className} size={size} />;
  }

  return <IconComponent className={className} size={size} />;
};
