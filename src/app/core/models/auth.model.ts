export interface ILoginData {
  email: string;
  password: string;
}

export interface IDecodedToekn {
  id: string;
  name: string;
  role: string;
  exp: number;
}
