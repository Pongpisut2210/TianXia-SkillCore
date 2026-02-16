import React from 'react';
import SkillItem from './SkillItem';
import type { Skill } from './SkillInventory';
import './SkillWheel.css';

export type SkillWheelProps = {
  slots: (Skill | null)[];
  wheelSize?: number;
  onDropSkill?: (slotIndex: number, skill: Skill) => void;
};

const SkillWheel: React.FC<SkillWheelProps> = ({ slots, wheelSize = 400, onDropSkill }) => {
  const radius = wheelSize * 0.65; // รัศมีวงล้อ (ขยายวงกลม)
  const center = wheelSize / 2; // จุดศูนย์กลาง
  const slotCount = 8;
  const angleStep = (2 * Math.PI) / slotCount;

  return (
    <div
      className="skill-wheel"
      style={{ width: wheelSize, height: wheelSize }}
    >
      {/* คำว่า Skill Wheel ตรงกลาง */}
      <div className="skill-wheel-center-title">TianXia</div>
      {slots.map((skill, i) => {
        const angle = i * angleStep - Math.PI / 2;
        const x = center + radius * Math.cos(angle) - 60; // -60 เพื่อให้ตรงกลาง icon
        const y = center + radius * Math.sin(angle) - 60;
        // ฟังก์ชัน drop skill
        const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
          event.preventDefault();
          const skillData = event.dataTransfer.getData('application/json');
          if (skillData && onDropSkill) {
            try {
              const skillObj = JSON.parse(skillData);
              onDropSkill(i, skillObj);
            } catch {}
          }
        };
        return (
          <div
            key={i}
            className="skill-wheel-slot"
            style={{ left: x, top: y }}
            onDragOver={e => e.preventDefault()}
            onDrop={handleDrop}
          >
            {skill ? (
              <div style={{ position: 'relative' }}>
                <SkillItem name={skill.name} icon={skill.icon} />
              </div>
            ) : (
              <div className="skill-wheel-slot-empty" />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default SkillWheel;
