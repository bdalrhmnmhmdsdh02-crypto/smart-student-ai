const express = require("express");
const dotenv = require("dotenv");
const { GoogleGenAI } = require("@google/genai");

dotenv.config({ path: __dirname + "/.env" });

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
    console.error("خطأ: مفتاح Gemini API غير موجود في ملف .env");
    process.exit(1);
}

const ai = new GoogleGenAI({
    apiKey: API_KEY
});

app.post("/ask", async (req, res) => {
    try {
        const { question, studentClass } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                answer: "من فضلك اكتب سؤالك أولاً."
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `
أنت Smart Student AI، مدرس ذكي متخصص في التعليم المصري.

الصف الدراسي: ${studentClass || "غير محدد"}

مهمتك:
1- شرح الدروس بطريقة سهلة.
2- حل المسائل خطوة بخطوة.
3- الإجابة عن أسئلة جميع المواد.
4- إنشاء تدريبات وأسئلة للطلاب.
5- التحدث باللغة العربية السهلة.

سؤال الطالب:
${question}
`
        });

        res.json({
            answer: response.text
        });

    } catch (error) {
        console.error("Gemini Error:", error);

        res.status(500).json({
            answer: "حدث خطأ أثناء الاتصال بالمدرس الذكي. حاول مرة أخرى."
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Smart Student AI يعمل على http://localhost:" + PORT);
});