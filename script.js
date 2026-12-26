let selectedClass = "";

function selectClass(className) {

    selectedClass = className;

    alert("تم اختيار " + className);

    document.getElementById("teacher").scrollIntoView({
        behavior: "smooth"
    });
}

async function sendQuestion() {

    const input = document.getElementById("question");
    const messages = document.getElementById("messages");

    const question = input.value.trim();

    if (!selectedClass) {
        alert("اختار صفك الدراسي أولاً");
        return;
    }

    if (!question) return;

    const userMessage = document.createElement("p");
    userMessage.textContent = "👨‍🎓 " + question;
    messages.appendChild(userMessage);

    input.value = "";

    const loading = document.createElement("p");
    loading.textContent = "🤖 المدرس الذكي يفكر...";
    messages.appendChild(loading);

    try {

        const response = await fetch("/ask", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question: question,
                studentClass: selectedClass
            })

        });

        const data = await response.json();

        loading.textContent = "🤖 " + data.answer;

    } catch (error) {

        loading.textContent = "حدث خطأ في الاتصال بالسيرفر.";

    }
}

document.getElementById("question").addEventListener(
    "keydown",
    function(event) {
        if (event.key === "Enter") {
            sendQuestion();
        }
    }
);