import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "../components/Layouts/Layouts";

import Home from "../../pages/Home";
import Explore from "../../pages/Explore";
import Categories from "../../pages/Categories";
import Bookmarks from "../../pages/Bookmarks";
import Write from "../../pages/Write";
import Drafts from "../../pages/Drafts";
import Messages from "../../pages/Messages";
import Notifications from "../../pages/Notifications";
import Profile from "../../pages/Profile";
import Settings from "../../pages/Settings";
import Signin from "../../pages/Signin";
import Login from "../../pages/Login";
import SignUp from "../../pages/SignUp";



export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="explore" element={<Explore />} />
          <Route path="categories" element={<Categories />} />
          <Route path="bookmarks" element={<Bookmarks />} />
          <Route path="write" element={<Write />} />
          <Route path="drafts" element={<Drafts />} />
          <Route path="messages" element={<Messages />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="signin" element={<Signin />} />
          <Route path="signup" element={<SignUp />} />


        </Route>
      </Routes>
    </BrowserRouter>
  );
}
