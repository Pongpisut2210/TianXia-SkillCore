import React from 'react';
import './SkillItem.css';

type SkillItemProps = {
  name: string;
  icon: string;
  onDragStart?: (event: React.DragEvent<HTMLDivElement>) => void;
};

const SkillItem: React.FC<SkillItemProps> = ({ name, icon, onDragStart }) => {
  return (
    <div
      className="skill-item"
      draggable
      onDragStart={onDragStart}
    >
      <img src={icon} alt={name} className="skill-icon" />
      <span className="skill-name">{name}</span>
    </div>
  );
};


export default SkillItem;