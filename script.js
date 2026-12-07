const proxyUrl= "https://proxy-key-q9bk.onrender.com/chat"

const questionBox = document.getElementById("question")
const askButton = document.getElementById("ask-btn")
const statusText = document.getElementById("status")
const answer = document.getElementById("answer")

async function askTruck() {
    if(questionBox.value.trim() === "") {
        statusText.textContent = "Type a question first";
        return;
    }
    answer.textContent = "";
        statusText.textContent = "Thinking...";
        
    try {
       const response = await fetch(`https://proxy-key-q9bk.onrender.com/chat`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
            },
            body: JSON.stringify({message: `${questionBox.value} (Keep the response under 50 words)`,
            }),
            });
            
            const data = await response.json();
            console.log(data);

            if(!response.ok) {
                statusText.textContent = data.error;
            }
            answer.textContent = data.reply;

            statusText.textContent = "";
            questionBox.value = "";
}catch (error) {
     statusText.textContent = "Can't reach the proxy. Try again in a minute"
    }
}
askButton.addEventListener("click", askTruck);   
