import type { RootState } from "@/app/store/store";
import { useLogout } from "@/features/logout/hook/useLogout";
import { pageRouter } from "@/shared/consts/page-router";
import { ButtonIcon, LogoHeader } from "@/shared/ui";
import { LogOut } from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router";

export const Header = () => {
  const isAuth = useSelector((state: RootState) => state.user.isAuth);

  const { handleLogout } = useLogout();

  return (
    <header className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
      <div className="flex justify-between w-full">
        <LogoHeader />

        {isAuth && <Link to={pageRouter.PROFILE}>Profile</Link>}

        {isAuth && (
          <ButtonIcon onClick={handleLogout} icon={LogOut}>
            Logout
          </ButtonIcon>
        )}
      </div>
    </header>
  );
};
