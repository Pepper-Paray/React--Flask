import { supabase } from "../supabase";

function Login({ setUser }) {
  async function handleSignup(e) {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const { data } = await supabase.auth.signUp({ email, password });
    setUser(data.user);
  }

  async function handleLogin(e) {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const { data } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setUser(data.user);
  }

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input name="email" placeholder="Email" />
        <input name="password" placeholder="Password" type="password" />
        <button>Login</button>
      </form>

      <h1>Signup</h1>
      <form onSubmit={handleSignup}>
        <input name="email" placeholder="Email" />
        <input name="password" placeholder="Password" type="password" />
        <button>Signup</button>
      </form>
    </div>
  );
}

export default Login;
