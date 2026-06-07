export const API_BASE_URL = 'http://192.168.100.5:8080/api';

export type Role = 'owner' | 'dealer' | 'mechanic' | 'towing';

export type ApiUser = {
  id: string;
  name: string;
  email: string;
  role: Role | null;
};

export type Dashboard = {
  role: Role;
  title: string;
  intro: string;
  stats: Array<{
    label: string;
    value: number;
  }>;
};

type AuthResponse = {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string | null;
  };
};

async function request<T>(path: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${path}`;
  try {
    console.log('[API] request ->', url, options && options.method ? options.method : 'GET');
  } catch (e) {}

  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  try {
    console.log('[API] response', response.status, url);
  } catch (e) {}

  if (!response.ok) {
    const message = await response
      .json()
      .then(body => body.detail ?? body.message)
      .catch(() => undefined);
    try {
      console.log('[API] error body', url, message);
    } catch (e) {}
    throw new Error(message ?? 'GearUp could not complete that request.');
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const json = await response.json().catch(() => undefined);
  try {
    console.log('[API] body', url, json);
  } catch (e) {}
  return json as Promise<T>;
}

function normalizeUser(user: AuthResponse['user']): ApiUser {
  return {
    ...user,
    role: user.role ? (user.role.toLowerCase() as Role) : null,
  };
}

export async function login(email: string, password: string) {
  const response = await request<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  return { token: response.token, user: normalizeUser(response.user) };
}

export async function register(name: string, email: string, password: string) {
  const response = await request<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
  return { token: response.token, user: normalizeUser(response.user) };
}

export async function updateRole(token: string, role: Role) {
  const user = await request<AuthResponse['user']>('/auth/role', {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ role: role.toUpperCase() }),
  });
  return normalizeUser(user);
}

export async function logout(token: string) {
  await request<void>('/auth/logout', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getDashboard(token: string) {
  const dashboard = await request<Omit<Dashboard, 'role'> & { role: string }>('/dashboard', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return { ...dashboard, role: dashboard.role as Role };
}
