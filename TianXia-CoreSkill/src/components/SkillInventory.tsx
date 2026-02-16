import React from 'react';
import SkillItem from './SkillItem';

export type Skill = {
  name: string;
  icon: string;
};

export type SkillInventoryProps = {
  skills: Skill[];
};

const SkillInventory: React.FC<SkillInventoryProps> = ({ skills }) => {
  return (
    <div
      className="skill-inventory"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)', // 4 คอลัมน์
        gap: 16,
      }}
    >
      {skills.map(skill => (
        <SkillItem
          key={skill.name}
          name={skill.name}
          icon={skill.icon}
          onDragStart={handleDragStart(skill)}
        />
      ))}
    </div>
  );
  };
  
  // ฟังก์ชันเมื่อเริ่มลากสกิล
  const handleDragStart = (skill: Skill) => (event: React.DragEvent<HTMLDivElement>) => {
  event.dataTransfer.setData('application/json', JSON.stringify(skill));
  };


export default SkillInventory;
