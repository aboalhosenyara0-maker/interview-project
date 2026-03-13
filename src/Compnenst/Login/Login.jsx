import "./Login.css";

const Login = ({ onClose, onOpenSignUp }) => {
  return (
    <div className="overlay">
      <div className="modal">
        <h2>Sign In</h2>
        <p className="info">Enter your email and password to sign in!</p>
        <input type="email" placeholder="Enter your email" />
        <input type="password" placeholder="Enter your password" />
        <button className="sign-in">Sign In</button>
        <p className="signtext">
          Don't have an account?{" "}
          <a onClick={onOpenSignUp}>Sign up</a>
        </p>
      <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};
export default Login;