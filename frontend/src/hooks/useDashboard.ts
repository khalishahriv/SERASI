import { useEffect, useState } from "react";

import { getDashboardSummary } from "../services/dashboardService";

import type { DashboardSummary } from "../types/dashboard";

export function useDashboard() {

    const [dashboard, setDashboard] =
        useState<DashboardSummary | null>(null);

    const [loading, setLoading] =
        useState(true);

    async function load() {

    try {

        const result = await getDashboardSummary();

        console.log(result);

        setDashboard(result);

    } catch (err) {

        console.error(err);

    } finally {

        setLoading(false);

    }

    }

    useEffect(() => {

        load();

    }, []);

    return {

        dashboard,

        loading,

        reload: load,

    };

}