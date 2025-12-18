import { User } from "../generated/prisma/client";

export type RegisterUserRequest = {
  email: string;
  password: string;
  username: string;
};

export type LoginUserRequest = {
  email: string;
  password: string;
};

export type UpdateUserRequest = {
  password?: string;
  name?: string;
};

export type UserResponse = {
  username: string;
  token?: string;
};

export function toUserResponse(user: User): UserResponse {
  return {
    username: user.username,
  };
}
