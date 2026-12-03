import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./component/Dashboard";
import Sidebar from "./component/Sidebar";
import LessonReader from "./component/LessonReader";
import sampleContentPages from "./data/sampleContentPages";
import CourseList from "./component/CourseList";
import sampleCourses from "./data/sampleCourses";

function App() {
  const [focusMode, setFocusMode] = useState(false);

  return (
    <div className="md:flex">
      {!focusMode && <Sidebar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard courses={sampleCourses} pages={sampleContentPages} />} />
          <Route path="/courses" element={<CourseList courses={sampleCourses} />} />
          <Route
            path="/lesson"
            element={
              <LessonReader
                pages={sampleContentPages}
                focusMode={focusMode}
                onToggleFocus={() => setFocusMode(!focusMode)}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;