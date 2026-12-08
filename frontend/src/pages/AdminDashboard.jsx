
import { useNavigate, Link } from "react-router-dom";

function AdminDashboard() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <div className="admin-dashboard">
            <h1>EduManage Admin Panel</h1>

            <p>Welcome to your Admin Dashboard!</p>

            <div className="admin-cards">

                <Link to="/admin/courses" className="admin-card">
                    <h2>Courses</h2>
                    <p>Manage all courses</p>
                    <strong>Manage Courses →</strong>
                </Link>

                <Link to="/admin/categories" className="admin-card">
    <h2>Categories</h2>
    <p>Manage course categories</p>
    <strong>Manage Categories →</strong>
</Link>
                <div className="admin-card">
                    <h2>Students</h2>
                    <p>Manage registered students</p>
                </div>

            </div>

            <button onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
}

export default AdminDashboard;
