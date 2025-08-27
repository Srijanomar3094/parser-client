import { Button } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';

export default function FileDownloadButton({ id }) {
  const href = `${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000'}/contracts/${id}/download`;
  return (
    <Button type="default" icon={<DownloadOutlined />} href={href} target="_blank" rel="noopener noreferrer">
      Download
    </Button>
  );
}



