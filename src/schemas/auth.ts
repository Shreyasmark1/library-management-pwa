import { z } from "zod";

export const loginSchema = z.object({
    username: z.string().nonempty(),
    password: z.string().nonempty()
})


export type Login = z.infer<typeof loginSchema>