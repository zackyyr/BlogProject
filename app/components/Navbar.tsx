import Link from "next/link";
import { ModeToggle } from "./ModeToggle";

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between mb-10 py-4">
            <div className="text-lg font-semibold">
                BlogProject
            </div>

            <ul className="flex items-center gap-6 text-sm">
                <li>
                    <Link href="/" className="hover:underline">
                        Home
                    </Link>
                </li>
                <li>
                    <Link href="/articles" className="hover:underline">
                        Articles
                    </Link>
                </li>
                <li>
                    <Link href="/about" className="hover:underline">
                        About
                    </Link>
                </li>
                <li>
                    <ModeToggle />
                </li>
            </ul>
        </nav>
    )
}
