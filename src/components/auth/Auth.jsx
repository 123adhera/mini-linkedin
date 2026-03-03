import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Auth.scss'

function Auth({ isSignup = false }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const navigate = useNavigate()

  const handleSocialLogin = (url) => {
    window.location.href = url
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(isSignup ? 'Signup submitted:' : 'Login submitted:', { username, password, rememberMe })
    navigate('/dashboard')
  }

  return (
    <div className="login-container">
      <header className='linkedin-logo'>
        <svg width="102" height="26" viewBox="0 0 102 26" fill="none" xmlns="http://www.w3.org/2000/svg" id="linkedin-logo" preserveAspectRatio="xMinYMin meet" focusable="false">
          <path d="M13 10H17V22H13V10ZM15 3.8C14.5671 3.80984 14.1468 3.94718 13.7917 4.19483C13.4365 4.44247 13.1623 4.7894 13.0035 5.19217C12.8446 5.59493 12.8081 6.03562 12.8985 6.45903C12.989 6.88244 13.2024 7.26975 13.5119 7.57245C13.8215 7.87514 14.2135 8.07976 14.6389 8.16067C15.0642 8.24159 15.504 8.1952 15.903 8.02732C16.3021 7.85943 16.6428 7.57752 16.8824 7.2169C17.122 6.85627 17.2499 6.43297 17.25 6C17.2515 5.70645 17.1939 5.4156 17.0807 5.14474C16.9675 4.87388 16.801 4.62854 16.5911 4.42331C16.3812 4.21808 16.1322 4.05714 15.8589 3.95006C15.5855 3.84299 15.2934 3.79195 15 3.8ZM4 4H0V22H11V18H4V4ZM57.9 16.2C57.9 16.61 57.9 16.86 57.9 17H48.9C48.9021 17.169 48.9256 17.337 48.97 17.5C49.1765 18.0933 49.5745 18.6011 50.1014 18.9433C50.6282 19.2855 51.254 19.4427 51.88 19.39C52.4142 19.4129 52.9468 19.3171 53.4396 19.1096C53.9324 18.9021 54.3731 18.5881 54.73 18.19L57.45 19.87C56.7533 20.6812 55.88 21.322 54.8971 21.7433C53.9142 22.1645 52.8479 22.3549 51.78 22.3C48.19 22.3 45.12 20.25 45.12 16.11C45.091 15.2506 45.2411 14.3946 45.5608 13.5963C45.8804 12.798 46.3626 12.075 46.9767 11.4731C47.5908 10.8712 48.3234 10.4037 49.128 10.1001C49.9325 9.7966 50.7914 9.66374 51.65 9.71C55.08 9.71 57.9 12 57.9 16.2ZM54.15 14.69C54.16 14.3669 54.0997 14.0455 53.9731 13.748C53.8466 13.4506 53.6569 13.1842 53.4172 12.9673C53.1775 12.7504 52.8935 12.5883 52.5849 12.492C52.2763 12.3958 51.9505 12.3678 51.63 12.41C50.9638 12.3515 50.3013 12.558 49.7865 12.9849C49.2716 13.4118 48.9459 14.0245 48.88 14.69H54.15ZM68 4H72V22H68.61V20.57C68.1486 21.1444 67.5541 21.5977 66.878 21.8904C66.2019 22.1832 65.4646 22.3066 64.73 22.25C62.22 22.25 59.18 20.39 59.18 16C59.18 12.08 61.87 9.75 64.68 9.75C65.299 9.72159 65.9167 9.82856 66.4902 10.0634C67.0636 10.2983 67.5788 10.6555 68 11.11V4ZM68.3 16C68.3 14.12 67.13 12.87 65.64 12.87C65.2366 12.8697 64.8373 12.9508 64.466 13.1084C64.0946 13.266 63.7589 13.4969 63.4788 13.7872C63.1988 14.0775 62.9801 14.4214 62.836 14.7981C62.6919 15.1749 62.6252 15.5769 62.64 15.98C62.6279 16.3815 62.6966 16.7813 62.842 17.1557C62.9874 17.5301 63.2064 17.8716 63.4862 18.1597C63.766 18.4479 64.1008 18.677 64.4708 18.8333C64.8407 18.9897 65.2383 19.0702 65.64 19.07C66.0201 19.0542 66.393 18.9609 66.7357 18.7957C67.0785 18.6305 67.3838 18.3969 67.6329 18.1094C67.8821 17.8219 68.0698 17.4864 68.1845 17.1236C68.2992 16.7609 68.3385 16.3785 68.3 16ZM45.76 10H41L37.07 14.9H37V4H33V22H37V16.27H37.07L41.07 22H46L41 15.48L45.76 10ZM26.53 9.7C25.7825 9.68818 25.0441 9.8653 24.3833 10.2149C23.7226 10.5645 23.1607 11.0754 22.75 11.7H22.7V10H19V22H23V15.47C22.956 15.1525 22.9801 14.8292 23.0706 14.5216C23.1611 14.2141 23.316 13.9294 23.525 13.6863C23.7341 13.4432 23.9924 13.2474 24.2829 13.1118C24.5734 12.9763 24.8894 12.9041 25.21 12.9C26.31 12.9 27 13.49 27 15.42V22H31V14.56C31 10.91 28.71 9.7 26.53 9.7ZM102 2V24C102 24.5304 101.789 25.0391 101.414 25.4142C101.039 25.7893 100.53 26 100 26H78C77.4696 26 76.9609 25.7893 76.5858 25.4142C76.2107 25.0391 76 24.5304 76 24V2C76 1.46957 76.2107 0.960859 76.5858 0.585786C76.9609 0.210714 77.4696 0 78 0L100 0C100.53 0 101.039 0.210714 101.414 0.585786C101.789 0.960859 102 1.46957 102 2ZM84 10H80V22H84V10ZM84.25 6C84.2599 5.553 84.1365 5.11317 83.8954 4.73664C83.6542 4.36011 83.3064 4.06396 82.8962 3.88597C82.4861 3.70798 82.0322 3.65622 81.5925 3.73731C81.1528 3.8184 80.7472 4.02865 80.4275 4.34124C80.1079 4.65382 79.8885 5.05456 79.7976 5.49233C79.7066 5.9301 79.7482 6.38503 79.9169 6.79909C80.0856 7.21314 80.3739 7.56754 80.7449 7.81706C81.1159 8.06657 81.5529 8.19989 82 8.2C82.2934 8.20805 82.5855 8.15701 82.8588 8.04994C83.1322 7.94286 83.3812 7.78192 83.5911 7.57669C83.801 7.37146 83.9675 7.12612 84.0807 6.85526C84.1939 6.5844 84.2514 6.29355 84.25 6ZM98 14.56C98 10.91 95.71 9.66 93.53 9.66C92.7782 9.65542 92.0375 9.84096 91.3766 10.1994C90.7158 10.5578 90.1562 11.0774 89.75 11.71V10H86V22H90V15.47C89.956 15.1525 89.9801 14.8292 90.0706 14.5216C90.1611 14.2141 90.316 13.9294 90.525 13.6863C90.7341 13.4432 90.9924 13.2474 91.2829 13.1118C91.5734 12.9763 91.8894 12.9041 92.21 12.9C93.31 12.9 94 13.49 94 15.42V22H98V14.56Z" fill="#0A66C2"></path>
        </svg>
      </header>
      <main className='login-wrapper'>
        <div className='card-layout'>
          <div className='header_content'>
            <h1 className='header_content_heading'>
              {isSignup ? "Join LinkedIn" : "Sign in"}
            </h1>
          </div>
          <div className='alternate-login-container'>
            <div className='microsoft_auth_login social-btn' onClick={() => handleSocialLogin('https://www.microsoft.com')}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21" className="artdeco-icon"><path d="M10.5 0h10.5v10.5H10.5zM0 10.5h10.5V21H0zM0 0h10.5v10.5H0zM10.5 10.5h10.5V21H10.5z" fill="#f25022" /><path d="M10.5 0h10.5v10.5H10.5z" fill="#7fba00" /><path d="M0 10.5h10.5V21H0z" fill="#ffb900" /><path d="M0 0h10.5v10.5H0z" fill="#00a4ef" /><path d="M10.5 10.5h10.5V21H10.5z" fill="#737373" /></svg>
              <span>{isSignup ? "Continue with Microsoft" : "Sign in with Microsoft"}</span>
            </div>
            <div className='google_auth_login social-btn' onClick={() => handleSocialLogin('https://www.google.com')}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="artdeco-icon"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" /><path fill="#FF3D00" d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" /><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" /><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C41.147 35.534 44 30.167 44 24c0-1.341-.138-2.65-.389-3.917z" /></svg>
              <span>{isSignup ? "Continue with Google" : "Sign in with Google"}</span>
            </div>
            <div className='apple_auth_login social-btn' onClick={() => handleSocialLogin('https://www.apple.com')}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" className="artdeco-icon"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5c0 66.2 23.9 122.2 70.7 184.7 23.6 32.2 49 61.5 77.1 61.5 29.7 0 39.9-19.3 77.8-19.3 35.5 0 45.1 19.3 74 19.3 26 0 54.7-33.3 73.1-60.6 13.5-19.7 25.1-41.9 31.5-62.1-39.7-16-69.5-54.8-69.5-108.3zm-54.6-184.4c17.5-21 30.6-51.2 27.2-81.7-27.4 1.7-56.1 18.5-73.4 39.3-13.8 16.8-26.5 42.4-22.3 72.8 28.9 2.5 53.6-11.2 68.5-30.4z" /></svg>
              <span>{isSignup ? "Continue with Apple" : "Sign in with Apple"}</span>
            </div>
          </div>
          <p className='tnc_content'>By clicking Continue, you agree to LinkedIn’s
            <a href="https://www.linkedin.com/legal/user-agreement"> User Agreement</a>,
            <a href="https://www.linkedin.com/legal/privacy-policy"> Privacy Policy</a>, and
            <a href="https://www.linkedin.com/legal/cookie-policy"> Cookie Policy</a>.
          </p>
          <div className='or_seperator'>
            <span>or</span>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                id="username"
                placeholder=" "
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <label htmlFor="username">Email or phone</label>

            </div>
            <div className="form-group">
              <input
                type="password"
                id="password"
                placeholder=" "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label htmlFor="password">Password</label>
            </div>
            <div className='forgot_password'>
              {isSignup ? (
                <div className="remember-me-checkbox">
                  <input
                    type="checkbox"
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <label htmlFor="rememberMe">Remember me</label>
                </div>
              ) : (
                <a href="#">Forgot password?</a>
              )}
            </div>
            <button type="submit">{isSignup ? "Agree & join" : "Login"}</button>
          </form>
        </div>
        <div className='join-now'>
          {isSignup ? (
            <>Already on LinkedIn?<Link to="/login">Sign in</Link></>
          ) : (
            <>New to LinkedIn?<Link to="/signup">Join now</Link></>
          )}
        </div>

      </main>

    </div>
  )
}

export default Auth
