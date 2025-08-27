import { Tag } from 'antd';

export default function StatusTag({ status }) {
  const colorMap = {
    pending: 'default',
    processing: 'blue',
    completed: 'green',
    failed: 'red',
  };
  return <Tag color={colorMap[status] || 'default'}>{status}</Tag>;
}



