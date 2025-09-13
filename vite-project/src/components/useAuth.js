import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const useAuth = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("username");
        navigate("/login");
      });
    }

    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const username = document.getElementById("loginUsername").value;
        const password = document.getElementById("loginPassword").value;
        if (username && password) {
          localStorage.setItem("username", username);
          navigate("/");
        } else {
          alert("Please enter valid credentials.");
        }
      });
    }

    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
      signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const username = document.getElementById("signupUsername").value;
        const password = document.getElementById("signupPassword").value;
        if (username && password) {
          localStorage.setItem("username", username);
          navigate("/");
        } else {
          alert("Please fill all fields.");
        }
      });
    }

    return () => {
      if (logoutBtn) logoutBtn.removeEventListener("click", () => {});
      if (loginForm) loginForm.removeEventListener("submit", () => {});
      if (signupForm) signupForm.removeEventListener("submit", () => {});
    };
  }, [navigate]);
};

export default useAuth;
