export const getDepartmentColor = (deptId: string): string => {
  const colors: Record<string, string> = {
    science: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    mathematics: 'bg-blue-100 text-blue-800 border-blue-200',
    english: 'bg-violet-100 text-violet-800 border-violet-200',
    social_studies: 'bg-amber-100 text-amber-800 border-amber-200',
    computer_science: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    arts_music: 'bg-pink-100 text-pink-800 border-pink-200',
    physical_education: 'bg-orange-100 text-orange-800 border-orange-200',
    languages: 'bg-teal-100 text-teal-800 border-teal-200',
    commerce: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  };

  return colors[deptId.toLowerCase()] || 'bg-slate-100 text-slate-800 border-slate-200';
};

export const getDepartmentBadgeColor = (deptName: string): string => {
  const normalized = deptName.toLowerCase().replace(/ & /g, '_').replace(/ /g, '_');
  return getDepartmentColor(normalized);
};

export const getDepartmentBorderColor = (deptId: string): string => {
  const borders: Record<string, string> = {
    science: 'border-emerald-500 text-emerald-600',
    mathematics: 'border-blue-500 text-blue-600',
    english: 'border-violet-500 text-violet-600',
    social_studies: 'border-amber-500 text-amber-600',
    computer_science: 'border-indigo-500 text-indigo-600',
    arts_music: 'border-pink-500 text-pink-600',
    physical_education: 'border-orange-500 text-orange-600',
    languages: 'border-teal-500 text-teal-600',
    commerce: 'border-cyan-500 text-cyan-600',
  };
  return borders[deptId.toLowerCase()] || 'border-slate-500 text-slate-600';
};

export const getDepartmentHoverColor = (deptId: string): string => {
  const hovers: Record<string, string> = {
    science: 'hover:border-emerald-500 hover:shadow-emerald-100',
    mathematics: 'hover:border-blue-500 hover:shadow-blue-100',
    english: 'hover:border-violet-500 hover:shadow-violet-100',
    social_studies: 'hover:border-amber-500 hover:shadow-amber-100',
    computer_science: 'hover:border-indigo-500 hover:shadow-indigo-100',
    arts_music: 'hover:border-pink-500 hover:shadow-pink-100',
    physical_education: 'hover:border-orange-500 hover:shadow-orange-100',
    languages: 'hover:border-teal-500 hover:shadow-teal-100',
    commerce: 'hover:border-cyan-500 hover:shadow-cyan-100',
  };
  return hovers[deptId.toLowerCase()] || 'hover:border-slate-500 hover:shadow-slate-100';
};
