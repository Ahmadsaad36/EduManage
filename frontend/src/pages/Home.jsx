
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/courses");
                const data = await response.json();

                if (response.ok) {
                    setCourses(data);
                }
            } catch (error) {
                console.log("Failed to load courses:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, []);

    return (
        <>
            <Navbar />

            <section className="hero" id="home">
                <h1>Upgrade Your Skills With EduManage</h1>

                <p>
                    Explore quality courses and start your learning journey today.
                </p>

                <button
                    className="explore-btn"
                    onClick={() =>
                        document.getElementById("courses").scrollIntoView({
                            behavior: "smooth"
                        })
                    }
                >
                    Explore Courses
                </button>
            </section>

            <section className="courses" id="courses">
                <h2>Popular Courses</h2>

                {loading ? (
                    <p>Loading courses...</p>
                ) : courses.length === 0 ? (
                    <p>No courses available right now.</p>
                ) : (
                    <div className="course-container">
                        {courses.map((course) => (
                            <div className="course-card" key={course._id}>
                                <h3>{course.title}</h3>

                                <p>{course.description}</p>

                                <p>
                                    Category: {course.category?.name || "General"}
                                </p>

                                <strong>Rs. {course.price}</strong>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <section className="about" id="about">
                <h2>About EduManage</h2>

                <p>
                    EduManage helps students discover courses and develop
                    professional skills.
                </p>
            </section>

            <Footer />
        </>
    );
}

export default Home;
