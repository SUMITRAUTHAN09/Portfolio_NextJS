import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageSquare, Send, User } from "lucide-react";
import { useState } from "react";
import BackgroundEffect8 from "./Effect8";

export default function Contact({ isDark }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:john.doe@email.com?subject=Contact from ${encodeURIComponent(
      formData.name
    )}&body=Name: ${encodeURIComponent(
      formData.name
    )}%0D%0AEmail: ${encodeURIComponent(
      formData.email
    )}%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(formData.message)}`;
    window.location.href = mailtoLink;
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="min-h-screen flex items-center px-4 py-20">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <Mail className="inline-block mr-4" />
          Get In Touch
        </h2>

        <Card
          className={`${
            isDark
              ? "bg-gray-900 border-gray-800"
              : "bg-gray-100 border-gray-300"
          } backdrop-blur-sm bg-opacity-50 relative overflow-hidden`}
        >
          <BackgroundEffect8 counts={20} isDark={isDark} />
          <div
            className={`absolute inset-0 border-2 ${
              isDark ? "border-white/10" : "border-black/10"
            } rounded-lg pointer-events-none`}
          ></div>
          <div
            className={`absolute -inset-1 ${
              isDark ? "bg-white" : "bg-black"
            } opacity-0 hover:opacity-10 blur-xl transition-opacity`}
          ></div>

          <CardHeader>
            <CardTitle className="text-3xl">Contact Me</CardTitle>
            <CardDescription
              className={`text-lg ${
                isDark ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Send me a message and I'll get back to you as soon as possible!
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <User className="w-4 h-4" /> Name
                </label>
                <Input
                  required
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className={`${
                    isDark
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-300"
                  } text-lg py-6`}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4" /> Email
                </label>
                <Input
                  required
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className={`${
                    isDark
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-300"
                  } text-lg py-6`}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" /> Message
                </label>
                <Textarea
                  required
                  placeholder="Your message here..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className={`${
                    isDark
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-300"
                  } text-lg min-h-[150px]`}
                />
              </div>

              <Button
                type="submit"
                className={`w-full ${
                  isDark
                    ? "bg-white text-black hover:bg-gray-200"
                    : "bg-black text-white hover:bg-gray-800"
                } py-6 text-lg transform hover:scale-105 transition-all`}
              >
                <Send className="mr-2" /> Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
