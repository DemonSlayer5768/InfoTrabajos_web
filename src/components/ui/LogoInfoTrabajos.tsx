import { Link } from "react-router-dom";

const svgLogo = "/logo.svg";

export function LogoInfoTrabajos() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2"
      aria-label="InfoTrabajos, inicio"
    >
      <span className="relative flex size-10 rotate-[-7deg] items-center justify-center rounded-xl bg-warning shadow-md shadow-border">
        <img
          src={svgLogo}
          alt=""
          aria-hidden="true"
          className="h-6 w-6 object-contain"
        />
      </span>
      <span className="text-xl font-black tracking-tight text-text">
        Info<span className="text-warning">Trabajos</span>
      </span>
    </Link>
  );
}
