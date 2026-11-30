import { useEffect, useRef } from "react";

function useAutoScroll(dependencies) {
  // Hooks in react are a way to use react features in our component, they should never be used inside anything and only used at the top of the component

  // useEffect is a hook that can be used to run some code when a component is created or updated.

  // Use effect takes two arguments, a callback and an array (called the dependency array), which when left empty, only updates the component at the time of its creation. It controls when useEffect runs.

  // Inside the dependency array, we can put some data like 'chatMessages'

  // useRef is another hook that lets us create a div with special features this is known as a ref.
  // First we need to grab the element (the div) which we need to scroll.

  const chatMessagesRef = useRef(null);

  useEffect(() => {
    // console.log('updated');

    // print and check what is currently stored in the ref.
    // console.log(chatMessagesRef.current);
    const containerElem = chatMessagesRef.current;
    // const containerElem = chatMessagesRef.current;
    if (containerElem) {
      // scrollTop means 'how far the element has already scrolled vertically'
      // scrollHeight means 'total height of all the contents inside the scrollable elements'
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, dependencies);

  return chatMessagesRef;
}

export default useAutoScroll;
