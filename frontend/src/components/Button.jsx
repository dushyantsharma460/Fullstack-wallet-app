export function Button({ label, onClick }) {
    return (
        <button
            onClick={onClick}
            className="w-full bg-blue-600 text-white py-2 rounded-lg mt-4 hover:bg-blue-700 transition duration-200"
        >
            {label}
        </button>
    )
}
