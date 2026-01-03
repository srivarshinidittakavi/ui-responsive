import FeedbackForm from "./components/FeedbackForm"
import ImageSlideshow from "./components/ImageSlideshow"
import TodoApp from "./components/TodoApp"

export default function App() {
  return (
    <div className="min-h-screen p-6 space-y-10 bg-gray-100">
      <FeedbackForm />
      <ImageSlideshow />
      <TodoApp />
    </div>
  )
}
