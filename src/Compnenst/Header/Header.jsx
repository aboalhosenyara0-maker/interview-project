import './Header.css'
const Header = (props) => {
  return (
    <div className="Hearder-Container">
      {props.children}
    </div>
  )
}
export default Header
