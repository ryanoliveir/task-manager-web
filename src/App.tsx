import { Header } from "./components/Header";
import { TaskSection } from "./components/Tasks/TaskSection";
import { TaskInput } from "./components/Tasks/TaskInput";

function App() {
  return (
    <>
      <div className="min-h-screen bg-gray-600 text-white">
        <Header />

        <div className="flex flex-col w-full max-w-184 mx-auto gap-16 px-4 -mt-7">
          <div className="flex items-center justify-center w-full gap-2">
            <TaskInput />
          </div>
          <TaskSection />
        </div>
      </div>
    </>
  );
}

export default App;
