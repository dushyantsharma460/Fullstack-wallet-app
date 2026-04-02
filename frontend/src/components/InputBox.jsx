export function InputBox({ label, placeholder, onChange }) {
    return (
        <div className="w-full mt-3">
            <label className="text-sm font-medium text-gray-700">
                {label}
            </label>
            <input
                type="text"
                placeholder={placeholder}
                onChange={onChange}
                className="w-full px-3 py-2 border rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
    )
}