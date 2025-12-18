import { Hono } from "hono";
import { userController } from "./controller/user.controller";
import { HTTPException } from "hono/http-exception";
import { ZodError } from "zod";
import { shortenUrlController } from "./controller/shorten-url.controller";
import { prismaClient } from "./application/database";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

// redirect route
app.get("/:shortCode", async (c) => {
  const shortCode = c.req.param("shortCode");

  // lookup short code in database
  const shortUrl = await prismaClient.shortUrl.findUnique({
    where: { shortCode },
  });

  if (shortUrl) {
    return c.redirect(shortUrl.originalUrl, 302);
  } else {
    return c.text("Short URL not found", 404);
  }
});

app.route("/", userController);
app.route("/", shortenUrlController);

app.onError(async (err, c) => {
  if (err instanceof HTTPException) {
    c.status(err.status);
    return c.json({
      errors: err.message,
    });
  } else if (err instanceof ZodError) {
    c.status(400);
    return c.json({
      errors: JSON.parse(err.message),
    });
  } else {
    c.status(500);
    return c.json({
      errors: err.message,
    });
  }
});

export default app;
