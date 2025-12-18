import { UserService } from "../service/user.service";

export const authMiddleware = async (c: any, next: any) => {
  const token = c.req.header("Authorization");
  const user = await UserService.get(token);

  c.set("user", user);

  await next();
};
