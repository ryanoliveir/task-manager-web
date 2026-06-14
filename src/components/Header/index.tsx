import Logo from "../../assets/Logo.png";

export function Header() {
  return (
    <div className="h-52 bg-gray-700 flex items-center justify-center">
      <img src={Logo} alt="Logo" />
    </div>
  );
}
