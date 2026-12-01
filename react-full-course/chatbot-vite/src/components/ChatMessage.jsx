import userImg from "../assets/user.png";
import robotImg from "../assets/robot.png";
import { useState, useEffect } from "react";
import dayjs from "dayjs"
import "./ChatMessage.css";
function ChatMessage({ message, sender }) {
  const [msgTime, setMsgTime] = useState();
  useEffect(()=>{
    setMsgTime(dayjs(time).format('h:mma'));
  },[]);
  // In most react apps, props are directly destructured in the parentheses.

  // console.log(props);

  // const message = props.message;
  // const sender = props.sender;

  // Notice how we are duplicating some code when we can simply add an if statement in the html using brackets

  // Adding a simple if is not allowed so we use the guard operator that works like an if block.

  console.log(robotImg);
  const time = dayjs().valueOf();
  console.log(dayjs(time).format('h:mma'));
  return (
    <div
      className={
        sender === "user" ? "chat-message-user" : "chat-message-chatbot"
      }
    >
      {sender === "chatbot" && (
        <img src={robotImg} className="chat-message-profile" />
      )}
      <div className="chat-message-text">
        {message}
        <br />
        <span className="message-time">{msgTime}</span>  
      </div>
      {sender === "user" && (
          <img src={userImg} className="chat-message-profile"/>
      )}
    </div>
  );
}

export default ChatMessage;