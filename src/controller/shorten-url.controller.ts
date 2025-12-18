import { Hono } from "hono";
import { ApplicationVariables } from "../model/app.model";
import { authMiddleware } from "../middleware/auth.middleware";
import { ShortenUrlRequest } from "../model/shorten-url.model";
import { ShortenURLService } from "../service/shorten-url.service";

export const shortenUrlController = new Hono<{
  Variables: ApplicationVariables;
}>();

shortenUrlController.use(authMiddleware);

shortenUrlController.post("/api/shorten", async (c) => {
  const request = (await c.req.json()) as ShortenUrlRequest;
  request.userId = c.get("user").id;

  const response = await ShortenURLService.shorten(request);

  return c.json({
    data: response,
  });
});
