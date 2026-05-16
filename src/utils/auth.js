// Simulate a simple user database in localStorage
const USERS_KEY = 'career_sprint_users';
const CURRENT_USER_KEY = 'career_sprint_current_user';

export const auth = {
  getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  },
  
  getCurrentUser() {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || 'null');
  },
  
  signup(name, email, password) {
    const users = this.getUsers();
    
    if (users.find(u => u.email === email)) {
      throw new Error('User already exists with this email');
    }
    
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password // In a real app, never store plain text passwords!
    };
    
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
    return newUser;
  },
  
  login(email, password) {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return user;
  },
  
  logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
  },
  
  isAuthenticated() {
    return !!this.getCurrentUser();
  }
};
