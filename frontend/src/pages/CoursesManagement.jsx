
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function CoursesManagement() {
    const [courses, setCourses] = useState([]);
    const [categories, setCategories] = useState([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const getHeaders = () => ({
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`
    });

    const fetchCourses = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/courses");
            const data = await response.json();

            if (response.ok) {
                setCourses(data);
            } else {
                setMessage(data.message || "Unable to load courses");
            }
        } catch (error) {
            setMessage("Server connection failed");
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/categories");
            const data = await response.json();

            if (response.ok) {
                setCategories(data);
            }
        } catch (error) {
            setMessage("Unable to load categories");
        }
    };

    useEffect(() => {
        fetchCourses();
        fetchCategories();
    }, []);

    const resetForm = () => {
        setTitle("");
        setDescription("");
        setCategory("");
        setPrice("");
        setImage("");
        setEditId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!category) {
            setMessage("Please select a category");
            return;
        }

        const courseData = {
            title,
            description,
            category,
            price: Number(price),
            image
        };

        try {
            const url = editId
                ? `http://localhost:5000/api/courses/${editId}`
                : "http://localhost:5000/api/courses";

            const response = await fetch(url, {
                method: editId ? "PUT" : "POST",
                headers: getHeaders(),
                body: JSON.stringify(courseData)
            });

            const data = await response.json();

            if (response.ok) {
                setMessage(editId ? "Course updated successfully!" : "Course added successfully!");
                resetForm();
                fetchCourses();
            } else {
                setMessage(data.message || "Operation failed");
            }
        } catch (error) {
            setMessage("Server connection failed");
        }
    };

    const handleEdit = (course) => {
        setTitle(course.title);
        setDescription(course.description);
        setCategory(course.category?._id || "");
        setPrice(course.price);
        setImage(course.image || "");
        setEditId(course._id);
        window.scrollTo(0, 0);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this course?")) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:5000/api/courses/${id}`,
                {
                    method: "DELETE",
                    headers: getHeaders()
                }
            );

            const data = await response.json();

            if (response.ok) {
                setMessage("Course deleted successfully!");
                fetchCourses();
            } else {
                setMessage(data.message || "Delete failed");
            }
        } catch (error) {
            setMessage("Server connection failed");
        }
    };

    return (
        <div className="management-container">
            <h1>Courses Management</h1>

            {message && <p>{message}</p>}

            <form className="management-form" onSubmit={handleSubmit}>
                <h2>{editId ? "Update Course" : "Add New Course"}</h2>

                <input
                    type="text"
                    placeholder="Course Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Course Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                >
                    <option value="">Select Category</option>

                    {categories.map((item) => (
                        <option key={item._id} value={item._id}>
                            {item.name}
                        </option>
                    ))}
                </select>

                <input
                    type="number"
                    placeholder="Course Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    min="0"
                    required
                />

                <input
                    type="text"
                    placeholder="Course Image URL (Optional)"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                />

                <button type="submit">
                    {editId ? "Update Course" : "Add Course"}
                </button>

                {editId && (
                    <button type="button" onClick={resetForm}>
                        Cancel Edit
                    </button>
                )}
            </form>

            <h2>All Courses</h2>

            <div className="management-list">
                {courses.map((course) => (
                    <div className="management-item" key={course._id}>
                        <h3>{course.title}</h3>
                        <p>{course.description}</p>
                        <p>Category: {course.category?.name || "N/A"}</p>
                        <p>Price: Rs. {course.price}</p>

                        <button onClick={() => handleEdit(course)}>
                            Edit
                        </button>

                        <button onClick={() => handleDelete(course._id)}>
                            Delete
                        </button>
                    </div>
                ))}

                {courses.length === 0 && (
                    <p>No courses available.</p>
                )}
            </div>

            <button onClick={() => navigate("/admin")}>
                Back to Dashboard
            </button>
        </div>
    );
}

export default CoursesManagement;
