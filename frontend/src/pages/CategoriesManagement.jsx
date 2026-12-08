
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function CategoriesManagement() {
    const [categories, setCategories] = useState([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [editId, setEditId] = useState(null);
    const navigate = useNavigate();

    const getHeaders = () => ({
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`
    });

    const fetchCategories = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/categories");
            const data = await response.json();
            setCategories(data);
        } catch (error) {
            alert("Failed to load categories");
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const url = editId
            ? `http://localhost:5000/api/categories/${editId}`
            : "http://localhost:5000/api/categories";

        try {
            const response = await fetch(url, {
                method: editId ? "PUT" : "POST",
                headers: getHeaders(),
                body: JSON.stringify({ name, description })
            });

            const data = await response.json();

            if (response.ok) {
                alert(editId ? "Category Updated!" : "Category Added!");
                setName("");
                setDescription("");
                setEditId(null);
                fetchCategories();
            } else {
                alert(data.message || "Operation failed");
            }
        } catch (error) {
            alert("Server connection failed!");
        }
    };

    const handleEdit = (category) => {
        setName(category.name);
        setDescription(category.description || "");
        setEditId(category._id);
        window.scrollTo(0, 0);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this category?")) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:5000/api/categories/${id}`,
                {
                    method: "DELETE",
                    headers: getHeaders()
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert("Category Deleted!");
                fetchCategories();
            } else {
                alert(data.message || "Delete failed");
            }
        } catch (error) {
            alert("Server connection failed!");
        }
    };

    return (
        <div className="management-container">
            <h1>Categories Management</h1>

            <h2>{editId ? "Update Category" : "Add New Category"}</h2>

            <form className="management-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Category Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Category Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <button type="submit">
                    {editId ? "Update Category" : "Add Category"}
                </button>

                {editId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditId(null);
                            setName("");
                            setDescription("");
                        }}
                    >
                        Cancel
                    </button>
                )}
            </form>

            <h2>All Categories</h2>

            <div className="management-list">
                {categories.map((category) => (
                    <div className="management-item" key={category._id}>
                        <h3>{category.name}</h3>
                        <p>{category.description}</p>

                        <button onClick={() => handleEdit(category)}>
                            Edit
                        </button>

                        <button onClick={() => handleDelete(category._id)}>
                            Delete
                        </button>
                    </div>
                ))}
            </div>

            <button onClick={() => navigate("/admin")}>
                Back to Dashboard
            </button>
        </div>
    );
}

export default CategoriesManagement;
