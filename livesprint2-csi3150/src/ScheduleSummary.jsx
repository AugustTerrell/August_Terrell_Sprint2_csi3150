// For more info on the CSS console warnings I was seeing in class, see my email.

import React from 'react';

const ScheduleSummary = ({ selectedCourses, onRemoveCourse }) => {
    const totalCredits = selectedCourses.reduce((sum, course) => sum += course.credits, 0);

    if (selectedCourses.length === 0) {
        return (<div>No courses selected yet.</div>);
    }
    
    return (
        <div>
            <h2>Schedule Summary</h2>

            <ul>
                {selectedCourses.map((course) => (
                    <li key={course.id}>
                        <span>
                            <strong>{course.code}</strong> — {course.title} ({course.credits}{" "}cr)
                        </span>
                        <button onClick={() => onRemoveCourse(course)}>Remove</button>
                    </li>
                ))}
            </ul>

            <div>Total Credits: {totalCredits}</div>

            {totalCredits > 16 && (<div>Warning: Credit overload (total exceeds 16 credits).</div>)}
        </div>
    );
}

export default ScheduleSummary;