import { Input } from "../../Input";
import { Button } from "../../Button";
import { useState } from "react";
import { useTaskStore } from "../../../store/task";
export function TaskInput() {
  const [value, setValue] = useState("");
  const { addTask } = useTaskStore();

  function handleAddTask() {
    if (!value.trim()) return;

    addTask(value);
    setValue("");
  }

  return (
    <>
      <Input value={value} onChange={(e) => setValue(e.target.value)} />
      <Button onClick={handleAddTask} />
    </>
  );
}
