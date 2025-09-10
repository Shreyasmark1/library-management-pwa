import { LandingPage } from "@/pages/landing-page";
import { LoginPage } from "@/pages/login-page";
import type { ReactNode } from "react";

export type RouteDefinition = {
    path?: string;
    element?: ReactNode;
    children?: RouteDefinition[];
};

export const getRoleBasedRoutes = (role: string | undefined): RouteDefinition[] => {

    if (!role) return []

    switch (role) {
        case 'admin': return adminRoutes;
        default: return []
    }
}

export const publicRoutes: RouteDefinition[] = [
    {
        path: "/",
        element: <LandingPage />
    },
]

export const authRoutes: RouteDefinition[] = [
    {
        path: "/auth/login",
        element: <LoginPage/>
    }
];

export const adminRoutes: RouteDefinition[] = [
    // {
    //     path: "/admin/dashboard",
    //     element: <AdminNavLayout><AdminDashboardPage /></AdminNavLayout>
    // },
    // {
    //     path: "/admin/product",
    //     element: <AdminNavLayout><AdminProductList /></AdminNavLayout>
    // },
    // {
    //     path: "/admin/product/:productId",
    //     element: <AdminNavLayout><AdminEditProduct /></AdminNavLayout>
    // },
    // {
    //     path: "/admin/order",
    //     element: <AdminNavLayout><AdminOrderListPage /></AdminNavLayout>
    // },
    // {
    //     path: "/admin/users/:userType",
    //     element: <AdminNavLayout><AdminUserListPage /></AdminNavLayout>
    // },
    // {
    //     path: "/admin/pets",
    //     element: <AdminNavLayout><AdminPetListPage /></AdminNavLayout>
    // },
    // {
    //     path: "/admin/pets/:petId",
    //     element: <AdminNavLayout><PetDetailPage /></AdminNavLayout>
    // },
    // {
    //     path: "/admin/appointments",
    //     element: <AdminNavLayout><AppointmentList /></AdminNavLayout>
    // },
    // {
    //     path: "/admin/appointments/:appointmentId",
    //     element: <AdminNavLayout><AppointmentDetails /></AdminNavLayout>
    // }
];