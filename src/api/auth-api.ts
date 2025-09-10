import { openDbConnection } from "@/lib/db/db";
import type { User } from "@/lib/db/schema";
import { ApiResponse } from "@/schemas/api-response";
import type { Login } from "@/schemas/auth"
import { PasswordUtil } from "@/utils/password-util";


const loginService = async (body: Login) => {

    const db = await openDbConnection();

    const user: User | undefined = await db.getByIndex("users", "username", body.username);

    if (!user) return Error("your not found");

    const isMatch = await PasswordUtil.comparePasswords(body.password, user.passwordHash);

    if (!isMatch) return Error("Invalid credentials");

    return ApiResponse.send({ user });

}


const login = (body: Login) => {

    return new Promise((resolve, reject) => {
        loginService(body).then((res) => resolve(res)).catch((err) => reject(err))
    })

}

export const AuthApi = {
    login
}