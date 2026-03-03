import './Profile.scss'

function Profile() {
    return (
        <div className="profile-container">
            <div className="profile-header">
                <div className="profile-avatar">U</div>
                <h2>User Name</h2>
                <p className="profile-bio">Software Engineer | React Enthusiast</p>
            </div>
            <div className="profile-details">
                <h3>About</h3>
                <p>Passionate developer creating amazing web experiences.</p>
                <h3>Experience</h3>
                <ul>
                    <li>Senior Developer at Tech Corp</li>
                    <li>Junior Developer at Startup Inc</li>
                </ul>
            </div>
        </div>
    )
}

export default Profile
