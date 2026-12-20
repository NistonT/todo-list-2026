import { pageRouter } from "@/shared/consts/page-router";
import { ArrowLeft } from "lucide-react";
import { m } from "motion/react";
import { Link } from "react-router";

export const LinkBack = () => {
  return (
    <m.div className="mt-8">
      <Link to={pageRouter.HOME} className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-700 font-medium transition-colors group">
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span>Вернуться к списку дел</span>
      </Link>
    </m.div>
  );
};
