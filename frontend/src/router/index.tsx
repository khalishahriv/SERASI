import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import MainLayout from "../layout/MainLayout";

import Home from "../pages/Home";
import Assessment from "../pages/Assessment";
import Result from "../pages/Result";
import NotFound from "../pages/NotFound";

export default function Router() {

    return (

        <BrowserRouter>

            <Routes>

                <Route element={<MainLayout />}>

                    <Route path="/" element={<Home />} />


                    <Route
                        path="/penilaian"
                        element={<Assessment />}
                    />

                    <Route
                        path="/hasil"
                        element={<Result />}
                    />

                </Route>

                <Route path="*" element={<NotFound />} />

            </Routes>

        </BrowserRouter>

    );

}