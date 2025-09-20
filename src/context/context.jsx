import { createContext, useState } from "react";
import run from "./../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentprompt, setRecentPrompt] = useState("");
  const [prevPrompt, setPrevPrompt] = useState([]);
  const [showresult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState();

  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResultData((prev) => prev + nextWord);
    }, 75 * index);
  };

  const newChat = () => {
    setLoading(false);
    setShowResult(false);
  };

  const onSent = async (prompt) => {
    setResultData("");
    setLoading(true);
    setShowResult(true);

    let response;
    if (prompt !== undefined) {
      response = await run(prompt);
      setRecentPrompt(prompt);
    } else {
      setPrevPrompt((prev) => [...prev, input]);
      setRecentPrompt(input);
      response = await run(input);
    }

    let responseArray = response.split("**");

    let finalArray;
    for (let i = 0; i < responseArray.length; i++) {
      if (i === 0 || i % 2 !== 1) {
        finalArray += responseArray[i];
      } else {
        finalArray += "<b>" + responseArray[i] + "</b>";
      }
    }
    let finalArray2 = finalArray.split("*").join("<br/>");
    let superFinalArray = finalArray2.split(" ");

    //logic for typing effect
    for (let i = 0; i < superFinalArray.length; i++) {
      if (superFinalArray[0].includes("undefined##")) {
        delayPara(i, superFinalArray[i + 1] + " ");
      } else {
        delayPara(i, superFinalArray[i] + " ");
      }
    }

    // let responseArray = response.split("**");

    // setResultData(finalArray2);
    setLoading(false);
    setInput("");
  };

  const contextValue = {
    input,
    setInput,
    recentprompt,
    setRecentPrompt,
    prevPrompt,
    setPrevPrompt,
    showresult,
    setShowResult,
    loading,
    setLoading,
    resultData,
    setResultData,
    onSent,
    newChat
  };

  return (
    <Context.Provider value={contextValue}>{props.children}</Context.Provider>
  );
};

export default ContextProvider;
