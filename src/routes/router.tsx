import { createBrowserRouter } from "react-router-dom";

import { Login } from "../pages/Login";
import Register from "../pages/Register";

import Home from "../components/Home"
import LessonManager from "../components/LessonManager";
import CourseManager2 from "../components/CourseManager2";






export const routers = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  
  {
    path : "/home",
    element:<Home></Home>
  },
    {
    path : "/courseManager",
    element: <CourseManager2></CourseManager2>
  },
  
  {
    path : "register",
    element:<Register></Register>
  },
  {
    path : "/lession",
    element: < LessonManager ></LessonManager>
  },
  


 

]);
