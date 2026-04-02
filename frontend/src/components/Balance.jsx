export function Balance({ value }) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-md border">
            <p className="text-sm text-gray-500">Your Balance</p>
            <h2 className="text-3xl font-bold mt-2 text-gray-800">
                ₹ {value}
            </h2>
        </div>
    )
}