import api from './api';

export const chatService = {
  getRooms: async () => {
    const response = await api.get('rooms/');
    return response.data;
  },
  
  getMessages: async (roomId) => {
    const response = await api.get(`rooms/${roomId}/messages/`);
    return response.data;
  },
  
  sendMessage: async (roomId, messageData) => {
    const response = await api.post(`rooms/${roomId}/messages/`, messageData);
    return response.data;
  }
};