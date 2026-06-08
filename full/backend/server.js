import express from "express";
import cors from "cors";

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("Server is ready 🚀");
});

app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "Programmer Life",
      content:
        "A SQL query walks into a bar, walks up to two tables and asks: 'Can I join you?'",
    },
    {
      id: 2,
      title: "Debugging",
      content:
        "Debugging is like being the detective in a crime movie where you are also the murderer.",
    },
    {
      id: 3,
      title: "JavaScript",
      content:
        "Why did the JavaScript developer wear glasses? Because he couldn't C#.",
    },
    {
      id: 4,
      title: "Frontend Developer",
      content: "Frontend developers do it with style.",
    },
    {
      id: 5,
      title: "Backend Developer",
      content:
        "I asked my backend server for a joke... it said '500 Internal Server Error'.",
    },
    {
      id: 6,
      title: "College Student",
      content:
        "My code works, I have no idea why. My code doesn't work, I have no idea why.",
    },
    {
      id: 7,
      title: "Exam Time",
      content:
        "The night before exams, 90% of students suddenly become religious.",
    },
    {
      id: 8,
      title: "React Developer",
      content:
        "Why did the React developer break up with JavaScript? Because it kept changing state.",
    },
    {
      id: 9,
      title: "AI Joke",
      content: "I asked AI to make me rich. It suggested getting a job.",
    },
    {
      id: 10,
      title: "DSA Student",
      content:
        "I spent 5 hours optimizing an O(n²) solution, only to realize there was an O(n) solution in the editorial.",
    },
  ];

  res.status(200).json(jokes);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port} 🚀`);
});
