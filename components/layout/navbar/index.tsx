import CartModal from "components/cart/modal";
import LogoSquare from "components/logo-square";
import Link from "next/link";
import ThemeToggle from "./theme-toggle";

const { SITE_NAME } = process.env;

export async function Navbar() {
  return (
    <nav className="relative flex items-center justify-between p-4 lg:px-6">
      <div className="flex w-full items-center">
        <div className="flex w-full md:w-1/3">
          <Link
            href="/"
            prefetch={true}
            className="mr-2 flex w-full items-center justify-center md:w-auto lg:mr-6"
          >
            <LogoSquare />
            <div className="ml-2 flex-none text-sm font-medium uppercase md:hidden lg:block">
              {SITE_NAME}
            </div>
          </Link>
        </div>
        <div className="flex justify-end md:w-1/3 gap-4 items-center">
          <ThemeToggle />
          <CartModal />
        </div>
      </div>
    </nav>
  );
}
