import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="BarberIA — página inicial">
      <span className="logo-mark" aria-hidden="true">✂</span>
      Barber<span>IA</span>
    </Link>
  );
}
