import type { Restaurant, Category, MenuItem, Table, Order, User } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API request failed with status ${response.status}`);
  }

  return response.json();
}

export const api = {
  // Auth
  auth: {
    register: (data: {
      restaurantName: string;
      ownerName: string;
      email: string;
      phone?: string;
      password?: string;
      cuisine?: string;
      authProvider?: string;
    }) =>
      request<{ success: boolean; user: User; restaurant: Restaurant }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    login: (email: string, password?: string) =>
      request<{ success: boolean; user: User; restaurant: Restaurant }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }),

    google: (googleUser: {
      name: string;
      email: string;
      avatar?: string;
      restaurantName?: string;
    }) =>
      request<{ success: boolean; user: User; restaurant: Restaurant }>('/auth/google', {
        method: 'POST',
        body: JSON.stringify(googleUser),
      }),
  },

  // Restaurants
  restaurants: {
    getAll: () => request<{ success: boolean; data: Restaurant[] }>('/restaurants'),
    getBySlug: (slug: string) => request<{ success: boolean; data: Restaurant }>(`/restaurants/${slug}`),
    update: (id: string, data: Partial<Restaurant>) =>
      request<{ success: boolean; data: Restaurant }>(`/restaurants/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
  },

  // Menu
  menu: {
    getCategories: (restaurantId: string) =>
      request<{ success: boolean; data: Category[] }>(`/menu/categories/${restaurantId}`),
    createCategory: (data: Partial<Category>) =>
      request<{ success: boolean; data: Category }>('/menu/categories', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    deleteCategory: (id: string) =>
      request<{ success: boolean; message: string }>(`/menu/categories/${id}`, {
        method: 'DELETE',
      }),
    getItems: (restaurantId: string) =>
      request<{ success: boolean; data: MenuItem[] }>(`/menu/items/${restaurantId}`),
    createItem: (data: Partial<MenuItem>) =>
      request<{ success: boolean; data: MenuItem }>('/menu/items', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    updateItem: (id: string, data: Partial<MenuItem>) =>
      request<{ success: boolean; data: MenuItem }>(`/menu/items/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    deleteItem: (id: string) =>
      request<{ success: boolean; message: string }>(`/menu/items/${id}`, {
        method: 'DELETE',
      }),
    toggleAvailability: (id: string) =>
      request<{ success: boolean; data: MenuItem }>(`/menu/items/${id}/toggle-availability`, {
        method: 'PATCH',
      }),
  },

  // Tables
  tables: {
    getTables: (restaurantId: string) =>
      request<{ success: boolean; data: Table[] }>(`/tables/${restaurantId}`),
    createTable: (data: Partial<Table>) =>
      request<{ success: boolean; data: Table }>('/tables', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    deleteTable: (id: string) =>
      request<{ success: boolean; message: string }>(`/tables/${id}`, {
        method: 'DELETE',
      }),
  },

  // Orders
  orders: {
    getOrders: (restaurantId: string) =>
      request<{ success: boolean; data: Order[] }>(`/orders/${restaurantId}`),
    placeOrder: (orderData: Partial<Order>) =>
      request<{ success: boolean; data: Order }>('/orders', {
        method: 'POST',
        body: JSON.stringify(orderData),
      }),
    updateStatus: (orderId: string, status: string) =>
      request<{ success: boolean; data: Order }>(`/orders/${orderId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      }),
  },
};
