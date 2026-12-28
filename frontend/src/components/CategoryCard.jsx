import React from 'react';
import { 
  Zap, 
  Wrench, 
  Car, 
  GraduationCap, 
  Sparkles, 
  Hammer, 
  Tv, 
  Paintbrush, 
  Layers 
} from 'lucide-react';

const iconMap = {
  Zap,
  Wrench,
  Car,
  GraduationCap,
  Sparkles,
  Hammer,
  Tv,
  Paintbrush
};

export default function CategoryCard({ category, isSelected, onClick }) {
  const IconComponent = iconMap[category.icon] || Layers;
  const catKey = category.code || category.id;

  return (
    <div 
      className={`cat-card ${isSelected ? 'active' : ''}`}
      onClick={() => onClick && onClick(catKey)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onClick && onClick(catKey); }}
    >
      <div className="cat-icon-wrap">
        <IconComponent size={24} />
      </div>
      <div className="cat-name">{category.name}</div>
      <div className="cat-count">{category.count || '0 Available'}</div>
    </div>
  );
}
