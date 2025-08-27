import 'antd/dist/reset.css';
import '@/src/app/globals.css';
import { Layout, Menu } from 'antd';
import Link from 'next/link';
import { useRouter } from 'next/router';

const { Header, Content } = Layout;

export default function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const selectedKey = router.pathname.startsWith('/contracts')
    ? 'contracts'
    : router.pathname.startsWith('/upload')
    ? 'upload'
    : 'contracts';

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ position: 'sticky', top: 0, zIndex: 1000, width: '100%' }}>
        <div style={{ float: 'left', color: 'white', fontWeight: 600, marginRight: 24 }}>
          Contract Intelligence Parser
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[selectedKey]}
          items={[
            { key: 'upload', label: <Link href="/upload">Upload</Link> },
            { key: 'contracts', label: <Link href="/contracts">Contracts</Link> },
          ]}
        />
      </Header>
      <Content style={{ padding: 24, maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <Component {...pageProps} />
      </Content>
    </Layout>
  );
}


