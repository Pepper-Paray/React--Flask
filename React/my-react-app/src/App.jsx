import { useState, useEffect } from "react";
import { supabase } from "./supabase";   // your supabase.js file
import PotluckList from "./components/PotluckList";
import PotluckForm from "./components/PotluckForm";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in
  useEffect(() => {
    async function getUser() {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
      setLoading(false);
    }
    getUser();
  }, []);

  // Signup
  async function handleSignup(e) {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) console.log(error);
    else setUser(data.user);
  }

  // Login
  async function handleLogin(e) {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) console.log(error);
    else setUser(data.user);
  }

  // Logout
  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
  }

  if (loading) return <p>Loading...</p>;

  // If NOT logged in → show auth forms
  if (!user) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Potluck Planner</h1>

        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input name="email" type="email" placeholder="Email" />
          <input name="password" type="password" placeholder="Password" />
          <button type="submit">Login</button>
        </form>

        <h2>Signup</h2>
        <form onSubmit={handleSignup}>
          <input name="email" type="email" placeholder="Email" />
          <input name="password" type="password" placeholder="Password" />
          <button type="submit">Signup</button>
        </form>
      </div>
    );
  }

  // If logged in → show potluck CRUD flow
  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to the Potluck Planner</h1>
      <button onClick={handleLogout}>Logout</button>

      <h2>Create a Potluck</h2>
      <PotluckForm user={user} />

      <h2>Your Potlucks</h2>
      <PotluckList user={user} />
    </div>
  );
}

export default App;


