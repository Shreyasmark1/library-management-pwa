import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { useLicense } from "@/lib/context/license-context";
import { Navigate } from "react-router-dom";
import { useUser } from "@/lib/context/user-context";
import { AppConstants } from "@/config/AppConstants";
import { useMutation } from "@/lib/hook/async-query";
import type { ApiResponse } from "@/schemas/api-response";
import { loginSchema, type Login } from "@/schemas/auth";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthApi } from "@/api/auth-api";
import { FormFieldWrapper } from "@/components/ui/form-field";
import { Form } from "@/components/ui/form";

export const LoginPage = () => {

    const { license } = useLicense();
    const { user, setUser } = useUser();

    const formContext = useForm({ resolver: zodResolver(loginSchema) });

    const handleApiError = ({ message }: { message: string }) => alert(message);

    const loginApi = useMutation({
        fn: AuthApi.login,
        onSuccess: (res: ApiResponse) => {
            if (res.isSuccess) {
                const user = res.data.user
                setUser(user)
            } else {
                handleApiError({ message: res.message })
            }
        },
        onError(error) {
            handleApiError({ message: error.message })
        },
    })

    const onSubmit = (data: Login) => loginApi.mutate(data);

    if (!license) return <Navigate to={"/"} />
    if (user) return <Navigate to={"/home"} />

    return (
        <div className="h-screen flex justify-center items-center bg-black">
            <div className="px-4 sm:px-6 lg:px-8 flex-1">
                <div className="flex justify-end mb-5"><ThemeToggle /></div>
                <div className="h-120 md:h-[80dvh] flex flex-col bg-[url('https://images.pexels.com/photos/990432/pexels-photo-990432.jpeg')] bg-cover bg-center bg-no-repeat rounded-2xl">
                    <div className="flex flex-col justify-center items-center h-full bg-zinc-800 opacity-75">
                        <Form {...formContext}>
                            <form onSubmit={formContext.handleSubmit(onSubmit)} className="p-10 md:ps-10 md:pb-10 border border-white rounded-2xl">
                                <h1 className="text-xl md:text-3xl lg:text-5xl text-white">
                                    Login To Your Account
                                </h1>
                                <FormFieldWrapper
                                    control={formContext.control}
                                    name="username"
                                    render={(field) => (
                                        <Input placeholder="Username" {...field} className="text-white mt-5" />
                                    )}
                                />
                                <FormFieldWrapper
                                    control={formContext.control}
                                    name="password"
                                    render={(field) => (
                                        <Input placeholder="Password" {...field} className="text-white mt-5" />
                                    )}
                                />
                                <Button className="mt-5" variant="outline">Submit</Button>
                            </form>
                        </Form>
                        <div className="text-white">
                            version: {AppConstants.appVersion}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}