import Logo from "./assets/Logo.png";
// import Clipboard from "./assets/Clipboard.png";
import { CirclePlus, ClipboardList } from "lucide-react";

function App() {
  return (
    <>
      <div className="min-h-screen bg-gray-600 text-white">
        <div className="h-52 bg-gray-700 flex items-center justify-center">
          <img src={Logo} alt="Logo" />
        </div>

        <div className="flex flex-col gap-16">
          <div className="flex flex-col w-full max-w-184 mx-auto gap-16">
            <div className="flex items-center justify-center w-full gap-2 -mt-7">
              <input
                className="bg-gray-500 w-full h-14 rounded-lg placeholder:text-gray-300 p-4 border border-gray-700 placeholder:text-base"
                placeholder="Adicione uma nova tarefa"
                type="text"
              />
              <button className="flex rounded-lg items-center gap-2 h-14 justify-center font-bold text-sm bg-blue-dark px-4 text-white">
                <span>Criar</span>
                <CirclePlus
                  height={16}
                  width={16}
                  strokeWidth={2.5}
                  className="translate-y-px"
                />
              </button>
            </div>

            <div className="flex flex-col w-full max-w-184 mx-auto gap-6">
              <div className="flex justify-between">
                <div className="flex gap-2 items-center">
                  <p className="font-bold text-blue">Tarefas Criadas</p>
                  <span className="bg-gray-400  text-center rounded-full text-xs px-2 py-0.5 font-bold w-6.25 h-4.75 translate-y-px">
                    0
                  </span>
                </div>
                <div className="flex gap-2 items-center">
                  <p className="font-bold text-purple">Concluidas</p>
                  <span className="bg-gray-400  translate-y-px text-center rounded-full text-xs px-2 py-0.5 font-bold w-6.25 h-4.75">
                    0
                  </span>
                </div>
              </div>

              <div className="text-gray-300 w-full  text-center flex flex-col items-center px-6 py-16 gap-4 border-t border-gray-400 rounded">
                <ClipboardList
                  width={56}
                  height={56}
                  className="text-gray-500"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="font-bold">
                    Você ainda não tem tarefas cadastradas
                  </p>
                  <span>Crie tarefas e organize seus itens a fazer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
