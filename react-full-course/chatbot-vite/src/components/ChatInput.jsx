import { useState } from "react";
import { Chatbot } from "supersimpledev";
import  loadingSpinner  from "../assets/loading-spinner.gif"

function ChatInput({ chatMessages, setChatMessages }) {
        const [textboxValue, setTextboxValue] = useState("");
        const [isLoading, setIsLoading] = useState(false);
        function saveInputText(event) {
          // when onChange runs a function, it gives the function a value called event, that's why we have access to it in the params.
          // console.log(event.target.value);
          setTextboxValue(event.target.value);
        }
        function handleKeys(event) {
          event.key === "Enter" && sendMessage();
          event.key === "Escape" && setTextboxValue("");
        }
        const userMessage = {
          message: textboxValue,
          sender: "user",
          id: crypto.randomUUID(),
        };
        const loadingMessage = {
          // message: "Loading......",
          message : <img src={loadingSpinner} className="loading-gif"/>,
          sender: "chatbot",
          id: crypto.randomUUID(),
        };
        async function sendMessage() {
          if(isLoading || textboxValue === ''){
            return;
          }
          setTextboxValue("");
          setIsLoading(true);
          const newChatMessages = [
            ...chatMessages,
            userMessage,
          ];
          setChatMessages([...newChatMessages]);
          setChatMessages([...newChatMessages,loadingMessage]);
          const response = await Chatbot.getResponseAsync(textboxValue);
          const responseMessage = {
            message: response,
            sender: "chatbot",
            id: crypto.randomUUID(),
          };
          setChatMessages([...newChatMessages, responseMessage]);
          // console.log(response);
          setIsLoading(false);
        }

        // onChange is an event that runs a function when we change something in the input textbox
        return (
          <div className="input-container">
            <input
              placeholder="Send message to chatbot"
              size="30"
              onChange={saveInputText}
              value={textboxValue}
              onKeyDown={handleKeys}
              className = "chat-input"
            />
            <button className="send-button" onClick={sendMessage}>Send</button>
          </div>
        );
        
      }

export default ChatInput;