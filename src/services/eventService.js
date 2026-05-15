import { mockEvents } from '../data/mockEvents';

export const getEvents = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockEvents);
    }, 500); // Simulate network delay
  });
};

export const getEventById = async (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const event = mockEvents.find(e => e.id === id);
      if (event) {
        resolve(event);
      } else {
        reject(new Error('Event not found'));
      }
    }, 500);
  });
};

export const getFeaturedEvents = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockEvents.filter(e => e.featured));
    }, 500);
  });
};

export const getRelatedEvents = async (categoryId, currentEventId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockEvents.filter(e => e.category === categoryId && e.id !== currentEventId).slice(0, 3));
    }, 500);
  });
};
