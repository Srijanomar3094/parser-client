import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Table, Tag, Select, Space, Typography, Button, Progress, Empty } from 'antd';
import { getContracts } from '@/lib/api';
import dayjs from 'dayjs';
import StatusTag from '@/components/StatusTag';

export default function ContractsListPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(undefined);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = { page, page_size: pageSize };
      if (status && status !== 'all') params.status = status;
      const { data } = await getContracts(params);
      setData(data.results || []);
      setTotal(data.count || 0);
    } catch (e) {
      // ignore for now; could add message.error
      setData([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, page, pageSize]);

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Filename', dataIndex: 'original_filename', key: 'original_filename' },
    { title: 'Status', dataIndex: 'status', key: 'status', render: (s) => <StatusTag status={s} /> },
    { title: 'Progress', dataIndex: 'progress', key: 'progress', render: (p) => <Progress percent={p || 0} size="small" /> },
    { title: 'Score', dataIndex: 'score', key: 'score' },
    { title: 'Uploaded At', dataIndex: 'uploaded_at', key: 'uploaded_at', render: (t) => (t ? dayjs(t).format('YYYY-MM-DD HH:mm') : '-') },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Link href={`/contracts/${record.id}`}><Button type="link">View</Button></Link>
          <Button type="link" href={`${process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000'}/contracts/${record.id}/download`}>
            Download
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Typography.Title level={3}>Contracts</Typography.Title>
      <Space>
        <span>Status:</span>
        <Select
          value={status || 'all'}
          onChange={(v) => { setStatus(v); setPage(1); }}
          style={{ width: 200 }}
          options={[
            { label: 'All', value: 'all' },
            { label: 'pending', value: 'pending' },
            { label: 'processing', value: 'processing' },
            { label: 'completed', value: 'completed' },
            { label: 'failed', value: 'failed' },
          ]}
        />
      </Space>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{ current: page, pageSize, total, onChange: (p, ps) => { setPage(p); setPageSize(ps); } }}
        locale={{ emptyText: <Empty description="No contracts yet" /> }}
      />
    </Space>
  );
}



