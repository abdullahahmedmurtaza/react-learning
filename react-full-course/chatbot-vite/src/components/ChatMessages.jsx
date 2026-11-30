import  ChatMessage  from "./ChatMessage.jsx";
import useAutoScroll from "../hooks/useAutoScroll.js";

function ChatMessages({ chatMessages }) {
        // using custom hook
        const chatMessagesRef = useAutoScroll([chatMessages]);


        // Testing
        // console.log(chatMessages);

        // chatMessage is just a variable and we have to convert it into state.
        // useState gives us two values
        // 1. the current data.
        // 2. the method for updating the data (Updater function)

        //use array destructuring to get to the results of these things.

        // The state chatMessages has been lifted in App --> see App component.

         return (
          // props can take any type of value, remember to not run the function and only pass it's reference there, beause otherwise the function will return undefined and it will be saved in the the onClick.
          <div className="chat-messges-container" ref={chatMessagesRef}>
            <div className="initial-message">
              {chatMessages.length === 0? 'Welcome to the chatbot project! Send a messsage using the textbox below': ''}
            </div>
            {chatMessages.map((chatMessage) => {
              return (
                <ChatMessage
                  message={chatMessage.message}
                  sender={chatMessage.sender}
                  key={chatMessage.id}
                />
              );
            })}
          </div>
        );
        // When returning an array of components give each one a unique key prop, this helps React track changes in the code.
}

export default ChatMessages;