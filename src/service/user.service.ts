import { prismaClient } from "../application/database";
import {
  LoginUserRequest,
  RegisterUserRequest,
  UserResponse,
} from "../model/user.model";
import { UserValidation } from "../validation/user.validation";
import { HTTPException } from "hono/http-exception";
import * as bcryptjs from "bcryptjs";
import { User } from "../generated/prisma/client";

export class UserService {
  static async register(request: RegisterUserRequest): Promise<UserResponse> {
    request = UserValidation.REGISTER.parse(request) as RegisterUserRequest;

    const totalUsers = await prismaClient.user.count({
      where: { email: request.email },
    });

    if (totalUsers > 0) {
      throw new HTTPException(400, {
        message: "Email is already registered",
      });
    }

    const passwordHash = await bcryptjs.hash(request.password, 10);

    const user = await prismaClient.user.create({
      data: {
        email: request.email,
        passwordHash: passwordHash,
        username: request.username,
      },
    });

    return {
      username: user.username,
    };
  }

  static async login(request: LoginUserRequest): Promise<UserResponse> {
    request = UserValidation.LOGIN.parse(request) as LoginUserRequest;

    let user = await prismaClient.user.findUnique({
      where: { email: request.email },
    });

    if (!user) {
      throw new HTTPException(400, {
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await bcryptjs.compare(
      request.password,
      user.passwordHash
    );

    if (!isPasswordValid) {
      throw new HTTPException(400, {
        message: "Invalid email or password",
      });
    }

    const token = crypto.randomUUID();

    user = await prismaClient.user.update({
      where: { id: user.id },
      data: { token: token },
    });

    return {
      username: user.username,
      token: token,
    };
  }

  static async get(
    token: string | null
  ): Promise<Omit<User, "passwordHash" | "token">> {
    const result = UserValidation.TOKEN.safeParse(token);
    if (!result.success) {
      throw new HTTPException(401, {
        message: "Unauthorized",
      });
    }

    const user = await prismaClient.user.findUnique({
      where: { token: token as string },
      omit: {
        passwordHash: true,
        token: true,
      },
    });

    if (!user) {
      throw new HTTPException(401, {
        message: "Unauthorized",
      });
    }

    return user;
  }
}
