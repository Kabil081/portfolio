const Navbar = () => {
    const navitems = [
      {name:"Home",link:"/"},
      { name: "Projects", link: "/projects" },
      { name: "About Me", link: "/about_me" },
      { name: "Skills", link: "/skills" },
      { name: "Contact Me", link: "/contact_me" },
    ];
  
    return (
      <nav
        className="fixed top-5 left-1/2 -translate-x-1/2 z-[999]
                   bg-black/40 backdrop-blur-md rounded-full px-8 py-3
                   border border-white/20 text-white shadow-lg flex items-center gap-8"
      >
        {navitems.map((item, index) => (
          <a
            key={index}
            href={item.link}
            className="text-white hover:text-cyan-300 text-sm font-medium transition-colors duration-300 relative
                       after:content-[''] after:absolute after:w-0 after:h-[2px] after:left-0 after:-bottom-1
                       after:bg-cyan-400 hover:after:w-full after:transition-all after:duration-300"
          >
            {item.name}
          </a>
        ))}
      </nav>
    );
  };
  
  export default Navbar;
  