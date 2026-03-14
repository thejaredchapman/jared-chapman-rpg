import { useGame } from '../context/GameContext';

export default function AchievementToast() {
  const { showAchievement } = useGame();

  if (!showAchievement) return null;

  return (
    <div className="achievement-toast">
      <div className="toast-inner">
        <div className="toast-icon">{showAchievement.icon}</div>
        <div className="toast-info">
          <div className="toast-label">Achievement Unlocked!</div>
          <div className="toast-name">{showAchievement.name}</div>
          <div className="toast-desc">{showAchievement.desc}</div>
        </div>
      </div>
    </div>
  );
}
