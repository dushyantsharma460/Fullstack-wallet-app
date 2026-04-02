import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom";

export function Users() {
    const [users, setUser] = useState([]);
    const [filter, setFilter] = useState("")
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:3000/api/v1/user/users?filter=" + filter,
            {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("token")
                }
            }
        )
            .then(response => {
                setUser(response.data.users)
            })
    }, [filter])

    return (
        <div className="bg-white p-6 mt-6 rounded-2xl shadow">

            <h2 className="text-xl font-semibold mb-4">Users</h2>

            {/* Search */}
            <input
                type="text"
                placeholder="Search users..."
                className="w-full px-3 py-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => setFilter(e.target.value)}
            />

            {/* Users List */}
            <div className="space-y-3">
                {users.map((user, index) => (
                    <div
                        key={index}
                        className="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-semibold">
                                {user.name[0].toUpperCase()}
                            </div>
                            <span className="font-medium">{user.name}</span>
                        </div>

                        <button onClick={(e) => {
                            //Important
                            navigate("/send?id=" + user._id + "&name=" + user.name)
                        }} className="bg-blue-600 text-white px-4 py-1 rounded-lg hover:bg-blue-700">
                            Send
                        </button>
                    </div>
                ))}
            </div>

        </div>
    )
}