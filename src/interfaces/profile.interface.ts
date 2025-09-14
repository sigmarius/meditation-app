export interface Profile {
  id: number;
  username: string;
  email: string;
}

export interface ProfileApiResponse {
  data: {
    user: Profile;
    status: string;
  };
}

export interface UserRegisterApiResponse {
  data: Profile;
  message: string;
  status: string;
}

export interface UserLoginApiResponse {
  data: {
    token: string;
    user: Profile;
    message: string;
    status: string;
  };
}
