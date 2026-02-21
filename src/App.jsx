import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="sidebar">
        <h2>Menu</h2>
        <a href="#">Home</a>
        <a href="#">Register</a>
        <a href="#">Login</a>
        <a href="#">Contact</a>
      </div>

      <div className="main">
        <h2>Register Here</h2>

        <form>
          <input type="text" placeholder="Enter Name" required /><br />
          <input type="email" placeholder="Enter Email" required /><br />
          <input type="password" placeholder="Enter Password" required /><br />
          <input type="number" placeholder="Enter Phone Number" /><br />
          <input type="text" placeholder="Enter Home Address" /><br />

          <button type="submit">Create Account</button>
        </form>
      </div>
    </div>
  );
}

export default App;