import { List } from 'antd';
import { WarningOutlined } from '@ant-design/icons';

export default function GapsList({ gaps }) {
  if (!gaps || gaps.length === 0) return null;
  return (
    <List
      size="small"
      dataSource={gaps}
      renderItem={(item) => (
        <List.Item>
          <WarningOutlined style={{ color: '#faad14', marginRight: 8 }} />
          {item}
        </List.Item>
      )}
    />
  );
}



