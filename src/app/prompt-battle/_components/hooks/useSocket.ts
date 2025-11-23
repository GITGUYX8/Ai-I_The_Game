import { useContext } from 'react';
import { SocketContext } from '@prompt-battle/contexts/SocketContext';

export const useSocket = () => useContext(SocketContext);
