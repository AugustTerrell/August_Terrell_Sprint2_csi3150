/**
 * COMPONENT: App.jsx (Main Parent Component)
 * ------------------------------------------
 * This is the main component of the app.
 * It stores the `selectedCourses` state (the courses the user has added).
 * It passes data and functions down to child components.
 */
import { useState } from "react";
import { COURSES } from "./courses";
import CourseList from "./CourseList";
import ScheduleSummary from "./ScheduleSummary";
// import { ScheduleSummary } from "./ScheduleSummary";

function App() {
  const [selectedCourses, setSelectedCourses] = useState([]);

  // Adds a course to selectedCourses if it is not already in the list
  const handleAddCourse = (course) => {
    setSelectedCourses((prevCourses) => {
      const exists = prevCourses.find((c) => c.id === course.id);

      if (exists) {
        return prevCourses;
      }

      return [...prevCourses, course];
    });
  }

  const handleRemoveCourse = (course) => {
    setSelectedCourses((prevCourses) => prevCourses.filter((c) => c.id !== course.id));
  }

  return (
    <main>
      <h1>OU CSE Semester Course Planner</h1>
      <p>Selected Courses: {selectedCourses.length}</p>

      <CourseList courses={COURSES} onAddCourse={handleAddCourse} />

      <hr />
      
      <ScheduleSummary selectedCourses={selectedCourses} onRemoveCourse={handleRemoveCourse} />
    </main>
  );
}

export default App;
