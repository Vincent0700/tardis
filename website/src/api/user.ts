import { request } from '@/utils/request';
import { Md5 } from 'ts-md5';

export enum Role {
  GUEST = 'guest',
  ADMIN = 'admin',
}

interface UserPayload {
  id: string;
  username: string;
  role: Role;
}

interface LoginResult {
  payload: UserPayload,
  token: string,
}

const login = async (username: string, password: string) => {
  password = Md5.hashStr(password);
  const result: LoginResult = await request({
    method: 'POST',
    url: '/api/v1/user/login',
    data: {
      username,
      password,
    }
  });
  if (result.token) {
    window.access_token = result.token;
    localStorage.setItem('access_token', result.token);
  }
  return result;
}

export const user = { 
  login,
}
