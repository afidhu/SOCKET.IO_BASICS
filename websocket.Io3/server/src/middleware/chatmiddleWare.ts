import { ZodError } from "zod";
import { chatschemaModel } from "../schema/chatsSchema.ts"


export const chatModdleWare = async (data: any) => {
    try {
        const parsedData = chatschemaModel.safeParse(data);
        console.log('posted data', parsedData)
        if (!parsedData.success) {

            ////////safely

            return {
                error: true,
                issues: parsedData.error.issues.map((issue) => ({
                    path: issue.path.join("."),
                    message: issue.message,
                })),
            };
        }
        else {
            return { error: false, data: parsedData.data };
        }
    } catch (error: any) {
        if (error instanceof ZodError) {
            throw Error(error.issues.map((e) => e.message).join(", "));
        }
        throw Error(error.message || "Invalid message data");
    }
};

