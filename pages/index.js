import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Button, Space, Typography } from 'antd';

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/contracts');
  }, [router]);

  return (
    <Space direction="vertical" size="large">
      <Typography.Title level={3}>Welcome to Contract Intelligence Parser</Typography.Title>
      <Space>
        <Link href="/upload"><Button type="primary">Upload</Button></Link>
        <Link href="/contracts"><Button>View Contracts</Button></Link>
      </Space>
    </Space>
  );
}



