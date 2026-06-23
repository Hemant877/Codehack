const axios = require('axios');
//handling jude 0 part

const getLanguageById = (lang)=>{

    const language = {
        "c++":54,
        "java":62,
        "javascript":63,
        "c":49,
        "python":109
    }
    return language[lang.toLowerCase()];
}


const submitBatch = async (submissions)=>{

const options = {
  method: 'POST',
  url:  'https://judge0-ce.p.rapidapi.com/submissions/batch',
  params: {
    base64_encoded: 'false',
    wait: 'false',
    fields: '*'
  },
  headers: {
    'x-rapidapi-key': process.env.Jude0_API_Key,
    'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    // language_id: 52,
    // source_code: 'I2luY2x1ZGUgPHN0ZGlvLmg+CgppbnQgbWFpbih2b2lkKSB7CiAgY2hhciBuYW1lWzEwXTsKICBzY2FuZigiJXMiLCBuYW1lKTsKICBwcmludGYoImhlbGxvLCAlc1xuIiwgbmFtZSk7CiAgcmV0dXJuIDA7Cn0=',
    // stdin: 'SnVkZ2Uw'
    submissions
  }
};

async function fetchData() {
	try {
		const response = await axios.request(options);
		// console.log(response.data);
    // console.log("submission wala")
    return response.data;
	} catch (error) {
		console.error(error);
	}
}

return await fetchData();
}

// this line prevents spamming to api
const waiting = async(timer)=>{
  setTimeout(()=>{
    return 1;
  },timer);
}
// tokens: ["db54881d-bcf5-4c7b-a2e3-d33fe7e25de7","ecc52a9b-ea80-4a00-ad50-4ab6cc3bb2a1","1b35ec3b-5776-48ef-b646-d5522bdeb2cc"]
const submitToken=async (Resulttoken)=>{

const options = {
  method: 'GET',
  url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
  params: {
    tokens:Resulttoken.join(','),
    base64_encoded: 'false',
    fields: '*'
  },
  headers: {
    'x-rapidapi-key': process.env.Jude0_API_Key,
    'x-rapidapi-host': 'judge0-ce.p.rapidapi.com'
  }
};

async function fetchData() {
	try {
		const response = await axios.request(options);
		// console.log(response.data);
    // console.log("token wala")
    return response.data
	} catch (error) {
		console.error(error);
	}
}

 while(true){

 const result =  await fetchData();

  const IsResultObtained =  result.submissions.every((r)=>r.status_id>2);

  if(IsResultObtained)
    return result.submissions;

  
  await waiting(1000);

}
}

module.exports={getLanguageById,submitBatch,submitToken}