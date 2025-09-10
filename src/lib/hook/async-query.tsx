import { useEffect, useState } from "react";

type UseMutationOptions = {
    fn: (...arg: any[]) => Promise<any>,
    onSuccess: (data: any) => void,
    onError: (error: Error) => void
}

type UseQueryOptions = {
    fn: (...arg: any[]) => Promise<any>,
    enable?: boolean,
    params?: any,
}

type UseMutationResult = {
    mutate: (...arg: any[]) => void,
    isLoading: boolean
}

type UseQueryResult = {
    data: any | undefined,
    isLoading: boolean,
    error: any,
    refetch: () => void,
}

export const useMutation = ({ fn, onSuccess, onError }: UseMutationOptions): UseMutationResult => {

    const [isLoading, setIsLoading] = useState(false);

    const mutate = (...arg: any[]) => {

        setIsLoading(true)

        fn(...arg)
            .then((res) => onSuccess(res))
            .catch((err) => onError(err))
            .finally(() => setIsLoading(false))
    }

    return { mutate, isLoading }
};

export const useQuery = ({ fn, enable = true, params, }: UseQueryOptions): UseQueryResult => {

    const [data, setData] = useState(undefined);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<Error | undefined>(undefined);

    const fetch = async () => {

        if (!enable) return;

        setData(undefined);
        setIsLoading(true);
        setError(undefined);

        try {

            const response = params ? await fn(params) : await fn();

            setData(response)

        } catch (error: any) {

            setError(error)

        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        if (enable) fetch();
    }, [enable, params])

    const refetch = () => fetch();

    return { data, isLoading, refetch, error }
}