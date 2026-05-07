import ChatWindow from '@/components/ChatWindow';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'LoL-Insight | 深度电竞数据专家',
  description: '基于 RAG 架构的英雄联盟赛事与数据感知引擎',
};

const Home = () => {
  return <ChatWindow />;
};

export default Home;
