import { Statistic, Badge } from 'antd';

export default function ScoreBadge({ score }) {
  if (score === null || score === undefined) return null;
  const status = score >= 80 ? 'success' : score >= 50 ? 'warning' : 'error';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Statistic title="Score" value={score} suffix="/ 100" />
      <Badge status={status} text={status} />
    </div>
  );
}



