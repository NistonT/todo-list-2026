import type { RootState } from "@/app/store/store";
import { useLogout } from "@/features/logout/hook/useLogout";
import { pageRouter } from "@/shared/consts/page-router";
import { ButtonIcon, LinkIcon } from "@/shared/ui";
import { LogOut, User } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useSelector } from "react-redux";

export const AuthLinks = () => {
  const isAuth = useSelector((state: RootState) => state.user.isAuth);

  const { handleLogout } = useLogout();

  return (
    <AnimatePresence mode="wait">
      {isAuth && (
        <m.div className="flex items-center gap-3" initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3, ease: "easeOut" }}>
          <m.div>
            <LinkIcon to={pageRouter.PROFILE} icon={User}>
              Profile
            </LinkIcon>
          </m.div>

          <m.div>
            <ButtonIcon onClick={handleLogout} icon={LogOut}>
              Logout
            </ButtonIcon>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
};
