import {Component} from 'react'
import Cookies from 'js-cookie'
import {withRouter} from 'react-router-dom'
import './index.css'

class Login extends Component {
  state = {username: '', password: '', errorMsg: ''}

  onSubmitEvent = async e => {
    e.preventDefault()

    const {username, password} = this.state
    const optionObj = {
      method: 'POST',
      body: JSON.stringify({
        username,
        password,
      }),
    }
    const res = await fetch('https://apis.ccbp.in/login', optionObj)
    const data = await res.json()

    if (res.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 7})
      const {history} = this.props
      history.replace('/')
    } else {
      this.setState({errorMsg: data.error_msg})
    }
  }

  render() {
    const {errorMsg} = this.state
    return (
      <div className="login-container">
        <div className="login-sub-container">
          <div className="login-card-container">
            <img
              src="https://res.cloudinary.com/deejwsc4b/image/upload/v1780921259/logo_img_bct5hb.png"
              alt="website logo"
            />
            <p className="login-tasty">Tasty Kitchens</p>
            <h1 className="login-heading">Login</h1>
            <form
              onSubmit={this.onSubmitEvent}
              className="login-form-container"
            >
              <div>
                <label className="login-form-label">USERNAME</label>
                <input
                  className="login-form-user-input"
                  type="text"
                  onChange={e => this.setState({username: e.target.value})}
                />
              </div>
              <div>
                <label className="login-form-label">PASSWORD</label>
                <input
                  className="login-form-user-input"
                  type="password"
                  onChange={e => this.setState({password: e.target.value})}
                />
              </div>
              {errorMsg !== '' ? (
                <p className="login-form-err-msg">{errorMsg}</p>
              ) : null}
              <button type="submit" className="login-btn">
                Login
              </button>
            </form>
          </div>
        </div>
        <img
          src="https://res.cloudinary.com/deejwsc4b/image/upload/v1780921269/login_img_yj7tnz.png"
          alt="website login"
        />
      </div>
    )
  }
}

export default withRouter(Login)
