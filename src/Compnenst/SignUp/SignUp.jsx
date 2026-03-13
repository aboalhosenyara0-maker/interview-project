import "./SignUp.css";
const SignUp = ({ onClose, onOpenPopup }) => {
  return (
    <div className="overlay">
      <div className="modal">
        <h2>Sign Up</h2>
        <p className="info2">Enter your email and password to sign up!</p>
        <input type="text" placeholder="Enter your username" />
        <input type="email" placeholder="Enter your email" />
        <input type="password" placeholder="Enter your password" />
        <button className="sign-in">Sign Up</button>
        <p className="signup-text">
          Have an account?{" "}
          <a onClick={onOpenPopup}>Login</a>
        </p>
        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};
export default SignUp;
