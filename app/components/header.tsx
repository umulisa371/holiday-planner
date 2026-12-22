
'use client'

import { Mail, Phone, Search, Menu, X, ChevronDown } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const pathname = usePathname();
  const router = useRouter();

  const activeStyle =
    "text-[#c5a15d] line-through decoration-[#c5a15d] decoration-2";

  const getLinkClass = (
    href: string,
    baseClass = "text-lg font-medium transition-colors hover:text-[#c5a15d]"
  ) => `${baseClass} ${pathname === href ? activeStyle : "text-white"}`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!searchQuery.trim()) return;

    router.push(
      `/pages/tour?search=${encodeURIComponent(searchQuery.trim())}`
    );

    setIsSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <main className="w-full">

      {/* TOP HEADER */}
      {/* TOP HEADER */}
<header className="flex w-full items-center justify-between gap-2 border-b border-zinc-700 bg-[#1f1d1d] px-2 py-4 text-amber-50 sm:px-6 sm:py-7">

  <div className="flex min-w-0 flex-row items-center gap-2 sm:gap-5">
  <p className="flex items-center whitespace-nowrap text-[10px] sm:text-base">
    <Mail className="mr-1 h-3 w-3 shrink-0 sm:h-4 sm:w-4" />
    holidayplanners@gmail.com
  </p>

  <p className="flex items-center whitespace-nowrap text-[10px] sm:text-base">
    <Phone className="mr-1 h-3 w-3 shrink-0 sm:h-4 sm:w-4" />
    +1 (234) 567-890
  </p>
</div>

  <div className="flex shrink-0 items-center gap-2 sm:gap-3">
    <FaFacebookF className="h-3 w-3 sm:h-5 sm:w-5 hover:text-blue-400" />
    <span>|</span>
    <FaInstagram className="h-3 w-3 sm:h-5 sm:w-5 hover:text-pink-400" />
    <span>|</span>
    <FaTwitter className="h-3 w-3 sm:h-5 sm:w-5 hover:text-blue-400" />
  </div>

</header>

      {/* NAVIGATION */}
      <div className="relative z-50 mx-auto -mt-5 w-full px-2 sm:-mt-7 sm:w-[95%] sm:px-0">
     <nav
  className={`z-50 flex w-full min-w-0 items-center justify-between gap-2
    border-b border-zinc-300 bg-white px-2 py-3
    transition-all duration-500 ease-in-out
    dark:border-zinc-700 dark:bg-zinc-900 sm:px-6 sm:py-5
    ${
      isScrolled
        ? "fixed left-0 top-0 rounded-none"
        : "relative mx-auto max-w-7xl rounded-lg"
    }`}
>

          <div className="truncate text-sm font-bold text-zinc-800 dark:text-white sm:text-2xl">
            <Link
              href="/pages/dashboard"
              className="text-2xl font-bold text-zinc-800 dark:text-white"
            >
              Holiday Planner
            </Link>
          </div>

          <div className="flex items-center gap-3">

            <Link
  href="/pages/tour/single"
  className="whitespace-nowrap rounded bg-[#c5a15d] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#ae8b49] sm:px-4 sm:text-sm"
>
  RESERVE
</Link>

            {/* SEARCH BUTTON */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search"
              className="rounded-full p-2 hover:bg-gray-100"
            >
              <Search className="h-5 w-5 text-zinc-700 sm:h-6 sm:w-6" />
            </button>

            {/* SEARCH OVERLAY */}
            {isSearchOpen && (
              <div className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#2c2c2c] text-white">

                <div className="mx-auto flex w-full max-w-7xl justify-end px-8 py-8 md:px-14">
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    aria-label="Close search"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition-colors hover:border-[#c5a15d] hover:text-[#c5a15d]"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="mx-auto w-full max-w-4xl px-8">
                  <form
                    onSubmit={handleSearchSubmit}
                    className="flex items-center border-b-2 border-white pb-3"
                  >
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search"
                      autoFocus
                      className="w-full bg-transparent text-2xl text-white placeholder-gray-300 outline-none"
                    />

                    <button
                      type="submit"
                      aria-label="Submit search"
                      className="p-2 text-white transition-colors hover:text-[#c5a15d]"
                    >
                      <Search className="h-7 w-7" />
                    </button>
                  </form>
                </div>

                <div className="relative h-24">
                  <div className="pointer-events-none absolute -bottom-6 right-6 select-none opacity-15">
                    <div className="flex h-36 w-36 items-center justify-center rounded-full border-4 border-[#c5a15d] text-4xl font-bold text-[#c5a15d]">
                      HP
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* MENU BUTTON */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="rounded-full p-2 hover:bg-gray-100"
            >
              <Menu className="h-5 w-5 text-zinc-700 sm:h-6 sm:w-6" />
            </button>

            {/* FULL SCREEN MENU */}
            {isMenuOpen && (
              <div className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#2c2c2c] text-white">

                {/* MENU HEADER */}
                <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-8 py-8 md:px-14">

                  <Link
                    href="/"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3"
                  >
                    <h2 className="text-2xl font-bold tracking-wide">
                      <span className="text-[#c5a15d]">Holiday</span> Planners
                    </h2>
                  </Link>

                  <button
                    onClick={() => setIsMenuOpen(false)}
                    aria-label="Close menu"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition-colors hover:border-[#c5a15d] hover:text-[#c5a15d]"
                  >
                    <X size={20} />
                  </button>

                </div>

                {/* MENU LINKS */}
                <div className="relative flex flex-1 items-center">

                  <div className="w-full max-w-md bg-[#383838] py-10 pl-12 pr-8 md:max-w-lg md:pl-24">

                    <div className="flex flex-col items-start gap-4">

                      <Link
                        href="/"
                        onClick={() => setIsMenuOpen(false)}
                        className={getLinkClass("/")}
                      >
                        Home
                      </Link>

                      <Link
                        href="/pages/about"
                        onClick={() => setIsMenuOpen(false)}
                        className={getLinkClass("/pages/about")}
                      >
                        About
                      </Link>

                      {/* DESTINATION DROPDOWN */}
                      <div className="flex flex-col items-start">

                        <button
                          onClick={() =>
                            setOpenDropdown(
                              openDropdown === "destination" ? "" : "destination"
                            )
                          }
                          className={`flex items-center gap-1.5 text-lg font-medium transition-colors hover:text-[#c5a15d] ${
                            pathname.startsWith("/pages/destination")
                              ? activeStyle
                              : "text-white"
                          }`}
                        >
                          Destination

                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${
                              openDropdown === "destination" ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {openDropdown === "destination" && (
                          <div className="mt-2.5 flex flex-col items-start gap-2.5 border-l border-white/20 pl-4 text-base text-gray-300">

                            <Link
                              href="/pages/destination"
                              onClick={() => setIsMenuOpen(false)}
                              className={getLinkClass(
                                "/pages/destination",
                                "text-base hover:text-[#c5a15d]"
                              )}
                            >
                              Destination
                            </Link>

                            <Link
                              href="/pages/destination/single"
                              onClick={() => setIsMenuOpen(false)}
                              className={getLinkClass(
                                "/pages/destination/single",
                                "text-base hover:text-[#c5a15d]"
                              )}
                            >
                              Destination Details
                            </Link>

                          </div>
                        )}

                      </div>

                      {/* TOUR DROPDOWN */}
                      <div className="flex flex-col items-start">

                        <button
                          onClick={() =>
                            setOpenDropdown(
                              openDropdown === "tour" ? "" : "tour"
                            )
                          }
                          className={`flex items-center gap-1.5 text-lg font-medium transition-colors hover:text-[#c5a15d] ${
                            pathname.startsWith("/pages/tour")
                              ? activeStyle
                              : "text-white"
                          }`}
                        >
                          Tour

                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${
                              openDropdown === "tour" ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {openDropdown === "tour" && (
                          <div className="mt-2.5 flex flex-col items-start gap-2.5 border-l border-white/20 pl-4 text-base text-gray-300">

                            <Link
                              href="/pages/tour"
                              onClick={() => setIsMenuOpen(false)}
                              className={getLinkClass(
                                "/pages/tour",
                                "text-base hover:text-[#c5a15d]"
                              )}
                            >
                              Tour
                            </Link>

                            <Link
                              href="/pages/tour/single"
                              onClick={() => setIsMenuOpen(false)}
                              className={getLinkClass(
                                "/pages/tour/single",
                                "text-base hover:text-[#c5a15d]"
                              )}
                            >
                              Tour Detail
                            </Link>

                          </div>
                        )}

                      </div>

                      {/* BLOG DROPDOWN */}
                      <div className="flex flex-col items-start">

                        <button
                          onClick={() =>
                            setOpenDropdown(
                              openDropdown === "blog" ? "" : "blog"
                            )
                          }
                          className={`flex items-center gap-1.5 text-lg font-medium transition-colors hover:text-[#c5a15d] ${
                            pathname.startsWith("/pages/blog")
                              ? activeStyle
                              : "text-white"
                          }`}
                        >
                          Blog

                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${
                              openDropdown === "blog" ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {openDropdown === "blog" && (
                          <div className="mt-2.5 flex flex-col items-start gap-2.5 border-l border-white/20 pl-4 text-base text-gray-300">

                            <Link
                              href="/pages/blog"
                              onClick={() => setIsMenuOpen(false)}
                              className={getLinkClass(
                                "/pages/blog",
                                "text-base hover:text-[#c5a15d]"
                              )}
                            >
                              Blog
                            </Link>

                            <Link
                              href="/pages/blog/single"
                              onClick={() => setIsMenuOpen(false)}
                              className={getLinkClass(
                                "/pages/blog/single",
                                "text-base hover:text-[#c5a15d]"
                              )}
                            >
                              Blog Details
                            </Link>

                          </div>
                        )}

                      </div>

                      <Link
                        href="/pages/contact"
                        onClick={() => setIsMenuOpen(false)}
                        className={getLinkClass("/pages/contact")}
                      >
                        Contact us
                      </Link>

                    </div>
                  </div>

                  {/* SOCIAL ICONS */}
                  <div className="absolute bottom-16 right-12 z-10 flex flex-col gap-3 md:right-28">

                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Facebook"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c5a15d] text-white transition-transform hover:scale-110"
                    >
                      <FaFacebookF size={16} />
                    </a>

                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c5a15d] text-white transition-transform hover:scale-110"
                    >
                      <FaInstagram size={16} />
                    </a>

                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Twitter"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c5a15d] text-white transition-transform hover:scale-110"
                    >
                      <FaTwitter size={16} />
                    </a>

                  </div>
                </div>
              </div>
            )}

          </div>
        </nav>
      </div>
    </main>
  );
}
