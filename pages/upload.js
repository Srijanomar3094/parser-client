import { useState } from 'react';
import { Upload, Button, message, Space, Typography } from 'antd';
import { InboxOutlined, UploadOutlined } from '@ant-design/icons';
import { uploadContract } from '@/lib/api';
import { useRouter } from 'next/router';

const { Dragger } = Upload;

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const router = useRouter();

  const beforeUpload = (f) => {
    const isPdf = f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      message.error('Unsupported file type. Please upload a PDF.');
      return Upload.LIST_IGNORE;
    }
    const isLt50M = f.size / 1024 / 1024 <= 50;
    if (!isLt50M) {
      message.error('File too large. Max 50MB.');
      return Upload.LIST_IGNORE;
    }
    setFile(f);
    return false; // prevent auto upload
  };

  const onRemove = () => {
    setFile(null);
  };

  const handleSubmit = async () => {
    if (!file) {
      message.error('No file provided');
      return;
    }
    setUploading(true);
    try {
      const { data } = await uploadContract(file);
      message.success(`Uploaded. Contract ID: ${data.contract_id}`);
      router.push(`/contracts/${data.contract_id}`);
    } catch (err) {
      const detail = err?.response?.data?.detail || 'Upload failed';
      message.error(detail);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Typography.Title level={3}>Upload Contract (PDF)</Typography.Title>
      <Dragger
        multiple={false}
        maxCount={1}
        beforeUpload={beforeUpload}
        onRemove={onRemove}
        fileList={file ? [file] : []}
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">Click or drag PDF to this area to upload</p>
        <p className="ant-upload-hint">Only PDF, up to 50MB</p>
      </Dragger>
      <Button type="primary" icon={<UploadOutlined />} onClick={handleSubmit} disabled={!file} loading={uploading}>
        Submit
      </Button>
    </Space>
  );
}



