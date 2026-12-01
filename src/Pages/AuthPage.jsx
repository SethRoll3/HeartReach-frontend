import './AuthPage.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  })
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Implement authentication logic here
    // For now, just navigate to home page
    navigate('/home')
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="bodyL">
      <div className="containerLog">
        <div className="signin-signup">
          <form 
            className={`sign-${isLogin ? 'in' : 'up'}-form`} 
            onSubmit={handleSubmit}
          >
            <h2 className="title">
              {isLogin ? 'Sign In' : 'Sign Up'}
            </h2>
            
            {!isLogin && (
              <div className="input-field">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
            )}
            
            <div className="input-field">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="input-field">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <button type="submit" className="btnAuth">
              {isLogin ? 'Sign In' : 'Sign Up'}
            </button>
            
            <div className="social-text">
              {isLogin ? 'Don\'t have an account?' : 'Already have an account?'}
            </div>
            
            <div className="social-media">
              <a href="#" className="social-icon">
                <i className="fab fa-google"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
            
            <div 
              className="account-text" 
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin 
                ? 'Click here to create an account' 
                : 'Click here to sign in'}
            </div>
          </form>
          
          <div className="panels-container">
            <div className="panel left-panel">
              <div className="content">
                <h3>
                  {isLogin 
                    ? 'Welcome Back!' 
                    : 'Join Us Today!'}
                </h3>
                <p>
                  {isLogin
                    ? 'Sign in to continue your volunteer journey'
                    : 'Create your account to start making a difference'}
                </p>
              </div>
              <img src="../assets/img/backImage.jpg" alt="" className="image" />
            </div>
            
            <div className="panel right-panel">
              <div className="content">
                <h3>
                  {isLogin
                    ? 'New Here?' 
                    : 'Welcome!'}
                </h3>
                <p>
                  {isLogin
                    ? 'Sign up to create your volunteer profile'
                    : 'Sign in to continue your volunteer journey'}
                </p>
              </div>
              <img src="../assets/img/backImage.jpg" alt="" className="image" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

