import './App.scss'

function App() {

  return (
    <>
      <main className='main-container'>
        <div className="container">
          <div className="social card">
            <h2>
              Social Media <span className="tenx">10x</span>
              <i> Faster</i> with AI
            </h2>
            <img
              className="social-post-image"
              src="./src/assets/illustration-five-stars.jpg"
              alt="Create post image"
            />
            <p>Over 4,000 5-start reviews</p>
          </div>

          <div className="create card">
            <h2>
              Create and schedule content
              <span className="quicker">
                <i> quicker.</i>
              </span>
            </h2>
            <img
              className="create-post-image"
              src="./src/assets/illustration-create-post.jpg"
              alt="Create post image"
            />
          </div>

          <div className="schedule card">
            <h2>Schedule to social media.</h2>
            <img
              className="schedule-post-image"
              src="./src/assets/illustration-schedule-posts.jpg"
              alt="Create post image"
            />
            <p>
              Optimize post timings to publish content time for your audience.
            </p>
          </div>

          <div className="write card">
            <h2>Write your content using AI.</h2>
            <img
              className="write-post-image"
              src="./src/assets/illustration-ai-content.jpg"
              alt="Create post image"
            />
          </div>

          <div className="manage card">
            <img
              className="manage-post-image"
              src="./src/assets/illustration-multiple-platforms.jpg"
              alt="Create post image"
            />
            <h2 className="manage-text">
              Manage multiple accounts and platforms.
            </h2>
          </div>

          <div className="maintain card">
            <h2>Maintain a consitent posting schedule</h2>
            <img
              className="calendar-post-image"
              src="./src/assets/illustration-create-calendar.jpg"
              alt="Calendar post image"
            />
          </div>

          <div className="fiftysix card">
            <h2>&gt;56%</h2>
            <p>faster audience growth</p>
            <img
              className="faster-post-image"
              src="./src/assets/illustration-audience-growth.jpg"
              alt="Faster post image"
            />
          </div>

          <div className="grow card">
            <img
              className="growth-post-image"
              src="./src/assets/illustration-grow-followers.jpg"
              alt="Growth post image"
            />
            <h2>Grow followers with non-stop content.</h2>
          </div>
        </div>
      </main>
    </>
  );
}

export default App
