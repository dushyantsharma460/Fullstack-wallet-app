import { Link } from "react-router-dom"

export function BottomWarning({ label, buttonText, to }) {
    return (
        <div className="text-sm text-gray-600 flex justify-center gap-1 mt-4">
            <span>{label}</span>
            <Link to={to} className="text-blue-600 font-medium hover:underline">
                {buttonText}
            </Link>
        </div>
    )
}