import React from 'react';
import { ChatWorkspace } from '../components/ChatWorkspace';

interface HomePageProps {
  onActiveChatChange?: (hasActiveChat: boolean) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onActiveChatChange }) => {
  return <ChatWorkspace variant="home" onActiveChatChange={onActiveChatChange} />;
};
