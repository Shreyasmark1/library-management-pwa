import type { PropsWithChildren } from "react";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "./form"
import type { Control, ControllerRenderProps } from "react-hook-form";
import { cn } from "@/lib/utils";

type Props = PropsWithChildren & {
    control?: Control<any, any>
    className?: string,
    labelStyle?: string,
    name?: string,
    label?: string,
    htmlFor?: string,
    render?: (field: ControllerRenderProps<any, string>) => React.ReactNode;
}

export const FormFieldWrapper = (props: Props) => {

    return (
        <FormField
            name={props.name ? props.name : ""}
            control={props.control}
            render={({ field }) => (
                <FormItem>
                    <FormLabel htmlFor={props.htmlFor} className={cn("w-full", props.label ? props.labelStyle : "")}>{props.label ? props.label : ""}</FormLabel>
                    <FormControl>
                        {props.render ? props.render(field) : props.children}
                    </FormControl>
                    <FormDescription/>
                    <FormMessage />
                </FormItem>
            )}
        />

    )
}