import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const PublicNavbar = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return (
    <nav
      className="mx-auto flex min-h-[72px] w-[calc(100%-36px)] max-w-[1160px] flex-wrap items-center justify-between gap-y-3 py-3 md:h-[88px] md:min-h-0 md:w-[calc(100%-64px)] md:flex-nowrap md:py-0"
      aria-label="Main navigation"
    >
      <Link
        to="/"
        className="flex shrink-0 items-center gap-2 text-[17px] font-bold tracking-[-.04em]"
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#f4a248] text-white">
          S/
        </span>
        <span>Abhishek</span>
      </Link>
      <div className="order-3 flex w-full items-center justify-center gap-5 text-[11px] md:order-none md:w-auto md:gap-8 md:text-xs">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `font-bold transition hover:text-[#18221f] ${isActive ? "text-[#d4773d]" : "text-[#68736c]"}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/features"
          className={({ isActive }) =>
            `font-bold transition hover:text-[#18221f] ${isActive ? "text-[#d4773d]" : "text-[#68736c]"}`
          }
        >
          Features
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `font-bold transition hover:text-[#18221f] ${isActive ? "text-[#d4773d]" : "text-[#68736c]"}`
          }
        >
          About
        </NavLink>
        <NavLink
          to="/faq"
          className={({ isActive }) =>
            `font-bold transition hover:text-[#18221f] ${isActive ? "text-[#d4773d]" : "text-[#68736c]"}`
          }
        >
          FAQ
        </NavLink>
      </div>
      <div className="order-2 flex shrink-0 items-center gap-3 text-[10px] font-bold md:order-none md:gap-6 md:text-xs">
        {isAuthenticated ? (
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-[3px] bg-[#1b2925] px-3 py-3 text-white shadow-lg shadow-[#1b2925]/10 transition hover:-translate-y-0.5 hover:bg-[#2c403a] md:gap-3 md:px-3.5"
          >
            Open workspace <span aria-hidden="true">↗</span>
          </Link>
        ) : (
          <>
            <Link
              to="/login"
              className="hidden transition hover:text-[#18221f] md:block"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-[3px] bg-[#1b2925] px-3 py-3 text-white shadow-lg shadow-[#1b2925]/10 transition hover:-translate-y-0.5 hover:bg-[#2c403a] md:gap-3 md:px-3.5"
            >
              Get started <span aria-hidden="true">↗</span>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default PublicNavbar;
