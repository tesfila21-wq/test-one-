import bcryptjs from 'bcryptjs';

// In-Memory Data Store (Works "for free" without any external API/Database)
export const store = {
  users: [] as any[],
  events: [
    {
      _id: '1',
      title: 'Woldia University Cultural Exchange 2026',
      description: 'A vibrant celebration of international and local cultures featuring music, food, and student presentations.',
      date: '2026-10-24T09:00:00.000Z',
      location: 'Woldia University Grand Hall',
      createdAt: new Date()
    },
    {
      _id: '2',
      title: 'Youth Leadership Forum: Born to Win',
      description: 'A full-day workshop focused on leadership skills, public speaking, and community service projects.',
      date: '2026-05-15T14:00:00.000Z',
      location: 'Block 4 - Faculty of Business',
      createdAt: new Date()
    }
  ] as any[],
  applications: [] as any[],
  announcements: [
    {
      _id: '1',
      title: 'Member Registration Open',
      content: 'New members can now register for the 2026 academic year at the Born to Win office.',
      importance: 'medium',
      createdAt: new Date()
    },
    {
      _id: '2',
      title: 'Campus-wide Leadership Summit',
      content: 'Join us this Saturday for a key summit with international guest speakers.',
      importance: 'high',
      createdAt: new Date()
    }
  ] as any[]
};

// Mock "Mongoose" behavior
export const dbActions = {
  user: {
    findOne: async (query: any) => store.users.find(u => u.email === query.email),
    findById: async (id: string) => store.users.find(u => u._id === id),
    create: async (data: any) => {
      const newUser = { ...data, _id: Math.random().toString(36).substr(2, 9), createdAt: new Date() };
      store.users.push(newUser);
      return newUser;
    }
  },
  event: {
    find: async () => store.events,
    findById: async (id: string) => store.events.find(e => e._id === id),
    create: async (data: any) => {
      const newEvent = { ...data, _id: Math.random().toString(36).substr(2, 9), createdAt: new Date() };
      store.events.push(newEvent);
      return newEvent;
    },
    findByIdAndUpdate: async (id: string, data: any) => {
      const index = store.events.findIndex(e => e._id === id);
      if (index === -1) return null;
      store.events[index] = { ...store.events[index], ...data };
      return store.events[index];
    },
    findByIdAndDelete: async (id: string) => {
      const index = store.events.findIndex(e => e._id === id);
      if (index === -1) return null;
      return store.events.splice(index, 1);
    }
  },
  application: {
    find: async (query: any = {}) => {
      let apps = store.applications;
      if (query.userId) apps = apps.filter(a => a.userId === query.userId);
      // Map to simulate "populate"
      return apps.map(app => ({
        ...app,
        userId: store.users.find(u => u._id === app.userId),
        eventId: store.events.find(e => e._id === app.eventId)
      }));
    },
    findOne: async (query: any) => store.applications.find(a => a.userId === query.userId && a.eventId === query.eventId),
    create: async (data: any) => {
      const newApp = { ...data, _id: Math.random().toString(36).substr(2, 9), applicationDate: new Date(), status: 'pending' };
      store.applications.push(newApp);
      return newApp;
    },
    findByIdAndUpdate: async (id: string, data: any) => {
      const index = store.applications.findIndex(a => a._id === id);
      if (index === -1) return null;
      store.applications[index] = { ...store.applications[index], ...data };
      return store.applications[index];
    }
  },
  announcement: {
    find: async () => store.announcements,
    create: async (data: any) => {
      const newAnn = { ...data, _id: Math.random().toString(36).substr(2, 9), createdAt: new Date() };
      store.announcements.push(newAnn);
      return newAnn;
    },
    findByIdAndDelete: async (id: string) => {
      const index = store.announcements.findIndex(a => a._id === id);
      if (index === -1) return null;
      return store.announcements.splice(index, 1);
    }
  }
};
