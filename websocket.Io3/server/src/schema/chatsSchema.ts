import { z } from "zod";

export const chatschemaModel = z.object({
  message: z.string().min(1, { message: "Message must be required" }),
  sender: z.number().min(1, { message: "Sender ID must be provided" }),
  socketId: z.string().min(1, { message: "Socket ID must be required" }),
  group: z.string().min(1, { message: "Group must be required" }),
});
