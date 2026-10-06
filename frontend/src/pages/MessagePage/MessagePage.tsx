import Sidebar from "../../widgets/Sidebar/Sidebar";
import "./MessagePage.css";
import instLogo from "../../shared/assets/inst-logo.png";

const MessagesPage = () => {
  return (
    <div className="messages">
      <Sidebar />

      <div className="messages-main">
        <div className="messages-left">
          <h2>Messages</h2>

          <div className="message-user">
            <img src={instLogo} alt="" />
            <div>
              <p className="msg-name">nikita</p>
              <p className="msg-time">Sent 2 weeks ago</p>
            </div>
          </div>

          <div className="message-user">
            <img src={instLogo} alt="" />
            <div>
              <p className="msg-name">sasha</p>
              <p className="msg-time">Sent 2 weeks ago</p>
            </div>
          </div>
        </div>

        <div className="messages-right">
          <div className="chat-header">
            <img src={instLogo} alt="" />
            <div>
              <p className="chat-name">nikita</p>
              <p className="chat-username">@itchgram</p>
            </div>
            <button className="view-profile-btn">View profile</button>
          </div>

          <p className="chat-date">Jun 26, 2024, 06:49 PM</p>

          <div className="chat-bubble gray">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </div>

          <div className="chat-bubble purple">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </div>

          <input
            type="text"
            className="chat-input"
            placeholder="Write message"
          />
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
