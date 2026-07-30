import api from "../api/axios";

import type {
    PredictionResponse
} from "../types/prediction";

export async function predict(
    data: unknown
) {

    const response =
        await api.post<PredictionResponse>(
            "/prediction",
            data
        );

    return response.data;

}