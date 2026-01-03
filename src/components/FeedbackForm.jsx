import { useState } from "react";
import { Card, CardHeader, CardContent, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";

export default function FeedbackForm() {
  const [form, setForm] = useState({ name: "", email: "", feedback: "" });
  const [submissions, setSubmissions] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmissions([...submissions, form]);
    setForm({ name: "", email: "", feedback: "" });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Feedback Form</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          />
          <Input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          <Textarea
            name="feedback"
            placeholder="Feedback"
            value={form.feedback}
            onChange={handleChange}
          />
          <Button type="submit">Submit</Button>
        </form>

        {submissions.length > 0 && (
          <div className="mt-4 space-y-2">
            <h3 className="font-bold">Submissions:</h3>
            {submissions.map((s, idx) => (
              <div key={idx} className="border p-2 rounded">
                <p><strong>Name:</strong> {s.name}</p>
                <p><strong>Email:</strong> {s.email}</p>
                <p><strong>Feedback:</strong> {s.feedback}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
