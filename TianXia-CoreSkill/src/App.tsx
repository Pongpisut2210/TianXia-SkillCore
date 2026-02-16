import { useState, useEffect } from 'react';
import SkillInventory from './components/SkillInventory';
import SkillWheel from './components/SkillWheel';
import './App.css';

const skills = [
  { name: 'Fireball', icon: '/vite.svg' },
  { name: 'Ice Blast', icon: '/vite.svg' },
];

const initialWheelSlots = Array(8).fill(null);

function SkillCorePage({ onClose, wheelSlots, setWheelSlots }: { onClose: () => void, wheelSlots: any[], setWheelSlots: (fn: (prev: any[]) => any[]) => void }) {
  // ฟังก์ชัน drop skill
  const handleDropSkill = (slotIndex: number, skill: typeof skills[0]) => {
    setWheelSlots(prev => {
      const newSlots = [...prev];
      newSlots[slotIndex] = skill;
      return newSlots;
    });
  };

  // ฟังก์ชันใช้สกิล
  const handleUseSkill = (slotIndex: number) => {
    const skill = wheelSlots[slotIndex];
    if (skill) {
      alert(`ใช้สกิล: ${skill.name}`);
      // เพิ่ม logic การใช้งานจริงได้ที่นี่
    }
  };

  return (
    <div className="skill-core-page-container">
      <button className="close-btn" onClick={onClose} title="Close">×</button>
      <div className="skill-core-inventory">
        <h2 className="skill-core-title">TianXia Skill</h2>
        <SkillInventory skills={skills} />
      </div>
      <div className="skill-core-wheel">
        <SkillWheel
          slots={wheelSlots}
          wheelSize={400}
          onDropSkill={handleDropSkill}
          onUseSkill={handleUseSkill}
        />
      </div>
    </div>
  );
}

function AnotherPage({ slots }: { slots: any[] }) {
  return (
    <div className="another-page-container" style={{ justifyContent: 'center', alignItems: 'center' }}>
      <SkillWheel
        slots={slots}
        wheelSize={600}
        onDropSkill={() => {}}
        onUseSkill={() => {}}
      />
    </div>
  );
}

function App() {
  const [page, setPage] = useState<'skill' | 'another'>('skill');
  const [showSkill, setShowSkill] = useState(true);
  const [showAnother, setShowAnother] = useState(false); // สำหรับ hold G
  const [wheelSlots, setWheelSlots] = useState(initialWheelSlots);

  // รับ message จริงจาก FiveM client
  useEffect(() => {
    function handleMessage(e: MessageEvent) {
      if (e.data && e.data.type === 'toggleSkillUI') {
        setShowSkill(e.data.show);
      }
    }
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Dev: กด F4 toggle skill UI, กด G ค้างโชว์ another page, ปล่อย G ซ่อน
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.code === 'F4') {
        setShowSkill(prev => !prev);
      }
      if (e.code === 'KeyG') {
        setShowAnother(true);
      }
    }
    function handleKeyUp(e: KeyboardEvent) {
      if (e.code === 'KeyG') {
        setShowAnother(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // ปุ่มจำลองการ call จาก client
  function simulateClientToggle() {
    window.postMessage({ type: 'toggleSkillUI', show: !showSkill }, '*');
  }

  if (!showSkill && page === 'skill' && !showAnother) {
    // ซ่อน SkillCorePage
    return null;
  }

  // ถ้า showAnother (กด G ค้าง) ให้แสดง another page ทับทุกอย่าง
  if (showAnother) {
    return <AnotherPage slots={wheelSlots} />;
  }

  return (
    <>
      {page === 'skill' && showSkill && (
        <SkillCorePage
          onClose={() => setShowSkill(false)}
          wheelSlots={wheelSlots}
          setWheelSlots={setWheelSlots}
        />
      )}
      {page === 'another' && (
        <AnotherPage slots={wheelSlots} />
      )}
    </>
  );
}

export default App;
