import { useState,useEffect } from "react";
import get_data from './read_excel';
import { z } from "zod";
import {QuestionResponse} from "./zod_objects";

function App() {
  const [prompt, setPrompt] = useState("");
  const [positivity, setPositivity] = useState(0);
  const [answer, setAnswer] = useState("");

  const [excel_data, setExcelData] = useState<Record<any,any>[]>([]);

  async function askOpenAI() {
    const result = await fetch("/api/openai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        json_format:z.toJSONSchema(QuestionResponse.strict())
      }),
    });

    const data = await result.json();
    const response=data.response;
    const json_response=JSON.parse(response);

    setPositivity(json_response.positivity);
    setAnswer(json_response.answer);
  }

  useEffect(()=>
  {
    async function async_wrapper()
    {
      if(excel_data.length==0)
      {
        const excel_data_temp=await get_data("MOCK_DATA.xlsx","data_short");
        console.log(excel_data_temp);
        setExcelData(excel_data_temp);
      }
    }
    async_wrapper();
  },[]);

  return (
    <>
      <h1>OpenAI App Template Vercel</h1>
      <input
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button onClick={askOpenAI}>
        Ask
      </button>

      <h2>Positivity: {positivity}/10</h2>
      <p>{answer}</p>
    </>
  );
}

export default App;