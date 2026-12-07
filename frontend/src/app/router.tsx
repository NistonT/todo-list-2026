import { AuthPage, HomePage } from "@/pages";
import { pageRouter } from "@/shared/consts/page-router";
import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";

const ProfilePage = lazy(() => import("@/pages/ProfilePage"));

export const Router = () => {
  return (
    <Routes>
      <Route path={pageRouter.HOME} element={<HomePage />} />
      <Route path={pageRouter.AUTH} element={<AuthPage />} />

      <Route
        path={pageRouter.PROFILE}
        element={
          <Suspense fallback={"Loader"}>
            <ProfilePage />
          </Suspense>
        }
      />
    </Routes>
  );
};
