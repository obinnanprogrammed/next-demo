import Link from 'next/link'

export default function Dashboard() {
    return (
        <div>
            <p className="text-wow">Welcome!</p>
            <p>Click <Link href="/about">here</Link> to learn more about me.</p>
        </div>
    )
}