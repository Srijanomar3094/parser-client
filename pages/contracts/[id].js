import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import { Card, Space, Typography, Progress, message, Descriptions, Divider, Alert } from 'antd';
import StatusTag from '@/components/StatusTag';
import ScoreBadge from '@/components/ScoreBadge';
import SectionCard from '@/components/SectionCard';
import GapsList from '@/components/GapsList';
import FileDownloadButton from '@/components/FileDownloadButton';
import { getContract, getStatus } from '@/lib/api';

export default function ContractDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [status, setStatus] = useState('pending');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    let timer;
    const poll = async () => {
      try {
        const { data } = await getStatus(id);
        setStatus(data.status);
        setProgress(data.progress || 0);
        setError(data.error || null);
        if (data.status === 'completed') {
          clearInterval(timer);
          try {
            const detail = await getContract(id);
            setContract(detail.data);
          } catch (e) {
            // 409 should not happen here, but handle
          }
        } else if (data.status === 'failed') {
          clearInterval(timer);
        }
      } catch (e) {
        // ignore transient errors
      } finally {
        setLoading(false);
      }
    };
    // initial fetch
    poll();
    // start polling
    timer = setInterval(poll, 1500);
    return () => clearInterval(timer);
  }, [id]);

  const completed = status === 'completed';

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Space align="center" style={{ justifyContent: 'space-between', width: '100%' }}>
        <Typography.Title level={3} style={{ margin: 0 }}>Contract #{id}</Typography.Title>
        <Space>
          <StatusTag status={status} />
          <FileDownloadButton id={id} />
        </Space>
      </Space>

      {!completed && (
        <Card>
          <Space direction="vertical" style={{ width: '100%' }}>
            <Typography.Text>Processing...</Typography.Text>
            <Progress percent={progress || 0} status={status === 'failed' ? 'exception' : 'active'} />
            {error && <Alert type="error" message={error} />}
          </Space>
        </Card>
      )}

      {completed && contract && (
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <ScoreBadge score={contract.score} />

          <SectionCard title="Parties">
            <Descriptions column={1} size="small" bordered>
              <Descriptions.Item label="Customer">{contract.parties?.customer || '-'}</Descriptions.Item>
              <Descriptions.Item label="Vendor">{contract.parties?.vendor || '-'}</Descriptions.Item>
              <Descriptions.Item label="Signatories">{contract.parties?.signatories || '-'}</Descriptions.Item>
            </Descriptions>
          </SectionCard>

          <SectionCard title="Account information">
            <Descriptions column={1} size="small" bordered>
              <Descriptions.Item label="Billing contact">{contract.account_info?.billing_contact || '-'}</Descriptions.Item>
              <Descriptions.Item label="Technical contact">{contract.account_info?.technical_contact || '-'}</Descriptions.Item>
            </Descriptions>
          </SectionCard>

          <SectionCard title="Financial details">
            <Descriptions column={1} size="small" bordered>
              <Descriptions.Item label="Line items">{contract.financial_details?.line_items || '-'}</Descriptions.Item>
              <Descriptions.Item label="Total value">{contract.financial_details?.total_value || '-'}</Descriptions.Item>
              <Descriptions.Item label="Currency">{contract.financial_details?.currency || '-'}</Descriptions.Item>
              <Descriptions.Item label="Taxes">{contract.financial_details?.taxes || '-'}</Descriptions.Item>
            </Descriptions>
          </SectionCard>

          <SectionCard title="Payment structure">
            <Descriptions column={1} size="small" bordered>
              <Descriptions.Item label="Terms">{contract.payment_structure?.terms || '-'}</Descriptions.Item>
              <Descriptions.Item label="Schedule">{contract.payment_structure?.schedule || '-'}</Descriptions.Item>
              <Descriptions.Item label="Method">{contract.payment_structure?.method || '-'}</Descriptions.Item>
              <Descriptions.Item label="Banking">{contract.payment_structure?.banking || '-'}</Descriptions.Item>
            </Descriptions>
          </SectionCard>

          <SectionCard title="Revenue classification">
            <Descriptions column={1} size="small" bordered>
              <Descriptions.Item label="Type">{contract.revenue_classification?.type || '-'}</Descriptions.Item>
              <Descriptions.Item label="Billing cycle">{contract.revenue_classification?.billing_cycle || '-'}</Descriptions.Item>
              <Descriptions.Item label="Renewal">{contract.revenue_classification?.renewal || '-'}</Descriptions.Item>
            </Descriptions>
          </SectionCard>

          <SectionCard title="SLA">
            <Descriptions column={1} size="small" bordered>
              <Descriptions.Item label="Metrics">{contract.sla?.metrics || '-'}</Descriptions.Item>
              <Descriptions.Item label="Penalties">{contract.sla?.penalties || '-'}</Descriptions.Item>
              <Descriptions.Item label="Support">{contract.sla?.support || '-'}</Descriptions.Item>
            </Descriptions>
          </SectionCard>

          <SectionCard title="Gaps">
            <GapsList gaps={contract.gaps || []} />
          </SectionCard>
        </Space>
      )}
    </Space>
  );
}



