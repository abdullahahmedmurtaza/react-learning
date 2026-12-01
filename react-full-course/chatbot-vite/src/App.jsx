import ChatMessages from "./components/ChatMessages.jsx";
import ChatInput from "./components/ChatInput.jsx";
import { useState,useEffect } from "react";
import { Chatbot } from "supersimpledev";
import "./App.css";
function App() {
  const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages'))||[]);
  useEffect(()=>{
    Chatbot.addResponses({
      'Assalamualaikum' : 'Walaikumassalam! mein tumhari kese madad kar sakta hun?',
      'Tumhein kisne banaya?' : 'Mein supersimpledev ke React course ka aik chota sa object/class hun or mujhe is liye banaya gaya taake shuru mein practice karte time API integration ki tension na leni parey.',
      'Allah Hafiz' : 'Allah Hafiz! Take Care :)',
    });
  },[]);
  useEffect(()=>{
    // before saving we have to make sure that the chatMessages array does not contain any JSX element. So, we have to filter it out first.
    const filteredChatMessages = chatMessages.filter(msg => typeof msg.message === 'string');
    localStorage.setItem('messages',JSON.stringify(filteredChatMessages));
  },[chatMessages]);
  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
