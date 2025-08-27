import { Card } from 'antd';

export default function SectionCard({ title, extra, children }) {
  return (
    <Card title={title} extra={extra} style={{ marginBottom: 16 }}>
      {children}
    </Card>
  );
}



